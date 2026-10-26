const { Client } = require("discord.js-selfbot-v13");
const ui = require("./ui");

function createClient() {
  const client = new Client({
    checkUpdate: false,
    autoRedeemNitro: false,
    patchVoice: true,
  });
  return client;
}

function loginClient(client, token, label = "Selfbot") {
  return new Promise((resolve, reject) => {
    let settled = false;
    const cleanup = () => {
      clearTimeout(timer);
      client.off("ready", onReady);
      client.off("error", onError);
    };
    const onReady = () => {
      if (settled) return;
      settled = true;
      cleanup();
      client.on("error", err => ui.err(err.message));
      ui.ok(`${label} ready · ${client.user.tag} · ${client.guilds.cache.size} servers`);
      resolve(client);
    };
    const onError = err => {
      if (settled) return;
      settled = true;
      cleanup();
      client.destroy();
      reject(err);
    };
    const timer = setTimeout(() => onError(new Error(`${label} login timeout (45s)`)), 45000);
    client.once("ready", onReady);
    client.once("error", onError);
    Promise.resolve().then(() => client.login(token)).catch(onError);
  });
}

module.exports = { createClient, loginClient };
