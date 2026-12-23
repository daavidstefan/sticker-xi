import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import pg from "pg";
import { migrate, readMigrations } from "../db/migrate.js";

test("schema upgrades preserve separate albums and roll back failed DDL", {
  skip: !process.env.TEST_DATABASE_URL,
}, async (t) => {
  const client = new pg.Client({ connectionString: process.env.TEST_DATABASE_URL });
  await client.connect();
  const schemas = ["stg", "prod"].map(s => "test_" + s + "_" + process.pid);
  t.after(async () => {
    for (const schema of schemas) await client.query("DROP SCHEMA IF EXISTS " + schema + " CASCADE");
    await client.end();
  });
  const plan = [...readMigrations(), { name: "test.sql", sql: "CREATE TABLE test_new(id int)" }];
  for (const [i, schema] of schemas.entries()) {
    await client.query("CREATE SCHEMA " + schema);
    await client.query("SET search_path TO " + schema);
    await client.query(readFileSync("db/schema.sql", "utf8"));
    await client.query("UPDATE albums SET counts=$1", [{ 253: i+1 }]);
    await migrate(client, plan);
    await migrate(client, plan);
    await assert.rejects(migrate(client, []), /Missing/);
    await assert.rejects(migrate(client, [{ name: "changed", sql: "CREATE TABLE other(id int)" },...plan]), /Changed/);
    await assert.rejects(migrate(client, [...plan,
      {name:"more.sql",sql:"CREATE TABLE partial(id int)"},
      {name:"invalid.sql",sql:"CREATE TABLE test_new(id int)"}
    ]), /already exists/);
    assert.equal((await client.query("SELECT to_regclass('partial') AS id")).rows[0].id, null);
    await assert.rejects(migrate(client, [...plan, { name:"dump.sql", sql:"INSERT INTO test_new VALUES (1)" }]), /DDL/);
    assert.deepEqual((await client.query("SELECT counts FROM albums")).rows[0].counts, { 253: i+1 });
  }
});
