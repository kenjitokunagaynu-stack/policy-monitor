function stFmt(n, digits) {
  if (n == null) return "-";
  return Number(n).toLocaleString("ja-JP", {
    minimumFractionDigits: digits || 0,
    maximumFractionDigits: digits || 0
  });
}

function stEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function stJaDate(iso) {
  if (!iso) return "";
  var p = iso.split(/[-T]/);
  if (p.length < 3) return iso;
  return p[0] + "年" + (+p[1]) + "月" + (+p[2]) + "日";
}

var stSeriesDef = [
  { key: "max", label: "最高価格", color: "var(--series-3)", unit: "円/kWh" },
  { key: "min", label: "最低価格", color: "#2563c9", unit: "円/kWh" },
  { key: "avg", label: "平均価格", color: "var(--chart-ink)", unit: "円/kWh" },
  { key: "spread3h", label: "3時間値差", color: "var(--series-2)", unit: "円/kWh" }
];

var stPeriodMode = "long";

// first index within the last 12 months of the data
function stMidStartIndex(dates) {
  if (!dates.length) return 0;
  var last = new Date(dates[dates.length - 1] + "T00:00:00");
  var cutoff = new Date(last);
  cutoff.setFullYear(cutoff.getFullYear() - 1);
  var y = cutoff.getFullYear(), m = ("0" + (cutoff.getMonth() + 1)).slice(-2), d = ("0" + cutoff.getDate()).slice(-2);
  var cutoffStr = y + "-" + m + "-" + d;
  for (var i = 0; i < dates.length; i++) {
    if (dates[i] >= cutoffStr) return i;
  }
  return 0;
}

function stSlice(seriesObj, startIdx) {
  var out = {};
  Object.keys(seriesObj).forEach(function (k) { out[k] = seriesObj[k].slice(startIdx); });
  return out;
}

function stActiveData() {
  var raw = window.SPOT_TREND_DATA;
  if (stPeriodMode === "long") return raw;
  var s = stMidStartIndex(raw.dates);
  var areas = {};
  raw.areaOrder.forEach(function (a) { if (raw.areas[a]) areas[a] = stSlice(raw.areas[a], s); });
  return {
    generatedAt: raw.generatedAt, startDate: raw.dates[s], endDate: raw.endDate,
    dates: raw.dates.slice(s), areaOrder: raw.areaOrder, national: stSlice(raw.national, s), areas: areas
  };
}

// y range covering max/min lines and spread bars of every given series.
// Picks a round tick step so the axis ends just above the data (minT..maxT intervals).
function stRange(seriesList, minT, maxT) {
  var mx = 0, mn = 0;
  seriesList.forEach(function (s) {
    stKeys().forEach(function (k) {
      s[k].forEach(function (v) {
        if (v == null) return;
        if (v > mx) mx = v;
        if (v < mn) mn = v;
      });
    });
  });
  if (-mn < mx * 0.1) mn = 0; // small negative spreads: clip bars at 0 instead of reserving axis space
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
  return { axisMin: -down * step, axisMax: up * step, ticks: up + down };
}

// Daily chart: light-blue spread bars underneath, then min (blue) / avg (black) / max (red) lines.
// opts: { W, H, marginL, marginR, marginT, marginB, axisMin, axisMax, tickCount, monthStep, title, hover }
function buildSpotTrendSvg(dates, s, opts) {
  var W = opts.W, H = opts.H;
  var mL = opts.marginL, mR = opts.marginR, mT = opts.marginT, mB = opts.marginB;
  var plotW = W - mL - mR, plotH = H - mT - mB;
  var aMin = opts.axisMin, aMax = opts.axisMax;
  var n = dates.length;
  var slotW = plotW / Math.max(1, n - 1);

  function xAt(i) { return mL + i * slotW; }
  function yAt(v) { return mT + plotH - ((v - aMin) / ((aMax - aMin) || 1)) * plotH; }

  var ticks = opts.tickCount || 5;
  var stepV = (aMax - aMin) / ticks;
  var digits = Math.abs(stepV - Math.round(stepV)) > 1e-9 ? 1 : 0;
  var grid = "", yLabels = "";
  for (var t = 0; t <= ticks; t++) {
    var val = aMin + (aMax - aMin) * (t / ticks);
    var y = yAt(val);
    grid += '<line x1="' + mL + '" x2="' + (mL + plotW) + '" y1="' + y + '" y2="' + y + '" class="grid-line" />';
    yLabels += '<text x="' + (mL - 6) + '" y="' + (y + 4) + '" text-anchor="end" class="axis-label small">' + stFmt(val, digits) + '</text>';
  }

  var step = opts.monthStep || 3;
  var xLabels = "";
  for (var i = 1; i < n; i++) {
    if (dates[i].slice(8, 10) !== "01") continue;
    var month = +dates[i].slice(5, 7);
    if ((month - 1) % step !== 0) continue;
    xLabels += '<text x="' + xAt(i) + '" y="' + (mT + plotH + 16) + '" text-anchor="middle" class="axis-label small">' + dates[i].slice(0, 7) + '</text>';
  }

  var barW = Math.max(0.6, slotW * 0.85);
  var y0 = yAt(0);
  var bars = "";
  for (var b = 0; b < n; b++) {
    var sv = s.spread3h[b];
    if (sv == null || opts.mode === "price") continue;
    var yv = yAt(Math.max(sv, aMin));
    bars += '<rect x="' + (xAt(b) - barW / 2).toFixed(2) + '" y="' + Math.min(y0, yv).toFixed(2) + '" width="' + barW.toFixed(2) + '" height="' + Math.abs(y0 - yv).toFixed(2) + '" class="bar-st-spread" />';
  }

  function line(vals, cls) {
    var pts = [];
    for (var k = 0; k < n; k++) {
      if (vals[k] != null) pts.push(xAt(k).toFixed(1) + "," + yAt(vals[k]).toFixed(1));
    }
    return '<polyline points="' + pts.join(" ") + '" class="line ' + cls + '" />';
  }

  var hover = "";
  if (opts.hover) {
    for (var h = 0; h < n; h++) {
      hover += '<rect x="' + (xAt(h) - slotW / 2).toFixed(2) + '" y="' + mT + '" width="' + Math.max(slotW, 1).toFixed(2) + '" height="' + plotH + '" class="hover-col" data-idx="' + h + '" />';
    }
  }

  var title = opts.title ? '<text x="' + mL + '" y="13" class="chart-title-svg">' + stEsc(opts.title) + '</text>' : "";
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + stEsc(opts.title || "スポット価格推移") + '">'
    + title
    + '<g class="grid">' + grid + '</g>'
    + '<line x1="' + mL + '" x2="' + mL + '" y1="' + mT + '" y2="' + (mT + plotH) + '" class="axis-baseline" />'
    + '<line x1="' + mL + '" x2="' + (mL + plotW) + '" y1="' + (mT + plotH) + '" y2="' + (mT + plotH) + '" class="axis-baseline" />'
    + (aMin < 0 ? '<line x1="' + mL + '" x2="' + (mL + plotW) + '" y1="' + y0 + '" y2="' + y0 + '" class="axis-zero-line" />' : '')
    + bars
    + (opts.mode !== "spread" ? line(s.min, "line-st-min") + line(s.avg, "line-st-avg") + line(s.max, "line-st-max") : "")
    + '<g>' + yLabels + '</g><g>' + xLabels + '</g>'
    + (opts.hover ? '<g class="hover-cols">' + hover + '</g>' : '')
    + '</svg>';
}

function stTtRow(color, label, val) {
  return '<div class="tt-row"><span class="tt-label"><span class="tt-dot" style="background:' + color + '"></span>' + stEsc(label) + '</span><span class="tt-val">' + val + '</span></div>';
}

function attachStTooltip(container, dates, s, tooltip) {
  container.querySelectorAll(".hover-col").forEach(function (col) {
    col.addEventListener("mousemove", function (evt) {
      var idx = +col.getAttribute("data-idx");
      var rows = "";
      stSeriesDef.filter(function (d) { return stKeys().indexOf(d.key) !== -1; }).forEach(function (d) {
        var v = s[d.key][idx];
        rows += stTtRow(d.color, d.label, v != null ? stFmt(v, 2) + " " + d.unit : "-");
      });
      tooltip.innerHTML = '<div class="tt-time">' + stEsc(dates[idx]) + '</div>' + rows;
      tooltip.style.display = "block";
      var left = evt.clientX + 16, top = evt.clientY + 16;
      if (left + 210 > window.innerWidth) left = evt.clientX - 226;
      if (top + 160 > window.innerHeight) top = evt.clientY - 170;
      tooltip.style.left = left + "px";
      tooltip.style.top = top + "px";
    });
    col.addEventListener("mouseleave", function () { tooltip.style.display = "none"; });
  });
}

// 表示期間内のサマリー（平均価格・最高/最低価格とその日・3時間値差の平均）
function stSummaryHtml(dates, s) {
  var sumAvg = 0, nAvg = 0, sumSp = 0, nSp = 0, mx = null, mxD = "", mn = null, mnD = "";
  for (var i = 0; i < dates.length; i++) {
    if (s.avg[i] != null) { sumAvg += s.avg[i]; nAvg++; }
    if (s.spread3h[i] != null) { sumSp += s.spread3h[i]; nSp++; }
    if (s.max[i] != null && (mx == null || s.max[i] > mx)) { mx = s.max[i]; mxD = dates[i]; }
    if (s.min[i] != null && (mn == null || s.min[i] < mn)) { mn = s.min[i]; mnD = dates[i]; }
  }
  function item(label, val) {
    return '<div class="analysis-item"><span class="analysis-label">' + label + '</span><span class="analysis-val">' + val + '</span></div>';
  }
  return '<div class="chart-analysis"><div class="analysis-metrics">'
    + (stSeriesMode !== "spread" ? item("平均価格", nAvg ? stFmt(sumAvg / nAvg, 2) + " 円/kWh" : "-") : "")
    + (stSeriesMode !== "spread" ? item("最高価格", mx != null ? stFmt(mx, 2) + " 円/kWh（" + mxD + "）" : "-") : "")
    + (stSeriesMode !== "spread" ? item("最低価格", mn != null ? stFmt(mn, 2) + " 円/kWh（" + mnD + "）" : "-") : "")
    + (stSeriesMode !== "price" ? item("3時間値差（平均）", nSp ? stFmt(sumSp / nSp, 2) + " 円/kWh" : "-") : "")
    + '</div></div>';
}

var stAreaScale = { axisMin: 0, axisMax: 1 };

function renderSpotTrend() {
  var raw = window.SPOT_TREND_DATA;
  var root = document.getElementById("st-main");
  if (!raw || !raw.dates || !raw.dates.length) {
    root.innerHTML = '<div class="empty-state">データがまだありません。</div>';
    return;
  }
  var data = stActiveData();
  var months = stPeriodMode === "long" ? 3 : 1;

  var rangeEl = document.getElementById("st-range");
  if (rangeEl) rangeEl.textContent = stJaDate(data.startDate) + "〜" + stJaDate(data.endDate);
  var genEl = document.getElementById("st-generated");
  if (genEl) genEl.textContent = stJaDate(data.generatedAt);

  var r = stRange([data.national], 4, 7);
  root.innerHTML = buildSpotTrendSvg(data.dates, data.national, {
    W: 1180, H: 380, marginL: 54, marginR: 20, marginT: 18, marginB: 30,
    axisMin: r.axisMin, axisMax: r.axisMax, tickCount: r.ticks, monthStep: months, mode: stSeriesMode, hover: true
  });
  var tooltip = document.getElementById("st-tooltip");
  attachStTooltip(root, data.dates, data.national, tooltip);
  document.getElementById("st-summary").innerHTML = stSummaryHtml(data.dates, data.national);

  renderSpotTrendAreas(data);
}

function renderSpotTrendAreas(data) {
  var grid = document.getElementById("st-area-grid");
  var list = [];
  data.areaOrder.forEach(function (a) { if (data.areas[a]) list.push(data.areas[a]); });
  stAreaScale = stRange(list, 3, 5);
  var months = stPeriodMode === "long" ? 6 : 3;
  var tooltip = document.getElementById("st-tooltip");

  grid.innerHTML = data.areaOrder.map(function (a, idx) {
    if (!data.areas[a]) return "";
    return '<div class="area-card trend-area-card">'
      + '<button class="area-enlarge-btn" onclick="stEnlargeArea(' + idx + ')" aria-label="拡大表示" title="拡大表示">⤢</button>'
      + '<div id="st-area-' + idx + '"></div>'
      + '<div id="st-area-sum-' + idx + '"></div>'
      + '</div>';
  }).join("");

  data.areaOrder.forEach(function (a, idx) {
    var s = data.areas[a];
    if (!s) return;
    var box = document.getElementById("st-area-" + idx);
    box.innerHTML = buildSpotTrendSvg(data.dates, s, {
      W: 360, H: 170, marginL: 34, marginR: 8, marginT: 20, marginB: 22,
      axisMin: stAreaScale.axisMin, axisMax: stAreaScale.axisMax, tickCount: stAreaScale.ticks, mode: stSeriesMode,
      monthStep: months, title: a, hover: true
    });
    attachStTooltip(box, data.dates, s, tooltip);
    document.getElementById("st-area-sum-" + idx).innerHTML = stSummaryHtml(data.dates, s);
  });
}

function stEnlargeArea(idx) {
  var data = stActiveData();
  var a = data.areaOrder[idx];
  var s = data.areas[a];
  if (!s) return;
  var months = stPeriodMode === "long" ? 3 : 1;
  var body = document.getElementById("st-modal-body");
  body.innerHTML = buildSpotTrendSvg(data.dates, s, {
    W: 980, H: 400, marginL: 54, marginR: 20, marginT: 24, marginB: 30,
    axisMin: stAreaScale.axisMin, axisMax: stAreaScale.axisMax, tickCount: stAreaScale.ticks, monthStep: months, mode: stSeriesMode,
    title: a + "（エリアプライス）", hover: true
  }) + stSummaryHtml(data.dates, s);
  document.getElementById("st-modal-overlay").classList.add("open");
  attachStTooltip(body, data.dates, s, document.getElementById("st-tooltip"));
}

function stCloseModal() {
  document.getElementById("st-modal-overlay").classList.remove("open");
}

function stSetPeriod(mode) {
  stPeriodMode = mode;
  document.querySelectorAll(".period-toggle button").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-period") === mode);
  });
  renderSpotTrend();
}

var stSeriesMode = "all";

function stKeys() {
  if (stSeriesMode === "price") return ["max", "min", "avg"];
  if (stSeriesMode === "spread") return ["spread3h"];
  return ["max", "min", "avg", "spread3h"];
}

function stSetMode(mode) {
  stSeriesMode = mode;
  document.querySelectorAll(".series-toggle button").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-mode") === mode);
  });
  document.querySelectorAll("[data-st]").forEach(function (el) {
    el.style.display = (mode === "all" || el.getAttribute("data-st") === mode) ? "" : "none";
  });
  renderSpotTrend();
}
