# tm-docs

User guide of **TaskFlow** (Vietnamese and English), built with [VitePress](https://vitepress.dev/).
In production it is served at **https://tm.tiedevops.com/docs/**: the app's `web` container proxies `/docs/` to this image.

| Repo | Role |
| --- | --- |
| [tm-portal-api](https://github.com/Thien100504/tm-portal-api) | API, deploy files (the `docs` service is in `deploy/docker-compose.prod.yml`) |
| [tm-portal-ui](https://github.com/Thien100504/tm-portal-ui) | Web app; its nginx proxies `/docs/` |
| [tm-worker.notify](https://github.com/Thien100504/tm-worker.notify) | Notifications (in-app, email, Telegram) |

## Write

```sh
npm install
npm run dev        # http://localhost:5175/docs/
```

- Pages are Markdown in `docs/` (Vietnamese) and `docs/en/` (English). Keep both in step.
- New page: add it to the sidebar of both locales in `docs/.vitepress/config.mts`.
- `<BotName />` shows the server's Telegram bot, read from the public `GET /api/v1/telegram/bot`
  (the dev server proxies `/api` to `http://127.0.0.1:8000`).
- Run the app's UI dev server too (port 3010) to see the guide inside the app at `/docs/`.

## Build and image

```sh
npm run build                                   # docs/.vitepress/dist
docker build -f docker/Dockerfile -t tm-docs .  # nginx serving /docs/
```

The docs share their origin with the app, so the image sends a strict Content-Security-Policy:
`scripts/csp-hashes.mjs` allows VitePress's inline scripts by their sha256 at build time, and no other inline script.

CI builds the image for amd64 and arm64 and publishes `ghcr.io/thien100504/tm-docs` on `main` (`sha-…`) and on version tags (`vX.Y.Z`, `latest`).
Branches follow the other repos: work on feature branches, PR into `develop`, release `develop` → `main`.

## License

[MIT](LICENSE) © 2026 Võ Minh Thiện
