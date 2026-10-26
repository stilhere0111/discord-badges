const { createClient, loginClient } = require("./client");
const ui = require("./ui");

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function gatewaySend(client, payload) {
  if (typeof client.ws?.broadcast === "function") {
    client.ws.broadcast(payload);
    return;
  }
  if (typeof client.ws?.send === "function") {
    client.ws.send(payload);
    return;
  }
  const conn = client.ws?.connection;
  if (conn && typeof conn.send === "function") {
    conn.send(JSON.stringify(payload));
    return;
  }
  throw new Error("No gateway send method on client");
}

function streamKeyFor(guildId, channelId, userId) {
  return `guild:${guildId}:${channelId}:${userId}`;
}

function voiceStateInChannel(client, userId, channelId) {
  for (const guild of client.guilds.cache.values()) {
    const vs = guild.voiceStates?.cache?.get(userId);
    if (vs?.channelId === channelId) return vs;
  }
  return null;
}

function waitForVoiceJoin(client, userId, channelId, timeoutMs = 25000) {
  return new Promise((resolve, reject) => {
    const existing = voiceStateInChannel(client, userId, channelId);
    if (existing) {
      resolve(existing);
      return;
    }

    const timer = setTimeout(() => {
      client.off("voiceStateUpdate", onUpdate);
      reject(
        new Error(
          `Timed out waiting for voice join (${channelId}). Check GUILD_ID / VOICE_CHANNEL_ID and that the account is in the server with Connect permission.`,
        ),
      );
    }, timeoutMs);

    const onUpdate = (_old, neu) => {
      const id = neu?.id || neu?.member?.id;
      if (id === userId && neu?.channelId === channelId) {
        clearTimeout(timer);
        client.off("voiceStateUpdate", onUpdate);
        resolve(neu);
      }
    };
    client.on("voiceStateUpdate", onUpdate);
  });
}

function waitForStreaming(client, userId, timeoutMs = 25000) {
  return new Promise((resolve, reject) => {
    const find = () => {
      for (const guild of client.guilds.cache.values()) {
        const vs = guild.voiceStates?.cache?.get(userId);
        if (vs?.streaming) return vs;
      }
      return null;
    };
    const existing = find();
    if (existing) {
      resolve(existing);
      return;
    }

    const timer = setTimeout(() => {
      client.off("voiceStateUpdate", onUpdate);
      reject(new Error("Timed out waiting for Go Live (self_stream)"));
    }, timeoutMs);

    const onUpdate = (_old, neu) => {
      const id = neu?.id || neu?.member?.id;
      if (id === userId && neu?.streaming) {
        clearTimeout(timer);
        client.off("voiceStateUpdate", onUpdate);
        resolve(neu);
      }
    };
    client.on("voiceStateUpdate", onUpdate);
  });
}

function waitForStreamCreate(client, userId, timeoutMs = 25000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      client.off("raw", onRaw);
      reject(new Error("Timed out waiting for STREAM_CREATE (opcode 18)"));
    }, timeoutMs);

    const onRaw = (packet) => {
      if (packet?.t !== "STREAM_CREATE" || !packet.d?.stream_key) return;
      const key = String(packet.d.stream_key);
      if (!key.includes(userId)) return;
      clearTimeout(timer);
      client.off("raw", onRaw);
      resolve(packet.d);
    };
    client.on("raw", onRaw);
  });
}

function sendVoiceState(client, { guildId, channelId, mute = false, deaf = false, video = false }) {
  gatewaySend(client, {
    op: 4,
    d: {
      guild_id: guildId,
      channel_id: channelId,
      self_mute: mute,
      self_deaf: deaf,
      self_video: video,
    },
  });
}

function sendStreamCreate(client, guildId, channelId) {
  gatewaySend(client, {
    op: 18,
    d: {
      type: "guild",
      guild_id: guildId,
      channel_id: channelId,
      preferred_region: null,
    },
  });
}

function sendStreamDelete(client, streamKey) {
  if (!streamKey) return;
  gatewaySend(client, {
    op: 19,
    d: { stream_key: streamKey },
  });
}

function sendStreamWatch(client, streamKey) {
  gatewaySend(client, {
    op: 20,
    d: { stream_key: streamKey },
  });
}

function sendStreamPaused(client, streamKey, paused = false) {
  gatewaySend(client, {
    op: 22,
    d: { stream_key: streamKey, paused },
  });
}

async function joinVoiceGateway(client, guildId, channelId, { mute = false, deaf = false } = {}) {
  ui.info(`Gateway voice join · ${channelId} · ${client.user.tag}`);
  sendVoiceState(client, { guildId, channelId: null, mute: false, deaf: false });
  await sleep(400);
  sendVoiceState(client, { guildId, channelId, mute, deaf, video: false });
  await waitForVoiceJoin(client, client.user.id, channelId, 25000);
  ui.ok(`In voice (gateway) · ${client.user.tag}`);
}

async function leaveVoiceGateway(client, guildId) {
  try {
    sendVoiceState(client, { guildId, channelId: null, mute: false, deaf: false });
  } catch {}
}

async function startGoLive(client, guildId, channelId) {
  ui.info("Starting Go Live · STREAM_CREATE (op 18)…");
  const createWait = waitForStreamCreate(client, client.user.id, 25000);
  sendStreamCreate(client, guildId, channelId);
  const created = await createWait;
  const streamKey = created.stream_key || streamKeyFor(guildId, channelId, client.user.id);

  try {
    sendStreamPaused(client, streamKey, false);
  } catch {}

  try {
    await waitForStreaming(client, client.user.id, 15000);
  } catch {
    ui.warn("self_stream flag not seen yet — stream_key received, continuing");
  }

  ui.ok(`Go Live · ${streamKey}`);
  return streamKey;
}

async function startViewerWatch(viewerToken, streamerUserId, guildId, channelId, streamKey) {
  const viewer = createClient();
  await loginClient(viewer, viewerToken, "Viewer");

  try {
    await joinVoiceGateway(viewer, guildId, channelId, { mute: true, deaf: false });
  } catch (err) {
    try {
      viewer.destroy();
    } catch {}
    throw err;
  }

  await sleep(800);
  const key = streamKey || streamKeyFor(guildId, channelId, streamerUserId);
  ui.info(`Viewer STREAM_WATCH · ${key}`);
  try {
    sendStreamWatch(viewer, key);
  } catch (err) {
    await leaveVoiceGateway(viewer, guildId);
    try {
      viewer.destroy();
    } catch {}
    throw new Error(`Viewer STREAM_WATCH failed: ${err.message}`);
  }

  ui.ok(`Viewer in channel watching · ${viewer.user.tag}`);

  return {
    client: viewer,
    async stop() {
      try {
        sendStreamDelete(viewer, key);
      } catch {}
      await leaveVoiceGateway(viewer, guildId);
      try {
        viewer.destroy();
      } catch {}
      ui.ok("Viewer disconnected");
    },
  };
}

async function startLiveStream(client, {
  guildId,
  channelId,
  viewerToken = "",
}) {
  if (!guildId || !channelId) {
    throw new Error("GUILD_ID and VOICE_CHANNEL_ID required for live mode");
  }
  if (!viewerToken || viewerToken === client.token) {
    throw new Error(
      "A separate VIEWER_TOKEN is required (same server + Connect permission)",
    );
  }

  await joinVoiceGateway(client, guildId, channelId, { mute: false, deaf: false });
  await sleep(1200);

  let streamKey;
  try {
    streamKey = await startGoLive(client, guildId, channelId);
  } catch (err) {
    await leaveVoiceGateway(client, guildId);
    throw err;
  }

  let viewerSession;
  try {
    viewerSession = await startViewerWatch(
      viewerToken,
      client.user.id,
      guildId,
      channelId,
      streamKey,
    );
  } catch (err) {
    try {
      sendStreamDelete(client, streamKey);
    } catch {}
    await leaveVoiceGateway(client, guildId);
    throw err;
  }

  ui.live(
    `Live (gateway) · ${client.user.tag} streaming · viewer ${viewerSession.client.user.tag}`,
  );
  ui.info("Keep running — Discord Streaming badge sync can take 24–48h");

  let stopped = false;
  return {
    guildId,
    channelId,
    async stop() {
      if (stopped) return;
      stopped = true;
      try {
        await viewerSession.stop();
      } catch {}
      try {
        sendStreamDelete(client, streamKey);
      } catch {}
      await leaveVoiceGateway(client, guildId);
      ui.ok("Live stream stopped");
    },
  };
}

module.exports = { startLiveStream };
