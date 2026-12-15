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
  "targetDate": "2026-12-16",
  "fetchedAt": "2026-12-16T02:38:55+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 21.89,
        "priceAvg30d": 25.07
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 22.07,
        "priceAvg30d": 24.46
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 22.07,
        "priceAvg30d": 24.26
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 22.05,
        "priceAvg30d": 24.43
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 21.79,
        "priceAvg30d": 24.57
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 22.3,
        "priceAvg30d": 25.48
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 22.62,
        "priceAvg30d": 25.79
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 22.3,
        "priceAvg30d": 26.17
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 22.8,
        "priceAvg30d": 26.42
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 22.82,
        "priceAvg30d": 26.7
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 23.51,
        "priceAvg30d": 27.24
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 24.14,
        "priceAvg30d": 27.69
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 25.0,
        "priceAvg30d": 29.58
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 26.93,
        "priceAvg30d": 30.88
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 28.03,
        "priceAvg30d": 30.98
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 26.85,
        "priceAvg30d": 30.06
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 26.85,
        "priceAvg30d": 29.63
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 27.29,
        "priceAvg30d": 28.75
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 25.02,
        "priceAvg30d": 26.11
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 23.93,
        "priceAvg30d": 23.28
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 23.21,
        "priceAvg30d": 21.95
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 22.55,
        "priceAvg30d": 20.72
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 21.9,
        "priceAvg30d": 20.02
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 21.1,
        "priceAvg30d": 19.08
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 19.2,
        "priceAvg30d": 17.42
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 20.05,
        "priceAvg30d": 17.44
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 22.05,
        "priceAvg30d": 21.45
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 22.86,
        "priceAvg30d": 23.24
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 23.63,
        "priceAvg30d": 24.33
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 24.78,
        "priceAvg30d": 26.75
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 27.16,
        "priceAvg30d": 29.69
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 29.99,
        "priceAvg30d": 32.7
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 35.0,
        "priceAvg30d": 34.39
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 35.0,
        "priceAvg30d": 35.28
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 33.0,
        "priceAvg30d": 35.32
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 36.0,
        "priceAvg30d": 34.99
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 30.74,
        "priceAvg30d": 34.64
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 30.19,
        "priceAvg30d": 34.36
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 30.21,
        "priceAvg30d": 33.84
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 30.08,
        "priceAvg30d": 33.08
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 30.09,
        "priceAvg30d": 32.83
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 30.0,
        "priceAvg30d": 32.29
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 28.61,
        "priceAvg30d": 31.9
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 27.53,
        "priceAvg30d": 30.59
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.85,
        "priceAvg30d": 30.57
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 24.38,
        "priceAvg30d": 28.72
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 24.25,
        "priceAvg30d": 28.29
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 23.19,
        "priceAvg30d": 25.59
      }
    ],
    "avg": 25.68,
    "max": 36.0,
    "maxBlock": 36,
    "min": 19.2,
    "minBlock": 25,
    "spread3h": 10.6,
    "spreadLowAvg": 21.75,
    "spreadHighAvg": 32.36,
    "avg30d": 27.69,
    "spread30dAvg": 15.81,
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
          "price": 27.66,
          "priceAvg30d": 29.06
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 27.68,
          "priceAvg30d": 23.49
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 27.64,
          "priceAvg30d": 23.43
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 27.07,
          "priceAvg30d": 23.88
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.67,
          "priceAvg30d": 24.61
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.46,
          "priceAvg30d": 25.11
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.59,
          "priceAvg30d": 25.89
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 25.54,
          "priceAvg30d": 26.35
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.36,
          "priceAvg30d": 26.3
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.36,
          "priceAvg30d": 26.78
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.27,
          "priceAvg30d": 27.7
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.27,
          "priceAvg30d": 28.61
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.88,
          "priceAvg30d": 29.53
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 28.61,
          "priceAvg30d": 32.16
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 29.99,
          "priceAvg30d": 28.95
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 42.11,
          "priceAvg30d": 28.05
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 37.43,
          "priceAvg30d": 27.92
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 28.17,
          "priceAvg30d": 26.88
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 28.17,
          "priceAvg30d": 24.91
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.61,
          "priceAvg30d": 22.1
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 24.61,
          "priceAvg30d": 20.71
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.61,
          "priceAvg30d": 20.11
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.61,
          "priceAvg30d": 21.31
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.61,
          "priceAvg30d": 19.93
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 26.63,
          "priceAvg30d": 19.25
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.41,
          "priceAvg30d": 18.49
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.61,
          "priceAvg30d": 23.31
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.69,
          "priceAvg30d": 26.67
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 27.65,
          "priceAvg30d": 27.93
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 50.0,
          "priceAvg30d": 30.73
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 49.3,
          "priceAvg30d": 32.14
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 40.0,
          "priceAvg30d": 37.38
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 40.05,
          "priceAvg30d": 38.43
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 42.4,
          "priceAvg30d": 38.4
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 39.84,
          "priceAvg30d": 38.35
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 39.84,
          "priceAvg30d": 38.06
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.0,
          "priceAvg30d": 36.53
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.0,
          "priceAvg30d": 34.97
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 32.07,
          "priceAvg30d": 33.88
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 32.07,
          "priceAvg30d": 32.29
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 32.01,
          "priceAvg30d": 32.0
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.92,
          "priceAvg30d": 31.11
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 29.98,
          "priceAvg30d": 30.62
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 43.34,
          "priceAvg30d": 29.26
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 32.0,
          "priceAvg30d": 28.34
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.44,
          "priceAvg30d": 26.71
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 40.91,
          "priceAvg30d": 27.26
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 45.0,
          "priceAvg30d": 23.61
        }
      ],
      "avg": 31.17,
      "max": 50.0,
      "maxBlock": 30,
      "min": 11.41,
      "minBlock": 26,
      "spread3h": 8.92,
      "spreadLowAvg": 25.63,
      "spreadHighAvg": 34.55,
      "avg30d": 28.11,
      "spread30dAvg": 15.55,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.63,
          "priceAvg30d": 24.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.69,
          "priceAvg30d": 21.48
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.94,
          "priceAvg30d": 22.02
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.75,
          "priceAvg30d": 22.11
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.1,
          "priceAvg30d": 23.51
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.5,
          "priceAvg30d": 24.39
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.7,
          "priceAvg30d": 25.35
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.27,
          "priceAvg30d": 26.06
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.63,
          "priceAvg30d": 26.03
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.62,
          "priceAvg30d": 26.32
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.25,
          "priceAvg30d": 26.93
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.66,
          "priceAvg30d": 27.72
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.88,
          "priceAvg30d": 28.75
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 28.61,
          "priceAvg30d": 30.31
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 29.99,
          "priceAvg30d": 28.25
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.0,
          "priceAvg30d": 26.62
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.03,
          "priceAvg30d": 26.58
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 26.93,
          "priceAvg30d": 25.43
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 21.79,
          "priceAvg30d": 23.12
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 21.21,
          "priceAvg30d": 20.7
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 13.1,
          "priceAvg30d": 18.59
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.5,
          "priceAvg30d": 17.11
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.78,
          "priceAvg30d": 16.04
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.78,
          "priceAvg30d": 16.06
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.49,
          "priceAvg30d": 15.47
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.62,
          "priceAvg30d": 15.18
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.86,
          "priceAvg30d": 18.14
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 21.79,
          "priceAvg30d": 20.8
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 21.79,
          "priceAvg30d": 23.02
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.64,
          "priceAvg30d": 26.65
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 28.09,
          "priceAvg30d": 29.86
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 38.3,
          "priceAvg30d": 33.21
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 39.84,
          "priceAvg30d": 34.53
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 39.84,
          "priceAvg30d": 35.5
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 39.84,
          "priceAvg30d": 35.0
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 39.84,
          "priceAvg30d": 34.9
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.0,
          "priceAvg30d": 34.28
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.0,
          "priceAvg30d": 33.62
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 32.07,
          "priceAvg30d": 33.33
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 32.07,
          "priceAvg30d": 32.29
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 32.01,
          "priceAvg30d": 31.7
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.92,
          "priceAvg30d": 30.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 29.98,
          "priceAvg30d": 29.76
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 39.5,
          "priceAvg30d": 29.83
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 32.0,
          "priceAvg30d": 28.19
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.44,
          "priceAvg30d": 26.36
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 26.29,
          "priceAvg30d": 25.34
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.9,
          "priceAvg30d": 23.39
        }
      ],
      "avg": 25.95,
      "max": 39.84,
      "maxBlock": 33,
      "min": 9.49,
      "minBlock": 25,
      "spread3h": 23.04,
      "spreadLowAvg": 12.22,
      "spreadHighAvg": 35.26,
      "avg30d": 26.15,
      "spread30dAvg": 16.87,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.63,
          "priceAvg30d": 27.07
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.69,
          "priceAvg30d": 26.91
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.94,
          "priceAvg30d": 26.58
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.75,
          "priceAvg30d": 26.49
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.1,
          "priceAvg30d": 26.34
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.5,
          "priceAvg30d": 26.44
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.7,
          "priceAvg30d": 26.56
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.27,
          "priceAvg30d": 26.63
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.63,
          "priceAvg30d": 26.67
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.62,
          "priceAvg30d": 26.95
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.25,
          "priceAvg30d": 27.36
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.66,
          "priceAvg30d": 28.38
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.88,
          "priceAvg30d": 30.28
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 28.61,
          "priceAvg30d": 32.03
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 29.99,
          "priceAvg30d": 32.32
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.0,
          "priceAvg30d": 32.04
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.03,
          "priceAvg30d": 30.87
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.97,
          "priceAvg30d": 30.16
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.66,
          "priceAvg30d": 29.53
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 25.35,
          "priceAvg30d": 27.39
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 25.0,
          "priceAvg30d": 26.82
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 25.0,
          "priceAvg30d": 25.48
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.68,
          "priceAvg30d": 24.72
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.04,
          "priceAvg30d": 24.28
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.09,
          "priceAvg30d": 22.93
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.09,
          "priceAvg30d": 22.96
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.12,
          "priceAvg30d": 25.86
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.38,
          "priceAvg30d": 27.47
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.81,
          "priceAvg30d": 28.21
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.64,
          "priceAvg30d": 30.05
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 28.09,
          "priceAvg30d": 32.03
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 38.3,
          "priceAvg30d": 35.31
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 39.84,
          "priceAvg30d": 35.78
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 39.84,
          "priceAvg30d": 36.98
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 39.84,
          "priceAvg30d": 36.61
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 39.84,
          "priceAvg30d": 36.29
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.0,
          "priceAvg30d": 35.49
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.0,
          "priceAvg30d": 35.45
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 32.07,
          "priceAvg30d": 35.29
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 32.07,
          "priceAvg30d": 34.92
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 32.01,
          "priceAvg30d": 34.32
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.92,
          "priceAvg30d": 33.59
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 29.98,
          "priceAvg30d": 32.39
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 39.5,
          "priceAvg30d": 32.47
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 32.0,
          "priceAvg30d": 32.97
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.44,
          "priceAvg30d": 30.55
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 26.29,
          "priceAvg30d": 29.6
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.9,
          "priceAvg30d": 27.77
        }
      ],
      "avg": 28.33,
      "max": 39.84,
      "maxBlock": 33,
      "min": 23.1,
      "minBlock": 5,
      "spread3h": 11.62,
      "spreadLowAvg": 23.64,
      "spreadHighAvg": 35.26,
      "avg30d": 29.87,
      "spread30dAvg": 12.45,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.63,
          "priceAvg30d": 26.57
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.69,
          "priceAvg30d": 26.81
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.94,
          "priceAvg30d": 26.94
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.75,
          "priceAvg30d": 26.89
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.1,
          "priceAvg30d": 27.11
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.5,
          "priceAvg30d": 27.46
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.7,
          "priceAvg30d": 27.93
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.27,
          "priceAvg30d": 28.24
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.63,
          "priceAvg30d": 28.32
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.62,
          "priceAvg30d": 28.48
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.25,
          "priceAvg30d": 28.67
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.66,
          "priceAvg30d": 29.02
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.88,
          "priceAvg30d": 30.26
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 28.61,
          "priceAvg30d": 31.82
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 29.99,
          "priceAvg30d": 32.66
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.0,
          "priceAvg30d": 32.19
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.03,
          "priceAvg30d": 31.92
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.97,
          "priceAvg30d": 30.52
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.66,
          "priceAvg30d": 29.21
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 25.29,
          "priceAvg30d": 26.57
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 24.69,
          "priceAvg30d": 25.75
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.51,
          "priceAvg30d": 24.88
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.77,
          "priceAvg30d": 24.57
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 22.22,
          "priceAvg30d": 23.63
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 21.64,
          "priceAvg30d": 21.93
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.81,
          "priceAvg30d": 22.38
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.77,
          "priceAvg30d": 25.02
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.38,
          "priceAvg30d": 26.4
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.81,
          "priceAvg30d": 27.2
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.64,
          "priceAvg30d": 29.57
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 28.09,
          "priceAvg30d": 31.85
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 29.99,
          "priceAvg30d": 34.29
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.18,
          "priceAvg30d": 35.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.2,
          "priceAvg30d": 36.53
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.19,
          "priceAvg30d": 36.61
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.19,
          "priceAvg30d": 36.61
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.19,
          "priceAvg30d": 35.92
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.19,
          "priceAvg30d": 35.86
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.11,
          "priceAvg30d": 35.17
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.08,
          "priceAvg30d": 34.65
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.09,
          "priceAvg30d": 34.35
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.27,
          "priceAvg30d": 34.15
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 29.98,
          "priceAvg30d": 33.77
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.3,
          "priceAvg30d": 32.95
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 29.98,
          "priceAvg30d": 32.96
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.44,
          "priceAvg30d": 30.55
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 26.29,
          "priceAvg30d": 29.89
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.9,
          "priceAvg30d": 28.1
        }
      ],
      "avg": 26.52,
      "max": 30.3,
      "maxBlock": 44,
      "min": 21.64,
      "minBlock": 25,
      "spread3h": 5.93,
      "spreadLowAvg": 22.91,
      "spreadHighAvg": 28.84,
      "avg30d": 29.98,
      "spread30dAvg": 12.94,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.38,
          "priceAvg30d": 22.13
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.85,
          "priceAvg30d": 21.51
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.85,
          "priceAvg30d": 20.44
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.85,
          "priceAvg30d": 20.38
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.85,
          "priceAvg30d": 21.29
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 22.99
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 12.5,
          "priceAvg30d": 24.08
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.27,
          "priceAvg30d": 25.4
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.51,
          "priceAvg30d": 25.8
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 17.57,
          "priceAvg30d": 25.86
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.51,
          "priceAvg30d": 25.67
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.51,
          "priceAvg30d": 25.32
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 15.01,
          "priceAvg30d": 27.12
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.51,
          "priceAvg30d": 28.32
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.38,
          "priceAvg30d": 29.23
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.49,
          "priceAvg30d": 28.06
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 17.64,
          "priceAvg30d": 27.62
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.73,
          "priceAvg30d": 26.82
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 25.73,
          "priceAvg30d": 26.1
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 25.29,
          "priceAvg30d": 23.53
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 24.69,
          "priceAvg30d": 21.93
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.51,
          "priceAvg30d": 21.13
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.77,
          "priceAvg30d": 21.45
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 22.22,
          "priceAvg30d": 21.33
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.38,
          "priceAvg30d": 18.12
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.58,
          "priceAvg30d": 17.74
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.77,
          "priceAvg30d": 22.43
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.38,
          "priceAvg30d": 24.08
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.81,
          "priceAvg30d": 24.54
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.64,
          "priceAvg30d": 27.07
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 26.44,
          "priceAvg30d": 28.16
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 29.99,
          "priceAvg30d": 30.81
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 26.44,
          "priceAvg30d": 31.6
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 28.72,
          "priceAvg30d": 32.46
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.73,
          "priceAvg30d": 32.47
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.73,
          "priceAvg30d": 32.58
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.38,
          "priceAvg30d": 32.36
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.36,
          "priceAvg30d": 32.11
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.63,
          "priceAvg30d": 31.91
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.38,
          "priceAvg30d": 30.92
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.52,
          "priceAvg30d": 31.89
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.36,
          "priceAvg30d": 30.64
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.25,
          "priceAvg30d": 31.07
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.63,
          "priceAvg30d": 29.31
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.36,
          "priceAvg30d": 29.61
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 26.65
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 25.6
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 20.35
        }
      ],
      "avg": 20.67,
      "max": 29.99,
      "maxBlock": 32,
      "min": 9.39,
      "minBlock": 48,
      "spread3h": 10.65,
      "spreadLowAvg": 15.65,
      "spreadHighAvg": 26.3,
      "avg30d": 26.21,
      "spread30dAvg": 13.92,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.38,
          "priceAvg30d": 22.13
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.85,
          "priceAvg30d": 21.51
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.85,
          "priceAvg30d": 20.44
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.85,
          "priceAvg30d": 20.37
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.85,
          "priceAvg30d": 21.22
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 22.98
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 12.5,
          "priceAvg30d": 23.96
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.27,
          "priceAvg30d": 25.38
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.51,
          "priceAvg30d": 25.59
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 17.57,
          "priceAvg30d": 25.64
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.51,
          "priceAvg30d": 25.3
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.51,
          "priceAvg30d": 24.87
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 15.01,
          "priceAvg30d": 26.69
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.51,
          "priceAvg30d": 28.24
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.38,
          "priceAvg30d": 29.18
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.49,
          "priceAvg30d": 28.0
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 17.64,
          "priceAvg30d": 27.62
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.73,
          "priceAvg30d": 26.82
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 25.73,
          "priceAvg30d": 26.1
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 25.29,
          "priceAvg30d": 23.53
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 24.69,
          "priceAvg30d": 21.85
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.51,
          "priceAvg30d": 21.02
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.77,
          "priceAvg30d": 21.45
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 22.22,
          "priceAvg30d": 21.38
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.38,
          "priceAvg30d": 18.12
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.58,
          "priceAvg30d": 17.74
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.77,
          "priceAvg30d": 22.43
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.38,
          "priceAvg30d": 23.98
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.81,
          "priceAvg30d": 24.49
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.64,
          "priceAvg30d": 27.07
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 26.44,
          "priceAvg30d": 28.15
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 29.99,
          "priceAvg30d": 30.81
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 26.44,
          "priceAvg30d": 31.6
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 28.72,
          "priceAvg30d": 32.46
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.73,
          "priceAvg30d": 32.47
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.73,
          "priceAvg30d": 32.58
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.38,
          "priceAvg30d": 32.36
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.36,
          "priceAvg30d": 32.11
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.63,
          "priceAvg30d": 31.9
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.38,
          "priceAvg30d": 30.92
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.52,
          "priceAvg30d": 31.89
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.36,
          "priceAvg30d": 30.64
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.25,
          "priceAvg30d": 31.07
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.63,
          "priceAvg30d": 29.31
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.36,
          "priceAvg30d": 29.31
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 26.39
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 25.6
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 20.35
        }
      ],
      "avg": 20.67,
      "max": 29.99,
      "maxBlock": 32,
      "min": 9.39,
      "minBlock": 48,
      "spread3h": 10.65,
      "spreadLowAvg": 15.65,
      "spreadHighAvg": 26.3,
      "avg30d": 26.15,
      "spread30dAvg": 13.74,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.38,
          "priceAvg30d": 21.36
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.85,
          "priceAvg30d": 20.17
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.85,
          "priceAvg30d": 19.63
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.85,
          "priceAvg30d": 19.74
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.85,
          "priceAvg30d": 20.44
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 22.2
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 23.28
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.6,
          "priceAvg30d": 24.52
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 11.29,
          "priceAvg30d": 24.64
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 24.9
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.6,
          "priceAvg30d": 24.7
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 12.91,
          "priceAvg30d": 24.6
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 13.29,
          "priceAvg30d": 26.05
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.38,
          "priceAvg30d": 27.63
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.81,
          "priceAvg30d": 28.73
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.49,
          "priceAvg30d": 27.44
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 17.64,
          "priceAvg30d": 26.86
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 14.43,
          "priceAvg30d": 24.19
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.85,
          "priceAvg30d": 20.51
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.53,
          "priceAvg30d": 16.67
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.85,
          "priceAvg30d": 14.84
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.29,
          "priceAvg30d": 13.49
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.85,
          "priceAvg30d": 13.08
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.58,
          "priceAvg30d": 13.5
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.38,
          "priceAvg30d": 11.13
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.58,
          "priceAvg30d": 11.25
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.29,
          "priceAvg30d": 14.41
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.29,
          "priceAvg30d": 16.44
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.58,
          "priceAvg30d": 17.15
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.85,
          "priceAvg30d": 19.47
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 11.29,
          "priceAvg30d": 22.9
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 27.48
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 16.38,
          "priceAvg30d": 29.7
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 13.29,
          "priceAvg30d": 31.7
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.09,
          "priceAvg30d": 32.05
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 16.81,
          "priceAvg30d": 31.88
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 15.09,
          "priceAvg30d": 31.24
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.4,
          "priceAvg30d": 31.04
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 13.29,
          "priceAvg30d": 30.85
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.09,
          "priceAvg30d": 29.99
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 13.11,
          "priceAvg30d": 30.53
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 11.29,
          "priceAvg30d": 29.38
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 11.29,
          "priceAvg30d": 29.67
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 11.29,
          "priceAvg30d": 28.03
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 12.6,
          "priceAvg30d": 28.13
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 25.36
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 24.85
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 20.15
        }
      ],
      "avg": 12.41,
      "max": 17.64,
      "maxBlock": 17,
      "min": 9.39,
      "minBlock": 48,
      "spread3h": 2.19,
      "spreadLowAvg": 11.73,
      "spreadHighAvg": 13.91,
      "avg30d": 23.5,
      "spread30dAvg": 17.62,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.38,
          "priceAvg30d": 20.7
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.85,
          "priceAvg30d": 19.36
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.85,
          "priceAvg30d": 18.91
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.85,
          "priceAvg30d": 19.09
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.85,
          "priceAvg30d": 19.83
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 21.49
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 22.97
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.6,
          "priceAvg30d": 24.22
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 11.29,
          "priceAvg30d": 24.5
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 24.78
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.6,
          "priceAvg30d": 24.43
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 12.91,
          "priceAvg30d": 24.15
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 13.29,
          "priceAvg30d": 24.86
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.38,
          "priceAvg30d": 26.93
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.81,
          "priceAvg30d": 27.97
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.49,
          "priceAvg30d": 26.79
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 17.64,
          "priceAvg30d": 26.02
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 14.43,
          "priceAvg30d": 23.31
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.85,
          "priceAvg30d": 18.73
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.53,
          "priceAvg30d": 13.69
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.85,
          "priceAvg30d": 12.5
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.29,
          "priceAvg30d": 10.52
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.85,
          "priceAvg30d": 10.55
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.58,
          "priceAvg30d": 10.15
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.38,
          "priceAvg30d": 8.39
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.58,
          "priceAvg30d": 8.62
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.29,
          "priceAvg30d": 12.26
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.29,
          "priceAvg30d": 13.6
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.58,
          "priceAvg30d": 14.63
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.85,
          "priceAvg30d": 17.24
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 11.29,
          "priceAvg30d": 20.15
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 26.39
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 16.38,
          "priceAvg30d": 29.49
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 13.29,
          "priceAvg30d": 31.7
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.09,
          "priceAvg30d": 32.05
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 16.81,
          "priceAvg30d": 31.88
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 15.09,
          "priceAvg30d": 31.24
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.4,
          "priceAvg30d": 31.04
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 13.29,
          "priceAvg30d": 30.85
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.09,
          "priceAvg30d": 29.98
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 13.11,
          "priceAvg30d": 30.19
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 11.29,
          "priceAvg30d": 29.24
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 11.29,
          "priceAvg30d": 29.29
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 11.29,
          "priceAvg30d": 27.78
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 12.6,
          "priceAvg30d": 27.59
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 24.42
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 24.04
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 20.02
        }
      ],
      "avg": 12.41,
      "max": 17.64,
      "maxBlock": 17,
      "min": 9.39,
      "minBlock": 48,
      "spread3h": 2.19,
      "spreadLowAvg": 11.73,
      "spreadHighAvg": 13.91,
      "avg30d": 22.47,
      "spread30dAvg": 19.82,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.38,
          "priceAvg30d": 21.04
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.85,
          "priceAvg30d": 19.88
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.85,
          "priceAvg30d": 19.23
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.85,
          "priceAvg30d": 19.29
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.85,
          "priceAvg30d": 20.04
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 21.66
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 22.72
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.6,
          "priceAvg30d": 23.9
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 11.29,
          "priceAvg30d": 24.39
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 24.68
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.6,
          "priceAvg30d": 24.61
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 12.91,
          "priceAvg30d": 24.57
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 13.29,
          "priceAvg30d": 26.04
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.38,
          "priceAvg30d": 27.53
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.81,
          "priceAvg30d": 28.55
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.49,
          "priceAvg30d": 27.44
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 17.64,
          "priceAvg30d": 26.66
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 14.43,
          "priceAvg30d": 23.71
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.85,
          "priceAvg30d": 20.19
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.53,
          "priceAvg30d": 16.41
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.85,
          "priceAvg30d": 14.84
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.29,
          "priceAvg30d": 13.2
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.85,
          "priceAvg30d": 12.74
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.58,
          "priceAvg30d": 13.07
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.38,
          "priceAvg30d": 10.77
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.58,
          "priceAvg30d": 10.73
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.29,
          "priceAvg30d": 14.21
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.29,
          "priceAvg30d": 15.74
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.58,
          "priceAvg30d": 16.6
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.85,
          "priceAvg30d": 19.15
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 11.29,
          "priceAvg30d": 22.51
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 27.47
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 16.38,
          "priceAvg30d": 29.7
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 13.29,
          "priceAvg30d": 31.7
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.09,
          "priceAvg30d": 32.05
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 16.81,
          "priceAvg30d": 31.88
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 15.09,
          "priceAvg30d": 31.24
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.4,
          "priceAvg30d": 31.04
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 13.29,
          "priceAvg30d": 30.85
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.09,
          "priceAvg30d": 29.99
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 13.11,
          "priceAvg30d": 30.53
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 11.29,
          "priceAvg30d": 29.38
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 11.29,
          "priceAvg30d": 29.66
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 11.29,
          "priceAvg30d": 27.94
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 12.6,
          "priceAvg30d": 28.13
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 25.24
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 24.11
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 19.73
        }
      ],
      "avg": 12.41,
      "max": 17.64,
      "maxBlock": 17,
      "min": 9.39,
      "minBlock": 48,
      "spread3h": 2.19,
      "spreadLowAvg": 11.73,
      "spreadHighAvg": 13.91,
      "avg30d": 23.27,
      "spread30dAvg": 18.25,
      "historyDays": 30
    }
  }
};
