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
  "targetDate": "2026-12-24",
  "fetchedAt": "2026-12-24T13:07:29+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 21.98,
        "priceAvg30d": 23.46
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 21.65,
        "priceAvg30d": 22.66
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 21.5,
        "priceAvg30d": 22.35
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 21.53,
        "priceAvg30d": 22.44
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 21.69,
        "priceAvg30d": 22.66
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 21.46,
        "priceAvg30d": 23.45
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 21.69,
        "priceAvg30d": 23.62
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 21.69,
        "priceAvg30d": 23.85
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 21.74,
        "priceAvg30d": 24.15
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 21.74,
        "priceAvg30d": 24.22
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 21.75,
        "priceAvg30d": 24.73
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 22.57,
        "priceAvg30d": 25.12
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 23.5,
        "priceAvg30d": 26.73
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 24.54,
        "priceAvg30d": 28.24
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 25.3,
        "priceAvg30d": 29.09
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 25.32,
        "priceAvg30d": 28.82
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 25.0,
        "priceAvg30d": 28.85
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 24.15,
        "priceAvg30d": 28.44
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 22.61,
        "priceAvg30d": 26.11
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 20.87,
        "priceAvg30d": 23.93
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 17.63,
        "priceAvg30d": 22.46
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 12.6,
        "priceAvg30d": 21.01
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 11.91,
        "priceAvg30d": 20.3
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 10.74,
        "priceAvg30d": 19.42
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 10.02,
        "priceAvg30d": 17.77
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 10.25,
        "priceAvg30d": 17.61
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 12.13,
        "priceAvg30d": 20.92
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 16.46,
        "priceAvg30d": 22.6
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 17.54,
        "priceAvg30d": 23.17
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 20.17,
        "priceAvg30d": 25.04
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 22.19,
        "priceAvg30d": 27.55
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 24.43,
        "priceAvg30d": 30.23
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 26.02,
        "priceAvg30d": 31.85
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 26.31,
        "priceAvg30d": 32.51
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 25.97,
        "priceAvg30d": 32.25
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 25.82,
        "priceAvg30d": 31.83
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 25.69,
        "priceAvg30d": 31.36
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 25.29,
        "priceAvg30d": 30.96
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 25.21,
        "priceAvg30d": 30.43
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 24.89,
        "priceAvg30d": 30.01
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 24.68,
        "priceAvg30d": 30.01
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 24.61,
        "priceAvg30d": 29.47
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 24.0,
        "priceAvg30d": 28.99
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 23.37,
        "priceAvg30d": 28.02
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 23.56,
        "priceAvg30d": 27.51
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 22.62,
        "priceAvg30d": 25.86
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 22.61,
        "priceAvg30d": 25.66
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 21.3,
        "priceAvg30d": 23.31
      }
    ],
    "avg": 21.46,
    "max": 26.31,
    "maxBlock": 34,
    "min": 10.02,
    "minBlock": 25,
    "spread3h": 12.67,
    "spreadLowAvg": 12.35,
    "spreadHighAvg": 25.02,
    "avg30d": 25.85,
    "spread30dAvg": 12.96,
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
          "price": 26.0,
          "priceAvg30d": 28.46
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.65,
          "priceAvg30d": 23.59
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 26.16,
          "priceAvg30d": 22.93
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 27.02,
          "priceAvg30d": 23.73
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.79,
          "priceAvg30d": 24.14
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.75,
          "priceAvg30d": 24.72
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 28.14,
          "priceAvg30d": 25.24
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 28.16,
          "priceAvg30d": 25.61
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 28.02,
          "priceAvg30d": 25.51
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.8,
          "priceAvg30d": 25.83
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.35,
          "priceAvg30d": 26.56
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 27.56,
          "priceAvg30d": 27.43
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.39,
          "priceAvg30d": 29.09
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 31.44,
          "priceAvg30d": 32.63
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.75,
          "priceAvg30d": 29.62
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 27.52,
          "priceAvg30d": 30.09
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 31.44,
          "priceAvg30d": 28.32
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.87,
          "priceAvg30d": 28.23
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.19,
          "priceAvg30d": 26.22
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 22.75,
          "priceAvg30d": 23.63
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.57,
          "priceAvg30d": 22.38
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 22.57,
          "priceAvg30d": 21.75
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.57,
          "priceAvg30d": 22.58
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 12.14,
          "priceAvg30d": 21.46
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.44,
          "priceAvg30d": 20.32
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.44,
          "priceAvg30d": 19.1
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.6,
          "priceAvg30d": 24.0
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.12,
          "priceAvg30d": 27.01
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.75,
          "priceAvg30d": 27.31
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.57,
          "priceAvg30d": 31.39
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.26,
          "priceAvg30d": 32.16
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.45,
          "priceAvg30d": 36.73
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.89,
          "priceAvg30d": 37.32
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.0,
          "priceAvg30d": 37.33
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.62,
          "priceAvg30d": 36.9
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 26.22,
          "priceAvg30d": 36.79
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.69,
          "priceAvg30d": 36.29
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 28.56,
          "priceAvg30d": 33.98
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.99,
          "priceAvg30d": 32.75
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.45,
          "priceAvg30d": 31.23
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.7,
          "priceAvg30d": 31.45
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.82,
          "priceAvg30d": 30.37
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.03,
          "priceAvg30d": 29.26
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.2,
          "priceAvg30d": 29.46
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.61,
          "priceAvg30d": 28.07
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.2,
          "priceAvg30d": 25.63
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.98,
          "priceAvg30d": 27.95
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.58,
          "priceAvg30d": 24.71
        }
      ],
      "avg": 24.22,
      "max": 31.44,
      "maxBlock": 14,
      "min": 10.44,
      "minBlock": 25,
      "spread3h": 12.6,
      "spreadLowAvg": 15.07,
      "spreadHighAvg": 27.67,
      "avg30d": 28.07,
      "spread30dAvg": 13.54,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.07,
          "priceAvg30d": 23.27
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.68,
          "priceAvg30d": 20.18
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.61,
          "priceAvg30d": 20.8
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.61,
          "priceAvg30d": 21.59
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.6,
          "priceAvg30d": 22.67
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.61,
          "priceAvg30d": 23.64
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.61,
          "priceAvg30d": 24.28
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.61,
          "priceAvg30d": 24.34
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.73,
          "priceAvg30d": 24.3
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.8,
          "priceAvg30d": 24.43
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.94,
          "priceAvg30d": 24.92
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.64,
          "priceAvg30d": 25.63
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.33,
          "priceAvg30d": 26.5
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 31.44,
          "priceAvg30d": 28.88
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.0,
          "priceAvg30d": 28.28
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.2,
          "priceAvg30d": 27.37
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 31.44,
          "priceAvg30d": 26.29
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.21,
          "priceAvg30d": 26.3
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.21,
          "priceAvg30d": 23.87
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 22.75,
          "priceAvg30d": 21.43
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 20.0,
          "priceAvg30d": 19.0
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 19.19,
          "priceAvg30d": 17.58
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 15.4,
          "priceAvg30d": 16.84
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 12.14,
          "priceAvg30d": 16.96
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.02,
          "priceAvg30d": 16.07
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.78,
          "priceAvg30d": 15.62
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.6,
          "priceAvg30d": 17.97
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.12,
          "priceAvg30d": 20.87
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 18.22,
          "priceAvg30d": 22.82
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 18.78,
          "priceAvg30d": 26.18
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 20.74,
          "priceAvg30d": 29.02
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.2,
          "priceAvg30d": 32.2
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.89,
          "priceAvg30d": 33.24
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.0,
          "priceAvg30d": 34.03
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.62,
          "priceAvg30d": 33.51
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 26.22,
          "priceAvg30d": 33.2
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.69,
          "priceAvg30d": 33.17
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 28.56,
          "priceAvg30d": 32.01
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.99,
          "priceAvg30d": 31.71
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.45,
          "priceAvg30d": 31.0
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.7,
          "priceAvg30d": 31.01
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.82,
          "priceAvg30d": 29.72
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.03,
          "priceAvg30d": 28.17
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.2,
          "priceAvg30d": 29.36
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.61,
          "priceAvg30d": 27.11
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.2,
          "priceAvg30d": 24.41
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.98,
          "priceAvg30d": 23.97
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.58,
          "priceAvg30d": 22.57
        }
      ],
      "avg": 22.37,
      "max": 31.44,
      "maxBlock": 14,
      "min": 9.78,
      "minBlock": 26,
      "spread3h": 12.18,
      "spreadLowAvg": 13.08,
      "spreadHighAvg": 25.26,
      "avg30d": 25.38,
      "spread30dAvg": 15.82,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.07,
          "priceAvg30d": 25.98
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.68,
          "priceAvg30d": 25.37
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.61,
          "priceAvg30d": 25.16
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.61,
          "priceAvg30d": 24.96
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.6,
          "priceAvg30d": 24.92
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.61,
          "priceAvg30d": 24.94
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.61,
          "priceAvg30d": 25.04
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.61,
          "priceAvg30d": 25.02
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.73,
          "priceAvg30d": 25.14
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.8,
          "priceAvg30d": 25.3
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.94,
          "priceAvg30d": 25.62
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.64,
          "priceAvg30d": 26.31
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.33,
          "priceAvg30d": 27.83
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 31.44,
          "priceAvg30d": 30.31
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 31.44,
          "priceAvg30d": 31.55
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 31.44,
          "priceAvg30d": 32.05
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 31.44,
          "priceAvg30d": 31.1
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 31.44,
          "priceAvg30d": 30.93
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.78,
          "priceAvg30d": 30.19
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 23.5,
          "priceAvg30d": 28.7
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.64,
          "priceAvg30d": 27.92
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 21.98,
          "priceAvg30d": 26.71
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 21.98,
          "priceAvg30d": 25.93
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 21.98,
          "priceAvg30d": 25.36
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 21.91,
          "priceAvg30d": 24.38
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.98,
          "priceAvg30d": 24.28
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.05,
          "priceAvg30d": 26.78
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.23,
          "priceAvg30d": 28.16
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.54,
          "priceAvg30d": 27.95
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.72,
          "priceAvg30d": 29.67
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.46,
          "priceAvg30d": 31.53
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.56,
          "priceAvg30d": 34.19
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.44,
          "priceAvg30d": 35.02
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 31.44,
          "priceAvg30d": 36.04
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.1,
          "priceAvg30d": 35.36
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.44,
          "priceAvg30d": 34.81
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.44,
          "priceAvg30d": 34.25
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 31.44,
          "priceAvg30d": 33.95
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 31.44,
          "priceAvg30d": 33.62
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 31.44,
          "priceAvg30d": 33.11
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.44,
          "priceAvg30d": 33.18
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 31.44,
          "priceAvg30d": 31.82
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.03,
          "priceAvg30d": 29.77
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.38,
          "priceAvg30d": 31.52
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.61,
          "priceAvg30d": 30.91
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.44,
          "priceAvg30d": 27.65
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.98,
          "priceAvg30d": 26.92
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.58,
          "priceAvg30d": 25.6
        }
      ],
      "avg": 25.57,
      "max": 31.44,
      "maxBlock": 14,
      "min": 21.91,
      "minBlock": 25,
      "spread3h": 5.84,
      "spreadLowAvg": 22.03,
      "spreadHighAvg": 27.87,
      "avg30d": 29.02,
      "spread30dAvg": 11.46,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.21,
          "priceAvg30d": 24.89
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.37,
          "priceAvg30d": 25.01
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.37,
          "priceAvg30d": 25.08
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.21,
          "priceAvg30d": 24.98
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.37,
          "priceAvg30d": 25.27
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.21,
          "priceAvg30d": 25.55
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.37,
          "priceAvg30d": 25.86
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.51,
          "priceAvg30d": 25.96
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.53,
          "priceAvg30d": 26.01
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.53,
          "priceAvg30d": 26.14
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 21.69,
          "priceAvg30d": 26.29
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.39,
          "priceAvg30d": 26.47
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.51,
          "priceAvg30d": 27.74
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.54,
          "priceAvg30d": 29.3
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.03,
          "priceAvg30d": 30.47
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.03,
          "priceAvg30d": 30.84
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.51,
          "priceAvg30d": 30.91
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.64,
          "priceAvg30d": 29.81
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 22.51,
          "priceAvg30d": 28.62
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 21.47,
          "priceAvg30d": 26.83
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 17.54,
          "priceAvg30d": 25.83
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.54,
          "priceAvg30d": 24.86
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 13.07,
          "priceAvg30d": 24.62
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 12.61,
          "priceAvg30d": 23.59
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.92,
          "priceAvg30d": 22.29
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 12.13,
          "priceAvg30d": 22.31
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 15.13,
          "priceAvg30d": 24.58
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 17.54,
          "priceAvg30d": 25.82
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 21.22,
          "priceAvg30d": 25.79
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 21.69,
          "priceAvg30d": 27.71
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.46,
          "priceAvg30d": 30.04
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.56,
          "priceAvg30d": 31.68
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 26.28,
          "priceAvg30d": 33.59
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.31,
          "priceAvg30d": 33.76
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.28,
          "priceAvg30d": 33.66
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.99,
          "priceAvg30d": 33.33
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.02,
          "priceAvg30d": 32.48
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.21,
          "priceAvg30d": 32.37
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.21,
          "priceAvg30d": 31.7
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.92,
          "priceAvg30d": 31.19
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.61,
          "priceAvg30d": 31.18
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.87,
          "priceAvg30d": 30.89
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.33,
          "priceAvg30d": 30.47
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.38,
          "priceAvg30d": 30.04
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.12,
          "priceAvg30d": 29.93
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.44,
          "priceAvg30d": 27.46
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.98,
          "priceAvg30d": 27.06
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.58,
          "priceAvg30d": 25.59
        }
      ],
      "avg": 21.89,
      "max": 26.31,
      "maxBlock": 34,
      "min": 11.92,
      "minBlock": 25,
      "spread3h": 10.93,
      "spreadLowAvg": 14.67,
      "spreadHighAvg": 25.6,
      "avg30d": 28.04,
      "spread30dAvg": 10.09,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.29,
          "priceAvg30d": 19.23
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.29,
          "priceAvg30d": 18.78
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 17.05
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.09,
          "priceAvg30d": 17.05
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.37,
          "priceAvg30d": 17.99
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.74,
          "priceAvg30d": 19.18
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 19.83
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.0,
          "priceAvg30d": 21.23
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.0,
          "priceAvg30d": 21.47
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 12.0,
          "priceAvg30d": 21.38
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.38,
          "priceAvg30d": 21.29
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.66,
          "priceAvg30d": 20.88
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.66,
          "priceAvg30d": 22.27
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.56,
          "priceAvg30d": 23.91
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.03,
          "priceAvg30d": 25.15
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.03,
          "priceAvg30d": 23.99
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.51,
          "priceAvg30d": 24.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.0,
          "priceAvg30d": 25.01
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.49,
          "priceAvg30d": 24.17
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.25,
          "priceAvg30d": 21.59
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 17.54,
          "priceAvg30d": 20.99
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.54,
          "priceAvg30d": 19.48
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 13.07,
          "priceAvg30d": 20.34
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.66,
          "priceAvg30d": 20.36
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.93,
          "priceAvg30d": 16.86
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.93,
          "priceAvg30d": 16.35
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.49,
          "priceAvg30d": 20.94
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.62,
          "priceAvg30d": 22.28
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.49,
          "priceAvg30d": 21.89
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.97,
          "priceAvg30d": 23.3
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.6,
          "priceAvg30d": 23.3
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.56,
          "priceAvg30d": 25.85
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.32,
          "priceAvg30d": 25.84
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.32,
          "priceAvg30d": 27.23
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.32,
          "priceAvg30d": 26.97
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.0,
          "priceAvg30d": 26.86
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.34,
          "priceAvg30d": 27.05
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 26.75
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 20.3,
          "priceAvg30d": 26.74
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.36,
          "priceAvg30d": 25.73
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 22.5,
          "priceAvg30d": 26.8
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.04,
          "priceAvg30d": 25.7
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 15.03,
          "priceAvg30d": 27.1
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.74,
          "priceAvg30d": 25.54
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 15.72,
          "priceAvg30d": 25.21
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 20.91
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 20.93
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 15.46
        }
      ],
      "avg": 15.94,
      "max": 25.56,
      "maxBlock": 32,
      "min": 9.93,
      "minBlock": 25,
      "spread3h": 8.62,
      "spreadLowAvg": 12.05,
      "spreadHighAvg": 20.67,
      "avg30d": 22.47,
      "spread30dAvg": 11.26,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.29,
          "priceAvg30d": 19.23
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.29,
          "priceAvg30d": 18.78
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 17.05
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.09,
          "priceAvg30d": 17.03
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.37,
          "priceAvg30d": 17.93
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.74,
          "priceAvg30d": 19.17
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 19.82
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.0,
          "priceAvg30d": 21.21
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.0,
          "priceAvg30d": 21.46
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 12.0,
          "priceAvg30d": 21.36
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.38,
          "priceAvg30d": 21.27
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.66,
          "priceAvg30d": 20.81
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.66,
          "priceAvg30d": 22.18
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.56,
          "priceAvg30d": 23.91
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.03,
          "priceAvg30d": 25.15
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.03,
          "priceAvg30d": 23.99
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.51,
          "priceAvg30d": 24.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.0,
          "priceAvg30d": 25.01
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.49,
          "priceAvg30d": 24.17
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.25,
          "priceAvg30d": 21.59
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 17.54,
          "priceAvg30d": 20.99
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.54,
          "priceAvg30d": 19.48
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 13.07,
          "priceAvg30d": 20.34
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.66,
          "priceAvg30d": 20.36
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.93,
          "priceAvg30d": 16.86
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.93,
          "priceAvg30d": 16.35
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.49,
          "priceAvg30d": 20.94
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.62,
          "priceAvg30d": 22.28
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.49,
          "priceAvg30d": 21.89
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.97,
          "priceAvg30d": 23.3
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.6,
          "priceAvg30d": 23.3
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.56,
          "priceAvg30d": 25.85
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.32,
          "priceAvg30d": 25.84
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.32,
          "priceAvg30d": 27.23
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.32,
          "priceAvg30d": 26.97
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.0,
          "priceAvg30d": 26.86
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.34,
          "priceAvg30d": 27.05
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 26.75
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 20.3,
          "priceAvg30d": 26.74
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.36,
          "priceAvg30d": 25.73
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 22.5,
          "priceAvg30d": 26.8
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.04,
          "priceAvg30d": 25.7
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 15.03,
          "priceAvg30d": 27.1
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.74,
          "priceAvg30d": 25.54
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 15.72,
          "priceAvg30d": 25.21
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 20.91
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 20.93
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 15.46
        }
      ],
      "avg": 15.94,
      "max": 25.56,
      "maxBlock": 32,
      "min": 9.93,
      "minBlock": 25,
      "spread3h": 8.62,
      "spreadLowAvg": 12.05,
      "spreadHighAvg": 20.67,
      "avg30d": 22.47,
      "spread30dAvg": 11.26,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.29,
          "priceAvg30d": 18.07
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.29,
          "priceAvg30d": 16.76
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 15.91
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.09,
          "priceAvg30d": 15.98
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.37,
          "priceAvg30d": 16.72
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.74,
          "priceAvg30d": 17.96
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 18.63
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.0,
          "priceAvg30d": 19.55
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.0,
          "priceAvg30d": 19.67
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 12.0,
          "priceAvg30d": 19.96
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.38,
          "priceAvg30d": 19.85
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.66,
          "priceAvg30d": 19.86
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.66,
          "priceAvg30d": 21.19
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.56,
          "priceAvg30d": 22.75
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.03,
          "priceAvg30d": 24.03
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.03,
          "priceAvg30d": 23.33
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.51,
          "priceAvg30d": 23.81
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.0,
          "priceAvg30d": 21.81
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.49,
          "priceAvg30d": 18.55
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.25,
          "priceAvg30d": 15.11
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.49,
          "priceAvg30d": 13.96
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.37,
          "priceAvg30d": 12.46
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.49,
          "priceAvg30d": 12.17
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.37,
          "priceAvg30d": 12.12
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.93,
          "priceAvg30d": 10.73
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.93,
          "priceAvg30d": 10.54
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.49,
          "priceAvg30d": 12.65
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.49,
          "priceAvg30d": 14.64
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.49,
          "priceAvg30d": 14.51
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.74,
          "priceAvg30d": 16.54
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.74,
          "priceAvg30d": 18.01
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 18.73,
          "priceAvg30d": 21.35
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.0,
          "priceAvg30d": 23.11
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.32,
          "priceAvg30d": 25.32
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.32,
          "priceAvg30d": 25.54
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.0,
          "priceAvg30d": 25.49
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.34,
          "priceAvg30d": 25.04
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 24.71
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 20.3,
          "priceAvg30d": 24.37
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.36,
          "priceAvg30d": 23.7
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 22.5,
          "priceAvg30d": 24.47
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.04,
          "priceAvg30d": 23.71
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 15.03,
          "priceAvg30d": 24.43
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.74,
          "priceAvg30d": 22.88
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 15.72,
          "priceAvg30d": 22.76
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 19.25
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 19.42
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 15.1
        }
      ],
      "avg": 15.06,
      "max": 25.32,
      "maxBlock": 34,
      "min": 9.93,
      "minBlock": 25,
      "spread3h": 10.5,
      "spreadLowAvg": 10.36,
      "spreadHighAvg": 20.86,
      "avg30d": 19.34,
      "spread30dAvg": 13.31,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.1,
          "priceAvg30d": 16.62
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.53,
          "priceAvg30d": 15.48
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.22,
          "priceAvg30d": 15.0
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.22,
          "priceAvg30d": 15.19
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.22,
          "priceAvg30d": 15.8
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.74,
          "priceAvg30d": 17.15
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 17.82
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.0,
          "priceAvg30d": 18.99
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.39,
          "priceAvg30d": 19.47
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.53,
          "priceAvg30d": 19.77
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.53,
          "priceAvg30d": 19.52
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.53,
          "priceAvg30d": 19.29
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.66,
          "priceAvg30d": 19.85
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 12.17,
          "priceAvg30d": 21.65
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 9.39,
          "priceAvg30d": 22.8
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 9.39,
          "priceAvg30d": 22.38
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 9.05,
          "priceAvg30d": 22.89
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 0.01,
          "priceAvg30d": 20.5
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 0.01,
          "priceAvg30d": 16.65
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 0.01,
          "priceAvg30d": 12.92
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 0.01,
          "priceAvg30d": 12.06
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 0.01,
          "priceAvg30d": 10.2
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 0.01,
          "priceAvg30d": 9.64
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.01,
          "priceAvg30d": 8.79
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 7.6
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.01,
          "priceAvg30d": 7.44
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 0.01,
          "priceAvg30d": 10.04
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 0.01,
          "priceAvg30d": 11.87
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 0.01,
          "priceAvg30d": 12.19
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 0.01,
          "priceAvg30d": 14.12
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 0.01,
          "priceAvg30d": 15.32
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 2.9,
          "priceAvg30d": 20.19
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 12.91,
          "priceAvg30d": 22.91
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.32,
          "priceAvg30d": 25.32
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.32,
          "priceAvg30d": 25.54
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.0,
          "priceAvg30d": 25.49
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.34,
          "priceAvg30d": 25.04
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 24.71
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 20.3,
          "priceAvg30d": 23.97
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 12.91,
          "priceAvg30d": 23.32
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.6,
          "priceAvg30d": 23.54
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 8.98,
          "priceAvg30d": 23.1
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 8.46,
          "priceAvg30d": 24.05
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 8.41,
          "priceAvg30d": 22.02
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 8.46,
          "priceAvg30d": 21.26
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 8.41,
          "priceAvg30d": 18.02
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 8.46,
          "priceAvg30d": 17.99
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 8.41,
          "priceAvg30d": 14.83
        }
      ],
      "avg": 8.56,
      "max": 25.32,
      "maxBlock": 34,
      "min": 0.01,
      "minBlock": 18,
      "spread3h": 10.1,
      "spreadLowAvg": 4.64,
      "spreadHighAvg": 14.75,
      "avg30d": 18.13,
      "spread30dAvg": 14.72,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.29,
          "priceAvg30d": 17.45
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.29,
          "priceAvg30d": 16.61
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 15.8
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 15.9
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 16.67
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.74,
          "priceAvg30d": 17.82
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 18.63
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.0,
          "priceAvg30d": 19.55
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.0,
          "priceAvg30d": 19.67
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 12.0,
          "priceAvg30d": 19.96
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.38,
          "priceAvg30d": 19.85
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.66,
          "priceAvg30d": 19.86
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.66,
          "priceAvg30d": 21.19
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.56,
          "priceAvg30d": 22.75
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.03,
          "priceAvg30d": 24.03
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.03,
          "priceAvg30d": 23.33
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.51,
          "priceAvg30d": 23.65
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.0,
          "priceAvg30d": 21.4
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.49,
          "priceAvg30d": 18.0
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.25,
          "priceAvg30d": 14.85
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.49,
          "priceAvg30d": 13.44
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.37,
          "priceAvg30d": 12.3
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.49,
          "priceAvg30d": 11.81
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.37,
          "priceAvg30d": 11.76
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.93,
          "priceAvg30d": 10.37
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.93,
          "priceAvg30d": 10.21
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.49,
          "priceAvg30d": 12.45
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.49,
          "priceAvg30d": 13.7
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.49,
          "priceAvg30d": 13.82
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.74,
          "priceAvg30d": 15.76
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.74,
          "priceAvg30d": 17.45
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 16.59,
          "priceAvg30d": 21.08
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.0,
          "priceAvg30d": 23.11
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.32,
          "priceAvg30d": 25.32
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.32,
          "priceAvg30d": 25.54
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.0,
          "priceAvg30d": 25.49
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.34,
          "priceAvg30d": 25.04
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 24.71
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 20.3,
          "priceAvg30d": 24.37
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.36,
          "priceAvg30d": 23.7
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 22.5,
          "priceAvg30d": 24.47
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.04,
          "priceAvg30d": 23.71
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 15.03,
          "priceAvg30d": 24.27
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.74,
          "priceAvg30d": 22.63
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 15.72,
          "priceAvg30d": 22.47
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 19.25
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 19.26
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 15.1
        }
      ],
      "avg": 14.72,
      "max": 25.32,
      "maxBlock": 34,
      "min": 9.93,
      "minBlock": 25,
      "spread3h": 10.14,
      "spreadLowAvg": 10.36,
      "spreadHighAvg": 20.5,
      "avg30d": 19.16,
      "spread30dAvg": 13.33,
      "historyDays": 30
    }
  }
};
