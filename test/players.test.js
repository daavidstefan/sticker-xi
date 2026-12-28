import test from "node:test";
import assert from "node:assert/strict";
import "../dist/players.js";

test("the 16 club pages contain 19 player stickers each, excluding badges and team photos", () => {
  assert.equal(stickerPlayers.size, 16 * 19);
  for (let team = 0; team < 16; team++) {
    const first = 22 + team * 21;
    const badge = first + (team % 2 === 0 ? 17 : 0);
    const shirts = new Set();
    for (let id = first; id < first + 21; id++) {
      const player = stickerPlayers.get(String(id));
      if (id === badge || id === badge + 1) {
        assert.equal(player, undefined);
        continue;
      }
      assert.ok(player?.name && player.position, "Missing profile #" + id);
      assert.ok(Number.isInteger(player.shirt) && player.shirt > 0 && player.shirt < 100);
      assert.match(player.country, /^([A-Z]{2}|GB-SCT)$/);
      assert.equal(new Date(player.birth).toISOString().slice(0, 10), player.birth);
      assert.ok(player.height >= 150 && player.height <= 210);
      assert.ok(["Drept", "Stâng", "Ambele"].includes(player.foot));
      shirts.add(player.shirt);
    }
    assert.equal(shirts.size, 18, "Unexpected shirt overlap on club page " + first);
    assert.equal(stickerPlayers.get(String(badge + 2)).variant, "Vedeta echipei");
    assert.equal(stickerPlayers.get(String(badge + 3)).variant, "Stea în devenire");
  }
});

test("album IDs stay separate from shirts and special stickers share the right player", () => {
  assert.equal(stickerPlayers.get("22").shirt, 21);
  assert.equal(stickerPlayers.get("57").shirt, 10);
  assert.equal(stickerPlayers.get("309").name, "Mario Bratu");
  assert.equal(stickerPlayers.get("354").shirt, 90);
  assert.equal(stickerPlayers.get("100").country, "GB-SCT");
  for (const [star, base] of [["41", "34"], ["45", "63"], ["339", "352"]]) {
    assert.deepEqual(stickerPlayers.get(star), {
      ...stickerPlayers.get(base), variant: "Vedeta echipei",
    });
  }
});
