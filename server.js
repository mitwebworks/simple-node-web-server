const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  let filePath;

  if (req.url === "/") {
    filePath = path.join(__dirname, "pages", "home.html");
  } else if (req.url === "/contact") {
    filePath = path.join(__dirname, "pages", "contact.html");
  } else if (req.url === "/about") {
    filePath = path.join(__dirname, "pages", "about.html");
  } else if (req.url === "/output.css") {
    filePath = path.join(__dirname, "pages", "output.css");
  } else {
    filePath = path.join(__dirname, "pages", "404.html");
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end("Server error");
    } else {
      res.writeHead(200);
      res.end(content);
    }
  });
});

const port = 8000;
server.listen(port, () =>
  console.log(`Server is active on http://localhost:${port}`),
);
