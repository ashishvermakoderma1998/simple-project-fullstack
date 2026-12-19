const http = require("http");
const fs = require("fs");

http
  .createServer((req, resp) => {
    if (req.url === "/" || req.url === "/home.html") {
      fs.readFile("html/home.html", "utf-8", (error, data) => {
        if (error) {
          resp.writeHead(500, { "Content-Type": "text/plain" });
          resp.end("Internal Server Error");
          return;
        }
        resp.writeHead(200, { "Content-Type": "text/html" });
        resp.end(data);
      });
    } else if (req.url === "/style.css") {
      fs.readFile("html/style.css", "utf-8", (error, data) => {
        if (error) {
          resp.writeHead(500, { "Content-Type": "text/plain" });
          resp.end("CSS not found");
          return;
        }
        resp.writeHead(200, { "Content-Type": "text/css" });
        resp.end(data);
      });
    } else {
      // Prevents the browser from hanging on unknown routes
      resp.writeHead(404, { "Content-Type": "text/plain" });
      resp.end("404 Page Not Found");
    }
  })
  .listen(3200, () => {
    console.log("Server running at http://localhost:3200");
  });