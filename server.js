const http = require("http");
const fs = require("fs");
let students = require("./data");

const server = http.createServer((req, res) => {
  // Serve the UI
  if (req.url === "/" && req.method === "GET") {
    const html = fs.readFileSync("./public/index.html", "utf-8");
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(html);
    return;
  }

  // Serve JS for frontend
  if (req.url === "/script.js" && req.method === "GET") {
    const js = fs.readFileSync("./public/script.js", "utf-8");
    res.writeHead(200, { "Content-Type": "application/javascript" });
    res.end(js);
    return;
  }

  // Existing API routes
  res.setHeader("Content-Type", "application/json");

  try {
    if (req.url === "/students" && req.method === "GET") {
      res.write(JSON.stringify(students));
    } else if (req.url === "/add" && req.method === "POST") {
      let body = "";
      req.on("data", chunk => body += chunk);
      req.on("end", () => {
        const newStudent = JSON.parse(body);
        newStudent.id = students.length + 1;
        students.push(newStudent);
        res.write(JSON.stringify({ message: "Student added", students }));
        res.end();
      });
      return;
    } else if (req.url.startsWith("/delete/") && req.method === "DELETE") {
      const id = parseInt(req.url.split("/")[2]);
      const oldLength = students.length;
      students = students.filter(s => s.id !== id);
      if (students.length === oldLength) throw new Error("Student not found");
      res.write(JSON.stringify({ message: "Student deleted", students }));
    } else {
      res.statusCode = 404;
      res.write(JSON.stringify({ error: "Route not found" }));
    }
  } catch (err) {
    res.statusCode = 500;
    res.write(JSON.stringify({ error: err.message }));
  } finally {
    res.end();
  }
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
 