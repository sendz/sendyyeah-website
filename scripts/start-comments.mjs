import { copyFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const configPath = path.join(root, "wrangler.toml");
const examplePath = path.join(root, "wrangler.local.example.toml");
const port = process.env.PORT || "8788";
const isWindows = process.platform === "win32";

process.chdir(root);

if (!existsSync(configPath)) {
  copyFileSync(examplePath, configPath);
  console.log(
    "Created local wrangler.toml from wrangler.local.example.toml."
  );
}

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: "inherit",
    env: process.env,
    shell: isWindows,
  });

  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function wranglerBinary() {
  return path.join(
    root,
    "node_modules",
    ".bin",
    isWindows ? "wrangler.cmd" : "wrangler"
  );
}

function runWrangler(args) {
  run(wranglerBinary(), args);
}

function queryWrangler(args) {
  return spawnSync(wranglerBinary(), args, {
    cwd: root,
    encoding: "utf8",
    env: process.env,
  });
}

runWrangler([
  "d1",
  "execute",
  "sendyyeah",
  "--local",
  "--file=functions/schema.sql",
]);

const tableInfo = queryWrangler([
  "d1",
  "execute",
  "sendyyeah",
  "--local",
  "--json",
  "--command",
  "PRAGMA table_info(comments);",
]);

if (
  tableInfo.status === 0 &&
  !`${tableInfo.stdout || ""}${tableInfo.stderr || ""}`.includes("website_url")
) {
  runWrangler([
    "d1",
    "execute",
    "sendyyeah",
    "--local",
    "--file=functions/migrations/001_add_website_url.sql",
  ]);
}

run(isWindows ? "npm.cmd" : "npm", ["run", "build"]);

const wranglerArgs = [
  "pages",
  "dev",
  "build",
  "--binding",
  `IP_HASH_SALT=${process.env.IP_HASH_SALT || "local-test"}`,
];

const turnstileSecret =
  process.env.TURNSTILE_SECRET_KEY || process.env.TURNSTILE_SECRET;

if (turnstileSecret) {
  wranglerArgs.push("--binding", `TURNSTILE_SECRET_KEY=${turnstileSecret}`);
}

wranglerArgs.push("--port", port, ...process.argv.slice(2));

runWrangler(wranglerArgs);
