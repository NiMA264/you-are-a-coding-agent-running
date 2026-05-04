import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";

const sourceArg = process.argv[2] ?? "dist";
const root = resolve(import.meta.dirname, "..", sourceArg);
const port = Number(process.env.PORT ?? process.env.WEB_PORT ?? "3000");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

const server = createServer((req, res) => {
  const requestPath = req.url === "/" ? "/index.html" : (req.url ?? "/index.html");
  const filePath = join(root, requestPath);

  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    res.statusCode = 404;
    res.setHeader("content-type", "text/plain; charset=utf-8");
    res.end("Not found");
    return;
  }

  res.statusCode = 200;
  res.setHeader("content-type", mimeTypes[extname(filePath)] ?? "application/octet-stream");
  createReadStream(filePath).pipe(res);
});

server.listen(port, () => {
  console.log(`Serving ${root} at http://localhost:${port}`);
});
