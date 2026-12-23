import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import pg from "pg";

export function readMigrations(dir = new URL("./migrations/", import.meta.url)) {
  return readdirSync(dir).filter(name => name.endsWith(".sql")).sort().map(name => {
    if (!/^\d{4}_[a-z0-9_]+\.sql$/.test(name)) throw Error("Invalid migration name: " + name);
    const sql = readFileSync(new URL(name, dir), "utf8").replaceAll("\r\n", "\n");
    return { name, sql };
  });
}

// Keep a single ordered, append-only sequence in each independent database.
export async function migrate(client, files = readMigrations()) {
  await client.query("BEGIN");
  try {
    await client.query("SET LOCAL lock_timeout = '10s'");
    await client.query("SELECT pg_advisory_xact_lock(2627, 1)");
    await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      name text PRIMARY KEY, checksum text NOT NULL,
      applied_at timestamptz NOT NULL DEFAULT now()
    )`);
    const { rows } = await client.query("SELECT name, checksum FROM schema_migrations ORDER BY name");
    if (files.length < rows.length) throw Error("Missing previously applied migrations");
    for (const [i, {name, sql}] of files.entries()) {
      const checksum = createHash("sha256").update(sql).digest("hex");
      if (i < rows.length) {
        if (rows[i].name !== name || rows[i].checksum !== checksum)
          throw Error("Changed migration history: " + name);
        continue;
      }
      // One reviewed schema statement per file, never a data dump.
      if (!/^\s*(CREATE\s+(TABLE|(?:UNIQUE\s+)?INDEX)|ALTER\s+TABLE|GRANT)\s/i.test(sql))
        throw Error("Expected schema DDL: " + name);
      await client.query({ text: sql, queryMode: "extended" });
      await client.query("INSERT INTO schema_migrations(name,checksum) VALUES ($1,$2)", [name, checksum]);
      console.log("Applied", name);
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const client = new pg.Client({ connectionTimeoutMillis: 10000, statement_timeout: 60000 });
  await client.connect();
  try {
    await migrate(client);
  } finally {
    await client.end();
  }
}
