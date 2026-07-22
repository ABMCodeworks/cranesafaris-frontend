# Crane Safaris frontend

React, TypeScript, Vite and SCSS frontend for the public website and administration area.

## Local setup

Run `./preview.sh` from the parent directory for the full frontend, Node API and PostgreSQL preview. For a frontend-only visual preview, run `./preview.sh frontend`.

## Netlify deployment

Set `VITE_API_URL` to the public Railway backend URL in Netlify, then deploy with the committed `netlify.toml`. Netlify builds with `npm run build`, publishes `dist`, and handles React route refreshes through its SPA redirect.

Gallery and team uploads are stored by the Railway backend in its persistent volume, not in the Netlify deployment.

All photographs used by the website are stored as compressed WebP assets. New images uploaded through the administration area are converted to WebP automatically.

## Remote

`git@github.com:ABMCodeworks/cranesafaris-frontend.git`
