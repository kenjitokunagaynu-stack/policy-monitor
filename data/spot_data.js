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
  "targetDate": "2026-12-08",
  "fetchedAt": "2026-12-08T18:01:07+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 23.75,
        "priceAvg30d": 26.83
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 22.89,
        "priceAvg30d": 26.08
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 22.64,
        "priceAvg30d": 25.65
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 22.94,
        "priceAvg30d": 25.92
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 22.89,
        "priceAvg30d": 26.22
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 22.94,
        "priceAvg30d": 27.22
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 23.55,
        "priceAvg30d": 27.74
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 23.95,
        "priceAvg30d": 28.21
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 23.93,
        "priceAvg30d": 28.52
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 23.48,
        "priceAvg30d": 28.82
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 24.03,
        "priceAvg30d": 29.22
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 24.19,
        "priceAvg30d": 29.69
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 24.01,
        "priceAvg30d": 31.59
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 24.2,
        "priceAvg30d": 32.71
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 25.81,
        "priceAvg30d": 32.41
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 25.98,
        "priceAvg30d": 31.08
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 27.46,
        "priceAvg30d": 30.2
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 28.61,
        "priceAvg30d": 28.77
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 28.76,
        "priceAvg30d": 26.04
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 26.96,
        "priceAvg30d": 22.33
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 25.75,
        "priceAvg30d": 20.63
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 24.72,
        "priceAvg30d": 19.26
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 24.2,
        "priceAvg30d": 18.55
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 24.52,
        "priceAvg30d": 17.61
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 23.55,
        "priceAvg30d": 15.7
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 23.08,
        "priceAvg30d": 16.02
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 24.68,
        "priceAvg30d": 19.98
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 25.0,
        "priceAvg30d": 22.25
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 25.23,
        "priceAvg30d": 24.16
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 25.65,
        "priceAvg30d": 27.5
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 25.87,
        "priceAvg30d": 30.51
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 29.29,
        "priceAvg30d": 33.78
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 29.99,
        "priceAvg30d": 36.39
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 31.0,
        "priceAvg30d": 37.51
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 30.1,
        "priceAvg30d": 37.58
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 29.6,
        "priceAvg30d": 37.19
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 27.92,
        "priceAvg30d": 36.71
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 29.03,
        "priceAvg30d": 36.33
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 25.93,
        "priceAvg30d": 35.88
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 25.93,
        "priceAvg30d": 34.91
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 25.76,
        "priceAvg30d": 34.73
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 25.32,
        "priceAvg30d": 34.22
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 25.32,
        "priceAvg30d": 33.9
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 24.61,
        "priceAvg30d": 32.54
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 24.63,
        "priceAvg30d": 32.67
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 23.55,
        "priceAvg30d": 30.73
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 23.11,
        "priceAvg30d": 30.27
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 17.4,
        "priceAvg30d": 27.51
      }
    ],
    "avg": 25.29,
    "max": 31.0,
    "maxBlock": 34,
    "min": 17.4,
    "minBlock": 48,
    "spread3h": 6.07,
    "spreadLowAvg": 22.73,
    "spreadHighAvg": 28.8,
    "avg30d": 28.76,
    "spread30dAvg": 18.93,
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
          "price": 24.72,
          "priceAvg30d": 27.63
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.4,
          "priceAvg30d": 24.46
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.83,
          "priceAvg30d": 24.34
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.34,
          "priceAvg30d": 24.74
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.62,
          "priceAvg30d": 25.27
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.55,
          "priceAvg30d": 25.87
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.72,
          "priceAvg30d": 26.56
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.72,
          "priceAvg30d": 26.98
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.02,
          "priceAvg30d": 27.08
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.02,
          "priceAvg30d": 27.59
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.02,
          "priceAvg30d": 27.9
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 26.02,
          "priceAvg30d": 28.81
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.02,
          "priceAvg30d": 30.12
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.05,
          "priceAvg30d": 32.04
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 31.0,
          "priceAvg30d": 28.51
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 33.76,
          "priceAvg30d": 27.06
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 37.0,
          "priceAvg30d": 25.95
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 41.0,
          "priceAvg30d": 24.18
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 50.0,
          "priceAvg30d": 21.64
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 35.85,
          "priceAvg30d": 19.01
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.31,
          "priceAvg30d": 17.34
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.32,
          "priceAvg30d": 16.81
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 39.66,
          "priceAvg30d": 17.83
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 37.28,
          "priceAvg30d": 16.48
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 32.18,
          "priceAvg30d": 16.15
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 39.91,
          "priceAvg30d": 15.33
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 50.0,
          "priceAvg30d": 19.79
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 50.0,
          "priceAvg30d": 23.93
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 51.0,
          "priceAvg30d": 25.93
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 51.0,
          "priceAvg30d": 29.1
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 29.31,
          "priceAvg30d": 31.15
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 35.25,
          "priceAvg30d": 35.54
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 35.25,
          "priceAvg30d": 37.62
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 35.3,
          "priceAvg30d": 37.67
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 50.0,
          "priceAvg30d": 37.31
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 50.0,
          "priceAvg30d": 36.14
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 35.25,
          "priceAvg30d": 36.89
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.3,
          "priceAvg30d": 35.09
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.0,
          "priceAvg30d": 34.17
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 31.19,
          "priceAvg30d": 32.61
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.25,
          "priceAvg30d": 32.61
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.3,
          "priceAvg30d": 32.27
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.3,
          "priceAvg30d": 32.11
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.39,
          "priceAvg30d": 29.65
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.19,
          "priceAvg30d": 29.73
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.22,
          "priceAvg30d": 27.67
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.97,
          "priceAvg30d": 28.28
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.08,
          "priceAvg30d": 24.59
        }
      ],
      "avg": 32.79,
      "max": 51.0,
      "maxBlock": 29,
      "min": 22.83,
      "minBlock": 3,
      "spread3h": 18.13,
      "spreadLowAvg": 24.45,
      "spreadHighAvg": 42.58,
      "avg30d": 27.41,
      "spread30dAvg": 17.37,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.72,
          "priceAvg30d": 26.32
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.4,
          "priceAvg30d": 23.48
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.83,
          "priceAvg30d": 23.62
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.34,
          "priceAvg30d": 23.74
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.62,
          "priceAvg30d": 24.81
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.55,
          "priceAvg30d": 25.84
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.72,
          "priceAvg30d": 26.62
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.72,
          "priceAvg30d": 27.35
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.72,
          "priceAvg30d": 27.46
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.55,
          "priceAvg30d": 27.81
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.84,
          "priceAvg30d": 28.43
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.38,
          "priceAvg30d": 29.21
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.22,
          "priceAvg30d": 30.46
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.05,
          "priceAvg30d": 31.76
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 31.0,
          "priceAvg30d": 28.84
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 33.76,
          "priceAvg30d": 25.79
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 37.0,
          "priceAvg30d": 24.75
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 41.0,
          "priceAvg30d": 23.06
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 50.0,
          "priceAvg30d": 20.24
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 35.85,
          "priceAvg30d": 18.06
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.31,
          "priceAvg30d": 16.26
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.32,
          "priceAvg30d": 14.96
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.83,
          "priceAvg30d": 14.07
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.88,
          "priceAvg30d": 13.99
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.72,
          "priceAvg30d": 13.6
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.72,
          "priceAvg30d": 13.96
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.74,
          "priceAvg30d": 17.01
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 27.12,
          "priceAvg30d": 19.76
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 27.11,
          "priceAvg30d": 22.24
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 28.46,
          "priceAvg30d": 27.45
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 29.31,
          "priceAvg30d": 30.11
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 35.25,
          "priceAvg30d": 33.94
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 35.25,
          "priceAvg30d": 36.54
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 35.3,
          "priceAvg30d": 37.07
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 35.85,
          "priceAvg30d": 37.04
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.85,
          "priceAvg30d": 36.73
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 35.25,
          "priceAvg30d": 36.08
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.3,
          "priceAvg30d": 35.42
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.0,
          "priceAvg30d": 35.05
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 31.19,
          "priceAvg30d": 33.31
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.25,
          "priceAvg30d": 33.02
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.3,
          "priceAvg30d": 32.36
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.3,
          "priceAvg30d": 32.04
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.39,
          "priceAvg30d": 31.08
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.19,
          "priceAvg30d": 30.01
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.22,
          "priceAvg30d": 28.18
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.97,
          "priceAvg30d": 27.26
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.08,
          "priceAvg30d": 25.02
        }
      ],
      "avg": 29.12,
      "max": 50.0,
      "maxBlock": 19,
      "min": 22.83,
      "minBlock": 3,
      "spread3h": 9.93,
      "spreadLowAvg": 24.45,
      "spreadHighAvg": 34.37,
      "avg30d": 26.69,
      "spread30dAvg": 20.18,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.72,
          "priceAvg30d": 28.91
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.72,
          "priceAvg30d": 28.76
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.31,
          "priceAvg30d": 28.37
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.6,
          "priceAvg30d": 28.19
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.62,
          "priceAvg30d": 28.08
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.55,
          "priceAvg30d": 28.24
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.72,
          "priceAvg30d": 28.39
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.72,
          "priceAvg30d": 28.54
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.72,
          "priceAvg30d": 28.71
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.55,
          "priceAvg30d": 29.03
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.84,
          "priceAvg30d": 29.42
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.38,
          "priceAvg30d": 30.53
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.22,
          "priceAvg30d": 32.59
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.05,
          "priceAvg30d": 34.15
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 31.0,
          "priceAvg30d": 33.97
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 33.76,
          "priceAvg30d": 33.0
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 37.0,
          "priceAvg30d": 30.39
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 41.0,
          "priceAvg30d": 29.96
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 50.0,
          "priceAvg30d": 29.23
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 35.85,
          "priceAvg30d": 27.02
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.31,
          "priceAvg30d": 26.14
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.32,
          "priceAvg30d": 24.7
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.83,
          "priceAvg30d": 23.87
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.88,
          "priceAvg30d": 23.14
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.72,
          "priceAvg30d": 21.83
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.72,
          "priceAvg30d": 22.66
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.74,
          "priceAvg30d": 25.65
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 27.12,
          "priceAvg30d": 27.61
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 27.11,
          "priceAvg30d": 28.66
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 28.46,
          "priceAvg30d": 30.75
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 29.31,
          "priceAvg30d": 32.88
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 35.25,
          "priceAvg30d": 36.88
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 35.25,
          "priceAvg30d": 38.23
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 35.3,
          "priceAvg30d": 39.07
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 35.85,
          "priceAvg30d": 39.36
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.85,
          "priceAvg30d": 38.68
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 35.25,
          "priceAvg30d": 37.64
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.3,
          "priceAvg30d": 37.75
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.0,
          "priceAvg30d": 37.53
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 31.19,
          "priceAvg30d": 36.41
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.25,
          "priceAvg30d": 35.97
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.3,
          "priceAvg30d": 35.44
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.3,
          "priceAvg30d": 34.75
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.39,
          "priceAvg30d": 33.97
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.19,
          "priceAvg30d": 35.15
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.22,
          "priceAvg30d": 32.86
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.97,
          "priceAvg30d": 31.72
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.08,
          "priceAvg30d": 29.83
        }
      ],
      "avg": 29.18,
      "max": 50.0,
      "maxBlock": 19,
      "min": 23.08,
      "minBlock": 48,
      "spread3h": 9.83,
      "spreadLowAvg": 24.55,
      "spreadHighAvg": 34.37,
      "avg30d": 31.14,
      "spread30dAvg": 14.35,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.0,
          "priceAvg30d": 29.07
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.16,
          "priceAvg30d": 29.25
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.26,
          "priceAvg30d": 29.23
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.6,
          "priceAvg30d": 29.16
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.62,
          "priceAvg30d": 29.44
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.55,
          "priceAvg30d": 29.75
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.72,
          "priceAvg30d": 30.25
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.72,
          "priceAvg30d": 30.62
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.72,
          "priceAvg30d": 30.76
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.55,
          "priceAvg30d": 30.93
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.84,
          "priceAvg30d": 31.11
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.38,
          "priceAvg30d": 31.56
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.22,
          "priceAvg30d": 32.91
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.05,
          "priceAvg30d": 34.3
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 31.0,
          "priceAvg30d": 34.59
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 29.94,
          "priceAvg30d": 33.56
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 31.27,
          "priceAvg30d": 32.58
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.59,
          "priceAvg30d": 31.18
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 30.6,
          "priceAvg30d": 30.04
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.3,
          "priceAvg30d": 26.67
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.31,
          "priceAvg30d": 25.45
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.32,
          "priceAvg30d": 24.58
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.66,
          "priceAvg30d": 24.44
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.88,
          "priceAvg30d": 23.69
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.72,
          "priceAvg30d": 21.23
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.72,
          "priceAvg30d": 21.9
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.74,
          "priceAvg30d": 24.93
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 27.12,
          "priceAvg30d": 27.21
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 27.11,
          "priceAvg30d": 28.37
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 28.46,
          "priceAvg30d": 30.85
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 29.31,
          "priceAvg30d": 33.16
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 31.31,
          "priceAvg30d": 36.35
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.6,
          "priceAvg30d": 38.14
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 35.3,
          "priceAvg30d": 38.34
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.59,
          "priceAvg30d": 38.73
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.6,
          "priceAvg30d": 38.68
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.3,
          "priceAvg30d": 37.98
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 31.3,
          "priceAvg30d": 37.9
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.0,
          "priceAvg30d": 37.37
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 31.01,
          "priceAvg30d": 36.65
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 28.6,
          "priceAvg30d": 36.53
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.3,
          "priceAvg30d": 36.37
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.3,
          "priceAvg30d": 36.06
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.39,
          "priceAvg30d": 35.22
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.19,
          "priceAvg30d": 35.34
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.22,
          "priceAvg30d": 33.06
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.97,
          "priceAvg30d": 32.35
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.08,
          "priceAvg30d": 30.51
        }
      ],
      "avg": 27.59,
      "max": 35.3,
      "maxBlock": 34,
      "min": 23.08,
      "minBlock": 48,
      "spread3h": 6.87,
      "spreadLowAvg": 24.25,
      "spreadHighAvg": 31.12,
      "avg30d": 31.63,
      "spread30dAvg": 14.82,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 13.29,
          "priceAvg30d": 22.28
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.99,
          "priceAvg30d": 21.71
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.81,
          "priceAvg30d": 21.3
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.38,
          "priceAvg30d": 21.36
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.01,
          "priceAvg30d": 23.12
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.38,
          "priceAvg30d": 24.86
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.99,
          "priceAvg30d": 26.76
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 13.29,
          "priceAvg30d": 27.7
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 13.29,
          "priceAvg30d": 27.97
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 16.61,
          "priceAvg30d": 28.51
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.55,
          "priceAvg30d": 28.18
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 15.09,
          "priceAvg30d": 28.2
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 13.29,
          "priceAvg30d": 29.53
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.37,
          "priceAvg30d": 30.84
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.01,
          "priceAvg30d": 31.36
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.99,
          "priceAvg30d": 29.97
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 13.29,
          "priceAvg30d": 29.91
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 16.39,
          "priceAvg30d": 28.53
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 15.09,
          "priceAvg30d": 28.0
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 12.7,
          "priceAvg30d": 25.28
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.99,
          "priceAvg30d": 23.32
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.99,
          "priceAvg30d": 22.06
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.66,
          "priceAvg30d": 21.95
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.66,
          "priceAvg30d": 21.53
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.55,
          "priceAvg30d": 16.84
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.02,
          "priceAvg30d": 17.41
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 23.55,
          "priceAvg30d": 22.72
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.41,
          "priceAvg30d": 24.45
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.66,
          "priceAvg30d": 24.85
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.41,
          "priceAvg30d": 28.05
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 16.4,
          "priceAvg30d": 29.21
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.55,
          "priceAvg30d": 31.73
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.17,
          "priceAvg30d": 33.12
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 21.39,
          "priceAvg30d": 35.44
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 21.39,
          "priceAvg30d": 35.82
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 18.55,
          "priceAvg30d": 36.04
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 19.1,
          "priceAvg30d": 34.52
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 18.55,
          "priceAvg30d": 34.0
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.99,
          "priceAvg30d": 34.01
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 12.52,
          "priceAvg30d": 32.57
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.52,
          "priceAvg30d": 33.89
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 12.52,
          "priceAvg30d": 32.29
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 16.61,
          "priceAvg30d": 32.53
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 15.01,
          "priceAvg30d": 30.07
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 13.13,
          "priceAvg30d": 31.2
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 12.52,
          "priceAvg30d": 28.13
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 13.29,
          "priceAvg30d": 27.17
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.79,
          "priceAvg30d": 21.58
        }
      ],
      "avg": 15.87,
      "max": 25.66,
      "maxBlock": 23,
      "min": 9.79,
      "minBlock": 48,
      "spread3h": 2.83,
      "spreadLowAvg": 13.66,
      "spreadHighAvg": 16.48,
      "avg30d": 27.75,
      "spread30dAvg": 15.25,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 13.29,
          "priceAvg30d": 22.28
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.99,
          "priceAvg30d": 21.71
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.81,
          "priceAvg30d": 21.3
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.38,
          "priceAvg30d": 21.34
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.01,
          "priceAvg30d": 22.38
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.38,
          "priceAvg30d": 24.29
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.99,
          "priceAvg30d": 25.65
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 13.29,
          "priceAvg30d": 26.9
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 13.29,
          "priceAvg30d": 26.96
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 16.61,
          "priceAvg30d": 27.05
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.55,
          "priceAvg30d": 26.42
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 15.09,
          "priceAvg30d": 26.11
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 13.29,
          "priceAvg30d": 28.04
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.37,
          "priceAvg30d": 30.01
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.01,
          "priceAvg30d": 30.79
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.99,
          "priceAvg30d": 29.47
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 13.29,
          "priceAvg30d": 29.72
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 16.39,
          "priceAvg30d": 28.53
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 15.09,
          "priceAvg30d": 28.0
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 12.7,
          "priceAvg30d": 25.28
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.99,
          "priceAvg30d": 23.25
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.99,
          "priceAvg30d": 21.95
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.66,
          "priceAvg30d": 21.95
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.66,
          "priceAvg30d": 21.58
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.55,
          "priceAvg30d": 16.76
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.02,
          "priceAvg30d": 17.33
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 23.55,
          "priceAvg30d": 22.72
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.41,
          "priceAvg30d": 24.34
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.66,
          "priceAvg30d": 24.52
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.41,
          "priceAvg30d": 27.28
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 16.4,
          "priceAvg30d": 29.16
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.55,
          "priceAvg30d": 31.73
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.17,
          "priceAvg30d": 33.12
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 21.39,
          "priceAvg30d": 35.44
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 21.39,
          "priceAvg30d": 35.32
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 18.55,
          "priceAvg30d": 35.49
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 19.1,
          "priceAvg30d": 34.51
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 18.55,
          "priceAvg30d": 33.99
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.99,
          "priceAvg30d": 34.0
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 12.52,
          "priceAvg30d": 32.57
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.52,
          "priceAvg30d": 33.81
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 12.52,
          "priceAvg30d": 31.95
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 16.61,
          "priceAvg30d": 32.26
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 15.01,
          "priceAvg30d": 30.07
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 13.13,
          "priceAvg30d": 30.2
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 12.52,
          "priceAvg30d": 27.51
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 13.29,
          "priceAvg30d": 26.84
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.79,
          "priceAvg30d": 21.58
        }
      ],
      "avg": 15.87,
      "max": 25.66,
      "maxBlock": 23,
      "min": 9.79,
      "minBlock": 48,
      "spread3h": 2.83,
      "spreadLowAvg": 13.66,
      "spreadHighAvg": 16.48,
      "avg30d": 27.36,
      "spread30dAvg": 14.85,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 13.29,
          "priceAvg30d": 22.18
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.99,
          "priceAvg30d": 21.18
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.81,
          "priceAvg30d": 20.95
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.38,
          "priceAvg30d": 21.16
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.01,
          "priceAvg30d": 22.04
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.38,
          "priceAvg30d": 24.07
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.99,
          "priceAvg30d": 25.65
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 13.29,
          "priceAvg30d": 26.9
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 13.29,
          "priceAvg30d": 26.96
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 16.61,
          "priceAvg30d": 27.05
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.55,
          "priceAvg30d": 26.42
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 15.09,
          "priceAvg30d": 26.11
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 13.29,
          "priceAvg30d": 27.89
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.37,
          "priceAvg30d": 30.01
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.01,
          "priceAvg30d": 30.64
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.99,
          "priceAvg30d": 28.57
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 13.29,
          "priceAvg30d": 27.58
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 16.39,
          "priceAvg30d": 23.97
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 15.09,
          "priceAvg30d": 19.81
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 12.7,
          "priceAvg30d": 16.23
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.99,
          "priceAvg30d": 14.66
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.99,
          "priceAvg30d": 13.38
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 13.29,
          "priceAvg30d": 13.02
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.29,
          "priceAvg30d": 13.07
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.99,
          "priceAvg30d": 10.26
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.99,
          "priceAvg30d": 10.57
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 13.29,
          "priceAvg30d": 14.04
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 15.09,
          "priceAvg30d": 15.76
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 16.4,
          "priceAvg30d": 16.79
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 16.61,
          "priceAvg30d": 19.1
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 16.4,
          "priceAvg30d": 22.78
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.55,
          "priceAvg30d": 27.5
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.17,
          "priceAvg30d": 30.9
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 21.39,
          "priceAvg30d": 34.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 21.39,
          "priceAvg30d": 35.32
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 18.55,
          "priceAvg30d": 35.34
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 19.1,
          "priceAvg30d": 34.37
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 18.55,
          "priceAvg30d": 33.84
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.99,
          "priceAvg30d": 33.22
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 12.52,
          "priceAvg30d": 32.29
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.52,
          "priceAvg30d": 33.17
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 12.52,
          "priceAvg30d": 31.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 16.61,
          "priceAvg30d": 31.88
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 15.01,
          "priceAvg30d": 29.93
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 13.13,
          "priceAvg30d": 29.72
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 12.52,
          "priceAvg30d": 26.8
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 13.29,
          "priceAvg30d": 26.28
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.79,
          "priceAvg30d": 21.58
        }
      ],
      "avg": 14.24,
      "max": 23.55,
      "maxBlock": 32,
      "min": 9.79,
      "minBlock": 48,
      "spread3h": 5.57,
      "spreadLowAvg": 13.66,
      "spreadHighAvg": 19.23,
      "avg30d": 24.74,
      "spread30dAvg": 20.47,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.11,
          "priceAvg30d": 21.94
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 7.0,
          "priceAvg30d": 20.9
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 7.0,
          "priceAvg30d": 20.62
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 7.0,
          "priceAvg30d": 20.85
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.12,
          "priceAvg30d": 21.78
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.4,
          "priceAvg30d": 23.71
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.23,
          "priceAvg30d": 25.65
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.17,
          "priceAvg30d": 26.9
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.17,
          "priceAvg30d": 26.96
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 12.87,
          "priceAvg30d": 27.05
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.87,
          "priceAvg30d": 26.42
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 12.17,
          "priceAvg30d": 26.04
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.24,
          "priceAvg30d": 27.09
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.37,
          "priceAvg30d": 29.33
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.01,
          "priceAvg30d": 30.18
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.99,
          "priceAvg30d": 28.31
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.67,
          "priceAvg30d": 27.25
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 12.67,
          "priceAvg30d": 23.59
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 8.92,
          "priceAvg30d": 18.73
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.08,
          "priceAvg30d": 13.45
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 8.78,
          "priceAvg30d": 12.26
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 2.9,
          "priceAvg30d": 10.61
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 2.5,
          "priceAvg30d": 10.8
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.01,
          "priceAvg30d": 10.04
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 2.5,
          "priceAvg30d": 7.91
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 2.5,
          "priceAvg30d": 8.35
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 2.5,
          "priceAvg30d": 12.1
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 8.92,
          "priceAvg30d": 13.04
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 12.17,
          "priceAvg30d": 14.1
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 16.61,
          "priceAvg30d": 16.62
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 16.4,
          "priceAvg30d": 20.08
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.55,
          "priceAvg30d": 26.55
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.17,
          "priceAvg30d": 30.6
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 21.39,
          "priceAvg30d": 34.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 21.39,
          "priceAvg30d": 35.32
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 18.55,
          "priceAvg30d": 35.34
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 19.1,
          "priceAvg30d": 34.37
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 18.55,
          "priceAvg30d": 33.84
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.99,
          "priceAvg30d": 33.08
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 12.52,
          "priceAvg30d": 32.27
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.52,
          "priceAvg30d": 32.83
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 12.52,
          "priceAvg30d": 31.01
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 12.17,
          "priceAvg30d": 31.65
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.24,
          "priceAvg30d": 29.88
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 9.24,
          "priceAvg30d": 29.58
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 8.78,
          "priceAvg30d": 26.49
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 9.08,
          "priceAvg30d": 26.09
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.79,
          "priceAvg30d": 21.58
        }
      ],
      "avg": 11.2,
      "max": 23.55,
      "maxBlock": 32,
      "min": 0.01,
      "minBlock": 24,
      "spread3h": 14.91,
      "spreadLowAvg": 3.61,
      "spreadHighAvg": 18.52,
      "avg30d": 23.92,
      "spread30dAvg": 22.38,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 13.29,
          "priceAvg30d": 21.39
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.99,
          "priceAvg30d": 20.37
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.81,
          "priceAvg30d": 19.95
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.38,
          "priceAvg30d": 20.04
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.01,
          "priceAvg30d": 21.01
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.38,
          "priceAvg30d": 23.0
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.99,
          "priceAvg30d": 24.83
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 13.29,
          "priceAvg30d": 26.29
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 13.29,
          "priceAvg30d": 26.7
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 16.61,
          "priceAvg30d": 26.83
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.55,
          "priceAvg30d": 26.33
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 15.09,
          "priceAvg30d": 26.08
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 13.29,
          "priceAvg30d": 27.85
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.37,
          "priceAvg30d": 29.6
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.01,
          "priceAvg30d": 30.08
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.99,
          "priceAvg30d": 28.2
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 13.29,
          "priceAvg30d": 26.8
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 16.39,
          "priceAvg30d": 23.02
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 15.09,
          "priceAvg30d": 18.8
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 12.7,
          "priceAvg30d": 15.04
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.99,
          "priceAvg30d": 13.68
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.99,
          "priceAvg30d": 12.14
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 13.29,
          "priceAvg30d": 11.45
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.29,
          "priceAvg30d": 11.72
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.99,
          "priceAvg30d": 9.32
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.99,
          "priceAvg30d": 9.4
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 13.29,
          "priceAvg30d": 13.05
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 15.09,
          "priceAvg30d": 14.62
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 16.4,
          "priceAvg30d": 15.44
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 16.61,
          "priceAvg30d": 18.39
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 16.4,
          "priceAvg30d": 22.15
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.55,
          "priceAvg30d": 26.94
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.17,
          "priceAvg30d": 30.9
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 21.39,
          "priceAvg30d": 34.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 21.39,
          "priceAvg30d": 35.16
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 18.55,
          "priceAvg30d": 35.34
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 19.1,
          "priceAvg30d": 34.37
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 18.55,
          "priceAvg30d": 33.84
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.99,
          "priceAvg30d": 33.22
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 12.52,
          "priceAvg30d": 32.29
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.52,
          "priceAvg30d": 33.17
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 12.52,
          "priceAvg30d": 31.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 16.61,
          "priceAvg30d": 31.79
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 15.01,
          "priceAvg30d": 29.6
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 13.13,
          "priceAvg30d": 29.41
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 12.52,
          "priceAvg30d": 26.42
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 13.29,
          "priceAvg30d": 25.26
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.79,
          "priceAvg30d": 20.91
        }
      ],
      "avg": 14.24,
      "max": 23.55,
      "maxBlock": 32,
      "min": 9.79,
      "minBlock": 48,
      "spread3h": 5.57,
      "spreadLowAvg": 13.66,
      "spreadHighAvg": 19.23,
      "avg30d": 24.14,
      "spread30dAvg": 21.47,
      "historyDays": 30
    }
  }
};
