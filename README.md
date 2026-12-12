# threads.thrift — Verified Thrift Social Commerce

🌐 **Public link:** https://aashish46ak-lab.github.io/threads-thrift/

Threads-style outfit feed + scam-free verified thrift marketplace with escrow payments,
a Cart **Fashion View** outfit canvas, **Google Login**, and a full **Admin Panel**
for the platform owner.

## Run locally

```bash
cd threads-thrift
python3 -m http.server 8000
# http://localhost:8000
```

## Google Login

Click **Sign in** (top bar). Two modes:

1. **Demo Google login (ready to use)** — a Google-style account chooser: one-click
   for the owner account, or any name + Gmail. No password is ever asked.
   Accounts, carts, saved fits, posts, listings, orders and verifications persist
   in the browser database (`localStorage`, key `threadsThriftDBv2`).
2. **Real Google Login** — official Google Identity Services button:
   1. [Google Cloud Console](https://console.cloud.google.com) → APIs & Services →
      Credentials → Create **OAuth 2.0 Web Client ID** (free).
   2. Authorized JavaScript origin: `https://aashish46ak-lab.github.io`
      (plus `http://localhost:8000` for local dev).
   3. Paste the Client ID into `config.js` → `GOOGLE_CLIENT_ID`.
   The official Google button then appears in the sign-in modal and tokens are
   verified against Google's tokeninfo endpoint.

## 👑 Admin / Platform Owner — aashish46ak@gmail.com

Sign in with **aashish46ak@gmail.com** (the "Continue as…" button) and you get
**full platform control** in the left sidebar → **👑 Admin Panel**:

- **Verification Queue** — see every seller application (ID type/number, phone,
  pickup address, proof file) and **Approve** (instant green *Verified Seller •
  Escrow Protected* badge + listing rights) or **Reject**. Nothing is auto-approved.
- **Users** — everyone who signs in with Google; verify/unverify sellers manually,
  suspend/reactivate accounts. (Platform owner can never be suspended/unverified.)
- **Listings** — feature (★) or remove/restore any listing; removing also clears
  it from all carts.
- **Orders & Escrow** — see every order and buyer/seller, confirm delivery to
  release the payout split, or refund an escrow order.
- **Platform Settings (not hardcoded)** — commission % (default 5%), delivery fee,
  and announcement banner text. Saving applies live everywhere: cart totals,
  checkout split, seller dashboard and new orders.
- **Activity Log** — registrations, logins, approvals, listings, orders, withdrawals,
  settings changes.
- **Reset demo data** (two-click confirm).

Regular users: sign in → apply for verification (Seller section) → wait for admin
approval → then list paid items. Unverified accounts can post threads, buy via
escrow, like/comment/save — but cannot list paid items.

## Features

| Area | Behaviour |
|---|---|
| Feed | Threads-style posts, verified badges, condition notes, inline Add-to-Cart, working comments/likes/reposts |
| Shop | Jackets / Tees / Cargos / Sneakers / Local Brands / Thrift Finds + size, condition, sort, saved fits |
| Shots | Vertical outfit reels with one-tap add |
| Cart Fashion View | Flat-lay outfit canvas by Outerwear/Top/Bottoms/Footwear, live Outfit Match %, List View toggle |
| Escrow Checkout | eSewa/Khalti/Card demo; fee % and delivery come from Admin Settings; delivery confirmation releases seller payout |
| Seller Dashboard | Per-user sales, fee breakdown, escrow-locked, withdrawable payout, withdraw |
| Bottom dock | Home · Shots · Create (+) · Shop · Cart with badge |

## Backend sync (multi-device)

`server.js` is a zero-dependency Node backend: serves the site and keeps one shared
database (`server-db.json`, gitignored) for everyone.

```bash
node server.js        # http://127.0.0.1:8125  (PORT=8000 node server.js to change)
```

- `GET /api/health`, `GET /api/state` — pull shared state
- `POST /api/auth/google` — real Google credential verified via Google tokeninfo;
  demo profile mode when `DEMO_AUTH` is not `0`
- `POST /api/state` (Bearer token) — push state; **non-admin pushes cannot change
  settings, roles, verification status, or reviewed orders** (server-side protection)

Frontend auto-detects the backend on its own origin; on GitHub Pages (no backend)
it falls back to per-browser local mode. Admin Panel also has **Export/Import
backup** (JSON) to move data between devices manually.

## Files

- `index.html` — layout, top bar, dock, auth modal, admin panel, checkout/verify/create modals
- `style.css` — Threads-inspired styling, responsive
- `app.js` — database (users/listings/posts/orders/verifications/settings), auth, admin, escrow logic
- `config.js` — `ADMIN_EMAIL`, `GOOGLE_CLIENT_ID`, `SERVER_SYNC`
- `server.js` — backend API + static hosting (see Backend sync above)

> Demo note: data lives in each visitor's browser (localStorage), so admin actions
> are per-browser in this demo build. For real multi-device production, move the
> `DB` layer in `app.js` to a backend/Firestore — the data model is already structured for it.
