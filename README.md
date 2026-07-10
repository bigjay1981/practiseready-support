# PractiseReady Docs

Static documentation site for PractiseReady (Astro Starlight). Runs locally; not
yet deployed.

## Local development
- Install: `npm install`
- Dev server (hot reload): `npm run dev`
- Production build: `npm run build` → static site in `dist/`
- Preview the built site: `npm run preview`
- Accessibility gate (WCAG 2.2 AA): `npm run test:a11y`

## CI
Pushes and PRs run `.github/workflows/ci.yml`: build + accessibility check. No deploy.

## Deploying later (deferred — not part of the current iteration)
The built site is plain static files in `dist/`, hostable anywhere. The intended
target is nginx on the VPS at `docs.practiseready.com`:
1. **DNS:** A record `docs.practiseready.com` → 185.199.222.128.
2. **VPS:** serve `/var/www/docs.practiseready.com` via an nginx server block using
   `try_files $uri $uri/ $uri.html =404;` and a long-cache rule for `/_astro/`
   (`expires 1y; add_header Cache-Control "public, immutable";`). `nginx -t` then reload.
3. **TLS:** `certbot --nginx -d docs.practiseready.com`.
4. **CI deploy step:** add an rsync of `dist/` to the VPS, gated on `VPS_HOST`,
   `VPS_USER`, `VPS_SSH_KEY` secrets.
