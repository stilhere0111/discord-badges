const fs = require("fs");
const path = require("path");
const DATA_DIR = path.join(__dirname, "..", "data");
const PROGRESS_FILE = path.join(DATA_DIR, "progress.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readProgress() {
  ensureDataDir();
  const empty = { usedGameIds: [], gamesClaimed: 0, gameHours: 0, streamHours: 0, streamSessions: 0 };
  if (!fs.existsSync(PROGRESS_FILE)) return empty;
  let data;
  try { data = JSON.parse(fs.readFileSync(PROGRESS_FILE, "utf8")); }
  catch { throw new Error("Cannot read data/progress.json; restore or repair this file before continuing."); }
  if (!data || !Array.isArray(data.usedGameIds) || !data.usedGameIds.every(id => typeof id === 'string') || Object.keys(empty).filter(k => k !== 'usedGameIds').some(k => !Number.isFinite(data[k]) || data[k] < 0)) {
    throw new Error("Invalid data/progress.json; restore or repair this file before continuing.");
  }
  return { ...empty, ...data };
}

function saveProgress(progress) {
  ensureDataDir();
  const temp = `${PROGRESS_FILE}.tmp`;
  fs.writeFileSync(temp, JSON.stringify(progress, null, 2), "utf8");
  fs.renameSync(temp, PROGRESS_FILE);
}


module.exports = { ensureDataDir, readProgress, saveProgress };
