/* threads.thrift — platform config
   OWNER ADMIN: yo email le login garepachi full platform control paunchha
   (verification approve/reject, users, listings, escrow orders, fee settings). */
window.TT_CONFIG = {
  ADMIN_EMAIL: 'aashish46ak@gmail.com',

  /* REAL Google Login: Google Cloud Console (console.cloud.google.com)
     → APIs & Services → Credentials → Create OAuth 2.0 Web Client ID,
     Authorized JavaScript origins ma site ko origin halnu
     (e.g. https://aashish46ak-lab.github.io), client ID yaha paste garnu.
     Client ID khali rakhyo bhane demo Google account-picker login chalna thalcha. */
  GOOGLE_CLIENT_ID: '',

  /* true = Client ID nabhako bela demo Google-style account chooser login */
  DEMO_GOOGLE_LOGIN: true,

  /* Backend sync (server.js): '' = same-origin /api auto-detect.
     Backend bhayeko origin (localhost:8125 / tunnel link) ma server mode on huncha,
     GitHub Pages jasto static hosting ma backend nabhaye local mode ma fall back huncha. */
  SERVER_SYNC: true,
  API_BASE: ''
};
