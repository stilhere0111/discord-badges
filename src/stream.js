const { readProgress, saveProgress } = require("./storage");
const { STREAM_TIERS } = require("./config");
const ui = require("./ui");

const GAMES = [
  { id: "356828650048323584", name: "VALORANT", exe: "VALORANT-Win64-Shipping.exe" },
  { id: "438122941374070784", name: "Minecraft", exe: "javaw.exe" },
  { id: "731306170669531147", name: "Grand Theft Auto V", exe: "GTA5.exe" },
  { id: "356869127241990144", name: "League of Legends", exe: "LeagueClient.exe" },
  { id: "444089524797898752", name: "Fortnite", exe: "FortniteClient-Win64-Shipping.exe" },
];

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function claimStreamHours(science, opts) {
  const hours = opts.hours > 0 ? opts.hours : 5000;
  const strategy = opts.strategy === "single" ? "single" : "chunks";
  const guildId = opts.guildId || "";
  const channelId = opts.channelId || "";

  ui.rule();
  ui.info(`Stream claim · ${hours.toLocaleString()}h · strategy=${strategy}`);
  for (const [tier, name, need] of STREAM_TIERS) {
    ui.info(`  Tier ${String(tier).padStart(2)} · ${name.padEnd(12)} ${need}h`);
  }
  ui.rule();

  const sessions = [];
  if (strategy === "single") {
    sessions.push(
      science.streamSession({
        durationMs: Math.floor(hours * 3600 * 1000),
        guildId,
        channelId,
        viewerCount: 2,
      }),
    );
  } else {
    const chunkH = 10;
    const n = Math.ceil(hours / chunkH);
    const now = Date.now();
    for (let i = 0; i < n; i++) {
      const h = Math.min(chunkH, hours - i * chunkH);
      sessions.push(
        science.streamSession({
          durationMs: Math.floor(h * 3600 * 1000),
          guildId,
          channelId,
          viewerCount: rand(2, 5),
          endTs: now - i * 12 * 3600 * 1000,
        }),
      );
    }
  }

  const progress = readProgress();
  let submittedHours = 0;
  const ok = await science.postBatches(sessions, "stream", index => {
    const acceptedHours = strategy === "single" ? hours : Math.min(10, hours - index * 10);
    submittedHours += acceptedHours;
    progress.streamHours += acceptedHours;
    progress.streamSessions += 1;
    saveProgress(progress);
  });
  ui.info(`Accepted requests: ${ok}/${sessions.length}; ${submittedHours}h submitted. Badge awards are not verified.`);
  return { ok: ok === sessions.length, accepted: ok, total: sessions.length, hours: submittedHours };

}

async function claimHistorical(science, hours) {
  const target = hours > 0 ? hours : 500;
  let accumulated = 0;
  const sessions = [];
  const durations = [];
  let end = Date.now();

  while (Math.round(accumulated * 100) < Math.round(target * 100)) {
    let dur = Math.round((Math.random() * 3.5 + 2) * 100) / 100;
    if (accumulated + dur > target) {
      dur = Math.round((target - accumulated) * 100) / 100;
    }
    sessions.push(
      science.streamSession({
        durationMs: Math.floor(dur * 3600 * 1000),
        viewerCount: rand(2, 7),
        game: GAMES[rand(0, GAMES.length - 1)],
        endTs: end,
      }),
    );
    durations.push(dur);
    accumulated = Math.round((accumulated + dur) * 100) / 100;
    end -= Math.floor((Math.random() * 16 + 20) * 3600 * 1000);
  }

  ui.info(`Dispatching ${sessions.length} historical sessions (${accumulated.toFixed(1)}h)`);
  const progress = readProgress();
  let submittedHours = 0;
  const ok = await science.postBatches(sessions, "history", index => {
    submittedHours += durations[index];
    progress.streamHours += durations[index];
    progress.streamSessions += 1;
    saveProgress(progress);
  });
  ui.info(`History requests accepted: ${ok}/${sessions.length}; badge awards are not verified.`);
  return { ok: ok === sessions.length, accepted: ok, total: sessions.length, hours: submittedHours };

}

module.exports = {
  claimStreamHours,
  claimHistorical,
};
