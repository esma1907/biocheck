const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const ROOT_DIR = __dirname;
const RESULTS_FILE = path.join(ROOT_DIR, "sonuclar.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml"
};

const server = http.createServer((req, res) => {
  // Sınav sonucunu kaydetme isteği (POST /api/sonuc)
  if (req.method === "POST" && req.url === "/api/sonuc") {
    let body = "";
    req.on("data", chunk => { body += chunk; });
    req.on("end", () => {
      try {
        const yeniKayit = {
          ...JSON.parse(body),
          tarih: new Date().toLocaleString("tr-TR")
        };

        let mevcutlar = [];
        if (fs.existsSync(RESULTS_FILE)) {
          mevcutlar = JSON.parse(fs.readFileSync(RESULTS_FILE, "utf8"));
        }
        mevcutlar.push(yeniKayit);
        fs.writeFileSync(RESULTS_FILE, JSON.stringify(mevcutlar, null, 2), "utf8");

        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ ok: true, kayit: yeniKayit }));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ ok: false, hata: "Gecersiz veri" }));
      }
    });
    return;
  }

  // Statik dosyaları sunma (index.html, style.css, app.js)
  let reqPath = req.url === "/" ? "/index.html" : req.url.split("?")[0];
  const filePath = path.join(ROOT_DIR, reqPath);
  const ext = path.extname(filePath).toLowerCase();

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Dosya bulunamadi");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`BioCheck sunucusu calisiyor: http://localhost:${PORT}`);
});
