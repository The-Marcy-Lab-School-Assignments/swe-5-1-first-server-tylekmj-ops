// server.js
const http = require("node:http");

const server = http.createServer((req, res) => {
  console.log(req.method, req.url, new Date().toISOString());

  const { pathname, searchParams } = new URL(req.url, "http://localhost:8080");

  if (req.method === "GET" && pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome Message");
    return;
  }

  if (req.method === "GET" && pathname === "/api/joke") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        setup: "Working setup",
        punchline: "Working punchline",
      }),
    );
    return;
  }

  if (req.method === "GET" && pathname === "/api/rollDie") {
    let quantity = parseInt(searchParams.get("quantity"));
    const roll = [];

    if (!Number.isInteger(quantity)) {
      quantity = 1;
    }

    for (let i = 0; i < quantity; i++) {
      roll.push(Math.floor(Math.random() * 6) + 1);
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ rolls: roll }));
    return;
  }

  // Fallback Route — Anything else → 404
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(8080, () => {
  console.log("Server listening on http://localhost:8080");
});
