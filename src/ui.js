const { EventEmitter } = require("events");

const bus = new EventEmitter();
const MAX_LOGS = 400;
const history = [];

const LEVEL = {
  ok: { key: "ok", label: "done" },
  info: { key: "info", label: "note" },
  warn: { key: "warn", label: "wait" },
  err: { key: "err", label: "fail" },
  send: { key: "send", label: "push" },
  live: { key: "live", label: "live" },
  rule: { key: "rule", label: "mark" },
};

function stamp() {
  const d = new Date();
  const ms = String(d.getMilliseconds()).padStart(3, "0");
  return `${d.toLocaleTimeString("en-GB", { hour12: false })}.${ms}`;
}

function push(level, msg) {
  const meta = LEVEL[level] || LEVEL.info;
  const entry = {
    t: stamp(),
    level: meta.key,
    label: meta.label,
    msg: String(msg),
    at: Date.now(),
  };
  history.push(entry);
  if (history.length > MAX_LOGS) history.shift();
  bus.emit("log", entry);
}

const ui = {
  bus,
  history: () => history.slice(),
  clear() {
    history.length = 0;
    bus.emit("clear");
  },
  ok(msg) {
    push("ok", msg);
  },
  info(msg) {
    push("info", msg);
  },
  warn(msg) {
    push("warn", msg);
  },
  err(msg) {
    push("err", msg);
  },
  send(msg) {
    push("send", msg);
  },
  live(msg) {
    push("live", msg);
  },
  rule() {
    push("rule", "");
  },
};

module.exports = ui;
