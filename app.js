/* threads.thrift — feed + shop + Fashion View cart + escrow (5% fee) + seller verification */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmt = n => 'Rs. ' + Math.round(n).toLocaleString('en-US');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const formatText = t => esc(t).replace(/#[\p{L}0-9_]+/gu, m => `<span class="hash">${m}</span>`);

const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
const AV = { vintage:'https://i.pravatar.cc/80?img=53', archive:'https://i.pravatar.cc/80?img=47', himalaya:'https://i.pravatar.cc/80?img=68', sneaker:'https://i.pravatar.cc/80?img=59', aman:'https://i.pravatar.cc/80?img=12', priya:'https://i.pravatar.cc/80?img=44', sujit:'https://i.pravatar.cc/80?img=22', bibek:'https://i.pravatar.cc/80?img=33' };

const SLOT_LABEL = { outerwear:'Outerwear', top:'Top', bottom:'Bottoms', footwear:'Footwear' };
const SLOT_FOR_CAT = { jackets:'outerwear', tees:'top', cargos:'bottom', sneakers:'footwear', local:'outerwear', thrift:'top' };
const CAT_LABEL = { jackets:'Jackets', tees:'Tees', cargos:'Cargos', sneakers:'Sneakers', local:'Local Brands', thrift:'Thrift Finds' };

const SEED_PRODUCTS = [
  {id:'p1', name:'Vintage Heavy Corduroy Jacket', price:1450, cat:'jackets', slot:'outerwear', size:'L', cond:9.0, seller:'nepal_vintage_thrift', av:AV.vintage, rating:4.9, img:U('photo-1551028719-00167b16eac5')},
  {id:'p2', name:'90s Washed Graphic Tee', price:850, cat:'tees', slot:'top', size:'M', cond:8.5, seller:'nepal_vintage_thrift', av:AV.vintage, rating:4.9, img:U('photo-1576566588028-4147f3842f27')},
  {id:'p3', name:'Olive Baggy Cargo Pants', price:1200, cat:'cargos', slot:'bottom', size:'L', cond:9.0, seller:'kathmandu_archive', av:AV.archive, rating:4.8, img:U('photo-1584865288642-42078afe6942')},
  {id:'p4', name:'Retro Canvas Low-Top Sneakers', price:1900, cat:'sneakers', slot:'footwear', size:'42 UK', cond:9.0, seller:'pokhara_sneaker_lab', av:AV.sneaker, rating:4.9, img:U('photo-1600185365483-26d7a4cc7519')},
  {id:'p5', name:'Kathmandu Oversized Fleece Pullover', price:1890, cat:'local', slot:'top', size:'L', cond:9.5, seller:'kathmandu_archive', av:AV.archive, rating:4.8, img:U('photo-1556821840-3a63f95609a7')},
  {id:'p6', name:'Classic Denim Trucker Jacket', price:2200, cat:'local', slot:'outerwear', size:'M', cond:9.5, seller:'himalayan_threads', av:AV.himalaya, rating:5.0, img:U('photo-1520975954732-35dd22299614')},
  {id:'p7', name:'Washed Black Baggy Jeans', price:1650, cat:'cargos', slot:'bottom', size:'M', cond:9.0, seller:'kathmandu_archive', av:AV.archive, rating:4.8, img:U('photo-1542272604-787c3835535d')},
  {id:'p8', name:'Himalaya Local Windbreaker', price:2450, cat:'local', slot:'outerwear', size:'L', cond:9.5, seller:'himalayan_threads', av:AV.himalaya, rating:5.0, img:U('photo-1552374196-1ab2a1c593e8')},
  {id:'p9', name:'Street Canvas Sneakers — White', price:2100, cat:'sneakers', slot:'footwear', size:'42 UK', cond:9.0, seller:'pokhara_sneaker_lab', av:AV.sneaker, rating:4.9, img:U('photo-1608231387042-66d1773070a5')},
  {id:'p10', name:'Vintage Band Tee — Washed', price:950, cat:'thrift', slot:'top', size:'M', cond:8.5, seller:'nepal_vintage_thrift', av:AV.vintage, rating:4.9, img:U('photo-1620799140408-f2a2c243b332')},
  {id:'p11', name:'Vintage Knit Overshirt — Earthy Brown', price:1350, cat:'thrift', slot:'outerwear', size:'L', cond:9.5, seller:'nepal_vintage_thrift', av:AV.vintage, rating:4.9, img:U('photo-1434389677669-e08b4cac3105')},
  {id:'p12', name:'Summer Thrift Cargo Shorts', price:750, cat:'cargos', slot:'bottom', size:'M', cond:9.0, seller:'kathmandu_archive', av:AV.archive, rating:4.8, img:U('photo-1594633312681-425c7b97ccd1')},
];
const byId = id => DB.listings.find(p => p.id === id);

let SEED_POSTS = [
  {id:'post1', user:'nepal_vintage_thrift', av:AV.vintage, verified:true, time:'2h ago',
   text:'Just dropped: Rare late 90s vintage oversized corduroy worker jacket in earthy brown + washed graphic tee & relaxed cargo pants. Only one piece available! Size L, condition 9/10. Styled with vintage Converse. #vintage #nepalithrift #streetwear',
   img:U('photo-1488161628813-04466f872be2'), productId:'p1', likes:142, shares:38, reposts:12,
   comments:[
     {user:'Sujit_K', av:AV.sujit, text:'Is the fabric thick?'},
     {user:'nepal_vintage_thrift', av:AV.vintage, text:'Yes, heavy cotton corduroy with lining!', seller:true},
     {user:'priya.stha', av:AV.priya, text:'DM-ed for measurements!'}]},
  {id:'post2', user:'kathmandu_archive', av:AV.archive, verified:true, time:'2h ago',
   text:'Oversized fleece pullover drop — heavyweight fleece, washed twice for that perfect silence-era fit. Another version in-store too. 1-of-1 piece, quick pricing, no restock. Size L · condition 9.5/10 #kathmanduthrift',
   img:U('photo-1556821840-3a63f95609a7'), productId:'p5', likes:98, shares:24, reposts:8,
   comments:[
     {user:'bibek.k', av:AV.bibek, text:'Is the L boxy or slim?'},
     {user:'kathmandu_archive', av:AV.archive, text:'Boxy drop-shoulder. Chest 46\" — fits true oversized.', seller:true}]},
  {id:'post3', user:'pokhara_sneaker_lab', av:AV.sneaker, verified:true, time:'5h ago',
   text:'Cleaned, deodorised & re-laced — vintage court sneakers ready for the streets of Pokhara. Verified thrift, escrow protected. UK 42 · 9/10 #sneakers #pokhara',
   img:U('photo-1549298916-b41d501d3772'), productId:'p9', likes:76, shares:19, reposts:5,
   comments:[{user:'sujit_K', av:AV.sujit, text:'Sole condition looks solid!'}]},
  {id:'post4', user:'himalayan_threads', av:AV.himalaya, verified:true, time:'8h ago',
   text:'Local brand drop: woven-in-Patan windbreaker, recycled shell, made to layer over every thrift tee you own. Small-batch, numbered pieces. Size L · 9.5/10 #localbrand #madeinnepal',
   img:U('photo-1552374196-1ab2a1c593e8'), productId:'p8', likes:131, shares:31, reposts:17,
   comments:[{user:'priya.stha', av:AV.priya, text:'That colour is perfect with olive cargos'}]},
];

const REELS = [
  {productId:'p4', user:'pokhara_sneaker_lab', av:AV.sneaker, caption:'POV: the fit finally teams up — retro canvas lows to finish the corduroy + cargo combo. Escrow protected, no DM games.'},
  {productId:'p1', user:'nepal_vintage_thrift', av:AV.vintage, caption:'90s corduroy worker jacket, earthy brown. Heavy cotton, lined, 1-of-1. Styled raw on the streets of Thamel.'},
  {productId:'p5', user:'kathmandu_archive', av:AV.archive, caption:'Fleece season is loading. Oversized, washed twice, silence-tone fit. Quick pricing while it lasts.'},
  {productId:'p7', user:'kathmandu_archive', av:AV.archive, caption:'Washed black baggies — the bottoms that go with literally everything in your cart.'},
];

/* ════════ DATABASE (localStorage — sabai user-generated data yahi save huncha) ════════ */
const ADMIN_EMAIL = ((window.TT_CONFIG && window.TT_CONFIG.ADMIN_EMAIL) || 'aashish46ak@gmail.com').toLowerCase();
const DB_KEY = 'threadsThriftDBv2';
const clone = o => JSON.parse(JSON.stringify(o));
const normEmail = e => String(e || '').trim().toLowerCase();
const defaultStats = () => ({ sales:0, ordersCompleted:0, withdrawable:0, withdrawn:0 });
const todayStr = () => new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'});

function seedDB(){
  const users = [
    {email:ADMIN_EMAIL, name:'Aashish', handle:'aashish46ak', avatar:'https://i.pravatar.cc/80?img=13', role:'admin', verifiedSeller:true, shop:'threads.thrift', status:'active', joined:'Jan 2026', stats:defaultStats()},
    {email:'aman.thapa@gmail.com', name:'Aman Thapa', handle:'aman_thp', avatar:AV.aman, role:'user', verifiedSeller:false, shop:'', status:'active', joined:'Nov 2026', stats:{sales:48250, ordersCompleted:18, withdrawable:31800, withdrawn:14037.5}},
    {email:'nepal.vintage.thrift@gmail.com', name:'Nepal Vintage Thrift', handle:'nepal_vintage_thrift', avatar:AV.vintage, role:'seller', verifiedSeller:true, shop:'nepal_vintage_thrift', status:'active', joined:'Jan 2026', stats:{sales:96400, ordersCompleted:41, withdrawable:86760, withdrawn:4820}},
    {email:'kathmandu.archive@gmail.com', name:'Kathmandu Archive', handle:'kathmandu_archive', avatar:AV.archive, role:'seller', verifiedSeller:true, shop:'kathmandu_archive', status:'active', joined:'Feb 2026', stats:{sales:62300, ordersCompleted:29, withdrawable:48200, withdrawn:11015}},
    {email:'pokhara.sneakerlab@gmail.com', name:'Pokhara Sneaker Lab', handle:'pokhara_sneaker_lab', avatar:AV.sneaker, role:'seller', verifiedSeller:true, shop:'pokhara_sneaker_lab', status:'active', joined:'Mar 2026', stats:{sales:41800, ordersCompleted:22, withdrawable:30100, withdrawn:9580}},
    {email:'himalayan.threads@gmail.com', name:'Himalayan Threads', handle:'himalayan_threads', avatar:AV.himalaya, role:'seller', verifiedSeller:true, shop:'himalayan_threads', status:'active', joined:'Apr 2026', stats:{sales:38750, ordersCompleted:16, withdrawable:27400, withdrawn:9412.5}},
    {email:'ramesh.thrift@gmail.com', name:'Ramesh Shrestha', handle:'ramesh_thrift', avatar:'https://i.pravatar.cc/80?img=59', role:'user', verifiedSeller:false, shop:'', status:'active', joined:'Dec 2026', stats:defaultStats()},
    {email:'sneakerhead.pkr@gmail.com', name:'Nabin Gurung', handle:'sneakerhead_pkr', avatar:'https://i.pravatar.cc/80?img=68', role:'user', verifiedSeller:false, shop:'', status:'active', joined:'Dec 2026', stats:defaultStats()},
    {email:'priya.stha@gmail.com', name:'Priya Shrestha', handle:'priya.stha', avatar:AV.priya, role:'user', verifiedSeller:false, shop:'', status:'active', joined:'Oct 2026', stats:defaultStats()},
  ];
  const emailOf = handle => (users.find(u => u.handle === handle) || {}).email || '';
  const listings = clone(SEED_PRODUCTS).map(p => ({...p, sellerEmail: emailOf(p.seller), status:'live', featured:false}));
  const posts = clone(SEED_POSTS).map(p => ({...p, userEmail: emailOf(p.user)}));
  return {
    version:1, users, listings, posts,
    orders: [
      {id:'TT-1042', seller:'kathmandu_archive', sellerEmail:emailOf('kathmandu_archive'), buyerEmail:'aman.thapa@gmail.com', buyerName:'Aman Thapa', items:['Washed Black Baggy Jeans','Vintage Band Tee — Washed'], subtotal:2600, delivery:150, total:2750, feePct:5, status:'pending', date:'Dec 10'}
    ],
    payouts: [
      {date:'Dec 8', order:'TT-1031', sale:2450, received:2327.5, feePct:5, sellerEmail:'aman.thapa@gmail.com'},
      {date:'Dec 3', order:'TT-1018', sale:3800, received:3610, feePct:5, sellerEmail:'aman.thapa@gmail.com'},
      {date:'Nov 27', order:'TT-1004', sale:1650, received:1567.5, feePct:5, sellerEmail:'aman.thapa@gmail.com'},
    ],
    verifications: [
      {id:'ver1', email:'ramesh.thrift@gmail.com', name:'Ramesh Shrestha', shop:'ramesh_thrift_patan', phone:'9841011111', idType:'Citizenship', idNumber:'27-01-78-04521', address:'Patan Dhoka, Lalitpur', fileName:'citizenship-ramesh.jpg', status:'pending', createdAt:'Dec 11'},
      {id:'ver2', email:'sneakerhead.pkr@gmail.com', name:'Nabin Gurung', shop:'sneakerhead_pkr', phone:'9841022222', idType:'Passport', idNumber:'P99887766', address:'Lakeside, Pokhara', fileName:'passport-nabin.png', status:'pending', createdAt:'Dec 12'},
      {id:'ver3', email:'nepal.vintage.thrift@gmail.com', name:'Nepal Vintage Thrift', shop:'nepal_vintage_thrift', phone:'9841033333', idType:'Business Registration', idNumber:'BR-2081-4412', address:'Thamel Marg, Kathmandu', fileName:'business-reg.jpg', status:'approved', createdAt:'Jan 04', reviewedBy:ADMIN_EMAIL},
    ],
    settings: { feePercent:5, deliveryFee:150, announcement:'' },
    activity: [ {text:'PLATFORM LAUNCHED — threads.thrift live', at:'Dec 12', by:'system'} ],
    carts: { guest:['p1','p2','p3','p4'] },
    savedBy: { guest:['p3','p5'] },
    sessionEmail: null
  };
}
function loadDB(){
  try {
    const raw = localStorage.getItem(DB_KEY);
    if(raw){ const db = JSON.parse(raw); if(db && db.users && db.listings && db.posts && db.settings){ db.version = db.version || 1; return db; } }
  } catch(e){ /* corrupted → reseed */ }
  const db = seedDB(); try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch(e){}
  return db;
}
let DB = loadDB();
function saveDB(){ try { localStorage.setItem(DB_KEY, JSON.stringify(DB)); } catch(e){} queueServerPush(); }
function logActivity(text){ DB.activity.unshift({text, at:todayStr(), by:(currentUser() && currentUser().email) || 'system'}); DB.activity = DB.activity.slice(0,80); saveDB(); }

/* ── user helpers ── */
const userByEmail = e => DB.users.find(u => normEmail(u.email) === normEmail(e));
const userByHandle = h => DB.users.find(u => u.handle === h || u.shop === h);
function currentUser(){ return DB.sessionEmail ? userByEmail(DB.sessionEmail) : null; }
const isAdmin = () => { const u = currentUser(); return !!(u && u.role === 'admin' && normEmail(u.email) === ADMIN_EMAIL); };
function isVerifiedSeller(){ const u = currentUser(); return !!(u && (u.verifiedSeller || u.role === 'admin')); }
function canListItems(){ const u = currentUser(); return isVerifiedSeller() && (!u || u.status !== 'suspended'); }
function pendingVerification(email){ return DB.verifications.find(v => normEmail(v.email) === normEmail(email) && v.status === 'pending'); }
function isHandleVerified(handle){ const u = userByHandle(handle); return !!(u && (u.verifiedSeller || u.role === 'admin')); }
const feePct = () => Number(DB.settings.feePercent) || 0;
const deliveryFeeAmt = () => Number(DB.settings.deliveryFee) || 0;

/* ── state ── */
let cart = [];
let saved = new Set();
let liked = new Set(), reposted = new Set(), followedSellers = new Set(['nepal_vintage_thrift','kathmandu_archive']);
let activeView = 'feed', activeCat = 'all', savedOnly = false, searchQ = '', feedFilter = null;
let cartMode = 'fashion', createMode = 'post';

/* seller stats object — login gareko user ko stats sanga bind huncha (guest = demo Aman account) */
let seller = defaultStats();
function bindSeller(){
  const u = currentUser() || userByEmail('aman.thapa@gmail.com') || DB.users[0];
  seller = u ? u.stats : defaultStats();
  if(!seller.sales && seller.sales !== 0) seller = defaultStats();
}
function cartKey(){ const u = currentUser(); return u ? u.email : 'guest'; }
function loadCartForUser(){
  const k = cartKey();
  cart = [...(DB.carts[k] || [])];
  saved = new Set(DB.savedBy[k] || []);
  renderCart(); refreshAddButtons(); updateBadges();
}
function saveCart(){ DB.carts[cartKey()] = [...cart]; DB.savedBy[cartKey()] = [...saved]; saveDB(); }

/* ── icons ── */
const I = {
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  comment:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  repost:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  bookmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  check:'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
};

/* ── toast ── */
function toast(msg){
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  $('#toastWrap').appendChild(t);
  setTimeout(()=>{ t.classList.add('out'); setTimeout(()=>t.remove(), 350); }, 2600);
}

/* ════════ FEED ════════ */
function postMatches(post){
  if(feedFilter === 'following' && !followedSellers.has(post.user) && post.user !== 'aman_thp') return false;
  if(feedFilter === 'near' && !post.verified) return false;
  if(!searchQ) return true;
  const prod = post.productId ? byId(post.productId) : null;
  const hay = `${post.user} ${post.text} ${prod ? prod.name+' '+CAT_LABEL[prod.cat] : ''}`.toLowerCase();
  return hay.includes(searchQ);
}
function renderFeed(){
  const list = $('#feedList');
  const posts = DB.posts.filter(postMatches);
  $('#feedEmpty').classList.toggle('hidden', posts.length > 0);
  list.innerHTML = posts.map(post => {
    const _p = post.productId ? byId(post.productId) : null;
    const prod = (_p && _p.status !== 'removed') ? _p : null;
    const inCart = prod && cart.includes(prod.id);
    const isFollowing = followedSellers.has(post.user);
    const isMe = post.user === 'aman_thp' || (currentUser() && post.user === currentUser().handle);
    return `<article class="post" data-post="${post.id}">
      <div class="post-head">
        <div class="post-ava"><img src="${post.av}" alt="${esc(post.user)}">
          ${isMe ? '' : `<button class="follow-plus ${isFollowing?'on':''}" data-follow="${esc(post.user)}" title="${isFollowing?'Following':'Follow'}">${isFollowing?'✓':'+'}</button>`}
        </div>
        <div>
          <div class="post-user">${esc(post.user)}
            ${(post.verified || isHandleVerified(post.user)) ? `<span class="badge-verified">${I.check} Verified Seller</span>` : ''}
            <span class="post-meta">· ${post.time}</span>
          </div>
        </div>
        <button class="post-menu" data-menu="${post.id}">···</button>
      </div>
      <p class="post-text">${formatText(post.text)}</p>
      ${post.img ? `<div class="post-img"><img src="${post.img}" alt="Outfit photo by ${esc(post.user)}" loading="lazy"></div>` : ''}
      ${prod ? `<div class="product-strip">
          <p>${esc(prod.name)} <span>· Size ${prod.size} · ${fmt(prod.price)}</span></p>
          <button class="btn-add-cart ${inCart?'in-cart':''}" data-add="${prod.id}" ${inCart?'disabled':''}>${inCart ? '✓ In Your Cart — Escrow Protected' : `[+]&nbsp; Add to Cart — ${fmt(prod.price)}`}</button>
        </div>` : ''}
      <div class="post-actions">
        <button class="act-btn ${liked.has(post.id)?'liked':''}" data-like="${post.id}">${I.heart}<span>${post.likes}</span></button>
        <button class="act-btn" data-focus-comment="${post.id}">${I.comment}<span>${post.comments.length}</span></button>
        <button class="act-btn ${reposted.has(post.id)?'reposted':''}" data-repost="${post.id}">${I.repost}<span>${post.reposts||0}</span></button>
        <button class="act-btn" data-share="${post.id}">${I.share}</button>
        ${prod ? `<button class="act-btn saved-btn ${saved.has(prod.id)?'on':''}" data-save="${prod.id}" style="margin-left:auto">${I.bookmark}</button>` : ''}
      </div>
      <div class="post-comments">
        ${post.comments.map(c => `<div class="comment-line"><img src="${c.av}" alt=""><p><b>${esc(c.user)}</b> <span class="${c.seller?'seller-reply':''}">${esc(c.text)}</span></p></div>`).join('')}
        <div class="add-comment">
          <img src="${currentUser() ? currentUser().avatar : AV.aman}" alt="">
          <input id="ci-${post.id}" placeholder="Add a comment… ask about measurements, fabric, fit" maxlength="180">
          <button data-comment-post="${post.id}">Post</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

/* ════════ SHOP ════════ */
const CATS = [['all','All'],['jackets','Jackets'],['tees','Tees'],['cargos','Cargos'],['sneakers','Sneakers'],['local','Local Brands'],['thrift','Thrift Finds']];
function renderChips(){
  $('#filterChips').innerHTML = CATS.map(([k,label]) => `<button class="chip ${activeCat===k?'active':''}" data-cat="${k}">${label}</button>`).join('');
}
function shopItems(){
  let items = DB.listings.filter(p => {
    if(p.status && p.status !== 'live') return false;
    if(savedOnly && !saved.has(p.id)) return false;
    if(activeCat !== 'all' && p.cat !== activeCat) return false;
    const sz = $('#sizeFilter').value; if(sz && p.size !== sz) return false;
    const cond = parseFloat($('#condFilter').value); if(cond && p.cond < cond) return false;
    if(searchQ && !`${p.name} ${p.seller} ${CAT_LABEL[p.cat]} ${p.slot}`.toLowerCase().includes(searchQ)) return false;
    return true;
  });
  const sort = $('#sortSel').value;
  if(sort === 'featured') items.sort((a,b)=>(b.featured?1:0)-(a.featured?1:0));
  if(sort === 'low') items.sort((a,b)=>a.price-b.price);
  if(sort === 'high') items.sort((a,b)=>b.price-a.price);
  if(sort === 'cond') items.sort((a,b)=>b.cond-a.cond);
  return items;
}
function renderShop(){
  renderChips();
  const items = shopItems();
  $('#shopTitle').innerHTML = savedOnly ? `Saved Fits <span class="badge-verified">${I.check} Verified thrift</span>` : `Shop <span class="badge-verified">${I.check} Verified thrift</span>`;
  $('#shopCount').textContent = `${items.length} piece${items.length!==1?'s':''} · escrow protected`;
  $('#shopEmpty').classList.toggle('hidden', items.length > 0);
  $('#shopGrid').innerHTML = items.map(p => {
    const inCart = cart.includes(p.id), isSaved = saved.has(p.id);
    return `<article class="shop-card">
      <div class="img-wrap"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy" onerror="this.src='${U('photo-1445205170230-053b83016050')}'">
        <span class="cond-chip">${p.cond.toFixed(1)}/10 · 1-of-1</span>
        <button class="save-btn ${isSaved?'on':''}" data-save="${p.id}" aria-label="Save fit">${I.bookmark}</button>
      </div>
      <div class="shop-body">
        <h4>${esc(p.name)}</h4>
        <div class="tag-row">
          <span class="tag">${CAT_LABEL[p.cat]}</span><span class="tag">Size ${p.size}</span><span class="tag">Condition ${p.cond.toFixed(1)}/10</span>
          <span class="tag green">Escrow Protected</span>
        </div>
        <div class="seller-row"><img src="${p.av}" alt=""><span>${esc(p.seller)}</span><span class="verified" style="width:14px;height:14px;font-size:8px">✓</span><span class="star">★ ${typeof p.rating === 'number' ? p.rating.toFixed(1) : 'New'}</span></div>
        <div class="shop-foot">
          <div class="price">${fmt(p.price)}<small>+ ${fmt(deliveryFeeAmt())} delivery</small></div>
          <button class="btn-add-sm ${inCart?'in-cart':''}" data-add="${p.id}" ${inCart?'disabled':''}>${inCart?'✓ In Cart':'+ Add'}</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

/* ════════ REELS ════════ */
function renderReels(){
  $('#reelsList').innerHTML = REELS.filter(r => { const p = byId(r.productId); return p && p.status !== 'removed'; }).map((r,i) => {
    const p = byId(r.productId); const inCart = cart.includes(p.id);
    return `<div class="reel">
      <img src="${p.img.replace('w=900','w=800')}" alt="${esc(p.name)}" loading="lazy">
      <span class="reel-play">▶ SHOT ${i+1}</span>
      <div class="reel-grad">
        <div class="reel-user"><img src="${r.av}" alt="">${esc(r.user)} <span class="verified" style="width:15px;height:15px;font-size:9px">✓</span></div>
        <p>${esc(r.caption)}</p>
        <div class="reel-foot">
          <div class="reel-price">${fmt(p.price)}<small>${esc(p.name)} · Size ${p.size}</small></div>
          <button class="reel-add ${inCart?'in-cart':''}" data-add="${p.id}" ${inCart?'disabled':''}>${inCart?'✓ In Cart':'+ Add to Cart'}</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

/* ════════ CART ════════ */
function cartTotals(){
  const subtotal = cart.reduce((s,id)=>s+(byId(id)?.price||0),0);
  const delivery = cart.length ? deliveryFeeAmt() : 0;
  const fee = Math.round(subtotal * feePct() / 100);
  return { subs: subtotal, fee, sellerGet: subtotal - fee, delivery, total: subtotal+delivery };
}
function outfitMatch(products){
  const present = new Set(products.map(p=>p.slot));
  const all = ['outerwear','top','bottom','footwear'];
  const missing = all.filter(s=>!present.has(s));
  let score = Math.round((present.size/4)*70 + Math.min(products.length*5,22));
  if(products.length===4 && missing.length===0) score = 92;
  if(products.length===0) score = 0;
  return { score: Math.min(score,97), missing };
}
function updateBadges(){
  $('#dockBadge').textContent = cart.length;
  $('#dockBadge').style.display = cart.length ? 'grid' : 'none';
  $('#cartCountBadge').textContent = `${cart.length} item${cart.length!==1?'s':''}`;
  $('#savedCount').textContent = saved.size;
  $('#miniWithdrawable').textContent = fmt(seller.withdrawable);
}
function refreshAddButtons(){
  const items = cart.length ? cart : null; void items;
  $$('[data-add]').forEach(btn => {
    const id = btn.dataset.add, inCart = cart.includes(id), p = byId(id);
    if(inCart){ btn.classList.add('in-cart'); btn.disabled = true;
      btn.innerHTML = btn.classList.contains('reel-add') ? '✓ In Cart' : btn.classList.contains('btn-add-sm') ? '✓ In Cart' : '✓ In Your Cart — Escrow Protected';
    } else { btn.classList.remove('in-cart'); btn.disabled = false;
      btn.innerHTML = btn.classList.contains('reel-add') ? '+ Add to Cart' : btn.classList.contains('btn-add-sm') ? `+ Add` : `[+]&nbsp; Add to Cart — ${fmt(p.price)}`;
    }
  });
}
function renderCart(){
  const products = cart.map(byId).filter(Boolean);
  const t = cartTotals();
  /* fashion canvas */
  const canvas = $('#fashionCanvas');
  if(!products.length){
    canvas.innerHTML = `<div class="canvas-empty"><div class="ghost">👕</div><h4>Your outfit canvas is empty</h4><p>Add a jacket, tee, cargo &amp; sneakers from the feed or shop and see them styled together here.</p><button data-goto-shop>Browse verified thrift →</button></div>`;
  } else {
    canvas.innerHTML = products.map(p => `<div class="canvas-item">
      <div class="ci-img"><img src="${p.img}" alt="${esc(p.name)}"></div>
      <span class="ci-cat">${SLOT_LABEL[p.slot]||'Piece'}</span>
      <div class="ci-label"><button class="ci-remove" data-remove-cart="${p.id}" title="Remove">×</button><b>${esc(p.name)}</b><span>${fmt(p.price)}</span></div>
    </div>`).join('');
  }
  const m = outfitMatch(products);
  $('#matchBarFill').style.width = m.score + '%';
  $('#matchText').textContent = products.length ? `Outfit Match: ${m.score}% · Total ${products.length} item${products.length!==1?'s':''}` : 'Outfit Match: —';
  $('#matchHint').textContent = !products.length ? '' :
    m.missing.length ? `Complete the fit: add ${m.missing.map(s=>SLOT_LABEL[s]).join(' + ')}` :
    '✓ Full fit — outerwear, top, bottoms & footwear matched';
  /* list view */
  $('#listViewWrap').innerHTML = products.length ? `<div>${products.map(p => `<div class="list-row">
      <img src="${p.img}" alt=""><div class="lr-info"><h4>${esc(p.name)}</h4><p>${CAT_LABEL[p.cat]} · Size ${p.size} · ${p.cond.toFixed(1)}/10 · ${esc(p.seller)}</p></div>
      <span class="lr-price">${fmt(p.price)}</span><button class="lr-remove" data-remove-cart="${p.id}">×</button></div>`).join('')}</div>`
    : `<div class="canvas-empty" style="padding:28px 10px"><div class="ghost">🛒</div><h4>Cart is empty</h4><p>1-of-1 thrift sells fast — grab your piece before someone else does.</p></div>`;
  /* totals */
  $('#tSubtotal').textContent = fmt(t.subs);
  $('#tDelivery').textContent = fmt(t.delivery);
  $('#tTotal').textContent = fmt(t.total);
  $('#tSellerGet').textContent = fmt(t.sellerGet);
  $('#tFee').textContent = fmt(t.fee);
  $('#tSplit').style.display = cart.length ? '' : 'none';
  document.querySelector('.t-row.split.fee').style.display = cart.length ? '' : 'none';
  $('#checkoutBtn').disabled = !cart.length;
  updateBadges();
}
function addToCart(id){
  const p = byId(id); if(!p) return;
  if(cart.includes(id)){ toast(`Already in your cart — ${p.name} is 1-of-1`); return; }
  cart.push(id); renderCart(); refreshAddButtons();
  toast(`Added ${p.name} · ${fmt(p.price)} — Escrow protected`);
}
function removeFromCart(id){
  const p = byId(id);
  cart = cart.filter(x=>x!==id); renderCart(); refreshAddButtons();
  if(p) toast(`Removed ${p.name} from cart`);
}

/* ════════ DASHBOARD / ESCROW ════════ */
const escrowLocked = () => DB.orders.filter(o=>o.status==='pending').reduce((s,o)=>s+o.total,0);
function renderDashboard(){
  const fee = feePct();
  $('#statSales').textContent = fmt(seller.sales);
  $('#statSalesOrders').textContent = `${seller.ordersCompleted} completed orders`;
  $('#statFee').textContent = fmt(seller.sales*fee/100);
  $('#statEscrow').textContent = fmt(escrowLocked());
  $('#statWithdrawable').textContent = fmt(seller.withdrawable);
  $('#miniWithdrawable').textContent = fmt(seller.withdrawable);
  $('#feeBarText').textContent = `Seller ${100-fee}% · Platform ${fee}%`;
  const sp = document.querySelector('.fee-bar .seller-part'), pp = document.querySelector('.fee-bar .platform-part');
  if(sp) sp.style.flex = (100-fee); if(pp) pp.style.flex = fee;
  const u = currentUser();
  const visibleOrders = (u && u.role !== 'admin') ? DB.orders.filter(o => normEmail(o.sellerEmail) === normEmail(u.email) || normEmail(o.buyerEmail) === normEmail(u.email)) : DB.orders;
  const pending = visibleOrders.filter(o=>o.status==='pending');
  $('#escrowOrders').innerHTML = pending.length ? pending.map(o => {
      const of = (o.feePct != null ? o.feePct : fee);
      return `<div class="escrow-order">
      <div class="eo-top"><b>${o.id} · ${fmt(o.total)} held in escrow</b><span class="eo-status">⏳ Awaiting delivery confirmation</span></div>
      <p class="eo-items">${o.items.map(esc).join(' · ')}<br>Seller: @${esc(o.seller)} · Buyer: ${esc(o.buyerName || o.buyerEmail || 'guest')} · ${esc(o.date)} · Payout on confirmation: seller ${fmt(o.subtotal*(100-of)/100)} (${100-of}%) · fee ${fmt(o.subtotal*of/100)} (${of}%)</p>
      <div class="eo-bottom"><small>Demo: simulate the buyer confirming delivery</small><button class="btn-confirm" data-confirm-order="${o.id}">Confirm delivery → release payout</button></div>
    </div>`;}).join('')
    : `<p class="dash-note" style="margin-bottom:14px">No funds currently locked in escrow. New checkout orders will appear here.</p>`;
  const myPayouts = (u && u.role !== 'admin') ? DB.payouts.filter(p => normEmail(p.sellerEmail) === normEmail(u.email)) : DB.payouts;
  $('#payoutBody').innerHTML = myPayouts.map(p => { const pf = (p.feePct != null ? p.feePct : fee); return `<tr><td>${p.date}</td><td>${p.order}</td><td>${fmt(p.sale)}</td><td>−${fmt(p.sale*pf/100)} (${pf}%)</td><td><b>${fmt(p.received)}</b></td><td><span class="pill-ok">✓ Released to wallet</span></td></tr>`; }).join('')
    + `<tr><td colspan="5" style="color:var(--muted)">Already withdrawn to eSewa</td><td><b>${fmt(seller.withdrawn)}</b></td></tr>`;
}
function confirmDelivery(orderId){
  const o = DB.orders.find(x=>x.id===orderId); if(!o || o.status!=='pending') return;
  const of = (o.feePct != null ? o.feePct : feePct());
  o.status = 'released';
  const fee = Math.round(o.subtotal*of/100), payout = o.subtotal - fee;
  const sellerUser = userByEmail(o.sellerEmail) || userByHandle(o.seller) || currentUser();
  if(sellerUser){ sellerUser.stats.sales += o.subtotal; sellerUser.stats.ordersCompleted += 1; sellerUser.stats.withdrawable += payout; }
  DB.payouts.unshift({date:todayStr(), order:o.id, sale:o.subtotal, received:payout, feePct:of, sellerEmail:(sellerUser && sellerUser.email) || o.sellerEmail || ''});
  logActivity(`Order ${o.id} delivered — ${fmt(fee)} fee (${of}%) · ${fmt(payout)} released to ${sellerUser ? sellerUser.handle : o.seller}`);
  saveDB(); bindSeller(); renderDashboard(); if(activeView==='admin') renderAdmin(); updateBadges();
  toast(`Delivery confirmed ✓ ${fmt(o.total)} released — fee ${fmt(fee)} (${of}%) · seller wallet +${fmt(payout)} (${100-of}%)`);
}

/* ════════ VIEWS / NAV ════════ */
function setView(view){
  if(view === 'admin' && !isAdmin()){
    if(!currentUser()) openLogin();
    else toast('⛔ Admin Panel ko access platform owner (' + ADMIN_EMAIL + ') lai matra chha');
    return;
  }
  activeView = view;
  document.body.dataset.view = view;
  ['feed','shop','shots','dashboard','admin'].forEach(v => { const el = $('#view-'+v); if(el) el.classList.toggle('hidden', v!==view); });
  $('#modeFeed').classList.toggle('active', view==='feed' || view==='shots');
  $('#modeShop').classList.toggle('active', view==='shop');
  $$('.dock-btn').forEach(b => b.classList.toggle('active', b.dataset.dock===view));
  if(view==='dashboard') renderDashboard();
  if(view==='admin') renderAdmin();
  window.scrollTo({top:0, behavior:'smooth'});
  $('#notifPop').classList.add('hidden');
}
function openCartDock(){
  if(window.innerWidth <= 880){
    document.body.dataset.view = 'cart';
    $$('.dock-btn').forEach(b => b.classList.toggle('active', b.dataset.dock==='cart'));
    window.scrollTo({top:0, behavior:'smooth'});
  } else {
    const card = $('#cartCard'); card.scrollIntoView({behavior:'smooth', block:'center'});
    card.classList.remove('cart-flash'); void card.offsetWidth; card.classList.add('cart-flash');
  }
}

/* ════════ MODALS ════════ */
const openOverlay = id => { $('#'+id).classList.remove('hidden'); document.body.style.overflow='hidden'; };
const closeOverlay = id => { $('#'+id).classList.add('hidden'); document.body.style.overflow=''; };
function openCreate(mode){
  if(!currentUser()){ openLogin(); toast('Post/listing garna pahila Google sign-in garnus'); return; }
  if(currentUser().status === 'suspended'){ toast('⛔ Your account is suspended — admin lai contact garnus'); return; }
  setCreateMode(mode || 'post');
  openOverlay('createOverlay');
}
function openLogin(){ openOverlay('authOverlay'); }
function setCreateMode(mode){
  createMode = mode;
  $('#tabPost').classList.toggle('active', mode==='post');
  $('#tabList').classList.toggle('active', mode==='list');
  $$('.list-only').forEach(el => el.classList.toggle('hidden', mode!=='list'));
  $('#listWarn').classList.toggle('hidden', !(mode==='list' && !canListItems()));
  $('#createSubmit').textContent = mode==='list' ? 'List Item for Sale · Escrow Protected' : 'Post to Feed';
}
function openVerify(){
  closeOverlay('createOverlay');
  if(!currentUser()){ openLogin(); toast('Verification apply garna pahila Google sign-in garnus'); return; }
  openOverlay('verifyOverlay');
}

function openCheckout(){
  if(!cart.length){ toast('Your cart is empty — add a piece first'); return; }
  if(!currentUser()){ openLogin(); toast('Checkout garna pahila Google sign-in garnus'); return; }
  const products = cart.map(byId), t = cartTotals();
  $('#checkoutFormWrap').classList.remove('hidden'); $('#checkoutSuccess').classList.add('hidden');
  $('#coItems').innerHTML = products.map(p => `<div class="co-item"><img src="${p.img}" alt=""><b>${esc(p.name)}</b><span>${fmt(p.price)}</span></div>`).join('');
  $('#coSubtotal').textContent = fmt(t.subs); $('#coDelivery').textContent = fmt(t.delivery);
  $('#coTotal').textContent = fmt(t.total); $('#coFee').textContent = fmt(t.fee); $('#coSeller').textContent = fmt(t.sellerGet);
  openOverlay('checkoutOverlay');
}

/* ════════ EVENTS ════════ */
document.addEventListener('click', e => {
  const adm = e.target.closest('[data-admin-action]');
  if(adm){
    if(!isAdmin()){ toast('⛔ Yo action platform owner (' + ADMIN_EMAIL + ') lai matra chha'); return; }
    const act = adm.dataset.adminAction, key = adm.dataset.key;
    if(act === 'approve-verification' || act === 'reject-verification'){
      const v = DB.verifications.find(x=>x.id===key); if(!v) return;
      v.status = act === 'approve-verification' ? 'approved' : 'rejected'; v.reviewedBy = currentUser().email; v.reviewedAt = todayStr();
      const usr = userByEmail(v.email);
      if(usr && v.status === 'approved'){ usr.verifiedSeller = true; usr.role = 'seller'; usr.shop = v.shop; }
      logActivity(`${v.status==='approved'?'✓ Approved':'✕ Rejected'} seller verification — ${v.shop} (${v.email})`);
      saveDB(); applyAuthUI(); renderFeed(); renderAdmin();
      toast(v.status==='approved' ? `✓ ${v.shop} lai Verified Seller banaiyo` : `✕ ${v.shop} ko verification reject bhayo`);
      return;
    }
    if(act === 'toggle-verify-user'){
      const usr = userByEmail(key); if(!usr) return;
      if(normEmail(key) === ADMIN_EMAIL){ toast('Platform owner sada verified huncha'); return; }
      usr.verifiedSeller = !usr.verifiedSeller; if(usr.verifiedSeller) usr.role = 'seller';
      logActivity(`${usr.verifiedSeller?'✓ Verified seller':'✕ Unverified'} user ${usr.handle} (${usr.email})`);
      saveDB(); applyAuthUI(); renderFeed(); renderAdmin();
      toast(usr.verifiedSeller ? `✓ ${usr.handle} Verified Seller bhayo` : `${usr.handle} ko verified badge hataiyo`);
      return;
    }
    if(act === 'toggle-suspend'){
      const usr = userByEmail(key); if(!usr) return;
      if(normEmail(key) === ADMIN_EMAIL){ toast('⛔ Platform owner lai suspend garna mildaina'); return; }
      usr.status = usr.status === 'suspended' ? 'active' : 'suspended';
      logActivity(`${usr.status==='suspended'?'Suspended':'Reactivated'} user ${usr.handle} (${usr.email})`);
      saveDB(); renderAdmin(); renderFeed();
      toast(usr.status==='suspended' ? `⛔ ${usr.handle} suspended` : `✓ ${usr.handle} reactivated`);
      return;
    }
    if(act === 'toggle-feature'){
      const p = byId(key); if(!p) return;
      p.featured = !p.featured;
      logActivity(`${p.featured?'★ Featured':'Unfeatured'} listing ${p.name}`);
      saveDB(); renderAdmin(); renderShop();
      toast(p.featured ? `★ Featured: ${p.name}` : `Unfeatured: ${p.name}`);
      return;
    }
    if(act === 'toggle-listing'){
      const p = byId(key); if(!p) return;
      p.status = p.status === 'live' ? 'removed' : 'live';
      if(p.status === 'removed'){
        Object.keys(DB.carts).forEach(k => DB.carts[k] = DB.carts[k].filter(id => id !== key));
        cart = cart.filter(id => id !== key); renderCart(); refreshAddButtons();
      }
      logActivity(`${p.status==='live'?'Restored':'Removed'} listing ${p.name} (@${p.seller})`);
      saveDB(); renderAdmin(); renderShop(); renderFeed();
      toast(p.status==='live' ? `✓ Restored: ${p.name}` : `🗑 Removed: ${p.name}`);
      return;
    }
    if(act === 'refund-order'){
      const o = DB.orders.find(x=>x.id===key); if(!o || o.status!=='pending') return;
      o.status = 'refunded';
      logActivity(`Order ${o.id} refunded — ${fmt(o.total)} escrow bata farkaiyo`);
      saveDB(); renderAdmin(); renderDashboard();
      toast(`💸 Order ${o.id} refunded — ${fmt(o.total)} released from escrow`);
      return;
    }
    if(act === 'reset-demo'){
      if(!adm.dataset.armed){ adm.dataset.armed = '1'; adm.textContent = 'Pakka reset garne? Click again'; setTimeout(()=>{ if(adm.isConnected){ delete adm.dataset.armed; adm.textContent = 'Reset demo data'; } }, 3000); return; }
      localStorage.removeItem(DB_KEY); location.reload(); return;
    }
    return;
  }
  const add = e.target.closest('[data-add]');            if(add){ addToCart(add.dataset.add); return; }
  const rem = e.target.closest('[data-remove-cart]');    if(rem){ removeFromCart(rem.dataset.removeCart); return; }
  const like = e.target.closest('[data-like]');
  if(like){ const post = DB.posts.find(p=>p.id===like.dataset.like);
    if(liked.has(post.id)){ liked.delete(post.id); post.likes--; } else { liked.add(post.id); post.likes++; }
    like.classList.toggle('liked', liked.has(post.id)); like.querySelector('span').textContent = post.likes; saveDB(); return; }
  const rep = e.target.closest('[data-repost]');
  if(rep){ const post = DB.posts.find(p=>p.id===rep.dataset.repost);
    if(reposted.has(post.id)){ reposted.delete(post.id); post.reposts--; } else { reposted.add(post.id); post.reposts++; toast('Reposted to your followers'); }
    rep.classList.toggle('reposted', reposted.has(post.id)); rep.querySelector('span').textContent = post.reposts; saveDB(); return; }
  const share = e.target.closest('[data-share]');
  if(share){ const url = `https://threads.thrift/p/${share.dataset.share}`;
    if(navigator.clipboard) navigator.clipboard.writeText(url).catch(()=>{});
    toast('Link copied — threads.thrift/p/' + share.dataset.share); return; }
  const foc = e.target.closest('[data-focus-comment]');
  if(foc){ const inp = document.getElementById('ci-'+foc.dataset.focusComment); if(inp) inp.focus(); return; }
  const cmt = e.target.closest('[data-comment-post]');
  if(cmt){ submitComment(cmt.dataset.commentPost); return; }
  const save = e.target.closest('[data-save]');
  if(save){ const id = save.dataset.save, p = byId(id);
    if(saved.has(id)){ saved.delete(id); toast(`Removed ${p.name} from Saved Fits`); }
    else { saved.add(id); toast(`Saved ${p.name} to Saved Fits`); }
    $$(`[data-save="${id}"]`).forEach(b=>b.classList.toggle('on', saved.has(id)));
    updateBadges(); saveCart(); if(savedOnly) renderShop(); return; }
  const fol = e.target.closest('[data-follow]');
  if(fol){ const u = fol.dataset.follow;
    if(followedSellers.has(u)){ followedSellers.delete(u); toast(`Unfollowed @${u}`); }
    else { followedSellers.add(u); toast(`Following @${u} — verified seller ✓`); }
    renderFeed(); return; }
  const cat = e.target.closest('[data-cat]');            if(cat){ activeCat = cat.dataset.cat; renderShop(); return; }
  const conf = e.target.closest('[data-confirm-order]'); if(conf){ confirmDelivery(conf.dataset.confirmOrder); return; }
  const menu = e.target.closest('[data-menu]');          if(menu){ toast('Post options: Save · Mute @seller · Report (demo)'); return; }
  if(e.target.closest('[data-goto-shop]')){ setView('shop'); return; }
  const close = e.target.closest('[data-close]');        if(close){ closeOverlay(close.dataset.close); return; }
  if(e.target.classList.contains('overlay')){ e.target.classList.add('hidden'); document.body.style.overflow=''; return; }
  const dock = e.target.closest('.dock-btn');
  if(dock){ const v = dock.dataset.dock;
    if(v==='cart'){ openCartDock(); }
    else if(v==='shop'){ savedOnly=false; setView('shop'); renderShop(); }
    else setView(v);
    return; }
  const side = e.target.closest('[data-nav]');
  if(side){ const n = side.dataset.nav;
    $$('.side-link').forEach(b=>b.classList.remove('active')); side.classList.add('active');
    if(n==='following'){ feedFilter='following'; $('#feedFilterText').textContent='Showing verified sellers you follow'; $('#feedFilterRow').classList.remove('hidden'); setView('feed'); renderFeed(); }
    if(n==='near'){ feedFilter='near'; $('#feedFilterText').textContent='Verified sellers near Lalitpur · within 5 km'; $('#feedFilterRow').classList.remove('hidden'); setView('feed'); renderFeed(); toast('📍 12 verified thrift sellers near you'); }
    if(n==='saved'){ savedOnly=true; setView('shop'); renderShop(); }
    if(n==='calendar'){ openOverlay('calendarOverlay'); }
    return; }
  const notify = e.target.closest('.notify-btn');
  if(notify){ const on = notify.classList.toggle('notified'); notify.textContent = on ? '✓ Notified' : 'Notify me'; if(on) toast('🔔 We’ll ping you before the drop'); return; }
  if(!e.target.closest('#bellBtn') && !e.target.closest('#notifPop')) $('#notifPop').classList.add('hidden');
});
document.addEventListener('keydown', e => {
  if(e.key === 'Enter' && e.target.id && e.target.id.startsWith('ci-')){ e.preventDefault(); submitComment(e.target.id.slice(3)); }
  if(e.key === 'Escape'){ $$('.overlay').forEach(o=>o.classList.add('hidden')); document.body.style.overflow=''; $('#notifPop').classList.add('hidden'); }
});
function submitComment(postId){
  const inp = document.getElementById('ci-'+postId); if(!inp) return;
  const text = inp.value.trim(); if(!text){ inp.focus(); return; }
  const post = DB.posts.find(p=>p.id===postId);
  const cu = currentUser();
  post.comments.push(cu ? {user:cu.handle, av:cu.avatar, text} : {user:'guest', av:'https://i.pravatar.cc/60?img=5', text});
  saveDB();
  renderFeed();
  const fresh = document.getElementById('ci-'+postId); if(fresh) fresh.placeholder = 'Comment posted ✓ — seller will reply here';
  toast('Comment posted');
}

/* top bar + misc bindings */
$('#modeFeed').addEventListener('click', ()=>setView('feed'));
$('#modeShop').addEventListener('click', ()=>{ savedOnly=false; setView('shop'); renderShop(); });
$('#logoHome').addEventListener('click', e=>{ e.preventDefault(); feedFilter=null; $('#feedFilterRow').classList.add('hidden'); setView('feed'); renderFeed(); });
$('#searchInput').addEventListener('input', e => { searchQ = e.target.value.trim().toLowerCase(); renderFeed(); renderShop(); });
$('#bellBtn').addEventListener('click', e=>{ e.stopPropagation(); $('#notifPop').classList.toggle('hidden'); });
$('#dmBtn').addEventListener('click', ()=>toast('💬 priya.stha: “DM-ed for measurements!” — replies stay on-thread here'));
$('#topAvatar').addEventListener('click', ()=>{ if(currentUser()) setView('dashboard'); else openLogin(); });
$('#createTopBtn').addEventListener('click', ()=>openCreate('post'));
$('#dockCreate').addEventListener('click', ()=>openCreate('post'));
$('#composerOpen').addEventListener('click', ()=>openCreate('post'));
$('#composerListBtn').addEventListener('click', ()=>openCreate('list'));
$('#clearFeedFilter').addEventListener('click', ()=>{ feedFilter=null; $('#feedFilterRow').classList.add('hidden'); renderFeed(); });
$('#sizeFilter').addEventListener('change', renderShop);
$('#condFilter').addEventListener('change', renderShop);
$('#sortSel').addEventListener('change', renderShop);
$('#clearFilters').addEventListener('click', ()=>{ activeCat='all'; savedOnly=false; $('#sizeFilter').value=''; $('#condFilter').value='0'; $('#sortSel').value='featured'; $('#searchInput').value=''; searchQ=''; renderShop(); renderFeed(); });
$('#toggleFashion').addEventListener('click', ()=>setCartMode('fashion'));
$('#toggleList').addEventListener('click', ()=>setCartMode('list'));
function setCartMode(mode){
  cartMode = mode;
  $('#toggleFashion').classList.toggle('active', mode==='fashion');
  $('#toggleList').classList.toggle('active', mode==='list');
  $('#fashionCanvasWrap').classList.toggle('hidden', mode!=='fashion');
  $('#listViewWrap').classList.toggle('hidden', mode!=='list');
  $('#cartTitle').textContent = mode==='fashion' ? 'Cart: Fashion View' : 'Cart: List View';
  $('#cartSub').textContent = mode==='fashion' ? 'Your Curated Outfit Canvas' : 'All items in your cart';
}
$('#checkoutBtn').addEventListener('click', openCheckout);
$('#openDashboard').addEventListener('click', ()=>setView('dashboard'));
$('#escrowCardMini').addEventListener('click', ()=>setView('dashboard'));
$('#openVerify').addEventListener('click', openVerify);
$('#dashVerifyBtn').addEventListener('click', openVerify);
$('#warnVerifyBtn').addEventListener('click', openVerify);
$('#tabPost').addEventListener('click', ()=>setCreateMode('post'));
$('#tabList').addEventListener('click', ()=>setCreateMode('list'));

/* create drop */
$('#cfPrice').addEventListener('input', e => {
  if(createMode==='list') $('#createSubmit').textContent = e.target.value ? `List Item · ${fmt(+e.target.value||0)} · Escrow Protected` : 'List Item for Sale · Escrow Protected';
});
$('#createForm').addEventListener('submit', e => {
  e.preventDefault();
  const caption = $('#cfCaption').value.trim(); if(!caption) return;
  const img = $('#cfImage').value, cat = $('#cfCategory').value;
  let productId = null;
  const cu = currentUser();
  if(createMode === 'list'){
    if(!canListItems()){
      $('#listWarn').classList.remove('hidden');
      toast('🛡️ Paid item list garna Verified Seller hunu parcha — verification apply garera admin approval parkhanus');
      return;
    }
    const name = $('#cfName').value.trim(), price = parseInt($('#cfPrice').value,10);
    if(!name || !price){ toast('Add an item name and price to list it'); return; }
    const id = 'p' + Date.now();
    DB.listings.unshift({ id, name, price, cat, slot:SLOT_FOR_CAT[cat]||'top', size:$('#cfSize').value,
      cond: parseFloat($('#cfCond').value)||9, seller: cu.shop || cu.handle, sellerEmail:cu.email, status:'live', featured:false,
      av:cu.avatar, rating:'New', img });
    productId = id;
    logActivity(`New listing by @${cu.shop || cu.handle} — ${name} (${fmt(price)})`);
  }
  DB.posts.unshift({ id:'post'+Date.now(), user:cu.handle, userEmail:cu.email, av:cu.avatar, verified:isVerifiedSeller(), time:'now',
    text:caption, img, productId, likes:0, shares:0, reposts:0, comments:[] });
  if(createMode !== 'list') logActivity(`New thread by @${cu.handle}`);
  saveDB();
  closeOverlay('createOverlay'); e.target.reset();
  feedFilter = null; $('#feedFilterRow').classList.add('hidden');
  setView('feed'); renderFeed(); renderShop();
  toast(createMode==='list' ? '🎉 Listed! Your 1-of-1 piece is live in Feed + Shop — Escrow Protected' : 'Thread posted to your feed ✓');
});
/* verification */
$('#vfFile').addEventListener('change', e => {
  $('#vfFileName').textContent = e.target.files[0] ? '✓ ' + e.target.files[0].name + ' — ready to submit' : 'Tap to upload — JPG/PNG (admin le review garnechha)';
});
$('#verifyForm').addEventListener('submit', e => {
  e.preventDefault();
  const cu = currentUser();
  if(!cu){ closeOverlay('verifyOverlay'); openLogin(); toast('Verification apply garna pahila Google sign-in garnus'); return; }
  if(isVerifiedSeller()){ toast('✓ Tapai already Verified Seller hunuhuncha'); return; }
  if(pendingVerification(cu.email)){ toast('⏳ Tapaiko verification request already pending chha — admin review parkhanus'); return; }
  const btn = $('#verifySubmit'); btn.textContent = 'Submitting to admin…'; btn.disabled = true;
  setTimeout(() => {
    const shop = $('#vfShop').value.trim() || cu.handle;
    DB.verifications.unshift({ id:'ver'+Date.now(), email:cu.email, name:cu.name, shop,
      phone:$('#vfPhone').value.trim(), idType:$('#vfIdType').value, idNumber:$('#vfId').value.trim(),
      address:$('#vfAddress').value.trim(), fileName:($('#vfFile').files[0] ? $('#vfFile').files[0].name : 'id-proof.jpg'),
      status:'pending', createdAt:todayStr() });
    logActivity(`Verification request from ${cu.name} (@${cu.handle}) — shop "${shop}" pending admin review`);
    saveDB();
    btn.textContent = 'Submit for Verification'; btn.disabled = false;
    $('#verifyFormWrap').classList.add('hidden'); $('#verifySuccess').classList.remove('hidden');
    const st = document.getElementById('verifySuccessTitle'); if(st) st.textContent = 'Request Submitted ⏳';
    const sx = document.getElementById('verifySuccessText'); if(sx) sx.innerHTML = `Shop <b>${esc(shop)}</b> ko verification request platform admin (<b>${ADMIN_EMAIL}</b>) lai pugeko chha.<br>Admin le approve garepasi tapaiko green <b style="color:#10B981">Verified Seller • Escrow Protected</b> badge aauchha ra paid items list garna paunu huncha.`;
    applyAuthUI();
    toast('⏳ Verification request submitted — admin approval parkhanus');
  }, 700);
});
/* checkout */
$('#checkoutForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = $('#placeOrderBtn'); btn.textContent = 'Holding in escrow…'; btn.disabled = true;
  setTimeout(() => {
    const t = cartTotals();
    const products = cart.map(byId).filter(Boolean);
    const sellers = [...new Set(products.map(p=>p.seller))];
    const cu = currentUser();
    const firstSellerUser = userByHandle(products[0] && products[0].seller);
    const order = { id:'TT-' + Math.floor(2000 + Math.random()*8000),
      seller: sellers.length===1 ? sellers[0] : sellers.join(', '),
      sellerEmail: (products[0] && products[0].sellerEmail) || (firstSellerUser && firstSellerUser.email) || '',
      buyerEmail: cu ? cu.email : '', buyerName: cu ? cu.name : 'Guest',
      items: products.map(p=>p.name), subtotal:t.subs, delivery:t.delivery, total:t.total, feePct:feePct(), status:'pending',
      date: todayStr() };
    DB.orders.unshift(order);
    logActivity(`New escrow order ${order.id} — ${fmt(order.total)} held (buyer ${cu ? cu.handle : 'guest'})`);
    saveDB();
    btn.textContent = '🔒 Pay & Hold in Escrow'; btn.disabled = false;
    $('#coSuccessText').innerHTML = `Order <b>${order.id}</b> · ${fmt(order.total)} is now held safely in escrow.<br>When you confirm delivery: platform deducts ${fmt(t.fee)} (${feePct()}%), seller receives ${fmt(t.sellerGet)} (${100-feePct()}%).`;
    $('#checkoutFormWrap').classList.add('hidden'); $('#checkoutSuccess').classList.remove('hidden');
    cart = []; renderCart(); refreshAddButtons(); saveCart();
    if(activeView==='admin') renderAdmin();
    toast(`🔒 ${fmt(order.total)} locked in escrow — order ${order.id}`);
  }, 850);
});
$('#coDoneBtn').addEventListener('click', ()=>{ closeOverlay('checkoutOverlay'); setView('dashboard'); });
$('#withdrawBtn').addEventListener('click', ()=>{
  if(!currentUser()){ openLogin(); toast('Withdraw garna pahila Google sign-in garnus'); return; }
  bindSeller();
  if(seller.withdrawable <= 0){ toast('No withdrawable balance right now — payouts land here after delivery confirmation'); return; }
  const amount = seller.withdrawable;
  seller.withdrawable = 0; seller.withdrawn += amount;
  logActivity(`${currentUser().handle} withdrew ${fmt(amount)} payout`);
  saveDB(); renderDashboard(); updateBadges(); if(activeView==='admin') renderAdmin();
  toast(`💸 ${fmt(amount)} withdrawn to eSewa •••4321 — arrives within 1 business day`);
});

/* ════════ AUTH (Google Login) ════════ */
const on = (id, ev, fn) => { const el = document.getElementById(id); if(el) el.addEventListener(ev, fn); };
function makeHandle(name, email){
  let base = String(name || '').toLowerCase().trim().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,22);
  if(!base) base = normEmail(email).split('@')[0].replace(/[^a-z0-9_]/g,'_');
  let h = base, n = 2;
  while(DB.users.some(u => u.handle === h)) h = base + n++;
  return h;
}
function loginWithGoogleProfile(profile, opts){
  const email = normEmail(profile.email);
  if(!email){ toast('Google account bata email aayena'); return; }
  let user = userByEmail(email);
  const isNew = !user;
  if(!user){
    user = { email, name: profile.name || email.split('@')[0], handle: makeHandle(profile.name, email),
      avatar: profile.picture || ('https://i.pravatar.cc/80?img=' + (1 + (email.split('').reduce((s,c)=>s+c.charCodeAt(0),0) % 70))),
      role:'user', verifiedSeller:false, shop:'', status:'active', joined:todayStr(), stats:defaultStats() };
    DB.users.push(user);
  } else {
    if(profile.name) user.name = profile.name;
    if(profile.picture) user.avatar = profile.picture;
  }
  if(email === ADMIN_EMAIL){ user.role = 'admin'; user.verifiedSeller = true; if(!user.shop) user.shop = 'threads.thrift'; }
  if(user.status === 'suspended' && email !== ADMIN_EMAIL){ saveDB(); toast('⛔ Yo account suspended chha — platform admin lai contact garnus'); return; }
  DB.sessionEmail = email;
  logActivity(isNew ? `New Google user registered — ${user.name} (@${user.handle})` : `Login — ${user.name} (@${user.handle})${user.role==='admin'?' [PLATFORM OWNER]':''}`);
  saveDB(); bindSeller(); loadCartForUser(); applyAuthUI(); applySettingsUI();
  renderFeed(); renderShop(); renderReels(); renderDashboard(); if(user.role==='admin') renderAdmin();
  closeOverlay('authOverlay');
  toast(user.role==='admin' ? `👑 Welcome Owner ${user.name} — full platform control active` : `✓ Welcome ${user.name} (@${user.handle})`);
  if(serverMode && !(opts && opts.skipServer)) serverAuth(profile).catch(()=>{});
}
function logout(){
  try{ localStorage.removeItem('tt_token'); }catch(e){}
  saveCart();
  DB.sessionEmail = null; saveDB();
  bindSeller(); loadCartForUser(); applyAuthUI();
  renderFeed(); renderDashboard();
  setView('feed');
  toast('Signed out — guest mode');
}
function applyAuthUI(){
  const u = currentUser();
  const admin = isAdmin();
  const $id = id => document.getElementById(id);
  if($id('signInBtn')) $id('signInBtn').classList.toggle('hidden', !!u);
  if($id('topAvatar')) $id('topAvatar').classList.toggle('hidden', !u);
  if(u && $id('topAvatarImg')) $id('topAvatarImg').src = u.avatar;
  if($id('profileImg')) $id('profileImg').src = u ? u.avatar : 'https://i.pravatar.cc/100?img=5';
  if($id('profileName')) $id('profileName').textContent = u ? u.name : 'Guest Explorer';
  if($id('profileHandle')) $id('profileHandle').textContent = u ? '@' + u.handle : '@guest — sign in to post, buy & sell';
  if($id('myVerifiedBadge')) $id('myVerifiedBadge').classList.toggle('hidden', !(u && (u.verifiedSeller || admin)));
  const tag = $id('mySellerTag');
  if(tag){ const v = u && (u.verifiedSeller || admin); tag.classList.toggle('hidden', !v); if(v) tag.textContent = (u.shop || u.handle) + ' · Verified Seller • Escrow Protected' + (admin ? ' · 👑 Owner' : ''); }
  if($id('verifyCheck')) $id('verifyCheck').classList.toggle('hidden', !(u && (u.verifiedSeller || admin)));
  if($id('verifyLinkText')){
    if(u && (u.verifiedSeller || admin)) $id('verifyLinkText').textContent = 'Verified Seller ✓';
    else if(u && pendingVerification(u.email)) $id('verifyLinkText').textContent = 'Verification pending ⏳';
    else $id('verifyLinkText').textContent = 'Become a Verified Seller';
  }
  if($id('openAdminBtn')) $id('openAdminBtn').classList.toggle('hidden', !admin);
  if($id('logoutBtn')) $id('logoutBtn').classList.toggle('hidden', !u);
  const dvs = $id('dashVerifyStatus'), dvb = $id('dashVerifyBtn');
  if(dvs){
    if(!u) dvs.textContent = 'Sign in garera verification apply garnus';
    else if(u.verifiedSeller || admin) dvs.innerHTML = '<span class="on">✓ Verified Seller • Escrow Protected</span>';
    else if(pendingVerification(u.email)) dvs.innerHTML = '<span class="on">⏳ Verification pending — admin review</span>';
    else dvs.textContent = 'Not verified yet';
  }
  if(dvb){
    const v = u && (u.verifiedSeller || admin);
    dvb.textContent = v ? 'Verified ✓' : 'Get Verified ✓';
    dvb.disabled = !!v; dvb.style.opacity = v ? '.55' : '1';
  }
  const lock = $id('tabLock'); if(lock) lock.style.display = isVerifiedSeller() ? 'none' : '';
  const coName = $id('coName'); if(coName && u) coName.value = u.name;
  bindSeller(); updateBadges();
}
function applySettingsUI(){
  $$('.js-fee').forEach(el => el.textContent = feePct() + '%');
  $$('.js-seller-pct').forEach(el => el.textContent = (100 - feePct()) + '%');
  const b = document.getElementById('announceBanner');
  if(b){
    if(DB.settings.announcement){ b.textContent = '📣 ' + DB.settings.announcement; b.classList.remove('hidden'); document.body.classList.add('has-announce'); }
    else { b.classList.add('hidden'); document.body.classList.remove('has-announce'); }
  }
}
function initGoogleGIS(){
  const cid = window.TT_CONFIG && window.TT_CONFIG.GOOGLE_CLIENT_ID;
  const wrap = document.getElementById('googleRealWrap');
  if(!cid){ if(wrap) wrap.innerHTML = '<p class="auth-note">Real Google button: config.js ma <b>GOOGLE_CLIENT_ID</b> hale pachi yahi aauchha (README hera).</p>'; return; }
  const tryInit = () => {
    if(!window.google || !window.google.accounts || !window.google.accounts.id){ setTimeout(tryInit, 300); return; }
    google.accounts.id.initialize({ client_id: cid, callback: async resp => {
      if(serverMode){
        try {
          const r = await fetch(apiBase() + '/api/auth/google', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({credential:resp.credential})});
          const d = await r.json();
          if(r.ok && d.token && d.user){
            try{ localStorage.setItem('tt_token', d.token); }catch(e){}
            loginWithGoogleProfile({email:d.user.email, name:d.user.name, picture:d.user.avatar}, {skipServer:true});
            pushStateToServer().catch(()=>{});
            return;
          }
        } catch(e){}
      }
      try {
        const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(resp.credential));
        const d = await r.json();
        if(d && d.email){ loginWithGoogleProfile({email:d.email, name:d.name, picture:d.picture}); return; }
      } catch(e){}
      try {
        const payload = JSON.parse(decodeURIComponent(escape(atob(resp.credential.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));
        loginWithGoogleProfile({email:payload.email, name:payload.name, picture:payload.picture});
      } catch(e2){ toast('Google login verify garna milena — feri try garnus'); }
    }});
    if(wrap) google.accounts.id.renderButton(wrap, {theme:'outline', size:'large', width:320});
  };
  tryInit();
}
/* ── Backend sync (server.js) — backend nabhaye silent local mode ── */
let serverMode = false, serverPushTimer = null, serverPushInFlight = false;
const apiBase = () => (((window.TT_CONFIG && window.TT_CONFIG.API_BASE) || '') + '').replace(/\/$/,'');
const authToken = () => { try { return localStorage.getItem('tt_token') || ''; } catch(e){ return ''; } };
function queueServerPush(){ if(!serverMode) return; clearTimeout(serverPushTimer); serverPushTimer = setTimeout(()=>pushStateToServer().catch(()=>{}), 700); }
async function pushStateToServer(){
  if(!serverMode || serverPushInFlight) return;
  const token = authToken(); if(!token) return;
  serverPushInFlight = true;
  try {
    const r = await fetch(apiBase() + '/api/state', {method:'POST', headers:{'Content-Type':'application/json', Authorization:'Bearer ' + token}, body:JSON.stringify({db:{...DB, sessionEmail:null}})});
    if(r.ok){ const d = await r.json(); if(d.version){ DB.version = d.version; try{ localStorage.setItem(DB_KEY, JSON.stringify(DB)); }catch(e){} } }
  } catch(e){}
  serverPushInFlight = false;
}
async function serverAuth(profile){
  const r = await fetch(apiBase() + '/api/auth/google', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({profile:{email:profile.email, name:profile.name, picture:profile.picture}})});
  if(!r.ok) return;
  const d = await r.json();
  if(d.token){ try{ localStorage.setItem('tt_token', d.token); }catch(e){} }
  await pushStateToServer();
}
async function initServerSync(){
  if(window.TT_CONFIG && window.TT_CONFIG.SERVER_SYNC === false) return;
  try {
    const h = await fetch(apiBase() + '/api/health', {signal: AbortSignal.timeout(1600)});
    if(!h.ok) return;
    serverMode = true;
    const token = authToken();
    let meEmail = null;
    if(token){
      try {
        const mr = await fetch(apiBase() + '/api/me', {headers:{Authorization:'Bearer ' + token}, signal: AbortSignal.timeout(2500)});
        if(mr.ok){ const md = await mr.json(); if(md.user) meEmail = md.user.email; }
        else { try{ localStorage.removeItem('tt_token'); }catch(e){} }
      } catch(e){}
    }
    const sr = await fetch(apiBase() + '/api/state', {signal: AbortSignal.timeout(3000)});
    if(!sr.ok) return;
    const sd = await sr.json();
    if(sd.db && Array.isArray(sd.db.users) && sd.db.users.length && Array.isArray(sd.db.listings) && sd.db.listings.length){
      if(token && meEmail) sd.db.sessionEmail = meEmail;
      DB = sd.db; DB.version = sd.version || DB.version || 1;
      try{ localStorage.setItem(DB_KEY, JSON.stringify(DB)); }catch(e){}
      bindSeller(); loadCartForUser(); applySettingsUI(); applyAuthUI();
      renderFeed(); renderShop(); renderReels(); renderDashboard();
      if(isAdmin()) renderAdmin();
      updateBadges();
    }
  } catch(e){ serverMode = false; }
}
on('signInBtn','click', openLogin);
on('logoutBtn','click', logout);
on('openAdminBtn','click', ()=>setView('admin'));
on('demoAdminBtn','click', ()=>loginWithGoogleProfile({email:ADMIN_EMAIL, name:'Aashish', picture:'https://i.pravatar.cc/80?img=13'}));
on('demoLoginForm','submit', e => {
  e.preventDefault();
  const email = normEmail(document.getElementById('loginEmail').value);
  let name = document.getElementById('loginName').value.trim();
  if(email === ADMIN_EMAIL) name = name || 'Aashish';
  if(!name) name = email.split('@')[0].replace(/[._-]+/g,' ').replace(/\b\w/g, c => c.toUpperCase());
  loginWithGoogleProfile({email, name, picture:'https://i.pravatar.cc/80?img=' + (1 + (email.split('').reduce((s,c)=>s+c.charCodeAt(0),0) % 70))});
});

/* ════════ ADMIN PANEL (platform owner only) ════════ */
function renderAdmin(){
  if(!isAdmin()) return;
  const fee = feePct();
  const pendingVers = DB.verifications.filter(v=>v.status==='pending');
  const reviewed = DB.verifications.filter(v=>v.status!=='pending').slice(0,5);
  const liveListings = DB.listings.filter(p=>!p.status || p.status==='live').length;
  const gmv = DB.orders.filter(o=>o.status!=='refunded').reduce((s,o)=>s+o.subtotal,0);
  const commission = DB.payouts.reduce((s,p)=>s + p.sale*(p.feePct!=null?p.feePct:fee)/100, 0);
  $('#adminStats').innerHTML = `
    <div class="stat"><span>Registered users</span><strong>${DB.users.length}</strong><small>Google sign-in garne sabai user yaha dekhincha</small></div>
    <div class="stat warn"><span>Pending verifications</span><strong>${pendingVers.length}</strong><small>Approve/reject tala bata</small></div>
    <div class="stat"><span>Escrow locked</span><strong>${fmt(escrowLocked())}</strong><small>GMV ${fmt(gmv)} · ${liveListings} live listings</small></div>
    <div class="stat good"><span>Commission earned</span><strong>${fmt(commission)}</strong><small>${fee}% fee on ${DB.payouts.length} payouts</small></div>`;
  $('#verifyQueue').innerHTML = pendingVers.length ? pendingVers.map(v => `<div class="queue-card">
      <div class="qc-head"><img src="${(userByEmail(v.email)||{}).avatar || 'https://i.pravatar.cc/60?img=8'}" alt=""><div><b>${esc(v.name)}</b> <span class="qc-email">${esc(v.email)}</span><small>Shop: <b>@${esc(v.shop)}</b> · Applied ${esc(v.createdAt)}</small></div></div>
      <div class="qc-details">
        <span>🆔 ${esc(v.idType)}: ${esc(v.idNumber)}</span><span>📞 ${esc(v.phone)}</span>
        <span>📍 ${esc(v.address)}</span><span>📎 ${esc(v.fileName)}</span>
      </div>
      <div class="qc-actions">
        <button class="btn-confirm" data-admin-action="approve-verification" data-key="${v.id}">✓ Approve — Verified Seller</button>
        <button class="btn-danger" data-admin-action="reject-verification" data-key="${v.id}">✕ Reject</button>
      </div>
    </div>`).join('') : '<p class="dash-note">Pending verification request chhaina. Naya user le apply garepachi yaha aauchha.</p>';
  const vh = document.getElementById('verifyHistory');
  if(vh) vh.innerHTML = reviewed.length ? reviewed.map(v => `<div class="activity-row"><span>${v.status==='approved'?'✓':'✕'} ${esc(v.shop)} (${esc(v.email)})</span><b>${v.status}</b></div>`).join('') : '<p class="dash-note">—</p>';
  $('#usersTableBody').innerHTML = DB.users.map(u => `<tr>
      <td><div class="seller-row"><img src="${u.avatar}" alt=""><b>${esc(u.name)}</b></div></td>
      <td>${esc(u.email)}<br><small style="color:var(--muted)">@${esc(u.handle)}${u.shop?' · '+esc(u.shop):''}</small></td>
      <td>${u.role==='admin' ? '<span class="pill-admin">👑 Owner</span>' : (u.verifiedSeller ? '<span class="pill-ok">✓ Verified Seller</span>' : u.role)}</td>
      <td>${u.status==='suspended' ? '<span class="pill-bad">Suspended</span>' : 'Active'}<br><small style="color:var(--faint)">Joined ${esc(u.joined||'—')}</small></td>
      <td><div class="row-actions">
        ${normEmail(u.email)===ADMIN_EMAIL ? '<span class="dash-note">Full control</span>' : `
        <button class="btn-secondary sm" data-admin-action="toggle-verify-user" data-key="${esc(u.email)}">${u.verifiedSeller?'Unverify':'Verify Seller'}</button>
        <button class="${u.status==='suspended'?'btn-confirm sm':'btn-danger sm'}" data-admin-action="toggle-suspend" data-key="${esc(u.email)}">${u.status==='suspended'?'Reactivate':'Suspend'}</button>`}
      </div></td>
    </tr>`).join('');
  $('#listingsTableBody').innerHTML = DB.listings.map(p => `<tr>
      <td><div class="seller-row"><img src="${p.img}" alt="" style="width:26px;height:26px;border-radius:6px"><b>${esc(p.name)}</b></div></td>
      <td>@${esc(p.seller)}<br><small style="color:var(--muted)">${esc(p.sellerEmail||'—')}</small></td>
      <td>${fmt(p.price)}</td>
      <td>${p.status==='removed' ? '<span class="pill-bad">Removed</span>' : (p.featured ? '<span class="pill-ok">★ Featured</span>' : 'Live')}</td>
      <td><div class="row-actions">
        <button class="btn-secondary sm" data-admin-action="toggle-feature" data-key="${p.id}">${p.featured?'Unfeature':'★ Feature'}</button>
        <button class="btn-danger sm" data-admin-action="toggle-listing" data-key="${p.id}">${p.status==='live'?'Remove':'Restore'}</button>
      </div></td>
    </tr>`).join('');
  $('#ordersTableBody').innerHTML = DB.orders.length ? DB.orders.map(o => `<tr>
      <td><b>${o.id}</b><br><small style="color:var(--muted)">${esc(o.date)}</small></td>
      <td>${esc(o.buyerName||o.buyerEmail||'guest')}<br><small style="color:var(--muted)">${esc(o.buyerEmail||'')}</small></td>
      <td>@${esc(o.seller)}<br><small style="color:var(--muted)">${esc(o.items.join(', '))}</small></td>
      <td>${fmt(o.total)}<br><small style="color:var(--muted)">fee ${o.feePct!=null?o.feePct:fee}%</small></td>
      <td>${o.status==='pending' ? '<span class="pill-warn">⏳ In Escrow</span>' : o.status==='refunded' ? '<span class="pill-bad">Refunded</span>' : '<span class="pill-ok">✓ Released</span>'}</td>
      <td>${o.status==='pending' ? `<div class="row-actions"><button class="btn-confirm sm" data-confirm-order="${o.id}">Confirm delivery</button><button class="btn-danger sm" data-admin-action="refund-order" data-key="${o.id}">Refund</button></div>` : '—'}</td>
    </tr>`).join('') : '<tr><td colspan="6">No orders yet</td></tr>';
  const al = document.getElementById('activityList');
  if(al) al.innerHTML = DB.activity.slice(0,15).map(a => `<div class="activity-row"><span>${esc(a.text)}</span><small>${esc(a.at)} · ${esc(a.by)}</small></div>`).join('') || '<p class="dash-note">—</p>';
  const sf = document.getElementById('setFee'), sd = document.getElementById('setDelivery'), sa = document.getElementById('setAnnounce');
  if(sf) sf.value = fee; if(sd) sd.value = DB.settings.deliveryFee; if(sa) sa.value = DB.settings.announcement || '';
}
on('adminSettingsForm','submit', e => {
  e.preventDefault();
  if(!isAdmin()){ toast('⛔ Settings change garna owner login garnus'); return; }
  let fee = parseFloat(document.getElementById('setFee').value);
  let del = parseInt(document.getElementById('setDelivery').value, 10);
  if(isNaN(fee) || fee < 0 || fee > 30){ toast('Fee 0–30% bhitra rakhnus'); return; }
  if(isNaN(del) || del < 0) del = 0;
  DB.settings.feePercent = fee; DB.settings.deliveryFee = del;
  DB.settings.announcement = document.getElementById('setAnnounce').value.trim().slice(0,140);
  logActivity(`Settings updated — fee ${fee}% · delivery ${fmt(del)} · announcement "${DB.settings.announcement || '(none)'}"`);
  saveDB(); applySettingsUI(); renderCart(); renderDashboard(); renderShop();
  toast('✓ Settings save bhayo — sabai view ma apply bhayo');
});

/* ── Admin data backup: export / import (device-to-device transfer) ── */
on('exportDataBtn','click', ()=>{
  if(!isAdmin()){ toast('⛔ Export garna owner login garnus'); return; }
  const blob = new Blob([JSON.stringify(DB, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'threads-thrift-backup-' + new Date().toISOString().slice(0,10) + '.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 3000);
  logActivity('Owner exported full data backup (JSON)');
  toast('⬇ Backup download bhayo — arko device ma Import garnus');
});
on('importDataInput','change', e => {
  const f = e.target.files[0]; if(!f) return;
  if(!isAdmin()){ toast('⛔ Import garna owner login garnus'); e.target.value=''; return; }
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if(!imported.users || !imported.listings || !imported.posts || !imported.settings) throw new Error('invalid backup');
      const keepEmail = DB.sessionEmail;
      DB = imported; DB.sessionEmail = keepEmail; DB.version = DB.version || 1;
      saveDB(); bindSeller(); loadCartForUser(); applySettingsUI(); applyAuthUI();
      renderFeed(); renderShop(); renderReels(); renderDashboard(); renderAdmin();
      logActivity('Owner imported data backup (JSON)');
      toast('✓ Backup import bhayo — data replace bhayo');
    } catch(err){ toast('✕ Import fail — sahi threads.thrift backup file chhaina'); }
  };
  reader.readAsText(f);
  e.target.value = '';
});

/* ════════ INIT ════════ */
bindSeller();
loadCartForUser();
applySettingsUI();
applyAuthUI();
renderFeed(); renderShop(); renderReels(); renderDashboard(); updateBadges();
initGoogleGIS();
initServerSync().catch(()=>{});
