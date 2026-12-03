# TaskFlow user guide: VitePress build, served by nginx at /docs/

FROM --platform=$BUILDPLATFORM node:24-alpine AS build
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY docs ./docs
COPY scripts ./scripts
RUN npm run build \
    && node scripts/csp-hashes.mjs docs/.vitepress/dist /tmp/docs-csp.conf

FROM nginx:1.27-alpine
ARG APP_VERSION=dev
ENV APP_VERSION=${APP_VERSION}
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/docs-headers.conf /etc/nginx/snippets/docs-headers.conf
COPY --from=build /tmp/docs-csp.conf /etc/nginx/snippets/docs-csp.conf
COPY --from=build /src/docs/.vitepress/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q -O /dev/null http://127.0.0.1/docs/ || exit 1
