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
  "targetDate": "2026-12-09",
  "fetchedAt": "2026-12-09T17:35:12+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 21.2,
        "priceAvg30d": 26.93
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 20.81,
        "priceAvg30d": 26.18
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 23.08,
        "priceAvg30d": 25.76
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 23.04,
        "priceAvg30d": 25.99
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 20.95,
        "priceAvg30d": 26.29
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 22.75,
        "priceAvg30d": 27.29
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 23.04,
        "priceAvg30d": 27.77
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 22.31,
        "priceAvg30d": 28.19
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 22.75,
        "priceAvg30d": 28.5
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 23.04,
        "priceAvg30d": 28.78
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 23.45,
        "priceAvg30d": 29.26
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 23.66,
        "priceAvg30d": 29.65
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 24.16,
        "priceAvg30d": 31.54
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 24.69,
        "priceAvg30d": 32.76
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 25.69,
        "priceAvg30d": 32.75
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 26.42,
        "priceAvg30d": 31.59
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 27.67,
        "priceAvg30d": 30.81
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 28.76,
        "priceAvg30d": 29.54
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 28.6,
        "priceAvg30d": 26.72
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 28.58,
        "priceAvg30d": 23.2
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 28.76,
        "priceAvg30d": 21.46
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 28.62,
        "priceAvg30d": 20.08
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 28.15,
        "priceAvg30d": 19.35
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 27.67,
        "priceAvg30d": 18.43
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 26.48,
        "priceAvg30d": 16.48
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 26.34,
        "priceAvg30d": 16.77
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 28.61,
        "priceAvg30d": 20.77
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 29.82,
        "priceAvg30d": 23.0
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 30.02,
        "priceAvg30d": 24.92
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 29.15,
        "priceAvg30d": 28.02
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 29.4,
        "priceAvg30d": 30.95
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 30.0,
        "priceAvg30d": 34.09
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 29.63,
        "priceAvg30d": 36.49
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 30.0,
        "priceAvg30d": 37.6
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 29.36,
        "priceAvg30d": 37.6
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 29.02,
        "priceAvg30d": 37.16
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 29.29,
        "priceAvg30d": 36.64
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 29.02,
        "priceAvg30d": 36.25
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 29.01,
        "priceAvg30d": 35.69
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 29.03,
        "priceAvg30d": 34.74
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 27.5,
        "priceAvg30d": 34.59
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 27.3,
        "priceAvg30d": 34.05
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 26.66,
        "priceAvg30d": 33.75
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 26.11,
        "priceAvg30d": 32.38
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.88,
        "priceAvg30d": 32.51
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 24.67,
        "priceAvg30d": 30.55
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 24.41,
        "priceAvg30d": 30.09
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 23.84,
        "priceAvg30d": 27.31
      }
    ],
    "avg": 26.43,
    "max": 30.02,
    "maxBlock": 29,
    "min": 20.81,
    "minBlock": 2,
    "spread3h": 7.42,
    "spreadLowAvg": 21.46,
    "spreadHighAvg": 28.89,
    "avg30d": 28.98,
    "spread30dAvg": 18.13,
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
          "price": 40.0,
          "priceAvg30d": 28.13
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.78,
          "priceAvg30d": 24.91
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.34,
          "priceAvg30d": 24.77
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.34,
          "priceAvg30d": 25.22
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.74,
          "priceAvg30d": 25.76
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.02,
          "priceAvg30d": 26.36
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.02,
          "priceAvg30d": 27.03
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 26.02,
          "priceAvg30d": 27.46
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.02,
          "priceAvg30d": 27.59
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.02,
          "priceAvg30d": 28.07
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.02,
          "priceAvg30d": 28.42
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 26.02,
          "priceAvg30d": 29.35
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.78,
          "priceAvg30d": 30.6
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.05,
          "priceAvg30d": 32.54
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.06,
          "priceAvg30d": 29.36
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 27.8,
          "priceAvg30d": 28.02
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 28.32,
          "priceAvg30d": 27.15
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.31,
          "priceAvg30d": 25.51
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.0,
          "priceAvg30d": 23.28
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 29.88,
          "priceAvg30d": 20.2
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 31.03,
          "priceAvg30d": 18.35
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 31.18,
          "priceAvg30d": 17.75
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 31.18,
          "priceAvg30d": 19.14
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 31.2,
          "priceAvg30d": 17.69
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 30.39,
          "priceAvg30d": 17.19
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 26.01,
          "priceAvg30d": 16.63
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 31.18,
          "priceAvg30d": 21.42
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 38.94,
          "priceAvg30d": 25.27
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 38.94,
          "priceAvg30d": 27.3
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 38.94,
          "priceAvg30d": 30.47
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 38.94,
          "priceAvg30d": 31.78
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 35.9,
          "priceAvg30d": 36.31
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.29,
          "priceAvg30d": 37.89
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 31.3,
          "priceAvg30d": 37.95
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.01,
          "priceAvg30d": 38.08
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.53,
          "priceAvg30d": 36.81
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.39,
          "priceAvg30d": 37.11
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.52,
          "priceAvg30d": 35.23
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.91,
          "priceAvg30d": 34.14
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 34.01,
          "priceAvg30d": 32.62
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.99,
          "priceAvg30d": 32.75
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.5,
          "priceAvg30d": 32.18
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.21,
          "priceAvg30d": 32.0
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 28.24,
          "priceAvg30d": 29.67
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.38,
          "priceAvg30d": 29.71
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.11,
          "priceAvg30d": 27.62
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 30.0,
          "priceAvg30d": 28.2
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.22,
          "priceAvg30d": 24.46
        }
      ],
      "avg": 29.62,
      "max": 40.0,
      "maxBlock": 1,
      "min": 22.78,
      "minBlock": 2,
      "spread3h": -2.62,
      "spreadLowAvg": 26.75,
      "spreadHighAvg": 24.12,
      "avg30d": 28.03,
      "spread30dAvg": 17.03,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.04,
          "priceAvg30d": 26.84
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.78,
          "priceAvg30d": 23.95
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.34,
          "priceAvg30d": 24.08
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.28,
          "priceAvg30d": 24.25
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.04,
          "priceAvg30d": 25.33
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.04,
          "priceAvg30d": 26.32
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.66,
          "priceAvg30d": 27.09
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.79,
          "priceAvg30d": 27.83
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.82,
          "priceAvg30d": 27.92
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.04,
          "priceAvg30d": 28.24
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.45,
          "priceAvg30d": 28.9
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.84,
          "priceAvg30d": 29.73
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.42,
          "priceAvg30d": 30.91
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.36,
          "priceAvg30d": 32.27
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.06,
          "priceAvg30d": 29.69
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 27.8,
          "priceAvg30d": 26.8
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 28.32,
          "priceAvg30d": 25.95
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.31,
          "priceAvg30d": 24.42
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.0,
          "priceAvg30d": 21.88
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 29.88,
          "priceAvg30d": 19.25
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 31.03,
          "priceAvg30d": 17.27
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 31.18,
          "priceAvg30d": 15.9
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 31.18,
          "priceAvg30d": 14.9
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 31.2,
          "priceAvg30d": 14.85
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 30.39,
          "priceAvg30d": 14.42
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 25.22,
          "priceAvg30d": 14.79
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 31.18,
          "priceAvg30d": 17.87
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 38.94,
          "priceAvg30d": 20.67
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 38.94,
          "priceAvg30d": 23.11
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 38.94,
          "priceAvg30d": 28.23
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 38.94,
          "priceAvg30d": 30.74
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 35.9,
          "priceAvg30d": 34.71
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.29,
          "priceAvg30d": 36.81
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 31.3,
          "priceAvg30d": 37.34
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.01,
          "priceAvg30d": 37.33
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.53,
          "priceAvg30d": 36.92
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.39,
          "priceAvg30d": 36.22
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.52,
          "priceAvg30d": 35.54
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.91,
          "priceAvg30d": 35.0
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 34.01,
          "priceAvg30d": 33.29
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.99,
          "priceAvg30d": 33.14
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.5,
          "priceAvg30d": 32.25
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.21,
          "priceAvg30d": 31.93
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 28.24,
          "priceAvg30d": 31.1
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.38,
          "priceAvg30d": 29.99
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.11,
          "priceAvg30d": 28.13
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.9,
          "priceAvg30d": 27.18
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.22,
          "priceAvg30d": 24.88
        }
      ],
      "avg": 28.73,
      "max": 38.94,
      "maxBlock": 28,
      "min": 22.78,
      "minBlock": 2,
      "spread3h": 10.14,
      "spreadLowAvg": 23.79,
      "spreadHighAvg": 33.93,
      "avg30d": 27.21,
      "spread30dAvg": 19.49,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.04,
          "priceAvg30d": 28.75
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.04,
          "priceAvg30d": 28.61
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.82,
          "priceAvg30d": 28.21
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.28,
          "priceAvg30d": 28.07
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.04,
          "priceAvg30d": 27.96
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.04,
          "priceAvg30d": 28.12
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.66,
          "priceAvg30d": 28.24
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.79,
          "priceAvg30d": 28.39
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.82,
          "priceAvg30d": 28.57
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.04,
          "priceAvg30d": 28.88
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.45,
          "priceAvg30d": 29.34
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.84,
          "priceAvg30d": 30.39
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.42,
          "priceAvg30d": 32.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.36,
          "priceAvg30d": 34.04
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.06,
          "priceAvg30d": 34.23
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 27.8,
          "priceAvg30d": 33.46
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 28.32,
          "priceAvg30d": 31.59
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.31,
          "priceAvg30d": 31.01
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.0,
          "priceAvg30d": 30.33
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 29.88,
          "priceAvg30d": 28.11
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 31.03,
          "priceAvg30d": 26.82
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 31.18,
          "priceAvg30d": 25.47
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 31.18,
          "priceAvg30d": 24.53
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 31.2,
          "priceAvg30d": 23.74
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 30.53,
          "priceAvg30d": 22.35
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 30.53,
          "priceAvg30d": 23.11
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 38.94,
          "priceAvg30d": 26.12
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 38.94,
          "priceAvg30d": 28.18
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 38.94,
          "priceAvg30d": 29.22
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 38.94,
          "priceAvg30d": 30.94
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 38.94,
          "priceAvg30d": 33.1
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 35.9,
          "priceAvg30d": 37.07
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.29,
          "priceAvg30d": 38.33
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 31.3,
          "priceAvg30d": 39.06
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.01,
          "priceAvg30d": 39.02
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.53,
          "priceAvg30d": 38.31
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.39,
          "priceAvg30d": 37.43
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.52,
          "priceAvg30d": 37.37
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.91,
          "priceAvg30d": 36.97
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 34.01,
          "priceAvg30d": 35.98
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.99,
          "priceAvg30d": 36.02
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.5,
          "priceAvg30d": 35.23
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.21,
          "priceAvg30d": 34.57
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 28.24,
          "priceAvg30d": 33.8
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.38,
          "priceAvg30d": 34.94
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.11,
          "priceAvg30d": 32.62
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.9,
          "priceAvg30d": 31.48
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.22,
          "priceAvg30d": 29.55
        }
      ],
      "avg": 29.02,
      "max": 38.94,
      "maxBlock": 27,
      "min": 22.79,
      "minBlock": 8,
      "spread3h": 11.67,
      "spreadLowAvg": 23.18,
      "spreadHighAvg": 34.85,
      "avg30d": 31.25,
      "spread30dAvg": 13.85,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.04,
          "priceAvg30d": 28.87
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.04,
          "priceAvg30d": 29.04
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.04,
          "priceAvg30d": 29.01
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.04,
          "priceAvg30d": 28.95
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.04,
          "priceAvg30d": 29.23
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.04,
          "priceAvg30d": 29.54
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.62,
          "priceAvg30d": 30.04
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.79,
          "priceAvg30d": 30.39
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.82,
          "priceAvg30d": 30.53
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.04,
          "priceAvg30d": 30.69
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.45,
          "priceAvg30d": 30.89
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.84,
          "priceAvg30d": 31.36
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.26,
          "priceAvg30d": 32.7
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.81,
          "priceAvg30d": 34.12
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.06,
          "priceAvg30d": 34.68
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 27.8,
          "priceAvg30d": 33.86
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 28.32,
          "priceAvg30d": 33.12
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.94,
          "priceAvg30d": 31.78
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.0,
          "priceAvg30d": 30.72
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 29.88,
          "priceAvg30d": 27.52
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 31.03,
          "priceAvg30d": 26.36
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 29.99,
          "priceAvg30d": 25.49
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 29.99,
          "priceAvg30d": 25.26
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 28.6,
          "priceAvg30d": 24.55
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 28.0,
          "priceAvg30d": 22.02
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 28.31,
          "priceAvg30d": 22.69
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 30.01,
          "priceAvg30d": 25.7
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 30.29,
          "priceAvg30d": 27.78
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 30.33,
          "priceAvg30d": 28.93
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 29.99,
          "priceAvg30d": 31.33
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.3,
          "priceAvg30d": 33.62
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 31.03,
          "priceAvg30d": 36.41
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.29,
          "priceAvg30d": 38.19
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 31.3,
          "priceAvg30d": 38.91
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.01,
          "priceAvg30d": 38.84
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.53,
          "priceAvg30d": 38.73
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.39,
          "priceAvg30d": 38.02
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 29.32,
          "priceAvg30d": 37.87
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.59,
          "priceAvg30d": 37.21
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 29.3,
          "priceAvg30d": 36.48
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.3,
          "priceAvg30d": 36.45
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.0,
          "priceAvg30d": 36.23
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.37,
          "priceAvg30d": 35.93
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.76,
          "priceAvg30d": 35.04
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.7,
          "priceAvg30d": 35.14
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.39,
          "priceAvg30d": 32.82
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.26,
          "priceAvg30d": 32.11
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.86,
          "priceAvg30d": 30.24
        }
      ],
      "avg": 27.15,
      "max": 31.3,
      "maxBlock": 34,
      "min": 22.79,
      "minBlock": 8,
      "spread3h": 7.59,
      "spreadLowAvg": 23.17,
      "spreadHighAvg": 30.76,
      "avg30d": 31.78,
      "spread30dAvg": 14.03,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.92,
          "priceAvg30d": 22.31
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 21.65
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.99,
          "priceAvg30d": 21.23
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.99,
          "priceAvg30d": 21.27
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 13.29,
          "priceAvg30d": 22.95
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 16.92,
          "priceAvg30d": 24.78
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 15.09,
          "priceAvg30d": 26.49
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 16.0,
          "priceAvg30d": 27.4
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.82,
          "priceAvg30d": 27.7
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.04,
          "priceAvg30d": 28.33
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.45,
          "priceAvg30d": 28.06
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.48,
          "priceAvg30d": 28.0
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.55,
          "priceAvg30d": 29.24
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.39,
          "priceAvg30d": 30.55
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.55,
          "priceAvg30d": 31.2
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.41,
          "priceAvg30d": 29.96
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.67,
          "priceAvg30d": 29.85
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.57,
          "priceAvg30d": 28.66
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.57,
          "priceAvg30d": 28.16
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 26.48,
          "priceAvg30d": 25.53
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 25.76,
          "priceAvg30d": 23.59
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.67,
          "priceAvg30d": 22.39
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.48,
          "priceAvg30d": 22.77
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.76,
          "priceAvg30d": 22.39
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.28,
          "priceAvg30d": 17.59
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.55,
          "priceAvg30d": 17.87
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.41,
          "priceAvg30d": 23.42
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.66,
          "priceAvg30d": 24.93
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.66,
          "priceAvg30d": 25.36
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.66,
          "priceAvg30d": 28.4
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.41,
          "priceAvg30d": 29.35
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.76,
          "priceAvg30d": 32.14
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.76,
          "priceAvg30d": 33.51
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.03,
          "priceAvg30d": 35.55
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.76,
          "priceAvg30d": 35.78
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.7,
          "priceAvg30d": 35.89
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.66,
          "priceAvg30d": 34.39
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.9,
          "priceAvg30d": 33.84
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.66,
          "priceAvg30d": 33.77
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.0,
          "priceAvg30d": 32.23
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.9,
          "priceAvg30d": 33.53
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.7,
          "priceAvg30d": 31.95
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.7,
          "priceAvg30d": 32.31
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.76,
          "priceAvg30d": 29.83
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.7,
          "priceAvg30d": 30.88
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.39,
          "priceAvg30d": 27.8
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.26,
          "priceAvg30d": 26.98
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.86,
          "priceAvg30d": 21.53
        }
      ],
      "avg": 23.19,
      "max": 27.57,
      "maxBlock": 18,
      "min": 10.99,
      "minBlock": 3,
      "spread3h": 11.57,
      "spreadLowAvg": 13.83,
      "spreadHighAvg": 25.41,
      "avg30d": 27.78,
      "spread30dAvg": 14.63,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.92,
          "priceAvg30d": 22.31
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 21.65
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.99,
          "priceAvg30d": 21.23
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.99,
          "priceAvg30d": 21.26
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 13.29,
          "priceAvg30d": 22.21
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 16.92,
          "priceAvg30d": 24.21
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 15.09,
          "priceAvg30d": 25.38
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 16.0,
          "priceAvg30d": 26.6
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.82,
          "priceAvg30d": 26.68
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.04,
          "priceAvg30d": 26.87
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.45,
          "priceAvg30d": 26.3
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.48,
          "priceAvg30d": 25.91
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.55,
          "priceAvg30d": 27.74
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.39,
          "priceAvg30d": 29.72
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.55,
          "priceAvg30d": 30.63
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.41,
          "priceAvg30d": 29.47
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.67,
          "priceAvg30d": 29.66
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.57,
          "priceAvg30d": 28.66
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.57,
          "priceAvg30d": 28.16
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 26.48,
          "priceAvg30d": 25.53
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 25.76,
          "priceAvg30d": 23.52
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.67,
          "priceAvg30d": 22.28
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.48,
          "priceAvg30d": 22.77
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.76,
          "priceAvg30d": 22.44
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.28,
          "priceAvg30d": 17.51
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.55,
          "priceAvg30d": 17.79
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.41,
          "priceAvg30d": 23.42
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.66,
          "priceAvg30d": 24.82
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.66,
          "priceAvg30d": 25.03
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.66,
          "priceAvg30d": 27.63
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.41,
          "priceAvg30d": 29.29
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.76,
          "priceAvg30d": 32.14
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.76,
          "priceAvg30d": 33.51
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.03,
          "priceAvg30d": 35.55
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.76,
          "priceAvg30d": 35.28
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.7,
          "priceAvg30d": 35.33
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.66,
          "priceAvg30d": 34.38
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.9,
          "priceAvg30d": 33.83
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.66,
          "priceAvg30d": 33.76
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.0,
          "priceAvg30d": 32.23
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.9,
          "priceAvg30d": 33.46
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.7,
          "priceAvg30d": 31.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.7,
          "priceAvg30d": 32.04
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.76,
          "priceAvg30d": 29.83
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.7,
          "priceAvg30d": 29.89
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.39,
          "priceAvg30d": 27.18
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.26,
          "priceAvg30d": 26.65
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.86,
          "priceAvg30d": 21.53
        }
      ],
      "avg": 23.19,
      "max": 27.57,
      "maxBlock": 18,
      "min": 10.99,
      "minBlock": 3,
      "spread3h": 11.57,
      "spreadLowAvg": 13.83,
      "spreadHighAvg": 25.41,
      "avg30d": 27.39,
      "spread30dAvg": 14.23,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.92,
          "priceAvg30d": 22.21
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 21.12
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.99,
          "priceAvg30d": 20.88
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.99,
          "priceAvg30d": 21.08
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 13.29,
          "priceAvg30d": 21.87
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 16.92,
          "priceAvg30d": 23.99
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 15.09,
          "priceAvg30d": 25.38
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 16.0,
          "priceAvg30d": 26.6
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 17.23,
          "priceAvg30d": 26.68
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.1,
          "priceAvg30d": 26.87
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.45,
          "priceAvg30d": 26.3
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.48,
          "priceAvg30d": 25.91
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.48,
          "priceAvg30d": 27.59
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.39,
          "priceAvg30d": 29.72
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.55,
          "priceAvg30d": 30.48
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.41,
          "priceAvg30d": 28.56
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.67,
          "priceAvg30d": 27.66
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.57,
          "priceAvg30d": 24.23
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.57,
          "priceAvg30d": 20.15
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 26.48,
          "priceAvg30d": 16.48
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.23,
          "priceAvg30d": 14.93
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.42,
          "priceAvg30d": 13.71
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 16.92,
          "priceAvg30d": 13.43
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 16.4,
          "priceAvg30d": 13.51
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 15.09,
          "priceAvg30d": 10.59
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.09,
          "priceAvg30d": 10.9
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.23,
          "priceAvg30d": 14.4
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.81,
          "priceAvg30d": 16.26
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.7,
          "priceAvg30d": 17.0
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.66,
          "priceAvg30d": 19.31
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.41,
          "priceAvg30d": 22.96
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.76,
          "priceAvg30d": 27.91
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.76,
          "priceAvg30d": 31.29
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.03,
          "priceAvg30d": 35.01
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.76,
          "priceAvg30d": 35.28
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.7,
          "priceAvg30d": 35.19
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.66,
          "priceAvg30d": 34.24
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.9,
          "priceAvg30d": 33.69
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.66,
          "priceAvg30d": 32.98
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.0,
          "priceAvg30d": 31.95
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.9,
          "priceAvg30d": 32.81
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.7,
          "priceAvg30d": 31.28
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.7,
          "priceAvg30d": 31.67
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.0,
          "priceAvg30d": 29.69
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.7,
          "priceAvg30d": 29.46
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.48,
          "priceAvg30d": 26.55
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.48,
          "priceAvg30d": 26.09
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 17.95,
          "priceAvg30d": 21.53
        }
      ],
      "avg": 21.64,
      "max": 27.57,
      "maxBlock": 18,
      "min": 10.99,
      "minBlock": 3,
      "spread3h": 11.15,
      "spreadLowAvg": 13.83,
      "spreadHighAvg": 24.98,
      "avg30d": 24.74,
      "spread30dAvg": 20.1,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 12.6,
          "priceAvg30d": 21.82
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.53,
          "priceAvg30d": 20.71
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.47,
          "priceAvg30d": 20.43
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.97,
          "priceAvg30d": 20.65
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.32,
          "priceAvg30d": 21.58
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.44,
          "priceAvg30d": 23.6
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 12.6,
          "priceAvg30d": 25.32
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.87,
          "priceAvg30d": 26.57
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 14.09,
          "priceAvg30d": 26.65
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.1,
          "priceAvg30d": 26.75
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.97,
          "priceAvg30d": 26.11
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 12.87,
          "priceAvg30d": 25.75
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 12.87,
          "priceAvg30d": 26.66
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 20.0,
          "priceAvg30d": 29.09
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.55,
          "priceAvg30d": 30.1
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.41,
          "priceAvg30d": 28.4
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.67,
          "priceAvg30d": 27.39
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.57,
          "priceAvg30d": 23.73
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.57,
          "priceAvg30d": 18.86
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 26.48,
          "priceAvg30d": 13.59
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.23,
          "priceAvg30d": 12.45
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.42,
          "priceAvg30d": 10.67
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 16.92,
          "priceAvg30d": 10.85
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 16.4,
          "priceAvg30d": 10.04
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 14.42,
          "priceAvg30d": 7.96
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 12.87,
          "priceAvg30d": 8.39
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.23,
          "priceAvg30d": 12.1
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.81,
          "priceAvg30d": 13.34
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.7,
          "priceAvg30d": 14.5
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.66,
          "priceAvg30d": 17.17
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.41,
          "priceAvg30d": 20.63
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.76,
          "priceAvg30d": 27.05
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.76,
          "priceAvg30d": 31.08
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.03,
          "priceAvg30d": 35.01
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.76,
          "priceAvg30d": 35.28
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.7,
          "priceAvg30d": 35.19
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.66,
          "priceAvg30d": 34.24
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.9,
          "priceAvg30d": 33.69
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.66,
          "priceAvg30d": 32.98
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.0,
          "priceAvg30d": 31.94
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.9,
          "priceAvg30d": 32.47
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.7,
          "priceAvg30d": 30.67
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.7,
          "priceAvg30d": 31.29
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.0,
          "priceAvg30d": 29.45
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.0,
          "priceAvg30d": 29.19
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 12.87,
          "priceAvg30d": 26.15
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 12.87,
          "priceAvg30d": 25.76
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.94,
          "priceAvg30d": 21.53
        }
      ],
      "avg": 19.86,
      "max": 27.57,
      "maxBlock": 18,
      "min": 9.32,
      "minBlock": 5,
      "spread3h": 14.34,
      "spreadLowAvg": 10.65,
      "spreadHighAvg": 24.98,
      "avg30d": 23.85,
      "spread30dAvg": 22.17,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.92,
          "priceAvg30d": 21.42
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 20.3
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.99,
          "priceAvg30d": 19.88
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.99,
          "priceAvg30d": 19.95
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 13.29,
          "priceAvg30d": 20.84
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 16.92,
          "priceAvg30d": 22.92
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 15.09,
          "priceAvg30d": 24.56
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 16.0,
          "priceAvg30d": 25.99
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 17.23,
          "priceAvg30d": 26.43
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.1,
          "priceAvg30d": 26.65
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.45,
          "priceAvg30d": 26.21
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.48,
          "priceAvg30d": 25.88
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.48,
          "priceAvg30d": 27.56
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.39,
          "priceAvg30d": 29.31
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.55,
          "priceAvg30d": 29.92
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.41,
          "priceAvg30d": 28.2
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.67,
          "priceAvg30d": 26.88
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.57,
          "priceAvg30d": 23.28
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.57,
          "priceAvg30d": 19.17
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 26.48,
          "priceAvg30d": 15.46
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.23,
          "priceAvg30d": 14.05
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.42,
          "priceAvg30d": 12.51
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 16.92,
          "priceAvg30d": 11.9
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 16.4,
          "priceAvg30d": 12.16
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 15.09,
          "priceAvg30d": 9.69
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.09,
          "priceAvg30d": 9.76
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.23,
          "priceAvg30d": 13.5
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.81,
          "priceAvg30d": 15.12
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.7,
          "priceAvg30d": 15.86
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.66,
          "priceAvg30d": 18.6
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.41,
          "priceAvg30d": 22.33
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.76,
          "priceAvg30d": 27.35
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.76,
          "priceAvg30d": 31.29
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.03,
          "priceAvg30d": 35.01
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.76,
          "priceAvg30d": 35.12
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.7,
          "priceAvg30d": 35.19
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.66,
          "priceAvg30d": 34.24
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.9,
          "priceAvg30d": 33.69
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.66,
          "priceAvg30d": 32.98
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.0,
          "priceAvg30d": 31.95
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.9,
          "priceAvg30d": 32.81
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.7,
          "priceAvg30d": 31.28
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.7,
          "priceAvg30d": 31.57
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.0,
          "priceAvg30d": 29.36
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.7,
          "priceAvg30d": 29.15
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.48,
          "priceAvg30d": 26.18
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.48,
          "priceAvg30d": 25.07
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 17.95,
          "priceAvg30d": 20.86
        }
      ],
      "avg": 21.64,
      "max": 27.57,
      "maxBlock": 18,
      "min": 10.99,
      "minBlock": 3,
      "spread3h": 11.15,
      "spreadLowAvg": 13.83,
      "spreadHighAvg": 24.98,
      "avg30d": 24.15,
      "spread30dAvg": 21.03,
      "historyDays": 30
    }
  }
};
