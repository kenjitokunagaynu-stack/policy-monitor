#!/usr/bin/env bash
# Downloads JEPX spot-market settlement CSVs for every fiscal year from FY2023
# (2023-04-01) through the current fiscal year and combines them into one
# CRLF-stripped CSV for scripts/generate_spot_trend_data.py (long-run daily trend
# of the system price and the 9 area prices).
set -euo pipefail

UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
REFERER="https://www.jepx.jp/electricpower/market-data/spot/"

FIRST_FY=2023
TODAY_JST=$(TZ=Asia/Tokyo date +%Y-%m-%d)
FETCHED_AT=$(TZ=Asia/Tokyo date +%Y-%m-%dT%H:%M:%S+09:00)

YEAR=$(TZ=Asia/Tokyo date +%Y)
MONTH=$(TZ=Asia/Tokyo date +%m); MONTH=$((10#$MONTH))
if [ "$MONTH" -ge 4 ]; then CUR_FY=$YEAR; else CUR_FY=$((YEAR - 1)); fi

WORKDIR=$(mktemp -d)
COMBINED="$WORKDIR/combined.csv"
: > "$COMBINED"

FY=$FIRST_FY
while [ "$FY" -le "$CUR_FY" ]; do
  URL="https://www.jepx.jp/js/csv_read.php?dir=spot_summary&file=spot_summary_${FY}.csv"
  OUT="$WORKDIR/spot_summary_${FY}.csv"
  OK=0
  for attempt in 1 2 3; do
    curl -s -L -A "$UA" -e "$REFERER" --max-time 60 "$URL" -o "$OUT" || true
    # a real file has thousands of rows; an empty/blocked response does not
    if [ -s "$OUT" ] && [ "$(wc -l < "$OUT")" -gt 1000 ]; then OK=1; break; fi
    sleep 5
  done
  if [ "$OK" -ne 1 ]; then
    # Never publish a trend series with a hole in the middle of its history.
    echo "ERROR: failed to download JEPX FY${FY} CSV" >&2
    exit 1
  fi
  if [ "$FY" -eq "$FIRST_FY" ]; then
    tr -d '\r' < "$OUT" >> "$COMBINED"
  else
    tr -d '\r' < "$OUT" | tail -n +2 >> "$COMBINED"
  fi
  FY=$((FY + 1))
done

{
  echo "TODAY_JST=$TODAY_JST"
  echo "FETCHED_AT=$FETCHED_AT"
  echo "COMBINED_CSV=$COMBINED"
} > "$WORKDIR/meta.env"

echo "WORKDIR_META=$WORKDIR/meta.env"
