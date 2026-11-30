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
  "targetDate": "2026-11-30",
  "fetchedAt": "2026-11-30T14:08:13+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 26.64,
        "priceAvg30d": 27.31
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 25.49,
        "priceAvg30d": 26.52
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 25.57,
        "priceAvg30d": 25.91
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 25.61,
        "priceAvg30d": 25.87
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 25.32,
        "priceAvg30d": 26.06
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 25.81,
        "priceAvg30d": 27.07
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 26.12,
        "priceAvg30d": 28.07
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 27.33,
        "priceAvg30d": 28.83
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 27.21,
        "priceAvg30d": 29.21
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 27.58,
        "priceAvg30d": 29.58
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 28.68,
        "priceAvg30d": 30.08
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 30.15,
        "priceAvg30d": 30.4
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 35.99,
        "priceAvg30d": 31.84
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 39.68,
        "priceAvg30d": 32.55
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 40.69,
        "priceAvg30d": 31.42
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 39.68,
        "priceAvg30d": 29.17
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 38.0,
        "priceAvg30d": 28.09
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 32.0,
        "priceAvg30d": 26.33
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 27.85,
        "priceAvg30d": 23.85
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 25.19,
        "priceAvg30d": 20.42
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 23.21,
        "priceAvg30d": 19.14
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 14.5,
        "priceAvg30d": 17.84
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 12.84,
        "priceAvg30d": 17.3
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 12.1,
        "priceAvg30d": 16.4
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 10.59,
        "priceAvg30d": 14.37
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 10.05,
        "priceAvg30d": 14.82
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 12.84,
        "priceAvg30d": 19.52
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 23.33,
        "priceAvg30d": 21.48
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 23.83,
        "priceAvg30d": 23.58
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 25.55,
        "priceAvg30d": 26.94
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 27.93,
        "priceAvg30d": 30.21
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 38.23,
        "priceAvg30d": 33.29
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 40.08,
        "priceAvg30d": 36.59
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 40.0,
        "priceAvg30d": 37.88
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 39.68,
        "priceAvg30d": 38.02
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 39.68,
        "priceAvg30d": 37.63
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 37.77,
        "priceAvg30d": 37.19
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 36.68,
        "priceAvg30d": 37.03
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 38.0,
        "priceAvg30d": 36.4
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 34.1,
        "priceAvg30d": 35.58
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 34.0,
        "priceAvg30d": 35.17
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 30.0,
        "priceAvg30d": 34.79
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 29.41,
        "priceAvg30d": 34.38
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 29.34,
        "priceAvg30d": 32.91
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 36.68,
        "priceAvg30d": 32.88
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 30.83,
        "priceAvg30d": 31.08
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 30.15,
        "priceAvg30d": 30.57
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 27.84,
        "priceAvg30d": 27.63
      }
    ],
    "avg": 28.95,
    "max": 40.69,
    "maxBlock": 15,
    "min": 10.05,
    "minBlock": 26,
    "spread3h": 19.99,
    "spreadLowAvg": 15.92,
    "spreadHighAvg": 35.92,
    "avg30d": 28.52,
    "spread30dAvg": 20.8,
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
          "price": 24.63,
          "priceAvg30d": 26.98
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.74,
          "priceAvg30d": 25.25
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.58,
          "priceAvg30d": 24.65
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.33,
          "priceAvg30d": 24.55
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.77,
          "priceAvg30d": 25.11
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.8,
          "priceAvg30d": 25.78
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.97,
          "priceAvg30d": 26.51
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 25.14,
          "priceAvg30d": 26.83
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 25.88,
          "priceAvg30d": 26.91
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.74,
          "priceAvg30d": 27.33
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.99,
          "priceAvg30d": 27.78
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 26.52,
          "priceAvg30d": 28.54
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.04,
          "priceAvg30d": 29.25
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 33.9,
          "priceAvg30d": 30.32
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.0,
          "priceAvg30d": 27.14
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 39.0,
          "priceAvg30d": 25.22
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.19,
          "priceAvg30d": 24.07
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.27,
          "priceAvg30d": 21.24
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 22.45,
          "priceAvg30d": 19.62
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 16.0,
          "priceAvg30d": 16.98
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.87,
          "priceAvg30d": 16.2
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.87,
          "priceAvg30d": 14.54
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 12.0,
          "priceAvg30d": 14.99
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.9,
          "priceAvg30d": 14.24
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.0,
          "priceAvg30d": 13.34
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.71,
          "priceAvg30d": 13.53
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.27,
          "priceAvg30d": 17.24
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.06,
          "priceAvg30d": 21.46
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.86,
          "priceAvg30d": 23.52
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.35,
          "priceAvg30d": 26.15
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 26.81,
          "priceAvg30d": 28.45
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 31.5,
          "priceAvg30d": 32.01
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 35.76,
          "priceAvg30d": 35.56
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 36.06,
          "priceAvg30d": 36.44
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 33.0,
          "priceAvg30d": 36.13
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.05,
          "priceAvg30d": 34.95
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.0,
          "priceAvg30d": 35.01
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 31.35,
          "priceAvg30d": 34.28
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 31.35,
          "priceAvg30d": 33.52
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.12,
          "priceAvg30d": 32.13
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.24,
          "priceAvg30d": 32.05
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.0,
          "priceAvg30d": 31.42
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.06,
          "priceAvg30d": 31.07
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.8,
          "priceAvg30d": 29.27
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.03,
          "priceAvg30d": 28.75
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.35,
          "priceAvg30d": 27.12
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.15,
          "priceAvg30d": 27.14
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.77,
          "priceAvg30d": 23.47
        }
      ],
      "avg": 25.53,
      "max": 39.0,
      "maxBlock": 16,
      "min": 10.87,
      "minBlock": 21,
      "spread3h": 11.06,
      "spreadLowAvg": 16.75,
      "spreadHighAvg": 27.81,
      "avg30d": 26.13,
      "spread30dAvg": 18.34,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.63,
          "priceAvg30d": 26.17
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.74,
          "priceAvg30d": 24.17
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.58,
          "priceAvg30d": 23.51
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.33,
          "priceAvg30d": 23.34
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.77,
          "priceAvg30d": 24.59
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.8,
          "priceAvg30d": 25.71
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.97,
          "priceAvg30d": 26.65
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 25.6,
          "priceAvg30d": 27.29
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 25.88,
          "priceAvg30d": 27.4
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.74,
          "priceAvg30d": 27.72
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.09,
          "priceAvg30d": 28.39
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 29.69,
          "priceAvg30d": 28.84
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 34.6,
          "priceAvg30d": 29.7
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 39.68,
          "priceAvg30d": 30.31
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 39.68,
          "priceAvg30d": 26.86
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 39.0,
          "priceAvg30d": 23.73
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 35.0,
          "priceAvg30d": 23.75
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.19,
          "priceAvg30d": 21.3
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 22.45,
          "priceAvg30d": 18.94
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 16.0,
          "priceAvg30d": 16.95
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.87,
          "priceAvg30d": 15.49
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 9.18,
          "priceAvg30d": 14.18
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.18,
          "priceAvg30d": 13.32
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.18,
          "priceAvg30d": 13.34
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.43,
          "priceAvg30d": 12.94
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.41,
          "priceAvg30d": 13.23
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.66,
          "priceAvg30d": 16.49
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.84,
          "priceAvg30d": 19.24
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 12.84,
          "priceAvg30d": 21.61
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.35,
          "priceAvg30d": 25.54
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 26.81,
          "priceAvg30d": 28.54
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 31.5,
          "priceAvg30d": 32.33
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 35.76,
          "priceAvg30d": 35.66
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 36.06,
          "priceAvg30d": 37.0
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 33.0,
          "priceAvg30d": 37.08
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.05,
          "priceAvg30d": 36.38
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.0,
          "priceAvg30d": 35.86
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 31.35,
          "priceAvg30d": 35.42
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 31.35,
          "priceAvg30d": 35.18
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 31.35,
          "priceAvg30d": 33.68
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 31.35,
          "priceAvg30d": 33.58
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.0,
          "priceAvg30d": 32.73
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.06,
          "priceAvg30d": 32.39
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.8,
          "priceAvg30d": 31.12
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.03,
          "priceAvg30d": 29.21
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.35,
          "priceAvg30d": 27.62
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.15,
          "priceAvg30d": 26.73
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.77,
          "priceAvg30d": 23.89
        }
      ],
      "avg": 25.34,
      "max": 39.68,
      "maxBlock": 14,
      "min": 8.41,
      "minBlock": 26,
      "spread3h": 23.99,
      "spreadLowAvg": 10.35,
      "spreadHighAvg": 34.34,
      "avg30d": 26.15,
      "spread30dAvg": 21.49,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 26.52,
          "priceAvg30d": 30.1
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.33,
          "priceAvg30d": 29.83
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.49,
          "priceAvg30d": 29.47
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.33,
          "priceAvg30d": 29.27
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.77,
          "priceAvg30d": 29.28
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.8,
          "priceAvg30d": 29.44
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.97,
          "priceAvg30d": 29.55
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 25.6,
          "priceAvg30d": 29.66
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 25.88,
          "priceAvg30d": 29.84
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.74,
          "priceAvg30d": 30.14
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.09,
          "priceAvg30d": 30.46
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 29.69,
          "priceAvg30d": 31.38
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 34.6,
          "priceAvg30d": 33.21
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 39.68,
          "priceAvg30d": 34.11
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 39.68,
          "priceAvg30d": 33.79
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 39.68,
          "priceAvg30d": 32.8
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 37.08,
          "priceAvg30d": 30.21
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.19,
          "priceAvg30d": 29.48
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.91,
          "priceAvg30d": 28.79
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 25.91,
          "priceAvg30d": 26.26
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.33,
          "priceAvg30d": 25.83
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 22.29,
          "priceAvg30d": 24.74
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.0,
          "priceAvg30d": 24.12
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 20.8,
          "priceAvg30d": 23.87
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 19.87,
          "priceAvg30d": 22.87
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.1,
          "priceAvg30d": 24.12
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.0,
          "priceAvg30d": 26.77
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.47,
          "priceAvg30d": 28.25
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.8,
          "priceAvg30d": 29.95
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.87,
          "priceAvg30d": 31.89
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 28.93,
          "priceAvg30d": 33.83
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 37.31,
          "priceAvg30d": 37.14
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 39.68,
          "priceAvg30d": 38.79
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 39.68,
          "priceAvg30d": 39.84
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 39.68,
          "priceAvg30d": 39.92
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 39.68,
          "priceAvg30d": 39.03
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 37.77,
          "priceAvg30d": 38.0
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 37.0,
          "priceAvg30d": 38.31
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.0,
          "priceAvg30d": 37.98
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 36.3,
          "priceAvg30d": 37.65
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.62,
          "priceAvg30d": 37.04
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.15,
          "priceAvg30d": 36.49
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.08,
          "priceAvg30d": 35.84
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.18,
          "priceAvg30d": 34.89
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 38.46,
          "priceAvg30d": 36.16
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 32.32,
          "priceAvg30d": 34.18
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 30.15,
          "priceAvg30d": 32.79
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.84,
          "priceAvg30d": 30.8
        }
      ],
      "avg": 29.86,
      "max": 39.68,
      "maxBlock": 14,
      "min": 11.1,
      "minBlock": 26,
      "spread3h": 12.65,
      "spreadLowAvg": 22.16,
      "spreadHighAvg": 34.8,
      "avg30d": 31.84,
      "spread30dAvg": 14.81,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 26.52,
          "priceAvg30d": 30.28
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.33,
          "priceAvg30d": 30.39
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.49,
          "priceAvg30d": 30.17
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.33,
          "priceAvg30d": 30.11
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.59,
          "priceAvg30d": 30.55
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.42,
          "priceAvg30d": 30.87
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.32,
          "priceAvg30d": 31.3
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.84,
          "priceAvg30d": 31.7
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.58,
          "priceAvg30d": 31.91
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.79,
          "priceAvg30d": 31.98
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.09,
          "priceAvg30d": 32.14
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 29.69,
          "priceAvg30d": 32.47
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 34.6,
          "priceAvg30d": 33.51
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 39.68,
          "priceAvg30d": 34.45
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 45.8,
          "priceAvg30d": 33.83
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 40.15,
          "priceAvg30d": 32.29
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 41.02,
          "priceAvg30d": 31.02
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 32.6,
          "priceAvg30d": 29.84
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 30.0,
          "priceAvg30d": 28.18
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.72,
          "priceAvg30d": 25.25
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 25.81,
          "priceAvg30d": 24.63
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.67,
          "priceAvg30d": 23.77
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.55,
          "priceAvg30d": 23.47
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.4,
          "priceAvg30d": 23.14
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.83,
          "priceAvg30d": 20.99
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.83,
          "priceAvg30d": 21.82
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.08,
          "priceAvg30d": 24.52
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.78,
          "priceAvg30d": 26.56
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.0,
          "priceAvg30d": 28.53
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 27.6,
          "priceAvg30d": 30.98
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.04,
          "priceAvg30d": 33.4
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 40.94,
          "priceAvg30d": 36.43
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 44.0,
          "priceAvg30d": 37.89
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 45.3,
          "priceAvg30d": 38.48
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 44.3,
          "priceAvg30d": 39.24
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 44.04,
          "priceAvg30d": 39.09
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 37.77,
          "priceAvg30d": 38.61
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 37.0,
          "priceAvg30d": 38.56
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.28,
          "priceAvg30d": 38.29
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 36.68,
          "priceAvg30d": 38.03
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.62,
          "priceAvg30d": 37.21
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.15,
          "priceAvg30d": 37.17
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.08,
          "priceAvg30d": 36.88
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.18,
          "priceAvg30d": 36.14
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 38.46,
          "priceAvg30d": 35.99
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 32.32,
          "priceAvg30d": 34.12
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 30.15,
          "priceAvg30d": 33.59
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.84,
          "priceAvg30d": 31.87
        }
      ],
      "avg": 31.71,
      "max": 45.8,
      "maxBlock": 15,
      "min": 23.83,
      "minBlock": 25,
      "spread3h": 11.4,
      "spreadLowAvg": 24.89,
      "spreadHighAvg": 36.29,
      "avg30d": 31.91,
      "spread30dAvg": 16.42,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 26.52,
          "priceAvg30d": 20.84
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.33,
          "priceAvg30d": 20.45
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.49,
          "priceAvg30d": 20.18
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.33,
          "priceAvg30d": 20.37
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.59,
          "priceAvg30d": 21.8
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.42,
          "priceAvg30d": 24.11
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.32,
          "priceAvg30d": 26.12
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.84,
          "priceAvg30d": 26.92
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.58,
          "priceAvg30d": 27.25
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.79,
          "priceAvg30d": 28.13
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.09,
          "priceAvg30d": 28.79
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 29.69,
          "priceAvg30d": 28.38
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 34.6,
          "priceAvg30d": 28.24
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 39.68,
          "priceAvg30d": 29.45
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 45.8,
          "priceAvg30d": 29.66
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 40.15,
          "priceAvg30d": 27.92
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 41.02,
          "priceAvg30d": 26.98
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 32.6,
          "priceAvg30d": 25.75
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 30.0,
          "priceAvg30d": 24.76
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.72,
          "priceAvg30d": 23.11
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 25.81,
          "priceAvg30d": 22.09
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.67,
          "priceAvg30d": 20.89
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.55,
          "priceAvg30d": 21.1
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.4,
          "priceAvg30d": 20.18
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.83,
          "priceAvg30d": 15.72
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.83,
          "priceAvg30d": 16.49
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.08,
          "priceAvg30d": 22.19
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.78,
          "priceAvg30d": 24.3
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.0,
          "priceAvg30d": 25.63
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 27.6,
          "priceAvg30d": 28.36
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.04,
          "priceAvg30d": 29.78
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 40.94,
          "priceAvg30d": 32.51
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 44.0,
          "priceAvg30d": 33.38
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 45.3,
          "priceAvg30d": 35.4
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 44.3,
          "priceAvg30d": 35.52
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 44.04,
          "priceAvg30d": 36.14
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 37.77,
          "priceAvg30d": 34.5
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 37.0,
          "priceAvg30d": 34.2
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.28,
          "priceAvg30d": 33.81
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 36.68,
          "priceAvg30d": 32.58
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.62,
          "priceAvg30d": 32.97
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.15,
          "priceAvg30d": 31.93
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.08,
          "priceAvg30d": 31.71
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.18,
          "priceAvg30d": 29.97
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 38.46,
          "priceAvg30d": 31.21
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 32.32,
          "priceAvg30d": 27.94
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 30.15,
          "priceAvg30d": 27.01
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.47,
          "priceAvg30d": 21.45
        }
      ],
      "avg": 31.71,
      "max": 45.8,
      "maxBlock": 15,
      "min": 23.83,
      "minBlock": 25,
      "spread3h": 11.4,
      "spreadLowAvg": 24.89,
      "spreadHighAvg": 36.29,
      "avg30d": 27.05,
      "spread30dAvg": 16.67,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 26.52,
          "priceAvg30d": 20.84
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.33,
          "priceAvg30d": 20.45
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.49,
          "priceAvg30d": 20.18
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.33,
          "priceAvg30d": 20.37
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.59,
          "priceAvg30d": 21.12
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.42,
          "priceAvg30d": 23.55
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.32,
          "priceAvg30d": 25.02
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.84,
          "priceAvg30d": 26.14
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.58,
          "priceAvg30d": 26.25
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.79,
          "priceAvg30d": 26.69
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.09,
          "priceAvg30d": 26.48
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 29.69,
          "priceAvg30d": 25.93
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 34.6,
          "priceAvg30d": 26.83
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 39.68,
          "priceAvg30d": 28.62
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 45.8,
          "priceAvg30d": 29.09
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 40.15,
          "priceAvg30d": 27.43
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 41.02,
          "priceAvg30d": 26.79
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 32.6,
          "priceAvg30d": 25.75
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 30.0,
          "priceAvg30d": 24.76
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.72,
          "priceAvg30d": 23.11
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 25.81,
          "priceAvg30d": 22.02
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.67,
          "priceAvg30d": 20.78
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.55,
          "priceAvg30d": 21.1
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.4,
          "priceAvg30d": 20.23
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.83,
          "priceAvg30d": 15.64
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.83,
          "priceAvg30d": 16.41
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.08,
          "priceAvg30d": 22.19
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.78,
          "priceAvg30d": 24.2
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.0,
          "priceAvg30d": 25.29
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 27.6,
          "priceAvg30d": 27.6
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.04,
          "priceAvg30d": 29.72
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 40.94,
          "priceAvg30d": 32.51
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 44.0,
          "priceAvg30d": 33.38
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 45.3,
          "priceAvg30d": 35.4
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 44.3,
          "priceAvg30d": 35.02
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 44.04,
          "priceAvg30d": 35.58
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 37.77,
          "priceAvg30d": 34.49
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 37.0,
          "priceAvg30d": 34.19
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.28,
          "priceAvg30d": 33.8
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 36.68,
          "priceAvg30d": 32.58
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.62,
          "priceAvg30d": 32.89
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.15,
          "priceAvg30d": 31.59
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.08,
          "priceAvg30d": 31.44
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.18,
          "priceAvg30d": 29.97
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 38.46,
          "priceAvg30d": 30.21
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 32.32,
          "priceAvg30d": 27.33
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 30.15,
          "priceAvg30d": 26.68
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.47,
          "priceAvg30d": 21.45
        }
      ],
      "avg": 31.71,
      "max": 45.8,
      "maxBlock": 15,
      "min": 23.83,
      "minBlock": 25,
      "spread3h": 11.4,
      "spreadLowAvg": 24.89,
      "spreadHighAvg": 36.29,
      "avg30d": 26.65,
      "spread30dAvg": 16.26,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 26.52,
          "priceAvg30d": 20.84
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.33,
          "priceAvg30d": 20.37
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.49,
          "priceAvg30d": 19.86
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.33,
          "priceAvg30d": 20.05
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.59,
          "priceAvg30d": 21.12
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.42,
          "priceAvg30d": 23.06
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.32,
          "priceAvg30d": 24.81
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.84,
          "priceAvg30d": 25.79
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.58,
          "priceAvg30d": 26.17
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.79,
          "priceAvg30d": 26.65
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.09,
          "priceAvg30d": 26.43
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 29.69,
          "priceAvg30d": 25.93
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 34.6,
          "priceAvg30d": 26.79
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 39.68,
          "priceAvg30d": 28.56
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 45.8,
          "priceAvg30d": 27.76
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 40.15,
          "priceAvg30d": 25.71
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 41.02,
          "priceAvg30d": 24.06
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 32.6,
          "priceAvg30d": 20.53
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.92,
          "priceAvg30d": 17.21
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.27,
          "priceAvg30d": 14.11
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.75,
          "priceAvg30d": 12.77
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.01,
          "priceAvg30d": 11.62
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.32,
          "priceAvg30d": 11.66
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.14,
          "priceAvg30d": 11.63
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 7.24,
          "priceAvg30d": 9.26
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 5.01,
          "priceAvg30d": 9.93
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.59,
          "priceAvg30d": 12.42
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.66,
          "priceAvg30d": 14.02
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.32,
          "priceAvg30d": 15.64
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.75,
          "priceAvg30d": 17.55
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.32,
          "priceAvg30d": 22.17
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 40.94,
          "priceAvg30d": 25.86
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 44.0,
          "priceAvg30d": 28.78
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 45.3,
          "priceAvg30d": 33.02
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 44.3,
          "priceAvg30d": 33.76
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 44.04,
          "priceAvg30d": 34.04
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 37.77,
          "priceAvg30d": 33.38
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 37.0,
          "priceAvg30d": 33.11
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.28,
          "priceAvg30d": 32.12
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 36.68,
          "priceAvg30d": 31.56
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.62,
          "priceAvg30d": 31.79
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.15,
          "priceAvg30d": 30.78
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.08,
          "priceAvg30d": 30.84
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.18,
          "priceAvg30d": 29.49
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 38.46,
          "priceAvg30d": 28.82
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 32.32,
          "priceAvg30d": 26.14
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 30.15,
          "priceAvg30d": 25.75
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.47,
          "priceAvg30d": 21.45
        }
      ],
      "avg": 27.79,
      "max": 45.8,
      "maxBlock": 15,
      "min": 5.01,
      "minBlock": 26,
      "spread3h": 27.08,
      "spreadLowAvg": 9.21,
      "spreadHighAvg": 36.29,
      "avg30d": 23.44,
      "spread30dAvg": 19.8,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 26.52,
          "priceAvg30d": 20.54
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.33,
          "priceAvg30d": 19.68
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.49,
          "priceAvg30d": 19.33
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.33,
          "priceAvg30d": 19.52
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.59,
          "priceAvg30d": 20.32
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.42,
          "priceAvg30d": 22.3
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.32,
          "priceAvg30d": 24.05
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.84,
          "priceAvg30d": 25.66
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.58,
          "priceAvg30d": 26.17
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.79,
          "priceAvg30d": 26.65
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.09,
          "priceAvg30d": 26.43
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 29.69,
          "priceAvg30d": 25.87
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 34.6,
          "priceAvg30d": 26.15
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 39.68,
          "priceAvg30d": 26.99
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 45.8,
          "priceAvg30d": 26.62
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 40.15,
          "priceAvg30d": 25.13
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 41.02,
          "priceAvg30d": 23.66
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 32.6,
          "priceAvg30d": 20.52
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.92,
          "priceAvg30d": 16.66
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.27,
          "priceAvg30d": 12.37
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.75,
          "priceAvg30d": 11.28
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.01,
          "priceAvg30d": 9.77
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.32,
          "priceAvg30d": 10.39
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.14,
          "priceAvg30d": 9.93
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 7.24,
          "priceAvg30d": 7.98
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 5.01,
          "priceAvg30d": 8.52
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.59,
          "priceAvg30d": 11.08
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.66,
          "priceAvg30d": 11.89
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.32,
          "priceAvg30d": 13.48
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.75,
          "priceAvg30d": 15.82
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.32,
          "priceAvg30d": 19.56
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 40.94,
          "priceAvg30d": 24.87
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 44.0,
          "priceAvg30d": 28.24
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 45.3,
          "priceAvg30d": 32.64
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 44.3,
          "priceAvg30d": 33.38
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 44.04,
          "priceAvg30d": 33.92
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 37.77,
          "priceAvg30d": 32.94
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 37.0,
          "priceAvg30d": 32.81
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.28,
          "priceAvg30d": 31.55
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 36.68,
          "priceAvg30d": 30.77
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.62,
          "priceAvg30d": 30.97
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.15,
          "priceAvg30d": 29.19
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.08,
          "priceAvg30d": 30.07
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.18,
          "priceAvg30d": 28.7
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 38.46,
          "priceAvg30d": 27.72
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 32.32,
          "priceAvg30d": 24.91
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 30.15,
          "priceAvg30d": 24.91
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.47,
          "priceAvg30d": 21.0
        }
      ],
      "avg": 27.79,
      "max": 45.8,
      "maxBlock": 15,
      "min": 5.01,
      "minBlock": 26,
      "spread3h": 27.08,
      "spreadLowAvg": 9.21,
      "spreadHighAvg": 36.29,
      "avg30d": 22.56,
      "spread30dAvg": 21.33,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 26.52,
          "priceAvg30d": 20.04
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.33,
          "priceAvg30d": 19.56
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.49,
          "priceAvg30d": 18.98
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.33,
          "priceAvg30d": 19.01
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.59,
          "priceAvg30d": 20.1
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.42,
          "priceAvg30d": 21.98
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.32,
          "priceAvg30d": 23.87
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.84,
          "priceAvg30d": 25.13
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.58,
          "priceAvg30d": 25.74
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.79,
          "priceAvg30d": 26.13
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.09,
          "priceAvg30d": 26.03
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 29.69,
          "priceAvg30d": 25.6
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 34.6,
          "priceAvg30d": 26.55
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 39.68,
          "priceAvg30d": 27.99
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 45.8,
          "priceAvg30d": 27.13
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 40.15,
          "priceAvg30d": 25.35
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 41.02,
          "priceAvg30d": 23.28
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 32.6,
          "priceAvg30d": 19.58
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.92,
          "priceAvg30d": 16.03
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.27,
          "priceAvg30d": 12.92
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.75,
          "priceAvg30d": 11.71
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.01,
          "priceAvg30d": 10.25
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.32,
          "priceAvg30d": 9.81
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.14,
          "priceAvg30d": 10.0
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 7.24,
          "priceAvg30d": 8.12
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 5.01,
          "priceAvg30d": 8.47
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.59,
          "priceAvg30d": 11.12
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.66,
          "priceAvg30d": 12.61
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.32,
          "priceAvg30d": 14.28
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.75,
          "priceAvg30d": 16.84
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.32,
          "priceAvg30d": 21.53
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 40.94,
          "priceAvg30d": 25.29
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 44.0,
          "priceAvg30d": 28.78
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 45.3,
          "priceAvg30d": 33.02
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 44.3,
          "priceAvg30d": 33.6
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 44.04,
          "priceAvg30d": 34.04
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 37.77,
          "priceAvg30d": 33.38
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 37.0,
          "priceAvg30d": 33.11
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.28,
          "priceAvg30d": 32.12
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 36.68,
          "priceAvg30d": 31.56
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.62,
          "priceAvg30d": 31.79
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.15,
          "priceAvg30d": 30.78
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.08,
          "priceAvg30d": 30.74
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.18,
          "priceAvg30d": 29.15
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 38.46,
          "priceAvg30d": 28.51
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 32.32,
          "priceAvg30d": 25.77
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 30.15,
          "priceAvg30d": 24.73
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.47,
          "priceAvg30d": 20.78
        }
      ],
      "avg": 27.79,
      "max": 45.8,
      "maxBlock": 15,
      "min": 5.01,
      "minBlock": 26,
      "spread3h": 27.08,
      "spreadLowAvg": 9.21,
      "spreadHighAvg": 36.29,
      "avg30d": 22.77,
      "spread30dAvg": 20.57,
      "historyDays": 30
    }
  }
};
