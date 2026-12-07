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
  "targetDate": "2026-12-07",
  "fetchedAt": "2026-12-07T14:13:13+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 20.81,
        "priceAvg30d": 26.86
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 15.27,
        "priceAvg30d": 26.3
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 15.51,
        "priceAvg30d": 25.85
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 15.27,
        "priceAvg30d": 26.06
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 15.51,
        "priceAvg30d": 26.43
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 20.81,
        "priceAvg30d": 27.34
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 20.95,
        "priceAvg30d": 27.94
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 20.95,
        "priceAvg30d": 28.47
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 20.81,
        "priceAvg30d": 28.81
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 21.2,
        "priceAvg30d": 29.09
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 20.95,
        "priceAvg30d": 29.51
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 22.8,
        "priceAvg30d": 29.91
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 23.48,
        "priceAvg30d": 31.79
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 24.25,
        "priceAvg30d": 32.8
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 25.5,
        "priceAvg30d": 32.23
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 26.93,
        "priceAvg30d": 30.59
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 28.76,
        "priceAvg30d": 29.65
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 36.0,
        "priceAvg30d": 27.94
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 36.0,
        "priceAvg30d": 25.2
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 31.19,
        "priceAvg30d": 21.49
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 30.61,
        "priceAvg30d": 19.7
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 30.29,
        "priceAvg30d": 18.26
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 30.59,
        "priceAvg30d": 17.53
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 28.76,
        "priceAvg30d": 16.65
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 27.67,
        "priceAvg30d": 14.78
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 27.57,
        "priceAvg30d": 15.1
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 31.19,
        "priceAvg30d": 19.01
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 35.0,
        "priceAvg30d": 21.37
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 31.59,
        "priceAvg30d": 23.32
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 31.58,
        "priceAvg30d": 26.78
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 31.63,
        "priceAvg30d": 29.86
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 36.22,
        "priceAvg30d": 33.24
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 34.5,
        "priceAvg30d": 36.16
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 31.42,
        "priceAvg30d": 37.44
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 30.99,
        "priceAvg30d": 37.53
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 31.0,
        "priceAvg30d": 37.14
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 28.76,
        "priceAvg30d": 36.71
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 26.61,
        "priceAvg30d": 36.39
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 27.57,
        "priceAvg30d": 35.91
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 27.39,
        "priceAvg30d": 34.94
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 27.98,
        "priceAvg30d": 34.73
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 27.98,
        "priceAvg30d": 34.24
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 27.1,
        "priceAvg30d": 33.96
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 26.28,
        "priceAvg30d": 32.61
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.54,
        "priceAvg30d": 32.81
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 24.39,
        "priceAvg30d": 30.89
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 24.14,
        "priceAvg30d": 30.44
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 23.14,
        "priceAvg30d": 27.51
      }
    ],
    "avg": 26.68,
    "max": 36.22,
    "maxBlock": 32,
    "min": 15.27,
    "minBlock": 2,
    "spread3h": 15.03,
    "spreadLowAvg": 16.92,
    "spreadHighAvg": 31.95,
    "avg30d": 28.53,
    "spread30dAvg": 19.34,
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
          "price": 23.62,
          "priceAvg30d": 27.19
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.44,
          "priceAvg30d": 24.01
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.44,
          "priceAvg30d": 23.9
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.15,
          "priceAvg30d": 24.3
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.0,
          "priceAvg30d": 24.83
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.37,
          "priceAvg30d": 25.45
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.7,
          "priceAvg30d": 26.13
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.03,
          "priceAvg30d": 26.59
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.07,
          "priceAvg30d": 26.69
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.41,
          "priceAvg30d": 27.18
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.86,
          "priceAvg30d": 27.65
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.0,
          "priceAvg30d": 28.38
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.17,
          "priceAvg30d": 29.64
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 40.0,
          "priceAvg30d": 31.03
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 28.28,
          "priceAvg30d": 27.89
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 31.19,
          "priceAvg30d": 26.35
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 35.81,
          "priceAvg30d": 24.84
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 44.18,
          "priceAvg30d": 22.79
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 40.5,
          "priceAvg30d": 20.33
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 38.49,
          "priceAvg30d": 17.76
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 26.86,
          "priceAvg30d": 16.53
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 26.71,
          "priceAvg30d": 16.0
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 32.84,
          "priceAvg30d": 16.87
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.89,
          "priceAvg30d": 15.72
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.79,
          "priceAvg30d": 15.44
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.34,
          "priceAvg30d": 14.6
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 38.49,
          "priceAvg30d": 18.6
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 40.5,
          "priceAvg30d": 22.91
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 38.49,
          "priceAvg30d": 24.97
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 38.49,
          "priceAvg30d": 28.15
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 38.49,
          "priceAvg30d": 30.24
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 39.04,
          "priceAvg30d": 34.62
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 50.0,
          "priceAvg30d": 36.56
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 50.0,
          "priceAvg30d": 36.76
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 50.0,
          "priceAvg30d": 36.4
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.81,
          "priceAvg30d": 35.7
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 54.99,
          "priceAvg30d": 35.89
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 54.99,
          "priceAvg30d": 34.0
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 54.99,
          "priceAvg30d": 33.09
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 50.01,
          "priceAvg30d": 31.49
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 51.0,
          "priceAvg30d": 31.65
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 31.02,
          "priceAvg30d": 31.68
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.59,
          "priceAvg30d": 31.57
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.31,
          "priceAvg30d": 29.01
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 28.12,
          "priceAvg30d": 29.12
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.67,
          "priceAvg30d": 27.11
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.66,
          "priceAvg30d": 27.77
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.05,
          "priceAvg30d": 24.09
        }
      ],
      "avg": 33.41,
      "max": 54.99,
      "maxBlock": 37,
      "min": 22.86,
      "minBlock": 11,
      "spread3h": 23.02,
      "spreadLowAvg": 26.28,
      "spreadHighAvg": 49.3,
      "avg30d": 26.66,
      "spread30dAvg": 17.2,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.62,
          "priceAvg30d": 25.88
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.44,
          "priceAvg30d": 23.03
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.44,
          "priceAvg30d": 23.19
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.15,
          "priceAvg30d": 23.3
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.0,
          "priceAvg30d": 24.38
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.37,
          "priceAvg30d": 25.41
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.38,
          "priceAvg30d": 26.2
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.03,
          "priceAvg30d": 26.95
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.07,
          "priceAvg30d": 27.07
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.41,
          "priceAvg30d": 27.41
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.86,
          "priceAvg30d": 28.17
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.0,
          "priceAvg30d": 28.79
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.17,
          "priceAvg30d": 29.98
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.66,
          "priceAvg30d": 31.23
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 28.28,
          "priceAvg30d": 28.07
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 31.19,
          "priceAvg30d": 24.87
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 35.81,
          "priceAvg30d": 23.59
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 44.18,
          "priceAvg30d": 21.59
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 40.5,
          "priceAvg30d": 18.93
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 38.49,
          "priceAvg30d": 16.81
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 38.49,
          "priceAvg30d": 15.06
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 38.49,
          "priceAvg30d": 13.76
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 40.39,
          "priceAvg30d": 12.86
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 38.49,
          "priceAvg30d": 12.81
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 31.19,
          "priceAvg30d": 12.64
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 30.34,
          "priceAvg30d": 13.04
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 38.49,
          "priceAvg30d": 15.81
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 40.5,
          "priceAvg30d": 18.45
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 38.49,
          "priceAvg30d": 20.99
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 38.49,
          "priceAvg30d": 26.2
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 38.49,
          "priceAvg30d": 28.92
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 38.49,
          "priceAvg30d": 32.96
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 35.81,
          "priceAvg30d": 35.95
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 31.61,
          "priceAvg30d": 36.77
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.9,
          "priceAvg30d": 36.73
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.81,
          "priceAvg30d": 36.28
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.97,
          "priceAvg30d": 35.88
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 29.31,
          "priceAvg30d": 35.19
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.63,
          "priceAvg30d": 34.82
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.61,
          "priceAvg30d": 32.89
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.23,
          "priceAvg30d": 32.76
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 31.02,
          "priceAvg30d": 31.77
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.59,
          "priceAvg30d": 31.5
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.31,
          "priceAvg30d": 30.46
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 28.12,
          "priceAvg30d": 29.41
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.67,
          "priceAvg30d": 27.59
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.66,
          "priceAvg30d": 26.75
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.05,
          "priceAvg30d": 24.41
        }
      ],
      "avg": 30.79,
      "max": 44.18,
      "maxBlock": 18,
      "min": 22.86,
      "minBlock": 11,
      "spread3h": 11.57,
      "spreadLowAvg": 23.89,
      "spreadHighAvg": 35.46,
      "avg30d": 25.99,
      "spread30dAvg": 20.43,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.62,
          "priceAvg30d": 29.09
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.44,
          "priceAvg30d": 28.92
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.44,
          "priceAvg30d": 28.47
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.15,
          "priceAvg30d": 28.14
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.0,
          "priceAvg30d": 28.21
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.37,
          "priceAvg30d": 28.4
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.38,
          "priceAvg30d": 28.52
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.03,
          "priceAvg30d": 28.71
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.07,
          "priceAvg30d": 28.88
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.41,
          "priceAvg30d": 29.21
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.86,
          "priceAvg30d": 29.64
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.0,
          "priceAvg30d": 30.71
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.17,
          "priceAvg30d": 32.77
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.66,
          "priceAvg30d": 34.27
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 28.28,
          "priceAvg30d": 33.96
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 31.19,
          "priceAvg30d": 32.88
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 35.81,
          "priceAvg30d": 29.92
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 44.18,
          "priceAvg30d": 29.13
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 40.5,
          "priceAvg30d": 28.6
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 38.49,
          "priceAvg30d": 26.15
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 38.49,
          "priceAvg30d": 25.24
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 38.49,
          "priceAvg30d": 23.78
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 40.39,
          "priceAvg30d": 22.85
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 38.49,
          "priceAvg30d": 22.2
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 38.49,
          "priceAvg30d": 20.88
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 38.49,
          "priceAvg30d": 21.72
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 38.49,
          "priceAvg30d": 24.76
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 40.5,
          "priceAvg30d": 26.74
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 38.49,
          "priceAvg30d": 27.87
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 38.49,
          "priceAvg30d": 30.18
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 38.49,
          "priceAvg30d": 32.29
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 38.49,
          "priceAvg30d": 36.57
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 35.81,
          "priceAvg30d": 38.07
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 31.61,
          "priceAvg30d": 39.1
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.9,
          "priceAvg30d": 39.33
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.81,
          "priceAvg30d": 38.51
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.97,
          "priceAvg30d": 37.61
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 29.31,
          "priceAvg30d": 37.77
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.63,
          "priceAvg30d": 37.54
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.61,
          "priceAvg30d": 36.45
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.23,
          "priceAvg30d": 35.95
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 31.02,
          "priceAvg30d": 35.43
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.59,
          "priceAvg30d": 34.82
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.31,
          "priceAvg30d": 33.99
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 28.12,
          "priceAvg30d": 35.29
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.67,
          "priceAvg30d": 33.04
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.66,
          "priceAvg30d": 31.93
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.05,
          "priceAvg30d": 29.98
        }
      ],
      "avg": 31.11,
      "max": 44.18,
      "maxBlock": 18,
      "min": 22.86,
      "minBlock": 11,
      "spread3h": 11.57,
      "spreadLowAvg": 23.89,
      "spreadHighAvg": 35.46,
      "avg30d": 30.93,
      "spread30dAvg": 14.62,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.62,
          "priceAvg30d": 29.31
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.44,
          "priceAvg30d": 29.51
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.44,
          "priceAvg30d": 29.49
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.15,
          "priceAvg30d": 29.42
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.0,
          "priceAvg30d": 29.71
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.37,
          "priceAvg30d": 30.01
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.38,
          "priceAvg30d": 30.52
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.03,
          "priceAvg30d": 30.92
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.07,
          "priceAvg30d": 31.07
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.41,
          "priceAvg30d": 31.21
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.5,
          "priceAvg30d": 31.4
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.0,
          "priceAvg30d": 31.82
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.17,
          "priceAvg30d": 33.16
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.66,
          "priceAvg30d": 34.5
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 28.28,
          "priceAvg30d": 34.66
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 31.19,
          "priceAvg30d": 33.46
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 31.59,
          "priceAvg30d": 32.19
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 37.19,
          "priceAvg30d": 30.59
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 37.23,
          "priceAvg30d": 29.44
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 37.2,
          "priceAvg30d": 25.85
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 37.03,
          "priceAvg30d": 24.62
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 36.63,
          "priceAvg30d": 23.73
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 36.18,
          "priceAvg30d": 23.56
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 32.1,
          "priceAvg30d": 22.97
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 30.27,
          "priceAvg30d": 20.55
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 30.31,
          "priceAvg30d": 21.23
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 32.1,
          "priceAvg30d": 24.25
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 35.97,
          "priceAvg30d": 26.48
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 31.59,
          "priceAvg30d": 27.79
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 31.58,
          "priceAvg30d": 30.3
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 31.58,
          "priceAvg30d": 32.79
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 31.62,
          "priceAvg30d": 36.23
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 35.81,
          "priceAvg30d": 37.95
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 31.61,
          "priceAvg30d": 38.45
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.6,
          "priceAvg30d": 38.89
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.6,
          "priceAvg30d": 38.79
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.97,
          "priceAvg30d": 37.95
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 29.31,
          "priceAvg30d": 37.91
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.63,
          "priceAvg30d": 37.38
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.61,
          "priceAvg30d": 36.7
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.23,
          "priceAvg30d": 36.52
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 31.02,
          "priceAvg30d": 36.41
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.59,
          "priceAvg30d": 36.17
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.31,
          "priceAvg30d": 35.25
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 28.12,
          "priceAvg30d": 35.48
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.67,
          "priceAvg30d": 33.24
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.66,
          "priceAvg30d": 32.58
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.05,
          "priceAvg30d": 30.76
        }
      ],
      "avg": 29.26,
      "max": 37.23,
      "maxBlock": 19,
      "min": 23.0,
      "minBlock": 5,
      "spread3h": 11.84,
      "spreadLowAvg": 23.3,
      "spreadHighAvg": 35.14,
      "avg30d": 31.52,
      "spread30dAvg": 15.09,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.48,
          "priceAvg30d": 22.35
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 8.99,
          "priceAvg30d": 21.99
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.38,
          "priceAvg30d": 21.73
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.48,
          "priceAvg30d": 21.78
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.48,
          "priceAvg30d": 23.32
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.5,
          "priceAvg30d": 25.38
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.79,
          "priceAvg30d": 27.49
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.79,
          "priceAvg30d": 28.44
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.8,
          "priceAvg30d": 28.72
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.38,
          "priceAvg30d": 29.23
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.68,
          "priceAvg30d": 28.93
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.27,
          "priceAvg30d": 28.91
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.55,
          "priceAvg30d": 29.8
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.27,
          "priceAvg30d": 31.55
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 9.68,
          "priceAvg30d": 32.05
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.27,
          "priceAvg30d": 30.56
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.48,
          "priceAvg30d": 29.8
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.67,
          "priceAvg30d": 28.35
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.41,
          "priceAvg30d": 27.83
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 23.55,
          "priceAvg30d": 24.91
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.42,
          "priceAvg30d": 23.19
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 15.01,
          "priceAvg30d": 21.92
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.67,
          "priceAvg30d": 21.46
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.39,
          "priceAvg30d": 21.07
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 21.06,
          "priceAvg30d": 16.47
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.53,
          "priceAvg30d": 17.04
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.76,
          "priceAvg30d": 22.25
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.28,
          "priceAvg30d": 24.04
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.48,
          "priceAvg30d": 24.45
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.51,
          "priceAvg30d": 27.66
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.7,
          "priceAvg30d": 29.05
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.87,
          "priceAvg30d": 31.77
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.76,
          "priceAvg30d": 33.26
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.66,
          "priceAvg30d": 35.76
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.83,
          "priceAvg30d": 36.23
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.55,
          "priceAvg30d": 36.42
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 16.0,
          "priceAvg30d": 34.99
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.0,
          "priceAvg30d": 34.49
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 16.92,
          "priceAvg30d": 34.45
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.01,
          "priceAvg30d": 33.07
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 18.55,
          "priceAvg30d": 34.26
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.09,
          "priceAvg30d": 32.87
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.67,
          "priceAvg30d": 32.77
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 15.99,
          "priceAvg30d": 30.38
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 15.99,
          "priceAvg30d": 31.75
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.27,
          "priceAvg30d": 28.86
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 27.83
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 8.82,
          "priceAvg30d": 21.71
        }
      ],
      "avg": 17.25,
      "max": 26.87,
      "maxBlock": 32,
      "min": 8.82,
      "minBlock": 48,
      "spread3h": 13.72,
      "spreadLowAvg": 11.94,
      "spreadHighAvg": 25.66,
      "avg30d": 27.97,
      "spread30dAvg": 15.46,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.48,
          "priceAvg30d": 22.35
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 8.99,
          "priceAvg30d": 21.99
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.38,
          "priceAvg30d": 21.73
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.48,
          "priceAvg30d": 21.77
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.48,
          "priceAvg30d": 22.58
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.5,
          "priceAvg30d": 24.81
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.79,
          "priceAvg30d": 26.37
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.79,
          "priceAvg30d": 27.65
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.8,
          "priceAvg30d": 27.71
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.38,
          "priceAvg30d": 27.77
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.68,
          "priceAvg30d": 27.16
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.27,
          "priceAvg30d": 26.83
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.55,
          "priceAvg30d": 28.3
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.27,
          "priceAvg30d": 30.72
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 9.68,
          "priceAvg30d": 31.48
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.27,
          "priceAvg30d": 30.07
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.48,
          "priceAvg30d": 29.6
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.67,
          "priceAvg30d": 28.35
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.41,
          "priceAvg30d": 27.83
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 23.55,
          "priceAvg30d": 24.91
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.42,
          "priceAvg30d": 23.11
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 15.01,
          "priceAvg30d": 21.82
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.67,
          "priceAvg30d": 21.46
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.39,
          "priceAvg30d": 21.11
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 21.06,
          "priceAvg30d": 16.39
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.53,
          "priceAvg30d": 16.95
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.76,
          "priceAvg30d": 22.25
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.28,
          "priceAvg30d": 23.94
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.48,
          "priceAvg30d": 24.11
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.51,
          "priceAvg30d": 26.9
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.7,
          "priceAvg30d": 28.99
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.87,
          "priceAvg30d": 31.77
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.76,
          "priceAvg30d": 33.26
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.66,
          "priceAvg30d": 35.76
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.83,
          "priceAvg30d": 35.74
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.55,
          "priceAvg30d": 35.86
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 16.0,
          "priceAvg30d": 34.98
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.0,
          "priceAvg30d": 34.47
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 16.92,
          "priceAvg30d": 34.43
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.01,
          "priceAvg30d": 33.07
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 18.55,
          "priceAvg30d": 34.19
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.09,
          "priceAvg30d": 32.53
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.67,
          "priceAvg30d": 32.51
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 15.99,
          "priceAvg30d": 30.38
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 15.99,
          "priceAvg30d": 30.75
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.27,
          "priceAvg30d": 28.24
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 27.5
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 8.82,
          "priceAvg30d": 21.71
        }
      ],
      "avg": 17.25,
      "max": 26.87,
      "maxBlock": 32,
      "min": 8.82,
      "minBlock": 48,
      "spread3h": 13.72,
      "spreadLowAvg": 11.94,
      "spreadHighAvg": 25.66,
      "avg30d": 27.59,
      "spread30dAvg": 15.06,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.48,
          "priceAvg30d": 22.25
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 8.99,
          "priceAvg30d": 21.38
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.38,
          "priceAvg30d": 21.06
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.48,
          "priceAvg30d": 21.28
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.48,
          "priceAvg30d": 22.25
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.5,
          "priceAvg30d": 24.32
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.79,
          "priceAvg30d": 26.24
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.79,
          "priceAvg30d": 27.42
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.8,
          "priceAvg30d": 27.63
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.38,
          "priceAvg30d": 27.73
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.68,
          "priceAvg30d": 27.11
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.27,
          "priceAvg30d": 26.83
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.2,
          "priceAvg30d": 28.26
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.27,
          "priceAvg30d": 30.68
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 9.68,
          "priceAvg30d": 30.89
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.27,
          "priceAvg30d": 28.56
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.48,
          "priceAvg30d": 27.13
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.67,
          "priceAvg30d": 23.18
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.41,
          "priceAvg30d": 19.14
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 23.48,
          "priceAvg30d": 15.44
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.42,
          "priceAvg30d": 14.12
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 15.01,
          "priceAvg30d": 12.88
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 20.0,
          "priceAvg30d": 12.36
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.39,
          "priceAvg30d": 12.26
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 15.66,
          "priceAvg30d": 9.74
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.49,
          "priceAvg30d": 10.06
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 21.2,
          "priceAvg30d": 13.34
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.48,
          "priceAvg30d": 14.98
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.7,
          "priceAvg30d": 15.96
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.51,
          "priceAvg30d": 18.22
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.7,
          "priceAvg30d": 22.16
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.87,
          "priceAvg30d": 26.97
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.76,
          "priceAvg30d": 30.42
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.66,
          "priceAvg30d": 34.61
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.83,
          "priceAvg30d": 35.2
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.55,
          "priceAvg30d": 35.25
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 16.0,
          "priceAvg30d": 34.61
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.0,
          "priceAvg30d": 34.11
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 16.92,
          "priceAvg30d": 33.42
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.01,
          "priceAvg30d": 32.63
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 18.55,
          "priceAvg30d": 33.32
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.09,
          "priceAvg30d": 31.89
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 16.0,
          "priceAvg30d": 32.09
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 15.66,
          "priceAvg30d": 30.18
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 15.66,
          "priceAvg30d": 29.97
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.27,
          "priceAvg30d": 27.15
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 26.61
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 8.82,
          "priceAvg30d": 21.71
        }
      ],
      "avg": 16.44,
      "max": 26.87,
      "maxBlock": 32,
      "min": 8.82,
      "minBlock": 48,
      "spread3h": 13.48,
      "spreadLowAvg": 11.88,
      "spreadHighAvg": 25.36,
      "avg30d": 24.69,
      "spread30dAvg": 20.88,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.48,
          "priceAvg30d": 22.0
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 8.99,
          "priceAvg30d": 21.0
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.38,
          "priceAvg30d": 20.64
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.48,
          "priceAvg30d": 20.87
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.48,
          "priceAvg30d": 21.75
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.5,
          "priceAvg30d": 23.8
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.79,
          "priceAvg30d": 25.74
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.79,
          "priceAvg30d": 27.41
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.8,
          "priceAvg30d": 27.63
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.38,
          "priceAvg30d": 27.73
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.68,
          "priceAvg30d": 27.11
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.27,
          "priceAvg30d": 26.76
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 12.6,
          "priceAvg30d": 27.63
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.27,
          "priceAvg30d": 29.44
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 9.68,
          "priceAvg30d": 30.15
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.27,
          "priceAvg30d": 28.25
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.48,
          "priceAvg30d": 26.75
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.67,
          "priceAvg30d": 22.8
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.41,
          "priceAvg30d": 18.06
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 23.48,
          "priceAvg30d": 12.67
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.42,
          "priceAvg30d": 11.71
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 15.01,
          "priceAvg30d": 10.11
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 12.17,
          "priceAvg30d": 10.4
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.92,
          "priceAvg30d": 9.74
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 2.9,
          "priceAvg30d": 7.81
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 2.9,
          "priceAvg30d": 8.25
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 12.67,
          "priceAvg30d": 11.68
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.48,
          "priceAvg30d": 12.26
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.7,
          "priceAvg30d": 13.27
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.51,
          "priceAvg30d": 15.74
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.7,
          "priceAvg30d": 19.45
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.87,
          "priceAvg30d": 25.72
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.76,
          "priceAvg30d": 30.01
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.66,
          "priceAvg30d": 34.45
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.83,
          "priceAvg30d": 34.95
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.55,
          "priceAvg30d": 35.25
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 16.0,
          "priceAvg30d": 34.29
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.0,
          "priceAvg30d": 33.82
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 16.92,
          "priceAvg30d": 32.97
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.01,
          "priceAvg30d": 32.22
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 18.55,
          "priceAvg30d": 32.62
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.09,
          "priceAvg30d": 30.91
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 16.0,
          "priceAvg30d": 31.65
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 15.66,
          "priceAvg30d": 29.95
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 12.87,
          "priceAvg30d": 29.69
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 9.08,
          "priceAvg30d": 26.63
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 26.22
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 8.82,
          "priceAvg30d": 21.71
        }
      ],
      "avg": 15.03,
      "max": 26.87,
      "maxBlock": 32,
      "min": 2.9,
      "minBlock": 25,
      "spread3h": 12.83,
      "spreadLowAvg": 12.53,
      "spreadHighAvg": 25.36,
      "avg30d": 23.78,
      "spread30dAvg": 22.66,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.48,
          "priceAvg30d": 21.45
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 8.99,
          "priceAvg30d": 20.57
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.38,
          "priceAvg30d": 20.07
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.48,
          "priceAvg30d": 20.15
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.48,
          "priceAvg30d": 21.22
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.5,
          "priceAvg30d": 23.25
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.79,
          "priceAvg30d": 25.36
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.79,
          "priceAvg30d": 26.81
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.8,
          "priceAvg30d": 27.23
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.38,
          "priceAvg30d": 27.35
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.68,
          "priceAvg30d": 26.87
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.27,
          "priceAvg30d": 26.59
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.2,
          "priceAvg30d": 28.05
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.27,
          "priceAvg30d": 30.12
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 9.68,
          "priceAvg30d": 30.32
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.27,
          "priceAvg30d": 28.2
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.48,
          "priceAvg30d": 26.35
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.67,
          "priceAvg30d": 22.23
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.41,
          "priceAvg30d": 17.99
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 23.48,
          "priceAvg30d": 14.25
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.42,
          "priceAvg30d": 13.13
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 15.01,
          "priceAvg30d": 11.64
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 20.0,
          "priceAvg30d": 10.79
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.39,
          "priceAvg30d": 10.91
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 15.66,
          "priceAvg30d": 8.8
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.49,
          "priceAvg30d": 8.88
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 21.2,
          "priceAvg30d": 12.35
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.48,
          "priceAvg30d": 13.83
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.7,
          "priceAvg30d": 14.62
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.51,
          "priceAvg30d": 17.51
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.7,
          "priceAvg30d": 21.52
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.87,
          "priceAvg30d": 26.41
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.76,
          "priceAvg30d": 30.42
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.66,
          "priceAvg30d": 34.61
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.83,
          "priceAvg30d": 35.03
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.55,
          "priceAvg30d": 35.25
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 16.0,
          "priceAvg30d": 34.61
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.0,
          "priceAvg30d": 34.11
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 16.92,
          "priceAvg30d": 33.42
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.01,
          "priceAvg30d": 32.63
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 18.55,
          "priceAvg30d": 33.32
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.09,
          "priceAvg30d": 31.89
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 16.0,
          "priceAvg30d": 32.0
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 15.66,
          "priceAvg30d": 29.85
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 15.66,
          "priceAvg30d": 29.66
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.27,
          "priceAvg30d": 26.78
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 25.58
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 8.82,
          "priceAvg30d": 21.04
        }
      ],
      "avg": 16.44,
      "max": 26.87,
      "maxBlock": 32,
      "min": 8.82,
      "minBlock": 48,
      "spread3h": 13.48,
      "spreadLowAvg": 11.88,
      "spreadHighAvg": 25.36,
      "avg30d": 24.06,
      "spread30dAvg": 21.59,
      "historyDays": 30
    }
  }
};
