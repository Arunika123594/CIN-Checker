const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { parseIdentifier } = require("../../frontend/parser.js");

const PORT = Number(process.env.PORT) || 3000;
const FRONTEND_DIR = path.resolve(__dirname, "../../frontend");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(payload));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 200_000) {
        reject(new Error("Request is too large"));
        request.destroy();
      }
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });
}

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);

  if (requestUrl.pathname === "/api/health" && request.method === "GET") {
    return sendJson(response, 200, { status: "ok" });
  }

  if (requestUrl.pathname === "/api/check" && request.method === "POST") {
    try {
      const payload = await readJson(request);
      if (!Array.isArray(payload.identifiers)) {
        return sendJson(response, 400, { error: "identifiers must be an array" });
      }
      if (payload.identifiers.length > 1000) {
        return sendJson(response, 413, { error: "Maximum 1000 identifiers per request" });
      }
      const results = payload.identifiers
        .slice(0, 1000)
        .map((identifier) => parseIdentifier(String(identifier)));
      return sendJson(response, 200, { results });
    } catch (error) {
      return sendJson(response, 400, { error: error.message });
    }
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return sendJson(response, 405, { error: "Method not allowed" });
  }

  const pathname = requestUrl.pathname === "/" ? "/index.html" : requestUrl.pathname;
  const filePath = path.resolve(FRONTEND_DIR, `.${pathname}`);
  if (!filePath.startsWith(FRONTEND_DIR)) {
    response.writeHead(403);
    return response.end("Forbidden");
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": MIME_TYPES[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": "no-cache"
    });
    response.end(request.method === "HEAD" ? undefined : content);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`CIN Checker running at http://localhost:${PORT}`);
});
