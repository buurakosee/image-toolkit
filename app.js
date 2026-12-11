(() => {
  const $ = (id) => document.getElementById(id);
  let items = []; // { file, blob, name, dims, url }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function clearAll() {
    items.forEach((it) => URL.revokeObjectURL(it.url));
    items = [];
    render();
  }

  async function processFile(file) {
    const mime = $("format").value;
    const quality = (parseInt($("quality").value, 10) || 82) / 100;
    const maxW = $("max-w").value;
    const maxH = $("max-h").value;

    const bmp = await createImageBitmap(file);
    const { width, height } = calcTargetDimensions(bmp.width, bmp.height, maxW, maxH);
    const cv = Object.assign(document.createElement("canvas"), { width, height });
    const ctx = cv.getContext("2d");
    if (mime === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(bmp, 0, 0, width, height);
    bmp.close?.();

    // Canvas üzerinden yeniden kodlama tüm EXIF/GPS verilerini otomatik temizler
    const blob = await new Promise((res) => cv.toBlob(res, mime, quality));
    return {
      file,
      blob,
      name: outputFilename(file.name, mime),
      dims: `${width}×${height}`,
      url: URL.createObjectURL(blob),
    };
  }

  async function addFiles(files) {
    for (const f of files) {
      if (!f.type.startsWith("image/")) continue;
      try { items.push(await processFile(f)); } catch { /* bozuk dosya atlanır */ }
    }
    render();
  }

  function render() {
    $("summary").hidden = !items.length;
    if (items.length) {
      const before = items.reduce((s, i) => s + i.file.size, 0);
      const after = items.reduce((s, i) => s + i.blob.size, 0);
      const pct = savingsPercent(before, after);
      $("sum-text").innerHTML = `${items.length} görsel · ${formatBytes(before)} → <b>${formatBytes(after)}</b> ` +
        `<span class="${pct >= 0 ? "pos" : "neg"}">(${pct >= 0 ? `-%${pct}` : `+%${-pct}`})</span>`;
    }
    $("list").innerHTML = items.map((it, i) => {
      const pct = savingsPercent(it.file.size, it.blob.size);
      return `<li>
        <img src="${it.url}" alt="">
        <div class="info">
          <div class="name">${esc(it.name)}</div>
          <div class="meta">${it.dims} · ${formatBytes(it.file.size)} → <b>${formatBytes(it.blob.size)}</b>
            <span class="${pct >= 0 ? "pos" : "neg"}">(${pct >= 0 ? `-%${pct}` : `+%${-pct}`})</span></div>
        </div>
        <button class="btn" data-dl="${i}">İndir</button>
      </li>`;
    }).join("");
  }

  $("quality").addEventListener("input", () => ($("q-val").textContent = $("quality").value + "%"));
  $("format").addEventListener("change", () => {
    $("quality").disabled = $("format").value === "image/png";
  });

  $("list").addEventListener("click", (e) => {
    const i = e.target.dataset.dl;
    if (i === undefined) return;
    const it = items[+i];
    const a = Object.assign(document.createElement("a"), { href: it.url, download: it.name });
    a.click();
  });

  $("btn-zip").addEventListener("click", async () => {
    const zip = new JSZip();
    const used = new Set();
    for (const it of items) {
      let name = it.name;
      let k = 2;
      while (used.has(name)) name = it.name.replace(/(\.[^.]+)$/, `-${k++}$1`);
      used.add(name);
      zip.file(name, it.blob);
    }
    const blob = await zip.generateAsync({ type: "blob" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "gorseller.zip" });
    a.click();
    URL.revokeObjectURL(a.href);
  });

  $("btn-reprocess").addEventListener("click", async () => {
    const raw = items.map((i) => i.file);
    clearAll();
    await addFiles(raw);
  });
  $("btn-clear").addEventListener("click", clearAll);

  const drop = $("drop");
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("over"));
  drop.addEventListener("drop", (e) => {
    e.preventDefault(); drop.classList.remove("over");
    if (e.dataTransfer.files.length) addFiles([...e.dataTransfer.files]);
  });
  $("file-in").addEventListener("change", (e) => {
    if (e.target.files.length) addFiles([...e.target.files]);
    e.target.value = "";
  });
})();
