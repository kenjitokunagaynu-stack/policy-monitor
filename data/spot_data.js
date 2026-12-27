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
  "targetDate": "2026-12-27",
  "fetchedAt": "2026-12-27T12:26:46+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 23.21,
        "priceAvg30d": 22.47
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 22.46,
        "priceAvg30d": 21.73
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 21.74,
        "priceAvg30d": 21.41
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 21.4,
        "priceAvg30d": 21.52
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 21.0,
        "priceAvg30d": 21.7
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 22.03,
        "priceAvg30d": 22.46
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 21.74,
        "priceAvg30d": 22.63
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 21.01,
        "priceAvg30d": 22.82
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 21.5,
        "priceAvg30d": 23.07
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 21.23,
        "priceAvg30d": 23.09
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 21.22,
        "priceAvg30d": 23.48
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 21.28,
        "priceAvg30d": 23.84
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 22.18,
        "priceAvg30d": 24.97
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 24.0,
        "priceAvg30d": 26.42
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 26.1,
        "priceAvg30d": 27.33
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 25.9,
        "priceAvg30d": 27.15
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 23.4,
        "priceAvg30d": 27.28
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 20.72,
        "priceAvg30d": 27.4
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 19.7,
        "priceAvg30d": 25.27
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 18.78,
        "priceAvg30d": 22.9
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 18.62,
        "priceAvg30d": 21.4
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 17.61,
        "priceAvg30d": 19.81
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 13.76,
        "priceAvg30d": 19.1
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 12.54,
        "priceAvg30d": 18.27
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 14.02,
        "priceAvg30d": 17.05
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 14.55,
        "priceAvg30d": 16.85
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 16.28,
        "priceAvg30d": 19.62
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 18.18,
        "priceAvg30d": 21.36
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 18.94,
        "priceAvg30d": 21.93
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 19.71,
        "priceAvg30d": 23.85
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 21.66,
        "priceAvg30d": 25.83
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 22.18,
        "priceAvg30d": 28.29
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 24.07,
        "priceAvg30d": 29.89
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 26.99,
        "priceAvg30d": 30.62
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 27.48,
        "priceAvg30d": 30.36
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 27.18,
        "priceAvg30d": 29.98
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 27.59,
        "priceAvg30d": 29.46
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 27.19,
        "priceAvg30d": 29.08
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 27.09,
        "priceAvg30d": 28.58
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 26.38,
        "priceAvg30d": 28.29
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 27.0,
        "priceAvg30d": 28.33
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 26.17,
        "priceAvg30d": 27.91
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 26.1,
        "priceAvg30d": 27.47
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 27.12,
        "priceAvg30d": 26.63
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.39,
        "priceAvg30d": 26.15
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 24.65,
        "priceAvg30d": 24.63
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 24.07,
        "priceAvg30d": 24.43
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 22.05,
        "priceAvg30d": 22.24
      }
    ],
    "avg": 22.19,
    "max": 27.59,
    "maxBlock": 37,
    "min": 12.54,
    "minBlock": 24,
    "spread3h": 11.24,
    "spreadLowAvg": 15.81,
    "spreadHighAvg": 27.05,
    "avg30d": 24.51,
    "spread30dAvg": 12.31,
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
          "price": 22.75,
          "priceAvg30d": 28.3
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.49,
          "priceAvg30d": 23.61
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.75,
          "priceAvg30d": 23.04
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 28.17,
          "priceAvg30d": 23.87
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.75,
          "priceAvg30d": 24.22
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.75,
          "priceAvg30d": 24.55
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 28.17,
          "priceAvg30d": 25.26
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.75,
          "priceAvg30d": 25.35
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.75,
          "priceAvg30d": 25.39
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.75,
          "priceAvg30d": 25.68
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.75,
          "priceAvg30d": 26.36
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.75,
          "priceAvg30d": 26.93
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.75,
          "priceAvg30d": 28.71
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.1,
          "priceAvg30d": 31.85
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 22.8,
          "priceAvg30d": 29.21
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.75,
          "priceAvg30d": 30.2
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 20.75,
          "priceAvg30d": 28.05
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.63,
          "priceAvg30d": 28.33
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
          "priceAvg30d": 23.99
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 25.72,
          "priceAvg30d": 22.9
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 22.75,
          "priceAvg30d": 22.07
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.51,
          "priceAvg30d": 22.9
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.7,
          "priceAvg30d": 21.93
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 22.75,
          "priceAvg30d": 20.7
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 22.75,
          "priceAvg30d": 19.39
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.75,
          "priceAvg30d": 23.95
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.79,
          "priceAvg30d": 26.96
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.75,
          "priceAvg30d": 27.44
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.76,
          "priceAvg30d": 31.16
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.75,
          "priceAvg30d": 32.12
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.75,
          "priceAvg30d": 35.88
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.71,
          "priceAvg30d": 36.59
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 28.01,
          "priceAvg30d": 36.78
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.48,
          "priceAvg30d": 35.68
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.5,
          "priceAvg30d": 35.3
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.21,
          "priceAvg30d": 35.12
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.0,
          "priceAvg30d": 33.67
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 31.71
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.52,
          "priceAvg30d": 30.8
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.52,
          "priceAvg30d": 30.95
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.44,
          "priceAvg30d": 29.82
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.1,
          "priceAvg30d": 28.73
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.48,
          "priceAvg30d": 29.06
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 29.0,
          "priceAvg30d": 27.95
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 27.44,
          "priceAvg30d": 25.59
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.91,
          "priceAvg30d": 27.57
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.74,
          "priceAvg30d": 25.02
        }
      ],
      "avg": 24.84,
      "max": 30.0,
      "maxBlock": 38,
      "min": 20.75,
      "minBlock": 17,
      "spread3h": 4.0,
      "spreadLowAvg": 23.8,
      "spreadHighAvg": 27.79,
      "avg30d": 27.86,
      "spread30dAvg": 12.4,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.75,
          "priceAvg30d": 22.55
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.78,
          "priceAvg30d": 19.78
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.5,
          "priceAvg30d": 20.28
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.96,
          "priceAvg30d": 21.1
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.65,
          "priceAvg30d": 21.88
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.5,
          "priceAvg30d": 22.76
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.39,
          "priceAvg30d": 23.06
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.64,
          "priceAvg30d": 23.06
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.0,
          "priceAvg30d": 23.14
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.75,
          "priceAvg30d": 23.27
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.74,
          "priceAvg30d": 23.76
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.74,
          "priceAvg30d": 24.31
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.18,
          "priceAvg30d": 25.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.1,
          "priceAvg30d": 27.9
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 22.8,
          "priceAvg30d": 27.55
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.75,
          "priceAvg30d": 27.01
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 20.75,
          "priceAvg30d": 26.01
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.52,
          "priceAvg30d": 25.99
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.52,
          "priceAvg30d": 24.17
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.6,
          "priceAvg30d": 21.97
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 14.55,
          "priceAvg30d": 19.56
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 14.55,
          "priceAvg30d": 18.24
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 14.55,
          "priceAvg30d": 17.39
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 14.55,
          "priceAvg30d": 17.44
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 14.55,
          "priceAvg30d": 16.56
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 14.55,
          "priceAvg30d": 15.75
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 14.55,
          "priceAvg30d": 17.68
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 14.55,
          "priceAvg30d": 20.73
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 15.41,
          "priceAvg30d": 22.63
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 18.27,
          "priceAvg30d": 25.68
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 20.31,
          "priceAvg30d": 28.62
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.52,
          "priceAvg30d": 31.11
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.06,
          "priceAvg30d": 31.86
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 28.01,
          "priceAvg30d": 32.82
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.48,
          "priceAvg30d": 32.15
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.5,
          "priceAvg30d": 31.56
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.21,
          "priceAvg30d": 31.41
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.0,
          "priceAvg30d": 30.77
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 30.3
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.52,
          "priceAvg30d": 30.18
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.52,
          "priceAvg30d": 30.18
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.44,
          "priceAvg30d": 28.87
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.1,
          "priceAvg30d": 27.16
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.48,
          "priceAvg30d": 28.37
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 29.0,
          "priceAvg30d": 26.36
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 27.44,
          "priceAvg30d": 23.68
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.91,
          "priceAvg30d": 23.29
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.74,
          "priceAvg30d": 21.73
        }
      ],
      "avg": 21.82,
      "max": 30.0,
      "maxBlock": 38,
      "min": 14.55,
      "minBlock": 21,
      "spread3h": 11.74,
      "spreadLowAvg": 16.05,
      "spreadHighAvg": 27.79,
      "avg30d": 24.73,
      "spread30dAvg": 14.78,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 28.79,
          "priceAvg30d": 24.96
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.1,
          "priceAvg30d": 24.41
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.5,
          "priceAvg30d": 24.25
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.96,
          "priceAvg30d": 24.06
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.65,
          "priceAvg30d": 23.95
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.5,
          "priceAvg30d": 24.02
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.39,
          "priceAvg30d": 24.12
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.64,
          "priceAvg30d": 24.04
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.0,
          "priceAvg30d": 24.13
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.75,
          "priceAvg30d": 24.23
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.74,
          "priceAvg30d": 24.6
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.74,
          "priceAvg30d": 25.07
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.18,
          "priceAvg30d": 26.24
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 27.45,
          "priceAvg30d": 28.68
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 40.39,
          "priceAvg30d": 29.83
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 35.77,
          "priceAvg30d": 30.41
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 26.2,
          "priceAvg30d": 30.21
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.99,
          "priceAvg30d": 30.5
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.9,
          "priceAvg30d": 29.84
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 20.47,
          "priceAvg30d": 28.36
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 21.42,
          "priceAvg30d": 27.55
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 20.97,
          "priceAvg30d": 26.11
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 20.47,
          "priceAvg30d": 25.34
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 20.47,
          "priceAvg30d": 24.98
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 20.69,
          "priceAvg30d": 24.13
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 20.45,
          "priceAvg30d": 23.7
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.54,
          "priceAvg30d": 25.87
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.78,
          "priceAvg30d": 27.48
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 21.74,
          "priceAvg30d": 27.3
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 21.74,
          "priceAvg30d": 29.06
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.49,
          "priceAvg30d": 30.45
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.52,
          "priceAvg30d": 32.35
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.06,
          "priceAvg30d": 33.51
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 28.01,
          "priceAvg30d": 34.74
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.48,
          "priceAvg30d": 34.04
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.5,
          "priceAvg30d": 33.37
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.21,
          "priceAvg30d": 32.7
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.0,
          "priceAvg30d": 32.39
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 32.03
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.52,
          "priceAvg30d": 31.55
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.52,
          "priceAvg30d": 31.57
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.44,
          "priceAvg30d": 30.48
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.1,
          "priceAvg30d": 28.56
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.48,
          "priceAvg30d": 30.4
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 29.0,
          "priceAvg30d": 29.88
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 27.44,
          "priceAvg30d": 26.46
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.91,
          "priceAvg30d": 25.61
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.74,
          "priceAvg30d": 24.66
        }
      ],
      "avg": 24.24,
      "max": 40.39,
      "maxBlock": 15,
      "min": 20.45,
      "minBlock": 26,
      "spread3h": 4.94,
      "spreadLowAvg": 20.78,
      "spreadHighAvg": 25.72,
      "avg30d": 27.96,
      "spread30dAvg": 10.63,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.92,
          "priceAvg30d": 23.64
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.88,
          "priceAvg30d": 23.96
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.5,
          "priceAvg30d": 24.07
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.96,
          "priceAvg30d": 23.98
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.65,
          "priceAvg30d": 24.2
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.5,
          "priceAvg30d": 24.44
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.39,
          "priceAvg30d": 24.75
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.64,
          "priceAvg30d": 24.85
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.0,
          "priceAvg30d": 24.84
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.75,
          "priceAvg30d": 24.93
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.74,
          "priceAvg30d": 25.03
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.74,
          "priceAvg30d": 25.15
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.61,
          "priceAvg30d": 26.07
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.45,
          "priceAvg30d": 27.44
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.99,
          "priceAvg30d": 28.45
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.97,
          "priceAvg30d": 28.9
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.04,
          "priceAvg30d": 28.91
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 19.5,
          "priceAvg30d": 28.16
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.08,
          "priceAvg30d": 27.24
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.94,
          "priceAvg30d": 25.58
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 17.61,
          "priceAvg30d": 24.54
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.61,
          "priceAvg30d": 23.55
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 14.02,
          "priceAvg30d": 23.16
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 14.02,
          "priceAvg30d": 22.05
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 14.02,
          "priceAvg30d": 20.9
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 16.41,
          "priceAvg30d": 21.06
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.62,
          "priceAvg30d": 23.19
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.94,
          "priceAvg30d": 24.39
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.17,
          "priceAvg30d": 24.55
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.23,
          "priceAvg30d": 26.17
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.49,
          "priceAvg30d": 28.04
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.52,
          "priceAvg30d": 29.68
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.06,
          "priceAvg30d": 31.61
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.99,
          "priceAvg30d": 31.69
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.19,
          "priceAvg30d": 31.59
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.12,
          "priceAvg30d": 31.29
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.19,
          "priceAvg30d": 30.38
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.18,
          "priceAvg30d": 30.21
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 26.98,
          "priceAvg30d": 29.61
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.38,
          "priceAvg30d": 29.13
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.9,
          "priceAvg30d": 29.16
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.5,
          "priceAvg30d": 28.94
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.39,
          "priceAvg30d": 28.45
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.9,
          "priceAvg30d": 28.24
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.07,
          "priceAvg30d": 28.2
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 26.05
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.54,
          "priceAvg30d": 25.56
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.13,
          "priceAvg30d": 24.5
        }
      ],
      "avg": 21.84,
      "max": 27.19,
      "maxBlock": 35,
      "min": 14.02,
      "minBlock": 23,
      "spread3h": 9.41,
      "spreadLowAvg": 16.43,
      "spreadHighAvg": 25.84,
      "avg30d": 26.47,
      "spread30dAvg": 9.28,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.92,
          "priceAvg30d": 17.65
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.88,
          "priceAvg30d": 17.28
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.5,
          "priceAvg30d": 15.56
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.96,
          "priceAvg30d": 15.75
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.65,
          "priceAvg30d": 17.04
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.5,
          "priceAvg30d": 17.38
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.39,
          "priceAvg30d": 18.01
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.64,
          "priceAvg30d": 19.44
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.0,
          "priceAvg30d": 19.65
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.75,
          "priceAvg30d": 19.46
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.74,
          "priceAvg30d": 19.27
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.74,
          "priceAvg30d": 18.78
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 21.61,
          "priceAvg30d": 19.77
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.45,
          "priceAvg30d": 21.56
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.99,
          "priceAvg30d": 23.13
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.97,
          "priceAvg30d": 22.05
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.04,
          "priceAvg30d": 22.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 19.5,
          "priceAvg30d": 23.23
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.08,
          "priceAvg30d": 22.4
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.94,
          "priceAvg30d": 19.97
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 17.61,
          "priceAvg30d": 19.7
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.61,
          "priceAvg30d": 18.17
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 14.02,
          "priceAvg30d": 18.87
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 14.02,
          "priceAvg30d": 18.75
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 14.02,
          "priceAvg30d": 15.4
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 16.41,
          "priceAvg30d": 14.99
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.62,
          "priceAvg30d": 19.37
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.94,
          "priceAvg30d": 20.58
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.17,
          "priceAvg30d": 20.23
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.23,
          "priceAvg30d": 21.64
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.49,
          "priceAvg30d": 20.94
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.52,
          "priceAvg30d": 23.79
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.06,
          "priceAvg30d": 23.76
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.99,
          "priceAvg30d": 25.1
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.19,
          "priceAvg30d": 24.86
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.12,
          "priceAvg30d": 24.72
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.19,
          "priceAvg30d": 24.89
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.18,
          "priceAvg30d": 24.46
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 26.98,
          "priceAvg30d": 24.53
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.38,
          "priceAvg30d": 23.66
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.9,
          "priceAvg30d": 24.73
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.5,
          "priceAvg30d": 23.43
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.39,
          "priceAvg30d": 24.81
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.9,
          "priceAvg30d": 23.28
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.07,
          "priceAvg30d": 23.2
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 19.08
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.54,
          "priceAvg30d": 18.68
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.13,
          "priceAvg30d": 13.61
        }
      ],
      "avg": 21.84,
      "max": 27.19,
      "maxBlock": 35,
      "min": 14.02,
      "minBlock": 23,
      "spread3h": 9.41,
      "spreadLowAvg": 16.43,
      "spreadHighAvg": 25.84,
      "avg30d": 20.61,
      "spread30dAvg": 10.57,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.92,
          "priceAvg30d": 17.65
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.88,
          "priceAvg30d": 17.28
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.5,
          "priceAvg30d": 15.56
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.96,
          "priceAvg30d": 15.74
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.65,
          "priceAvg30d": 16.97
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.5,
          "priceAvg30d": 17.36
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.39,
          "priceAvg30d": 18.0
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.64,
          "priceAvg30d": 19.42
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.0,
          "priceAvg30d": 19.64
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.75,
          "priceAvg30d": 19.45
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.74,
          "priceAvg30d": 19.25
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.74,
          "priceAvg30d": 18.7
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.99,
          "priceAvg30d": 19.68
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.45,
          "priceAvg30d": 21.56
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.99,
          "priceAvg30d": 23.13
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.97,
          "priceAvg30d": 22.05
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.04,
          "priceAvg30d": 22.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 16.69,
          "priceAvg30d": 23.23
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 16.12,
          "priceAvg30d": 22.4
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.94,
          "priceAvg30d": 19.97
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 17.61,
          "priceAvg30d": 19.7
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.61,
          "priceAvg30d": 18.17
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 14.02,
          "priceAvg30d": 18.87
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 14.02,
          "priceAvg30d": 18.75
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 14.02,
          "priceAvg30d": 15.4
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 16.41,
          "priceAvg30d": 14.99
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.62,
          "priceAvg30d": 19.37
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.94,
          "priceAvg30d": 20.58
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.17,
          "priceAvg30d": 20.23
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.23,
          "priceAvg30d": 21.64
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.49,
          "priceAvg30d": 20.94
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.52,
          "priceAvg30d": 23.79
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.06,
          "priceAvg30d": 23.76
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.36,
          "priceAvg30d": 25.1
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.43,
          "priceAvg30d": 24.86
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 26.17,
          "priceAvg30d": 24.72
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.1,
          "priceAvg30d": 24.89
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.9,
          "priceAvg30d": 24.46
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.39,
          "priceAvg30d": 24.53
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.39,
          "priceAvg30d": 23.66
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.9,
          "priceAvg30d": 24.73
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.5,
          "priceAvg30d": 23.43
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.39,
          "priceAvg30d": 24.81
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.9,
          "priceAvg30d": 23.24
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.07,
          "priceAvg30d": 23.2
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 19.08
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.54,
          "priceAvg30d": 18.68
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 15.88,
          "priceAvg30d": 13.6
        }
      ],
      "avg": 21.36,
      "max": 26.17,
      "maxBlock": 36,
      "min": 14.02,
      "minBlock": 23,
      "spread3h": 8.77,
      "spreadLowAvg": 16.43,
      "spreadHighAvg": 25.21,
      "avg30d": 20.6,
      "spread30dAvg": 10.34,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.92,
          "priceAvg30d": 16.49
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.88,
          "priceAvg30d": 15.26
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.5,
          "priceAvg30d": 14.42
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.96,
          "priceAvg30d": 14.69
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.65,
          "priceAvg30d": 15.77
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.5,
          "priceAvg30d": 16.15
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.39,
          "priceAvg30d": 16.81
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.64,
          "priceAvg30d": 17.77
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.0,
          "priceAvg30d": 17.85
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.75,
          "priceAvg30d": 18.04
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.74,
          "priceAvg30d": 17.83
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.74,
          "priceAvg30d": 17.76
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.99,
          "priceAvg30d": 18.69
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.45,
          "priceAvg30d": 20.4
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.99,
          "priceAvg30d": 22.0
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.97,
          "priceAvg30d": 21.39
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.04,
          "priceAvg30d": 21.81
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 16.69,
          "priceAvg30d": 20.03
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 16.12,
          "priceAvg30d": 16.77
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.94,
          "priceAvg30d": 13.49
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 17.61,
          "priceAvg30d": 12.66
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.61,
          "priceAvg30d": 11.51
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.37,
          "priceAvg30d": 11.23
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.25,
          "priceAvg30d": 11.25
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.37,
          "priceAvg30d": 10.33
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 9.88
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.37,
          "priceAvg30d": 11.5
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.98,
          "priceAvg30d": 13.21
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.38,
          "priceAvg30d": 12.78
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.38,
          "priceAvg30d": 14.57
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.49,
          "priceAvg30d": 15.42
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 16.69,
          "priceAvg30d": 18.84
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.06,
          "priceAvg30d": 20.83
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.36,
          "priceAvg30d": 23.19
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.43,
          "priceAvg30d": 23.43
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 26.17,
          "priceAvg30d": 23.35
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.1,
          "priceAvg30d": 22.88
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.9,
          "priceAvg30d": 22.42
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.39,
          "priceAvg30d": 22.16
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.39,
          "priceAvg30d": 21.63
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.9,
          "priceAvg30d": 22.41
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.5,
          "priceAvg30d": 21.43
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.39,
          "priceAvg30d": 22.14
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.9,
          "priceAvg30d": 20.58
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.07,
          "priceAvg30d": 20.76
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 17.43
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.54,
          "priceAvg30d": 17.18
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 15.88,
          "priceAvg30d": 13.24
        }
      ],
      "avg": 20.2,
      "max": 26.17,
      "maxBlock": 36,
      "min": 10.25,
      "minBlock": 24,
      "spread3h": 12.44,
      "spreadLowAvg": 12.76,
      "spreadHighAvg": 25.21,
      "avg30d": 17.53,
      "spread30dAvg": 11.9,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 14.81,
          "priceAvg30d": 14.34
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.41,
          "priceAvg30d": 13.34
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 12.93
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.41,
          "priceAvg30d": 13.16
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 12.6,
          "priceAvg30d": 13.64
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.5,
          "priceAvg30d": 14.89
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.39,
          "priceAvg30d": 15.67
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.64,
          "priceAvg30d": 16.86
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.0,
          "priceAvg30d": 17.2
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.75,
          "priceAvg30d": 17.44
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.74,
          "priceAvg30d": 17.15
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.74,
          "priceAvg30d": 16.82
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 12.6,
          "priceAvg30d": 17.01
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.84,
          "priceAvg30d": 18.48
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 12.6,
          "priceAvg30d": 19.4
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 12.6,
          "priceAvg30d": 19.0
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 20.33,
          "priceAvg30d": 19.55
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.84,
          "priceAvg30d": 17.51
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 16.12,
          "priceAvg30d": 13.92
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.94,
          "priceAvg30d": 10.25
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.6,
          "priceAvg30d": 9.9
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 9.36,
          "priceAvg30d": 8.26
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.24,
          "priceAvg30d": 7.71
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.24,
          "priceAvg30d": 6.99
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.24,
          "priceAvg30d": 6.24
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.24,
          "priceAvg30d": 5.95
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.24,
          "priceAvg30d": 7.95
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.24,
          "priceAvg30d": 9.25
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.24,
          "priceAvg30d": 9.53
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.11,
          "priceAvg30d": 10.85
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 8.46,
          "priceAvg30d": 11.44
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 9.21,
          "priceAvg30d": 16.32
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.14,
          "priceAvg30d": 19.36
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.41,
          "priceAvg30d": 22.19
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 12.6,
          "priceAvg30d": 22.84
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 26.17,
          "priceAvg30d": 22.76
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.5,
          "priceAvg30d": 22.32
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.03,
          "priceAvg30d": 21.88
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 12.6,
          "priceAvg30d": 21.24
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 12.6,
          "priceAvg30d": 20.38
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 20.0,
          "priceAvg30d": 20.55
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 19.59,
          "priceAvg30d": 19.77
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.5,
          "priceAvg30d": 20.69
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.74,
          "priceAvg30d": 18.56
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 15.0,
          "priceAvg30d": 17.97
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 15.2
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.74,
          "priceAvg30d": 15.16
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.41,
          "priceAvg30d": 12.56
        }
      ],
      "avg": 13.93,
      "max": 26.17,
      "maxBlock": 36,
      "min": 8.46,
      "minBlock": 31,
      "spread3h": 4.32,
      "spreadLowAvg": 9.22,
      "spreadHighAvg": 13.55,
      "avg30d": 15.47,
      "spread30dAvg": 13.09,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.92,
          "priceAvg30d": 15.68
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.88,
          "priceAvg30d": 14.94
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.5,
          "priceAvg30d": 14.11
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.96,
          "priceAvg30d": 14.26
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.65,
          "priceAvg30d": 14.91
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.5,
          "priceAvg30d": 15.91
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.39,
          "priceAvg30d": 16.69
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.64,
          "priceAvg30d": 17.68
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.0,
          "priceAvg30d": 17.85
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.75,
          "priceAvg30d": 18.04
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.74,
          "priceAvg30d": 17.83
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.74,
          "priceAvg30d": 17.76
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.99,
          "priceAvg30d": 18.69
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.45,
          "priceAvg30d": 20.4
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.99,
          "priceAvg30d": 22.0
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.97,
          "priceAvg30d": 21.39
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.04,
          "priceAvg30d": 21.66
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 16.69,
          "priceAvg30d": 19.62
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 16.12,
          "priceAvg30d": 16.17
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.49,
          "priceAvg30d": 13.11
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.49,
          "priceAvg30d": 11.88
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.25,
          "priceAvg30d": 11.13
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.25,
          "priceAvg30d": 10.87
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.25,
          "priceAvg30d": 10.79
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.25,
          "priceAvg30d": 9.69
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 9.05
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.25,
          "priceAvg30d": 10.94
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.49,
          "priceAvg30d": 11.77
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.09,
          "priceAvg30d": 11.71
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.38,
          "priceAvg30d": 13.36
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 11.29,
          "priceAvg30d": 14.58
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 16.69,
          "priceAvg30d": 18.4
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.06,
          "priceAvg30d": 20.83
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.36,
          "priceAvg30d": 23.19
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.43,
          "priceAvg30d": 23.43
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 26.17,
          "priceAvg30d": 23.35
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.1,
          "priceAvg30d": 22.88
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.9,
          "priceAvg30d": 22.42
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.39,
          "priceAvg30d": 22.16
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.39,
          "priceAvg30d": 21.63
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.9,
          "priceAvg30d": 22.41
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.5,
          "priceAvg30d": 21.43
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.39,
          "priceAvg30d": 21.98
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.9,
          "priceAvg30d": 20.34
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.07,
          "priceAvg30d": 20.47
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 17.28
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.54,
          "priceAvg30d": 17.0
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 15.88,
          "priceAvg30d": 13.09
        }
      ],
      "avg": 19.44,
      "max": 26.17,
      "maxBlock": 36,
      "min": 10.09,
      "minBlock": 29,
      "spread3h": 13.65,
      "spreadLowAvg": 11.56,
      "spreadHighAvg": 25.21,
      "avg30d": 17.22,
      "spread30dAvg": 12.09,
      "historyDays": 30
    }
  }
};
