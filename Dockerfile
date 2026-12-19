# Image officielle de Bun, variante alpine (légère)
FROM oven/bun:1-alpine
WORKDIR /app
ENV NODE_ENV=production
# On copie d'abord les fichiers de dépendances (cache Docker)
COPY package.json bun.lock ./
# Installation exacte d'après bun.lock, sans les dépendances de dev
RUN bun install --frozen-lockfile --production
COPY src ./src
# Version fournie au build (hash du commit), exposée en variable d'environnement
ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION
# Utilisateur non root fourni par l'image
USER bun
EXPOSE 3000
CMD ["bun", "run", "src/index.ts"]
