import test from "node:test";
import assert from "node:assert/strict";
import "../dist/inventory.js";

const ids = Array.from({ length: 408 }, (_, i) =>
  i < 360 ? String(i + 1) : "U" + String(i - 359).padStart(2, "0"),
);
const { pack, trade } = createStickerInventory(ids);

test("pack splits new and existing copies and groups repetitions", () => {
  const before = Object.freeze({ 22: 2 });
  const result = pack(before, "12 22 33 33,33; U4 u04");
  assert.deepEqual(result.fresh, { 12: 1, 33: 1, U04: 1 });
  assert.deepEqual(result.duplicates, { 22: 1, 33: 2, U04: 1 });
  assert.deepEqual(result.draft, { 12: 1, 22: 3, 33: 3, U04: 2 });
  assert.deepEqual(result.parts.filter(p => p.color).map(p => p.color),
    ["fresh", "duplicate", "fresh", "duplicate", "duplicate", "fresh", "duplicate"]);
});

test("ranges count each sticker, including overlapping ranges", () => {
  const result = pack({ 13: 1 }, "12–14 014-15 U01-U02");
  assert.equal(result.parts[0].color, "mixed");
  assert.deepEqual(result.fresh, { 12: 1, 14: 1, 15: 1, U01: 1, U02: 1 });
  assert.deepEqual(result.duplicates, { 13: 1, 14: 1 });
});

test("trade changes both lists together and preserves the pasted copies", () => {
  const before = Object.freeze({ 15: 1, 22: 3, 23: 2, U04: 2 });
  const result = trade(before, "12 12 15 u2 U03", "22-23 22 U4");
  assert.deepEqual(result.received, { 12: 2, 15: 1, U02: 1, U03: 1 });
  assert.deepEqual(result.offered, { 22: 2, 23: 1, U04: 1 });
  assert.deepEqual(result.draft, { 12: 2, 15: 2, 22: 1, 23: 1, U02: 1, U03: 1, U04: 1 });
  assert.deepEqual(trade({ 22: 3 }, "1 2", "22").draft, { 1: 1, 2: 1, 22: 2 });
});

test("an incoming copy cannot fund an offer, even within a repeated range", () => {
  const before = Object.freeze({ 10: 2, 11: 2, 12: 1 });
  for (const offer of ["10-12", "10 10", "10–11 011", "12", "13"]) {
    const plan = trade(before, "10-13", offer);
    assert.ok(plan.offerError);
    assert.equal(plan.draft, null);
  }
});

test("incomplete or invalid entries never produce a saveable draft", () => {
  for (const text of ["", " , ", "22 U", "3-1", "1--2", "0", "361", "U49", "360-U01", "<img>"]) {
    assert.equal(pack({}, text).draft, null);
    assert.equal(trade({ 22: 2 }, text, "22").draft, null);
    assert.equal(trade({ 22: 2 }, "1", text).draft, null);
  }
  assert.equal(trade({ 22: 2, 1: 99999 }, "1", "22").draft, null);
  assert.equal(pack({ 1: 99999 }, "1").draft, null);
});
