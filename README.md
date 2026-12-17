# XENON — public multiplayer

This project replaces static-only hosting with a Node / Colyseus Web Service. One URL serves the game and multiplayer. No API key, Colyseus subscription, private token, or endpoint editing is needed.

## Deploy from your phone

1. Download **Xenon-Multiplayer.zip** and extract it into a **new, empty folder**. Do not upload the ZIP itself.
2. On GitHub in your phone browser, enable **Desktop site**. Create a new public repository (for example `xenon-online`). A fresh repository avoids confusing this with your currently working static site.
3. Choose **Add file → Upload files**. Upload the extracted contents, preserving the `public` folder. At the repository root you should see `package.json`, `package-lock.json`, `server.js`, `world.json`, `render.yaml`, `README.md`, and `public`.
4. Check GitHub: **`public/index.html` must exist**, not `index (1).html`. If your phone's file picker does not preserve folders, open the `public` folder in GitHub first and upload `index.html` there. You can create that folder using Add file → Create new file → `public/.gitkeep`, commit, then open `public` and upload the HTML.
5. In Render choose **New → Web Service** — **NOT Static Site**. Connect your new GitHub repository. Leave Root Directory blank.
6. Use these exact settings:

   - Runtime: **Node**
   - Build Command: `npm ci --omit=dev && npm run build`
   - Start Command: `npm start`
   - Instance Type: **Free**, if offered for your account
   - Environment variable: `NODE_VERSION` = `22.22.0`
   - Environment variable: `NODE_ENV` = `production`
   - Health Check Path: `/health`

7. Deploy. Wait until Render says the service is live. Open the **new Web Service URL**, then Play → Online → enter a name → Join Public Battle.
8. Send that same NEW URL to a friend. Both select Online. No room code is required.

Your existing `https://xenonweb3.onrender.com/` static site will NOT automatically gain multiplayer from this download. It remains unchanged. Use the new Web Service URL, or later update your hosting/domain deliberately.

`render.yaml` is included for Render Blueprint deployment as an alternative, but the manual Web Service steps above are usually simpler on a phone.

## Included behavior

- One continuous public free-for-all, up to eight human connections.
- Bots fill empty fighter slots, keeping eight total fighters.
- Server-authoritative movement, raycasts, health, ammo, reloads, kills and five-second respawns.
- One shared tank, only one driver at a time. Rifle damage, cannon blast damage, destruction and 30-second tank restoration.
- Human name labels within 20 metres, checked against terrain and walls; safe text rendering and server name validation.
- Names saved on the device; Offline Bot requires no name or connection.
- First-person on foot; third-person tank camera; mobile touch controls.
- Offline Bot works from the self-contained `public/index.html`, including when downloaded separately.
- No accounts, chat, leaderboards or persistent progress. Pausing online does NOT stop the public battle or protect you. Leave Online Room before switching modes.
- A full room refuses additional players. Leaving/disconnection frees a slot; rejoin through Online after a disconnect.

## Free-hosting limitations

Render Free can sleep when idle, take roughly a minute to wake, restart, or be limited by free quotas. The first load may be slow. It is suitable for trying this game, not a promise of always-on production service. Server restarts reset the battlefield and all stats. Hosting plans and account eligibility can change.

## What was tested

Locally: Node 22 server startup, SDK WebSocket joining, two Chromium clients sharing a room and seeing both names in server snapshots, eight total fighters, input/shoot/reload paths without browser JavaScript errors, leaving online and starting Offline Bot. Server-level checks passed kill credit, five-second respawn, one-driver tank locking, tank exit and reload. Browser screenshots also showed the online death/respawn display.

Not tested: deployment in your Render account, cross-country mobile latency, eight real phones at once, sustained load, or an adversarial security audit. Internet deployment still needs the steps above. Online bot navigation is a simpler server-side implementation than the offline cover AI.

Dependencies are pinned in package-lock.json. At packaging npm reported five moderate dependency advisories; this is not a zero-vulnerability/security-certified release. No credentials are included.

## Troubleshooting

- **`.build: command not found`**: use the exact Build Command above, not `.build`.
- **Cannot find package.json**: project files are nested incorrectly, or only index.html was uploaded. package.json belongs at repository root.
- **Online server not found / connection error**: use the Web Service URL, not the old Static Site URL, and check Render logs.
- **Node version errors**: add NODE_VERSION = 22.22.0 and redeploy.
- **White/empty page**: check `public/index.html` is around 3 MB, not an empty file, and that GitHub has that exact filename.
- **Disconnected**: open Online again to rejoin as a new fighter. Automatic session restoration is not included.

## Local development (optional; no computer required for deployment)

Node 22 or 24: `npm ci`, then `npm start`. Default port 2567; Render supplies PORT. The HTTP server binds 0.0.0.0 and serves local /colyseus.js plus /api/room and /health. No CDN is required for gameplay assets or the SDK.

Embedded model/audio attribution remains in the game's About panel. Keep it with redistributed copies.
