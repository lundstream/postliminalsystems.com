# PostLiminal Systems — Website

Website for [Liminal Homelab](https://github.com/lundstream/Liminal-homelab) at **postliminalsystems.com**.

## Run with Docker

```bash
docker compose up -d
```

Open **http://localhost:8080**

## Run locally (development)

Serve the `public/` directory with any static file server:

```bash
npx serve public
```

## Structure

```
public/
  index.html    Single page about Liminal Homelab
  style.css     Styles: the page is one night, midnight at the top and morning at the bottom
  app.js        One interaction: the mark plays on load and on click
  logo.svg      The mark, redrawn as clean vector (one colour, currentColor)
  favicon.svg
  images/       Real screenshots from the lab (rollback, identity, preflight) and og.png (link preview)
  fonts/        Self-hosted fonts (SIL Open Font License, see fonts/OFL.txt)
nginx.conf      Production nginx config with security headers
Dockerfile      nginx:alpine container
docker-compose.yml
```

No third-party requests: fonts are served from this site.
