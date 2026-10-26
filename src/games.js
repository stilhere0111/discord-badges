const { readProgress, saveProgress } = require("./storage");
const { BATCH_SIZE } = require("./config");
const { loadCatalog, pickTitles } = require("./catalog");
const { chunk } = require("./science");
const ui = require("./ui");

async function claimGames(science, { count, hoursPerGame }) {
  ui.info("Loading detectable games catalog…");
  const catalog = await loadCatalog();
  if (!catalog.length) {
    ui.err("Catalog empty — check network");
    return { ok: false, accepted: 0, total: 0 };
  }
  ui.ok(`${catalog.length} detectable titles ready`);

  const progress = readProgress();
  const target = Math.min(count || catalog.length, catalog.length);
  const hours = hoursPerGame > 0 ? hoursPerGame : 1;
  const selected = pickTitles(catalog, progress, target);
  const durationMs = Math.floor(hours * 3600 * 1000);

  ui.rule();
  ui.info(
    `Claiming ${hours}h × ${selected.length} games = ${(hours * selected.length).toLocaleString()}h total`,
  );
  ui.rule();

  const batches = chunk(selected, BATCH_SIZE).map((group) =>
    group.flatMap((title) => science.gameSession(title, durationMs)),
  );

  let acceptedTitles = 0;
  const oldIds = readProgress().usedGameIds;
  progress.usedGameIds = oldIds;
  await science.postBatches(batches, "games-batch", index => {
    const accepted = selected.slice(index * BATCH_SIZE, (index + 1) * BATCH_SIZE);
    acceptedTitles += accepted.length;
    const ids = new Set(accepted.map(title => title.id));
    progress.usedGameIds = [...progress.usedGameIds.filter(id => !ids.has(id)), ...ids];
    progress.gamesClaimed += accepted.length;
    progress.gameHours += accepted.length * hours;
    saveProgress(progress);
  });

  ui.rule();
  ui.ok(
    `Done · ${acceptedTitles}/${selected.length} titles · ${(acceptedTitles * hours).toLocaleString()}h`,
  );
  ui.info("These are accepted HTTP requests, not verified badge awards.");

  return { ok: acceptedTitles === selected.length, accepted: acceptedTitles, total: selected.length };
}

module.exports = { claimGames };
