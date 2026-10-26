const http = require("http");
const fs = require("fs");
const path = require("path");
const { ROOT } = require("./config");
const ui = require("./ui");
const { hostingErrors, localOrigin, createAccessPolicy } = require("./hosting");
const { readBody, sendJson } = require("./http");

const PUBLIC = path.join(ROOT, "public");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function serveStatic(req, res) {
  let urlPath;
  try { urlPath = decodeURIComponent((req.url || "/").split("?")[0]); }
  catch { res.writeHead(400); return res.end("Invalid URL encoding"); }
  if (urlPath.includes("\\") || urlPath.includes("\0")) { res.writeHead(403); return res.end("Forbidden"); }
  if (["/", "/overview", "/games", "/stream", "/history", "/logs"].includes(urlPath.replace(/\/$/, "") || "/")) urlPath = "/index.html";
  const filePath = path.normalize(path.join(PUBLIC, urlPath));
  const relative = path.relative(PUBLIC, filePath);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    return res.end("Not found");
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "content-type": MIME[ext] || "application/octet-stream" });
  if (req.method === "HEAD") return res.end();
  fs.createReadStream(filePath).on("error", () => res.destroy()).pipe(res);
}

function createServer(app, { port = 3847, host = "127.0.0.1" } = {}) {
  const errors = hostingErrors({ host });
  if (errors.length) throw new Error(errors.join("; "));
  let authorize;
  const sseClients = new Set();

  const onLog = (entry) => {
    const payload = `data: ${JSON.stringify(entry)}\n\n`;
    for (const client of sseClients) {
      try {
        client.write(payload);
      } catch {
        sseClients.delete(client);
      }
    }
  };
  ui.bus.on("log", onLog);
  const onClear = () => {
    const payload = `data: ${JSON.stringify({ level: "clear" })}\n\n`;
    for (const client of sseClients) {
      try {
        client.write(payload);
      } catch {
        sseClients.delete(client);
      }
    }
  };
  ui.bus.on("clear", onClear);

  const server = http.createServer(async (req, res) => {
    res.setHeader("x-content-type-options", "nosniff");
    res.setHeader("x-frame-options", "DENY");
    res.setHeader("referrer-policy", "same-origin");
    const access = authorize(req);
    if (access === 401) {
      res.setHeader("www-authenticate", 'Basic realm="Mayor Badges", charset="UTF-8"');
      return sendJson(res, 401, { error: "Panel authentication required" });
    }
    if (access === 403) return sendJson(res, 403, { error: "Cross-origin request denied" });
    let url;
    try { url = new URL(req.url || "/", "http://127.0.0.1"); }
    catch { return sendJson(res, 400, { error: "Invalid URL" }); }
    const { pathname } = url;

    if (pathname === "/api/events" && req.method === "GET") {
      res.writeHead(200, {
        "content-type": "text/event-stream; charset=utf-8",
        "cache-control": "no-cache",
        connection: "keep-alive",
        "x-accel-buffering": "no",
      });
      res.write(`data: ${JSON.stringify({ level: "clear" })}\n\n`);
      for (const entry of ui.history()) {
        res.write(`data: ${JSON.stringify(entry)}\n\n`);
      }
      sseClients.add(res);
      const heartbeat = setInterval(() => res.write(": keep-alive\n\n"), 20000);
      heartbeat.unref();
      res.on("close", () => { clearInterval(heartbeat); sseClients.delete(res); });
      return;
    }

    if (pathname.startsWith("/api/")) {
      try {
        if (req.method === "POST" && !/^application\/json(?:;|$)/i.test(req.headers["content-type"] || "")) return sendJson(res, 415, { error: "Expected application/json" });
        if (pathname === "/api/status" && req.method === "GET") {
          const st = app.status();
          let catalogSize = null;
          try {
            catalogSize = await app.catalogCount();
          } catch {}
          return sendJson(res, 200, { ...st, catalogSize });
        }

        if (pathname === "/api/logs/clear" && req.method === "POST") {
          app.clearLogs();
          return sendJson(res, 200, { ok: true });
        }

        if (pathname === "/api/games" && req.method === "POST") {
          const body = await readBody(req);
          const result = await app.games({
            count: Number(body.count) || 0,
            hours: Number(body.hours) || 1,
          });
          return sendJson(res, 200, { ok: result?.ok !== false, result, status: app.status() });
        }

        if (pathname === "/api/stream" && req.method === "POST") {
          const body = await readBody(req);
          const result = await app.stream({
            hours: Number(body.hours) || 5000,
            strategy: body.strategy || "chunks",
            guildId: body.guildId || "",
            channelId: body.channelId || "",
          });
          return sendJson(res, 200, { ok: result?.ok !== false, result, status: app.status() });
        }

        if (pathname === "/api/history" && req.method === "POST") {
          const body = await readBody(req);
          const result = await app.history({ hours: Number(body.hours) || 500 });
          return sendJson(res, 200, { ok: result?.ok !== false, result, status: app.status() });
        }

        if (pathname === "/api/live/start" && req.method === "POST") {
          const body = await readBody(req);
          const result = await app.liveStart({
            guildId: body.guildId || "",
            channelId: body.channelId || "",
          });
          return sendJson(res, 200, { ok: result?.ok !== false, result, status: app.status() });
        }

        if (pathname === "/api/live/stop" && req.method === "POST") {
          const result = await app.liveStop();
          return sendJson(res, 200, { ok: result?.ok !== false, result, status: app.status() });
        }

        const known = ["/api/status", "/api/games", "/api/stream", "/api/history", "/api/live/start", "/api/live/stop", "/api/logs/clear"];
        return sendJson(res, known.includes(pathname) ? 405 : 404, { error: "Route not available" });
      } catch (err) {
        const status = err.statusCode || (
          err.code === "BUSY" || err.code === "LIVE" || err.code === "VIEWER"
            ? 409
            : 500);
        ui.err(err.message || String(err));
        return sendJson(res, status, {
          error: err.message || String(err),
        });
      }
    }

    if (["GET", "HEAD"].includes(req.method)) {
      try { return serveStatic(req, res); }
      catch {
        if (res.headersSent) return res.destroy();
        return sendJson(res, 500, { error: "Unable to serve file" });
      }
    }
    res.writeHead(405);
    res.end("Method not allowed");
  });

  const cleanup = () => {
    ui.bus.off("log", onLog);
    ui.bus.off("clear", onClear);
    for (const res of sseClients) res.end();
    sseClients.clear();
  };
  server.on("close", cleanup);
  return new Promise((resolve, reject) => {
    server.once("error", err => { cleanup(); reject(err); });
    server.listen(port, host, () => {
      const actualPort = server.address().port;
      authorize = createAccessPolicy({ host, port: actualPort });
      resolve({
        server,
        port: actualPort,
        url: localOrigin(host, actualPort),
        close: () => {
          cleanup();
          return new Promise((done) => server.close(done));
        },
      });
    });
  });
}

module.exports = { createServer };
