import http from "node:http";
import { readFileSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import pg from "pg";

const files = new Map();
const crests = new URL("./dist/crests/", import.meta.url);
for (const name of readdirSync(crests)) {
  if (!/^[a-z-]+\.png$/.test(name)) continue;
  files.set("/crests/" + name, {
    content: readFileSync(new URL(name, crests)),
    mime: "image/png",
  });
}
for (const [file, mime] of Object.entries({
  "index.html": "text/html; charset=utf-8",
  "inventory.js": "text/javascript; charset=utf-8",
  "players.js": "text/javascript; charset=utf-8",
  "TwemojiCountryFlags.woff2": "font/woff2",
  "app.js": "text/javascript; charset=utf-8",
  "style.css": "text/css",
  "manifest.webmanifest": "application/manifest+json",
  "icon.png": "image/png",
})) {
  const content = readFileSync(new URL("./dist/" + file, import.meta.url));
  files.set("/" + file, { content, mime });
}
const version = process.env.ALBUM_VERSION || "0.0.0-dev";
const staging = process.env.ALBUM_NAMESPACE === "stickerxi-stg";
if (!/^\d+\.\d+\.\d+(-dev)?$/.test(version)) throw Error("Invalid ALBUM_VERSION");
const home = files.get("/index.html");
home.content = Buffer.from(
  home.content.toString().replace("<!-- release -->", `<small class="version">v${version}</small>`),
);
const codes = new Set(
  Array.from({ length: 408 }, (_, i) =>
    i < 360 ? String(i + 1) : "U" + String(i - 359).padStart(2, "0"),
  ),
);
const record = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);
export function valid(data) {
  return (
    record(data) &&
    Object.keys(data).length === 2 &&
    Number.isSafeInteger(data.revision) &&
    data.revision >= 0 &&
    record(data.counts) &&
    Object.entries(data.counts).every(
      ([id, n]) =>
        codes.has(id) && Number.isSafeInteger(n) && n >= 0 && n <= 99999,
    )
  );
}

// Replace only this resolver with a verified session lookup when adding accounts.
async function resolveOwner(pool) {
  const { rows } = await pool.query(
    "SELECT owner_id FROM personal_album WHERE singleton",
  );
  if (!rows.length) throw Error("Missing personal owner");
  return rows[0].owner_id;
}

export async function album(pool, owner, change) {
  const key = [owner, "SL2627"];
  if (change) {
    const updated = await pool.query(
      "UPDATE albums SET counts=$3, revision=revision+1, updated_at=now() WHERE owner_id=$1 AND edition=$2 AND revision=$4 RETURNING revision, counts",
      [...key, change.counts, change.revision],
    );
    if (updated.rowCount) return [200, updated.rows[0]];
  }
  const result = await pool.query(
    "SELECT revision, counts FROM albums WHERE owner_id=$1 AND edition=$2",
    key,
  );
  if (!result.rowCount) throw Error("Missing album");
  return [change ? 409 : 200, result.rows[0]];
}

export function createServer(pool) {
  return http.createServer(
    { requestTimeout: 12000, headersTimeout: 10000 },
    async (req, res) => {
      function send(status, data = {}, type = "application/json") {
        res.writeHead(status, {
          "Content-Type": type,
          "Cache-Control": type === "image/png" ? "public, max-age=86400" : "no-store",
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "no-referrer",
          "Content-Security-Policy":
            "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'",
        });
        res.end(Buffer.isBuffer(data) ? data : JSON.stringify(data));
      }
      try {
        const path = req.url.split("?")[0];
        if (req.method === "GET") {
          if (path === "/api/version") return send(200, { version, staging });
          if (path === "/healthz") return send(200);
          const file = files.get(path === "/" ? "/index.html" : path);
          if (file) return send(200, file.content, file.mime);
          if (path === "/readyz") {
            await album(pool, await resolveOwner(pool));
            return send(200);
          }
        }
        if (path !== "/api/album") return send(404);
        let change;
        if (req.method === "PUT") {
          const h = req.headers;
          if (
            h["x-sticker-xi"] !== "1" ||
            h["content-type"]?.split(";")[0] !== "application/json" ||
            (h["sec-fetch-site"] && h["sec-fetch-site"] !== "same-origin")
          )
            return send(403);
          let size = 0;
          const chunks = [];
          for await (const chunk of req) {
            size += chunk.length;
            if (size > 32000) return send(413);
            chunks.push(chunk);
          }
          try {
            change = JSON.parse(Buffer.concat(chunks).toString());
          } catch {
            return send(400);
          }
          if (!valid(change)) return send(400);
        } else if (req.method !== "GET") return send(405);
        const [status, row] = await album(
          pool,
          await resolveOwner(pool),
          change,
        );
        send(status, { revision: Number(row.revision), counts: row.counts });
      } catch (error) {
        console.error("Request failed", error.code || error.name);
        send(503);
      }
    },
  );
}
if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  const pool = new pg.Pool({
    max: 6,
    connectionTimeoutMillis: 2500,
    statement_timeout: 4000,
  });
  pool.on("error", (e) => console.error("Database connection", e.code));
  const server = createServer(pool);
  server.listen(
    Number(process.env.PORT || 8787),
    process.env.HOST || "127.0.0.1",
  );
  process.once("SIGTERM", () => server.close(() => pool.end()));
}
