/**
 * PM2 process for NoChakkar.com (aaPanel → PM2 Manager, or `pm2` CLI).
 * Only manages the "nochakkar" app; other PM2 apps on the server are untouched.
 * Listens on 127.0.0.1 so Node is reachable only through Nginx.
 */
const fs = require("node:fs");
const path = require("node:path");

const APP_DIR = "/www/wwwroot/nochakkar.com";

function readPort() {
  try {
    const env = fs.readFileSync(path.join(APP_DIR, ".env"), "utf8");
    const m = env.match(/^\s*PORT\s*=\s*"?(\d{2,5})"?/m);
    if (m) return m[1];
  } catch {
    /* fall through */
  }
  return "3000";
}

const PORT = readPort();

module.exports = {
  apps: [
    {
      name: "nochakkar",
      cwd: APP_DIR,
      script: "node_modules/next/dist/bin/next",
      args: `start -H 127.0.0.1 -p ${PORT}`,
      exec_mode: "fork",
      instances: 1,
      env: { NODE_ENV: "production", PORT },
      max_memory_restart: "700M",
      out_file: path.join(APP_DIR, "logs/out.log"),
      error_file: path.join(APP_DIR, "logs/error.log"),
      merge_logs: true,
      time: true,
    },
  ],
};
