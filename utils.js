// Boyut hesaplama, tasarruf oranı ve dosya adı yardımcıları

function calcTargetDimensions(w, h, maxWidth, maxHeight) {
  let nw = w, nh = h;
  const mw = Number(maxWidth) || 0;
  const mh = Number(maxHeight) || 0;
  if (mw > 0 && nw > mw) {
    nh = Math.round((nh * mw) / nw);
    nw = mw;
  }
  if (mh > 0 && nh > mh) {
    nw = Math.round((nw * mh) / nh);
    nh = mh;
  }
  return { width: Math.max(1, nw), height: Math.max(1, nh) };
}

function savingsPercent(before, after) {
  if (!before || before <= 0) return 0;
  return Math.round(((before - after) / before) * 100);
}

function outputFilename(originalName, mime) {
  const ext = mime === "image/webp" ? "webp" : mime === "image/jpeg" ? "jpg" : "png";
  const base = String(originalName || "gorsel").replace(/\.[^.]+$/, "");
  return `${base}.${ext}`;
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** i).toFixed(i ? 1 : 0)} ${units[i]}`;
}

if (typeof module !== "undefined") {
  module.exports = { calcTargetDimensions, savingsPercent, outputFilename, formatBytes };
}
