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
  "targetDate": "2026-12-04",
  "fetchedAt": "2026-12-04T07:50:42+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 19.65,
        "priceAvg30d": 27.44
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 18.0,
        "priceAvg30d": 26.99
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 13.29,
        "priceAvg30d": 26.55
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 15.0,
        "priceAvg30d": 26.64
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 19.65,
        "priceAvg30d": 26.72
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 19.65,
        "priceAvg30d": 27.56
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 20.0,
        "priceAvg30d": 28.44
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 22.8,
        "priceAvg30d": 28.91
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 22.96,
        "priceAvg30d": 29.23
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 22.99,
        "priceAvg30d": 29.55
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 21.39,
        "priceAvg30d": 30.01
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 24.3,
        "priceAvg30d": 30.38
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 25.53,
        "priceAvg30d": 32.28
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 26.79,
        "priceAvg30d": 33.28
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 26.99,
        "priceAvg30d": 32.58
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 26.03,
        "priceAvg30d": 30.87
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 24.96,
        "priceAvg30d": 29.84
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 24.13,
        "priceAvg30d": 28.13
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 18.77,
        "priceAvg30d": 25.74
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 10.44,
        "priceAvg30d": 22.14
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 10.15,
        "priceAvg30d": 20.09
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 10.05,
        "priceAvg30d": 18.57
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 8.51,
        "priceAvg30d": 17.87
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 8.51,
        "priceAvg30d": 17.01
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 8.62,
        "priceAvg30d": 14.87
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 6.0,
        "priceAvg30d": 15.3
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 9.59,
        "priceAvg30d": 19.82
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 11.32,
        "priceAvg30d": 22.32
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 11.32,
        "priceAvg30d": 24.49
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 21.3,
        "priceAvg30d": 27.79
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 24.17,
        "priceAvg30d": 30.78
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 27.1,
        "priceAvg30d": 34.07
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 30.4,
        "priceAvg30d": 37.01
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 32.0,
        "priceAvg30d": 38.2
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 30.52,
        "priceAvg30d": 38.29
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 30.49,
        "priceAvg30d": 37.83
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 30.49,
        "priceAvg30d": 37.36
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 30.0,
        "priceAvg30d": 36.98
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 30.0,
        "priceAvg30d": 36.4
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 29.5,
        "priceAvg30d": 35.42
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 29.36,
        "priceAvg30d": 35.17
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 29.48,
        "priceAvg30d": 34.66
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 29.79,
        "priceAvg30d": 34.28
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 27.98,
        "priceAvg30d": 32.92
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 27.81,
        "priceAvg30d": 33.15
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 26.04,
        "priceAvg30d": 31.23
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 26.03,
        "priceAvg30d": 30.77
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 25.0,
        "priceAvg30d": 27.89
      }
    ],
    "avg": 21.77,
    "max": 32.0,
    "maxBlock": 34,
    "min": 6.0,
    "minBlock": 26,
    "spread3h": 19.22,
    "spreadLowAvg": 9.64,
    "spreadHighAvg": 28.86,
    "avg30d": 29.04,
    "spread30dAvg": 19.64,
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
          "price": 23.21,
          "priceAvg30d": 27.02
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 16.32,
          "priceAvg30d": 24.68
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.0,
          "priceAvg30d": 24.35
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 17.27,
          "priceAvg30d": 24.99
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 18.0,
          "priceAvg30d": 25.36
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.14,
          "priceAvg30d": 25.93
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.3,
          "priceAvg30d": 26.55
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.27,
          "priceAvg30d": 26.92
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.47,
          "priceAvg30d": 27.04
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.47,
          "priceAvg30d": 27.48
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.1,
          "priceAvg30d": 27.99
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.36,
          "priceAvg30d": 28.8
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.72,
          "priceAvg30d": 30.05
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.94,
          "priceAvg30d": 31.4
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.99,
          "priceAvg30d": 28.11
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.78,
          "priceAvg30d": 26.12
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.96,
          "priceAvg30d": 24.96
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.85,
          "priceAvg30d": 22.68
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 25.8,
          "priceAvg30d": 19.98
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 25.58,
          "priceAvg30d": 16.98
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.14,
          "priceAvg30d": 16.35
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 25.77,
          "priceAvg30d": 14.99
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.85,
          "priceAvg30d": 15.9
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.84,
          "priceAvg30d": 14.77
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 25.81,
          "priceAvg30d": 14.45
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.87,
          "priceAvg30d": 14.25
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.71,
          "priceAvg30d": 18.04
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.71,
          "priceAvg30d": 22.23
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.7,
          "priceAvg30d": 24.69
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.7,
          "priceAvg30d": 27.72
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.23,
          "priceAvg30d": 29.79
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.49,
          "priceAvg30d": 33.94
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 32.0,
          "priceAvg30d": 36.27
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.01,
          "priceAvg30d": 36.62
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 32.46,
          "priceAvg30d": 36.25
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.0,
          "priceAvg30d": 35.22
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 35.44,
          "priceAvg30d": 35.55
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 34.0,
          "priceAvg30d": 34.21
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 34.99,
          "priceAvg30d": 33.28
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.49,
          "priceAvg30d": 31.63
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.1,
          "priceAvg30d": 31.78
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.49,
          "priceAvg30d": 31.25
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.58,
          "priceAvg30d": 30.93
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.49,
          "priceAvg30d": 29.08
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.49,
          "priceAvg30d": 28.74
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.29,
          "priceAvg30d": 26.8
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.96,
          "priceAvg30d": 26.83
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.39,
          "priceAvg30d": 23.5
        }
      ],
      "avg": 26.03,
      "max": 35.44,
      "maxBlock": 37,
      "min": 10.87,
      "minBlock": 26,
      "spread3h": 7.22,
      "spreadLowAvg": 26.27,
      "spreadHighAvg": 33.49,
      "avg30d": 26.51,
      "spread30dAvg": 17.61,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.21,
          "priceAvg30d": 26.38
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 16.32,
          "priceAvg30d": 23.7
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.0,
          "priceAvg30d": 23.63
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 16.63,
          "priceAvg30d": 24.01
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 18.0,
          "priceAvg30d": 24.91
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.0,
          "priceAvg30d": 25.9
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.3,
          "priceAvg30d": 26.72
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.27,
          "priceAvg30d": 27.4
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.47,
          "priceAvg30d": 27.53
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.47,
          "priceAvg30d": 27.87
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.1,
          "priceAvg30d": 28.64
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.36,
          "priceAvg30d": 29.2
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.72,
          "priceAvg30d": 30.48
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 29.0,
          "priceAvg30d": 31.59
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.99,
          "priceAvg30d": 28.18
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.78,
          "priceAvg30d": 24.62
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.66,
          "priceAvg30d": 24.18
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.02,
          "priceAvg30d": 21.9
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.02,
          "priceAvg30d": 19.38
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.78,
          "priceAvg30d": 17.1
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 8.62,
          "priceAvg30d": 15.27
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 8.62,
          "priceAvg30d": 14.01
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 8.42,
          "priceAvg30d": 13.15
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.0,
          "priceAvg30d": 13.17
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.42,
          "priceAvg30d": 12.88
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.3,
          "priceAvg30d": 13.3
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 5.74,
          "priceAvg30d": 16.28
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.49,
          "priceAvg30d": 18.91
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.02,
          "priceAvg30d": 21.55
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.78,
          "priceAvg30d": 26.32
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.23,
          "priceAvg30d": 29.55
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.49,
          "priceAvg30d": 33.69
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 32.0,
          "priceAvg30d": 36.69
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.01,
          "priceAvg30d": 37.24
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 32.46,
          "priceAvg30d": 37.2
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.0,
          "priceAvg30d": 36.65
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 34.39,
          "priceAvg30d": 36.25
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 34.0,
          "priceAvg30d": 35.47
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 34.99,
          "priceAvg30d": 35.07
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.49,
          "priceAvg30d": 33.34
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.1,
          "priceAvg30d": 33.46
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.49,
          "priceAvg30d": 32.4
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.58,
          "priceAvg30d": 31.9
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.49,
          "priceAvg30d": 30.66
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.49,
          "priceAvg30d": 29.15
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.29,
          "priceAvg30d": 27.4
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.96,
          "priceAvg30d": 26.47
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.39,
          "priceAvg30d": 23.92
        }
      ],
      "avg": 21.97,
      "max": 35.0,
      "maxBlock": 36,
      "min": 5.74,
      "minBlock": 27,
      "spread3h": 22.47,
      "spreadLowAvg": 11.17,
      "spreadHighAvg": 33.64,
      "avg30d": 26.35,
      "spread30dAvg": 20.77,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.21,
          "priceAvg30d": 29.59
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.97,
          "priceAvg30d": 29.4
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.0,
          "priceAvg30d": 29.07
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 16.63,
          "priceAvg30d": 28.82
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 18.0,
          "priceAvg30d": 28.82
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.0,
          "priceAvg30d": 28.95
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.3,
          "priceAvg30d": 29.04
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.27,
          "priceAvg30d": 29.15
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.47,
          "priceAvg30d": 29.34
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.47,
          "priceAvg30d": 29.68
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.1,
          "priceAvg30d": 30.1
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.36,
          "priceAvg30d": 31.13
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.81,
          "priceAvg30d": 33.27
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 29.0,
          "priceAvg30d": 34.63
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 29.0,
          "priceAvg30d": 34.31
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 27.44,
          "priceAvg30d": 33.26
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 26.19,
          "priceAvg30d": 30.48
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.1,
          "priceAvg30d": 29.68
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.93,
          "priceAvg30d": 29.04
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.1,
          "priceAvg30d": 26.55
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.52,
          "priceAvg30d": 25.95
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 16.1,
          "priceAvg30d": 24.55
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 8.42,
          "priceAvg30d": 23.88
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.0,
          "priceAvg30d": 23.3
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.32,
          "priceAvg30d": 21.74
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.81,
          "priceAvg30d": 22.64
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.7,
          "priceAvg30d": 25.86
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 21.3,
          "priceAvg30d": 27.67
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.59,
          "priceAvg30d": 29.12
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.85,
          "priceAvg30d": 31.01
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.23,
          "priceAvg30d": 33.15
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.49,
          "priceAvg30d": 37.3
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 32.0,
          "priceAvg30d": 38.81
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 34.01,
          "priceAvg30d": 39.57
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 32.46,
          "priceAvg30d": 39.8
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.0,
          "priceAvg30d": 38.88
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 34.39,
          "priceAvg30d": 37.98
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 34.0,
          "priceAvg30d": 38.04
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 34.99,
          "priceAvg30d": 37.79
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.49,
          "priceAvg30d": 36.9
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.1,
          "priceAvg30d": 36.66
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.49,
          "priceAvg30d": 36.06
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.58,
          "priceAvg30d": 35.22
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.49,
          "priceAvg30d": 34.33
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.49,
          "priceAvg30d": 35.65
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.29,
          "priceAvg30d": 33.43
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.96,
          "priceAvg30d": 32.27
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.39,
          "priceAvg30d": 30.33
        }
      ],
      "avg": 24.45,
      "max": 35.0,
      "maxBlock": 36,
      "min": 8.0,
      "minBlock": 24,
      "spread3h": 21.66,
      "spreadLowAvg": 11.98,
      "spreadHighAvg": 33.64,
      "avg30d": 31.5,
      "spread30dAvg": 14.34,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.21,
          "priceAvg30d": 29.87
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.97,
          "priceAvg30d": 30.14
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.65,
          "priceAvg30d": 30.15
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.65,
          "priceAvg30d": 30.07
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.85,
          "priceAvg30d": 30.2
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.17,
          "priceAvg30d": 30.53
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.85,
          "priceAvg30d": 30.97
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.96,
          "priceAvg30d": 31.42
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.02,
          "priceAvg30d": 31.57
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.01,
          "priceAvg30d": 31.71
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.3,
          "priceAvg30d": 31.91
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.36,
          "priceAvg30d": 32.29
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.81,
          "priceAvg30d": 33.59
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 29.0,
          "priceAvg30d": 34.95
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 29.0,
          "priceAvg30d": 35.09
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 27.44,
          "priceAvg30d": 33.95
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 26.19,
          "priceAvg30d": 32.78
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.1,
          "priceAvg30d": 31.24
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.13,
          "priceAvg30d": 29.9
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.65,
          "priceAvg30d": 26.75
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.52,
          "priceAvg30d": 25.83
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 16.1,
          "priceAvg30d": 24.91
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.17,
          "priceAvg30d": 24.68
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.61,
          "priceAvg30d": 24.27
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.32,
          "priceAvg30d": 21.59
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.81,
          "priceAvg30d": 22.47
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.12,
          "priceAvg30d": 25.85
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 21.3,
          "priceAvg30d": 27.97
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.59,
          "priceAvg30d": 29.52
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.85,
          "priceAvg30d": 31.73
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.46,
          "priceAvg30d": 34.07
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.19,
          "priceAvg30d": 37.55
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 32.0,
          "priceAvg30d": 39.05
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 32.3,
          "priceAvg30d": 39.46
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 32.32,
          "priceAvg30d": 39.79
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 32.28,
          "priceAvg30d": 39.62
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.96,
          "priceAvg30d": 38.91
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 32.0,
          "priceAvg30d": 38.81
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.52,
          "priceAvg30d": 38.26
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.1,
          "priceAvg30d": 37.54
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.1,
          "priceAvg30d": 37.22
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.09,
          "priceAvg30d": 37.1
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.58,
          "priceAvg30d": 36.76
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.49,
          "priceAvg30d": 35.82
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.49,
          "priceAvg30d": 35.92
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.29,
          "priceAvg30d": 33.76
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.96,
          "priceAvg30d": 33.12
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.39,
          "priceAvg30d": 31.33
        }
      ],
      "avg": 24.57,
      "max": 32.32,
      "maxBlock": 35,
      "min": 9.81,
      "minBlock": 26,
      "spread3h": 16.6,
      "spreadLowAvg": 14.69,
      "spreadHighAvg": 31.29,
      "avg30d": 32.33,
      "spread30dAvg": 15.06,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 18.0,
          "priceAvg30d": 22.38
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.97,
          "priceAvg30d": 22.07
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.65,
          "priceAvg30d": 21.76
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.65,
          "priceAvg30d": 21.8
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.85,
          "priceAvg30d": 23.25
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.0,
          "priceAvg30d": 25.53
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.0,
          "priceAvg30d": 27.33
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.39,
          "priceAvg30d": 28.23
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.39,
          "priceAvg30d": 28.61
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 29.2
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.2,
          "priceAvg30d": 29.67
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.2,
          "priceAvg30d": 29.57
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.39,
          "priceAvg30d": 29.93
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.85,
          "priceAvg30d": 31.74
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 31.86
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.03,
          "priceAvg30d": 30.64
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.25,
          "priceAvg30d": 29.92
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.1,
          "priceAvg30d": 28.47
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.13,
          "priceAvg30d": 27.83
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.65,
          "priceAvg30d": 25.42
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.52,
          "priceAvg30d": 24.04
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 16.1,
          "priceAvg30d": 22.75
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.17,
          "priceAvg30d": 22.25
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.61,
          "priceAvg30d": 21.56
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.32,
          "priceAvg30d": 16.5
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.81,
          "priceAvg30d": 17.33
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.12,
          "priceAvg30d": 23.37
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 21.3,
          "priceAvg30d": 25.46
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.59,
          "priceAvg30d": 26.11
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.85,
          "priceAvg30d": 29.14
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.46,
          "priceAvg30d": 30.14
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.19,
          "priceAvg30d": 33.33
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.94,
          "priceAvg30d": 34.49
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 32.3,
          "priceAvg30d": 36.88
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 32.0,
          "priceAvg30d": 37.01
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 29.09,
          "priceAvg30d": 37.39
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.42,
          "priceAvg30d": 35.44
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.42,
          "priceAvg30d": 35.12
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.19,
          "priceAvg30d": 34.81
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.08,
          "priceAvg30d": 33.57
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.94,
          "priceAvg30d": 33.91
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.08,
          "priceAvg30d": 32.87
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.74,
          "priceAvg30d": 32.98
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.91,
          "priceAvg30d": 31.0
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.74,
          "priceAvg30d": 32.41
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.48,
          "priceAvg30d": 29.53
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.25,
          "priceAvg30d": 28.41
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.92,
          "priceAvg30d": 22.08
        }
      ],
      "avg": 22.46,
      "max": 32.3,
      "maxBlock": 34,
      "min": 9.81,
      "minBlock": 26,
      "spread3h": 13.5,
      "spreadLowAvg": 14.69,
      "spreadHighAvg": 28.18,
      "avg30d": 28.44,
      "spread30dAvg": 15.81,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 18.0,
          "priceAvg30d": 22.38
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.97,
          "priceAvg30d": 22.07
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.65,
          "priceAvg30d": 21.76
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.65,
          "priceAvg30d": 21.8
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.85,
          "priceAvg30d": 22.57
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.0,
          "priceAvg30d": 24.97
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.0,
          "priceAvg30d": 26.23
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.39,
          "priceAvg30d": 27.46
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.39,
          "priceAvg30d": 27.61
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 27.76
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.2,
          "priceAvg30d": 27.36
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.2,
          "priceAvg30d": 27.13
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.39,
          "priceAvg30d": 28.51
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.85,
          "priceAvg30d": 30.92
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 31.29
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.03,
          "priceAvg30d": 30.15
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.25,
          "priceAvg30d": 29.72
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.1,
          "priceAvg30d": 28.47
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.13,
          "priceAvg30d": 27.83
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.65,
          "priceAvg30d": 25.42
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.52,
          "priceAvg30d": 23.97
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 16.1,
          "priceAvg30d": 22.64
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.17,
          "priceAvg30d": 22.25
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.61,
          "priceAvg30d": 21.61
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.32,
          "priceAvg30d": 16.42
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.81,
          "priceAvg30d": 17.25
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.12,
          "priceAvg30d": 23.37
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 21.3,
          "priceAvg30d": 25.36
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.59,
          "priceAvg30d": 25.77
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.85,
          "priceAvg30d": 28.37
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.46,
          "priceAvg30d": 30.09
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.19,
          "priceAvg30d": 33.33
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.94,
          "priceAvg30d": 34.49
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 32.3,
          "priceAvg30d": 36.88
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 32.0,
          "priceAvg30d": 36.51
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 29.09,
          "priceAvg30d": 36.83
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.42,
          "priceAvg30d": 35.43
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.42,
          "priceAvg30d": 35.11
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.19,
          "priceAvg30d": 34.79
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.08,
          "priceAvg30d": 33.57
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.94,
          "priceAvg30d": 33.83
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.08,
          "priceAvg30d": 32.53
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.74,
          "priceAvg30d": 32.72
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.91,
          "priceAvg30d": 31.0
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.74,
          "priceAvg30d": 31.42
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.48,
          "priceAvg30d": 28.91
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.25,
          "priceAvg30d": 28.08
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.92,
          "priceAvg30d": 22.08
        }
      ],
      "avg": 22.46,
      "max": 32.3,
      "maxBlock": 34,
      "min": 9.81,
      "minBlock": 26,
      "spread3h": 13.5,
      "spreadLowAvg": 14.69,
      "spreadHighAvg": 28.18,
      "avg30d": 28.04,
      "spread30dAvg": 15.41,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 15.09,
          "priceAvg30d": 22.38
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.0,
          "priceAvg30d": 21.7
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 14.0,
          "priceAvg30d": 21.28
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 14.5,
          "priceAvg30d": 21.48
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.61,
          "priceAvg30d": 22.47
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.0,
          "priceAvg30d": 24.49
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.0,
          "priceAvg30d": 26.1
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.39,
          "priceAvg30d": 27.23
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.39,
          "priceAvg30d": 27.54
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 27.72
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.2,
          "priceAvg30d": 27.31
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.2,
          "priceAvg30d": 27.13
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.39,
          "priceAvg30d": 28.47
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.85,
          "priceAvg30d": 30.88
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 30.69
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.03,
          "priceAvg30d": 28.54
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.25,
          "priceAvg30d": 27.11
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 17.23,
          "priceAvg30d": 23.33
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.36,
          "priceAvg30d": 19.33
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 8.78,
          "priceAvg30d": 15.62
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.03,
          "priceAvg30d": 14.32
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 6.71,
          "priceAvg30d": 13.12
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 1.0,
          "priceAvg30d": 12.89
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.04,
          "priceAvg30d": 12.83
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 10.14
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.01,
          "priceAvg30d": 10.61
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 1.0,
          "priceAvg30d": 13.85
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 3.53,
          "priceAvg30d": 15.53
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.03,
          "priceAvg30d": 16.59
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.05,
          "priceAvg30d": 18.88
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.37,
          "priceAvg30d": 23.07
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.23,
          "priceAvg30d": 27.81
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 26.91,
          "priceAvg30d": 31.38
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 32.3,
          "priceAvg30d": 35.39
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 32.0,
          "priceAvg30d": 35.97
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.86,
          "priceAvg30d": 36.04
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.42,
          "priceAvg30d": 35.06
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.42,
          "priceAvg30d": 34.75
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.19,
          "priceAvg30d": 33.78
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.08,
          "priceAvg30d": 33.13
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.94,
          "priceAvg30d": 33.38
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.08,
          "priceAvg30d": 32.09
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.74,
          "priceAvg30d": 32.27
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.91,
          "priceAvg30d": 30.71
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.74,
          "priceAvg30d": 30.52
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.48,
          "priceAvg30d": 27.56
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.25,
          "priceAvg30d": 26.94
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.92,
          "priceAvg30d": 22.08
        }
      ],
      "avg": 18.24,
      "max": 32.3,
      "maxBlock": 34,
      "min": 0.01,
      "minBlock": 25,
      "spread3h": 21.58,
      "spreadLowAvg": 2.05,
      "spreadHighAvg": 23.63,
      "avg30d": 25.03,
      "spread30dAvg": 20.85,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.37,
          "priceAvg30d": 22.2
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.08,
          "priceAvg30d": 21.3
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.08,
          "priceAvg30d": 20.85
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.24,
          "priceAvg30d": 21.06
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.38,
          "priceAvg30d": 21.95
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.87,
          "priceAvg30d": 24.0
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.0,
          "priceAvg30d": 25.34
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.39,
          "priceAvg30d": 27.1
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.39,
          "priceAvg30d": 27.54
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 27.72
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.2,
          "priceAvg30d": 27.31
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.2,
          "priceAvg30d": 27.06
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.39,
          "priceAvg30d": 27.84
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.85,
          "priceAvg30d": 29.56
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 29.82
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.03,
          "priceAvg30d": 28.23
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.25,
          "priceAvg30d": 26.98
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 17.23,
          "priceAvg30d": 23.32
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 6.0,
          "priceAvg30d": 18.77
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 0.02,
          "priceAvg30d": 13.64
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 0.01,
          "priceAvg30d": 12.46
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 0.01,
          "priceAvg30d": 10.82
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 0.01,
          "priceAvg30d": 11.22
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.01,
          "priceAvg30d": 10.56
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 8.29
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.01,
          "priceAvg30d": 8.83
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 0.01,
          "priceAvg30d": 12.28
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 0.01,
          "priceAvg30d": 13.12
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 1.74,
          "priceAvg30d": 14.21
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 5.0,
          "priceAvg30d": 16.92
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 2.5,
          "priceAvg30d": 21.02
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 12.67,
          "priceAvg30d": 27.18
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 26.91,
          "priceAvg30d": 31.18
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 32.3,
          "priceAvg30d": 35.22
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 32.0,
          "priceAvg30d": 35.72
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.86,
          "priceAvg30d": 36.04
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.42,
          "priceAvg30d": 34.74
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.42,
          "priceAvg30d": 34.45
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.19,
          "priceAvg30d": 33.33
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.08,
          "priceAvg30d": 32.74
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.94,
          "priceAvg30d": 33.03
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.08,
          "priceAvg30d": 30.99
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.74,
          "priceAvg30d": 31.85
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.91,
          "priceAvg30d": 30.32
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.74,
          "priceAvg30d": 29.62
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.48,
          "priceAvg30d": 26.36
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.25,
          "priceAvg30d": 26.11
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.92,
          "priceAvg30d": 21.73
        }
      ],
      "avg": 16.23,
      "max": 32.3,
      "maxBlock": 34,
      "min": 0.01,
      "minBlock": 21,
      "spread3h": 17.68,
      "spreadLowAvg": 3.88,
      "spreadHighAvg": 21.56,
      "avg30d": 24.21,
      "spread30dAvg": 22.85,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 15.09,
          "priceAvg30d": 21.58
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.0,
          "priceAvg30d": 20.88
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 14.0,
          "priceAvg30d": 20.28
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 14.5,
          "priceAvg30d": 20.35
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.61,
          "priceAvg30d": 21.45
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.0,
          "priceAvg30d": 23.42
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.0,
          "priceAvg30d": 25.22
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.39,
          "priceAvg30d": 26.61
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.39,
          "priceAvg30d": 27.14
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.0,
          "priceAvg30d": 27.34
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.2,
          "priceAvg30d": 27.06
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.2,
          "priceAvg30d": 26.9
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.39,
          "priceAvg30d": 28.26
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.85,
          "priceAvg30d": 30.31
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 30.13
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.03,
          "priceAvg30d": 28.18
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.25,
          "priceAvg30d": 26.33
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 17.23,
          "priceAvg30d": 22.38
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.36,
          "priceAvg30d": 18.18
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 8.78,
          "priceAvg30d": 14.43
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.03,
          "priceAvg30d": 13.25
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 6.71,
          "priceAvg30d": 11.75
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 1.0,
          "priceAvg30d": 11.04
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.04,
          "priceAvg30d": 11.19
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 9.0
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.01,
          "priceAvg30d": 9.16
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 1.0,
          "priceAvg30d": 12.55
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 3.53,
          "priceAvg30d": 14.11
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.03,
          "priceAvg30d": 15.25
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.05,
          "priceAvg30d": 18.17
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.37,
          "priceAvg30d": 22.44
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.23,
          "priceAvg30d": 27.24
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 26.91,
          "priceAvg30d": 31.38
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 32.3,
          "priceAvg30d": 35.39
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 32.0,
          "priceAvg30d": 35.81
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.86,
          "priceAvg30d": 36.04
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.42,
          "priceAvg30d": 35.06
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.42,
          "priceAvg30d": 34.75
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.19,
          "priceAvg30d": 33.78
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.08,
          "priceAvg30d": 33.13
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.94,
          "priceAvg30d": 33.38
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.08,
          "priceAvg30d": 32.09
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.74,
          "priceAvg30d": 32.18
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.91,
          "priceAvg30d": 30.38
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.74,
          "priceAvg30d": 30.21
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.48,
          "priceAvg30d": 27.18
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.25,
          "priceAvg30d": 25.92
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.92,
          "priceAvg30d": 21.41
        }
      ],
      "avg": 18.24,
      "max": 32.3,
      "maxBlock": 34,
      "min": 0.01,
      "minBlock": 25,
      "spread3h": 21.58,
      "spreadLowAvg": 2.05,
      "spreadHighAvg": 23.63,
      "avg30d": 24.37,
      "spread30dAvg": 21.68,
      "historyDays": 30
    }
  }
};
