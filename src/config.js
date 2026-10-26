const path = require("path");
const { hostingErrors, isLoopback } = require("./hosting");

const ROOT = path.join(__dirname, "..");
const ENV_PATH = path.join(ROOT, ".env");
const DATA_DIR = path.join(ROOT, "data");
const CATALOG_CACHE = path.join(DATA_DIR, "detectables.json");

require("dotenv").config({ path: ENV_PATH, quiet: true });

const API = "https://discord.com/api/v9";
const SCIENCE_URL = `${API}/science`;
const ME_URL = `${API}/users/@me?with_analytics_token=true`;
const DETECTABLES_URL = "https://cdn.discordapp.com/detectables/games.json";

const CLIENT_VERSION = "1.0.9253";
const CLIENT_BUILD = 594031;
const NATIVE_BUILD = 88414;
const OS_VERSION = "10.0.26200";
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) discord/1.0.9253 Chrome/148.0.7778.280 " +
  "Electron/42.7.1 Safari/537.36";

const BATCH_SIZE = 40;
const BATCH_PAUSE_MS = 350;
const ANALYTICS_TTL_MS = 10 * 60 * 60 * 1000;

const STREAM_TIERS = [
  [1, "Newcomer", 1],
  [2, "Fledgling", 5],
  [3, "Breakout", 20],
  [4, "Standout", 75],
  [5, "Trendsetter", 150],
  [6, "Headliner", 300],
  [7, "Star", 500],
  [8, "Sensation", 1000],
  [9, "Visionary", 2000],
  [10, "Phenomenon", 5000],
];

function normalizeCookie(raw) {
  const v = String(raw || "").trim();
  if (!v) return "";
  if (v.includes("cf_clearance=")) return v;
  if (!v.includes("=")) return `cf_clearance=${v}`;
  return v;
}

function loadConfig(env = process.env) {
  const token = String(env.DISCORD_TOKEN || "").trim();
  const viewerToken = String(
    env.VIEWER_TOKEN || env.DISCORD_TOKEN_VIEWER || "",
  ).trim();
  const cookie = normalizeCookie(
    env.CF_CLEARANCE || env.COOKIE || "",
  );
  const host = String(env.HOST || "127.0.0.1").trim();
  return {
    host,
    openBrowser: isLoopback(host) && env.NODE_ENV !== "production",
    token,
    viewerToken,
    cookie,
    guildId: String(env.GUILD_ID || "").trim(),
    channelId: String(env.VOICE_CHANNEL_ID || "").trim(),
    port: env.PORT ? Number(env.PORT) : 3847,
  };
}

function assertConfig(cfg) {
  const errors = hostingErrors(cfg);
  if (!cfg.token) errors.push("DISCORD_TOKEN is required in the environment or .env");
  if (!Number.isInteger(cfg.port) || cfg.port < 1 || cfg.port > 65535) errors.push("PORT must be an integer from 1 to 65535");
  return errors;
}

module.exports = {
  ROOT,
  CATALOG_CACHE,
  SCIENCE_URL,
  ME_URL,
  DETECTABLES_URL,
  CLIENT_VERSION,
  CLIENT_BUILD,
  NATIVE_BUILD,
  OS_VERSION,
  USER_AGENT,
  BATCH_SIZE,
  BATCH_PAUSE_MS,
  ANALYTICS_TTL_MS,
  STREAM_TIERS,
  loadConfig,
  assertConfig,
};
