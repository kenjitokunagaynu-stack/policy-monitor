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
  "targetDate": "2026-12-31",
  "fetchedAt": "2026-12-31T13:20:51+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 20.24,
        "priceAvg30d": 21.71
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 20.1,
        "priceAvg30d": 20.94
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 20.09,
        "priceAvg30d": 20.58
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 19.78,
        "priceAvg30d": 20.67
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 19.57,
        "priceAvg30d": 20.84
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 20.09,
        "priceAvg30d": 21.6
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 20.62,
        "priceAvg30d": 21.76
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 20.3,
        "priceAvg30d": 21.89
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 20.3,
        "priceAvg30d": 22.15
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 20.04,
        "priceAvg30d": 22.17
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 20.1,
        "priceAvg30d": 22.46
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 19.57,
        "priceAvg30d": 22.89
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 19.01,
        "priceAvg30d": 23.74
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 19.43,
        "priceAvg30d": 25.15
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 20.83,
        "priceAvg30d": 26.16
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 21.45,
        "priceAvg30d": 26.1
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 21.6,
        "priceAvg30d": 26.28
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 20.99,
        "priceAvg30d": 26.47
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 20.37,
        "priceAvg30d": 24.66
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 18.74,
        "priceAvg30d": 22.11
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 18.13,
        "priceAvg30d": 20.75
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 16.16,
        "priceAvg30d": 19.35
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 16.16,
        "priceAvg30d": 18.52
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 17.66,
        "priceAvg30d": 18.19
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 17.66,
        "priceAvg30d": 17.16
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 17.66,
        "priceAvg30d": 17.04
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 18.44,
        "priceAvg30d": 19.27
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 18.93,
        "priceAvg30d": 20.82
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 19.29,
        "priceAvg30d": 21.45
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 20.31,
        "priceAvg30d": 22.72
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 20.95,
        "priceAvg30d": 24.66
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 21.6,
        "priceAvg30d": 26.72
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 21.95,
        "priceAvg30d": 28.4
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 23.64,
        "priceAvg30d": 29.15
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 24.62,
        "priceAvg30d": 28.55
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 25.19,
        "priceAvg30d": 28.49
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 24.61,
        "priceAvg30d": 28.11
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 24.3,
        "priceAvg30d": 27.81
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 23.62,
        "priceAvg30d": 27.39
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 23.48,
        "priceAvg30d": 27.23
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 23.48,
        "priceAvg30d": 27.27
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 21.76,
        "priceAvg30d": 26.9
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 22.43,
        "priceAvg30d": 26.44
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 21.69,
        "priceAvg30d": 25.79
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 22.73,
        "priceAvg30d": 25.17
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 20.74,
        "priceAvg30d": 23.82
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 22.37,
        "priceAvg30d": 23.64
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 20.3,
        "priceAvg30d": 21.38
      }
    ],
    "avg": 20.69,
    "max": 25.19,
    "maxBlock": 36,
    "min": 16.16,
    "minBlock": 22,
    "spread3h": 5.67,
    "spreadLowAvg": 18.12,
    "spreadHighAvg": 23.79,
    "avg30d": 23.59,
    "spread30dAvg": 11.61,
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
          "price": 35.0,
          "priceAvg30d": 27.82
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 35.0,
          "priceAvg30d": 24.2
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 35.0,
          "priceAvg30d": 23.39
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 36.74,
          "priceAvg30d": 24.42
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 36.74,
          "priceAvg30d": 24.36
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 36.74,
          "priceAvg30d": 24.2
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 36.74,
          "priceAvg30d": 24.95
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 36.74,
          "priceAvg30d": 24.82
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 36.74,
          "priceAvg30d": 24.96
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 36.74,
          "priceAvg30d": 25.12
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.67,
          "priceAvg30d": 25.71
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 28.44,
          "priceAvg30d": 26.34
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 27.22,
          "priceAvg30d": 28.33
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 28.73,
          "priceAvg30d": 31.85
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.74,
          "priceAvg30d": 29.67
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.42,
          "priceAvg30d": 30.16
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.16,
          "priceAvg30d": 28.56
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.55,
          "priceAvg30d": 28.77
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 25.31,
          "priceAvg30d": 27.0
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 20.99,
          "priceAvg30d": 24.65
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 20.98,
          "priceAvg30d": 24.01
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 20.98,
          "priceAvg30d": 22.7
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 20.97,
          "priceAvg30d": 23.73
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 26.37,
          "priceAvg30d": 23.02
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 26.34,
          "priceAvg30d": 21.88
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 26.43,
          "priceAvg30d": 20.48
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.83,
          "priceAvg30d": 24.28
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.24,
          "priceAvg30d": 27.37
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 27.37,
          "priceAvg30d": 27.72
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 27.53,
          "priceAvg30d": 31.99
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.73,
          "priceAvg30d": 32.55
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 28.17,
          "priceAvg30d": 35.82
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 26.95,
          "priceAvg30d": 36.01
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.44,
          "priceAvg30d": 36.07
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 29.92,
          "priceAvg30d": 34.93
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.44,
          "priceAvg30d": 34.73
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.44,
          "priceAvg30d": 34.68
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.44,
          "priceAvg30d": 33.42
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.64,
          "priceAvg30d": 31.41
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.71,
          "priceAvg30d": 31.33
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.62,
          "priceAvg30d": 31.26
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.0,
          "priceAvg30d": 30.1
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.08,
          "priceAvg30d": 29.02
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.13,
          "priceAvg30d": 29.28
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.33,
          "priceAvg30d": 28.44
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.85,
          "priceAvg30d": 26.23
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 35.36,
          "priceAvg30d": 27.92
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 35.1,
          "priceAvg30d": 25.81
        }
      ],
      "avg": 28.41,
      "max": 36.74,
      "maxBlock": 4,
      "min": 20.97,
      "minBlock": 23,
      "spread3h": 12.19,
      "spreadLowAvg": 23.68,
      "spreadHighAvg": 35.87,
      "avg30d": 28.03,
      "spread30dAvg": 12.35,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.66,
          "priceAvg30d": 22.37
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.09,
          "priceAvg30d": 20.45
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.09,
          "priceAvg30d": 20.43
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.68,
          "priceAvg30d": 20.87
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.62,
          "priceAvg30d": 21.42
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.0,
          "priceAvg30d": 22.07
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.15,
          "priceAvg30d": 22.32
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.81,
          "priceAvg30d": 22.33
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.69,
          "priceAvg30d": 22.42
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.56,
          "priceAvg30d": 22.54
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.62,
          "priceAvg30d": 22.94
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.34,
          "priceAvg30d": 23.48
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.43,
          "priceAvg30d": 24.76
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 20.65,
          "priceAvg30d": 27.7
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 22.5,
          "priceAvg30d": 27.71
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.64,
          "priceAvg30d": 27.03
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.16,
          "priceAvg30d": 26.08
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.37,
          "priceAvg30d": 25.86
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.99,
          "priceAvg30d": 24.22
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.02,
          "priceAvg30d": 22.03
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.73,
          "priceAvg30d": 19.73
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 14.0,
          "priceAvg30d": 18.37
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 13.4,
          "priceAvg30d": 17.4
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.15,
          "priceAvg30d": 17.42
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 13.36,
          "priceAvg30d": 16.6
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.36,
          "priceAvg30d": 15.8
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.0,
          "priceAvg30d": 18.04
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 19.11,
          "priceAvg30d": 20.76
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.99,
          "priceAvg30d": 22.52
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.87,
          "priceAvg30d": 25.13
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.37,
          "priceAvg30d": 28.04
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.04,
          "priceAvg30d": 30.07
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.28,
          "priceAvg30d": 30.71
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.44,
          "priceAvg30d": 31.96
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 29.92,
          "priceAvg30d": 31.35
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.44,
          "priceAvg30d": 30.99
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.44,
          "priceAvg30d": 30.97
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.44,
          "priceAvg30d": 30.51
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.64,
          "priceAvg30d": 29.94
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.71,
          "priceAvg30d": 30.03
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.62,
          "priceAvg30d": 29.78
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.98,
          "priceAvg30d": 28.8
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.33,
          "priceAvg30d": 27.34
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.3,
          "priceAvg30d": 28.36
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.44,
          "priceAvg30d": 26.7
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.58,
          "priceAvg30d": 24.03
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.64,
          "priceAvg30d": 23.42
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.08,
          "priceAvg30d": 22.12
        }
      ],
      "avg": 21.45,
      "max": 29.92,
      "maxBlock": 35,
      "min": 13.15,
      "minBlock": 24,
      "spread3h": 10.37,
      "spreadLowAvg": 14.97,
      "spreadHighAvg": 25.35,
      "avg30d": 24.5,
      "spread30dAvg": 14.62,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.66,
          "priceAvg30d": 24.66
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.09,
          "priceAvg30d": 23.69
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.09,
          "priceAvg30d": 23.45
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.68,
          "priceAvg30d": 23.25
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.62,
          "priceAvg30d": 23.2
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.0,
          "priceAvg30d": 23.33
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.15,
          "priceAvg30d": 23.38
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.81,
          "priceAvg30d": 23.31
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.69,
          "priceAvg30d": 23.41
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.56,
          "priceAvg30d": 23.49
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.62,
          "priceAvg30d": 23.78
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.34,
          "priceAvg30d": 24.24
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.43,
          "priceAvg30d": 25.53
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 20.65,
          "priceAvg30d": 28.49
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 22.5,
          "priceAvg30d": 29.92
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.64,
          "priceAvg30d": 30.21
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.16,
          "priceAvg30d": 29.97
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.37,
          "priceAvg30d": 29.85
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.99,
          "priceAvg30d": 29.02
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.02,
          "priceAvg30d": 27.49
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.73,
          "priceAvg30d": 26.74
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 18.09,
          "priceAvg30d": 25.45
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.55,
          "priceAvg30d": 24.63
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 18.74,
          "priceAvg30d": 24.31
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 19.02,
          "priceAvg30d": 24.06
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 18.8,
          "priceAvg30d": 23.75
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.9,
          "priceAvg30d": 25.54
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 19.11,
          "priceAvg30d": 26.8
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.99,
          "priceAvg30d": 26.65
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.87,
          "priceAvg30d": 27.96
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.37,
          "priceAvg30d": 29.48
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.04,
          "priceAvg30d": 30.89
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.28,
          "priceAvg30d": 32.07
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.44,
          "priceAvg30d": 33.35
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 29.92,
          "priceAvg30d": 32.65
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.44,
          "priceAvg30d": 32.32
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.44,
          "priceAvg30d": 31.87
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.44,
          "priceAvg30d": 31.61
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.64,
          "priceAvg30d": 31.2
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.71,
          "priceAvg30d": 31.09
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.62,
          "priceAvg30d": 30.86
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.98,
          "priceAvg30d": 29.82
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.33,
          "priceAvg30d": 28.04
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.3,
          "priceAvg30d": 29.87
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.44,
          "priceAvg30d": 29.46
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.58,
          "priceAvg30d": 25.95
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.64,
          "priceAvg30d": 24.91
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.08,
          "priceAvg30d": 23.88
        }
      ],
      "avg": 22.03,
      "max": 29.92,
      "maxBlock": 35,
      "min": 18.09,
      "minBlock": 22,
      "spread3h": 6.17,
      "spreadLowAvg": 19.18,
      "spreadHighAvg": 25.35,
      "avg30d": 27.27,
      "spread30dAvg": 10.94,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.22,
          "priceAvg30d": 22.68
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.09,
          "priceAvg30d": 22.98
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.09,
          "priceAvg30d": 23.01
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.68,
          "priceAvg30d": 22.93
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.62,
          "priceAvg30d": 23.13
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.0,
          "priceAvg30d": 23.38
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.15,
          "priceAvg30d": 23.57
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.81,
          "priceAvg30d": 23.59
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.69,
          "priceAvg30d": 23.6
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.56,
          "priceAvg30d": 23.72
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.62,
          "priceAvg30d": 23.95
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.34,
          "priceAvg30d": 24.11
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.43,
          "priceAvg30d": 24.74
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 20.65,
          "priceAvg30d": 25.92
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 22.5,
          "priceAvg30d": 26.95
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.64,
          "priceAvg30d": 27.49
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.16,
          "priceAvg30d": 27.39
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.37,
          "priceAvg30d": 26.94
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.99,
          "priceAvg30d": 26.14
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.15,
          "priceAvg30d": 24.5
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.73,
          "priceAvg30d": 23.48
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 18.09,
          "priceAvg30d": 22.38
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.55,
          "priceAvg30d": 21.77
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 18.74,
          "priceAvg30d": 20.87
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 19.02,
          "priceAvg30d": 19.88
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 19.07,
          "priceAvg30d": 20.26
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.12,
          "priceAvg30d": 22.32
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.9,
          "priceAvg30d": 23.55
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.07,
          "priceAvg30d": 23.77
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.99,
          "priceAvg30d": 24.94
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.92,
          "priceAvg30d": 26.59
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.04,
          "priceAvg30d": 28.1
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.28,
          "priceAvg30d": 29.84
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.01,
          "priceAvg30d": 29.67
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.03,
          "priceAvg30d": 29.41
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.1,
          "priceAvg30d": 29.48
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.01,
          "priceAvg30d": 28.82
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.04,
          "priceAvg30d": 28.65
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.64,
          "priceAvg30d": 28.2
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.71,
          "priceAvg30d": 27.67
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.62,
          "priceAvg30d": 27.68
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.98,
          "priceAvg30d": 27.53
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.33,
          "priceAvg30d": 27.03
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.3,
          "priceAvg30d": 26.89
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.3,
          "priceAvg30d": 26.46
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.58,
          "priceAvg30d": 24.99
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.11,
          "priceAvg30d": 24.6
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.08,
          "priceAvg30d": 23.47
        }
      ],
      "avg": 21.98,
      "max": 25.1,
      "maxBlock": 36,
      "min": 18.09,
      "minBlock": 22,
      "spread3h": 5.64,
      "spreadLowAvg": 19.2,
      "spreadHighAvg": 24.83,
      "avg30d": 25.19,
      "spread30dAvg": 8.9,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 18.55,
          "priceAvg30d": 16.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.09,
          "priceAvg30d": 16.43
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.09,
          "priceAvg30d": 14.75
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.68,
          "priceAvg30d": 14.86
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.62,
          "priceAvg30d": 16.03
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.0,
          "priceAvg30d": 16.33
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.15,
          "priceAvg30d": 16.84
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.81,
          "priceAvg30d": 18.18
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.69,
          "priceAvg30d": 18.41
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.56,
          "priceAvg30d": 18.25
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.62,
          "priceAvg30d": 18.19
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.34,
          "priceAvg30d": 17.46
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.43,
          "priceAvg30d": 18.47
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 20.65,
          "priceAvg30d": 20.13
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 22.5,
          "priceAvg30d": 21.7
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.64,
          "priceAvg30d": 20.81
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.16,
          "priceAvg30d": 21.18
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.37,
          "priceAvg30d": 22.48
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.99,
          "priceAvg30d": 21.53
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.15,
          "priceAvg30d": 18.95
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.73,
          "priceAvg30d": 18.71
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 18.09,
          "priceAvg30d": 17.1
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.55,
          "priceAvg30d": 17.55
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 18.74,
          "priceAvg30d": 17.64
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 19.02,
          "priceAvg30d": 15.06
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 19.07,
          "priceAvg30d": 14.73
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.12,
          "priceAvg30d": 18.52
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.9,
          "priceAvg30d": 19.74
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.07,
          "priceAvg30d": 19.62
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.99,
          "priceAvg30d": 20.57
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.92,
          "priceAvg30d": 20.01
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.04,
          "priceAvg30d": 22.3
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 21.95,
          "priceAvg30d": 22.14
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 22.34,
          "priceAvg30d": 23.55
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.54,
          "priceAvg30d": 22.91
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.1,
          "priceAvg30d": 22.92
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.01,
          "priceAvg30d": 23.33
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.31,
          "priceAvg30d": 22.9
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.04,
          "priceAvg30d": 23.13
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.54,
          "priceAvg30d": 22.24
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.54,
          "priceAvg30d": 23.26
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.21,
          "priceAvg30d": 22.07
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 22.0,
          "priceAvg30d": 23.38
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 20.3,
          "priceAvg30d": 21.94
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.21,
          "priceAvg30d": 21.5
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 18.55,
          "priceAvg30d": 18.07
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.11,
          "priceAvg30d": 17.73
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 12.24
        }
      ],
      "avg": 21.28,
      "max": 25.1,
      "maxBlock": 36,
      "min": 11.29,
      "minBlock": 48,
      "spread3h": 6.83,
      "spreadLowAvg": 16.7,
      "spreadHighAvg": 23.53,
      "avg30d": 19.43,
      "spread30dAvg": 9.78,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 18.55,
          "priceAvg30d": 16.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.09,
          "priceAvg30d": 16.43
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.09,
          "priceAvg30d": 14.75
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.68,
          "priceAvg30d": 14.84
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.62,
          "priceAvg30d": 15.96
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.0,
          "priceAvg30d": 16.31
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.15,
          "priceAvg30d": 16.82
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.81,
          "priceAvg30d": 18.16
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.69,
          "priceAvg30d": 18.4
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.56,
          "priceAvg30d": 18.24
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.62,
          "priceAvg30d": 17.81
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.34,
          "priceAvg30d": 17.38
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.43,
          "priceAvg30d": 18.33
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 20.65,
          "priceAvg30d": 20.13
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 22.5,
          "priceAvg30d": 21.7
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.64,
          "priceAvg30d": 20.81
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.16,
          "priceAvg30d": 21.16
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.37,
          "priceAvg30d": 22.18
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.99,
          "priceAvg30d": 21.43
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.15,
          "priceAvg30d": 18.95
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.73,
          "priceAvg30d": 18.71
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 18.09,
          "priceAvg30d": 17.1
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.55,
          "priceAvg30d": 17.55
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 18.74,
          "priceAvg30d": 17.64
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 19.02,
          "priceAvg30d": 15.06
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 19.07,
          "priceAvg30d": 14.73
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.12,
          "priceAvg30d": 18.52
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.9,
          "priceAvg30d": 19.74
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.07,
          "priceAvg30d": 19.62
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.99,
          "priceAvg30d": 20.57
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.92,
          "priceAvg30d": 20.01
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.04,
          "priceAvg30d": 22.3
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 21.95,
          "priceAvg30d": 22.12
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 22.34,
          "priceAvg30d": 23.22
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.54,
          "priceAvg30d": 22.62
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.1,
          "priceAvg30d": 22.61
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.01,
          "priceAvg30d": 23.01
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.31,
          "priceAvg30d": 22.75
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.04,
          "priceAvg30d": 22.98
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.54,
          "priceAvg30d": 22.09
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.54,
          "priceAvg30d": 23.26
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.21,
          "priceAvg30d": 22.06
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 22.0,
          "priceAvg30d": 23.38
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 20.3,
          "priceAvg30d": 21.9
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.21,
          "priceAvg30d": 21.5
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 18.55,
          "priceAvg30d": 18.07
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.11,
          "priceAvg30d": 17.73
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 11.77
        }
      ],
      "avg": 21.28,
      "max": 25.1,
      "maxBlock": 36,
      "min": 11.29,
      "minBlock": 48,
      "spread3h": 6.83,
      "spreadLowAvg": 16.7,
      "spreadHighAvg": 23.53,
      "avg30d": 19.36,
      "spread30dAvg": 9.3,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 18.55,
          "priceAvg30d": 15.57
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.09,
          "priceAvg30d": 14.41
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.09,
          "priceAvg30d": 13.61
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.68,
          "priceAvg30d": 13.79
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.62,
          "priceAvg30d": 14.76
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.0,
          "priceAvg30d": 15.1
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.15,
          "priceAvg30d": 15.63
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.81,
          "priceAvg30d": 16.5
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.69,
          "priceAvg30d": 16.61
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.56,
          "priceAvg30d": 16.83
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.62,
          "priceAvg30d": 16.39
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.34,
          "priceAvg30d": 16.43
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.43,
          "priceAvg30d": 17.34
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 20.65,
          "priceAvg30d": 18.98
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 22.5,
          "priceAvg30d": 20.57
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.64,
          "priceAvg30d": 20.15
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.16,
          "priceAvg30d": 20.28
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.37,
          "priceAvg30d": 18.98
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.99,
          "priceAvg30d": 16.15
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.15,
          "priceAvg30d": 13.65
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.73,
          "priceAvg30d": 13.15
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 18.09,
          "priceAvg30d": 11.98
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.55,
          "priceAvg30d": 11.36
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 18.74,
          "priceAvg30d": 11.27
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 19.02,
          "priceAvg30d": 10.48
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 19.07,
          "priceAvg30d": 10.06
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.12,
          "priceAvg30d": 11.68
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.9,
          "priceAvg30d": 12.94
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.07,
          "priceAvg30d": 12.69
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.99,
          "priceAvg30d": 13.99
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.92,
          "priceAvg30d": 14.81
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.04,
          "priceAvg30d": 17.11
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 21.95,
          "priceAvg30d": 19.19
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 22.34,
          "priceAvg30d": 21.31
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.54,
          "priceAvg30d": 21.18
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.1,
          "priceAvg30d": 21.23
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.01,
          "priceAvg30d": 21.0
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.31,
          "priceAvg30d": 20.7
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.04,
          "priceAvg30d": 20.61
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.54,
          "priceAvg30d": 20.05
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.54,
          "priceAvg30d": 20.94
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.21,
          "priceAvg30d": 20.07
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 22.0,
          "priceAvg30d": 20.71
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 20.3,
          "priceAvg30d": 19.24
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.21,
          "priceAvg30d": 19.05
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 18.55,
          "priceAvg30d": 16.41
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.11,
          "priceAvg30d": 16.22
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 11.41
        }
      ],
      "avg": 21.28,
      "max": 25.1,
      "maxBlock": 36,
      "min": 11.29,
      "minBlock": 48,
      "spread3h": 6.83,
      "spreadLowAvg": 16.7,
      "spreadHighAvg": 23.53,
      "avg30d": 16.51,
      "spread30dAvg": 9.91,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 8.42,
          "priceAvg30d": 12.12
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 8.46,
          "priceAvg30d": 11.18
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 8.46,
          "priceAvg30d": 10.75
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.17,
          "priceAvg30d": 10.9
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 12.6,
          "priceAvg30d": 11.21
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 8.29,
          "priceAvg30d": 12.91
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 8.17,
          "priceAvg30d": 13.53
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 8.22,
          "priceAvg30d": 14.62
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 8.22,
          "priceAvg30d": 14.96
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 8.22,
          "priceAvg30d": 15.14
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 8.17,
          "priceAvg30d": 14.86
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 8.13,
          "priceAvg30d": 14.71
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 5.0,
          "priceAvg30d": 13.89
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 3.01,
          "priceAvg30d": 15.08
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 3.01,
          "priceAvg30d": 16.2
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 8.1,
          "priceAvg30d": 16.23
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 8.13,
          "priceAvg30d": 17.62
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 8.18,
          "priceAvg30d": 16.08
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 8.17,
          "priceAvg30d": 12.81
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 8.12,
          "priceAvg30d": 10.27
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.73,
          "priceAvg30d": 10.57
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 18.09,
          "priceAvg30d": 8.59
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.55,
          "priceAvg30d": 7.95
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 18.74,
          "priceAvg30d": 7.09
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 19.02,
          "priceAvg30d": 6.35
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 19.07,
          "priceAvg30d": 6.28
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.12,
          "priceAvg30d": 8.42
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.9,
          "priceAvg30d": 9.74
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.07,
          "priceAvg30d": 9.98
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.99,
          "priceAvg30d": 10.9
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.92,
          "priceAvg30d": 10.57
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 8.36,
          "priceAvg30d": 13.74
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 20.01,
          "priceAvg30d": 15.92
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 8.33,
          "priceAvg30d": 18.62
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 8.4,
          "priceAvg30d": 18.97
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 8.39,
          "priceAvg30d": 19.87
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 8.42,
          "priceAvg30d": 19.37
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 8.37,
          "priceAvg30d": 18.61
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 8.38,
          "priceAvg30d": 18.06
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 8.37,
          "priceAvg30d": 17.09
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 8.35,
          "priceAvg30d": 17.66
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 8.34,
          "priceAvg30d": 16.84
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 8.16,
          "priceAvg30d": 17.65
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 8.11,
          "priceAvg30d": 15.91
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 5.0,
          "priceAvg30d": 15.07
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 4.0,
          "priceAvg30d": 12.41
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 4.0,
          "priceAvg30d": 12.43
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 3.0,
          "priceAvg30d": 10.29
        }
      ],
      "avg": 10.8,
      "max": 23.99,
      "maxBlock": 30,
      "min": 3.0,
      "minBlock": 48,
      "spread3h": 11.77,
      "spreadLowAvg": 7.46,
      "spreadHighAvg": 19.23,
      "avg30d": 13.54,
      "spread30dAvg": 9.78,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 18.55,
          "priceAvg30d": 14.76
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 18.55,
          "priceAvg30d": 14.09
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 13.01,
          "priceAvg30d": 13.24
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 13.3
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 13.9
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 18.55,
          "priceAvg30d": 14.86
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.15,
          "priceAvg30d": 15.51
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.81,
          "priceAvg30d": 16.41
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.69,
          "priceAvg30d": 16.61
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.56,
          "priceAvg30d": 16.83
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.62,
          "priceAvg30d": 16.39
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 18.55,
          "priceAvg30d": 16.43
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.29,
          "priceAvg30d": 17.34
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 11.29,
          "priceAvg30d": 18.98
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 18.55,
          "priceAvg30d": 20.57
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 20.3,
          "priceAvg30d": 20.15
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.43,
          "priceAvg30d": 20.28
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.39,
          "priceAvg30d": 18.94
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.56,
          "priceAvg30d": 15.55
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.55,
          "priceAvg30d": 13.25
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.73,
          "priceAvg30d": 12.14
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 18.09,
          "priceAvg30d": 11.46
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.55,
          "priceAvg30d": 11.05
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 18.55,
          "priceAvg30d": 11.02
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 18.55,
          "priceAvg30d": 9.9
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 18.55,
          "priceAvg30d": 9.32
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.2,
          "priceAvg30d": 11.07
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.55,
          "priceAvg30d": 11.91
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 17.03,
          "priceAvg30d": 11.5
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 15.5,
          "priceAvg30d": 12.8
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.35,
          "priceAvg30d": 13.52
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 18.55,
          "priceAvg30d": 16.18
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.55,
          "priceAvg30d": 18.78
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 22.34,
          "priceAvg30d": 21.06
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.54,
          "priceAvg30d": 21.18
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.1,
          "priceAvg30d": 21.23
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.01,
          "priceAvg30d": 21.0
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.31,
          "priceAvg30d": 20.7
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.49,
          "priceAvg30d": 20.61
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.0,
          "priceAvg30d": 20.05
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.48,
          "priceAvg30d": 20.94
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.43,
          "priceAvg30d": 20.07
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 22.0,
          "priceAvg30d": 20.56
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 20.3,
          "priceAvg30d": 18.99
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 21.39,
          "priceAvg30d": 18.74
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 18.55,
          "priceAvg30d": 16.23
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 20.3,
          "priceAvg30d": 15.92
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 11.26
        }
      ],
      "avg": 19.11,
      "max": 25.1,
      "maxBlock": 36,
      "min": 11.29,
      "minBlock": 4,
      "spread3h": 6.02,
      "spreadLowAvg": 16.85,
      "spreadHighAvg": 22.87,
      "avg30d": 16.18,
      "spread30dAvg": 10.41,
      "historyDays": 30
    }
  }
};
