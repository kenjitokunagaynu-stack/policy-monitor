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
  "targetDate": "2026-12-14",
  "fetchedAt": "2026-12-14T20:34:53+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 13.18,
        "priceAvg30d": 25.66
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 11.56,
        "priceAvg30d": 25.0
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 11.56,
        "priceAvg30d": 24.76
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 11.57,
        "priceAvg30d": 24.97
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 11.41,
        "priceAvg30d": 25.12
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 11.77,
        "priceAvg30d": 26.14
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 12.52,
        "priceAvg30d": 26.51
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 12.55,
        "priceAvg30d": 26.82
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 14.0,
        "priceAvg30d": 27.07
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 14.55,
        "priceAvg30d": 27.34
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 17.53,
        "priceAvg30d": 27.76
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 20.29,
        "priceAvg30d": 28.1
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 21.56,
        "priceAvg30d": 29.88
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 22.91,
        "priceAvg30d": 31.04
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 24.31,
        "priceAvg30d": 31.1
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 25.61,
        "priceAvg30d": 30.12
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 29.62,
        "priceAvg30d": 29.46
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 35.0,
        "priceAvg30d": 28.27
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 33.3,
        "priceAvg30d": 25.74
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 30.6,
        "priceAvg30d": 22.86
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 31.23,
        "priceAvg30d": 21.5
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 29.97,
        "priceAvg30d": 20.32
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 29.02,
        "priceAvg30d": 19.68
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 29.48,
        "priceAvg30d": 18.78
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 25.22,
        "priceAvg30d": 17.3
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 24.64,
        "priceAvg30d": 17.39
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 29.0,
        "priceAvg30d": 21.34
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 29.2,
        "priceAvg30d": 23.2
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 29.95,
        "priceAvg30d": 24.29
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 30.1,
        "priceAvg30d": 26.76
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 30.61,
        "priceAvg30d": 29.68
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 30.59,
        "priceAvg30d": 32.62
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 30.59,
        "priceAvg30d": 34.39
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 31.1,
        "priceAvg30d": 35.34
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 30.6,
        "priceAvg30d": 35.41
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 30.59,
        "priceAvg30d": 35.12
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 30.25,
        "priceAvg30d": 34.7
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 30.01,
        "priceAvg30d": 34.42
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 30.0,
        "priceAvg30d": 33.88
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 30.32,
        "priceAvg30d": 33.07
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 29.99,
        "priceAvg30d": 32.91
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 29.62,
        "priceAvg30d": 32.39
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 27.37,
        "priceAvg30d": 32.03
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 26.19,
        "priceAvg30d": 30.69
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.54,
        "priceAvg30d": 30.75
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 24.23,
        "priceAvg30d": 28.93
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 23.78,
        "priceAvg30d": 28.52
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 22.15,
        "priceAvg30d": 25.71
      }
    ],
    "avg": 24.72,
    "max": 35.0,
    "maxBlock": 18,
    "min": 11.41,
    "minBlock": 5,
    "spread3h": 17.19,
    "spreadLowAvg": 11.92,
    "spreadHighAvg": 29.11,
    "avg30d": 27.81,
    "spread30dAvg": 15.83,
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
          "price": 26.66,
          "priceAvg30d": 29.16
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 26.93,
          "priceAvg30d": 23.59
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.96,
          "priceAvg30d": 23.56
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.32,
          "priceAvg30d": 24.06
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.74,
          "priceAvg30d": 24.68
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 25.75,
          "priceAvg30d": 25.21
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.71,
          "priceAvg30d": 26.05
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 25.68,
          "priceAvg30d": 26.51
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 25.64,
          "priceAvg30d": 26.5
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 25.62,
          "priceAvg30d": 26.93
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.11,
          "priceAvg30d": 27.92
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 27.49,
          "priceAvg30d": 28.79
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.27,
          "priceAvg30d": 29.81
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.27,
          "priceAvg30d": 31.9
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 28.45,
          "priceAvg30d": 28.86
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 36.0,
          "priceAvg30d": 27.62
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 47.62,
          "priceAvg30d": 26.66
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 50.01,
          "priceAvg30d": 25.49
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 46.0,
          "priceAvg30d": 23.64
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 43.68,
          "priceAvg30d": 21.02
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 50.0,
          "priceAvg30d": 19.4
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 36.0,
          "priceAvg30d": 19.18
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 35.5,
          "priceAvg30d": 20.47
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 40.0,
          "priceAvg30d": 18.96
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 30.0,
          "priceAvg30d": 18.7
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 29.62,
          "priceAvg30d": 17.95
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 40.0,
          "priceAvg30d": 22.45
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 41.0,
          "priceAvg30d": 25.83
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 43.68,
          "priceAvg30d": 26.98
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 45.55,
          "priceAvg30d": 30.25
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 48.5,
          "priceAvg30d": 31.58
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 36.0,
          "priceAvg30d": 37.13
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.59,
          "priceAvg30d": 38.21
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.39,
          "priceAvg30d": 38.09
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.31,
          "priceAvg30d": 37.67
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 50.0,
          "priceAvg30d": 36.73
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 40.0,
          "priceAvg30d": 35.94
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 31.28,
          "priceAvg30d": 34.59
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 33.71
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.53,
          "priceAvg30d": 32.02
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.63,
          "priceAvg30d": 31.84
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 29.62,
          "priceAvg30d": 31.13
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.47,
          "priceAvg30d": 30.72
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 36.0,
          "priceAvg30d": 28.78
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 36.0,
          "priceAvg30d": 27.87
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.27,
          "priceAvg30d": 26.75
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.58,
          "priceAvg30d": 27.22
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.67,
          "priceAvg30d": 23.43
        }
      ],
      "avg": 33.43,
      "max": 50.01,
      "maxBlock": 18,
      "min": 24.96,
      "minBlock": 3,
      "spread3h": 16.08,
      "spreadLowAvg": 25.88,
      "spreadHighAvg": 41.96,
      "avg30d": 27.74,
      "spread30dAvg": 15.4,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.15,
          "priceAvg30d": 25.09
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.91,
          "priceAvg30d": 21.63
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.06,
          "priceAvg30d": 21.9
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.56,
          "priceAvg30d": 22.11
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.04,
          "priceAvg30d": 23.56
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.4,
          "priceAvg30d": 24.7
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.56,
          "priceAvg30d": 25.72
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.56,
          "priceAvg30d": 26.42
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.71,
          "priceAvg30d": 26.43
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.81,
          "priceAvg30d": 26.73
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.37,
          "priceAvg30d": 27.32
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.8,
          "priceAvg30d": 28.1
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.23,
          "priceAvg30d": 29.1
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.26,
          "priceAvg30d": 30.54
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 28.45,
          "priceAvg30d": 27.97
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 36.0,
          "priceAvg30d": 25.49
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 47.62,
          "priceAvg30d": 25.31
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 50.01,
          "priceAvg30d": 24.03
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 46.0,
          "priceAvg30d": 21.82
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 43.68,
          "priceAvg30d": 19.37
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 50.0,
          "priceAvg30d": 17.31
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 36.0,
          "priceAvg30d": 16.15
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 35.5,
          "priceAvg30d": 15.38
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 40.0,
          "priceAvg30d": 15.25
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 36.0,
          "priceAvg30d": 14.9
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 29.62,
          "priceAvg30d": 14.86
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 40.0,
          "priceAvg30d": 17.65
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 41.0,
          "priceAvg30d": 20.19
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 43.68,
          "priceAvg30d": 22.2
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 45.55,
          "priceAvg30d": 26.2
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 48.5,
          "priceAvg30d": 29.3
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 36.0,
          "priceAvg30d": 32.92
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.59,
          "priceAvg30d": 34.46
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.39,
          "priceAvg30d": 35.23
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.31,
          "priceAvg30d": 35.11
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.0,
          "priceAvg30d": 34.96
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.62,
          "priceAvg30d": 34.31
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.53,
          "priceAvg30d": 33.65
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 33.36
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.53,
          "priceAvg30d": 32.17
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.63,
          "priceAvg30d": 31.69
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 29.62,
          "priceAvg30d": 30.78
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.84,
          "priceAvg30d": 30.02
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 36.0,
          "priceAvg30d": 29.39
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 36.0,
          "priceAvg30d": 27.72
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.0,
          "priceAvg30d": 26.41
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.77,
          "priceAvg30d": 25.46
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.76,
          "priceAvg30d": 23.4
        }
      ],
      "avg": 31.57,
      "max": 50.01,
      "maxBlock": 18,
      "min": 20.91,
      "minBlock": 2,
      "spread3h": 19.71,
      "spreadLowAvg": 22.25,
      "spreadHighAvg": 41.96,
      "avg30d": 25.91,
      "spread30dAvg": 16.94,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.15,
          "priceAvg30d": 27.43
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.91,
          "priceAvg30d": 27.29
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.06,
          "priceAvg30d": 26.94
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.56,
          "priceAvg30d": 26.82
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.04,
          "priceAvg30d": 26.68
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.4,
          "priceAvg30d": 26.78
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.56,
          "priceAvg30d": 26.92
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.56,
          "priceAvg30d": 26.99
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.71,
          "priceAvg30d": 27.07
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.81,
          "priceAvg30d": 27.37
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.37,
          "priceAvg30d": 27.75
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.8,
          "priceAvg30d": 28.77
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.23,
          "priceAvg30d": 30.63
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.26,
          "priceAvg30d": 32.31
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 28.45,
          "priceAvg30d": 32.46
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 36.0,
          "priceAvg30d": 31.85
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 47.62,
          "priceAvg30d": 30.18
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 50.01,
          "priceAvg30d": 29.36
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 46.0,
          "priceAvg30d": 28.93
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 43.68,
          "priceAvg30d": 26.88
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 50.0,
          "priceAvg30d": 26.13
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 36.0,
          "priceAvg30d": 25.31
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 35.5,
          "priceAvg30d": 24.6
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 40.0,
          "priceAvg30d": 24.01
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 36.0,
          "priceAvg30d": 23.01
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 29.62,
          "priceAvg30d": 23.35
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 40.0,
          "priceAvg30d": 25.88
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 41.0,
          "priceAvg30d": 27.61
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 43.68,
          "priceAvg30d": 28.22
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 45.55,
          "priceAvg30d": 29.62
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 48.5,
          "priceAvg30d": 31.77
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 36.0,
          "priceAvg30d": 35.29
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.59,
          "priceAvg30d": 35.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.39,
          "priceAvg30d": 37.09
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.31,
          "priceAvg30d": 36.8
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.0,
          "priceAvg30d": 36.35
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.62,
          "priceAvg30d": 35.52
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.53,
          "priceAvg30d": 35.48
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 35.32
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.53,
          "priceAvg30d": 34.85
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.63,
          "priceAvg30d": 34.57
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 29.62,
          "priceAvg30d": 33.76
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.84,
          "priceAvg30d": 32.66
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 36.0,
          "priceAvg30d": 32.09
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 36.0,
          "priceAvg30d": 32.75
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.0,
          "priceAvg30d": 30.79
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.77,
          "priceAvg30d": 29.88
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.76,
          "priceAvg30d": 28.03
        }
      ],
      "avg": 31.57,
      "max": 50.01,
      "maxBlock": 18,
      "min": 20.91,
      "minBlock": 2,
      "spread3h": 19.71,
      "spreadLowAvg": 22.25,
      "spreadHighAvg": 41.96,
      "avg30d": 29.92,
      "spread30dAvg": 12.21,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.56,
          "priceAvg30d": 27.08
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.91,
          "priceAvg30d": 27.3
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.06,
          "priceAvg30d": 27.41
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.56,
          "priceAvg30d": 27.37
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.04,
          "priceAvg30d": 27.61
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.4,
          "priceAvg30d": 27.97
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.56,
          "priceAvg30d": 28.49
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.56,
          "priceAvg30d": 28.75
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.71,
          "priceAvg30d": 28.82
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.81,
          "priceAvg30d": 28.98
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.13,
          "priceAvg30d": 29.13
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.13,
          "priceAvg30d": 29.54
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.65,
          "priceAvg30d": 30.72
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.99,
          "priceAvg30d": 32.18
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.71,
          "priceAvg30d": 32.94
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 29.2,
          "priceAvg30d": 32.31
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.0,
          "priceAvg30d": 31.81
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.33,
          "priceAvg30d": 30.39
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 30.59,
          "priceAvg30d": 29.13
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.31,
          "priceAvg30d": 26.51
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.57,
          "priceAvg30d": 25.71
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 30.59,
          "priceAvg30d": 24.89
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 30.28,
          "priceAvg30d": 24.62
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 29.98,
          "priceAvg30d": 23.7
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 29.2,
          "priceAvg30d": 22.11
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 29.08,
          "priceAvg30d": 22.55
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 29.98,
          "priceAvg30d": 25.18
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 29.99,
          "priceAvg30d": 26.65
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 29.97,
          "priceAvg30d": 27.44
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 30.03,
          "priceAvg30d": 29.69
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.0,
          "priceAvg30d": 31.98
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.32,
          "priceAvg30d": 34.45
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.59,
          "priceAvg30d": 36.16
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.31,
          "priceAvg30d": 36.75
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.31,
          "priceAvg30d": 36.88
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.0,
          "priceAvg30d": 36.8
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.09,
          "priceAvg30d": 36.17
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.53,
          "priceAvg30d": 36.09
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 35.4
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.97,
          "priceAvg30d": 34.85
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 28.69,
          "priceAvg30d": 34.58
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 26.44,
          "priceAvg30d": 34.49
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.84,
          "priceAvg30d": 34.08
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.44,
          "priceAvg30d": 33.12
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.45,
          "priceAvg30d": 33.17
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.96,
          "priceAvg30d": 30.82
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.44,
          "priceAvg30d": 30.19
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.54,
          "priceAvg30d": 28.39
        }
      ],
      "avg": 26.69,
      "max": 30.59,
      "maxBlock": 19,
      "min": 20.91,
      "minBlock": 2,
      "spread3h": 8.1,
      "spreadLowAvg": 22.07,
      "spreadHighAvg": 30.17,
      "avg30d": 30.24,
      "spread30dAvg": 12.98,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.94,
          "priceAvg30d": 22.14
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.59,
          "priceAvg30d": 21.51
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.1,
          "priceAvg30d": 20.58
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 8.88,
          "priceAvg30d": 20.57
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.14,
          "priceAvg30d": 21.58
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.83,
          "priceAvg30d": 23.51
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.87,
          "priceAvg30d": 24.66
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.9,
          "priceAvg30d": 26.07
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.97,
          "priceAvg30d": 26.54
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.53,
          "priceAvg30d": 26.62
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.59,
          "priceAvg30d": 26.31
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.39,
          "priceAvg30d": 25.81
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.79,
          "priceAvg30d": 27.26
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.0,
          "priceAvg30d": 28.39
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.99,
          "priceAvg30d": 29.31
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.25,
          "priceAvg30d": 28.21
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.7,
          "priceAvg30d": 27.93
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.38,
          "priceAvg30d": 26.62
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 25.73,
          "priceAvg30d": 25.95
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 26.77,
          "priceAvg30d": 23.32
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 27.53,
          "priceAvg30d": 21.65
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 26.25,
          "priceAvg30d": 20.79
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.73,
          "priceAvg30d": 21.16
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.73,
          "priceAvg30d": 21.07
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.51,
          "priceAvg30d": 18.06
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 14.66,
          "priceAvg30d": 18.07
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.38,
          "priceAvg30d": 22.35
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.63,
          "priceAvg30d": 23.66
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.63,
          "priceAvg30d": 24.12
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.63,
          "priceAvg30d": 26.66
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 26.25,
          "priceAvg30d": 27.72
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.53,
          "priceAvg30d": 30.28
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.53,
          "priceAvg30d": 31.17
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 28.72,
          "priceAvg30d": 32.34
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.73,
          "priceAvg30d": 32.71
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.73,
          "priceAvg30d": 32.9
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.09,
          "priceAvg30d": 32.42
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.53,
          "priceAvg30d": 32.15
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 31.84
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.72,
          "priceAvg30d": 30.85
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.53,
          "priceAvg30d": 31.97
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 26.44,
          "priceAvg30d": 30.72
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.84,
          "priceAvg30d": 31.02
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.44,
          "priceAvg30d": 29.16
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.25,
          "priceAvg30d": 29.58
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.64,
          "priceAvg30d": 26.55
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.44,
          "priceAvg30d": 25.7
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 12.7,
          "priceAvg30d": 20.48
        }
      ],
      "avg": 19.99,
      "max": 29.09,
      "maxBlock": 37,
      "min": 8.88,
      "minBlock": 4,
      "spread3h": 17.75,
      "spreadLowAvg": 9.58,
      "spreadHighAvg": 27.33,
      "avg30d": 26.25,
      "spread30dAvg": 13.54,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.94,
          "priceAvg30d": 22.14
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.59,
          "priceAvg30d": 21.51
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.1,
          "priceAvg30d": 20.58
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 8.88,
          "priceAvg30d": 20.56
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.14,
          "priceAvg30d": 21.52
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.83,
          "priceAvg30d": 23.5
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.87,
          "priceAvg30d": 24.55
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.9,
          "priceAvg30d": 26.05
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.97,
          "priceAvg30d": 26.32
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.53,
          "priceAvg30d": 26.4
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.59,
          "priceAvg30d": 25.93
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.39,
          "priceAvg30d": 25.36
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.79,
          "priceAvg30d": 26.83
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.0,
          "priceAvg30d": 28.31
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.99,
          "priceAvg30d": 29.26
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.25,
          "priceAvg30d": 28.15
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.7,
          "priceAvg30d": 27.93
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.38,
          "priceAvg30d": 26.62
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 25.73,
          "priceAvg30d": 25.95
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 26.77,
          "priceAvg30d": 23.32
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 27.53,
          "priceAvg30d": 21.57
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 26.25,
          "priceAvg30d": 20.68
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.73,
          "priceAvg30d": 21.16
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.73,
          "priceAvg30d": 21.12
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.51,
          "priceAvg30d": 18.06
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 14.66,
          "priceAvg30d": 18.07
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.38,
          "priceAvg30d": 22.35
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.63,
          "priceAvg30d": 23.55
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.63,
          "priceAvg30d": 24.06
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.63,
          "priceAvg30d": 26.65
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 26.25,
          "priceAvg30d": 27.71
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.53,
          "priceAvg30d": 30.28
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.53,
          "priceAvg30d": 31.17
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 28.72,
          "priceAvg30d": 32.34
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.73,
          "priceAvg30d": 32.71
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.73,
          "priceAvg30d": 32.9
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.09,
          "priceAvg30d": 32.42
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.53,
          "priceAvg30d": 32.15
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 31.82
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.72,
          "priceAvg30d": 30.85
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.53,
          "priceAvg30d": 31.97
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 26.44,
          "priceAvg30d": 30.72
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.84,
          "priceAvg30d": 31.02
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.44,
          "priceAvg30d": 29.16
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.25,
          "priceAvg30d": 29.28
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.64,
          "priceAvg30d": 26.29
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.44,
          "priceAvg30d": 25.7
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 12.7,
          "priceAvg30d": 20.48
        }
      ],
      "avg": 19.99,
      "max": 29.09,
      "maxBlock": 37,
      "min": 8.88,
      "minBlock": 4,
      "spread3h": 17.75,
      "spreadLowAvg": 9.58,
      "spreadHighAvg": 27.33,
      "avg30d": 26.19,
      "spread30dAvg": 13.35,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.94,
          "priceAvg30d": 21.68
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.59,
          "priceAvg30d": 20.63
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.1,
          "priceAvg30d": 20.22
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 8.88,
          "priceAvg30d": 20.38
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.14,
          "priceAvg30d": 21.18
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.83,
          "priceAvg30d": 23.09
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.87,
          "priceAvg30d": 24.24
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.9,
          "priceAvg30d": 25.54
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.97,
          "priceAvg30d": 25.72
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.53,
          "priceAvg30d": 25.99
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.59,
          "priceAvg30d": 25.61
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.39,
          "priceAvg30d": 25.36
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.79,
          "priceAvg30d": 26.49
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.0,
          "priceAvg30d": 27.95
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.99,
          "priceAvg30d": 29.03
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.25,
          "priceAvg30d": 27.77
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.7,
          "priceAvg30d": 27.24
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.11,
          "priceAvg30d": 24.55
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 16.1,
          "priceAvg30d": 21.2
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.99,
          "priceAvg30d": 17.41
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.64,
          "priceAvg30d": 15.63
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.38,
          "priceAvg30d": 14.14
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.37,
          "priceAvg30d": 13.75
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.0,
          "priceAvg30d": 14.17
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.37,
          "priceAvg30d": 11.73
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.27,
          "priceAvg30d": 11.92
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.37,
          "priceAvg30d": 15.0
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.64,
          "priceAvg30d": 16.85
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.37,
          "priceAvg30d": 17.67
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.64,
          "priceAvg30d": 20.01
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.99,
          "priceAvg30d": 23.43
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 15.0,
          "priceAvg30d": 27.65
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 16.4,
          "priceAvg30d": 29.97
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 18.11,
          "priceAvg30d": 32.09
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 17.53,
          "priceAvg30d": 32.66
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.53,
          "priceAvg30d": 32.51
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 17.53,
          "priceAvg30d": 31.72
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 17.53,
          "priceAvg30d": 31.46
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 31.18
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.11,
          "priceAvg30d": 30.35
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.11,
          "priceAvg30d": 31.06
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 17.11,
          "priceAvg30d": 29.88
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.11,
          "priceAvg30d": 30.12
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.11,
          "priceAvg30d": 28.5
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 18.11,
          "priceAvg30d": 28.67
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.66,
          "priceAvg30d": 25.82
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.66,
          "priceAvg30d": 25.24
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 12.7,
          "priceAvg30d": 20.28
        }
      ],
      "avg": 12.8,
      "max": 18.11,
      "maxBlock": 18,
      "min": 8.88,
      "minBlock": 4,
      "spread3h": 2.53,
      "spreadLowAvg": 9.58,
      "spreadHighAvg": 12.11,
      "avg30d": 24.06,
      "spread30dAvg": 17.93,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.94,
          "priceAvg30d": 21.05
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.59,
          "priceAvg30d": 19.84
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.1,
          "priceAvg30d": 19.53
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 8.88,
          "priceAvg30d": 19.72
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.14,
          "priceAvg30d": 20.56
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.83,
          "priceAvg30d": 22.37
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.87,
          "priceAvg30d": 23.93
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.9,
          "priceAvg30d": 25.24
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.97,
          "priceAvg30d": 25.57
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.53,
          "priceAvg30d": 25.87
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.59,
          "priceAvg30d": 25.34
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.39,
          "priceAvg30d": 24.91
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.79,
          "priceAvg30d": 25.4
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.0,
          "priceAvg30d": 27.44
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.99,
          "priceAvg30d": 28.52
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.25,
          "priceAvg30d": 27.32
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.7,
          "priceAvg30d": 26.4
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.11,
          "priceAvg30d": 23.74
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 16.1,
          "priceAvg30d": 19.42
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.99,
          "priceAvg30d": 14.43
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.64,
          "priceAvg30d": 13.31
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.38,
          "priceAvg30d": 11.42
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.37,
          "priceAvg30d": 11.48
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.0,
          "priceAvg30d": 11.03
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.39,
          "priceAvg30d": 9.03
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.22,
          "priceAvg30d": 9.37
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.37,
          "priceAvg30d": 13.1
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.64,
          "priceAvg30d": 14.26
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.37,
          "priceAvg30d": 15.18
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.64,
          "priceAvg30d": 17.78
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.99,
          "priceAvg30d": 20.94
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 15.0,
          "priceAvg30d": 26.56
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 16.4,
          "priceAvg30d": 29.77
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 18.11,
          "priceAvg30d": 32.09
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 17.53,
          "priceAvg30d": 32.66
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.53,
          "priceAvg30d": 32.51
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 17.53,
          "priceAvg30d": 31.72
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 17.53,
          "priceAvg30d": 31.46
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 31.18
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.11,
          "priceAvg30d": 30.33
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.11,
          "priceAvg30d": 30.72
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 17.11,
          "priceAvg30d": 29.73
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.11,
          "priceAvg30d": 29.74
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.11,
          "priceAvg30d": 28.25
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 12.87,
          "priceAvg30d": 28.31
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 12.17,
          "priceAvg30d": 25.1
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 12.6,
          "priceAvg30d": 24.55
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.53,
          "priceAvg30d": 20.25
        }
      ],
      "avg": 12.45,
      "max": 18.11,
      "maxBlock": 18,
      "min": 8.88,
      "minBlock": 4,
      "spread3h": 2.53,
      "spreadLowAvg": 9.58,
      "spreadHighAvg": 12.11,
      "avg30d": 23.09,
      "spread30dAvg": 20.06,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.94,
          "priceAvg30d": 21.31
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.59,
          "priceAvg30d": 20.27
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.1,
          "priceAvg30d": 19.59
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 8.88,
          "priceAvg30d": 19.69
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.14,
          "priceAvg30d": 20.54
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.83,
          "priceAvg30d": 22.47
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.87,
          "priceAvg30d": 23.67
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.9,
          "priceAvg30d": 24.92
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.97,
          "priceAvg30d": 25.46
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.53,
          "priceAvg30d": 25.77
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.59,
          "priceAvg30d": 25.52
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.39,
          "priceAvg30d": 25.33
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.79,
          "priceAvg30d": 26.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.0,
          "priceAvg30d": 27.53
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.99,
          "priceAvg30d": 28.47
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.25,
          "priceAvg30d": 27.4
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.7,
          "priceAvg30d": 26.85
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.11,
          "priceAvg30d": 23.99
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 16.1,
          "priceAvg30d": 20.31
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.99,
          "priceAvg30d": 16.66
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.64,
          "priceAvg30d": 15.05
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.38,
          "priceAvg30d": 13.41
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.37,
          "priceAvg30d": 12.96
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.0,
          "priceAvg30d": 13.29
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.37,
          "priceAvg30d": 10.99
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.27,
          "priceAvg30d": 10.94
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.37,
          "priceAvg30d": 14.41
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.64,
          "priceAvg30d": 16.06
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.37,
          "priceAvg30d": 16.91
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.64,
          "priceAvg30d": 19.6
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.99,
          "priceAvg30d": 22.83
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 15.0,
          "priceAvg30d": 27.64
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 16.4,
          "priceAvg30d": 29.97
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 18.11,
          "priceAvg30d": 32.09
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 17.53,
          "priceAvg30d": 32.5
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.53,
          "priceAvg30d": 32.51
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 17.53,
          "priceAvg30d": 31.72
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 17.53,
          "priceAvg30d": 31.46
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 31.18
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.11,
          "priceAvg30d": 30.35
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.11,
          "priceAvg30d": 31.06
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 17.11,
          "priceAvg30d": 29.88
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.11,
          "priceAvg30d": 30.02
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.11,
          "priceAvg30d": 28.17
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 18.11,
          "priceAvg30d": 28.36
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.66,
          "priceAvg30d": 25.47
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.66,
          "priceAvg30d": 24.27
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 12.7,
          "priceAvg30d": 19.85
        }
      ],
      "avg": 12.8,
      "max": 18.11,
      "maxBlock": 18,
      "min": 8.88,
      "minBlock": 4,
      "spread3h": 2.53,
      "spreadLowAvg": 9.58,
      "spreadHighAvg": 12.11,
      "avg30d": 23.65,
      "spread30dAvg": 18.8,
      "historyDays": 30
    }
  }
};
