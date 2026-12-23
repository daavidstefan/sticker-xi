FROM docker.io/library/node:22-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund
COPY server.js ./
COPY db/migrate.js ./db/
COPY db/migrations ./db/migrations
COPY dist ./dist
USER 1000:1000
ARG VERSION=0.0.0-dev
ENV ALBUM_VERSION=${VERSION}
ENV HOST=0.0.0.0
EXPOSE 8787
CMD ["node","server.js"]
