import { createServer, type IncomingMessage, type ServerResponse } from "node:http";

const port = Number(process.env.PORT ?? "3000");

function sendText(res: ServerResponse, statusCode: number, body: string): void {
  res.statusCode = statusCode;
  res.setHeader("content-type", "text/plain; charset=utf-8");
  res.end(body);
}

const server = createServer((req: IncomingMessage, res: ServerResponse) => {
  if (req.method === "GET" && req.url === "/") {
    sendText(res, 200, "API running");
    return;
  }

  if (req.method === "GET" && req.url === "/health") {
    sendText(res, 200, "ok");
    return;
  }

  sendText(res, 404, "Not found");
});

server.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
