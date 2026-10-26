const { isIP } = require("node:net");

function isLoopback(host) {
  return ["localhost", "127.0.0.1", "::1", "[::1]"].includes(host);
}

function hostingErrors({ host = "127.0.0.1" } = {}) {
  const errors = [];
  if (host !== "localhost" && !isIP(host)) errors.push("HOST must be an IP address or localhost");
  return errors;
}

function localOrigin(host, port) {
  const address = ["0.0.0.0", "::"].includes(host) ? "127.0.0.1" : host;
  return new URL(`http://${address.includes(":") ? `[${address}]` : address}:${port}`).origin;
}

function createAccessPolicy({ host, port }) {
  const local = localOrigin(host, port);
  const origins = new Set([local]);
  if (isLoopback(host) || ["0.0.0.0", "::"].includes(host)) {
    origins.add(localOrigin("localhost", port));
    origins.add(localOrigin("127.0.0.1", port));
  }
  const hosts = new Set([...origins].map((origin) => new URL(origin).host));
  return (req) => {
    if (
      !hosts.has(req.headers.host) ||
      (req.headers.origin && !origins.has(req.headers.origin)) ||
      req.headers["sec-fetch-site"] === "cross-site"
    ) {
      return 403;
    }
    return 200;
  };
}

module.exports = { isLoopback, hostingErrors, localOrigin, createAccessPolicy };
