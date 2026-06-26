const express = require("express");
const cors = require("cors");
const busboy = require("busboy");
const zlib = require("zlib");

const app = express();
app.use(cors());

app.get("/login", (_, res) => {
  res.type("text/plain").send("409800");
});

app.post("/zipper", (req, res) => {
  const bb = busboy({ headers: req.headers });
  let buffer = Buffer.alloc(0);
  bb.on("file", (_, file) => {
    file.on("data", (chunk) => {
      buffer = Buffer.concat([buffer, chunk]);
    });
  });
  bb.on("field", (_, value) => {
    buffer = Buffer.from(value);
  });
  bb.on("close", () => {
    const result = zlib.gzipSync(buffer);
    res.setHeader("Content-Type", "application/gzip");
    res.end(result);
  });
  req.pipe(bb);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT);
