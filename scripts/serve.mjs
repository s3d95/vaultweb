// Shows the finished site (the out folder) on this PC only.  node scripts/serve.mjs [--open]
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out", import.meta.url));
const port = Number(process.env.PORT ?? 4300);
const address = `http://localhost:${port}/`;
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml" };
const moved = /^\/(tools|about|contact)(\/|$)/;

const server = createServer(async (request, response) => {
  let path = "/";
  try {
    path = decodeURIComponent(new URL(request.url, address).pathname);
  } catch {}
  if (moved.test(path)) return response.writeHead(307, { location: "/" }).end();

  let file = normalize(join(root, path.endsWith("/") ? `${path}index.html` : path));
  let status = 200;
  let body = file.startsWith(root + sep) ? await readFile(file).catch(() => null) : null;
  if (!body) {
    status = 404;
    file = join(root, "404.html");
    body = await readFile(file).catch(() => "Run npm run build first.");
  }
  response.writeHead(status, { "content-type": types[extname(file)] ?? "application/octet-stream", "cache-control": "no-cache" }).end(body);
});

const show = () => process.argv.includes("--open") && spawn("cmd", ["/c", "start", "", address], { stdio: "ignore", detached: true }).unref();

server.on("error", (error) => {
  if (error.code !== "EADDRINUSE") throw error;
  console.log(`The site is already open on ${address}`);
  show();
});
server.listen(port, "localhost", () => {
  console.log(`The site is open on ${address}\nClose this window to stop it.`);
  show();
});
