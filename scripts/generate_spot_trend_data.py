#!/usr/bin/env python3
"""Builds data/spot_trend_data.js: per-day max / min / average price and 3-hour
value spread for the JEPX system price and the 9 area prices, from the combined
fiscal-year CSV produced by spot_trend_fetch_and_process.sh. Pure statistics, no AI.
Usage: generate_spot_trend_data.py <meta.env> <output spot_trend_data.js path>
"""
import json
import sys

from generate_spot_data import AREA_ORDER, SERIES_COLUMNS, day_stats, read_csv, read_env


def r2(v):
    return round(v, 2) if v is not None else None


def main():
    meta_path, out_path = sys.argv[1], sys.argv[2]
    env = read_env(meta_path)
    today = env["TODAY_JST"]

    raw = read_csv(env["COMBINED_CSV"])
    # Days with all 48 national blocks, up to today (tomorrow's day-ahead result may already be out).
    dates = sorted(d for d, blocks in raw["national"].items() if len(blocks) == 48 and d <= today)
    if not dates:
        print("ERROR: no complete days found", file=sys.stderr)
        sys.exit(1)

    series_out = {}
    for name, _ in SERIES_COLUMNS:
        cols = {"max": [], "min": [], "avg": [], "spread3h": []}
        for d in dates:
            st = day_stats(raw[name], d)
            if st is None:
                for k in cols:
                    cols[k].append(None)
                continue
            cols["max"].append(r2(st["max"]))
            cols["min"].append(r2(st["min"]))
            cols["avg"].append(r2(st["avg"]))
            cols["spread3h"].append(r2(st["spread3h"]))
        series_out[name] = cols

    data = {
        "generatedAt": env["FETCHED_AT"],
        "startDate": dates[0],
        "endDate": dates[-1],
        "dates": dates,
        "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
        "national": series_out["national"],
        "areaOrder": AREA_ORDER,
        "areas": {a: series_out[a] for a in AREA_ORDER},
    }

    header = (
        "// 電力卸売市場（スポット市場）価格推移（日次集計）\n"
        "// 出典: 一般社団法人 日本卸電力取引所（JEPX）スポット市場 約定価格CSV（年度別、2023年度〜）\n"
        "//   https://www.jepx.jp/electricpower/market-data/spot/\n"
        "// 取得方法: 毎日1回取得（GitHub Actions、scripts/spot_trend_fetch_and_process.sh）。\n"
        "// 各日の値は48コマ（30分単位）から算出: max=最高価格、min=最低価格、avg=単純平均、\n"
        "// spread3h=3時間値差（最高値コマ・最低値コマそれぞれの前後3コマ=計6コマ平均の差分。\n"
        "// 当該コマ自身は含まず、日境界は前日・翌日のコマを参照）。\n"
    )
    body = "window.SPOT_TREND_DATA = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(header)
        f.write(body)
    print("Wrote %s (days=%d, %s..%s)" % (out_path, len(dates), dates[0], dates[-1]))


if __name__ == "__main__":
    main()
