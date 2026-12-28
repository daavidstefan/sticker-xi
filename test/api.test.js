import test from "node:test";
import assert from "node:assert/strict";
import pg from "pg";
import { createServer, valid, album } from "../server.js";
import { readFileSync } from "node:fs";

test("validates sticker codes, quantities, revisions and rejects client owner", () => {
  const data = { counts: { 360: 1, U48: 2 }, revision: 0 };
  assert.ok(valid(data));
  for (const counts of [
    null,
    [],
    { 361: 1 },
    { U00: 1 },
    { U49: 1 },
    { 1: true },
    { 1: -1 },
    { 1: 1.2 },
    { 1: 100000 },
  ])
    assert.ok(!valid({ ...data, counts }));
  for (const revision of [-1, true, 1.1, Number.MAX_SAFE_INTEGER + 1])
    assert.ok(!valid({ ...data, revision }));
  assert.ok(!valid({ ...data, owner_id: "someone" }));
});
test("serves the server UI and checks write requests before touching Postgres", async (t) => {
  const server = createServer({});
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const url = "http://127.0.0.1:" + server.address().port;
  const html = await (await fetch(url)).text();
  assert.match(html, /src="app.js"/);
  assert.match(html, /src="inventory.js"/);
  assert.match(html, /src="players.js"[\s\S]+src="app.js"/);
  assert.equal((await fetch(url + "/players.js")).status, 200);
  const flags = await fetch(url + "/TwemojiCountryFlags.woff2");
  assert.equal(flags.headers.get("content-type"), "font/woff2");
  assert.equal(Buffer.from(await flags.arrayBuffer()).toString("ascii", 0, 4), "wOF2");
  assert.match(html, /src="crests\/superliga.png"/);
  assert.equal((await fetch(url + "/inventory.js")).status, 200);
  assert.equal((await fetch(url + "/crests/superliga.png")).status, 200);
  const release = await (await fetch(url + "/api/version")).json();
  assert.equal(release.staging, process.env.ALBUM_NAMESPACE === "stickerxi-stg");
  assert.equal(release.version, process.env.ALBUM_VERSION || "0.0.0-dev");
  assert.doesNotMatch(html, /STAGING · Date de test|class="staging"/);
  assert.ok(html.includes('class="version">v' + release.version + '</small>'));
  assert.equal((await fetch(url + "/db/schema.sql")).status, 404);
  const crest = await fetch(url + "/crests/petrolul.png");
  assert.equal(crest.status, 200);
  assert.equal(crest.headers.get("content-type"), "image/png");
  assert.equal((await fetch(url + "/crests/unknown.png")).status, 404);
  const put = (body, headers) =>
    fetch(url + "/api/album", { method: "PUT", body, headers });
  const headers = { "Content-Type": "application/json", "X-Sticker-XI": "1" };
  assert.equal((await put("{}", {})).status, 403);
  assert.equal(
    (await put("{}", { ...headers, "Sec-Fetch-Site": "cross-site" })).status,
    403,
  );
  assert.equal((await put("bad", headers)).status, 400);
  assert.equal((await put("x".repeat(32001), headers)).status, 413);
});
test(
  "Postgres isolates owners and rejects conflicting updates",
  { skip: !process.env.TEST_DATABASE_URL },
  async (t) => {
    const admin = new pg.Client({
      connectionString: process.env.TEST_DATABASE_URL,
    });
    await admin.connect();
    const schema = "test_" + Date.now();
    await admin.query("CREATE SCHEMA " + schema);
    const pool = new pg.Pool({
      connectionString: process.env.TEST_DATABASE_URL,
      options: "-c search_path=" + schema,
    });
    t.after(async () => {
      await pool.end();
      await admin.query("DROP SCHEMA " + schema + " CASCADE");
      await admin.end();
    });
    await pool.query(readFileSync("db/schema.sql", "utf8"));
    const owner = (await pool.query("SELECT owner_id FROM personal_album"))
      .rows[0].owner_id;
    const other = (
      await pool.query("INSERT INTO owners DEFAULT VALUES RETURNING id")
    ).rows[0].id;
    await pool.query(
      "INSERT INTO albums(owner_id,edition) VALUES ($1,'SL2627')",
      [other],
    );
    const result = await Promise.all(
      [1, 2].map((n) =>
        album(pool, owner, { revision: 0, counts: { U48: n } }),
      ),
    );
    assert.deepEqual(result.map((r) => r[0]).sort(), [200, 409]);
    assert.deepEqual(result[0][1], result[1][1]);
    assert.deepEqual((await album(pool, other))[1].counts, {});
    assert.equal((await album(pool, owner))[1].revision, "1");
  },
);
