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
  "targetDate": "2026-12-26",
  "fetchedAt": "2026-12-26T12:50:26+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 20.5,
        "priceAvg30d": 22.88
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 20.59,
        "priceAvg30d": 22.08
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 20.25,
        "priceAvg30d": 21.78
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 20.07,
        "priceAvg30d": 21.88
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 19.9,
        "priceAvg30d": 22.08
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 20.0,
        "priceAvg30d": 22.84
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 20.23,
        "priceAvg30d": 23.02
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 20.56,
        "priceAvg30d": 23.24
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 20.55,
        "priceAvg30d": 23.56
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 20.63,
        "priceAvg30d": 23.59
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 20.31,
        "priceAvg30d": 23.98
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 20.41,
        "priceAvg30d": 24.36
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 20.59,
        "priceAvg30d": 25.83
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 21.43,
        "priceAvg30d": 27.27
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 22.05,
        "priceAvg30d": 28.16
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 23.01,
        "priceAvg30d": 27.87
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 22.24,
        "priceAvg30d": 27.87
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 20.77,
        "priceAvg30d": 27.87
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 20.26,
        "priceAvg30d": 25.61
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 19.58,
        "priceAvg30d": 23.21
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 19.22,
        "priceAvg30d": 21.67
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 18.52,
        "priceAvg30d": 20.09
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 18.52,
        "priceAvg30d": 19.38
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 18.1,
        "priceAvg30d": 18.52
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 17.6,
        "priceAvg30d": 17.21
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 18.42,
        "priceAvg30d": 17.07
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 18.52,
        "priceAvg30d": 19.93
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 19.0,
        "priceAvg30d": 21.7
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 19.58,
        "priceAvg30d": 22.27
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 21.12,
        "priceAvg30d": 24.18
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 23.03,
        "priceAvg30d": 26.33
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 23.91,
        "priceAvg30d": 28.98
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 24.04,
        "priceAvg30d": 30.63
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 26.14,
        "priceAvg30d": 31.3
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 26.1,
        "priceAvg30d": 31.03
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 27.1,
        "priceAvg30d": 30.59
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 25.39,
        "priceAvg30d": 30.11
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 25.29,
        "priceAvg30d": 29.74
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 25.29,
        "priceAvg30d": 29.21
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 25.9,
        "priceAvg30d": 28.88
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 27.17,
        "priceAvg30d": 28.88
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 27.01,
        "priceAvg30d": 28.47
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 26.98,
        "priceAvg30d": 28.01
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 27.02,
        "priceAvg30d": 27.12
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.39,
        "priceAvg30d": 26.62
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 23.92,
        "priceAvg30d": 24.88
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 23.96,
        "priceAvg30d": 24.67
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 22.25,
        "priceAvg30d": 22.53
      }
    ],
    "avg": 22.05,
    "max": 27.17,
    "maxBlock": 41,
    "min": 17.6,
    "minBlock": 25,
    "spread3h": 7.74,
    "spreadLowAvg": 18.51,
    "spreadHighAvg": 26.25,
    "avg30d": 24.98,
    "spread30dAvg": 12.53,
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
          "price": 25.04,
          "priceAvg30d": 28.39
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.86,
          "priceAvg30d": 23.7
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.27,
          "priceAvg30d": 22.96
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.75,
          "priceAvg30d": 23.77
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.75,
          "priceAvg30d": 24.14
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.27,
          "priceAvg30d": 24.53
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.75,
          "priceAvg30d": 25.37
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.27,
          "priceAvg30d": 25.69
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.75,
          "priceAvg30d": 25.6
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.75,
          "priceAvg30d": 25.9
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.27,
          "priceAvg30d": 26.59
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.27,
          "priceAvg30d": 27.32
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.27,
          "priceAvg30d": 29.1
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.75,
          "priceAvg30d": 32.26
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 22.75,
          "priceAvg30d": 29.42
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 27.02,
          "priceAvg30d": 30.07
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 19.55,
          "priceAvg30d": 28.23
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.27,
          "priceAvg30d": 28.34
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 22.75,
          "priceAvg30d": 26.48
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 22.75,
          "priceAvg30d": 23.94
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.75,
          "priceAvg30d": 22.81
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 22.27,
          "priceAvg30d": 21.87
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.94,
          "priceAvg30d": 22.77
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 28.17,
          "priceAvg30d": 21.35
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 26.23,
          "priceAvg30d": 20.14
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 22.75,
          "priceAvg30d": 18.95
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.75,
          "priceAvg30d": 23.56
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.27,
          "priceAvg30d": 26.79
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.75,
          "priceAvg30d": 27.29
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.75,
          "priceAvg30d": 31.2
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.27,
          "priceAvg30d": 32.08
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.75,
          "priceAvg30d": 36.16
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 28.17,
          "priceAvg30d": 36.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 28.17,
          "priceAvg30d": 37.23
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 22.75,
          "priceAvg30d": 36.05
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.75,
          "priceAvg30d": 35.72
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.75,
          "priceAvg30d": 35.58
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 28.17,
          "priceAvg30d": 33.91
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 22.75,
          "priceAvg30d": 32.09
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.17,
          "priceAvg30d": 30.84
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 22.75,
          "priceAvg30d": 31.16
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.75,
          "priceAvg30d": 30.0
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.17,
          "priceAvg30d": 28.99
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.75,
          "priceAvg30d": 29.2
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 28.17,
          "priceAvg30d": 27.95
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.75,
          "priceAvg30d": 25.69
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.75,
          "priceAvg30d": 27.7
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.75,
          "priceAvg30d": 25.14
        }
      ],
      "avg": 23.67,
      "max": 28.17,
      "maxBlock": 24,
      "min": 19.55,
      "minBlock": 17,
      "spread3h": 0.07,
      "spreadLowAvg": 23.38,
      "spreadHighAvg": 23.45,
      "avg30d": 27.94,
      "spread30dAvg": 13.02,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 18.52,
          "priceAvg30d": 23.1
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 18.31,
          "priceAvg30d": 20.22
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.31,
          "priceAvg30d": 20.71
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 18.45,
          "priceAvg30d": 21.49
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 14.55,
          "priceAvg30d": 22.44
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 14.55,
          "priceAvg30d": 23.32
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 7.5,
          "priceAvg30d": 23.87
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 7.0,
          "priceAvg30d": 23.91
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 7.5,
          "priceAvg30d": 23.86
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 7.5,
          "priceAvg30d": 23.99
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.11,
          "priceAvg30d": 24.33
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 13.0,
          "priceAvg30d": 25.02
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 16.51,
          "priceAvg30d": 26.03
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 18.52,
          "priceAvg30d": 28.45
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 18.52,
          "priceAvg30d": 27.9
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 18.52,
          "priceAvg30d": 27.16
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 18.52,
          "priceAvg30d": 26.22
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.52,
          "priceAvg30d": 26.12
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.52,
          "priceAvg30d": 24.02
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 17.98,
          "priceAvg30d": 21.71
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 15.22,
          "priceAvg30d": 19.36
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 16.7,
          "priceAvg30d": 17.99
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 15.22,
          "priceAvg30d": 17.19
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 15.0,
          "priceAvg30d": 17.25
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 15.22,
          "priceAvg30d": 16.33
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.22,
          "priceAvg30d": 15.54
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 15.22,
          "priceAvg30d": 17.54
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 15.47,
          "priceAvg30d": 20.65
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 17.98,
          "priceAvg30d": 22.64
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 18.52,
          "priceAvg30d": 25.85
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 18.52,
          "priceAvg30d": 28.81
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 18.52,
          "priceAvg30d": 31.53
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 19.94,
          "priceAvg30d": 32.53
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 18.52,
          "priceAvg30d": 33.59
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.52,
          "priceAvg30d": 32.66
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 18.52,
          "priceAvg30d": 32.12
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 18.52,
          "priceAvg30d": 32.0
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 18.52,
          "priceAvg30d": 31.33
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 18.52,
          "priceAvg30d": 30.82
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 18.52,
          "priceAvg30d": 30.53
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 18.52,
          "priceAvg30d": 30.53
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 18.52,
          "priceAvg30d": 29.22
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 18.52,
          "priceAvg30d": 27.74
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 18.52,
          "priceAvg30d": 29.03
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 18.52,
          "priceAvg30d": 26.88
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 18.52,
          "priceAvg30d": 24.15
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 18.52,
          "priceAvg30d": 23.73
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 18.52,
          "priceAvg30d": 22.12
        }
      ],
      "avg": 16.61,
      "max": 19.94,
      "maxBlock": 33,
      "min": 7.0,
      "minBlock": 8,
      "spread3h": 7.9,
      "spreadLowAvg": 10.62,
      "spreadHighAvg": 18.52,
      "avg30d": 25.07,
      "spread30dAvg": 15.29,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.05,
          "priceAvg30d": 25.39
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.8,
          "priceAvg30d": 24.73
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.36,
          "priceAvg30d": 24.58
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.11,
          "priceAvg30d": 24.38
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.81,
          "priceAvg30d": 24.3
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.78,
          "priceAvg30d": 24.37
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.1,
          "priceAvg30d": 24.48
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.32,
          "priceAvg30d": 24.41
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.11,
          "priceAvg30d": 24.6
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.34,
          "priceAvg30d": 24.7
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.84,
          "priceAvg30d": 24.93
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.85,
          "priceAvg30d": 25.55
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.17,
          "priceAvg30d": 27.0
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.05,
          "priceAvg30d": 29.49
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.02,
          "priceAvg30d": 30.63
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.61,
          "priceAvg30d": 31.17
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.01,
          "priceAvg30d": 30.89
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.89,
          "priceAvg30d": 30.91
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 21.19,
          "priceAvg30d": 30.15
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 20.94,
          "priceAvg30d": 28.62
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 21.18,
          "priceAvg30d": 27.76
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 20.65,
          "priceAvg30d": 26.34
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 21.0,
          "priceAvg30d": 25.58
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 21.01,
          "priceAvg30d": 25.19
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 21.56,
          "priceAvg30d": 24.31
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.8,
          "priceAvg30d": 23.88
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 21.99,
          "priceAvg30d": 26.07
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.49,
          "priceAvg30d": 27.67
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.19,
          "priceAvg30d": 27.44
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 29.01,
          "priceAvg30d": 29.15
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.0,
          "priceAvg30d": 30.93
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.06,
          "priceAvg30d": 32.99
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.06,
          "priceAvg30d": 34.11
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.1,
          "priceAvg30d": 35.32
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.9,
          "priceAvg30d": 34.62
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.1,
          "priceAvg30d": 33.91
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.39,
          "priceAvg30d": 33.28
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.22,
          "priceAvg30d": 32.98
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.29,
          "priceAvg30d": 32.63
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.9,
          "priceAvg30d": 32.13
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.46,
          "priceAvg30d": 32.01
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.1,
          "priceAvg30d": 31.0
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.09,
          "priceAvg30d": 28.86
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.0,
          "priceAvg30d": 30.79
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.29,
          "priceAvg30d": 30.46
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.19,
          "priceAvg30d": 26.67
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.96,
          "priceAvg30d": 25.87
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.05,
          "priceAvg30d": 24.93
        }
      ],
      "avg": 23.42,
      "max": 30.0,
      "maxBlock": 44,
      "min": 20.65,
      "minBlock": 22,
      "spread3h": 5.37,
      "spreadLowAvg": 21.15,
      "spreadHighAvg": 26.52,
      "avg30d": 28.38,
      "spread30dAvg": 10.9,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.59,
          "priceAvg30d": 24.15
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.8,
          "priceAvg30d": 24.28
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.36,
          "priceAvg30d": 24.4
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.11,
          "priceAvg30d": 24.31
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.81,
          "priceAvg30d": 24.55
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.78,
          "priceAvg30d": 24.81
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.1,
          "priceAvg30d": 25.13
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.32,
          "priceAvg30d": 25.22
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.11,
          "priceAvg30d": 25.3
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.34,
          "priceAvg30d": 25.41
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.84,
          "priceAvg30d": 25.53
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.85,
          "priceAvg30d": 25.63
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.17,
          "priceAvg30d": 26.83
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.05,
          "priceAvg30d": 28.26
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.02,
          "priceAvg30d": 29.24
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.61,
          "priceAvg30d": 29.66
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.01,
          "priceAvg30d": 29.59
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.89,
          "priceAvg30d": 28.68
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.37,
          "priceAvg30d": 27.77
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.15,
          "priceAvg30d": 25.97
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.22,
          "priceAvg30d": 24.87
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.02,
          "priceAvg30d": 23.91
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 17.02,
          "priceAvg30d": 23.52
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 14.29,
          "priceAvg30d": 22.49
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 14.3,
          "priceAvg30d": 21.32
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.03,
          "priceAvg30d": 21.47
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.02,
          "priceAvg30d": 23.58
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 17.6,
          "priceAvg30d": 24.85
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.22,
          "priceAvg30d": 24.93
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 21.33,
          "priceAvg30d": 26.54
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.54,
          "priceAvg30d": 28.75
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.06,
          "priceAvg30d": 30.43
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.06,
          "priceAvg30d": 32.32
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.1,
          "priceAvg30d": 32.39
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.9,
          "priceAvg30d": 32.29
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.1,
          "priceAvg30d": 31.95
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.39,
          "priceAvg30d": 31.08
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.22,
          "priceAvg30d": 30.93
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.29,
          "priceAvg30d": 30.32
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.9,
          "priceAvg30d": 29.82
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.2,
          "priceAvg30d": 29.81
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.1,
          "priceAvg30d": 29.58
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.09,
          "priceAvg30d": 29.1
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.11,
          "priceAvg30d": 28.84
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.29,
          "priceAvg30d": 28.78
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 26.34
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.96,
          "priceAvg30d": 25.82
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.05,
          "priceAvg30d": 24.77
        }
      ],
      "avg": 21.95,
      "max": 27.2,
      "maxBlock": 41,
      "min": 14.29,
      "minBlock": 24,
      "spread3h": 9.68,
      "spreadLowAvg": 16.6,
      "spreadHighAvg": 26.29,
      "avg30d": 26.99,
      "spread30dAvg": 9.56,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.59,
          "priceAvg30d": 18.16
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.8,
          "priceAvg30d": 17.61
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.36,
          "priceAvg30d": 15.89
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.11,
          "priceAvg30d": 16.08
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.81,
          "priceAvg30d": 17.39
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.78,
          "priceAvg30d": 17.75
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.1,
          "priceAvg30d": 18.39
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.32,
          "priceAvg30d": 19.82
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.11,
          "priceAvg30d": 20.11
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.34,
          "priceAvg30d": 19.93
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.84,
          "priceAvg30d": 19.77
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.85,
          "priceAvg30d": 19.26
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.17,
          "priceAvg30d": 20.53
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.05,
          "priceAvg30d": 22.37
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.02,
          "priceAvg30d": 23.92
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.61,
          "priceAvg30d": 22.82
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.01,
          "priceAvg30d": 23.11
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.89,
          "priceAvg30d": 23.75
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.37,
          "priceAvg30d": 22.92
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.15,
          "priceAvg30d": 20.36
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.22,
          "priceAvg30d": 20.03
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.02,
          "priceAvg30d": 18.53
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 17.02,
          "priceAvg30d": 19.24
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 14.29,
          "priceAvg30d": 19.19
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 14.3,
          "priceAvg30d": 15.82
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.03,
          "priceAvg30d": 15.39
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.02,
          "priceAvg30d": 19.76
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 17.6,
          "priceAvg30d": 21.04
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.22,
          "priceAvg30d": 20.61
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 21.33,
          "priceAvg30d": 22.01
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.54,
          "priceAvg30d": 21.65
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.06,
          "priceAvg30d": 24.54
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.06,
          "priceAvg30d": 24.48
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.1,
          "priceAvg30d": 25.8
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.9,
          "priceAvg30d": 25.57
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.1,
          "priceAvg30d": 25.39
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.39,
          "priceAvg30d": 25.6
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.22,
          "priceAvg30d": 25.18
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.29,
          "priceAvg30d": 25.23
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.9,
          "priceAvg30d": 24.35
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.2,
          "priceAvg30d": 25.39
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.1,
          "priceAvg30d": 24.06
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.09,
          "priceAvg30d": 25.46
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.11,
          "priceAvg30d": 23.89
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.29,
          "priceAvg30d": 23.78
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 19.37
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.96,
          "priceAvg30d": 18.95
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.05,
          "priceAvg30d": 13.87
        }
      ],
      "avg": 21.95,
      "max": 27.2,
      "maxBlock": 41,
      "min": 14.29,
      "minBlock": 24,
      "spread3h": 9.68,
      "spreadLowAvg": 16.6,
      "spreadHighAvg": 26.29,
      "avg30d": 21.13,
      "spread30dAvg": 10.84,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.59,
          "priceAvg30d": 18.16
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.8,
          "priceAvg30d": 17.61
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.36,
          "priceAvg30d": 15.89
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.11,
          "priceAvg30d": 16.07
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.81,
          "priceAvg30d": 17.32
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.78,
          "priceAvg30d": 17.73
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.1,
          "priceAvg30d": 18.38
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.32,
          "priceAvg30d": 19.8
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.11,
          "priceAvg30d": 20.1
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.34,
          "priceAvg30d": 19.92
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.84,
          "priceAvg30d": 19.74
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.85,
          "priceAvg30d": 19.19
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.17,
          "priceAvg30d": 20.44
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.05,
          "priceAvg30d": 22.37
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.02,
          "priceAvg30d": 23.92
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.61,
          "priceAvg30d": 22.82
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.01,
          "priceAvg30d": 23.11
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.89,
          "priceAvg30d": 23.75
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.37,
          "priceAvg30d": 22.92
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.15,
          "priceAvg30d": 20.36
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.22,
          "priceAvg30d": 20.03
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.02,
          "priceAvg30d": 18.53
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 17.02,
          "priceAvg30d": 19.24
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 14.29,
          "priceAvg30d": 19.19
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 14.3,
          "priceAvg30d": 15.82
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.03,
          "priceAvg30d": 15.39
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.02,
          "priceAvg30d": 19.76
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 17.6,
          "priceAvg30d": 21.04
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.22,
          "priceAvg30d": 20.61
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 21.33,
          "priceAvg30d": 22.01
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.54,
          "priceAvg30d": 21.65
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.06,
          "priceAvg30d": 24.54
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.06,
          "priceAvg30d": 24.48
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.1,
          "priceAvg30d": 25.8
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.9,
          "priceAvg30d": 25.57
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.1,
          "priceAvg30d": 25.39
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.39,
          "priceAvg30d": 25.6
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.22,
          "priceAvg30d": 25.18
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.29,
          "priceAvg30d": 25.23
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.9,
          "priceAvg30d": 24.35
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.2,
          "priceAvg30d": 25.39
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.1,
          "priceAvg30d": 24.06
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.09,
          "priceAvg30d": 25.46
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.9,
          "priceAvg30d": 23.89
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.29,
          "priceAvg30d": 23.78
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 19.37
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.96,
          "priceAvg30d": 18.95
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.05,
          "priceAvg30d": 13.87
        }
      ],
      "avg": 21.93,
      "max": 27.2,
      "maxBlock": 41,
      "min": 14.29,
      "minBlock": 24,
      "spread3h": 9.48,
      "spreadLowAvg": 16.6,
      "spreadHighAvg": 26.08,
      "avg30d": 21.12,
      "spread30dAvg": 10.62,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.59,
          "priceAvg30d": 17.0
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.8,
          "priceAvg30d": 15.58
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.36,
          "priceAvg30d": 14.75
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.11,
          "priceAvg30d": 15.02
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.81,
          "priceAvg30d": 16.12
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.78,
          "priceAvg30d": 16.52
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.1,
          "priceAvg30d": 17.19
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.32,
          "priceAvg30d": 18.14
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.11,
          "priceAvg30d": 18.31
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.34,
          "priceAvg30d": 18.52
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.84,
          "priceAvg30d": 18.32
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.85,
          "priceAvg30d": 18.24
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.17,
          "priceAvg30d": 19.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.05,
          "priceAvg30d": 21.22
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.02,
          "priceAvg30d": 22.8
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.61,
          "priceAvg30d": 22.15
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.01,
          "priceAvg30d": 22.49
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.89,
          "priceAvg30d": 20.56
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.37,
          "priceAvg30d": 17.29
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.15,
          "priceAvg30d": 13.88
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.22,
          "priceAvg30d": 12.99
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.02,
          "priceAvg30d": 11.87
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.41,
          "priceAvg30d": 11.66
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.41,
          "priceAvg30d": 11.69
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.4,
          "priceAvg30d": 10.49
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.41,
          "priceAvg30d": 10.32
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.41,
          "priceAvg30d": 12.11
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 17.6,
          "priceAvg30d": 13.66
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 16.12,
          "priceAvg30d": 13.26
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 21.33,
          "priceAvg30d": 14.94
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.54,
          "priceAvg30d": 16.13
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.06,
          "priceAvg30d": 19.58
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.06,
          "priceAvg30d": 21.54
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.1,
          "priceAvg30d": 23.89
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.9,
          "priceAvg30d": 24.14
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.1,
          "priceAvg30d": 24.01
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.39,
          "priceAvg30d": 23.58
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.22,
          "priceAvg30d": 23.14
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.29,
          "priceAvg30d": 22.87
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.9,
          "priceAvg30d": 22.32
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.2,
          "priceAvg30d": 23.06
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.1,
          "priceAvg30d": 22.07
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.09,
          "priceAvg30d": 22.78
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.9,
          "priceAvg30d": 21.23
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.29,
          "priceAvg30d": 21.33
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 17.71
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.96,
          "priceAvg30d": 17.45
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.05,
          "priceAvg30d": 13.51
        }
      ],
      "avg": 21.33,
      "max": 27.2,
      "maxBlock": 41,
      "min": 10.4,
      "minBlock": 25,
      "spread3h": 13.37,
      "spreadLowAvg": 12.71,
      "spreadHighAvg": 26.08,
      "avg30d": 18.06,
      "spread30dAvg": 12.13,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 12.6,
          "priceAvg30d": 15.09
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.46,
          "priceAvg30d": 14.08
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.4,
          "priceAvg30d": 13.66
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.36,
          "priceAvg30d": 13.87
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.4,
          "priceAvg30d": 14.37
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.46,
          "priceAvg30d": 15.64
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 12.6,
          "priceAvg30d": 16.33
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 13.11,
          "priceAvg30d": 17.51
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 13.36,
          "priceAvg30d": 17.92
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 12.6,
          "priceAvg30d": 18.2
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.6,
          "priceAvg30d": 17.91
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 12.6,
          "priceAvg30d": 17.57
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 12.6,
          "priceAvg30d": 18.05
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.46,
          "priceAvg30d": 19.72
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 12.6,
          "priceAvg30d": 20.54
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 13.11,
          "priceAvg30d": 20.11
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 16.0,
          "priceAvg30d": 20.46
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.89,
          "priceAvg30d": 18.04
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 12.6,
          "priceAvg30d": 14.66
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 13.11,
          "priceAvg30d": 10.84
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.22,
          "priceAvg30d": 10.24
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 13.11,
          "priceAvg30d": 8.76
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.53,
          "priceAvg30d": 8.18
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.4,
          "priceAvg30d": 7.46
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.29,
          "priceAvg30d": 6.43
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.29,
          "priceAvg30d": 6.42
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.36,
          "priceAvg30d": 8.59
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.53,
          "priceAvg30d": 9.98
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 14.6,
          "priceAvg30d": 10.06
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.36,
          "priceAvg30d": 11.62
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 9.22,
          "priceAvg30d": 12.62
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 9.36,
          "priceAvg30d": 17.55
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.37,
          "priceAvg30d": 20.6
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 12.6,
          "priceAvg30d": 23.34
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.9,
          "priceAvg30d": 23.55
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.1,
          "priceAvg30d": 23.43
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.39,
          "priceAvg30d": 23.03
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.22,
          "priceAvg30d": 22.6
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.29,
          "priceAvg30d": 21.95
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.9,
          "priceAvg30d": 21.07
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 20.67,
          "priceAvg30d": 21.42
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 12.91,
          "priceAvg30d": 20.88
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 12.91,
          "priceAvg30d": 21.81
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.44,
          "priceAvg30d": 19.76
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 9.42,
          "priceAvg30d": 19.08
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 9.36,
          "priceAvg30d": 15.98
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.0,
          "priceAvg30d": 15.85
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 12.91,
          "priceAvg30d": 13.13
        }
      ],
      "avg": 13.62,
      "max": 27.1,
      "maxBlock": 36,
      "min": 9.22,
      "minBlock": 31,
      "spread3h": 9.83,
      "spreadLowAvg": 10.8,
      "spreadHighAvg": 20.63,
      "avg30d": 16.25,
      "spread30dAvg": 13.43,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 17.11,
          "priceAvg30d": 16.27
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 16.69,
          "priceAvg30d": 15.43
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 16.69,
          "priceAvg30d": 14.6
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 16.69,
          "priceAvg30d": 14.73
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 17.11,
          "priceAvg30d": 15.38
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 17.53,
          "priceAvg30d": 16.39
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 17.53,
          "priceAvg30d": 17.19
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.55,
          "priceAvg30d": 18.14
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.11,
          "priceAvg30d": 18.31
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 21.34,
          "priceAvg30d": 18.52
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.84,
          "priceAvg30d": 18.32
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.85,
          "priceAvg30d": 18.24
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.17,
          "priceAvg30d": 19.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.05,
          "priceAvg30d": 21.22
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.02,
          "priceAvg30d": 22.8
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.61,
          "priceAvg30d": 22.15
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.01,
          "priceAvg30d": 22.33
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.89,
          "priceAvg30d": 20.15
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 17.82,
          "priceAvg30d": 16.74
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.6,
          "priceAvg30d": 13.62
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.29,
          "priceAvg30d": 12.48
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 11.71
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.25,
          "priceAvg30d": 11.31
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.25,
          "priceAvg30d": 11.24
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.25,
          "priceAvg30d": 9.84
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 9.49
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.09,
          "priceAvg30d": 11.56
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.25,
          "priceAvg30d": 12.47
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.25,
          "priceAvg30d": 12.39
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.49,
          "priceAvg30d": 14.09
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 15.14,
          "priceAvg30d": 15.57
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 21.39,
          "priceAvg30d": 19.24
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.06,
          "priceAvg30d": 21.54
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.1,
          "priceAvg30d": 23.89
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.9,
          "priceAvg30d": 24.14
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.1,
          "priceAvg30d": 24.01
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.39,
          "priceAvg30d": 23.58
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.22,
          "priceAvg30d": 23.14
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.29,
          "priceAvg30d": 22.87
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.9,
          "priceAvg30d": 22.32
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.2,
          "priceAvg30d": 23.06
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.1,
          "priceAvg30d": 22.07
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.09,
          "priceAvg30d": 22.63
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.9,
          "priceAvg30d": 20.98
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.29,
          "priceAvg30d": 21.05
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 17.57
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.36,
          "priceAvg30d": 17.28
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 17.53,
          "priceAvg30d": 13.51
        }
      ],
      "avg": 19.44,
      "max": 27.2,
      "maxBlock": 41,
      "min": 10.09,
      "minBlock": 27,
      "spread3h": 15.79,
      "spreadLowAvg": 10.29,
      "spreadHighAvg": 26.08,
      "avg30d": 17.81,
      "spread30dAvg": 12.23,
      "historyDays": 30
    }
  }
};
