// 電力卸売市場（スポット市場）価格ウォッチ
// 出典: 一般社団法人 日本卸電力取引所（JEPX）スポット市場ページ
//   https://www.jepx.jp/electricpower/market-data/spot/ （年度別 約定価格・入札量CSV）
// 取得方法: 上記CSVを毎日1回取得（GitHub Actions、scripts/spot_fetch_and_process.sh）。
// 対象日は取得実行日当日（受渡日）。JEPXスポットは前日取引市場のため、朝の取得時点で
// 当日分の約定結果は前日夕方までに確定・公開済み。48コマ（30分単位）のシステムプライス（全国）と
// エリアプライス（9エリア）を収録。priceAvg30d は対象日を含まない直近30日間の同一コマの単純平均値。
// spread3h（3時間値差）は当日の最高値コマ・最低値コマそれぞれの前後3コマ（計6コマ=3時間、
// 当該コマ自身は含まない）の平均値の差分。日境界をまたぐ場合は前日・翌日のコマを参照する。
window.SPOT_DATA = {
  "targetDate": "2026-12-22",
  "fetchedAt": "2026-12-22T13:52:29+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 24.47,
        "priceAvg30d": 23.87
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 24.11,
        "priceAvg30d": 23.1
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 24.07,
        "priceAvg30d": 22.82
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 24.0,
        "priceAvg30d": 22.9
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 24.13,
        "priceAvg30d": 23.11
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 25.0,
        "priceAvg30d": 23.94
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 25.93,
        "priceAvg30d": 24.13
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 25.98,
        "priceAvg30d": 24.32
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 25.93,
        "priceAvg30d": 24.61
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 25.42,
        "priceAvg30d": 24.73
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 25.93,
        "priceAvg30d": 25.27
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 26.64,
        "priceAvg30d": 25.63
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 27.31,
        "priceAvg30d": 27.24
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 33.71,
        "priceAvg30d": 28.45
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 37.76,
        "priceAvg30d": 29.09
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 37.46,
        "priceAvg30d": 28.57
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 33.0,
        "priceAvg30d": 28.67
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 30.1,
        "priceAvg30d": 28.1
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 27.01,
        "priceAvg30d": 25.59
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 23.72,
        "priceAvg30d": 23.39
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 21.78,
        "priceAvg30d": 21.97
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 21.13,
        "priceAvg30d": 20.42
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 20.0,
        "priceAvg30d": 19.66
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 17.97,
        "priceAvg30d": 18.84
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 11.55,
        "priceAvg30d": 17.43
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 11.55,
        "priceAvg30d": 17.3
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 19.24,
        "priceAvg30d": 20.38
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 20.87,
        "priceAvg30d": 22.18
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 21.84,
        "priceAvg30d": 23.02
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 23.35,
        "priceAvg30d": 25.2
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 25.16,
        "priceAvg30d": 27.71
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 30.01,
        "priceAvg30d": 30.39
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 37.89,
        "priceAvg30d": 32.09
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 38.0,
        "priceAvg30d": 32.97
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 34.5,
        "priceAvg30d": 32.82
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 33.5,
        "priceAvg30d": 32.53
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 33.9,
        "priceAvg30d": 31.98
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 30.2,
        "priceAvg30d": 31.58
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 30.11,
        "priceAvg30d": 31.18
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 30.11,
        "priceAvg30d": 30.76
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 30.22,
        "priceAvg30d": 30.73
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 30.11,
        "priceAvg30d": 30.19
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 29.98,
        "priceAvg30d": 29.82
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 30.1,
        "priceAvg30d": 28.82
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 29.97,
        "priceAvg30d": 28.34
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 26.19,
        "priceAvg30d": 26.6
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 26.98,
        "priceAvg30d": 26.36
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 24.34,
        "priceAvg30d": 23.84
      }
    ],
    "avg": 26.92,
    "max": 38.0,
    "maxBlock": 34,
    "min": 11.55,
    "minBlock": 25,
    "spread3h": 14.03,
    "spreadLowAvg": 18.46,
    "spreadHighAvg": 32.49,
    "avg30d": 26.1,
    "spread30dAvg": 14.09,
    "historyDays": 30
  },
  "areaOrder": [
    "北海道",
    "東北",
    "東京",
    "中部",
    "北陸",
    "関西",
    "中国",
    "四国",
    "九州"
  ],
  "areaBlocks": {
    "北海道": {
      "label": "エリアプライス（北海道）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.71,
          "priceAvg30d": 28.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.94,
          "priceAvg30d": 23.72
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.94,
          "priceAvg30d": 23.15
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 28.17,
          "priceAvg30d": 23.75
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 27.98,
          "priceAvg30d": 24.24
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.79,
          "priceAvg30d": 25.01
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.79,
          "priceAvg30d": 25.36
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 26.63,
          "priceAvg30d": 25.75
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.61,
          "priceAvg30d": 25.65
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.27,
          "priceAvg30d": 25.97
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.01,
          "priceAvg30d": 26.72
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 26.62,
          "priceAvg30d": 27.52
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.61,
          "priceAvg30d": 28.92
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 38.24,
          "priceAvg30d": 31.93
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 38.0,
          "priceAvg30d": 28.75
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 36.5,
          "priceAvg30d": 29.0
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.0,
          "priceAvg30d": 28.0
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.21,
          "priceAvg30d": 27.15
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.07,
          "priceAvg30d": 25.41
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 23.21,
          "priceAvg30d": 22.82
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.57,
          "priceAvg30d": 21.55
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.97,
          "priceAvg30d": 21.03
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 17.97,
          "priceAvg30d": 21.87
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 22.57,
          "priceAvg30d": 20.59
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 14.55,
          "priceAvg30d": 19.92
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 17.41,
          "priceAvg30d": 18.65
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.57,
          "priceAvg30d": 23.16
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.94,
          "priceAvg30d": 26.26
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.77,
          "priceAvg30d": 27.28
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.0,
          "priceAvg30d": 31.32
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.98,
          "priceAvg30d": 32.1
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 39.78,
          "priceAvg30d": 36.27
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 39.78,
          "priceAvg30d": 37.21
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 39.78,
          "priceAvg30d": 37.36
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 39.5,
          "priceAvg30d": 37.07
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.0,
          "priceAvg30d": 37.14
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 38.0,
          "priceAvg30d": 36.5
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 41.88,
          "priceAvg30d": 34.1
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 35.0,
          "priceAvg30d": 33.07
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.11,
          "priceAvg30d": 31.44
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.0,
          "priceAvg30d": 31.54
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 29.98,
          "priceAvg30d": 30.57
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.6,
          "priceAvg30d": 29.79
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 43.7,
          "priceAvg30d": 29.09
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 43.85,
          "priceAvg30d": 27.57
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 39.1,
          "priceAvg30d": 25.41
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 39.1,
          "priceAvg30d": 27.66
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 39.1,
          "priceAvg30d": 24.3
        }
      ],
      "avg": 29.66,
      "max": 43.85,
      "maxBlock": 45,
      "min": 14.55,
      "minBlock": 25,
      "spread3h": 16.19,
      "spreadLowAvg": 20.24,
      "spreadHighAvg": 36.43,
      "avg30d": 27.86,
      "spread30dAvg": 14.37,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.71,
          "priceAvg30d": 23.56
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.94,
          "priceAvg30d": 20.55
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.94,
          "priceAvg30d": 21.17
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 27.98,
          "priceAvg30d": 21.79
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 27.98,
          "priceAvg30d": 22.92
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.79,
          "priceAvg30d": 23.93
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.79,
          "priceAvg30d": 24.54
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 26.63,
          "priceAvg30d": 24.6
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.61,
          "priceAvg30d": 24.56
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.27,
          "priceAvg30d": 24.69
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.01,
          "priceAvg30d": 25.21
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 26.62,
          "priceAvg30d": 25.89
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.61,
          "priceAvg30d": 26.9
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 38.24,
          "priceAvg30d": 28.56
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 38.0,
          "priceAvg30d": 27.66
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 36.5,
          "priceAvg30d": 26.56
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.0,
          "priceAvg30d": 26.13
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.21,
          "priceAvg30d": 25.23
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.07,
          "priceAvg30d": 23.07
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 23.21,
          "priceAvg30d": 20.7
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.57,
          "priceAvg30d": 18.39
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.97,
          "priceAvg30d": 17.03
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 17.97,
          "priceAvg30d": 16.23
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 17.97,
          "priceAvg30d": 16.31
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 14.55,
          "priceAvg30d": 15.84
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.48,
          "priceAvg30d": 15.25
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.31,
          "priceAvg30d": 17.3
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.94,
          "priceAvg30d": 20.02
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.77,
          "priceAvg30d": 22.09
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.0,
          "priceAvg30d": 25.94
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.98,
          "priceAvg30d": 28.95
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 39.78,
          "priceAvg30d": 31.93
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 39.78,
          "priceAvg30d": 33.29
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 39.78,
          "priceAvg30d": 34.22
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 39.5,
          "priceAvg30d": 33.68
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.0,
          "priceAvg30d": 33.55
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 38.0,
          "priceAvg30d": 33.38
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 33.9,
          "priceAvg30d": 32.39
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 35.0,
          "priceAvg30d": 32.04
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.11,
          "priceAvg30d": 31.21
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.0,
          "priceAvg30d": 31.1
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 29.98,
          "priceAvg30d": 29.92
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.6,
          "priceAvg30d": 28.7
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 31.9,
          "priceAvg30d": 29.38
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.63,
          "priceAvg30d": 27.19
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.94,
          "priceAvg30d": 24.73
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.31,
          "priceAvg30d": 24.17
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.0,
          "priceAvg30d": 22.66
        }
      ],
      "avg": 27.85,
      "max": 39.78,
      "maxBlock": 32,
      "min": 14.55,
      "minBlock": 25,
      "spread3h": 13.86,
      "spreadLowAvg": 18.77,
      "spreadHighAvg": 32.63,
      "avg30d": 25.31,
      "spread30dAvg": 16.61,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 40.98,
          "priceAvg30d": 25.85
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 27.98,
          "priceAvg30d": 25.67
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 27.98,
          "priceAvg30d": 25.41
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 27.98,
          "priceAvg30d": 25.21
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 27.98,
          "priceAvg30d": 25.2
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.79,
          "priceAvg30d": 25.25
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.79,
          "priceAvg30d": 25.35
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 26.63,
          "priceAvg30d": 25.34
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.61,
          "priceAvg30d": 25.45
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.27,
          "priceAvg30d": 25.62
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.01,
          "priceAvg30d": 26.0
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 26.62,
          "priceAvg30d": 26.79
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.61,
          "priceAvg30d": 28.36
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 38.24,
          "priceAvg30d": 30.1
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 38.0,
          "priceAvg30d": 31.28
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 36.5,
          "priceAvg30d": 31.56
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.09,
          "priceAvg30d": 30.74
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.0,
          "priceAvg30d": 30.4
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.3,
          "priceAvg30d": 29.89
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.78,
          "priceAvg30d": 28.34
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.12,
          "priceAvg30d": 27.64
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 22.8,
          "priceAvg30d": 26.42
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.7,
          "priceAvg30d": 25.59
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 22.7,
          "priceAvg30d": 25.04
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 22.53,
          "priceAvg30d": 24.05
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 22.66,
          "priceAvg30d": 24.04
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 23.05,
          "priceAvg30d": 26.56
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.06,
          "priceAvg30d": 28.11
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.77,
          "priceAvg30d": 28.12
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.0,
          "priceAvg30d": 29.93
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.98,
          "priceAvg30d": 31.54
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 39.78,
          "priceAvg30d": 33.91
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 39.78,
          "priceAvg30d": 35.07
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 39.78,
          "priceAvg30d": 36.23
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 39.5,
          "priceAvg30d": 35.52
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.0,
          "priceAvg30d": 35.16
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 38.0,
          "priceAvg30d": 34.46
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 33.9,
          "priceAvg30d": 34.29
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 35.0,
          "priceAvg30d": 33.93
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.11,
          "priceAvg30d": 33.59
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.0,
          "priceAvg30d": 33.47
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 29.98,
          "priceAvg30d": 32.34
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.6,
          "priceAvg30d": 30.76
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 31.9,
          "priceAvg30d": 31.99
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 29.97,
          "priceAvg30d": 31.42
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 27.32,
          "priceAvg30d": 28.41
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.31,
          "priceAvg30d": 27.64
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.0,
          "priceAvg30d": 26.14
        }
      ],
      "avg": 29.49,
      "max": 40.98,
      "maxBlock": 1,
      "min": 22.53,
      "minBlock": 25,
      "spread3h": 3.72,
      "spreadLowAvg": 22.83,
      "spreadHighAvg": 26.55,
      "avg30d": 29.15,
      "spread30dAvg": 12.25,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.87,
          "priceAvg30d": 25.3
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 26.32,
          "priceAvg30d": 25.47
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 26.61,
          "priceAvg30d": 25.56
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 26.58,
          "priceAvg30d": 25.49
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.32,
          "priceAvg30d": 25.77
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.6,
          "priceAvg30d": 26.08
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.62,
          "priceAvg30d": 26.45
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 26.6,
          "priceAvg30d": 26.55
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.61,
          "priceAvg30d": 26.61
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.27,
          "priceAvg30d": 26.7
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.01,
          "priceAvg30d": 26.91
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 26.62,
          "priceAvg30d": 27.06
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.61,
          "priceAvg30d": 28.28
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 30.08,
          "priceAvg30d": 29.73
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.19,
          "priceAvg30d": 30.82
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 33.0,
          "priceAvg30d": 30.81
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.09,
          "priceAvg30d": 30.94
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.0,
          "priceAvg30d": 29.52
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.3,
          "priceAvg30d": 28.32
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.78,
          "priceAvg30d": 26.47
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.12,
          "priceAvg30d": 25.55
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 22.8,
          "priceAvg30d": 24.58
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 21.61,
          "priceAvg30d": 24.38
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 21.67,
          "priceAvg30d": 23.33
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 21.21,
          "priceAvg30d": 22.03
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.29,
          "priceAvg30d": 22.13
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 21.61,
          "priceAvg30d": 24.4
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.83,
          "priceAvg30d": 25.62
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.77,
          "priceAvg30d": 25.93
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.0,
          "priceAvg30d": 27.95
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.98,
          "priceAvg30d": 30.08
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.1,
          "priceAvg30d": 32.01
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 37.83,
          "priceAvg30d": 33.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 37.13,
          "priceAvg30d": 34.21
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.17,
          "priceAvg30d": 34.42
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.22,
          "priceAvg30d": 34.16
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.1,
          "priceAvg30d": 33.24
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.11,
          "priceAvg30d": 33.12
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.99,
          "priceAvg30d": 32.46
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.11,
          "priceAvg30d": 32.03
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.09,
          "priceAvg30d": 31.92
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 29.98,
          "priceAvg30d": 31.72
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.6,
          "priceAvg30d": 31.46
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.1,
          "priceAvg30d": 30.93
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 29.97,
          "priceAvg30d": 30.8
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 27.32,
          "priceAvg30d": 28.27
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.31,
          "priceAvg30d": 27.78
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.0,
          "priceAvg30d": 26.19
        }
      ],
      "avg": 27.4,
      "max": 37.83,
      "maxBlock": 33,
      "min": 21.21,
      "minBlock": 25,
      "spread3h": 8.13,
      "spreadLowAvg": 21.97,
      "spreadHighAvg": 30.1,
      "avg30d": 28.41,
      "spread30dAvg": 11.13,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.98,
          "priceAvg30d": 20.01
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.29,
          "priceAvg30d": 19.84
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 18.28
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 18.22
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 19.03
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.57,
          "priceAvg30d": 20.27
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.0,
          "priceAvg30d": 20.91
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 25.93,
          "priceAvg30d": 22.15
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.12,
          "priceAvg30d": 22.51
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.12,
          "priceAvg30d": 22.37
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.42,
          "priceAvg30d": 22.38
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.32,
          "priceAvg30d": 21.83
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.93,
          "priceAvg30d": 23.14
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 29.36,
          "priceAvg30d": 24.42
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.19,
          "priceAvg30d": 25.51
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 33.0,
          "priceAvg30d": 23.97
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.09,
          "priceAvg30d": 24.49
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.0,
          "priceAvg30d": 24.85
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.0,
          "priceAvg30d": 24.11
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.25,
          "priceAvg30d": 21.67
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.05,
          "priceAvg30d": 21.09
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.05,
          "priceAvg30d": 20.04
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.02,
          "priceAvg30d": 20.47
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.93,
          "priceAvg30d": 20.44
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.73,
          "priceAvg30d": 17.09
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.03,
          "priceAvg30d": 16.78
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.93,
          "priceAvg30d": 21.12
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.05,
          "priceAvg30d": 22.45
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.25,
          "priceAvg30d": 22.39
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.25,
          "priceAvg30d": 23.93
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.05,
          "priceAvg30d": 24.24
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.61,
          "priceAvg30d": 26.47
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 11.29,
          "priceAvg30d": 27.03
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 22.91,
          "priceAvg30d": 28.32
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.3,
          "priceAvg30d": 28.22
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.2,
          "priceAvg30d": 28.1
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.02,
          "priceAvg30d": 28.17
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.02,
          "priceAvg30d": 27.86
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.02,
          "priceAvg30d": 28.08
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.2,
          "priceAvg30d": 27.14
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.24,
          "priceAvg30d": 28.04
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 26.81,
          "priceAvg30d": 27.02
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.12,
          "priceAvg30d": 28.25
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.34,
          "priceAvg30d": 26.77
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.32,
          "priceAvg30d": 26.41
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 22.63
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 22.22
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.61,
          "priceAvg30d": 16.92
        }
      ],
      "avg": 19.03,
      "max": 33.0,
      "maxBlock": 16,
      "min": 9.03,
      "minBlock": 26,
      "spread3h": 17.61,
      "spreadLowAvg": 9.98,
      "spreadHighAvg": 27.59,
      "avg30d": 23.29,
      "spread30dAvg": 12.03,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.98,
          "priceAvg30d": 20.01
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.29,
          "priceAvg30d": 19.84
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 18.28
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 18.21
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 18.96
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.57,
          "priceAvg30d": 20.25
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.0,
          "priceAvg30d": 20.89
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 25.93,
          "priceAvg30d": 22.13
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.12,
          "priceAvg30d": 22.29
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.12,
          "priceAvg30d": 22.15
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.42,
          "priceAvg30d": 22.16
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.32,
          "priceAvg30d": 21.6
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.93,
          "priceAvg30d": 22.96
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 29.36,
          "priceAvg30d": 24.4
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.19,
          "priceAvg30d": 25.51
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 33.0,
          "priceAvg30d": 23.97
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.09,
          "priceAvg30d": 24.49
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.0,
          "priceAvg30d": 24.85
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.0,
          "priceAvg30d": 24.11
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.25,
          "priceAvg30d": 21.67
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.05,
          "priceAvg30d": 21.09
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.05,
          "priceAvg30d": 20.04
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.02,
          "priceAvg30d": 20.47
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.93,
          "priceAvg30d": 20.44
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.73,
          "priceAvg30d": 17.09
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.03,
          "priceAvg30d": 16.78
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.93,
          "priceAvg30d": 21.12
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.05,
          "priceAvg30d": 22.45
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.25,
          "priceAvg30d": 22.39
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.25,
          "priceAvg30d": 23.93
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.05,
          "priceAvg30d": 24.24
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.61,
          "priceAvg30d": 26.47
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 11.29,
          "priceAvg30d": 27.03
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 22.91,
          "priceAvg30d": 28.32
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.3,
          "priceAvg30d": 28.22
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.2,
          "priceAvg30d": 28.1
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.02,
          "priceAvg30d": 28.17
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.02,
          "priceAvg30d": 27.86
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.02,
          "priceAvg30d": 28.08
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.2,
          "priceAvg30d": 27.14
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.24,
          "priceAvg30d": 28.04
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 26.81,
          "priceAvg30d": 27.02
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.12,
          "priceAvg30d": 28.25
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.34,
          "priceAvg30d": 26.77
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.32,
          "priceAvg30d": 26.41
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 22.63
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 22.22
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.61,
          "priceAvg30d": 16.92
        }
      ],
      "avg": 19.03,
      "max": 33.0,
      "maxBlock": 16,
      "min": 9.03,
      "minBlock": 26,
      "spread3h": 17.61,
      "spreadLowAvg": 9.98,
      "spreadHighAvg": 27.59,
      "avg30d": 23.26,
      "spread30dAvg": 12.03,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.98,
          "priceAvg30d": 18.85
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.29,
          "priceAvg30d": 17.82
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 17.14
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 17.16
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 17.76
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.57,
          "priceAvg30d": 19.04
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.0,
          "priceAvg30d": 19.7
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 25.93,
          "priceAvg30d": 20.47
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.12,
          "priceAvg30d": 20.5
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.12,
          "priceAvg30d": 20.75
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.42,
          "priceAvg30d": 20.74
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.32,
          "priceAvg30d": 20.65
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.93,
          "priceAvg30d": 21.97
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 29.36,
          "priceAvg30d": 23.25
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.19,
          "priceAvg30d": 24.39
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 33.0,
          "priceAvg30d": 23.3
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.09,
          "priceAvg30d": 23.87
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 28.87,
          "priceAvg30d": 21.7
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.29,
          "priceAvg30d": 18.71
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.25,
          "priceAvg30d": 15.19
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.05,
          "priceAvg30d": 13.81
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.05,
          "priceAvg30d": 12.43
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.02,
          "priceAvg30d": 12.12
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.93,
          "priceAvg30d": 12.15
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.73,
          "priceAvg30d": 10.72
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.03,
          "priceAvg30d": 10.55
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.93,
          "priceAvg30d": 12.62
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.05,
          "priceAvg30d": 14.46
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.25,
          "priceAvg30d": 14.39
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.25,
          "priceAvg30d": 16.2
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.05,
          "priceAvg30d": 18.54
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.61,
          "priceAvg30d": 21.97
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 11.29,
          "priceAvg30d": 24.31
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 22.91,
          "priceAvg30d": 26.4
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.3,
          "priceAvg30d": 26.79
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.2,
          "priceAvg30d": 26.72
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.02,
          "priceAvg30d": 26.16
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.02,
          "priceAvg30d": 25.82
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.02,
          "priceAvg30d": 25.72
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.2,
          "priceAvg30d": 25.11
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.24,
          "priceAvg30d": 25.72
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 26.81,
          "priceAvg30d": 25.02
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.12,
          "priceAvg30d": 25.58
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.34,
          "priceAvg30d": 24.11
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.32,
          "priceAvg30d": 23.96
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 20.97
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 20.72
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.61,
          "priceAvg30d": 16.56
        }
      ],
      "avg": 18.64,
      "max": 33.0,
      "maxBlock": 16,
      "min": 9.03,
      "minBlock": 26,
      "spread3h": 15.97,
      "spreadLowAvg": 9.98,
      "spreadHighAvg": 25.95,
      "avg30d": 20.05,
      "spread30dAvg": 14.17,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.98,
          "priceAvg30d": 17.82
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.29,
          "priceAvg30d": 16.79
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.01,
          "priceAvg30d": 16.37
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 16.46
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 17.14
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.57,
          "priceAvg30d": 18.32
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 12.91,
          "priceAvg30d": 19.4
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.0,
          "priceAvg30d": 20.18
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.12,
          "priceAvg30d": 20.36
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.12,
          "priceAvg30d": 20.62
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.42,
          "priceAvg30d": 20.47
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.32,
          "priceAvg30d": 20.2
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.93,
          "priceAvg30d": 20.78
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 29.36,
          "priceAvg30d": 22.55
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.19,
          "priceAvg30d": 23.63
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 33.0,
          "priceAvg30d": 22.65
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.09,
          "priceAvg30d": 23.03
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 28.87,
          "priceAvg30d": 20.81
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.29,
          "priceAvg30d": 16.93
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.53,
          "priceAvg30d": 12.42
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.05,
          "priceAvg30d": 11.56
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 2.5,
          "priceAvg30d": 9.87
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 2.5,
          "priceAvg30d": 9.91
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.41,
          "priceAvg30d": 8.94
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.28,
          "priceAvg30d": 7.89
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 2.5,
          "priceAvg30d": 7.85
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 0.01,
          "priceAvg30d": 10.42
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 2.5,
          "priceAvg30d": 11.54
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 8.13,
          "priceAvg30d": 11.73
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 8.41,
          "priceAvg30d": 13.72
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 8.1,
          "priceAvg30d": 15.64
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 8.45,
          "priceAvg30d": 20.88
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 11.29,
          "priceAvg30d": 24.11
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 22.91,
          "priceAvg30d": 26.4
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.3,
          "priceAvg30d": 26.79
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.2,
          "priceAvg30d": 26.72
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.02,
          "priceAvg30d": 26.16
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.02,
          "priceAvg30d": 25.82
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 12.91,
          "priceAvg30d": 25.72
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 12.17,
          "priceAvg30d": 25.09
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 9.53,
          "priceAvg30d": 25.38
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 12.91,
          "priceAvg30d": 24.88
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.12,
          "priceAvg30d": 25.2
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 12.91,
          "priceAvg30d": 23.6
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 9.53,
          "priceAvg30d": 22.99
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 8.46,
          "priceAvg30d": 19.82
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 8.46,
          "priceAvg30d": 19.71
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 8.41,
          "priceAvg30d": 16.37
        }
      ],
      "avg": 15.3,
      "max": 33.0,
      "maxBlock": 16,
      "min": 0.01,
      "minBlock": 27,
      "spread3h": 19.58,
      "spreadLowAvg": 6.37,
      "spreadHighAvg": 25.95,
      "avg30d": 18.99,
      "spread30dAvg": 15.92,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 12.0,
          "priceAvg30d": 18.53
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.29,
          "priceAvg30d": 17.67
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 17.03
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 17.08
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 17.76
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 17.53,
          "priceAvg30d": 19.04
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.0,
          "priceAvg30d": 19.7
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 25.93,
          "priceAvg30d": 20.47
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.12,
          "priceAvg30d": 20.5
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.12,
          "priceAvg30d": 20.75
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.42,
          "priceAvg30d": 20.74
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.32,
          "priceAvg30d": 20.65
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.93,
          "priceAvg30d": 21.97
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 29.36,
          "priceAvg30d": 23.25
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.19,
          "priceAvg30d": 24.39
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 33.0,
          "priceAvg30d": 23.3
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.09,
          "priceAvg30d": 23.71
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 28.87,
          "priceAvg30d": 21.29
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.29,
          "priceAvg30d": 18.13
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.25,
          "priceAvg30d": 14.93
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.05,
          "priceAvg30d": 13.41
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.05,
          "priceAvg30d": 12.27
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.02,
          "priceAvg30d": 11.76
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.93,
          "priceAvg30d": 11.79
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.73,
          "priceAvg30d": 10.36
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.03,
          "priceAvg30d": 10.22
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.93,
          "priceAvg30d": 12.42
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.05,
          "priceAvg30d": 13.71
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.25,
          "priceAvg30d": 13.78
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.25,
          "priceAvg30d": 15.88
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.05,
          "priceAvg30d": 18.15
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.61,
          "priceAvg30d": 21.96
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 11.29,
          "priceAvg30d": 24.31
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 22.91,
          "priceAvg30d": 26.4
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.3,
          "priceAvg30d": 26.79
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.2,
          "priceAvg30d": 26.72
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.02,
          "priceAvg30d": 26.16
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.02,
          "priceAvg30d": 25.82
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.02,
          "priceAvg30d": 25.72
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.2,
          "priceAvg30d": 25.11
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.24,
          "priceAvg30d": 25.72
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 26.81,
          "priceAvg30d": 25.02
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.12,
          "priceAvg30d": 25.42
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.34,
          "priceAvg30d": 23.87
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.32,
          "priceAvg30d": 23.68
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 20.97
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 20.72
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.61,
          "priceAvg30d": 16.56
        }
      ],
      "avg": 18.45,
      "max": 33.0,
      "maxBlock": 16,
      "min": 9.03,
      "minBlock": 26,
      "spread3h": 15.97,
      "spreadLowAvg": 9.98,
      "spreadHighAvg": 25.95,
      "avg30d": 19.91,
      "spread30dAvg": 14.22,
      "historyDays": 30
    }
  }
};
