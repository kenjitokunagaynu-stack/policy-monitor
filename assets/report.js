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
  out += '<rect x="' + x + '" y="' + y + '" width="108" height="38" rx="8" fill="' + RP_NAVY + '" />';
  out += '<rect x="' + (x + 90) + '" y="' + y + '" width="18" height="38" fill="' + RP_NAVY + '" />';
  out += rpText(x + 54, y + 27, 22, title, { anchor: "middle", bold: true, fill: "#fff" });
  var ty = y + 38 + size + 12, lh = size + 10, maxW = w - 36;
  lines.forEach(function (ln) {
    rpWrap(ln, maxW, size).forEach(function (seg, i) {
      out += rpText(x + 18 + (i && /^[①②③④⑤]/.test(ln) ? size : 0), ty, size, seg);
      ty += lh;
    });
    ty += 4;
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

function rpEprxText(S3) {
  var L = S3[0], M = S3[1], S = S3[2];
  function f2(v) { return rpFmt(v, 2); }
  var l1 = "①平均落札価格は長期" + f2(L.avg) + "→中期" + f2(M.avg) + "→短期" + f2(S.avg) + "円/kW・30分（短期は中期比" + rpPctTxt(rpPct(S.avg, M.avg)) + "）。平均最高価格は" + f2(L.max) + "→" + f2(M.max) + "→" + f2(S.max) + "円。";
  var l2 = "②平均募集量は" + rpFmt(L.boshu) + "→" + rpFmt(M.boshu) + "→" + rpFmt(S.boshu) + "MW、平均応札量は" + rpFmt(L.ouatsu) + "→" + rpFmt(M.ouatsu) + "→" + rpFmt(S.ouatsu) + "MW、平均充足率は" + rpFmt(L.fill, 1) + "→" + rpFmt(M.fill, 1) + "→" + rpFmt(S.fill, 1) + "%。";
  var dFill = S.fill != null && M.fill != null ? S.fill - M.fill : null;
  var l3 = "③短期は中期比で、募集量" + rpPctTxt(rpPct(S.boshu, M.boshu)) + "・応札量" + rpPctTxt(rpPct(S.ouatsu, M.ouatsu)) + "・平均単価" + rpPctTxt(rpPct(S.avg, M.avg)) + "・充足率" + (dFill == null ? "-" : (dFill >= 0 ? "+" : "") + rpFmt(dFill, 1) + "pt") + "。";
  var pc = rpPct(S.avg, M.avg);
  var trend = pc == null ? "判定不可" : pc <= -5 ? "下落基調" : pc >= 5 ? "上昇基調" : "横ばい";
  var fillTxt = S.fill == null ? "-" : S.fill >= 150 ? "応札が募集量を大きく上回り供給余力は十分" : S.fill >= 100 ? "応札が募集量を上回り需給は充足" : "応札が募集量を下回り需給は逼迫";
  var c1 = "直近3ヶ月の平均単価は中期比" + rpPctTxt(pc) + "で" + trend + "。充足率" + rpFmt(S.fill, 1) + "%（" + fillTxt + "）。";
  var c2;
  if (pc != null && pc <= -5 && dFill != null && dFill > 0) c2 = "応札増による競争激化で単価に下押し圧力。入札価格・量の戦略見直しが課題。";
  else if (pc != null && pc >= 5 && dFill != null && dFill < 0) c2 = "需給が引き締まり単価は上昇。収益機会は拡大傾向。";
  else if (pc != null && pc <= -5) c2 = "単価は低下しており、収益性への下押しに注意。";
  else if (pc != null && pc >= 5) c2 = "単価は上昇しており、収益環境は改善傾向。";
  else c2 = "単価・需給とも大きな変動はなく、現状水準で推移。";
  return { analysis: [l1, l2, l3], conclusion: [c1, c2] };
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
  var tx = rpEprxText(stats);
  body += rpBox(40, 868, 1090, 290, "分析", tx.analysis, 22);
  body += rpBox(1160, 868, 600, 290, "結論", tx.conclusion, 22);
  body += rpText(40, 1186, 15, "出典: 電力需給調整力取引所（EPRX）取引結果（速報値）／一次調整力（複合市場）。価格は1日48コマの平均・最高を期間平均した値。充足率=平均応札量÷平均募集量。縦軸は価格が全レポート共通、数量は全国／エリア別でそれぞれ共通。", { fill: "#777" });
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

function rpJepxText(S3) {
  var L = S3[0], M = S3[1], S = S3[2];
  function f2(v) { return rpFmt(v, 2); }
  var l1 = "①平均価格は長期" + f2(L.avg) + "→中期" + f2(M.avg) + "→短期" + f2(S.avg) + "円/kWh（短期は中期比" + rpPctTxt(rpPct(S.avg, M.avg)) + "）。平均最高価格は" + f2(L.hi) + "→" + f2(M.hi) + "→" + f2(S.hi) + "円、平均最低価格は" + f2(L.lo) + "→" + f2(M.lo) + "→" + f2(S.lo) + "円。";
  var l2 = "②3時間値差（平均）は長期" + f2(L.spread) + "→中期" + f2(M.spread) + "→短期" + f2(S.spread) + "円/kWh（短期は中期比" + rpPctTxt(rpPct(S.spread, M.spread)) + "）。";
  var l3 = "③日内レンジ（平均最高−平均最低）は" + f2(L.range) + "→" + f2(M.range) + "→" + f2(S.range) + "円/kWh（短期は中期比" + rpPctTxt(rpPct(S.range, M.range)) + "）。";
  var pc = rpPct(S.avg, M.avg), sc = rpPct(S.spread, M.spread);
  var pTrend = pc == null ? "判定不可" : pc <= -5 ? "低下" : pc >= 5 ? "上昇" : "横ばい";
  var sTrend = sc == null ? "判定不可" : sc <= -5 ? "縮小" : sc >= 5 ? "拡大" : "ほぼ横ばい";
  var c1 = "直近3ヶ月の平均価格は中期比" + rpPctTxt(pc) + "（" + pTrend + "）、3時間値差は同" + rpPctTxt(sc) + "で" + sTrend + "。";
  var c2 = sc != null && sc >= 5 ? "日内の価格差が広がり、充放電による価格差収益の機会は拡大傾向。"
    : sc != null && sc <= -5 ? "日内の価格差が縮小し、価格差収益の機会は縮小傾向。"
    : "日内の価格差は概ね横ばいで、価格差収益の機会は従来水準。";
  return { analysis: [l1, l2, l3], conclusion: [c1, c2] };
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
    ], step, 4, 7, rpJepxRange());
    body += rpBullets(x, 685, colW, [
      ["平均価格", rpFmt(st.avg, 2) + " 円/kWh"],
      ["平均最高価格", rpFmt(st.hi, 2) + " 円/kWh"],
      ["平均最低価格", rpFmt(st.lo, 2) + " 円/kWh"],
      ["3時間値差（平均）", rpFmt(st.spread, 2) + " 円/kWh"]
    ], 23);
  });
  var tx = rpJepxText(stats);
  body += rpBox(40, 868, 1090, 290, "分析", tx.analysis, 22);
  body += rpBox(1160, 868, 600, 290, "結論", tx.conclusion, 22);
  body += rpText(40, 1186, 15, "出典: 日本卸電力取引所（JEPX）スポット市場 約定価格。全国=システムプライス。各日48コマから最高・最低・平均を算出し期間平均。3時間値差=最高値・最低値コマ前後3コマ平均の差。縦軸は全レポート共通。", { fill: "#777" });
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

/* ---------- unified y-axis ranges (comparable across areas and periods) ---------- */
var rpRangeCache = {};

function rpAllSeries(raw) {
  var list = [raw.national];
  (raw.areaOrder || []).forEach(function (a) { if (raw.areas[a]) list.push(raw.areas[a]); });
  return list;
}

// EPRX: price axis shared by every report; volume axis shared by the 9 areas (national has its own,
// since it is the sum of the areas). Ranges are taken over the full history, so all three periods match.
function rpEprxRange(kind, area) {
  var key = "eprx-" + kind + (kind === "vol" ? (area === "全国" ? "-nat" : "-area") : "");
  if (rpRangeCache[key]) return rpRangeCache[key];
  var raw = window.EPRX_TREND_DATA, arrays = [];
  var list = kind === "price" ? rpAllSeries(raw) : area === "全国" ? [raw.national] : rpAllSeries(raw).slice(1);
  list.forEach(function (s) {
    if (kind === "price") { arrays.push(s.avgHeikin, s.maxSaikou); } else { arrays.push(s.avgBoshu, s.avgOuatsu); }
  });
  return (rpRangeCache[key] = rpRange(arrays, 3, 5));
}

// JEPX: one axis for national and all 9 areas, over the full history.
function rpJepxRange() {
  if (rpRangeCache.jepx) return rpRangeCache.jepx;
  var arrays = [];
  rpAllSeries(window.SPOT_TREND_DATA).forEach(function (s) { arrays.push(s.max, s.min, s.avg, s.spread3h); });
  return (rpRangeCache.jepx = rpRange(arrays, 4, 7));
}
