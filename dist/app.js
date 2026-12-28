"use strict";
const serverMode = location.protocol !== "file:";
const album = [
  ["Introducere", "Bază", ["1", "2", "3"]],
  ["Sezonul 2025/26", "Bază", ["4", "5", "6", "7", "8", "9", "10", "11"]],
  [
    "Naționala României",
    "Bază",
    ["12", "13", "14", "15", "16", "17", "18", "19", "20", "21"],
  ],
  [
    "Universitatea Craiova",
    "Bază",
    [
      "22",
      "23",
      "24",
      "25",
      "26",
      "27",
      "28",
      "29",
      "30",
      "31",
      "32",
      "33",
      "34",
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
    ],
  ],
  [
    "Universitatea Cluj",
    "Bază",
    [
      "43",
      "44",
      "45",
      "46",
      "47",
      "48",
      "49",
      "50",
      "51",
      "52",
      "53",
      "54",
      "55",
      "56",
      "57",
      "58",
      "59",
      "60",
      "61",
      "62",
      "63",
    ],
  ],
  [
    "CFR Cluj",
    "Bază",
    [
      "64",
      "65",
      "66",
      "67",
      "68",
      "69",
      "70",
      "71",
      "72",
      "73",
      "74",
      "75",
      "76",
      "77",
      "78",
      "79",
      "80",
      "81",
      "82",
      "83",
      "84",
    ],
  ],
  [
    "Dinamo București",
    "Bază",
    [
      "85",
      "86",
      "87",
      "88",
      "89",
      "90",
      "91",
      "92",
      "93",
      "94",
      "95",
      "96",
      "97",
      "98",
      "99",
      "100",
      "101",
      "102",
      "103",
      "104",
      "105",
    ],
  ],
  [
    "Rapid București",
    "Bază",
    [
      "106",
      "107",
      "108",
      "109",
      "110",
      "111",
      "112",
      "113",
      "114",
      "115",
      "116",
      "117",
      "118",
      "119",
      "120",
      "121",
      "122",
      "123",
      "124",
      "125",
      "126",
    ],
  ],
  [
    "FC Argeș",
    "Bază",
    [
      "127",
      "128",
      "129",
      "130",
      "131",
      "132",
      "133",
      "134",
      "135",
      "136",
      "137",
      "138",
      "139",
      "140",
      "141",
      "142",
      "143",
      "144",
      "145",
      "146",
      "147",
    ],
  ],
  [
    "UTA Arad",
    "Bază",
    [
      "148",
      "149",
      "150",
      "151",
      "152",
      "153",
      "154",
      "155",
      "156",
      "157",
      "158",
      "159",
      "160",
      "161",
      "162",
      "163",
      "164",
      "165",
      "166",
      "167",
      "168",
    ],
  ],
  [
    "FCSB",
    "Bază",
    [
      "169",
      "170",
      "171",
      "172",
      "173",
      "174",
      "175",
      "176",
      "177",
      "178",
      "179",
      "180",
      "181",
      "182",
      "183",
      "184",
      "185",
      "186",
      "187",
      "188",
      "189",
    ],
  ],
  [
    "Oțelul Galați",
    "Bază",
    [
      "190",
      "191",
      "192",
      "193",
      "194",
      "195",
      "196",
      "197",
      "198",
      "199",
      "200",
      "201",
      "202",
      "203",
      "204",
      "205",
      "206",
      "207",
      "208",
      "209",
      "210",
    ],
  ],
  [
    "FC Botoșani",
    "Bază",
    [
      "211",
      "212",
      "213",
      "214",
      "215",
      "216",
      "217",
      "218",
      "219",
      "220",
      "221",
      "222",
      "223",
      "224",
      "225",
      "226",
      "227",
      "228",
      "229",
      "230",
      "231",
    ],
  ],
  [
    "Csíkszereda",
    "Bază",
    [
      "232",
      "233",
      "234",
      "235",
      "236",
      "237",
      "238",
      "239",
      "240",
      "241",
      "242",
      "243",
      "244",
      "245",
      "246",
      "247",
      "248",
      "249",
      "250",
      "251",
      "252",
    ],
  ],
  [
    "Petrolul Ploiești",
    "Bază",
    [
      "253",
      "254",
      "255",
      "256",
      "257",
      "258",
      "259",
      "260",
      "261",
      "262",
      "263",
      "264",
      "265",
      "266",
      "267",
      "268",
      "269",
      "270",
      "271",
      "272",
      "273",
    ],
  ],
  [
    "Farul Constanța",
    "Bază",
    [
      "274",
      "275",
      "276",
      "277",
      "278",
      "279",
      "280",
      "281",
      "282",
      "283",
      "284",
      "285",
      "286",
      "287",
      "288",
      "289",
      "290",
      "291",
      "292",
      "293",
      "294",
    ],
  ],
  [
    "Corvinul Hunedoara",
    "Bază",
    [
      "295",
      "296",
      "297",
      "298",
      "299",
      "300",
      "301",
      "302",
      "303",
      "304",
      "305",
      "306",
      "307",
      "308",
      "309",
      "310",
      "311",
      "312",
      "313",
      "314",
      "315",
    ],
  ],
  [
    "Sepsi OSK",
    "Bază",
    [
      "316",
      "317",
      "318",
      "319",
      "320",
      "321",
      "322",
      "323",
      "324",
      "325",
      "326",
      "327",
      "328",
      "329",
      "330",
      "331",
      "332",
      "333",
      "334",
      "335",
      "336",
    ],
  ],
  [
    "FC Voluntari",
    "Bază",
    [
      "337",
      "338",
      "339",
      "340",
      "341",
      "342",
      "343",
      "344",
      "345",
      "346",
      "347",
      "348",
      "349",
      "350",
      "351",
      "352",
      "353",
      "354",
      "355",
      "356",
      "357",
    ],
  ],
  ["SuperLiga și mingea oficială", "Bază", ["358", "359", "360"]],
  ["Universitatea Craiova", "Iarnă", ["U01", "U02", "U03"]],
  ["Universitatea Cluj", "Iarnă", ["U04", "U05", "U06"]],
  ["CFR Cluj", "Iarnă", ["U07", "U08", "U09"]],
  ["Dinamo București", "Iarnă", ["U10", "U11", "U12"]],
  ["Rapid București", "Iarnă", ["U13", "U14", "U15"]],
  ["FC Argeș", "Iarnă", ["U16", "U17", "U18"]],
  ["UTA Arad", "Iarnă", ["U19", "U20", "U21"]],
  ["FCSB", "Iarnă", ["U22", "U23", "U24"]],
  ["Oțelul Galați", "Iarnă", ["U25", "U26", "U27"]],
  ["FC Botoșani", "Iarnă", ["U28", "U29", "U30"]],
  ["Csíkszereda", "Iarnă", ["U31", "U32", "U33"]],
  ["Petrolul Ploiești", "Iarnă", ["U34", "U35", "U36"]],
  ["Farul Constanța", "Iarnă", ["U37", "U38", "U39"]],
  ["Corvinul Hunedoara", "Iarnă", ["U40", "U41", "U42"]],
  ["Sepsi OSK", "Iarnă", ["U43", "U44", "U45"]],
  ["FC Voluntari", "Iarnă", ["U46", "U47", "U48"]],
];
const $ = (id) => document.getElementById(id);
const icons = {
  edit: "M16 4l4 4M4 20l5-1L21 7a2.8 2.8 0 0 0-4-4L5 15z",
  check: "M4 12l5 5L20 6",
  up: "M5 12l7-7 7 7M12 5v15",
  save: "M4 4h16v16H4z M8 4v6h8V4 M8 20v-6h8v6",
  swap: "M3 7h17l-4-4 M21 17H4l4 4",
  plus: "M12 4v16M4 12h16",
  minus: "M4 12h16",
  undo: "M8 5L3 10l5 5M3 10h11a6 6 0 0 1 0 12",
  close: "M6 6l12 12M6 18L18 6",
  search: "M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
};
document
  .querySelectorAll("[data-ico]")
  .forEach((el) =>
    el.insertAdjacentHTML(
      "afterbegin",
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
        icons[el.dataset.ico] +
        '"/></svg>',
    ),
  );
const ids = album.flatMap((g) => g[2]),
  valid = new Set(ids),
  key = "sticker-xi-2627-v1";
const inventory = createStickerInventory(ids);
const crests = {
  "Naționala României": "romania",
  "Universitatea Craiova": "craiova",
  "Universitatea Cluj": "u-cluj",
  "CFR Cluj": "cfr",
  "Dinamo București": "dinamo",
  "Rapid București": "rapid",
  "FC Argeș": "arges",
  "UTA Arad": "uta",
  FCSB: "fcsb",
  "Oțelul Galați": "otelul",
  "FC Botoșani": "botosani",
  "Csíkszereda": "csikszereda",
  "Petrolul Ploiești": "petrolul",
  "Farul Constanța": "farul",
  "Corvinul Hunedoara": "corvinul",
  "Sepsi OSK": "sepsi",
  "FC Voluntari": "voluntari",
};

// Safari can provide native feedback on a real switch tap. Keep the switches
// outside the buttons so the forwarded event never triggers an action twice.
const switchFeedback =
  !navigator.vibrate &&
  navigator.maxTouchPoints > 0 &&
  "switch" in HTMLInputElement.prototype;

function tapSurface(id) {
  return `<label class="tap-surface" aria-hidden="true" for="${id}"></label>`;
}
const tileFeedback = switchFeedback ? tapSurface("tap-page") : "";

function attachFeedback(root) {
  if (!switchFeedback) return;
  const host = root.closest("dialog") || document.body;
  const id = host === document.body ? "tap-page" : "tap-dialog";
  if (!$(id)) {
    const control = document.createElement("input");
    control.type = "checkbox";
    control.setAttribute("switch", "");
    control.setAttribute("aria-hidden", "true");
    control.tabIndex = -1;
    control.className = "tap-switch";
    control.id = id;
    host.append(control);
  }
  for (const button of root.querySelectorAll("button")) {
    button.insertAdjacentHTML("beforeend", tapSurface(id));
  }
}
// Synthesize three short, quiet mono clips once, at the device's sample rate.
let audioContext;
const clips = new Map();
function makeClip(context, kind) {
  const duration = { click: 0.045, stick: 0.105, scrape: 0.16 }[kind];
  const rate = context.sampleRate;
  const clip = context.createBuffer(1, Math.ceil(rate * duration), rate);
  const samples = clip.getChannelData(0);
  const tau = 2 * Math.PI;
  let low = 0, mid = 0;
  const lowMix = 1 - Math.exp(-tau * 600 / rate);
  const midMix = 1 - Math.exp(-tau * 3900 / rate);
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate;
    const noise = Math.random() * 2 - 1;
    low += lowMix * (noise - low);
    mid += midMix * (noise - mid);
    const paper = mid - low;
    const fade = Math.min(1, t / 0.001, (duration - t) / 0.008);
    let value;
    if (kind === "click") {
      // Short rounded tick with a soft second harmonic.
      value = (0.105 * Math.sin(tau * 840 * t) +
        0.035 * Math.sin(tau * 1680 * t) + 0.07 * paper) * Math.exp(-125 * t);
    } else if (kind === "stick") {
      // A rustle followed by a low, descending tap as the sticker lands.
      const hit = Math.max(0, t - 0.024);
      value = 0.19 * paper * Math.exp(-34 * t) +
        (0.18 * Math.sin(tau * (510 - 2400 * hit) * hit) + 0.28 * low) *
        Math.min(1, hit / 0.001) * Math.exp(-56 * hit);
    } else {
      // Two strokes of textured friction, tapering off at the lifted edge.
      const strokes = Math.sin(tau * t / duration) ** 2;
      const grain = 0.68 + 0.32 * Math.sin(tau * (88 + 360 * t) * t);
      value = 0.27 * paper * strokes * grain * (1 - 0.42 * t / duration);
    }
    samples[i] = value * fade;
  }
  return clip;
}
function playSound(kind) {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audioContext ??= new Audio();
    if (audioContext.state !== "running") audioContext.resume().catch(() => {});
    if (!clips.has(kind)) clips.set(kind, makeClip(audioContext, kind));
    const source = audioContext.createBufferSource();
    source.buffer = clips.get(kind);
    source.playbackRate.value = 0.97 + Math.random() * 0.06;
    source.connect(audioContext.destination);
    source.start();
  } catch {
    // Audio may be unavailable or blocked. Album actions must still work.
  }
}
document.addEventListener("click", (event) => {
  const button = event.target.closest("button:enabled");
  if (!event.isTrusted || !button) return;
  // Tiles and pack submissions play their own sounds after validation.
  if (!button.dataset.id && button.id !== "accept") playSound("click");
  navigator.vibrate?.(12);
}, true);
attachFeedback(document.querySelector("header"));
attachFeedback($("tabs"));
attachFeedback(document.querySelector("nav"));
attachFeedback($("modal"));
const clubs = [...new Set(album.map((g) => g[0]))];
for (const name of clubs) $("club").add(new Option(name, name));
const taps = [];
function lock(active) {
  busy = active;
  for (const id of ["pack", "trade", "share", "backup", "edit"])
    $(id).disabled = active || !ready;
  $("undo").disabled = active || !ready || !historyList.length;
  if (!active && ready && taps.length) queueMicrotask(processTap);
}
let counts = {},
  revision = 0,
  historyList = [],
  filter = "all",
  editing = false,
  deleting = false,
  busy = false,
  ready = false,
  timeout;
const editIdleMs = 5 * 60 * 1000;
let editTimer, editDeadline;

function setEditing(active) {
  editing = active;
  deleting = false;
  clearTimeout(editTimer);
  if (active) resetEditTimer();
  $("actions").classList.toggle("editing", active);
  for (const id of ["top", "edit"]) $(id).hidden = active;
  for (const id of ["undo", "remove", "done"]) $(id).hidden = !active;
  $("packLabel").textContent = active ? "Plic" : "Adaugă plic";
  if (!active && $("modal").open && $("importFile")) $("modal").close();
  render();
}

function resetEditTimer() {
  clearTimeout(editTimer);
  editDeadline = Date.now() + editIdleMs;
  editTimer = setTimeout(() => setEditing(false), editIdleMs);
}

function recordActivity() {
  if (!editing) return;
  // Timers can be delayed by a sleeping phone. Check before handling a tap.
  if (Date.now() >= editDeadline) setEditing(false);
  else resetEditTimer();
}
for (const event of ["pointerdown", "keydown", "input", "scroll", "click"]) {
  document.addEventListener(event, recordActivity, { passive: true, capture: true });
}
$("edit").onclick = () => setEditing(true);
$("done").onclick = () => setEditing(false);
function notify(msg) {
  clearTimeout(timeout);
  $("notice").textContent = msg;
  timeout = setTimeout(() => ($("notice").textContent = ""), 3500);
}
function validate(obj) {
  if (
    !obj ||
    typeof obj !== "object" ||
    Array.isArray(obj) ||
    Object.entries(obj).some(
      ([k, n]) =>
        !valid.has(k) || !Number.isSafeInteger(n) || n < 0 || n > 99999,
    )
  )
    throw Error("Fișierul conține numere sau cantități nevalide.");
  return obj;
}
function state(data) {
  if (!Number.isSafeInteger(data.revision))
    throw Error("Versiune necunoscută.");
  counts = validate(data.counts);
  revision = data.revision;
}
async function request(options = {}) {
  const res = await fetch("./api/album", {
    cache: "no-store",
    ...options,
    signal: AbortSignal.timeout(8000),
  });
  if (res.status === 409) {
    state(await res.json());
    historyList = [];
    render();
    throw Error(
      "Album modificat pe alt dispozitiv. Am reîncărcat datele. Repetă operația.",
    );
  }
  if (!res.ok) throw Error("Server indisponibil. Reîncearcă.");
  return res.json();
}
function localRead() {
  return JSON.parse(localStorage.getItem(key) || '{"revision":0,"counts":{}}');
}
async function refresh() {
  if (busy || $("modal").open) return;
  lock(true);
  try {
    const fresh = serverMode ? await request() : localRead();
    if (!ready || fresh.revision !== revision) {
      state(fresh);
      historyList = [];
      ready = true;
      render();
    }
    $("where").textContent = serverMode
      ? "Sincronizat cu serverul"
      : "Salvare locală în acest browser";
  } catch (e) {
    ready = false;
    if (editing) setEditing(false);
    taps.length = 0;
    historyList = [];
    $("where").textContent = "Date inaccesibile.";
    $("hint").textContent = "Verifică conexiunea sau stocarea locală.";
    $("groups").innerHTML = '<button id="retry">Reîncearcă</button>';
    attachFeedback($("groups"));
    $("retry").onclick = refresh;
  } finally {
    lock(false);
  }
}
async function save(next, message, undo = false) {
  if (!ready || busy) {
    notify("Salvare în curs. Reîncearcă imediat.");
    return;
  }
  lock(true);
  const before = counts;
  try {
    validate(next);
    if (serverMode)
      state(
        await request({
          method: "PUT",
          headers: { "Content-Type": "application/json", "X-Sticker-XI": "1" },
          body: JSON.stringify({ revision, counts: next }),
        }),
      );
    else {
      const fresh = localRead();
      if (fresh.revision !== revision) {
        state(fresh);
        historyList = [];
        render();
        throw Error("Colecția s-a schimbat în altă filă. Repetă operația.");
      }
      const payload = { revision: revision + 1, counts: next };
      localStorage.setItem(key, JSON.stringify(payload));
      state(payload);
    }
    if (undo) historyList.pop();
    else {
      historyList.push(before);
      if (historyList.length > 60) historyList.shift();
    }
    if ($("modal").open) $("modal").close();
    render();
    if (message) notify(message);
    return true;
  } catch (e) {
    taps.length = 0;
    const msg =
      e instanceof TypeError || e.name === "TimeoutError"
        ? "Conexiune întreruptă. Verifică albumul înainte de a reîncerca."
        : e.message;
    if ($("modal").open) $("modal").close();
    notify(msg);
    if (serverMode) setTimeout(refresh, 100);
  } finally {
    lock(false);
  }
}
const qty = (id) => counts[id] || 0;
function sections() {
  return album.filter(
    ([name, series]) =>
      (!$("series").value || series === $("series").value) &&
      (!$("club").value || name === $("club").value),
  );
}
function render() {
  if (!ready) return;
  const selected = crests[$("club").value];
  const clubIcon = $("clubIcon");
  clubIcon.hidden = !selected;
  if (selected && clubIcon.dataset.club !== selected) {
    clubIcon.src = "crests/" + selected + ".png";
    clubIcon.dataset.club = selected;
  }
  const list = sections(),
    all = list.flatMap((g) => g[2]),
    have = all.filter(qty).length,
    total = all.length;
  const rate = total ? (have * 100) / total : 0;
  $("owned").textContent = have;
  $("missing").textContent = total - have;
  $("dupes").textContent = all.reduce(
    (a, id) => a + Math.max(0, qty(id) - 1),
    0,
  );
  $("percent").textContent =
    rate.toLocaleString("ro-RO", { maximumFractionDigits: 1 }) + "%";
  $("dupes").classList.toggle("large", $("dupes").textContent.length > 5);
  $("scope").textContent = "din " + total;
  $("bar").style.width = rate + "%";
  $("hint").textContent = !editing
    ? "Atinge un număr pentru detalii."
    : deleting
      ? "Mod editare · Atinge un număr ca să scazi un exemplar."
      : "Mod editare · Atinge pentru lipire sau dubluri.";
  $("remove").setAttribute("aria-pressed", deleting);
  $("undo").disabled = busy || !historyList.length;
  $("groups").classList.toggle("deleting", deleting);
  const q = inventory.normalize($("find").value);
  const visible = (id) =>
    q
      ? id === q
      : { all: true, have: qty(id) > 0, need: qty(id) === 0, dup: qty(id) > 1 }[
          filter
        ];
  let html = "";
  for (const [name, series, numbers] of list) {
    const show = numbers.filter(visible);
    if (!show.length) continue;
    const tiles = show
      .map((id) => {
        const n = qty(id),
          action = !editing ? "Detalii" : deleting ? "Scade" : "Adaugă",
          desc = action + " #" + id + " • " + n + (n === 1 ? " exemplar" : " exemplare");
        return (
          '<button class="tile ' +
          (n > 1 ? "extra" : n ? "owned" : "") +
          '" data-id="' +
          id +
          '" aria-label="' +
          desc +
          '" title="' +
          desc +
          '">' +
          id +
          (n > 1 ? "<small>+" + (n - 1) + "</small>" : "") +
          tileFeedback +
          "</button>"
        );
      })
      .join("");
    const badge = crests[name]
      ? `<img class="crest" width="32" height="32" alt="" src="crests/${crests[name]}.png">`
      : '<i class="stripe"></i>';
    html +=
      '<section class="group"><div class="split"><div class="row">' +
      badge +
      "<h2>" +
      name +
      (series === "Iarnă" ? " (iarnă)" : "") +
      '</h2></div><b class="count">' +
      numbers.filter(qty).length +
      " / " +
      numbers.length +
      '</b></div><div class="grid">' +
      tiles +
      "</div></section>";
  }
  const focused = document.activeElement?.dataset.id;
  $("groups").innerHTML =
    html ||
    '<div class="empty">' +
      (q
        ? "Caută un număr de la 1 la 360 sau un cod de la U01 la U48."
        : filter === "dup"
          ? "Nu ai dubluri în selecția curentă."
          : filter === "need"
            ? "Ai completat selecția!"
            : "Nu ai stickere lipite în selecția curentă.") +
      "</div>";
  if (focused)
    document
      .querySelector('[data-id="' + focused + '"]')
      ?.focus({ preventScroll: true });
  document
    .querySelectorAll("[data-filter]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.filter === filter),
    );
}
$("groups").onclick = (e) => {
  const id = e.target.closest("[data-id]")?.dataset.id;
  if (!id || !ready) return;
  if (!editing) {
    playSound("click");
    if (busy) return notify("Se actualizează albumul. Reîncearcă imediat.");
    showSticker(id);
    return;
  }
  // Finish all taps accepted in edit mode, even if Gata is pressed during a save.
  taps.push([id, deleting ? -1 : 1]);
  processTap();
};
function processTap() {
  if (busy || !ready || !taps.length) return;
  const [id, delta] = taps.shift();
  if (qty(id) + delta < 0) {
    playSound("click");
    notify("Numărul " + id + " lipsește deja.");
    queueMicrotask(processTap);
    return;
  }
  const next = { ...counts, [id]: qty(id) + delta };
  if (!next[id]) delete next[id];
  playSound(delta > 0 ? "stick" : "scrape");
  save(next);
}
$("undo").onclick = () =>
  editing &&
  historyList.length &&
  save(historyList.at(-1), "Ultima modificare a fost anulată.", true);
$("remove").onclick = () => {
  if (!editing) return;
  deleting = !deleting;
  render();
};
$("tabs").onclick = (e) => {
  const tab = e.target.closest("[data-filter]");
  if (tab) {
    filter = tab.dataset.filter;
    $("find").value = "";
    render();
  }
};
$("find").oninput = () => {
  if ($("find").value) {
    $("series").value = "";
    $("club").value = "";
    filter = "all";
  }
  render();
};
for (const opt of ["club", "series"])
  $(opt).onchange = () => {
    $("find").value = "";
    if (!sections().length) {
      if (opt === "series") $("club").value = "";
      else $("series").value = "Bază";
    }
    render();
  };
$("top").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
function openModal(title, html) {
  $("heading").textContent = title;
  $("content").innerHTML = html + '<p class="error" role="alert" id="err"></p>';
  attachFeedback($("content"));
  $("modal").showModal();
  $("modal").scrollTop = 0;
}
$("close").onclick = () => $("modal").close();

const countryNames = new Intl.DisplayNames("ro", { type: "region" });
function nationality(code) {
  const scotland = code === "GB-SCT";
  const name = scotland ? "Scoția" : countryNames.of(code);
  const flag = scotland
    ? "\u{1F3F4}\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}"
    : String.fromCodePoint(...[...code].map(c => 0x1f1e6 + c.charCodeAt(0) - 65));
  return `<span class="country-flag" aria-hidden="true">${flag}</span> ${name}`;
}

function playerCard(player, club, badge) {
  const { name, shirt, birth, country, height, position, foot, variant } = player;
  return `
    <section class="player-card">
      <div class="player-banner">
        <div class="player-bio">
          <div class="player-club">${badge}${club}</div>
          <h3>${name}</h3>
          <span>${position}</span>
          ${variant ? `<small>${variant}</small>` : ""}
        </div>
        <svg class="player-figure" viewBox="0 0 124 152" role="img" aria-label="Tricoul cu numărul ${shirt}">
          <defs>
            <linearGradient id="silver">
              <stop stop-color="#84828b"/><stop offset=".46" stop-color="#e1e0e4"/>
              <stop offset="1" stop-color="#96949f"/>
            </linearGradient>
            <linearGradient id="jersey" x2="0" y2="1">
              <stop stop-color="#b9b8c2"/><stop offset="1" stop-color="#65646e"/>
            </linearGradient>
          </defs>
          <path fill="url(#silver)" d="M47 48v10L32 66l30 17 30-17-15-8V48z"/>
          <path fill="#47444f" opacity=".55" d="M47 48h30v11l-15 6-15-6z"/>
          <path fill="url(#silver)" d="M62 5C45 5 39 15 41 30q-5-2-2 8 1 5 4 5 5 15 19 15t19-15q3 0 4-5 3-10-2-8C85 15 79 5 62 5Z"/>
          <path fill="#575660" d="M41 31q-6-27 21-27t21 27l-4 5-2 9-15 6-15-6-2-9z"/>
          <path fill="url(#jersey)" d="M44 58Q62 68 80 58l25 9q9 3 12 16l7 34-20 5-7-17 1 47H26l1-47-7 17-20-5 7-34q3-13 12-16Z"/>
          <path fill="none" stroke="#52515b" stroke-width="4" d="M43 60q19 12 38 0M2 111l20 5m80 0 20-5"/>
          <path fill="none" stroke="#efeff4" opacity=".5" stroke-width="2" d="M15 72l24-8m46 0 24 8"/>
          <path fill="#3c3a46" opacity=".3" d="M19 69q13 6 8 36l-7 17 3-21q4-22-4-32m86 0q-13 6-8 36l7 17-3-21q-4-22 4-32M27 105l8 47h-9zm70 0-8 47h9z"/>
          <text x="62" y="118" fill="#22212a" text-anchor="middle" font-size="46" font-weight="800">${shirt}</text>
        </svg>
      </div>
      <dl class="player-stats">
        <div><dt>Naționalitate</dt><dd>${nationality(country)}</dd></div>
        <div><dt>Data nașterii</dt><dd><time datetime="${birth}">${birth.split("-").reverse().join(".")}</time></dd></div>
        <div><dt>Înălțime</dt><dd>${height} cm</dd></div>
        <div><dt>Picior preferat</dt><dd>${foot}</dd></div>
      </dl>
    </section>`;
}

function showSticker(id) {
  const [name, series] = album.find(([, , numbers]) => numbers.includes(id));
  const total = qty(id);
  const player = globalThis.stickerPlayers?.get(id);
  const badge = crests[name]
    ? `<img width="42" height="42" alt="" src="crests/${crests[name]}.png">`
    : "";
  const details = player ? playerCard(player, name, badge) : `
    <div class="sticker-info">
      ${badge}
      <strong>#${id}</strong>
      <h3>${name}</h3>
      <span>${series === "Iarnă" ? "Actualizarea de iarnă" : "Seria de bază"}</span>
    </div>`;
  openModal(player ? "Sticker #" + id : "Detalii sticker", `
    ${details}
    <dl class="quantities">
      <div><dt>Stare</dt><dd class="${total ? "collected" : ""}">${total ? "✓ Lipit" : "Lipsă"}</dd></div>
      <div><dt>Exemplare totale</dt><dd>${total}</dd></div>
      <div><dt>Disponibile la schimb</dt><dd>${Math.max(0, total - 1)}</dd></div>
    </dl>
    <button class="gold" id="dismiss">Închide</button>`);
  $("dismiss").onclick = () => $("modal").close();
}
function totalCopies(group) {
  return Object.values(group).reduce((sum, n) => sum + n, 0);
}

function listCodes(group) {
  return Object.entries(group).map(([id, n]) => n > 1 ? id + " ×" + n : id);
}

function showSummary(title, positiveLabel, positive, negativeLabel, negative) {
  function section(color, label, group) {
    // All codes are canonical catalogue IDs, never the text entered by the user.
    const chips = listCodes(group).map(code => `<li>${code}</li>`).join("");
    return `<section class="summary-group ${color}">
      <div class="split"><h3>${label}</h3><b>${totalCopies(group)}</b></div>
      ${chips ? `<ul>${chips}</ul>` : "<span>Niciun sticker</span>"}
    </section>`;
  }
  openModal(title, `
    <div class="summary">
      ${section("fresh", positiveLabel, positive)}
      ${section("duplicate", negativeLabel, negative)}
    </div>
    <button class="gold" id="finish">Gata</button>`);
  $("finish").onclick = () => $("modal").close();
}

$("trade").onclick = () => {
  openModal("Schimb nou", `
    <form id="exchange">
      <p>Scrie numerele separate prin spații sau virgule. Poți folosi și intervale.</p>
      <label class="split fresh" for="receive">Primesc <span id="receivedTotal">0</span></label>
      <textarea id="receive" autofocus rows="2" maxlength="16000" spellcheck="false"
        autocomplete="off" autocorrect="off" placeholder="12 33 U04" aria-describedby="receiveError"></textarea>
      <p class="error" role="alert" id="receiveError"></p>
      <label class="split duplicate" for="give">Ofer <span id="offeredTotal">0</span></label>
      <textarea id="give" rows="2" maxlength="16000" spellcheck="false"
        autocomplete="off" autocorrect="off" placeholder="22 45 U10" aria-describedby="giveHint offerError"></textarea>
      <p class="error" role="alert" id="offerError"></p>
      <p id="giveHint">Poți oferi doar dubluri. Exemplarul lipit rămâne în album.</p>
      <button id="confirmTrade" type="button" class="gold" disabled>Salvează schimbul</button>
    </form>`);
  const receive = $("receive"), give = $("give"), confirm = $("confirmTrade");
  function preview() {
    const plan = inventory.trade(counts, receive.value, give.value);
    $("receivedTotal").textContent = totalCopies(plan.received);
    $("offeredTotal").textContent = totalCopies(plan.offered);
    $("receiveError").textContent = plan.receiveError;
    $("offerError").textContent = plan.offerError;
    receive.setAttribute("aria-invalid", String(Boolean(plan.receiveError)));
    give.setAttribute("aria-invalid", String(Boolean(plan.offerError)));
    confirm.disabled = !plan.draft || busy;
    return plan;
  }
  $("exchange").oninput = preview;
  confirm.onclick = async () => {
    if (busy) return;
    const plan = preview();
    if (!plan.draft) return;
    confirm.disabled = receive.readOnly = give.readOnly = true;
    if (await save(plan.draft))
      showSummary("Schimb salvat", "Am primit", plan.received, "Am oferit", plan.offered);
  };
};

$("pack").onclick = () => {
  openModal(
    "Adaugă stickere",
    `<p>Separă numerele prin spații sau virgule. Poți repeta un număr sau scrie intervale, de exemplu 12–16.</p>
    <form id="add">
      <div class="pack-field">
        <div id="paint" aria-hidden="true"></div>
        <textarea id="numbers" autofocus rows="3" maxlength="16000" spellcheck="false"
          autocomplete="off" autocorrect="off" aria-label="Numere" aria-describedby="result err"
          placeholder="253 253 260 271 U34"></textarea>
      </div>
      <div id="result" aria-live="polite" aria-atomic="true" hidden>
        <div class="fresh"><span>De lipit</span><b id="newTotal"></b><small id="newCodes"></small></div>
        <div class="duplicate"><span>Dubluri</span><b id="dupTotal"></b><small id="dupCodes"></small></div>
      </div>
      <button class="gold" id="accept" disabled>Adaugă în album</button>
    </form>`,
  );
  let plan;
  if (switchFeedback) {
    // A label's default action toggles the switch instead of submitting.
    $("accept").type = "button";
    $("accept").onclick = () => $("add").requestSubmit();
  }
  const input = $("numbers"), paint = $("paint");
  // Keep the native textarea for iOS selection, keyboard, editing and paste.
  input.onscroll = () => { paint.scrollTop = input.scrollTop; };
  input.oninput = () => {
    plan = inventory.pack(counts, input.value);
    const { draft, parts, fresh, duplicates, error } = plan;
    const added = totalCopies(fresh), dup = totalCopies(duplicates);
    const fragment = document.createDocumentFragment();
    for (const { text, color } of parts) {
      if (!color) fragment.append(text);
      else {
        const span = document.createElement("span");
        span.className = color;
        span.textContent = text;
        fragment.append(span);
      }
    }
    // Preserve the last empty line when the caret follows a newline.
    if (input.value.endsWith("\n")) fragment.append("\u200b");
    paint.replaceChildren(fragment);
    input.onscroll();
    $("err").textContent = error;
    input.setAttribute("aria-invalid", String(Boolean(error)));
    $("result").hidden = !added && !dup;
    $("newTotal").textContent = "+" + added;
    $("dupTotal").textContent = "+" + dup;
    // A single range can include both kinds. Show exactly which codes belong to each.
    const mixed = parts.some(part => part.color === "mixed");
    $("newCodes").textContent = mixed ? listCodes(fresh).join(" · ") : "";
    $("dupCodes").textContent = mixed ? listCodes(duplicates).join(" · ") : "";
    $("accept").disabled = !draft || busy;
  };
  $("numbers").onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (plan?.draft) $("add").requestSubmit();
    }
  };
  $("add").onsubmit = async (e) => {
    e.preventDefault();
    if (!plan?.draft || busy) return;
    $("accept").disabled = input.readOnly = true;
    playSound("stick");
    if (await save(plan.draft))
      showSummary("Plic adăugat", "De lipit", plan.fresh, "Dubluri", plan.duplicates);
  };
};
$("share").onclick = () => {
  openModal(
    "Liste de schimb",
    '<p id="area"></p><div class="tabs"><button id="offer">Ofer</button><button id="want">Caut</button><button id="both">Ambele</button></div><textarea id="list" readonly rows="6" aria-label="Lista de schimb"></textarea><button class="gold" id="copy">Copiază lista</button><button id="wa" style="width:100%;margin-top:10px">Deschide WhatsApp</button>',
  );
  const all = sections().flatMap((g) => g[2]),
    area = [$("series").value || "Tot albumul", $("club").value]
      .filter(Boolean)
      .join(" • ");
  $("area").textContent = area;
  const offer = all
      .filter((id) => qty(id) > 1)
      .map((id) => id + (qty(id) > 2 ? " (×" + (qty(id) - 1) + ")" : ""))
      .join(", "),
    need = all.filter((id) => !qty(id)).join(", ");
  function change(mode) {
    for (const s of ["offer", "want", "both"])
      $(s).setAttribute("aria-pressed", mode === s);
    $("list").value = [
      "Panini SuperLiga 26/27 • " + area,
      mode !== "want" ? "Ofer: " + (offer || "fără dubluri") : "",
      mode !== "offer" ? "Caut: " + (need || "nimic") : "",
    ]
      .filter(Boolean)
      .join("\n");
  }
  for (const s of ["offer", "want", "both"]) $(s).onclick = () => change(s);
  change(filter === "need" ? "want" : "offer");
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText($("list").value);
      $("copy").firstChild.textContent = "Listă copiată";
    } catch {
      $("list").select();
      $("copy").firstChild.textContent = document.execCommand("copy")
        ? "Listă copiată"
        : "Copiază textul selectat";
    }
  };
  $("wa").onclick = () =>
    window.open(
      "https://wa.me/?text=" + encodeURIComponent($("list").value),
      "_blank",
      "noopener,noreferrer",
    );
};
$("backup").onclick = () => {
  openModal(
    "Date și backup",
    "<p>" +
      (serverMode
        ? "Albumul se salvează pe server. Reîncarcă pagina pentru a vedea schimbările de pe alt dispozitiv."
        : "Colecția se păstrează în acest browser. Fă un backup înainte de a șterge datele browserului sau de a muta aplicația.") +
      '</p><button id="download" class="gold">Descarcă backup JSON</button>' +
      (editing
        ? '<label for="importFile">Restaurează un backup</label><input id="importFile" type="file" accept=".json"><p id="info"></p><button id="restore" hidden>Înlocuiește colecția</button>'
        : "<p>Pentru restaurare, apasă „Editează”, apoi deschide din nou acest meniu.</p>"),
  );
  $("download").onclick = () => {
    const link = document.createElement("a");
    link.download =
      "StickerXI-26-27-" + new Date().toISOString().slice(0, 10) + ".json";
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify({ album: "SL2627", counts }, null, 2)], {
        type: "application/json",
      }),
    );
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  if (!editing) return;
  $("importFile").onchange = async (e) => {
    $("restore").hidden = true;
    $("info").textContent = "";
    $("err").textContent = "";
    try {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 100000) throw Error();
      const data = JSON.parse(await file.text());
      if (data.album !== "SL2627") throw Error();
      const next = validate(data.counts);
      $("info").textContent =
        "Backup cu " +
        Object.values(next).filter(Boolean).length +
        " numere lipite. Restaurarea va înlocui toate cantitățile actuale.";
      $("restore").hidden = false;
      $("restore").onclick = () => editing && save(next, "Colecție restaurată.");
    } catch {
      $("err").textContent =
        "Alege un backup JSON valid pentru SuperLiga 26/27.";
    }
  };
};
window.addEventListener("storage", (e) => {
  if (!serverMode && e.key === key) refresh();
});
window.addEventListener("focus", refresh);
window.addEventListener("online", refresh);
function leaveAlbum() {
  if (editing) setEditing(false);
  if ($("modal").open && $("dismiss")) $("modal").close();
}
window.addEventListener("pagehide", leaveAlbum);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) leaveAlbum();
  else refresh();
});
refresh();
