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
  "targetDate": "2026-12-01",
  "fetchedAt": "2026-12-01T22:03:54+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 26.56,
        "priceAvg30d": 27.25
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 26.66,
        "priceAvg30d": 26.44
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 26.0,
        "priceAvg30d": 25.85
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 26.27,
        "priceAvg30d": 25.82
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 26.36,
        "priceAvg30d": 26.0
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 27.08,
        "priceAvg30d": 27.0
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 27.53,
        "priceAvg30d": 27.99
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 27.98,
        "priceAvg30d": 28.79
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 27.74,
        "priceAvg30d": 29.16
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 27.93,
        "priceAvg30d": 29.53
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 27.8,
        "priceAvg30d": 30.08
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 28.1,
        "priceAvg30d": 30.46
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 34.68,
        "priceAvg30d": 32.09
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 36.02,
        "priceAvg30d": 32.94
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 36.0,
        "priceAvg30d": 31.88
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 31.35,
        "priceAvg30d": 30.06
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 28.12,
        "priceAvg30d": 28.97
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 26.21,
        "priceAvg30d": 27.06
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 24.17,
        "priceAvg30d": 24.68
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 22.8,
        "priceAvg30d": 21.17
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 13.0,
        "priceAvg30d": 19.92
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 10.95,
        "priceAvg30d": 18.33
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 10.37,
        "priceAvg30d": 17.73
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 10.32,
        "priceAvg30d": 16.8
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 9.62,
        "priceAvg30d": 14.73
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 8.61,
        "priceAvg30d": 15.15
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 10.95,
        "priceAvg30d": 19.91
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 15.0,
        "priceAvg30d": 22.17
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 16.69,
        "priceAvg30d": 24.29
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 23.6,
        "priceAvg30d": 27.47
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 25.48,
        "priceAvg30d": 30.75
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 27.86,
        "priceAvg30d": 34.06
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 31.5,
        "priceAvg30d": 37.14
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 33.12,
        "priceAvg30d": 38.28
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 36.04,
        "priceAvg30d": 38.46
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 34.11,
        "priceAvg30d": 38.1
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 34.1,
        "priceAvg30d": 37.67
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 31.36,
        "priceAvg30d": 37.44
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 29.36,
        "priceAvg30d": 36.81
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 27.98,
        "priceAvg30d": 35.88
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 28.65,
        "priceAvg30d": 35.41
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 28.03,
        "priceAvg30d": 34.94
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 28.02,
        "priceAvg30d": 34.53
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 27.08,
        "priceAvg30d": 33.15
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 26.5,
        "priceAvg30d": 33.38
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 25.7,
        "priceAvg30d": 31.42
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 25.26,
        "priceAvg30d": 30.93
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 24.17,
        "priceAvg30d": 28.06
      }
    ],
    "avg": 25.39,
    "max": 36.04,
    "maxBlock": 35,
    "min": 8.61,
    "minBlock": 26,
    "spread3h": 19.85,
    "spreadLowAvg": 12.16,
    "spreadHighAvg": 32.01,
    "avg30d": 28.88,
    "spread30dAvg": 20.54,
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
          "price": 25.35,
          "priceAvg30d": 26.74
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.35,
          "priceAvg30d": 24.77
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.81,
          "priceAvg30d": 24.38
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.35,
          "priceAvg30d": 24.56
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.35,
          "priceAvg30d": 24.94
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 25.35,
          "priceAvg30d": 25.59
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.57,
          "priceAvg30d": 26.33
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.14,
          "priceAvg30d": 26.64
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.55,
          "priceAvg30d": 26.75
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.93,
          "priceAvg30d": 27.19
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.7,
          "priceAvg30d": 27.65
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 31.36,
          "priceAvg30d": 28.4
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 31.36,
          "priceAvg30d": 29.33
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 35.99,
          "priceAvg30d": 30.65
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 29.7,
          "priceAvg30d": 27.33
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.89,
          "priceAvg30d": 25.84
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.0,
          "priceAvg30d": 24.45
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.45,
          "priceAvg30d": 21.8
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 12.0,
          "priceAvg30d": 20.04
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.11,
          "priceAvg30d": 17.19
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.88,
          "priceAvg30d": 16.23
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 9.88,
          "priceAvg30d": 14.74
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.88,
          "priceAvg30d": 15.35
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.88,
          "priceAvg30d": 14.64
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.62,
          "priceAvg30d": 13.66
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.61,
          "priceAvg30d": 13.96
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.88,
          "priceAvg30d": 17.98
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.87,
          "priceAvg30d": 21.97
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.9,
          "priceAvg30d": 24.02
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.0,
          "priceAvg30d": 26.64
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.0,
          "priceAvg30d": 28.97
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 31.36,
          "priceAvg30d": 32.69
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 32.1,
          "priceAvg30d": 36.26
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.92,
          "priceAvg30d": 36.85
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.0,
          "priceAvg30d": 36.56
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.0,
          "priceAvg30d": 35.62
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.59,
          "priceAvg30d": 35.63
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.5,
          "priceAvg30d": 34.83
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.5,
          "priceAvg30d": 34.08
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.72,
          "priceAvg30d": 32.46
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.0,
          "priceAvg30d": 32.43
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 26.25,
          "priceAvg30d": 31.75
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.02,
          "priceAvg30d": 31.31
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.8,
          "priceAvg30d": 29.64
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.43,
          "priceAvg30d": 28.91
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.78,
          "priceAvg30d": 27.54
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 18.26,
          "priceAvg30d": 27.67
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 17.4,
          "priceAvg30d": 24.04
        }
      ],
      "avg": 22.26,
      "max": 35.99,
      "maxBlock": 14,
      "min": 8.61,
      "minBlock": 26,
      "spread3h": 14.66,
      "spreadLowAvg": 10.17,
      "spreadHighAvg": 24.83,
      "avg30d": 26.4,
      "spread30dAvg": 17.89,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.35,
          "priceAvg30d": 25.93
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.35,
          "priceAvg30d": 23.69
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.81,
          "priceAvg30d": 23.25
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.35,
          "priceAvg30d": 23.35
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.35,
          "priceAvg30d": 24.42
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 25.35,
          "priceAvg30d": 25.52
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.57,
          "priceAvg30d": 26.46
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.14,
          "priceAvg30d": 27.12
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.55,
          "priceAvg30d": 27.25
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.93,
          "priceAvg30d": 27.58
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.7,
          "priceAvg30d": 28.3
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 31.36,
          "priceAvg30d": 28.8
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 31.36,
          "priceAvg30d": 30.06
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 35.99,
          "priceAvg30d": 30.84
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 29.7,
          "priceAvg30d": 27.37
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.89,
          "priceAvg30d": 24.35
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.66,
          "priceAvg30d": 24.39
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.02,
          "priceAvg30d": 21.92
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.66,
          "priceAvg30d": 19.59
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.66,
          "priceAvg30d": 17.49
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.78,
          "priceAvg30d": 15.85
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 9.78,
          "priceAvg30d": 14.49
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.78,
          "priceAvg30d": 13.62
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.78,
          "priceAvg30d": 13.65
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.62,
          "priceAvg30d": 13.22
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.61,
          "priceAvg30d": 13.51
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.78,
          "priceAvg30d": 16.81
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.78,
          "priceAvg30d": 19.58
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.9,
          "priceAvg30d": 21.72
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.0,
          "priceAvg30d": 26.07
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.0,
          "priceAvg30d": 29.12
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 31.36,
          "priceAvg30d": 33.06
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 32.1,
          "priceAvg30d": 36.36
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 33.0,
          "priceAvg30d": 37.41
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.0,
          "priceAvg30d": 37.51
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.0,
          "priceAvg30d": 37.05
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.59,
          "priceAvg30d": 36.48
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.5,
          "priceAvg30d": 35.96
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.5,
          "priceAvg30d": 35.74
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.72,
          "priceAvg30d": 34.19
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.0,
          "priceAvg30d": 34.13
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 26.25,
          "priceAvg30d": 33.06
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.02,
          "priceAvg30d": 32.63
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.8,
          "priceAvg30d": 31.49
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.43,
          "priceAvg30d": 29.75
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.78,
          "priceAvg30d": 28.14
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 18.26,
          "priceAvg30d": 27.31
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 17.4,
          "priceAvg30d": 24.46
        }
      ],
      "avg": 21.92,
      "max": 35.99,
      "maxBlock": 14,
      "min": 8.61,
      "minBlock": 26,
      "spread3h": 14.67,
      "spreadLowAvg": 9.94,
      "spreadHighAvg": 24.61,
      "avg30d": 26.46,
      "spread30dAvg": 21.49,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 28.46,
          "priceAvg30d": 29.93
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 30.18,
          "priceAvg30d": 29.66
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 29.72,
          "priceAvg30d": 29.31
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 28.49,
          "priceAvg30d": 29.1
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 27.93,
          "priceAvg30d": 29.1
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.93,
          "priceAvg30d": 29.25
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.14,
          "priceAvg30d": 29.36
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.14,
          "priceAvg30d": 29.49
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.55,
          "priceAvg30d": 29.68
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.93,
          "priceAvg30d": 30.0
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.7,
          "priceAvg30d": 30.37
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 31.36,
          "priceAvg30d": 31.34
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 35.69,
          "priceAvg30d": 33.33
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 37.52,
          "priceAvg30d": 34.44
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 37.52,
          "priceAvg30d": 34.15
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 35.8,
          "priceAvg30d": 33.19
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.02,
          "priceAvg30d": 30.68
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 26.48,
          "priceAvg30d": 29.9
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.84,
          "priceAvg30d": 29.16
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.0,
          "priceAvg30d": 26.73
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.96,
          "priceAvg30d": 26.23
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 13.88,
          "priceAvg30d": 25.12
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.89,
          "priceAvg30d": 24.48
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.01,
          "priceAvg30d": 24.17
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.62,
          "priceAvg30d": 23.09
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.0,
          "priceAvg30d": 23.79
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.82,
          "priceAvg30d": 26.61
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.73,
          "priceAvg30d": 28.12
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.21,
          "priceAvg30d": 30.01
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.17,
          "priceAvg30d": 31.91
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.86,
          "priceAvg30d": 33.87
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 36.0,
          "priceAvg30d": 37.41
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 32.1,
          "priceAvg30d": 39.1
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.1,
          "priceAvg30d": 40.06
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.33,
          "priceAvg30d": 40.17
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.01,
          "priceAvg30d": 39.32
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.43,
          "priceAvg30d": 38.25
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.4,
          "priceAvg30d": 38.52
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 36.0,
          "priceAvg30d": 38.18
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.95,
          "priceAvg30d": 37.78
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.0,
          "priceAvg30d": 37.2
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.95,
          "priceAvg30d": 36.46
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.86,
          "priceAvg30d": 35.81
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 28.0,
          "priceAvg30d": 34.89
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.54,
          "priceAvg30d": 36.43
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 27.07,
          "priceAvg30d": 34.25
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 26.32,
          "priceAvg30d": 32.8
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.13,
          "priceAvg30d": 30.77
        }
      ],
      "avg": 27.58,
      "max": 37.52,
      "maxBlock": 14,
      "min": 8.62,
      "minBlock": 25,
      "spread3h": 18.29,
      "spreadLowAvg": 14.39,
      "spreadHighAvg": 32.68,
      "avg30d": 31.94,
      "spread30dAvg": 14.65,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 28.46,
          "priceAvg30d": 30.17
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 30.18,
          "priceAvg30d": 30.22
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 29.72,
          "priceAvg30d": 30.0
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 30.18,
          "priceAvg30d": 29.95
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 30.18,
          "priceAvg30d": 30.39
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 30.0,
          "priceAvg30d": 30.74
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 30.0,
          "priceAvg30d": 31.19
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 32.0,
          "priceAvg30d": 31.6
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 30.18,
          "priceAvg30d": 31.82
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 32.01,
          "priceAvg30d": 31.88
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 31.97,
          "priceAvg30d": 32.04
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 32.31,
          "priceAvg30d": 32.43
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 35.69,
          "priceAvg30d": 33.64
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 37.52,
          "priceAvg30d": 34.78
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 37.52,
          "priceAvg30d": 34.41
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 35.9,
          "priceAvg30d": 33.2
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 35.59,
          "priceAvg30d": 31.99
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.3,
          "priceAvg30d": 30.53
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.09,
          "priceAvg30d": 29.1
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 27.74,
          "priceAvg30d": 25.93
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 24.85,
          "priceAvg30d": 25.23
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.57,
          "priceAvg30d": 24.4
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.6,
          "priceAvg30d": 24.16
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 23.6,
          "priceAvg30d": 23.76
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 16.0,
          "priceAvg30d": 21.51
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.58,
          "priceAvg30d": 22.37
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.4,
          "priceAvg30d": 25.25
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.49,
          "priceAvg30d": 27.37
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.98,
          "priceAvg30d": 29.32
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.99,
          "priceAvg30d": 31.5
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.86,
          "priceAvg30d": 33.93
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 36.2,
          "priceAvg30d": 37.12
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 37.08,
          "priceAvg30d": 38.4
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.74,
          "priceAvg30d": 39.03
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.33,
          "priceAvg30d": 39.73
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.47,
          "priceAvg30d": 39.57
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 37.67,
          "priceAvg30d": 38.88
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.98,
          "priceAvg30d": 38.81
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 36.0,
          "priceAvg30d": 38.58
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.95,
          "priceAvg30d": 38.3
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.0,
          "priceAvg30d": 37.47
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 35.65,
          "priceAvg30d": 37.23
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 35.3,
          "priceAvg30d": 36.93
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 28.51,
          "priceAvg30d": 36.21
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.79,
          "priceAvg30d": 36.3
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 27.07,
          "priceAvg30d": 34.25
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 26.32,
          "priceAvg30d": 33.65
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.13,
          "priceAvg30d": 31.84
        }
      ],
      "avg": 30.35,
      "max": 37.67,
      "maxBlock": 37,
      "min": 16.0,
      "minBlock": 25,
      "spread3h": 11.21,
      "spreadLowAvg": 23.71,
      "spreadHighAvg": 34.91,
      "avg30d": 32.23,
      "spread30dAvg": 16.11,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.76,
          "priceAvg30d": 21.22
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.76,
          "priceAvg30d": 20.63
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.85,
          "priceAvg30d": 20.49
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.76,
          "priceAvg30d": 20.64
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.03,
          "priceAvg30d": 21.99
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.94,
          "priceAvg30d": 24.3
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 30.0,
          "priceAvg30d": 26.3
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 32.0,
          "priceAvg30d": 27.1
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 29.34,
          "priceAvg30d": 27.42
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 29.09,
          "priceAvg30d": 28.32
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 27.08,
          "priceAvg30d": 29.0
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 27.08,
          "priceAvg30d": 28.68
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 30.1,
          "priceAvg30d": 28.73
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 37.52,
          "priceAvg30d": 30.08
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 37.52,
          "priceAvg30d": 30.24
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 35.9,
          "priceAvg30d": 28.83
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 35.59,
          "priceAvg30d": 27.95
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.3,
          "priceAvg30d": 26.44
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.09,
          "priceAvg30d": 25.67
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 27.74,
          "priceAvg30d": 23.78
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 24.85,
          "priceAvg30d": 22.69
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.57,
          "priceAvg30d": 21.51
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.6,
          "priceAvg30d": 21.79
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 23.6,
          "priceAvg30d": 20.8
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 16.0,
          "priceAvg30d": 16.23
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.58,
          "priceAvg30d": 17.04
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.4,
          "priceAvg30d": 22.93
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.49,
          "priceAvg30d": 25.11
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.98,
          "priceAvg30d": 26.41
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.99,
          "priceAvg30d": 28.88
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.86,
          "priceAvg30d": 30.31
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 29.09,
          "priceAvg30d": 33.2
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.35,
          "priceAvg30d": 34.16
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.74,
          "priceAvg30d": 36.35
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.33,
          "priceAvg30d": 36.52
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.47,
          "priceAvg30d": 37.07
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.0,
          "priceAvg30d": 35.26
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.35,
          "priceAvg30d": 34.96
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.09,
          "priceAvg30d": 34.57
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.94,
          "priceAvg30d": 33.31
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.36,
          "priceAvg30d": 33.6
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.86,
          "priceAvg30d": 32.34
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.94,
          "priceAvg30d": 32.16
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.3,
          "priceAvg30d": 30.39
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.3,
          "priceAvg30d": 31.9
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.74,
          "priceAvg30d": 28.48
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.36,
          "priceAvg30d": 27.55
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 12.7,
          "priceAvg30d": 22.03
        }
      ],
      "avg": 28.01,
      "max": 37.52,
      "maxBlock": 14,
      "min": 12.7,
      "minBlock": 48,
      "spread3h": 6.65,
      "spreadLowAvg": 25.56,
      "spreadHighAvg": 32.21,
      "avg30d": 27.61,
      "spread30dAvg": 16.83,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.76,
          "priceAvg30d": 21.22
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.76,
          "priceAvg30d": 20.63
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.85,
          "priceAvg30d": 20.49
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.76,
          "priceAvg30d": 20.64
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.03,
          "priceAvg30d": 21.31
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.94,
          "priceAvg30d": 23.74
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 30.0,
          "priceAvg30d": 25.2
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 32.0,
          "priceAvg30d": 26.33
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 29.34,
          "priceAvg30d": 26.42
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 29.09,
          "priceAvg30d": 26.87
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 27.08,
          "priceAvg30d": 26.69
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 27.08,
          "priceAvg30d": 26.24
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 30.1,
          "priceAvg30d": 27.31
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 37.52,
          "priceAvg30d": 29.26
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 37.52,
          "priceAvg30d": 29.67
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 35.9,
          "priceAvg30d": 28.33
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 35.59,
          "priceAvg30d": 27.75
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.3,
          "priceAvg30d": 26.44
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.09,
          "priceAvg30d": 25.67
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 27.74,
          "priceAvg30d": 23.78
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 24.85,
          "priceAvg30d": 22.61
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.57,
          "priceAvg30d": 21.4
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.6,
          "priceAvg30d": 21.79
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 23.6,
          "priceAvg30d": 20.84
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 16.0,
          "priceAvg30d": 16.15
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.58,
          "priceAvg30d": 16.95
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.4,
          "priceAvg30d": 22.93
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.49,
          "priceAvg30d": 25.01
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.98,
          "priceAvg30d": 26.07
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.99,
          "priceAvg30d": 28.12
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.86,
          "priceAvg30d": 30.26
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 29.09,
          "priceAvg30d": 33.2
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.35,
          "priceAvg30d": 34.16
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.74,
          "priceAvg30d": 36.35
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.33,
          "priceAvg30d": 36.02
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.47,
          "priceAvg30d": 36.51
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.0,
          "priceAvg30d": 35.24
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.35,
          "priceAvg30d": 34.94
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.09,
          "priceAvg30d": 34.55
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.94,
          "priceAvg30d": 33.31
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.36,
          "priceAvg30d": 33.52
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.86,
          "priceAvg30d": 32.01
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.94,
          "priceAvg30d": 31.89
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.3,
          "priceAvg30d": 30.39
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.3,
          "priceAvg30d": 30.9
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.74,
          "priceAvg30d": 27.86
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.36,
          "priceAvg30d": 27.23
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 12.7,
          "priceAvg30d": 22.03
        }
      ],
      "avg": 28.01,
      "max": 37.52,
      "maxBlock": 14,
      "min": 12.7,
      "minBlock": 48,
      "spread3h": 6.65,
      "spreadLowAvg": 25.56,
      "spreadHighAvg": 32.21,
      "avg30d": 27.21,
      "spread30dAvg": 16.43,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.76,
          "priceAvg30d": 21.22
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.76,
          "priceAvg30d": 20.55
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.85,
          "priceAvg30d": 20.17
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.76,
          "priceAvg30d": 20.32
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.03,
          "priceAvg30d": 21.31
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.94,
          "priceAvg30d": 23.26
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 30.0,
          "priceAvg30d": 24.99
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 32.0,
          "priceAvg30d": 25.98
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 29.34,
          "priceAvg30d": 26.34
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 29.09,
          "priceAvg30d": 26.83
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 27.08,
          "priceAvg30d": 26.63
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 27.08,
          "priceAvg30d": 26.24
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 30.1,
          "priceAvg30d": 27.27
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 37.52,
          "priceAvg30d": 29.22
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 37.52,
          "priceAvg30d": 28.77
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 35.9,
          "priceAvg30d": 26.72
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 35.59,
          "priceAvg30d": 25.07
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.82,
          "priceAvg30d": 21.3
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.95,
          "priceAvg30d": 18.08
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.59,
          "priceAvg30d": 14.48
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.27,
          "priceAvg30d": 13.13
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.38,
          "priceAvg30d": 11.95
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.05,
          "priceAvg30d": 11.97
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.07,
          "priceAvg30d": 11.94
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.58,
          "priceAvg30d": 9.5
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 7.72,
          "priceAvg30d": 10.1
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.27,
          "priceAvg30d": 12.74
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.03,
          "priceAvg30d": 14.38
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 2.5,
          "priceAvg30d": 15.95
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.03,
          "priceAvg30d": 17.83
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.95,
          "priceAvg30d": 22.61
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.53,
          "priceAvg30d": 26.88
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.87,
          "priceAvg30d": 29.92
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.74,
          "priceAvg30d": 33.98
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.33,
          "priceAvg30d": 34.76
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.47,
          "priceAvg30d": 34.96
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.0,
          "priceAvg30d": 34.14
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.35,
          "priceAvg30d": 33.87
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.09,
          "priceAvg30d": 32.88
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.94,
          "priceAvg30d": 32.28
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.36,
          "priceAvg30d": 32.42
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.86,
          "priceAvg30d": 31.2
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.94,
          "priceAvg30d": 31.29
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.3,
          "priceAvg30d": 29.9
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.3,
          "priceAvg30d": 29.51
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.74,
          "priceAvg30d": 26.68
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.36,
          "priceAvg30d": 26.29
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 12.7,
          "priceAvg30d": 22.03
        }
      ],
      "avg": 23.45,
      "max": 37.52,
      "maxBlock": 14,
      "min": 2.5,
      "minBlock": 29,
      "spread3h": 21.46,
      "spreadLowAvg": 10.76,
      "spreadHighAvg": 32.21,
      "avg30d": 23.95,
      "spread30dAvg": 20.1,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.76,
          "priceAvg30d": 20.99
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.76,
          "priceAvg30d": 20.09
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.85,
          "priceAvg30d": 19.76
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.76,
          "priceAvg30d": 19.93
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.03,
          "priceAvg30d": 20.74
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.94,
          "priceAvg30d": 22.75
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 30.0,
          "priceAvg30d": 24.23
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 32.0,
          "priceAvg30d": 25.85
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 29.34,
          "priceAvg30d": 26.34
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 29.09,
          "priceAvg30d": 26.83
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 27.08,
          "priceAvg30d": 26.63
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 27.08,
          "priceAvg30d": 26.17
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 30.1,
          "priceAvg30d": 26.64
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 37.52,
          "priceAvg30d": 27.88
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 37.52,
          "priceAvg30d": 27.71
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 35.9,
          "priceAvg30d": 26.19
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 35.59,
          "priceAvg30d": 24.67
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.82,
          "priceAvg30d": 21.29
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.95,
          "priceAvg30d": 17.52
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.59,
          "priceAvg30d": 12.74
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.27,
          "priceAvg30d": 11.64
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.38,
          "priceAvg30d": 10.1
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 3.01,
          "priceAvg30d": 10.7
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 2.5,
          "priceAvg30d": 10.24
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 8.22
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.02,
          "priceAvg30d": 8.68
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.27,
          "priceAvg30d": 11.4
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.03,
          "priceAvg30d": 12.25
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 2.5,
          "priceAvg30d": 13.79
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.03,
          "priceAvg30d": 16.1
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.95,
          "priceAvg30d": 20.05
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.53,
          "priceAvg30d": 25.89
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.87,
          "priceAvg30d": 29.43
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.74,
          "priceAvg30d": 33.6
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.33,
          "priceAvg30d": 34.38
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.47,
          "priceAvg30d": 34.85
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.0,
          "priceAvg30d": 33.7
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.35,
          "priceAvg30d": 33.57
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.09,
          "priceAvg30d": 32.31
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.94,
          "priceAvg30d": 31.49
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.36,
          "priceAvg30d": 31.6
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.86,
          "priceAvg30d": 29.6
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.94,
          "priceAvg30d": 30.52
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.3,
          "priceAvg30d": 29.11
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.3,
          "priceAvg30d": 28.41
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.74,
          "priceAvg30d": 25.44
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.36,
          "priceAvg30d": 25.45
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 12.7,
          "priceAvg30d": 21.58
        }
      ],
      "avg": 22.8,
      "max": 37.52,
      "maxBlock": 14,
      "min": 0.01,
      "minBlock": 25,
      "spread3h": 26.34,
      "spreadLowAvg": 5.87,
      "spreadHighAvg": 32.21,
      "avg30d": 23.11,
      "spread30dAvg": 21.68,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.76,
          "priceAvg30d": 20.42
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.76,
          "priceAvg30d": 19.73
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.39,
          "priceAvg30d": 19.29
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.36,
          "priceAvg30d": 19.28
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.03,
          "priceAvg30d": 20.28
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.94,
          "priceAvg30d": 22.18
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 30.0,
          "priceAvg30d": 24.05
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 32.0,
          "priceAvg30d": 25.33
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 29.34,
          "priceAvg30d": 25.9
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 29.09,
          "priceAvg30d": 26.31
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 27.08,
          "priceAvg30d": 26.24
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 27.08,
          "priceAvg30d": 25.9
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 30.1,
          "priceAvg30d": 27.04
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 37.52,
          "priceAvg30d": 28.64
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 37.52,
          "priceAvg30d": 28.14
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 35.9,
          "priceAvg30d": 26.36
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 35.59,
          "priceAvg30d": 24.29
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.82,
          "priceAvg30d": 20.36
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.95,
          "priceAvg30d": 16.93
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.59,
          "priceAvg30d": 13.29
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.27,
          "priceAvg30d": 12.07
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.38,
          "priceAvg30d": 10.58
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.05,
          "priceAvg30d": 10.12
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.07,
          "priceAvg30d": 10.31
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.58,
          "priceAvg30d": 8.36
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 7.72,
          "priceAvg30d": 8.64
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.27,
          "priceAvg30d": 11.44
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.03,
          "priceAvg30d": 12.96
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 2.5,
          "priceAvg30d": 14.59
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.03,
          "priceAvg30d": 17.12
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.95,
          "priceAvg30d": 21.98
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.53,
          "priceAvg30d": 26.32
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.87,
          "priceAvg30d": 29.92
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.74,
          "priceAvg30d": 33.98
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.33,
          "priceAvg30d": 34.6
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.47,
          "priceAvg30d": 34.96
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.0,
          "priceAvg30d": 34.14
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.35,
          "priceAvg30d": 33.87
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.09,
          "priceAvg30d": 32.88
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.94,
          "priceAvg30d": 32.28
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.36,
          "priceAvg30d": 32.42
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.86,
          "priceAvg30d": 31.2
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.94,
          "priceAvg30d": 31.19
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.3,
          "priceAvg30d": 29.57
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.3,
          "priceAvg30d": 29.2
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.74,
          "priceAvg30d": 26.31
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.36,
          "priceAvg30d": 25.27
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 12.7,
          "priceAvg30d": 21.36
        }
      ],
      "avg": 23.32,
      "max": 37.52,
      "maxBlock": 14,
      "min": 2.5,
      "minBlock": 29,
      "spread3h": 21.46,
      "spreadLowAvg": 10.76,
      "spreadHighAvg": 32.21,
      "avg30d": 23.28,
      "spread30dAvg": 20.87,
      "historyDays": 30
    }
  }
};
