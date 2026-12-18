// レポート自動作成: 全国／各エリアのEPRX・JEPXレポート（横3:縦2）をSVGで組み立て、PNG保存・ZIP一括保存する。
var RP_W = 1800, RP_H = 1200, RP_SCALE = 4 / 3;
var RP_FONT = '"Yu Gothic UI","Meiryo","Hiragino Sans","Noto Sans CJK JP",sans-serif';
var RP_AREAS = ["全国", "北海道", "東北", "東京", "中部", "北陸", "関西", "中国", "四国", "九州"];
var RP_PERIODS = [
  { key: "long", label: "長期", months: null },
  { key: "mid", label: "中期", months: 12 },
  { key: "short", label: "短期", months: 3 }
];
var RP_NAVY = "#142a4d";

var rpType = "eprx";
var rpArea = "全国";

/* ---------- helpers ---------- */
function rpEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function rpFmt(n, d) {
  if (n == null || isNaN(n)) return "-";
  return Number(n).toLocaleString("ja-JP", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
}
function rpMean(arr) {
  var s = 0, n = 0;
  for (var i = 0; i < arr.length; i++) { if (arr[i] != null) { s += arr[i]; n++; } }
  return n ? s / n : null;
}
function rpPct(a, b) {
  if (a == null || b == null || !b) return null;
  return (a - b) / Math.abs(b) * 100;
}
function rpPctTxt(v) {
  return v == null ? "-" : (v >= 0 ? "+" : "") + rpFmt(v, 1) + "%";
}
function rpSlashDate(iso) { return iso ? iso.replace(/-/g, "/") : ""; }

function rpStartIndex(dates, months) {
  if (!months || !dates.length) return 0;
  var last = new Date(dates[dates.length - 1] + "T00:00:00");
  var c = new Date(last);
  c.setMonth(c.getMonth() - months);
  var cs = c.getFullYear() + "-" + ("0" + (c.getMonth() + 1)).slice(-2) + "-" + ("0" + c.getDate()).slice(-2);
  for (var i = 0; i < dates.length; i++) { if (dates[i] >= cs) return i; }
  return 0;
}
function rpSliceObj(obj, s) {
  var o = {};
  Object.keys(obj).forEach(function (k) { o[k] = obj[k].slice(s); });
  return o;
}

var rpMeasureCtx = null;
function rpTextWidth(text, size, bold) {
  if (!rpMeasureCtx) rpMeasureCtx = document.createElement("canvas").getContext("2d");
  rpMeasureCtx.font = (bold ? "bold " : "") + size + "px " + RP_FONT;
  return rpMeasureCtx.measureText(text).width;
}
function rpWrap(text, maxW, size) {
  var toks = text.match(/[0-9][0-9.,]*%?|[A-Za-z\/]+|[\s\S]/g) || [];
  var lines = [], cur = "";
  toks.forEach(function (tk) {
    var t = cur + tk;
    if (rpTextWidth(t, size) > maxW && cur) { lines.push(cur); cur = tk; } else { cur = t; }
  });
  if (cur) lines.push(cur);
  return lines;
}

// y range with round tick steps (same idea as the trend pages)
function rpRange(arrays, minT, maxT) {
  var mx = 0, mn = 0;
  arrays.forEach(function (a) {
    a.forEach(function (v) { if (v == null) return; if (v > mx) mx = v; if (v < mn) mn = v; });
  });
  if (-mn < mx * 0.1) mn = 0;
  var span = (mx - mn) * 1.03 || 1;
  var p = Math.pow(10, Math.floor(Math.log(span) / Math.LN10) - 1);
  var steps = [1, 2, 2.5, 5, 10, 20, 25, 50, 100];
  var step = steps[steps.length - 1] * p;
  for (var i = 0; i < steps.length; i++) {
    var st = steps[i] * p;
    var cnt = Math.ceil(mx * 1.03 / st) + Math.ceil(-mn * 1.03 / st);
    if (cnt <= maxT) { step = st; break; }
  }
  var up = Math.max(1, Math.ceil(mx * 1.03 / step));
  var down = Math.ceil(-mn * 1.03 / step);
  while (up + down < minT) up++;
  return { min: -down * step, max: up * step, ticks: up + down };
}

/* ---------- SVG parts ---------- */
function rpText(x, y, size, text, opts) {
  opts = opts || {};
  return '<text x="' + x + '" y="' + y + '" font-size="' + size + '"' +
    (opts.bold ? ' font-weight="bold"' : '') +
    (opts.anchor ? ' text-anchor="' + opts.anchor + '"' : '') +
    ' fill="' + (opts.fill || "#1a1a1a") + '">' + rpEsc(text) + '</text>';
}

function rpLegend(x, y, items) {
  var out = "", cx = x;
  items.forEach(function (it) {
    if (it.bar) out += '<rect x="' + cx + '" y="' + (y - 11) + '" width="16" height="12" fill="' + it.color + '" />';
    else out += '<line x1="' + cx + '" x2="' + (cx + 18) + '" y1="' + (y - 5) + '" y2="' + (y - 5) + '" stroke="' + it.color + '" stroke-width="3.5" />';
    out += rpText(cx + 24, y, 16, it.label, { fill: "#444" });
    cx += 24 + rpTextWidth(it.label, 16) + 16;
  });
  return out;
}

// layers: [{type:"bar"|"line", vals, color, width}]
function rpChart(box, dates, layers, monthStep, minT, maxT, fixedRange) {
  var mL = 54, mR = 8, mT = 8, mB = 26;
  var pw = box.w - mL - mR, ph = box.h - mT - mB;
  var r = fixedRange || rpRange(layers.map(function (l) { return l.vals; }), minT || 4, maxT || 6);
  var n = dates.length, slot = pw / Math.max(1, n - 1);
  function xAt(i) { return box.x + mL + i * slot; }
  function yAt(v) { return box.y + mT + ph - ((v - r.min) / ((r.max - r.min) || 1)) * ph; }
  var stepV = (r.max - r.min) / r.ticks;
  var dg = Math.abs(stepV - Math.round(stepV)) > 1e-9 ? 1 : 0;
  var out = '<rect x="' + box.x + '" y="' + box.y + '" width="' + box.w + '" height="' + box.h + '" fill="#fff" stroke="#d5d9df" />';
  for (var t = 0; t <= r.ticks; t++) {
    var v = r.min + (r.max - r.min) * t / r.ticks, y = yAt(v);
    out += '<line x1="' + (box.x + mL) + '" x2="' + (box.x + box.w - mR) + '" y1="' + y + '" y2="' + y + '" stroke="#e6e8ec" />';
    out += rpText(box.x + mL - 6, y + 5, 15, rpFmt(v, dg), { anchor: "end", fill: "#666" });
  }
  var y0 = yAt(0);
  layers.forEach(function (l) {
    if (l.type === "bar") {
      var bw = Math.max(0.7, slot * 0.85);
      for (var i = 0; i < n; i++) {
        var bv = l.vals[i];
        if (bv == null) continue;
        var yv = yAt(Math.max(bv, r.min));
        out += '<rect x="' + (xAt(i) - bw / 2).toFixed(1) + '" y="' + Math.min(y0, yv).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.abs(y0 - yv).toFixed(1) + '" fill="' + l.color + '" />';
      }
    }
  });
  layers.forEach(function (l) {
    if (l.type !== "line") return;
    var pts = [];
    for (var i = 0; i < n; i++) { if (l.vals[i] != null) pts.push(xAt(i).toFixed(1) + "," + yAt(l.vals[i]).toFixed(1)); }
    out += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + l.color + '" stroke-width="' + (l.width || 2) + '" stroke-linejoin="round" />';
  });
  for (var k = 0; k < n; k++) {
    if (dates[k].slice(8, 10) !== "01") continue;
    var m = +dates[k].slice(5, 7);
    if ((m - 1) % monthStep !== 0) continue;
    var xx = xAt(k);
    out += '<line x1="' + xx + '" x2="' + xx + '" y1="' + (box.y + mT + ph) + '" y2="' + (box.y + mT + ph + 4) + '" stroke="#999" />';
    out += rpText(xx, box.y + box.h - 7, 15, dates[k].slice(0, 7), { anchor: "middle", fill: "#666" });
  }
  if (r.own) out += rpText(box.x + box.w - 10, box.y + mT + 22, 17, "※このエリアのみ個別軸", { anchor: "end", bold: true, fill: "#d9433c" });
  return out;
}

function rpBullets(x, y, w, items, size) {
  var out = "", lh = size + 12;
  items.forEach(function (it, i) {
    var yy = y + i * lh;
    out += rpText(x + 6, yy, size, "・" + it[0], { fill: "#222" });
    out += rpText(x + w - 6, yy, size, it[1], { anchor: "end", bold: true });
  });
  return out;
}

function rpBox(x, y, w, h, title, lines, size) {
  var out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="' + RP_NAVY + '" stroke-width="2.5" />';
  var tw = Math.round(rpTextWidth(title, 22, true)) + 40;
  out += '<rect x="' + x + '" y="' + y + '" width="' + tw + '" height="38" rx="8" fill="' + RP_NAVY + '" />';
  out += '<rect x="' + (x + tw - 18) + '" y="' + y + '" width="18" height="38" fill="' + RP_NAVY + '" />';
  out += rpText(x + tw / 2, y + 27, 22, title, { anchor: "middle", bold: true, fill: "#fff" });
  var ty = y + 38 + size + 14, lh = size + 11, maxW = w - 36;
  lines.forEach(function (ln) {
    var lab = ln.match(/^【[^】]*】/);
    var indent = lab ? rpTextWidth(lab[0], size, true) : 0;
    if (lab) out += rpText(x + 18, ty, size, lab[0], { bold: true, fill: RP_NAVY });
    var body = lab ? ln.slice(lab[0].length) : ln;
    rpWrap(body, maxW - indent, size).forEach(function (seg, i) {
      out += rpText(x + 18 + indent, ty, size, seg);
      ty += lh;
    });
    ty += 6;
  });
  return out;
}

function rpFrame(title, rightText, body) {
  var out = '<svg xmlns="http://www.w3.org/2000/svg" width="' + RP_W + '" height="' + RP_H + '" viewBox="0 0 ' + RP_W + ' ' + RP_H + '" font-family=\'' + RP_FONT.replace(/"/g, "&quot;") + '\'>';
  out += '<rect width="' + RP_W + '" height="' + RP_H + '" fill="#ffffff" />';
  out += '<rect width="' + RP_W + '" height="84" fill="' + RP_NAVY + '" />';
  out += rpText(40, 54, 32, title, { bold: true, fill: "#fff" });
  out += rpText(RP_W - 40, 52, 20, rightText, { anchor: "end", fill: "#cfd8ea" });
  out += body;
  return out + '</svg>';
}

/* ---------- data access ---------- */
function rpSeries(type, area) {
  var raw = type === "eprx" ? window.EPRX_TREND_DATA : window.SPOT_TREND_DATA;
  if (!raw || !raw.dates) return null;
  var s = area === "全国" ? raw.national : (raw.areas && raw.areas[area]);
  if (!s) return null;
  return { raw: raw, s: s };
}
function rpPeriodData(raw, s, p) {
  var st = rpStartIndex(raw.dates, p.months);
  return { dates: raw.dates.slice(st), s: rpSliceObj(s, st), p: p };
}

/* ---------- EPRX report ---------- */
function rpEprxStats(d) {
  var boshu = rpMean(d.s.avgBoshu), ouatsu = rpMean(d.s.avgOuatsu);
  return {
    boshu: boshu, ouatsu: ouatsu, fill: boshu ? ouatsu / boshu * 100 : null,
    avg: rpMean(d.s.avgHeikin), max: rpMean(d.s.maxSaikou)
  };
}

function rpBuildEprx(area) {
  var ser = rpSeries("eprx", area);
  if (!ser) return null;
  var colW = 555, gap = 30, x0 = 40, body = "";
  var stats = [];
  RP_PERIODS.forEach(function (p, i) {
    var d = rpPeriodData(ser.raw, ser.s, p);
    var st = rpEprxStats(d);
    stats.push(st);
    var x = x0 + i * (colW + gap);
    var step = p.key === "long" ? 6 : p.key === "mid" ? 3 : 1;
    body += '<rect x="' + x + '" y="100" width="' + colW + '" height="46" rx="6" fill="#eef3fb" />';
    body += rpText(x + 14, 132, 26, p.label, { bold: true, fill: RP_NAVY });
    body += rpText(x + colW - 14, 131, 17, rpSlashDate(d.dates[0]) + "〜" + rpSlashDate(d.dates[d.dates.length - 1]) + "（" + d.dates.length + "日）", { anchor: "end", fill: "#444" });
    body += rpLegend(x + 4, 172, [{ color: "#5aa9e6", label: "平均落札価格" }, { color: "#d9433c", label: "最高落札価格" }]);
    body += rpText(x + colW - 4, 172, 15, "円/kW・30分", { anchor: "end", fill: "#666" });
    body += rpChart({ x: x, y: 182, w: colW, h: 215 }, d.dates, [
      { type: "line", vals: d.s.avgHeikin, color: "#5aa9e6", width: 2.2 },
      { type: "line", vals: d.s.maxSaikou, color: "#d9433c", width: 2.2 }
    ], step, 3, 5, rpEprxRange("price", area));
    body += rpLegend(x + 4, 424, [{ color: "#8b93a1", label: "平均募集量" }, { color: "#5aa9e6", label: "平均応札量" }]);
    body += rpText(x + colW - 4, 424, 15, "MW", { anchor: "end", fill: "#666" });
    body += rpChart({ x: x, y: 434, w: colW, h: 215 }, d.dates, [
      { type: "line", vals: d.s.avgBoshu, color: "#8b93a1", width: 2.2 },
      { type: "line", vals: d.s.avgOuatsu, color: "#5aa9e6", width: 2.2 }
    ], step, 3, 5, rpEprxRange("vol", area));
    body += rpBullets(x, 690, colW, [
      ["平均募集量", rpFmt(st.boshu) + " MW"],
      ["平均応札量", rpFmt(st.ouatsu) + " MW"],
      ["平均充足率", rpFmt(st.fill, 1) + " %"],
      ["平均最高価格", rpFmt(st.max, 2) + " 円/kW・30分"],
      ["平均価格", rpFmt(st.avg, 2) + " 円/kW・30分"]
    ], 23);
  });
  body += rpBox(40, 868, 1720, 290, "分析・結論", rpEprxText(stats, { dates: ser.raw.dates, s: ser.s }), 23);
  body += rpText(40, 1186, 15, "出典: 電力需給調整力取引所（EPRX）取引結果（速報値）／一次調整力（複合市場）。価格は1日48コマの平均・最高を期間平均した値。充足率=平均応札量÷平均募集量。縦軸は全レポート共通（異常値のあるエリアのみ個別軸）。", { fill: "#777" });
  var last = ser.raw.dates[ser.raw.dates.length - 1];
  return {
    svg: rpFrame("需給調整市場（一次）約定結果レポート｜" + (area === "全国" ? "全国" : area), "対象日 " + rpSlashDate(last) + "　系統用蓄電池情報ターミナル", body),
    name: "EPRX_" + area + "_" + last.replace(/-/g, "")
  };
}

/* ---------- JEPX report ---------- */
function rpJepxStats(d) {
  var hi = rpMean(d.s.max), lo = rpMean(d.s.min);
  return { avg: rpMean(d.s.avg), hi: hi, lo: lo, spread: rpMean(d.s.spread3h), range: hi != null && lo != null ? hi - lo : null };
}

function rpBuildJepx(area) {
  var ser = rpSeries("jepx", area);
  if (!ser) return null;
  var colW = 555, gap = 30, x0 = 40, body = "";
  var stats = [];
  RP_PERIODS.forEach(function (p, i) {
    var d = rpPeriodData(ser.raw, ser.s, p);
    var st = rpJepxStats(d);
    stats.push(st);
    var x = x0 + i * (colW + gap);
    var step = p.key === "long" ? 6 : p.key === "mid" ? 3 : 1;
    body += '<rect x="' + x + '" y="100" width="' + colW + '" height="46" rx="6" fill="#eef3fb" />';
    body += rpText(x + 14, 132, 26, p.label, { bold: true, fill: RP_NAVY });
    body += rpText(x + colW - 14, 131, 17, rpSlashDate(d.dates[0]) + "〜" + rpSlashDate(d.dates[d.dates.length - 1]) + "（" + d.dates.length + "日）", { anchor: "end", fill: "#444" });
    body += rpLegend(x + 4, 172, [{ color: "#d9433c", label: "最高" }, { color: "#2563c9", label: "最低" }, { color: "#111", label: "平均" }, { color: "#a9cdee", label: "3時間値差", bar: true }]);
    body += rpText(x + colW - 4, 172, 15, "円/kWh", { anchor: "end", fill: "#666" });
    body += rpChart({ x: x, y: 182, w: colW, h: 450 }, d.dates, [
      { type: "bar", vals: d.s.spread3h, color: "#a9cdee" },
      { type: "line", vals: d.s.min, color: "#2563c9", width: 1.8 },
      { type: "line", vals: d.s.avg, color: "#111", width: 1.8 },
      { type: "line", vals: d.s.max, color: "#d9433c", width: 1.8 }
    ], step, 4, 7, rpJepxRange(area));
    body += rpBullets(x, 685, colW, [
      ["平均価格", rpFmt(st.avg, 2) + " 円/kWh"],
      ["平均最高価格", rpFmt(st.hi, 2) + " 円/kWh"],
      ["平均最低価格", rpFmt(st.lo, 2) + " 円/kWh"],
      ["3時間値差（平均）", rpFmt(st.spread, 2) + " 円/kWh"]
    ], 23);
  });
  body += rpBox(40, 868, 1720, 290, "分析・結論", rpJepxText(stats, { dates: ser.raw.dates, s: ser.s }), 23);
  body += rpText(40, 1186, 15, "出典: 日本卸電力取引所（JEPX）スポット市場 約定価格。全国=システムプライス。各日48コマから最高・最低・平均を算出し期間平均。3時間値差=最高値・最低値コマ前後3コマ平均の差。縦軸は全レポート共通（異常値のあるエリアのみ個別軸）。", { fill: "#777" });
  var last = ser.raw.dates[ser.raw.dates.length - 1];
  return {
    svg: rpFrame("電力卸売市場（スポット）価格レポート｜" + (area === "全国" ? "全国（システムプライス）" : area), "対象日 " + rpSlashDate(last) + "　系統用蓄電池情報ターミナル", body),
    name: "JEPX_" + area + "_" + last.replace(/-/g, "")
  };
}

function rpBuild(type, area) {
  return type === "eprx" ? rpBuildEprx(area) : rpBuildJepx(area);
}

/* ---------- PNG / ZIP ---------- */
function rpSvgToPng(svg) {
  return new Promise(function (resolve, reject) {
    var img = new Image();
    img.onload = function () {
      var c = document.createElement("canvas");
      c.width = Math.round(RP_W * RP_SCALE);
      c.height = Math.round(RP_H * RP_SCALE);
      var ctx = c.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function (b) {
        if (!b) { reject(new Error("PNG変換に失敗しました")); return; }
        b.arrayBuffer().then(function (ab) { resolve(new Uint8Array(ab)); });
      }, "image/png");
    };
    img.onerror = function () { reject(new Error("SVGの描画に失敗しました")); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });
}

var rpCrcTable = null;
function rpCrc32(bytes) {
  if (!rpCrcTable) {
    rpCrcTable = [];
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      rpCrcTable[n] = c >>> 0;
    }
  }
  var crc = 0xFFFFFFFF;
  for (var i = 0; i < bytes.length; i++) crc = rpCrcTable[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

// minimal ZIP writer (no compression; PNGs are already compressed)
function rpMakeZip(files) {
  var enc = new TextEncoder(), parts = [], central = [], offset = 0;
  function u16(v) { return [v & 255, (v >>> 8) & 255]; }
  function u32(v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; }
  files.forEach(function (f) {
    var name = enc.encode(f.name), crc = rpCrc32(f.bytes), size = f.bytes.length;
    var local = [].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(size), u32(size), u16(name.length), u16(0));
    parts.push(new Uint8Array(local), name, f.bytes);
    central.push({ name: name, crc: crc, size: size, offset: offset });
    offset += local.length + name.length + size;
  });
  var cdStart = offset, cdSize = 0;
  central.forEach(function (c) {
    var h = [].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(c.crc), u32(c.size), u32(c.size), u16(c.name.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(c.offset));
    parts.push(new Uint8Array(h), c.name);
    cdSize += h.length + c.name.length;
  });
  parts.push(new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(central.length), u16(central.length), u32(cdSize), u32(cdStart), u16(0))));
  return new Blob(parts, { type: "application/zip" });
}

function rpDownload(blob, filename) {
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
}

function rpStatus(msg) {
  var el = document.getElementById("rp-status");
  if (el) el.textContent = msg;
}

function rpSaveCurrent() {
  var r = rpBuild(rpType, rpArea);
  if (!r) { rpStatus("データがありません"); return; }
  rpStatus("画像を作成中…");
  rpSvgToPng(r.svg).then(function (bytes) {
    rpDownload(new Blob([bytes], { type: "image/png" }), r.name + ".png");
    rpStatus("保存しました: " + r.name + ".png");
  }).catch(function (e) { rpStatus("エラー: " + e.message); });
}

// types: ["eprx"] / ["jepx"] / ["eprx","jepx"] -> all areas, one ZIP
function rpSaveAll(types) {
  var jobs = [];
  types.forEach(function (t) { RP_AREAS.forEach(function (a) { jobs.push([t, a]); }); });
  var files = [], i = 0;
  function next() {
    if (i >= jobs.length) {
      var last = (window.EPRX_TREND_DATA || window.SPOT_TREND_DATA).dates;
      var tag = types.length > 1 ? "EPRX_JEPX" : types[0].toUpperCase();
      rpDownload(rpMakeZip(files), "レポート_" + tag + "_" + last[last.length - 1].replace(/-/g, "") + ".zip");
      rpStatus("ZIPを保存しました（" + files.length + "枚）");
      return Promise.resolve();
    }
    var j = jobs[i++];
    rpStatus("作成中… " + i + " / " + jobs.length + "（" + j[0].toUpperCase() + " " + j[1] + "）");
    var r = rpBuild(j[0], j[1]);
    if (!r) return next();
    return rpSvgToPng(r.svg).then(function (bytes) {
      files.push({ name: r.name + ".png", bytes: bytes });
      return next();
    });
  }
  next().catch(function (e) { rpStatus("エラー: " + e.message); });
}

/* ---------- preview ---------- */
function rpRender() {
  var r = rpBuild(rpType, rpArea);
  var box = document.getElementById("rp-preview");
  box.innerHTML = r ? r.svg : '<div class="empty-state">データがまだありません。</div>';
  document.querySelectorAll("#rp-type button").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-type") === rpType); });
  document.querySelectorAll("#rp-areas button").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-area") === rpArea); });
}
function rpSetType(t) { rpType = t; rpRender(); }
function rpSetArea(a) { rpArea = a; rpRender(); }

function rpInit() {
  document.getElementById("rp-areas").innerHTML = RP_AREAS.map(function (a) {
    return '<button data-area="' + a + '" onclick="rpSetArea(\'' + a + '\')">' + a + '</button>';
  }).join("");
  rpRender();
}


/* ---------- unified y-axis (outlier series get their own axis) ---------- */
var rpAxisCache = {};

function rpArrMax(a) {
  var m = 0;
  for (var i = 0; i < a.length; i++) { if (a[i] != null && a[i] > m) m = a[i]; }
  return m;
}

// entries: [{id, arrays}]. One shared axis for all entries, except series whose peak is
// more than thr (default 1.5x; 2x for EPRX area volumes, which differ in size) the median peak get their own axis.
function rpAxisFor(key, entries, minT, maxT, id, thr) {
  if (!rpAxisCache[key]) {
    var peaks = entries.map(function (e) { return Math.max.apply(null, e.arrays.map(rpArrMax)); });
    var sorted = peaks.slice().sort(function (a, b) { return a - b; });
    var med = sorted[Math.floor(sorted.length / 2)];
    var plan = { own: {}, base: null };
    var baseArrays = [];
    entries.forEach(function (e, i) {
      if (entries.length >= 4 && peaks[i] > med * (thr || 1.5)) {
        var r = rpRange(e.arrays, minT, maxT);
        r.own = true;
        plan.own[e.id] = r;
      } else {
        e.arrays.forEach(function (a) { baseArrays.push(a); });
      }
    });
    plan.base = rpRange(baseArrays, minT, maxT);
    rpAxisCache[key] = plan;
  }
  return rpAxisCache[key].own[id] || rpAxisCache[key].base;
}

function rpAllEntries(raw, pick) {
  var list = [{ id: "全国", arrays: pick(raw.national) }];
  (raw.areaOrder || []).forEach(function (a) { if (raw.areas[a]) list.push({ id: a, arrays: pick(raw.areas[a]) }); });
  return list;
}

function rpEprxRange(kind, area) {
  var raw = window.EPRX_TREND_DATA;
  if (kind === "price") return rpAxisFor("eprx-price", rpAllEntries(raw, function (s) { return [s.avgHeikin, s.maxSaikou]; }), 3, 5, area);
  var vol = rpAllEntries(raw, function (s) { return [s.avgBoshu, s.avgOuatsu]; });
  if (area === "全国") return rpAxisFor("eprx-vol-nat", vol.slice(0, 1), 3, 5, area);
  return rpAxisFor("eprx-vol-area", vol.slice(1), 3, 5, area, 2.0);
}

function rpJepxRange(area) {
  return rpAxisFor("jepx", rpAllEntries(window.SPOT_TREND_DATA, function (s) { return [s.max, s.min, s.avg, s.spread3h]; }), 4, 7, area);
}

/* ---------- merged analysis & conclusion text ---------- */
function rpMonthly(dates, vals) {
  var order = [], by = {};
  for (var i = 0; i < dates.length; i++) {
    if (vals[i] == null) continue;
    var m = dates[i].slice(0, 7);
    if (!by[m]) { by[m] = { s: 0, n: 0 }; order.push(m); }
    by[m].s += vals[i]; by[m].n++;
  }
  return order.map(function (m) { return { m: m, avg: by[m].s / by[m].n }; });
}
function rpMonthJa(m) { return m.slice(0, 4) + "年" + (+m.slice(5, 7)) + "月"; }
function rpPeak(mon) {
  var b = mon[0];
  mon.forEach(function (x) { if (x.avg > b.avg) b = x; });
  return b;
}
// last 30 days vs the 60 days before it
function rpRecent(vals) {
  var n = vals.length;
  return { r30: rpMean(vals.slice(Math.max(0, n - 30), n)), r60: rpMean(vals.slice(Math.max(0, n - 90), Math.max(0, n - 30))) };
}
function rpDir(v, up, down) { return v >= 0 ? up : down; }
function rpSeason(m) {
  if (m === 12 || m <= 2) return "冬季の暖房需要";
  if (m >= 6 && m <= 9) return "夏季の冷房需要";
  if (m >= 3 && m <= 5) return "春季の軽負荷期と太陽光出力の増加";
  return "秋から冬への需要移行";
}

function rpEprxText(S3, full) {
  var S = S3[2], M = S3[1];
  function f2(v) { return rpFmt(v, 2); }
  var dates = full.dates, s = full.s;
  var mp = rpMonthly(dates, s.avgHeikin), mb = rpMonthly(dates, s.avgBoshu), mo = rpMonthly(dates, s.avgOuatsu);
  var p0 = mp[0], pk = rpPeak(mp), b0 = mb[0].avg, o0 = mo[0].avg;
  var f0 = b0 ? o0 / b0 * 100 : null;
  var peakTxt = pk.m !== p0.m && pk.m !== mp[mp.length - 1].m ? rpMonthJa(pk.m) + "に" + f2(pk.avg) + "円でピークをつけ、" : "";
  var pL = rpPct(S.avg, p0.avg), oL = rpPct(S.ouatsu, o0), bL = rpPct(S.boshu, b0);
  var l1 = "【長期】平均落札価格は" + rpMonthJa(p0.m) + "の" + f2(p0.avg) + "円から" + peakTxt + "直近は" + f2(S.avg) + "円（期初比" + rpPctTxt(pL) + "）。募集量" + rpFmt(b0) + "→" + rpFmt(S.boshu) + "MW、応札量" + rpFmt(o0) + "→" + rpFmt(S.ouatsu) + "MW、充足率" + rpFmt(f0, 1) + "→" + rpFmt(S.fill, 1) + "%。";
  var rp = rpRecent(s.avgHeikin), rb = rpRecent(s.avgBoshu), ro = rpRecent(s.avgOuatsu);
  var pR = rpPct(rp.r30, rp.r60), bR = rpPct(rb.r30, rb.r60), oR = rpPct(ro.r30, ro.r60);
  var l2 = "【足元】直近3ヶ月の平均落札価格は" + f2(S.avg) + "円（中期比" + rpPctTxt(rpPct(S.avg, M.avg)) + "）。直近30日は" + f2(rp.r30) + "円で、その前60日（" + f2(rp.r60) + "円）比" + rpPctTxt(pR) + "。募集量" + rpPctTxt(bR) + "・応札量" + rpPctTxt(oR) + "、充足率" + rpFmt(rb.r30 ? ro.r30 / rb.r30 * 100 : null, 1) + "%。";
  // reference point for the cause analysis: the peak month when the peak is interior and the price has since fallen/risen >=10%, else the first month
  var pkInterior = pk.m !== p0.m && pk.m !== mp[mp.length - 1].m && Math.abs(rpPct(S.avg, pk.avg)) >= 10;
  var refM = pkInterior ? pk.m : p0.m, refName = rpMonthJa(refM) + (pkInterior ? "のピーク" : "");
  function monAt(mon, m) { for (var i = 0; i < mon.length; i++) { if (mon[i].m === m) return mon[i].avg; } return null; }
  var qP = rpPct(S.avg, monAt(mp, refM)), qO = rpPct(S.ouatsu, monAt(mo, refM)), qB = rpPct(S.boshu, monAt(mb, refM));
  var rb0 = monAt(mb, refM), ro0 = monAt(mo, refM), qF = rb0 ? ro0 / rb0 * 100 : null;
  var lc;
  if (qP != null && qP <= -10) lc = qO != null && qO >= 20 ? "応札量の拡大（蓄電池など新規参入による供給増）で需給が緩み単価が下落" : qB != null && qB <= -20 ? "募集量の縮小で必要量が減り単価が下落" : "応札競争の激化で単価が下落";
  else if (qP != null && qP >= 10) lc = S.fill != null && qF != null && S.fill > qF + 10 ? "応札超過が拡大する中でも単価が上昇しており、需給以外（商品要件・調達方式の見直し等）が背景" : qO != null && qO <= -10 ? "応札量の減少で需給が引き締まり単価が上昇" : qB != null && qB >= 20 ? "募集量の増加で単価が上昇" : "需給の引き締まりで単価が上昇";
  else lc = "長期では単価・数量とも大きな構造変化は見られない";
  if (qB != null && Math.abs(qB) >= 40) lc += "の可能性。募集量は" + refName + "比" + rpPctTxt(qB) + "と大幅に" + rpDir(qB, "拡大", "縮小") + "しており、制度・商品要件の見直し等の影響";
  var rc;
  if (pR != null && Math.abs(pR) >= 5) {
    var why = oR != null && Math.abs(oR) >= 5 ? "応札量の" + rpDir(oR, "増加", "減少") : bR != null && Math.abs(bR) >= 5 ? "募集量の" + rpDir(bR, "増加", "減少") : "需給バランスの変化";
    rc = "足元の" + rpDir(pR, "上昇", "下落") + "は" + why + "が背景の可能性";
  } else rc = "足元は横ばいで変化は小さい";
  return [l1, l2, "【考察】" + lc + "の可能性。" + rc + "。"];
}

function rpJepxText(S3, full) {
  var S = S3[2], M = S3[1];
  function f2(v) { return rpFmt(v, 2); }
  var dates = full.dates, s = full.s;
  var mp = rpMonthly(dates, s.avg), ms = rpMonthly(dates, s.spread3h);
  var p0 = mp[0], pk = rpPeak(mp), s0 = ms[0].avg;
  var peakTxt = pk.m !== p0.m && pk.m !== mp[mp.length - 1].m ? rpMonthJa(pk.m) + "に" + f2(pk.avg) + "円でピークをつけ、" : "";
  var pL = rpPct(S.avg, p0.avg), sL = rpPct(S.spread, s0);
  var l1 = "【長期】平均価格は" + rpMonthJa(p0.m) + "の" + f2(p0.avg) + "円から" + peakTxt + "直近は" + f2(S.avg) + "円（期初比" + rpPctTxt(pL) + "）。3時間値差は" + f2(s0) + "→" + f2(S.spread) + "円（期初比" + rpPctTxt(sL) + "）、平均最高価格は" + f2(S.hi) + "円。";
  var rp = rpRecent(s.avg), rs = rpRecent(s.spread3h);
  var pR = rpPct(rp.r30, rp.r60), sR = rpPct(rs.r30, rs.r60);
  var l2 = "【足元】直近3ヶ月の平均価格は" + f2(S.avg) + "円（中期比" + rpPctTxt(rpPct(S.avg, M.avg)) + "）。直近30日は" + f2(rp.r30) + "円で、その前60日（" + f2(rp.r60) + "円）比" + rpPctTxt(pR) + "。3時間値差は直近30日" + f2(rs.r30) + "円（前60日比" + rpPctTxt(sR) + "）。";
  var lastM = +dates[dates.length - 1].slice(5, 7), parts = [];
  if (pL != null && pL >= 10) parts.push("長期の価格水準の切り上がりは燃料価格や需給逼迫が背景の可能性");
  else if (pL != null && pL <= -10) parts.push("長期の水準低下は燃料価格の低下や再エネ増が背景の可能性");
  if (pR != null && pR >= 5) parts.push("足元の上昇は" + rpSeason(lastM) + "による需要増の可能性");
  else if (pR != null && pR <= -5) parts.push("足元の下落は需要期の後退や再エネ出力増の可能性");
  if (sR != null && sR >= 10) parts.push("日内の価格差拡大は太陽光の昼間出力増と夕方の需要ピークが背景の可能性");
  else if (sR != null && sR <= -10) parts.push("日内の価格差縮小は蓄電池等による平準化の可能性");
  if (!parts.length) parts.push("価格・値差とも大きな変化はなく、需給・燃料価格に構造変化は見られない");
  return [l1, l2, "【考察】" + parts.join("。") + "。"];
}
