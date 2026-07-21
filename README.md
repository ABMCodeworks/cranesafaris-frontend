# Crane Safaris frontend

React, TypeScript, Vite and SCSS frontend for the Crane Safaris public website and administration area.

## Local setup

For the easiest complete preview, run `./preview.sh` from the parent repository directory. It starts this frontend, the API and PostgreSQL together.

1. Copy `.env.example` to `.env`.
2. Set `VITE_API_URL=http://localhost:3000`.
3. Run `npm install` and `npm run dev`.

The public site is available at `http://localhost:5173`; administration is at `/admin`.

## Netlify deployment

Create a Netlify site from this repository. The included `netlify.toml` sets the build command, output folder, Node version, SPA route fallback and security headers.

Set `VITE_API_URL` in Netlify to the Railway backend's public URL, without a trailing slash. Add the final Netlify URL and custom domain to the backend's `FRONTEND_URL` value before using the forms or admin area.

The original Crane Safaris imagery, logo and travel PDFs are preserved under `public/`. API-managed uploads are served by Railway and are resolved automatically.

All website raster assets are optimized WebP files. To convert newly added static JPEG or PNG assets in place, run `./scripts/convert-images.sh`; photographs are resized to a maximum of 2400 pixels and compressed at quality 78, while PNG sources use lossless WebP.

## Remote

`git@github.com:ABMCodeworks/cranesafaris-frontend.git`
