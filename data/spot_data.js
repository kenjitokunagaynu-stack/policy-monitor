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
  "targetDate": "2026-12-13",
  "fetchedAt": "2026-12-13T19:48:44+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 21.39,
        "priceAvg30d": 25.92
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 20.88,
        "priceAvg30d": 25.27
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 20.52,
        "priceAvg30d": 25.03
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 21.04,
        "priceAvg30d": 25.21
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 21.04,
        "priceAvg30d": 25.39
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 21.89,
        "priceAvg30d": 26.39
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 22.05,
        "priceAvg30d": 26.77
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 22.15,
        "priceAvg30d": 27.09
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 21.43,
        "priceAvg30d": 27.42
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 21.57,
        "priceAvg30d": 27.69
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 22.78,
        "priceAvg30d": 28.09
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 22.14,
        "priceAvg30d": 28.47
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 23.01,
        "priceAvg30d": 30.26
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 23.01,
        "priceAvg30d": 31.47
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 21.21,
        "priceAvg30d": 31.54
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 21.21,
        "priceAvg30d": 30.48
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 20.0,
        "priceAvg30d": 29.78
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 18.0,
        "priceAvg30d": 28.64
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 15.66,
        "priceAvg30d": 26.06
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 11.86,
        "priceAvg30d": 22.97
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 12.76,
        "priceAvg30d": 21.48
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 11.92,
        "priceAvg30d": 20.27
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 12.6,
        "priceAvg30d": 19.57
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 15.1,
        "priceAvg30d": 18.61
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 20.0,
        "priceAvg30d": 16.94
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 20.03,
        "priceAvg30d": 17.05
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 20.69,
        "priceAvg30d": 21.03
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 21.18,
        "priceAvg30d": 22.88
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 21.19,
        "priceAvg30d": 24.25
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 22.15,
        "priceAvg30d": 26.9
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 23.33,
        "priceAvg30d": 29.89
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 24.23,
        "priceAvg30d": 32.87
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 25.42,
        "priceAvg30d": 34.78
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 25.64,
        "priceAvg30d": 35.77
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 26.32,
        "priceAvg30d": 35.78
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 26.74,
        "priceAvg30d": 35.41
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 26.44,
        "priceAvg30d": 35.0
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 26.44,
        "priceAvg30d": 34.69
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 26.99,
        "priceAvg30d": 34.14
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 27.0,
        "priceAvg30d": 33.33
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 26.33,
        "priceAvg30d": 33.16
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 25.96,
        "priceAvg30d": 32.68
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 25.4,
        "priceAvg30d": 32.34
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 24.06,
        "priceAvg30d": 30.98
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 22.88,
        "priceAvg30d": 31.09
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 21.73,
        "priceAvg30d": 29.26
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 21.21,
        "priceAvg30d": 28.87
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 20.03,
        "priceAvg30d": 26.05
      }
    ],
    "avg": 21.6,
    "max": 27.0,
    "maxBlock": 40,
    "min": 11.86,
    "minBlock": 20,
    "spread3h": 11.1,
    "spreadLowAvg": 15.16,
    "spreadHighAvg": 26.26,
    "avg30d": 28.02,
    "spread30dAvg": 16.24,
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
          "price": 24.86,
          "priceAvg30d": 29.34
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.86,
          "priceAvg30d": 23.75
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.86,
          "priceAvg30d": 23.72
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.86,
          "priceAvg30d": 24.21
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.86,
          "priceAvg30d": 24.83
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.86,
          "priceAvg30d": 25.37
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.75,
          "priceAvg30d": 26.27
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.86,
          "priceAvg30d": 26.66
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.86,
          "priceAvg30d": 26.72
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.86,
          "priceAvg30d": 27.16
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.86,
          "priceAvg30d": 28.18
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.86,
          "priceAvg30d": 29.07
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.86,
          "priceAvg30d": 30.14
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.74,
          "priceAvg30d": 32.21
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.86,
          "priceAvg30d": 29.0
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.86,
          "priceAvg30d": 27.65
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.84,
          "priceAvg30d": 26.4
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.64,
          "priceAvg30d": 25.12
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.7,
          "priceAvg30d": 23.63
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.72,
          "priceAvg30d": 20.99
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.0,
          "priceAvg30d": 19.35
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 12.0,
          "priceAvg30d": 19.13
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.9,
          "priceAvg30d": 20.43
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.9,
          "priceAvg30d": 18.92
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.0,
          "priceAvg30d": 18.63
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 12.0,
          "priceAvg30d": 17.88
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.28,
          "priceAvg30d": 22.14
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.93,
          "priceAvg30d": 25.44
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.7,
          "priceAvg30d": 27.04
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.86,
          "priceAvg30d": 30.24
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.89,
          "priceAvg30d": 31.81
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.71,
          "priceAvg30d": 37.31
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 29.62,
          "priceAvg30d": 38.5
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 29.87,
          "priceAvg30d": 38.37
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.0,
          "priceAvg30d": 37.7
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 34.32,
          "priceAvg30d": 36.62
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.62,
          "priceAvg30d": 35.98
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 29.95,
          "priceAvg30d": 34.76
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 34.32,
          "priceAvg30d": 33.76
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 34.32,
          "priceAvg30d": 32.06
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 34.32,
          "priceAvg30d": 31.85
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.0,
          "priceAvg30d": 31.28
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 29.95,
          "priceAvg30d": 30.87
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.0,
          "priceAvg30d": 28.67
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.34,
          "priceAvg30d": 28.21
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.23,
          "priceAvg30d": 26.84
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.86,
          "priceAvg30d": 27.31
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.86,
          "priceAvg30d": 23.46
        }
      ],
      "avg": 23.82,
      "max": 34.32,
      "maxBlock": 36,
      "min": 10.72,
      "minBlock": 20,
      "spread3h": 15.05,
      "spreadLowAvg": 15.51,
      "spreadHighAvg": 30.56,
      "avg30d": 27.81,
      "spread30dAvg": 15.57,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.0,
          "priceAvg30d": 25.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.43,
          "priceAvg30d": 22.27
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.72,
          "priceAvg30d": 22.53
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.72,
          "priceAvg30d": 22.74
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.72,
          "priceAvg30d": 24.19
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 15.59,
          "priceAvg30d": 25.17
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.69,
          "priceAvg30d": 25.98
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.78,
          "priceAvg30d": 26.64
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.7,
          "priceAvg30d": 26.75
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.73,
          "priceAvg30d": 27.07
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.01,
          "priceAvg30d": 27.64
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.83,
          "priceAvg30d": 28.45
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.22,
          "priceAvg30d": 29.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.22,
          "priceAvg30d": 30.9
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 21.7,
          "priceAvg30d": 28.35
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 21.98,
          "priceAvg30d": 25.62
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 21.6,
          "priceAvg30d": 25.09
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.5,
          "priceAvg30d": 23.71
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.72,
          "priceAvg30d": 21.79
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.72,
          "priceAvg30d": 19.25
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.43,
          "priceAvg30d": 17.22
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.29,
          "priceAvg30d": 16.11
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.29,
          "priceAvg30d": 15.3
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.29,
          "priceAvg30d": 15.18
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.29,
          "priceAvg30d": 14.83
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.29,
          "priceAvg30d": 14.79
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.43,
          "priceAvg30d": 17.66
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.43,
          "priceAvg30d": 20.22
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.72,
          "priceAvg30d": 22.3
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.55,
          "priceAvg30d": 26.67
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.8,
          "priceAvg30d": 29.6
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.19,
          "priceAvg30d": 33.16
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 29.62,
          "priceAvg30d": 34.75
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 29.87,
          "priceAvg30d": 35.52
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.0,
          "priceAvg30d": 35.39
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 34.32,
          "priceAvg30d": 35.04
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.62,
          "priceAvg30d": 34.57
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 29.95,
          "priceAvg30d": 33.82
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 34.32,
          "priceAvg30d": 33.4
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 34.32,
          "priceAvg30d": 32.22
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 34.32,
          "priceAvg30d": 31.7
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.0,
          "priceAvg30d": 30.94
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 29.95,
          "priceAvg30d": 30.18
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.0,
          "priceAvg30d": 29.48
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.34,
          "priceAvg30d": 28.06
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.23,
          "priceAvg30d": 26.5
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.99,
          "priceAvg30d": 25.58
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.71,
          "priceAvg30d": 23.48
        }
      ],
      "avg": 20.52,
      "max": 34.32,
      "maxBlock": 36,
      "min": 10.29,
      "minBlock": 22,
      "spread3h": 20.11,
      "spreadLowAvg": 10.46,
      "spreadHighAvg": 30.56,
      "avg30d": 26.1,
      "spread30dAvg": 17.06,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.06,
          "priceAvg30d": 27.64
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.06,
          "priceAvg30d": 27.47
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.99,
          "priceAvg30d": 27.13
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.06,
          "priceAvg30d": 27.0
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.06,
          "priceAvg30d": 26.86
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.99,
          "priceAvg30d": 26.96
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.39,
          "priceAvg30d": 27.12
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.86,
          "priceAvg30d": 27.21
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.7,
          "priceAvg30d": 27.39
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.73,
          "priceAvg30d": 27.7
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.01,
          "priceAvg30d": 28.07
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.83,
          "priceAvg30d": 29.11
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.22,
          "priceAvg30d": 30.98
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.22,
          "priceAvg30d": 32.68
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 21.7,
          "priceAvg30d": 32.89
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 21.98,
          "priceAvg30d": 32.24
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 21.6,
          "priceAvg30d": 30.52
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.5,
          "priceAvg30d": 29.69
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.2,
          "priceAvg30d": 29.14
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 22.83,
          "priceAvg30d": 27.01
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.99,
          "priceAvg30d": 26.09
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.99,
          "priceAvg30d": 24.91
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.99,
          "priceAvg30d": 24.07
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.06,
          "priceAvg30d": 23.52
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.06,
          "priceAvg30d": 22.65
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.25,
          "priceAvg30d": 23.05
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.16,
          "priceAvg30d": 25.65
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.18,
          "priceAvg30d": 27.39
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.84,
          "priceAvg30d": 28.23
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.42,
          "priceAvg30d": 29.71
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 26.1,
          "priceAvg30d": 31.96
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.19,
          "priceAvg30d": 35.53
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.0,
          "priceAvg30d": 36.27
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.32,
          "priceAvg30d": 37.23
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.0,
          "priceAvg30d": 37.08
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 34.32,
          "priceAvg30d": 36.44
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.62,
          "priceAvg30d": 35.77
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 29.95,
          "priceAvg30d": 35.65
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 34.32,
          "priceAvg30d": 35.37
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 34.32,
          "priceAvg30d": 34.9
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 34.32,
          "priceAvg30d": 34.58
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.0,
          "priceAvg30d": 33.92
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 29.95,
          "priceAvg30d": 32.81
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.0,
          "priceAvg30d": 32.18
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.83,
          "priceAvg30d": 33.01
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.87,
          "priceAvg30d": 31.05
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.99,
          "priceAvg30d": 30.16
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.71,
          "priceAvg30d": 28.3
        }
      ],
      "avg": 25.89,
      "max": 34.32,
      "maxBlock": 34,
      "min": 21.5,
      "minBlock": 18,
      "spread3h": 6.82,
      "spreadLowAvg": 22.55,
      "spreadHighAvg": 29.37,
      "avg30d": 30.05,
      "spread30dAvg": 12.59,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.03,
          "priceAvg30d": 27.43
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.99,
          "priceAvg30d": 27.57
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.05,
          "priceAvg30d": 27.68
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.05,
          "priceAvg30d": 27.65
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.14,
          "priceAvg30d": 27.91
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.61,
          "priceAvg30d": 28.29
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.61,
          "priceAvg30d": 28.82
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.81,
          "priceAvg30d": 29.1
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.7,
          "priceAvg30d": 29.24
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.73,
          "priceAvg30d": 29.41
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.99,
          "priceAvg30d": 29.55
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.81,
          "priceAvg30d": 29.96
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.89,
          "priceAvg30d": 31.24
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.14,
          "priceAvg30d": 32.69
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 21.7,
          "priceAvg30d": 33.4
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 21.98,
          "priceAvg30d": 32.7
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 21.6,
          "priceAvg30d": 32.15
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.5,
          "priceAvg30d": 30.72
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.82,
          "priceAvg30d": 29.51
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.82,
          "priceAvg30d": 26.7
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 21.14,
          "priceAvg30d": 25.76
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 20.03,
          "priceAvg30d": 24.94
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 20.03,
          "priceAvg30d": 24.67
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 20.03,
          "priceAvg30d": 23.73
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 20.58,
          "priceAvg30d": 21.87
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 20.58,
          "priceAvg30d": 22.37
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 21.57,
          "priceAvg30d": 25.17
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 21.9,
          "priceAvg30d": 26.71
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 21.73,
          "priceAvg30d": 27.71
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.22,
          "priceAvg30d": 29.97
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.99,
          "priceAvg30d": 32.34
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.38,
          "priceAvg30d": 34.75
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.0,
          "priceAvg30d": 36.61
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.29,
          "priceAvg30d": 37.21
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.99,
          "priceAvg30d": 37.26
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 26.29,
          "priceAvg30d": 37.15
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.61,
          "priceAvg30d": 36.52
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 26.58,
          "priceAvg30d": 36.36
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 26.6,
          "priceAvg30d": 35.7
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.29,
          "priceAvg30d": 35.16
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.25,
          "priceAvg30d": 34.86
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.96,
          "priceAvg30d": 34.87
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.0,
          "priceAvg30d": 34.45
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.63,
          "priceAvg30d": 33.5
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.79,
          "priceAvg30d": 33.61
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 31.25
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.99,
          "priceAvg30d": 30.62
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.21,
          "priceAvg30d": 28.85
        }
      ],
      "avg": 22.95,
      "max": 26.99,
      "maxBlock": 35,
      "min": 18.82,
      "minBlock": 19,
      "spread3h": 5.01,
      "spreadLowAvg": 20.85,
      "spreadHighAvg": 25.86,
      "avg30d": 30.54,
      "spread30dAvg": 13.34,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.27,
          "priceAvg30d": 22.57
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.04,
          "priceAvg30d": 21.92
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.04,
          "priceAvg30d": 20.99
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.08,
          "priceAvg30d": 20.98
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.39,
          "priceAvg30d": 22.09
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.4,
          "priceAvg30d": 24.05
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 13.31,
          "priceAvg30d": 25.31
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.81,
          "priceAvg30d": 26.42
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.7,
          "priceAvg30d": 26.95
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.73,
          "priceAvg30d": 27.04
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.99,
          "priceAvg30d": 26.72
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.07,
          "priceAvg30d": 26.36
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 17.0,
          "priceAvg30d": 27.94
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.14,
          "priceAvg30d": 28.9
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 21.7,
          "priceAvg30d": 29.77
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 21.98,
          "priceAvg30d": 28.4
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.99,
          "priceAvg30d": 28.42
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.04,
          "priceAvg30d": 27.2
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.22,
          "priceAvg30d": 26.45
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.13,
          "priceAvg30d": 23.81
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.0,
          "priceAvg30d": 22.07
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.27,
          "priceAvg30d": 21.16
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.89,
          "priceAvg30d": 21.47
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 12.87,
          "priceAvg30d": 21.34
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 13.95,
          "priceAvg30d": 17.95
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.29,
          "priceAvg30d": 18.15
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.02,
          "priceAvg30d": 22.46
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 21.9,
          "priceAvg30d": 23.67
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 21.73,
          "priceAvg30d": 24.21
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.22,
          "priceAvg30d": 26.71
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.0,
          "priceAvg30d": 27.97
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.38,
          "priceAvg30d": 30.34
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.51,
          "priceAvg30d": 31.62
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.66,
          "priceAvg30d": 33.15
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 19.29,
          "priceAvg30d": 33.34
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.38,
          "priceAvg30d": 33.32
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.61,
          "priceAvg30d": 32.76
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 26.58,
          "priceAvg30d": 32.4
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 26.6,
          "priceAvg30d": 31.95
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.29,
          "priceAvg30d": 30.85
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.25,
          "priceAvg30d": 32.23
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.96,
          "priceAvg30d": 30.89
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.0,
          "priceAvg30d": 31.22
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.63,
          "priceAvg30d": 29.23
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.79,
          "priceAvg30d": 29.64
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.01,
          "priceAvg30d": 27.01
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 26.19
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 20.92
        }
      ],
      "avg": 17.77,
      "max": 26.61,
      "maxBlock": 37,
      "min": 9.39,
      "minBlock": 5,
      "spread3h": 10.35,
      "spreadLowAvg": 12.78,
      "spreadHighAvg": 23.13,
      "avg30d": 26.59,
      "spread30dAvg": 13.63,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.27,
          "priceAvg30d": 22.57
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.04,
          "priceAvg30d": 21.92
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.04,
          "priceAvg30d": 20.99
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.08,
          "priceAvg30d": 20.97
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.39,
          "priceAvg30d": 22.02
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.4,
          "priceAvg30d": 24.03
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 13.31,
          "priceAvg30d": 25.06
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.81,
          "priceAvg30d": 26.17
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.7,
          "priceAvg30d": 26.51
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.73,
          "priceAvg30d": 26.65
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.99,
          "priceAvg30d": 26.09
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.07,
          "priceAvg30d": 25.6
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 17.0,
          "priceAvg30d": 27.19
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.14,
          "priceAvg30d": 28.57
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 21.7,
          "priceAvg30d": 29.53
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 21.98,
          "priceAvg30d": 28.34
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.99,
          "priceAvg30d": 28.42
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.04,
          "priceAvg30d": 27.2
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.22,
          "priceAvg30d": 26.45
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.13,
          "priceAvg30d": 23.81
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.0,
          "priceAvg30d": 22.0
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.27,
          "priceAvg30d": 21.05
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.89,
          "priceAvg30d": 21.47
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 12.87,
          "priceAvg30d": 21.39
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 13.95,
          "priceAvg30d": 17.95
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.29,
          "priceAvg30d": 18.15
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.02,
          "priceAvg30d": 22.46
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 21.9,
          "priceAvg30d": 23.57
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 21.73,
          "priceAvg30d": 24.15
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.22,
          "priceAvg30d": 26.7
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.0,
          "priceAvg30d": 27.96
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.38,
          "priceAvg30d": 30.34
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.51,
          "priceAvg30d": 31.62
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.66,
          "priceAvg30d": 33.15
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 19.29,
          "priceAvg30d": 33.34
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.38,
          "priceAvg30d": 33.32
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.61,
          "priceAvg30d": 32.76
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 26.58,
          "priceAvg30d": 32.4
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 26.6,
          "priceAvg30d": 31.93
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.29,
          "priceAvg30d": 30.85
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.25,
          "priceAvg30d": 32.23
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.96,
          "priceAvg30d": 30.89
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.0,
          "priceAvg30d": 31.22
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.63,
          "priceAvg30d": 29.23
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.79,
          "priceAvg30d": 29.34
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.01,
          "priceAvg30d": 26.75
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 26.19
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 20.92
        }
      ],
      "avg": 17.77,
      "max": 26.61,
      "maxBlock": 37,
      "min": 9.39,
      "minBlock": 5,
      "spread3h": 10.35,
      "spreadLowAvg": 12.78,
      "spreadHighAvg": 23.13,
      "avg30d": 26.49,
      "spread30dAvg": 13.45,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.27,
          "priceAvg30d": 22.12
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.04,
          "priceAvg30d": 21.04
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.04,
          "priceAvg30d": 20.63
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.08,
          "priceAvg30d": 20.79
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.39,
          "priceAvg30d": 21.68
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.4,
          "priceAvg30d": 23.62
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 13.31,
          "priceAvg30d": 24.75
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.2,
          "priceAvg30d": 25.77
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.2,
          "priceAvg30d": 26.0
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 26.3
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.2,
          "priceAvg30d": 25.89
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.07,
          "priceAvg30d": 25.6
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 17.0,
          "priceAvg30d": 26.84
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.69,
          "priceAvg30d": 28.39
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 19.07,
          "priceAvg30d": 29.4
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 17.0,
          "priceAvg30d": 28.12
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.99,
          "priceAvg30d": 27.3
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.04,
          "priceAvg30d": 24.63
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.22,
          "priceAvg30d": 21.13
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.13,
          "priceAvg30d": 17.31
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.0,
          "priceAvg30d": 15.54
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.27,
          "priceAvg30d": 14.12
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.89,
          "priceAvg30d": 13.66
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 12.87,
          "priceAvg30d": 14.07
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 13.95,
          "priceAvg30d": 11.35
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.29,
          "priceAvg30d": 11.63
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.99,
          "priceAvg30d": 14.96
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.99,
          "priceAvg30d": 16.83
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.99,
          "priceAvg30d": 17.61
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 11.29,
          "priceAvg30d": 19.94
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 14.55,
          "priceAvg30d": 23.28
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 14.55,
          "priceAvg30d": 27.65
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 15.66,
          "priceAvg30d": 30.55
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.66,
          "priceAvg30d": 32.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 17.98,
          "priceAvg30d": 33.34
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.11,
          "priceAvg30d": 33.17
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 16.69,
          "priceAvg30d": 32.4
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.69,
          "priceAvg30d": 32.04
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 16.69,
          "priceAvg30d": 31.63
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.98,
          "priceAvg30d": 30.63
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.98,
          "priceAvg30d": 31.6
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.69,
          "priceAvg30d": 30.35
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.0,
          "priceAvg30d": 30.62
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 14.55,
          "priceAvg30d": 28.93
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 12.6,
          "priceAvg30d": 29.1
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.01,
          "priceAvg30d": 26.28
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 25.73
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 20.72
        }
      ],
      "avg": 14.0,
      "max": 20.0,
      "maxBlock": 10,
      "min": 9.39,
      "minBlock": 5,
      "spread3h": 5.65,
      "spreadLowAvg": 12.18,
      "spreadHighAvg": 17.83,
      "avg30d": 24.33,
      "spread30dAvg": 18.39,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.27,
          "priceAvg30d": 21.48
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.04,
          "priceAvg30d": 20.25
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.04,
          "priceAvg30d": 19.94
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.08,
          "priceAvg30d": 20.13
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.39,
          "priceAvg30d": 21.07
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.4,
          "priceAvg30d": 22.9
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 13.31,
          "priceAvg30d": 24.44
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.2,
          "priceAvg30d": 25.48
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.2,
          "priceAvg30d": 25.86
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 26.18
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.2,
          "priceAvg30d": 25.62
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.07,
          "priceAvg30d": 25.15
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 17.0,
          "priceAvg30d": 25.75
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.69,
          "priceAvg30d": 27.88
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 19.07,
          "priceAvg30d": 28.88
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 17.0,
          "priceAvg30d": 27.67
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.87,
          "priceAvg30d": 26.46
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.04,
          "priceAvg30d": 23.82
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.22,
          "priceAvg30d": 19.34
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.39,
          "priceAvg30d": 14.36
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.0,
          "priceAvg30d": 13.06
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.27,
          "priceAvg30d": 11.07
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.89,
          "priceAvg30d": 11.08
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 12.87,
          "priceAvg30d": 10.6
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 13.95,
          "priceAvg30d": 8.6
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.29,
          "priceAvg30d": 9.08
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.39,
          "priceAvg30d": 12.87
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.99,
          "priceAvg30d": 13.99
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.22,
          "priceAvg30d": 15.17
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.39,
          "priceAvg30d": 17.77
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 12.6,
          "priceAvg30d": 20.85
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 12.87,
          "priceAvg30d": 26.61
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 15.66,
          "priceAvg30d": 30.35
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.66,
          "priceAvg30d": 32.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 17.98,
          "priceAvg30d": 33.34
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.11,
          "priceAvg30d": 33.17
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 16.69,
          "priceAvg30d": 32.4
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.69,
          "priceAvg30d": 32.04
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 16.69,
          "priceAvg30d": 31.63
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.98,
          "priceAvg30d": 30.61
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.98,
          "priceAvg30d": 31.26
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.69,
          "priceAvg30d": 30.21
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.0,
          "priceAvg30d": 30.24
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 14.55,
          "priceAvg30d": 28.68
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 12.6,
          "priceAvg30d": 28.74
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.01,
          "priceAvg30d": 25.56
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 25.05
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 20.69
        }
      ],
      "avg": 13.79,
      "max": 20.0,
      "maxBlock": 10,
      "min": 9.22,
      "minBlock": 29,
      "spread3h": 6.74,
      "spreadLowAvg": 11.09,
      "spreadHighAvg": 17.83,
      "avg30d": 23.34,
      "spread30dAvg": 20.66,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.27,
          "priceAvg30d": 21.63
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.04,
          "priceAvg30d": 20.45
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.04,
          "priceAvg30d": 19.78
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.08,
          "priceAvg30d": 19.88
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.39,
          "priceAvg30d": 20.75
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.4,
          "priceAvg30d": 22.82
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 13.31,
          "priceAvg30d": 24.18
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.2,
          "priceAvg30d": 25.16
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.2,
          "priceAvg30d": 25.74
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 26.08
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.2,
          "priceAvg30d": 25.8
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.07,
          "priceAvg30d": 25.57
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 17.0,
          "priceAvg30d": 26.8
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.69,
          "priceAvg30d": 27.97
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 19.07,
          "priceAvg30d": 28.83
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 17.0,
          "priceAvg30d": 27.76
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.99,
          "priceAvg30d": 26.9
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.04,
          "priceAvg30d": 24.07
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.22,
          "priceAvg30d": 20.23
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.13,
          "priceAvg30d": 16.56
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.0,
          "priceAvg30d": 14.95
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.27,
          "priceAvg30d": 13.38
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.89,
          "priceAvg30d": 12.87
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 12.87,
          "priceAvg30d": 13.19
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 13.95,
          "priceAvg30d": 10.61
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.29,
          "priceAvg30d": 10.65
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.99,
          "priceAvg30d": 14.37
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.99,
          "priceAvg30d": 16.03
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.99,
          "priceAvg30d": 16.85
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 11.29,
          "priceAvg30d": 19.53
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 14.55,
          "priceAvg30d": 22.68
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 14.55,
          "priceAvg30d": 27.64
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 15.66,
          "priceAvg30d": 30.55
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.66,
          "priceAvg30d": 32.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 17.98,
          "priceAvg30d": 33.18
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.11,
          "priceAvg30d": 33.17
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 16.69,
          "priceAvg30d": 32.4
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.69,
          "priceAvg30d": 32.04
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 16.69,
          "priceAvg30d": 31.63
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.98,
          "priceAvg30d": 30.63
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.98,
          "priceAvg30d": 31.6
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.69,
          "priceAvg30d": 30.35
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.0,
          "priceAvg30d": 30.52
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 14.55,
          "priceAvg30d": 28.6
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 12.6,
          "priceAvg30d": 28.79
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.01,
          "priceAvg30d": 25.93
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 24.76
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 20.27
        }
      ],
      "avg": 14.0,
      "max": 20.0,
      "maxBlock": 10,
      "min": 9.39,
      "minBlock": 5,
      "spread3h": 5.65,
      "spreadLowAvg": 12.18,
      "spreadHighAvg": 17.83,
      "avg30d": 23.9,
      "spread30dAvg": 19.27,
      "historyDays": 30
    }
  }
};
