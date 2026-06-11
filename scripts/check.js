const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
const html = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");
const frames = fs.readdirSync(path.join(publicDir, "frames")).filter((name) => name.endsWith(".jpg"));

const required = [
  "ATLAB",
  "$3.500.000 COP",
  "$500.000 COP",
  "Meta Ads",
  "Google Sheets",
  "WhatsApp",
  "TikTok",
  "data-frame-count=\"80\"",
  "propuesta-atlab-fase-2.pdf"
];

const missing = required.filter((needle) => !html.includes(needle));

if (missing.length) {
  console.error(`Missing required content: ${missing.join(", ")}`);
  process.exit(1);
}

if (frames.length !== 80) {
  console.error(`Expected 80 hero frames, found ${frames.length}`);
  process.exit(1);
}

console.log("check ok");
