/* threads.thrift backend — zero-dependency Node server.
   - Serves the static site
   - /api/state  : shared database sync (users/listings/posts/orders/verifications/settings)
   - /api/auth/google : real Google token verification (tokeninfo) + demo profile mode
   Run:  node server.js            (PORT env bata port set garna milcha, default 8125)
        DEMO_AUTH=0 node server.js (demo login banda garne — real Google credential matra) */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 8125;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT = __dirname;
const DATA_FILE = path.join(ROOT, 'server-db.json');
const ADMIN_EMAIL = 'aashish46ak@gmail.com';
const DEMO_AUTH = process.env.DEMO_AUTH !== '0';

const MIME = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript',
  '.json':'application/json', '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.ico':'image/x-icon' };

function loadData(){
  try { const d = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); if(d && d.db) return d; } catch(e){}
  return { version:0, db:null, sessions:{} };
}
function saveData(d){ fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2)); }
function skeletonDB(){
  return { version:1, users:[], listings:[], posts:[], orders:[], payouts:[], verifications:[],
    settings:{ feePercent:5, deliveryFee:150, announcement:'' }, activity:[], carts:{}, savedBy:{}, sessionEmail:null };
}
function makeHandle(name, email, users){
  let base = String(name || '').toLowerCase().trim().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,22);
  if(!base) base = String(email).split('@')[0].replace(/[^a-z0-9_]/g,'_');
  let h = base, n = 2;
  while(users.some(u => u.handle === h)) h = base + n++;
  return h;
}
function sendJSON(res, code, obj){
  const body = JSON.stringify(obj);
  res.writeHead(code, {'Content-Type':'application/json', 'Access-Control-Allow-Origin':'*',
    'Access-Control-Allow-Headers':'Content-Type, Authorization', 'Access-Control-Allow-Methods':'GET,POST,OPTIONS'});
  res.end(body);
}
function readBody(req){ return new Promise(resolve => {
  let data = ''; req.on('data', c => { data += c; if(data.length > 8_000_000) req.destroy(); });
  req.on('end', () => { try { resolve(data ? JSON.parse(data) : {}); } catch(e){ resolve({}); } });
});}
function authEmail(req, data){
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  const s = token && data.sessions[token];
  return s ? s.email : null;
}
/* Non-admin clients can never overwrite admin-controlled fields via sync. */
function protect(serverDb, clientDb, pusherIsAdmin){
  if(!serverDb || pusherIsAdmin) return clientDb;
  const out = clientDb;
  out.settings = serverDb.settings;
  const srvUser = e => serverDb.users.find(u => String(u.email).toLowerCase() === String(e).toLowerCase());
  out.users = (out.users || []).map(u => { const s = srvUser(u.email);
    return s ? {...u, role:s.role, status:s.status, verifiedSeller:s.verifiedSeller, shop:s.shop} : u; });
  (serverDb.users || []).forEach(s => { if(!out.users.some(u => String(u.email).toLowerCase() === String(s.email).toLowerCase())) out.users.push(s); });
  out.verifications = (out.verifications || []).map(v => { const s = (serverDb.verifications||[]).find(x => x.id === v.id);
    return (s && s.status !== 'pending') ? {...v, status:s.status, reviewedBy:s.reviewedBy, reviewedAt:s.reviewedAt} : v; });
  out.orders = (out.orders || []).map(o => { const s = (serverDb.orders||[]).find(x => x.id === o.id);
    return (s && s.status !== 'pending') ? {...o, status:s.status} : o; });
  out.listings = (out.listings || []).map(p => { const s = (serverDb.listings||[]).find(x => x.id === p.id);
    return (s && s.status === 'removed' && p.status !== 'removed') ? p : p; });
  out.sessionEmail = null;
  return out;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;

  if(req.method === 'OPTIONS'){ res.writeHead(204, {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Allow-Methods':'GET,POST,OPTIONS'}); return res.end(); }

  /* ── API: health ── */
  if(p === '/api/health' && req.method === 'GET'){
    const d = loadData(); return sendJSON(res, 200, {ok:true, version:d.version, hasData:!!d.db, demoAuth:DEMO_AUTH, admin:ADMIN_EMAIL});
  }
  /* ── API: pull shared state ── */
  if(p === '/api/state' && req.method === 'GET'){
    const d = loadData();
    const hasRealData = d.db && Array.isArray(d.db.listings) && d.db.listings.length > 0;
    const db = hasRealData ? {...d.db, sessionEmail:null} : null;
    return sendJSON(res, 200, {version:d.version, db});
  }
  /* ── API: push shared state (login required) ── */
  if(p === '/api/state' && req.method === 'POST'){
    const d = loadData();
    const email = authEmail(req, d);
    if(!email) return sendJSON(res, 401, {error:'login required'});
    const body = await readBody(req);
    const clientDb = body.db;
    if(!clientDb || !Array.isArray(clientDb.users) || !Array.isArray(clientDb.listings)) return sendJSON(res, 400, {error:'invalid db'});
    const pusher = (d.db && d.db.users.find(u => u.email.toLowerCase() === email.toLowerCase())) ||
      clientDb.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    const pusherIsAdmin = !!pusher && (pusher.role === 'admin' || email.toLowerCase() === ADMIN_EMAIL);
    const merged = protect(d.db, clientDb, pusherIsAdmin);
    merged.sessionEmail = null;
    delete merged.sessions;
    d.db = merged; d.version += 1;
    saveData(d);
    return sendJSON(res, 200, {ok:true, version:d.version});
  }
  /* ── API: Google auth ── */
  if(p === '/api/auth/google' && req.method === 'POST'){
    const body = await readBody(req);
    let profile = null;
    if(body.credential){
      try {
        const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(body.credential));
        const t = await r.json();
        if(t && t.email && (t.email_verified === 'true' || t.email_verified === true))
          profile = {email:t.email, name:t.name, picture:t.picture};
      } catch(e){}
      if(!profile) return sendJSON(res, 401, {error:'invalid google credential'});
    } else if(body.profile && body.profile.email){
      if(!DEMO_AUTH) return sendJSON(res, 403, {error:'demo auth disabled — real google credential required'});
      profile = body.profile;
    } else return sendJSON(res, 400, {error:'credential or profile required'});

    const email = String(profile.email).trim().toLowerCase();
    const d = loadData();
    if(!d.db) d.db = skeletonDB();
    let user = d.db.users.find(u => u.email.toLowerCase() === email);
    if(!user){
      user = { email, name: profile.name || email.split('@')[0], handle: makeHandle(profile.name, email, d.db.users),
        avatar: profile.picture || ('https://i.pravatar.cc/80?img=' + (1 + (email.split('').reduce((s,c)=>s+c.charCodeAt(0),0) % 70))),
        role:'user', verifiedSeller:false, shop:'', status:'active', joined:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'}), stats:{sales:0, ordersCompleted:0, withdrawable:0, withdrawn:0} };
      d.db.users.push(user);
    } else {
      if(profile.name) user.name = profile.name;
      if(profile.picture) user.avatar = profile.picture;
    }
    if(email === ADMIN_EMAIL){ user.role = 'admin'; user.verifiedSeller = true; if(!user.shop) user.shop = 'threads.thrift'; }
    if(user.status === 'suspended' && email !== ADMIN_EMAIL){ saveData(d); return sendJSON(res, 403, {error:'account suspended', user}); }
    const token = crypto.randomBytes(24).toString('hex');
    d.sessions[token] = {email, createdAt:Date.now()};
    saveData(d);
    return sendJSON(res, 200, {token, user});
  }
  /* ── API: current user ── */
  if(p === '/api/me' && req.method === 'GET'){
    const d = loadData(); const email = authEmail(req, d);
    if(!email) return sendJSON(res, 401, {error:'no session'});
    const user = d.db && d.db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if(!user) return sendJSON(res, 404, {error:'user not found'});
    return sendJSON(res, 200, {user});
  }
  if(p.startsWith('/api/')) return sendJSON(res, 404, {error:'not found'});

  /* ── static files ── */
  let filePath = p === '/' ? '/index.html' : p;
  filePath = decodeURIComponent(filePath);
  const blocked = ['server-db.json','server.js'];
  if(blocked.includes(path.basename(filePath))) { res.writeHead(403); return res.end('Forbidden'); }
  const full = path.join(ROOT, filePath);
  if(!full.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(full, (err, content) => {
    if(err){ res.writeHead(404, {'Content-Type':'text/plain'}); return res.end('Not found'); }
    res.writeHead(200, {'Content-Type': MIME[path.extname(full)] || 'application/octet-stream', 'Cache-Control':'no-cache'});
    res.end(content);
  });
});

server.listen(PORT, HOST, () => console.log(`threads.thrift backend on http://${HOST}:${PORT} (demoAuth=${DEMO_AUTH})`));
