const http = require("node:http");
const port = Number(process.env.PORT) || 3000;
http.createServer((req, res) => {
  console.log(req.method, req.url.split("?")[0]);
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify({ app: "node-api", ok: true, greeting: process.env.GREETING || "GREETING is not set", time: new Date().toISOString() }));
}).listen(port, "0.0.0.0", () => console.log("listening on " + port));
