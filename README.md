# Looks Dirty

**Looks dirty. Fix it.** A relaxing 3D cleaning game with 31 jobs: driveways, rugs, cars, lawns, dogs and a Brisbane set.

Play: https://looksdirty.vercel.app

## How it is deployed

`public/` is the finished website. Vercel serves it as it is, with no build step. Every push to `main` goes live.

| File | What it is |
| --- | --- |
| `public/index.html` | The page, menus and styles |
| `public/app.js` | The game, in its built (compressed) form |
| `public/ui.js` | Scroll arrows, Esc key and other page helpers (readable) |
| `public/petdata.js` | Shapes for the pets |
| `public/img`, `public/font` | Pictures and typeface |
| `vercel.json` | Security headers and caching |

The readable source (`src/`) is not in this repo yet.

If you change either inline `<script>` in `index.html`, update its sha256 in the `Content-Security-Policy` line of `vercel.json`, or browsers will block it.

Progress is stored only in the player's own browser. There are no accounts, no server and no tracking.

Licences for three.js, Barlow and Poly Haven are in `public/licences.txt`.
