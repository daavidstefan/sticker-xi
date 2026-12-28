"use strict";

// Classic script so the same album also works when index.html is opened offline.
globalThis.createStickerInventory = function (ids) {
  function normalize(s) {
    return s.trim().toUpperCase().replace(/^U(\d)$/, "U0$1").replace(/^0+(?=\d)/, "");
  }

  // Keep the original separators for the pack's live, colored text overlay.
  function read(raw, counts) {
    const copies = {}, parts = [];
    let error = "";
    for (const text of raw.match(/[\s,;]+|[^\s,;]+/g) || []) {
      if (/^[\s,;]/.test(text)) {
        if (counts) parts.push({ text });
        continue;
      }
      const pair = text.split(/[-–]/).map(normalize);
      const [a, b = a] = pair;
      const lo = ids.indexOf(a), hi = ids.indexOf(b);
      if (pair.length > 2 || lo < 0 || hi < lo || a.startsWith("U") !== b.startsWith("U")) {
        error ||= "Verifică numărul sau intervalul „" + text + "”.";
        if (counts) parts.push({ text, color: "invalid" });
        continue;
      }
      let fresh = 0;
      for (let j = lo; j <= hi; j++) {
        const id = ids[j];
        if (counts && !counts[id] && !copies[id]) fresh++;
        copies[id] = (copies[id] || 0) + 1;
      }
      if (counts) {
        const color = !fresh ? "duplicate" : fresh === hi - lo + 1 ? "fresh" : "mixed";
        parts.push({ text, color });
      }
    }
    return { copies, parts, error };
  }

  function addTo(draft, copies) {
    for (const [id, n] of Object.entries(copies)) {
      draft[id] = (draft[id] || 0) + n;
      if (draft[id] > 99999) return "Maximum 99.999 de exemplare per număr.";
    }
    return "";
  }

  function pack(counts, raw) {
    const { copies, parts, error } = read(raw, counts);
    const draft = { ...counts }, fresh = {}, duplicates = {};
    for (const [id, n] of Object.entries(copies)) {
      if (!counts[id]) fresh[id] = 1;
      const extra = n - (fresh[id] || 0);
      if (extra) duplicates[id] = extra;
    }
    const problem = error || addTo(draft, copies);
    return {
      parts, fresh, duplicates, error: problem,
      draft: !problem && Object.keys(copies).length ? draft : null,
    };
  }

  function trade(counts, incoming, outgoing) {
    const received = read(incoming), offered = read(outgoing);
    const draft = { ...counts };
    let offerError = offered.error;
    // Only copies owned before this exchange can be given away.
    for (const [id, n] of Object.entries(offered.copies)) {
      const spare = Math.max(0, (counts[id] || 0) - 1);
      if (n > spare) {
        offerError ||= spare
          ? `Pentru ${id} poți oferi cel mult ${spare}.`
          : `Nu ai dubluri pentru ${id}.`;
        break;
      }
      draft[id] -= n;
    }
    const receiveError = received.error || addTo(draft, received.copies);
    const complete = Object.keys(received.copies).length && Object.keys(offered.copies).length;
    return {
      received: received.copies, offered: offered.copies, receiveError, offerError,
      draft: complete && !offerError && !receiveError ? draft : null,
    };
  }

  return { normalize, pack, trade };
};
