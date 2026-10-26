const { randomUUID } = require("crypto");
const {
  SCIENCE_URL,
  ME_URL,
  USER_AGENT,
  CLIENT_VERSION,
  CLIENT_BUILD,
  NATIVE_BUILD,
  OS_VERSION,
  ANALYTICS_TTL_MS,
  BATCH_SIZE,
  BATCH_PAUSE_MS,
} = require("./config");
const ui = require("./ui");

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function userIdFromToken(token) {
  try {
    const part = token.split(".")[0];
    const pad = "=".repeat((4 - (part.length % 4)) % 4);
    return Buffer.from(part + pad, "base64").toString("utf8");
  } catch {
    return "";
  }
}

function fallbackProps() {
  return {
    os: "Windows",
    browser: "Discord Client",
    release_channel: "stable",
    client_version: CLIENT_VERSION,
    os_version: OS_VERSION,
    os_arch: "x64",
    app_arch: "x64",
    system_locale: "en-US",
    has_client_mods: false,
    browser_user_agent: USER_AGENT,
    browser_version: "42.7.1",
    os_sdk_version: "26200",
    client_build_number: CLIENT_BUILD,
    native_build_number: NATIVE_BUILD,
    client_event_source: null,
    client_app_state: "focused",
  };
}

async function fetchSuperProps(launchSignature, heartbeatSession) {
  let props = fallbackProps();
  try {
    const res = await fetch(
      "https://cordapi.dolfi.es/api/v2/properties/windows",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "user-agent": USER_AGENT,
        },
        body: "{}",
        signal: AbortSignal.timeout(10000),
      },
    );
    if (res.ok) {
      const data = await res.json();
      if (data?.properties) props = data.properties;
    }
  } catch {}
  props.client_launch_id = randomUUID();
  props.launch_signature = launchSignature;
  props.client_heartbeat_session_id = heartbeatSession;
  return Buffer.from(JSON.stringify(props), "utf8").toString("base64");
}

class ScienceSession {
  constructor(cfg) {
    this.cfg = cfg;
    this.heartbeatSession = randomUUID();
    this.launchSignature = randomUUID();
    this.superProps = "";
    this.analyticsToken = "";
    this.fetchedAt = 0;
    this.seq = 0;
  }

  nextSeq() {
    this.seq += 1;
    return this.seq;
  }

  async init() {
    this.superProps = await fetchSuperProps(
      this.launchSignature,
      this.heartbeatSession,
    );
    await this.refreshAnalytics(true);
  }

  async refreshAnalytics(force = false) {
    const stale =
      !this.analyticsToken || Date.now() - this.fetchedAt > ANALYTICS_TTL_MS;
    if (!force && !stale) return;

    const res = await fetch(ME_URL, {
      headers: {
        authorization: this.cfg.token,
        "user-agent": USER_AGENT,
        "x-super-properties": this.superProps,
      },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      throw new Error(`Auth rejected (HTTP ${res.status})`);
    }
    const data = await res.json();
    if (!data.analytics_token) {
      throw new Error("Discord response missing analytics_token");
    }
    this.analyticsToken = data.analytics_token;
    this.fetchedAt = Date.now();
  }

  headers() {
    const h = {
      accept: "*/*",
      "accept-language": "en-US",
      authorization: this.cfg.token,
      "content-type": "application/json",
      origin: "https://discord.com",
      referer: "https://discord.com/channels/@me",
      "user-agent": USER_AGENT,
      "x-debug-options": "bugReporterEnabled",
      "x-discord-locale": "en-US",
      "x-discord-timezone": "UTC",
      "x-super-properties": this.superProps,
    };
    if (this.cfg.cookie) h.cookie = this.cfg.cookie;
    return h;
  }

  assertScienceReady() {
    if (!this.cfg.token) {
      throw new Error("DISCORD_TOKEN missing");
    }
    if (!this.cfg.cookie) {
      throw new Error(
        "CF_CLEARANCE missing in .env — telemetry actions are unavailable.",
      );
    }
  }

  async post(events, retries = 3) {
    await this.refreshAnalytics();
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        const res = await fetch(SCIENCE_URL, {
          method: "POST",
          headers: this.headers(),
          body: JSON.stringify({ token: this.analyticsToken, events }),
          signal: AbortSignal.timeout(20000),
        });
        if (res.status === 204 || res.ok) return 204;
        if (res.status === 401 || res.status === 403) {
          if (attempt < retries) {
            await this.refreshAnalytics(true);
            await sleep(500 * attempt);
            continue;
          }
          return res.status;
        }
        if ([429, 500, 502, 503, 504].includes(res.status) && attempt < retries) {
          await sleep(800 * attempt);
          continue;
        }
        return res.status;
      } catch (err) {
        if (attempt >= retries) throw err;
        await sleep(600 * attempt);
      }
    }
    return 0;
  }

  async postBatches(batches, label = "batch", onAccepted = () => {}) {
    this.assertScienceReady();
    let ok = 0;
    for (let i = 0; i < batches.length; i++) {
      let status;
      try { status = await this.post(batches[i]); }
      catch (err) { ui.err(err.message); break; }
      if (status === 204) {
        ok += 1;
        onAccepted(i);
        ui.send(`${label} ${i + 1}/${batches.length} · HTTP 204`);
      } else if (status === 401 || status === 403) {
        ui.err(
          `${label} ${i + 1} · HTTP ${status} — refresh DISCORD_TOKEN / CF_CLEARANCE`,
        );
        break;
      } else {
        ui.warn(`${label} ${i + 1} · HTTP ${status}`);
      }
      await sleep(BATCH_PAUSE_MS);
    }
    return ok;
  }

  gameSession(title, durationMs) {
    const sessionId = randomUUID();
    const now = Date.now();
    const start = Math.max(0, now - durationMs);
    const events = [];

    events.push({
      type: "running_game_heartbeat",
      properties: {
        client_track_timestamp: start,
        client_heartbeat_session_id: this.heartbeatSession,
        event_sequence_number: this.nextSeq(),
        game_id: title.id,
        game_name: title.name,
        game_metadata: null,
        game_executable: title.exe,
        game_detection_enabled: true,
        initial_heartbeat: true,
        final_heartbeat: false,
        game_session_id: sessionId,
        duration_tracked_ms: 0,
        rtc_connection_id: null,
        media_session_id: null,
        launch_signature: this.launchSignature,
        client_app_state: "focused",
        client_send_timestamp: start,
      },
    });

    const launchProps = {
      client_track_timestamp: now,
      client_heartbeat_session_id: this.heartbeatSession,
      event_sequence_number: this.nextSeq(),
      game: title.name,
      game_id: title.id,
      verified: true,
      elevated: false,
      is_launcher: false,
      game_platform: "desktop",
      detection_method: "verified_game",
      is_overlay_enabled: false,
      is_overlay_game_enabled: true,
      is_overlay_game_source: "OOP_DEFAULT_DATABASE",
      fullscreen_type: "UNKNOWN",
      hardware_display_count: 1,
      overlay_method: "Disabled",
      activity_status_enabled: true,
      activity_status_shared_guilds: [],
      current_user_status: "online",
      game_detection_enabled: true,
      executable_path: title.exe,
      voice_channel_id: null,
      voice_channel_type: null,
      voice_channel_bitrate: null,
      voice_channel_guild_id: null,
      hidden_by_distributor: false,
      game_metadata: null,
      client_performance_cpu: null,
      client_performance_memory: null,
      cpu_core_count: null,
      accessibility_features: 0,
      rendered_locale: "en-US",
      launch_signature: this.launchSignature,
      client_rtc_state: null,
      client_app_state: "focused",
      client_send_timestamp: now,
    };
    events.push({ type: "launch_game", properties: launchProps });

    events.push({
      type: "running_game_heartbeat",
      properties: {
        client_track_timestamp: now,
        client_heartbeat_session_id: this.heartbeatSession,
        event_sequence_number: this.nextSeq(),
        game_id: title.id,
        game_name: title.name,
        game_metadata: null,
        game_executable: title.exe,
        game_detection_enabled: true,
        initial_heartbeat: false,
        final_heartbeat: true,
        game_session_id: sessionId,
        duration_tracked_ms: durationMs,
        rtc_connection_id: null,
        media_session_id: null,
        launch_signature: this.launchSignature,
        client_app_state: "focused",
        client_send_timestamp: now,
      },
    });

    return events;
  }

  streamSession({
    durationMs,
    guildId = "",
    channelId = "",
    viewerCount = 2,
    game = null,
    endTs = null,
  }) {
    const now = endTs ?? Date.now();
    const start = Math.max(0, now - durationMs);
    const mediaSid = randomUUID();
    const rtcId = randomUUID();
    const uid = userIdFromToken(this.cfg.token);
    const g = guildId || this.cfg.guildId;
    const ch = channelId || this.cfg.channelId;
    if (![uid, g, ch].every(value => /^\d{17,20}$/.test(value || ''))) {
      throw Object.assign(new Error('Valid user, GUILD_ID and VOICE_CHANNEL_ID are required; generated IDs are not used.'), { statusCode: 400 });
    }
    const streamKey = `guild:${g}:${ch}:${uid}`;
    const durationSec = Math.floor(durationMs / 1000);
    const pick =
      game || {
        id: "438122941374070784",
        name: "Minecraft",
        exe: "javaw.exe",
      };

    return [
      {
        type: "video_stream_started",
        properties: {
          client_track_timestamp: start,
          client_heartbeat_session_id: this.heartbeatSession,
          event_sequence_number: this.nextSeq(),
          channel_id: ch,
          guild_id: g,
          media_session_id: mediaSid,
          rtc_connection_id: rtcId,
          stream_key: streamKey,
          context: "guild",
          stream_type: "screen",
          is_owner: true,
          has_audio: true,
          video_codec: "H264",
          video_resolution: "1080p",
          video_fps: 60,
          audio_codec: "opus",
          rendered_locale: "en-US",
          launch_signature: this.launchSignature,
          client_app_state: "focused",
          client_send_timestamp: start,
        },
      },
      {
        type: "running_game_heartbeat",
        properties: {
          client_track_timestamp: now,
          client_heartbeat_session_id: this.heartbeatSession,
          event_sequence_number: this.nextSeq(),
          game_id: pick.id,
          game_name: pick.name,
          game_metadata: null,
          game_executable: pick.exe,
          game_detection_enabled: true,
          initial_heartbeat: false,
          final_heartbeat: true,
          game_session_id: randomUUID(),
          duration_tracked_ms: durationMs,
          rtc_connection_id: rtcId,
          media_session_id: mediaSid,
          voice_channel_id: ch,
          voice_channel_guild_id: g,
          voice_channel_type: 2,
          voice_channel_bitrate: 64000,
          launch_signature: this.launchSignature,
          client_app_state: "focused",
          client_send_timestamp: now,
        },
      },
      {
        type: "video_stream_heartbeat",
        properties: {
          client_track_timestamp: now,
          client_heartbeat_session_id: this.heartbeatSession,
          event_sequence_number: this.nextSeq(),
          channel_id: ch,
          guild_id: g,
          media_session_id: mediaSid,
          rtc_connection_id: rtcId,
          stream_key: streamKey,
          duration_tracked_ms: durationMs,
          duration: durationSec,
          viewer_count: viewerCount,
          max_viewer_count: viewerCount + 1,
          stream_type: "screen",
          launch_signature: this.launchSignature,
          client_app_state: "focused",
          client_send_timestamp: now,
        },
      },
      {
        type: "video_stream_ended",
        properties: {
          client_track_timestamp: now,
          client_heartbeat_session_id: this.heartbeatSession,
          event_sequence_number: this.nextSeq(),
          channel_id: ch,
          guild_id: g,
          media_session_id: mediaSid,
          rtc_connection_id: rtcId,
          stream_key: streamKey,
          duration: durationSec,
          duration_ms: durationMs,
          duration_tracked_ms: durationMs,
          viewer_count: viewerCount,
          max_viewers: viewerCount + 1,
          average_viewers: viewerCount,
          stream_type: "screen",
          disconnect_reason: "user_ended",
          launch_signature: this.launchSignature,
          client_app_state: "focused",
          client_send_timestamp: now,
        },
      },
      {
        type: "screenshare_finished",
        properties: {
          client_track_timestamp: now,
          client_heartbeat_session_id: this.heartbeatSession,
          event_sequence_number: this.nextSeq(),
          channel_id: ch,
          guild_id: g,
          media_session_id: mediaSid,
          rtc_connection_id: rtcId,
          duration: durationSec,
          duration_ms: durationMs,
          viewer_count: viewerCount,
          launch_signature: this.launchSignature,
          client_app_state: "focused",
          client_send_timestamp: now,
        },
      },
      {
        type: "voice_connection_ended",
        properties: {
          client_track_timestamp: now,
          client_heartbeat_session_id: this.heartbeatSession,
          event_sequence_number: this.nextSeq(),
          channel_id: ch,
          guild_id: g,
          media_session_id: mediaSid,
          rtc_connection_id: rtcId,
          duration: durationSec,
          duration_ms: durationMs,
          disconnect_reason: "user_disconnect",
          launch_signature: this.launchSignature,
          client_app_state: "focused",
          client_send_timestamp: now,
        },
      },
    ];
  }
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

module.exports = {
  ScienceSession,
  userIdFromToken,
  sleep,
  chunk,
  BATCH_SIZE,
};
