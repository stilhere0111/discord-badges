const { readProgress } = require("./storage");
const { claimGames } = require("./games");
const { claimStreamHours, claimHistorical } = require("./stream");
const { startLiveStream } = require("./live");
const { loadCatalog } = require("./catalog");
const ui = require("./ui");

function createApp({ client, science, cfg }) {
  let busy = false;
  let busyLabel = "";
  let liveSession = null;

  function status() {
    const progress = readProgress();
    const u = client.user;
    let avatar = "";
    try {
      avatar = u?.displayAvatarURL?.({ dynamic: true, size: 64 }) || "";
    } catch {
      avatar = "";
    }
    return {
      ready: typeof client.isReady === "function" ? client.isReady() : Boolean(client.readyAt),
      busy,
      busyLabel,
      live: Boolean(liveSession),
      user: {
        tag: u?.tag || u?.username || "",
        username: u?.username || "",
        id: u?.id || "",
        avatar,
      },
      hasViewer: Boolean(cfg.viewerToken),
      hasCookie: Boolean(cfg.cookie),
      defaults: {
        guildId: cfg.guildId || "",
        channelId: cfg.channelId || "",
      },
      progress,
    };
  }

  async function withJob(label, fn) {
    if (busy) {
      const err = new Error(`Busy: ${busyLabel}`);
      err.code = "BUSY";
      throw err;
    }
    busy = true;
    busyLabel = label;
    try {
      return await fn();
    } finally {
      busy = false;
      busyLabel = "";
    }
  }

  return {
    status,

    async catalogCount() {
      const catalog = await loadCatalog();
      return catalog.length;
    },

    async games({ count, hours }) {
      return withJob("Claiming games", async () => {
        science.assertScienceReady();
        const catalog = await loadCatalog();
        const n = count > 0 ? count : catalog.length;
        return claimGames(science, {
          count: n,
          hoursPerGame: hours > 0 ? hours : 1,
        });
      });
    },

    async stream({ hours, strategy, guildId, channelId }) {
      return withJob("Claiming stream hours", () => {
        science.assertScienceReady();
        return claimStreamHours(science, {
          hours: hours > 0 ? hours : 5000,
          strategy: strategy === "single" ? "single" : "chunks",
          guildId: guildId || cfg.guildId,
          channelId: channelId || cfg.channelId,
        });
      });
    },

    async history({ hours }) {
      return withJob("Claiming stream history", () => {
        science.assertScienceReady();
        return claimHistorical(science, hours > 0 ? hours : 500);
      });
    },

    async liveStart({ guildId, channelId }) {
      if (liveSession) {
        const err = new Error("Live already running");
        err.code = "LIVE";
        throw err;
      }
      if (!cfg.viewerToken || cfg.viewerToken === cfg.token) {
        const err = new Error(
          "A separate VIEWER_TOKEN is required for the viewer workflow",
        );
        err.code = "VIEWER";
        throw err;
      }
      return withJob("Starting live", async () => {
        liveSession = await startLiveStream(client, {
          guildId: guildId || cfg.guildId,
          channelId: channelId || cfg.channelId,
          viewerToken: cfg.viewerToken,
        });
        return { live: true };
      });
    },

    async liveStop() {
      if (!liveSession) {
        const err = new Error("Live is not running");
        err.code = "LIVE";
        throw err;
      }
      return withJob("Stopping live", async () => {
        await liveSession.stop();
        liveSession = null;
        return { live: false };
      });
    },

    async shutdown() {
      if (liveSession) await liveSession.stop();
      liveSession = null;
    },

    clearLogs() {
      ui.clear();
    },
  };
}

module.exports = { createApp };
