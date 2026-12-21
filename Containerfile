FROM docker.io/library/node:22-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund
COPY server.js ./
COPY dist ./dist
USER 1000:1000
ENV HOST=0.0.0.0
EXPOSE 8787
CMD ["node","server.js"]
