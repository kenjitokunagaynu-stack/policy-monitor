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
  "targetDate": "2026-12-05",
  "fetchedAt": "2026-12-05T14:13:13+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 23.17,
        "priceAvg30d": 27.18
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 23.17,
        "priceAvg30d": 26.7
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 23.08,
        "priceAvg30d": 26.12
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 22.89,
        "priceAvg30d": 26.36
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 23.08,
        "priceAvg30d": 26.65
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 23.48,
        "priceAvg30d": 27.41
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 23.55,
        "priceAvg30d": 28.22
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 23.71,
        "priceAvg30d": 28.75
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 23.89,
        "priceAvg30d": 29.08
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 24.03,
        "priceAvg30d": 29.4
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 24.16,
        "priceAvg30d": 29.79
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 24.03,
        "priceAvg30d": 30.25
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 24.03,
        "priceAvg30d": 32.15
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 24.57,
        "priceAvg30d": 33.19
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 24.39,
        "priceAvg30d": 32.53
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 23.62,
        "priceAvg30d": 30.82
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 21.95,
        "priceAvg30d": 29.79
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 19.0,
        "priceAvg30d": 28.11
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 10.99,
        "priceAvg30d": 25.63
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 9.62,
        "priceAvg30d": 21.88
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 9.1,
        "priceAvg30d": 20.02
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 9.62,
        "priceAvg30d": 18.53
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 9.62,
        "priceAvg30d": 17.78
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 8.85,
        "priceAvg30d": 16.91
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 8.69,
        "priceAvg30d": 14.81
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 9.14,
        "priceAvg30d": 15.13
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 10.41,
        "priceAvg30d": 19.41
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 10.79,
        "priceAvg30d": 21.87
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 9.49,
        "priceAvg30d": 23.92
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 10.99,
        "priceAvg30d": 27.51
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 20.0,
        "priceAvg30d": 30.53
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 23.14,
        "priceAvg30d": 33.87
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 24.25,
        "priceAvg30d": 36.82
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 24.25,
        "priceAvg30d": 38.03
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 23.7,
        "priceAvg30d": 38.09
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 23.82,
        "priceAvg30d": 37.63
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 24.13,
        "priceAvg30d": 37.18
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 24.67,
        "priceAvg30d": 36.78
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 25.24,
        "priceAvg30d": 36.28
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 24.92,
        "priceAvg30d": 35.29
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 25.3,
        "priceAvg30d": 35.06
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 24.57,
        "priceAvg30d": 34.57
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 24.57,
        "priceAvg30d": 34.26
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 23.88,
        "priceAvg30d": 32.87
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 23.98,
        "priceAvg30d": 33.11
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 23.45,
        "priceAvg30d": 31.15
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 23.14,
        "priceAvg30d": 30.71
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 19.33,
        "priceAvg30d": 27.97
      }
    ],
    "avg": 20.07,
    "max": 25.3,
    "maxBlock": 41,
    "min": 8.69,
    "minBlock": 25,
    "spread3h": 14.9,
    "spreadLowAvg": 9.74,
    "spreadHighAvg": 24.64,
    "avg30d": 28.88,
    "spread30dAvg": 19.63,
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
          "price": 24.57,
          "priceAvg30d": 26.81
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.83,
          "priceAvg30d": 24.25
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.8,
          "priceAvg30d": 24.13
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 17.4,
          "priceAvg30d": 24.73
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.78,
          "priceAvg30d": 25.1
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.8,
          "priceAvg30d": 25.72
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.63,
          "priceAvg30d": 26.39
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.46,
          "priceAvg30d": 26.83
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.61,
          "priceAvg30d": 26.96
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 25.61,
          "priceAvg30d": 27.4
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.57,
          "priceAvg30d": 27.9
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.81,
          "priceAvg30d": 28.64
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.81,
          "priceAvg30d": 29.88
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.99,
          "priceAvg30d": 31.25
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.0,
          "priceAvg30d": 28.18
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.02,
          "priceAvg30d": 26.5
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 16.68,
          "priceAvg30d": 25.46
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 11.9,
          "priceAvg30d": 23.21
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.14,
          "priceAvg30d": 20.51
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.8,
          "priceAvg30d": 17.5
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.9,
          "priceAvg30d": 16.39
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.34,
          "priceAvg30d": 15.52
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.34,
          "priceAvg30d": 16.43
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.34,
          "priceAvg30d": 15.3
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.79,
          "priceAvg30d": 14.98
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 19.56,
          "priceAvg30d": 14.28
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.82,
          "priceAvg30d": 18.58
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 30.0,
          "priceAvg30d": 22.77
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 21.69,
          "priceAvg30d": 25.12
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 32.9,
          "priceAvg30d": 27.85
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 44.72,
          "priceAvg30d": 29.87
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 44.81,
          "priceAvg30d": 33.83
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 44.59,
          "priceAvg30d": 36.09
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 44.59,
          "priceAvg30d": 36.5
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 44.38,
          "priceAvg30d": 36.09
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 44.24,
          "priceAvg30d": 35.14
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 42.21,
          "priceAvg30d": 35.54
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 26.2,
          "priceAvg30d": 34.11
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 26.44,
          "priceAvg30d": 33.24
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 31.96,
          "priceAvg30d": 31.43
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 40.0,
          "priceAvg30d": 31.46
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.94,
          "priceAvg30d": 31.02
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.22,
          "priceAvg30d": 30.82
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.99,
          "priceAvg30d": 29.0
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.87,
          "priceAvg30d": 28.68
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.73,
          "priceAvg30d": 26.69
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 39.76,
          "priceAvg30d": 26.75
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.03,
          "priceAvg30d": 23.4
        }
      ],
      "avg": 27.39,
      "max": 44.81,
      "maxBlock": 32,
      "min": 11.9,
      "minBlock": 18,
      "spread3h": 19.72,
      "spreadLowAvg": 19.09,
      "spreadHighAvg": 38.81,
      "avg30d": 26.55,
      "spread30dAvg": 17.19,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.57,
          "priceAvg30d": 26.18
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.83,
          "priceAvg30d": 23.27
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.8,
          "priceAvg30d": 23.41
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 17.4,
          "priceAvg30d": 23.73
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.78,
          "priceAvg30d": 24.65
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.8,
          "priceAvg30d": 25.69
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.63,
          "priceAvg30d": 26.46
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.46,
          "priceAvg30d": 27.2
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.61,
          "priceAvg30d": 27.34
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.86,
          "priceAvg30d": 27.68
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.57,
          "priceAvg30d": 28.42
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.81,
          "priceAvg30d": 29.04
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.81,
          "priceAvg30d": 30.3
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.99,
          "priceAvg30d": 31.51
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.35,
          "priceAvg30d": 28.35
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.02,
          "priceAvg30d": 25.01
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 16.68,
          "priceAvg30d": 24.22
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.87,
          "priceAvg30d": 21.93
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.07,
          "priceAvg30d": 19.41
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.89,
          "priceAvg30d": 17.15
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.73,
          "priceAvg30d": 15.28
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.55,
          "priceAvg30d": 14.03
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.64,
          "priceAvg30d": 13.16
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.65,
          "priceAvg30d": 13.16
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.46,
          "priceAvg30d": 12.89
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.66,
          "priceAvg30d": 13.31
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.37,
          "priceAvg30d": 16.17
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.43,
          "priceAvg30d": 18.89
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.73,
          "priceAvg30d": 21.43
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.5,
          "priceAvg30d": 26.29
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.85,
          "priceAvg30d": 29.29
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.0,
          "priceAvg30d": 33.57
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.93,
          "priceAvg30d": 36.5
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.14,
          "priceAvg30d": 37.12
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.88,
          "priceAvg30d": 37.04
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.69,
          "priceAvg30d": 36.57
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.87,
          "priceAvg30d": 36.21
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 26.2,
          "priceAvg30d": 35.36
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 26.44,
          "priceAvg30d": 35.03
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.22,
          "priceAvg30d": 33.14
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.46,
          "priceAvg30d": 33.15
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.94,
          "priceAvg30d": 32.16
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.22,
          "priceAvg30d": 31.78
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.99,
          "priceAvg30d": 30.57
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.87,
          "priceAvg30d": 29.08
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.29,
          "priceAvg30d": 27.28
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.99,
          "priceAvg30d": 26.38
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.57,
          "priceAvg30d": 23.83
        }
      ],
      "avg": 20.88,
      "max": 26.87,
      "maxBlock": 45,
      "min": 8.46,
      "minBlock": 25,
      "spread3h": 15.95,
      "spreadLowAvg": 9.55,
      "spreadHighAvg": 25.5,
      "avg30d": 26.24,
      "spread30dAvg": 20.61,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.57,
          "priceAvg30d": 29.38
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.83,
          "priceAvg30d": 29.16
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.57,
          "priceAvg30d": 28.7
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.62,
          "priceAvg30d": 28.4
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.46,
          "priceAvg30d": 28.46
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.47,
          "priceAvg30d": 28.66
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.63,
          "priceAvg30d": 28.78
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.46,
          "priceAvg30d": 28.96
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.61,
          "priceAvg30d": 29.16
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.86,
          "priceAvg30d": 29.49
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.57,
          "priceAvg30d": 29.89
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.81,
          "priceAvg30d": 30.97
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.81,
          "priceAvg30d": 33.09
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.99,
          "priceAvg30d": 34.55
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.35,
          "priceAvg30d": 34.25
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.94,
          "priceAvg30d": 33.16
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.08,
          "priceAvg30d": 30.35
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.51,
          "priceAvg30d": 29.5
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 21.51,
          "priceAvg30d": 28.83
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 20.81,
          "priceAvg30d": 26.2
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.3,
          "priceAvg30d": 25.53
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 12.3,
          "priceAvg30d": 24.12
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.64,
          "priceAvg30d": 23.19
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.65,
          "priceAvg30d": 22.59
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.46,
          "priceAvg30d": 21.13
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.66,
          "priceAvg30d": 22.0
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.43,
          "priceAvg30d": 25.2
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.81,
          "priceAvg30d": 27.38
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.23,
          "priceAvg30d": 28.83
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.5,
          "priceAvg30d": 30.73
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.85,
          "priceAvg30d": 32.89
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.0,
          "priceAvg30d": 37.19
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.93,
          "priceAvg30d": 38.62
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.14,
          "priceAvg30d": 39.45
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.88,
          "priceAvg30d": 39.63
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.69,
          "priceAvg30d": 38.81
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.87,
          "priceAvg30d": 37.93
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 26.2,
          "priceAvg30d": 37.94
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 26.44,
          "priceAvg30d": 37.75
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.22,
          "priceAvg30d": 36.7
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.46,
          "priceAvg30d": 36.35
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.94,
          "priceAvg30d": 35.83
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.22,
          "priceAvg30d": 35.11
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.99,
          "priceAvg30d": 34.25
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.87,
          "priceAvg30d": 35.58
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.29,
          "priceAvg30d": 33.32
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.99,
          "priceAvg30d": 32.18
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.57,
          "priceAvg30d": 30.24
        }
      ],
      "avg": 22.21,
      "max": 26.87,
      "maxBlock": 45,
      "min": 8.46,
      "minBlock": 25,
      "spread3h": 13.59,
      "spreadLowAvg": 11.91,
      "spreadHighAvg": 25.5,
      "avg30d": 31.26,
      "spread30dAvg": 14.86,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.57,
          "priceAvg30d": 29.62
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.25,
          "priceAvg30d": 29.82
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 27.09,
          "priceAvg30d": 29.77
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 26.24,
          "priceAvg30d": 29.69
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.36,
          "priceAvg30d": 29.96
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.19,
          "priceAvg30d": 30.23
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 28.24,
          "priceAvg30d": 30.72
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 28.24,
          "priceAvg30d": 31.17
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 28.24,
          "priceAvg30d": 31.32
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 28.24,
          "priceAvg30d": 31.45
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.24,
          "priceAvg30d": 31.66
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 28.24,
          "priceAvg30d": 32.08
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 28.99,
          "priceAvg30d": 33.41
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.99,
          "priceAvg30d": 34.85
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.35,
          "priceAvg30d": 34.99
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.94,
          "priceAvg30d": 33.8
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.08,
          "priceAvg30d": 32.63
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.51,
          "priceAvg30d": 31.04
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.33,
          "priceAvg30d": 29.68
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.11,
          "priceAvg30d": 26.42
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 1.0,
          "priceAvg30d": 25.41
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 2.5,
          "priceAvg30d": 24.48
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.64,
          "priceAvg30d": 24.08
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 4.37,
          "priceAvg30d": 23.65
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 5.0,
          "priceAvg30d": 20.98
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 3.62,
          "priceAvg30d": 21.82
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.08,
          "priceAvg30d": 25.05
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.08,
          "priceAvg30d": 27.47
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 3.63,
          "priceAvg30d": 29.09
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.86,
          "priceAvg30d": 31.33
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 19.33,
          "priceAvg30d": 33.69
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.72,
          "priceAvg30d": 37.23
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.68,
          "priceAvg30d": 38.86
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.15,
          "priceAvg30d": 39.28
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.88,
          "priceAvg30d": 39.62
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.88,
          "priceAvg30d": 39.46
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.13,
          "priceAvg30d": 38.74
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 26.2,
          "priceAvg30d": 38.65
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 26.44,
          "priceAvg30d": 38.07
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.22,
          "priceAvg30d": 37.33
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.46,
          "priceAvg30d": 37.08
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.94,
          "priceAvg30d": 36.97
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.22,
          "priceAvg30d": 36.65
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.99,
          "priceAvg30d": 35.74
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.87,
          "priceAvg30d": 35.86
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.29,
          "priceAvg30d": 33.64
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.99,
          "priceAvg30d": 33.0
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.57,
          "priceAvg30d": 31.16
        }
      ],
      "avg": 21.17,
      "max": 28.99,
      "maxBlock": 13,
      "min": 1.0,
      "minBlock": 21,
      "spread3h": 15.59,
      "spreadLowAvg": 11.24,
      "spreadHighAvg": 26.83,
      "avg30d": 32.06,
      "spread30dAvg": 15.41,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.99,
          "priceAvg30d": 22.62
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.11,
          "priceAvg30d": 22.44
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.79,
          "priceAvg30d": 22.06
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.15,
          "priceAvg30d": 22.1
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.93,
          "priceAvg30d": 23.68
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.17,
          "priceAvg30d": 25.85
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 14.56,
          "priceAvg30d": 27.61
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 17.23,
          "priceAvg30d": 28.54
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 17.23,
          "priceAvg30d": 28.94
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 29.48
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 17.23,
          "priceAvg30d": 29.31
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 14.56,
          "priceAvg30d": 29.38
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 14.56,
          "priceAvg30d": 30.24
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 15.09,
          "priceAvg30d": 32.07
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.0,
          "priceAvg30d": 32.36
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.38,
          "priceAvg30d": 31.12
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 16.92,
          "priceAvg30d": 30.21
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.51,
          "priceAvg30d": 28.74
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.33,
          "priceAvg30d": 28.08
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.11,
          "priceAvg30d": 25.4
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 1.0,
          "priceAvg30d": 23.98
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 2.5,
          "priceAvg30d": 22.62
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.64,
          "priceAvg30d": 21.96
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 4.37,
          "priceAvg30d": 21.28
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 5.0,
          "priceAvg30d": 16.56
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 3.62,
          "priceAvg30d": 17.32
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.08,
          "priceAvg30d": 23.05
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.08,
          "priceAvg30d": 25.44
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 3.63,
          "priceAvg30d": 26.16
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.08,
          "priceAvg30d": 29.23
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 19.33,
          "priceAvg30d": 30.25
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 16.15,
          "priceAvg30d": 33.42
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 15.02,
          "priceAvg30d": 34.59
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 12.87,
          "priceAvg30d": 36.7
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 10.27,
          "priceAvg30d": 37.07
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 10.4,
          "priceAvg30d": 37.19
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 12.17,
          "priceAvg30d": 35.52
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 12.17,
          "priceAvg30d": 35.2
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.01,
          "priceAvg30d": 34.87
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 13.29,
          "priceAvg30d": 33.68
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.55,
          "priceAvg30d": 34.1
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.01,
          "priceAvg30d": 33.07
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 15.01,
          "priceAvg30d": 33.21
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.4,
          "priceAvg30d": 31.16
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.27,
          "priceAvg30d": 32.53
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.27,
          "priceAvg30d": 29.62
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 28.56
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 6.0,
          "priceAvg30d": 22.25
        }
      ],
      "avg": 12.19,
      "max": 23.55,
      "maxBlock": 41,
      "min": 1.0,
      "minBlock": 21,
      "spread3h": 2.24,
      "spreadLowAvg": 11.24,
      "spreadHighAvg": 13.48,
      "avg30d": 28.56,
      "spread30dAvg": 15.99,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.99,
          "priceAvg30d": 22.62
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.11,
          "priceAvg30d": 22.44
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.79,
          "priceAvg30d": 22.06
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.15,
          "priceAvg30d": 22.1
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.93,
          "priceAvg30d": 23.0
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.17,
          "priceAvg30d": 25.29
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 14.56,
          "priceAvg30d": 26.51
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 17.23,
          "priceAvg30d": 27.77
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 17.23,
          "priceAvg30d": 27.94
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 28.04
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 17.23,
          "priceAvg30d": 27.57
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 14.56,
          "priceAvg30d": 27.37
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 14.56,
          "priceAvg30d": 28.82
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 15.09,
          "priceAvg30d": 31.24
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.0,
          "priceAvg30d": 31.79
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.38,
          "priceAvg30d": 30.63
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 16.92,
          "priceAvg30d": 30.02
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.51,
          "priceAvg30d": 28.74
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.33,
          "priceAvg30d": 28.08
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.11,
          "priceAvg30d": 25.4
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 1.0,
          "priceAvg30d": 23.9
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 2.5,
          "priceAvg30d": 22.51
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.64,
          "priceAvg30d": 21.96
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 4.37,
          "priceAvg30d": 21.33
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 5.0,
          "priceAvg30d": 16.48
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 3.62,
          "priceAvg30d": 17.23
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.08,
          "priceAvg30d": 23.05
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.08,
          "priceAvg30d": 25.34
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 3.63,
          "priceAvg30d": 25.83
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.08,
          "priceAvg30d": 28.46
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 19.33,
          "priceAvg30d": 30.2
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 16.15,
          "priceAvg30d": 33.42
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 15.02,
          "priceAvg30d": 34.59
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 12.87,
          "priceAvg30d": 36.7
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 10.27,
          "priceAvg30d": 36.58
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 10.4,
          "priceAvg30d": 36.63
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 12.17,
          "priceAvg30d": 35.5
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 12.17,
          "priceAvg30d": 35.19
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.01,
          "priceAvg30d": 34.86
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 13.29,
          "priceAvg30d": 33.68
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.55,
          "priceAvg30d": 34.03
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.01,
          "priceAvg30d": 32.73
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 15.01,
          "priceAvg30d": 32.94
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.4,
          "priceAvg30d": 31.16
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.27,
          "priceAvg30d": 31.54
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.27,
          "priceAvg30d": 29.0
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 28.23
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 6.0,
          "priceAvg30d": 22.25
        }
      ],
      "avg": 12.19,
      "max": 23.55,
      "maxBlock": 41,
      "min": 1.0,
      "minBlock": 21,
      "spread3h": 2.24,
      "spreadLowAvg": 11.24,
      "spreadHighAvg": 13.48,
      "avg30d": 28.18,
      "spread30dAvg": 15.58,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.99,
          "priceAvg30d": 22.52
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.11,
          "priceAvg30d": 21.82
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.79,
          "priceAvg30d": 21.39
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.15,
          "priceAvg30d": 21.61
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.93,
          "priceAvg30d": 22.66
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.17,
          "priceAvg30d": 24.8
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 14.56,
          "priceAvg30d": 26.38
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 17.23,
          "priceAvg30d": 27.54
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 17.23,
          "priceAvg30d": 27.86
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 28.0
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 17.23,
          "priceAvg30d": 27.52
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 14.56,
          "priceAvg30d": 27.37
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 14.56,
          "priceAvg30d": 28.78
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 15.09,
          "priceAvg30d": 31.2
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.0,
          "priceAvg30d": 31.19
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.38,
          "priceAvg30d": 29.02
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 16.92,
          "priceAvg30d": 27.51
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.58,
          "priceAvg30d": 23.52
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.98,
          "priceAvg30d": 19.33
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.38,
          "priceAvg30d": 15.58
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 1.0,
          "priceAvg30d": 14.28
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 2.5,
          "priceAvg30d": 13.02
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 4.37,
          "priceAvg30d": 12.6
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 4.37,
          "priceAvg30d": 12.5
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 4.37,
          "priceAvg30d": 9.85
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 3.62,
          "priceAvg30d": 10.28
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.14,
          "priceAvg30d": 13.52
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.14,
          "priceAvg30d": 15.27
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 2.5,
          "priceAvg30d": 16.51
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.08,
          "priceAvg30d": 18.83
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
          "price": 16.15,
          "priceAvg30d": 27.56
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 15.02,
          "priceAvg30d": 31.45
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 12.87,
          "priceAvg30d": 35.44
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 10.27,
          "priceAvg30d": 36.03
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 10.4,
          "priceAvg30d": 36.02
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 12.17,
          "priceAvg30d": 35.14
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 12.17,
          "priceAvg30d": 34.83
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.01,
          "priceAvg30d": 33.85
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 13.29,
          "priceAvg30d": 33.25
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 16.92,
          "priceAvg30d": 33.57
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 13.29,
          "priceAvg30d": 32.29
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 13.29,
          "priceAvg30d": 32.5
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.4,
          "priceAvg30d": 30.87
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.27,
          "priceAvg30d": 30.68
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.27,
          "priceAvg30d": 27.7
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 27.15
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 6.0,
          "priceAvg30d": 22.25
        }
      ],
      "avg": 11.19,
      "max": 20.0,
      "maxBlock": 10,
      "min": 1.0,
      "minBlock": 21,
      "spread3h": 9.03,
      "spreadLowAvg": 6.86,
      "spreadHighAvg": 15.9,
      "avg30d": 25.12,
      "spread30dAvg": 21.08,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.99,
          "priceAvg30d": 22.16
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.11,
          "priceAvg30d": 21.23
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.79,
          "priceAvg30d": 20.8
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.15,
          "priceAvg30d": 21.01
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.93,
          "priceAvg30d": 21.9
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.17,
          "priceAvg30d": 24.04
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 14.56,
          "priceAvg30d": 25.62
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 17.23,
          "priceAvg30d": 27.41
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 17.23,
          "priceAvg30d": 27.86
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 28.0
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 17.23,
          "priceAvg30d": 27.52
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 14.56,
          "priceAvg30d": 27.3
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 14.56,
          "priceAvg30d": 28.15
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 15.09,
          "priceAvg30d": 29.88
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.0,
          "priceAvg30d": 30.32
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.38,
          "priceAvg30d": 28.71
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 9.53,
          "priceAvg30d": 27.38
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 2.5,
          "priceAvg30d": 23.51
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 0.01,
          "priceAvg30d": 18.63
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 0.01,
          "priceAvg30d": 13.3
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 0.01,
          "priceAvg30d": 12.12
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 2.5,
          "priceAvg30d": 10.49
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 4.37,
          "priceAvg30d": 10.9
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 4.37,
          "priceAvg30d": 10.23
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 2.9,
          "priceAvg30d": 8.01
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 3.62,
          "priceAvg30d": 8.5
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.14,
          "priceAvg30d": 11.92
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.14,
          "priceAvg30d": 12.74
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 2.0,
          "priceAvg30d": 13.89
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 0.01,
          "priceAvg30d": 16.7
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 0.01,
          "priceAvg30d": 20.52
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 2.0,
          "priceAvg30d": 26.78
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 8.9,
          "priceAvg30d": 31.25
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 12.87,
          "priceAvg30d": 35.27
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 10.27,
          "priceAvg30d": 35.79
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 10.4,
          "priceAvg30d": 36.02
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 12.17,
          "priceAvg30d": 34.82
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 12.17,
          "priceAvg30d": 34.53
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.01,
          "priceAvg30d": 33.39
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 12.87,
          "priceAvg30d": 32.86
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.6,
          "priceAvg30d": 33.22
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 12.17,
          "priceAvg30d": 31.19
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 12.17,
          "priceAvg30d": 32.08
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.24,
          "priceAvg30d": 30.48
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 9.53,
          "priceAvg30d": 29.92
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 8.81,
          "priceAvg30d": 26.73
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 9.22,
          "priceAvg30d": 26.41
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 6.0,
          "priceAvg30d": 21.91
        }
      ],
      "avg": 9.3,
      "max": 20.0,
      "maxBlock": 10,
      "min": 0.01,
      "minBlock": 19,
      "spread3h": 11.74,
      "spreadLowAvg": 4.16,
      "spreadHighAvg": 15.9,
      "avg30d": 24.24,
      "spread30dAvg": 22.94,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.99,
          "priceAvg30d": 21.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.11,
          "priceAvg30d": 21.01
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.79,
          "priceAvg30d": 20.4
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.15,
          "priceAvg30d": 20.48
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.93,
          "priceAvg30d": 21.64
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.17,
          "priceAvg30d": 23.73
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 14.56,
          "priceAvg30d": 25.5
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 17.23,
          "priceAvg30d": 26.93
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 17.23,
          "priceAvg30d": 27.47
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 27.62
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 17.23,
          "priceAvg30d": 27.28
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 14.56,
          "priceAvg30d": 27.13
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 14.56,
          "priceAvg30d": 28.57
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 15.09,
          "priceAvg30d": 30.64
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.0,
          "priceAvg30d": 30.63
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.38,
          "priceAvg30d": 28.66
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 16.92,
          "priceAvg30d": 26.73
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.58,
          "priceAvg30d": 22.57
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.98,
          "priceAvg30d": 18.18
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.38,
          "priceAvg30d": 14.39
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 1.0,
          "priceAvg30d": 13.21
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 2.5,
          "priceAvg30d": 11.65
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 4.37,
          "priceAvg30d": 10.75
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 4.37,
          "priceAvg30d": 10.87
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 4.37,
          "priceAvg30d": 8.71
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 3.62,
          "priceAvg30d": 8.83
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.14,
          "priceAvg30d": 12.22
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.14,
          "priceAvg30d": 13.85
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 2.5,
          "priceAvg30d": 15.17
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.08,
          "priceAvg30d": 18.12
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.99,
          "priceAvg30d": 22.2
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 16.15,
          "priceAvg30d": 27.0
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 15.02,
          "priceAvg30d": 31.45
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 12.87,
          "priceAvg30d": 35.44
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 10.27,
          "priceAvg30d": 35.87
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 10.4,
          "priceAvg30d": 36.02
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 12.17,
          "priceAvg30d": 35.14
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 12.17,
          "priceAvg30d": 34.83
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.01,
          "priceAvg30d": 33.85
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 13.29,
          "priceAvg30d": 33.25
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 16.92,
          "priceAvg30d": 33.57
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 13.29,
          "priceAvg30d": 32.29
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 13.29,
          "priceAvg30d": 32.4
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.4,
          "priceAvg30d": 30.54
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.27,
          "priceAvg30d": 30.37
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.27,
          "priceAvg30d": 27.33
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.27,
          "priceAvg30d": 26.12
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 6.0,
          "priceAvg30d": 21.58
        }
      ],
      "avg": 11.19,
      "max": 20.0,
      "maxBlock": 10,
      "min": 1.0,
      "minBlock": 21,
      "spread3h": 9.03,
      "spreadLowAvg": 6.86,
      "spreadHighAvg": 15.9,
      "avg30d": 24.46,
      "spread30dAvg": 21.91,
      "historyDays": 30
    }
  }
};
