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
  index.html    — Single page about Liminal Homelab
  style.css     — Styles (matches Liminal's dark design language)
  app.js        — Scroll animations & mobile nav
  images/       — Product screenshots (overview.png and rollback.png replace the two placeholders in index.html)
nginx.conf      — Production nginx config with security headers
Dockerfile      — nginx:alpine container
docker-compose.yml
```
