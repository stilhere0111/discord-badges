const { spawn } = require("child_process");

const {
  loadConfig,
  assertConfig,
} = require("./src/config");
const { createClient, loginClient } = require("./src/client");
const { ScienceSession } = require("./src/science");
const { createApp } = require("./src/app");
const { createServer } = require("./src/server");
const { ensureDataDir } = require("./src/storage");
const ui = require("./src/ui");

function openBrowser(url) {
  const [command, args] = process.platform === "win32"
    ? ["rundll32.exe", ["url.dll,FileProtocolHandler", url]]
    : process.platform === "darwin" ? ["open", [url]] : ["xdg-open", [url]];
  const child = spawn(command, args, { detached: true, stdio: "ignore", windowsHide: true });
  child.on("error", () => ui.warn("Unable to open a browser; open the address printed above"));
  child.unref();
}

async function main() {
  const cfg = loadConfig();
  const errors = assertConfig(cfg);
  if (errors.length) {
    for (const e of errors) console.error(e);
    process.exit(1);
  }

  ensureDataDir();
  const client = createClient();
  await loginClient(client, cfg.token, "Main");

  const science = new ScienceSession(cfg);
  await science.init();

  if (!cfg.cookie) {
    ui.warn("CF_CLEARANCE is empty — telemetry actions are unavailable");
  }

  const app = createApp({ client, science, cfg });
  const { url, close } = await createServer(app, cfg);
  let closing = false;
  const shutdown = async () => {
    if (closing) return;
    closing = true;
    const timer = setTimeout(() => process.exit(1), 5000);
    timer.unref();
    try { await app.shutdown(); await close(); client.destroy(); }
    finally { process.exit(0); }
  };
  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
  console.log(`Mayor Badges → ${url}`);
  if (cfg.openBrowser) openBrowser(url);
}

main().catch((err) => {
  console.error(err.message || String(err));
  process.exit(1);
});
