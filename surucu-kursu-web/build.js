const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const DIST = path.join(ROOT, "dist");

// İzin verilen alan adları (kendi özel domaininizi buraya ekleyebilirsiniz)
const ALLOWED_HOSTS = ["localhost", "127.0.0.1"];

// İstemci taraflı koruma katmanı (sağ tık, kaynak kısayolları, sürükleme ve domain kilidi)
const PROTECTION_BANNER = `(function(){
  var h=window.location.hostname;
  var ok=!h||${JSON.stringify(ALLOWED_HOSTS)}.indexOf(h)!==-1||/\\.netlify\\.app$/i.test(h);
  if(!ok){
    document.documentElement.innerHTML='<body style="margin:0;display:grid;place-items:center;height:100vh;font-family:sans-serif;background:#111622;color:#fff;text-align:center;padding:24px"><div><h2 style="margin-bottom:8px">Yetkisiz Kullanım</h2><p style="color:#94a3b8">Bu web sitesi lisanslıdır ve yalnızca yetkili alan adında çalışır.</p></div></body>';
    throw new Error("Unauthorized host");
  }
  document.addEventListener("contextmenu",function(e){e.preventDefault();});
  document.addEventListener("dragstart",function(e){e.preventDefault();});
  document.addEventListener("keydown",function(e){
    if(e.key==="F12"||(e.ctrlKey&&e.shiftKey&&(e.key==="I"||e.key==="i"||e.key==="J"||e.key==="j"||e.key==="C"||e.key==="c"))||(e.ctrlKey&&(e.key==="U"||e.key==="u"||e.key==="S"||e.key==="s"))){
      e.preventDefault();
    }
  });
})();`;

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

function minifyHtml(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/>\s+</g, "><")
    .trim();
}

function minifyAndProtectJs(js) {
  // Tek satırlık yorumları (URL hariç) ve çok satırlı yorumları temizle, sıkıştır
  const cleaned = js
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|\s)\/\/.*$/gm, "")
    .replace(/\n\s*\n/g, "\n")
    .trim();
  const payload = `${PROTECTION_BANNER}\n${cleaned}`;
  // Base64 + runtime decode sarmalayıcı (kaynak kodun doğrudan okunmasını zorlaştırır)
  const encoded = Buffer.from(payload, "utf8").toString("base64");
  return `(function(){var _0x=atob("${encoded}");var _s=new TextDecoder().decode(Uint8Array.from(_0x,function(c){return c.charCodeAt(0);}));(0,eval)(_s);})();`;
}

// dist temizle ve yeniden oluştur
if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
ensureDir(DIST);

for (const htmlFile of ["index.html", "iletisim.html"]) {
  const raw = fs.readFileSync(path.join(ROOT, htmlFile), "utf8");
  fs.writeFileSync(path.join(DIST, htmlFile), minifyHtml(raw), "utf8");
}

const rawCss = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
fs.writeFileSync(path.join(DIST, "styles.css"), minifyCss(rawCss), "utf8");

const rawJs = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
fs.writeFileSync(path.join(DIST, "app.js"), minifyAndProtectJs(rawJs), "utf8");

copyDir(path.join(ROOT, "assets"), path.join(DIST, "assets"));

console.log("Build tamamlandi: dist/ klasoru Netlify yayinina hazir.");
