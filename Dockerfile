# Michael Angelo Pro — kernel + Atelier dashboard in one image.
#
# The app is a single Express server that serves the built SPA and the API, so
# it ships as one image rather than the four that compose.yaml used to name.

# ---- build stage -------------------------------------------------------------
FROM node:22-bookworm-slim AS build

WORKDIR /app

# Dependency layer first so source edits do not invalidate the install cache.
COPY package.json package-lock.json* bun.lock* ./
RUN npm install --no-audit --no-fund

COPY tsconfig.json vite.config.ts index.html ./
COPY src ./src
COPY server.ts ./

RUN npm run build

# ---- runtime stage -----------------------------------------------------------
FROM node:22-bookworm-slim AS runtime

ENV NODE_ENV=production \
    PORT=3000 \
    MICHAEL_ANGELO_DATA_DIR=/data

WORKDIR /app

# Only the packages the bundled server still resolves at runtime; the frontend
# is already compiled into dist/.
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund \
    && npm cache clean --force

COPY --from=build /app/dist ./dist

# The ledger lives on a volume so the hash chain survives container replacement.
RUN mkdir -p /data && chown -R node:node /data /app
VOLUME ["/data"]

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "dist/server.cjs"]
