# Crane Safaris frontend

React, TypeScript, Vite and SCSS frontend for the public website and administration area.

## Local setup

Run `./preview.sh` from the parent directory for the full frontend, Node API and PostgreSQL preview. For a frontend-only visual preview, run `./preview.sh frontend`.

## cPanel deployment

Create `.env.production` from `.env.production.example` and set `VITE_API_URL` to the Node application URL created on the same cPanel account. Run `npm ci && npm run build`, then copy the contents of `dist/` into `public_html`.

The bundled `.htaccess` supports React routes and redirects the former PHP URLs. Do not erase `public_html/images/gallery` or `public_html/images/team` during future deployments because those directories contain administrator uploads.

All source photographs supplied from the original website are stored as compressed WebP assets. New images uploaded through the administration area are converted to WebP automatically.

## Remote

`git@github.com:ABMCodeworks/cranesafaris-frontend.git`
