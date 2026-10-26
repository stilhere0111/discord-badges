const { ensureDataDir } = require("./storage");
const fs = require("fs");
const { CATALOG_CACHE, DETECTABLES_URL } = require("./config");

function pickExe(entry) {
  const list = entry.executables || [];
  const win = list.find((e) => e.os === "win32" && e.name);
  return win?.name || "game.exe";
}

function parseCatalog(raw) {
  const payload = JSON.parse(raw);
  const seen = new Set();
  const titles = [];
  for (const item of payload) {
    const id = String(item.id || "");
    if (!/^\d+$/.test(id) || seen.has(id)) continue;
    const hasWin = (item.executables || []).some(
      (e) => e.os === "win32" && e.name,
    );
    if (!hasWin) continue;
    seen.add(id);
    titles.push({
      id,
      name: item.name || "Unknown",
      exe: pickExe(item),
    });
  }
  return titles;
}

async function readCatalog() {
  ensureDataDir();
  if (fs.existsSync(CATALOG_CACHE)) {
    try {
      const cached = parseCatalog(fs.readFileSync(CATALOG_CACHE, "utf8"));
      if (cached.length) return cached;
    } catch {}
  }

  const res = await fetch(DETECTABLES_URL, {
    headers: { "user-agent": "Mozilla/5.0" },
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error(`Catalog HTTP ${res.status}`);
  const text = await res.text();
  const catalog = parseCatalog(text);
  fs.writeFileSync(CATALOG_CACHE, text, "utf8");
  return catalog;
}

let catalogPromise = null;
function loadCatalog() {
  if (!catalogPromise) catalogPromise = readCatalog().catch(err => {
    catalogPromise = null;
    throw err;
  });
  return catalogPromise;
}

function pickTitles(catalog, progress, count) {
  const pool = new Map(catalog.map((t) => [t.id, t]));
  const unused = catalog
    .map((t) => t.id)
    .filter((id) => !progress.usedGameIds.includes(id));
  const used = progress.usedGameIds.filter((id) => pool.has(id));

  let chosen;
  if (unused.length >= count) {
    chosen = unused.slice(0, count);
  } else {
    chosen = [...unused];
    const need = count - chosen.length;
    if (used.length) {
      const rotated = used.slice(need).concat(used.slice(0, need));
      chosen.push(...rotated.slice(0, need));
    }
  }

  progress.usedGameIds = [
    ...progress.usedGameIds.filter((id) => !chosen.includes(id)),
    ...chosen,
  ];

  return chosen.map((id) => pool.get(id)).filter(Boolean);
}

module.exports = { loadCatalog, pickTitles };
