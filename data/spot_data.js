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
  "targetDate": "2026-12-30",
  "fetchedAt": "2026-12-30T13:10:06+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 19.14,
        "priceAvg30d": 21.96
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 19.02,
        "priceAvg30d": 21.16
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 19.29,
        "priceAvg30d": 20.79
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 19.15,
        "priceAvg30d": 20.89
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 19.29,
        "priceAvg30d": 21.04
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 20.0,
        "priceAvg30d": 21.8
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 20.33,
        "priceAvg30d": 21.95
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 20.3,
        "priceAvg30d": 22.13
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 20.33,
        "priceAvg30d": 22.38
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 20.33,
        "priceAvg30d": 22.41
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 20.76,
        "priceAvg30d": 22.73
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 20.98,
        "priceAvg30d": 23.19
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 21.56,
        "priceAvg30d": 24.22
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 21.97,
        "priceAvg30d": 25.74
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 23.18,
        "priceAvg30d": 26.74
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 21.58,
        "priceAvg30d": 26.7
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 21.66,
        "priceAvg30d": 26.82
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 19.15,
        "priceAvg30d": 26.9
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 15.59,
        "priceAvg30d": 25.07
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 10.05,
        "priceAvg30d": 22.61
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 10.29,
        "priceAvg30d": 21.18
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 8.98,
        "priceAvg30d": 19.53
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 6.97,
        "priceAvg30d": 18.72
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 10.05,
        "priceAvg30d": 18.26
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 10.31,
        "priceAvg30d": 17.17
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 10.31,
        "priceAvg30d": 17.03
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 10.61,
        "priceAvg30d": 19.35
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 10.67,
        "priceAvg30d": 21.24
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 9.96,
        "priceAvg30d": 21.92
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 10.05,
        "priceAvg30d": 23.23
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 11.39,
        "priceAvg30d": 25.21
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 17.38,
        "priceAvg30d": 27.42
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 19.02,
        "priceAvg30d": 29.1
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 23.54,
        "priceAvg30d": 29.7
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 24.29,
        "priceAvg30d": 29.07
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 25.08,
        "priceAvg30d": 28.98
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 25.1,
        "priceAvg30d": 28.53
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 25.3,
        "priceAvg30d": 28.19
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 25.39,
        "priceAvg30d": 27.81
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 26.07,
        "priceAvg30d": 27.5
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 25.9,
        "priceAvg30d": 27.54
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 25.39,
        "priceAvg30d": 27.06
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 25.09,
        "priceAvg30d": 26.58
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 25.0,
        "priceAvg30d": 25.94
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 24.04,
        "priceAvg30d": 25.59
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 23.48,
        "priceAvg30d": 24.06
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 23.54,
        "priceAvg30d": 23.86
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 20.67,
        "priceAvg30d": 21.62
      }
    ],
    "avg": 18.91,
    "max": 26.07,
    "maxBlock": 40,
    "min": 6.97,
    "minBlock": 23,
    "spread3h": 15.36,
    "spreadLowAvg": 10.0,
    "spreadHighAvg": 25.36,
    "avg30d": 23.93,
    "spread30dAvg": 11.77,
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
          "priceAvg30d": 27.88
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.75,
          "priceAvg30d": 23.96
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.75,
          "priceAvg30d": 23.38
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.75,
          "priceAvg30d": 24.51
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.19,
          "priceAvg30d": 24.45
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.19,
          "priceAvg30d": 24.28
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.97,
          "priceAvg30d": 25.09
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.97,
          "priceAvg30d": 24.96
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.19,
          "priceAvg30d": 25.08
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.98,
          "priceAvg30d": 25.32
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.19,
          "priceAvg30d": 25.87
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.19,
          "priceAvg30d": 26.48
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.33,
          "priceAvg30d": 28.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.58,
          "priceAvg30d": 32.19
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.78,
          "priceAvg30d": 29.88
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.19,
          "priceAvg30d": 30.72
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 21.0,
          "priceAvg30d": 28.77
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.52,
          "priceAvg30d": 29.06
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.97,
          "priceAvg30d": 27.05
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 14.37,
          "priceAvg30d": 24.7
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 21.0,
          "priceAvg30d": 23.67
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.58,
          "priceAvg30d": 22.68
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.88,
          "priceAvg30d": 23.74
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.88,
          "priceAvg30d": 23.03
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.58,
          "priceAvg30d": 21.89
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.58,
          "priceAvg30d": 20.62
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.58,
          "priceAvg30d": 24.74
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.14,
          "priceAvg30d": 27.8
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.88,
          "priceAvg30d": 28.16
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 21.0,
          "priceAvg30d": 32.13
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.19,
          "priceAvg30d": 32.7
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 28.17,
          "priceAvg30d": 35.94
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.91,
          "priceAvg30d": 36.34
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.38,
          "priceAvg30d": 36.39
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.44,
          "priceAvg30d": 35.11
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.44,
          "priceAvg30d": 35.02
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.87,
          "priceAvg30d": 34.88
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.0,
          "priceAvg30d": 33.46
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.5,
          "priceAvg30d": 31.44
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 39.5,
          "priceAvg30d": 30.89
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.77,
          "priceAvg30d": 30.91
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 36.77,
          "priceAvg30d": 29.81
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 39.01,
          "priceAvg30d": 28.59
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 31.0,
          "priceAvg30d": 29.1
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 36.77,
          "priceAvg30d": 28.08
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.74,
          "priceAvg30d": 26.12
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 36.77,
          "priceAvg30d": 27.6
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 36.77,
          "priceAvg30d": 25.48
        }
      ],
      "avg": 23.7,
      "max": 39.5,
      "maxBlock": 40,
      "min": 11.58,
      "minBlock": 22,
      "spread3h": 18.54,
      "spreadLowAvg": 15.28,
      "spreadHighAvg": 33.82,
      "avg30d": 28.09,
      "spread30dAvg": 12.1,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.24,
          "priceAvg30d": 22.51
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 20.32
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.0,
          "priceAvg30d": 20.52
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.57,
          "priceAvg30d": 21.06
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.0,
          "priceAvg30d": 21.58
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.54,
          "priceAvg30d": 22.22
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.81,
          "priceAvg30d": 22.46
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.65,
          "priceAvg30d": 22.5
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.83,
          "priceAvg30d": 22.59
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.83,
          "priceAvg30d": 22.73
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 21.22,
          "priceAvg30d": 23.17
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 21.39,
          "priceAvg30d": 23.76
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.33,
          "priceAvg30d": 25.17
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.58,
          "priceAvg30d": 28.24
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.78,
          "priceAvg30d": 28.24
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 21.43,
          "priceAvg30d": 27.62
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 21.0,
          "priceAvg30d": 26.55
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.52,
          "priceAvg30d": 26.21
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.52,
          "priceAvg30d": 24.35
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 14.37,
          "priceAvg30d": 22.09
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.5,
          "priceAvg30d": 19.71
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.3,
          "priceAvg30d": 18.3
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 6.97,
          "priceAvg30d": 17.48
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.1,
          "priceAvg30d": 17.39
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 7.3,
          "priceAvg30d": 16.64
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.09,
          "priceAvg30d": 15.78
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.47,
          "priceAvg30d": 17.98
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.14,
          "priceAvg30d": 20.78
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.46,
          "priceAvg30d": 22.56
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 11.53,
          "priceAvg30d": 25.59
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 18.11,
          "priceAvg30d": 28.33
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.02,
          "priceAvg30d": 30.49
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 20.58,
          "priceAvg30d": 31.22
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.07,
          "priceAvg30d": 32.3
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.44,
          "priceAvg30d": 31.54
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.44,
          "priceAvg30d": 31.28
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.87,
          "priceAvg30d": 31.17
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.0,
          "priceAvg30d": 30.56
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.5,
          "priceAvg30d": 29.96
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 39.5,
          "priceAvg30d": 29.76
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.77,
          "priceAvg30d": 29.6
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 36.77,
          "priceAvg30d": 28.51
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 39.01,
          "priceAvg30d": 26.91
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 31.0,
          "priceAvg30d": 28.19
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.43,
          "priceAvg30d": 26.55
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.07,
          "priceAvg30d": 24.0
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 26.07,
          "priceAvg30d": 23.46
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.7,
          "priceAvg30d": 22.22
        }
      ],
      "avg": 21.47,
      "max": 39.5,
      "maxBlock": 40,
      "min": 6.97,
      "minBlock": 23,
      "spread3h": 23.21,
      "spreadLowAvg": 10.61,
      "spreadHighAvg": 33.82,
      "avg30d": 24.63,
      "spread30dAvg": 14.64,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.24,
          "priceAvg30d": 24.87
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 23.88
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.0,
          "priceAvg30d": 23.63
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.57,
          "priceAvg30d": 23.44
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.0,
          "priceAvg30d": 23.36
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.54,
          "priceAvg30d": 23.47
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.81,
          "priceAvg30d": 23.52
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.65,
          "priceAvg30d": 23.48
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.83,
          "priceAvg30d": 23.58
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.83,
          "priceAvg30d": 23.69
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 21.22,
          "priceAvg30d": 24.0
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 21.39,
          "priceAvg30d": 24.52
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.33,
          "priceAvg30d": 25.94
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.58,
          "priceAvg30d": 29.03
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.25,
          "priceAvg30d": 30.44
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.38,
          "priceAvg30d": 30.78
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.32,
          "priceAvg30d": 30.46
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 19.93,
          "priceAvg30d": 30.16
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.74,
          "priceAvg30d": 29.33
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.3,
          "priceAvg30d": 27.85
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.66,
          "priceAvg30d": 27.1
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.3,
          "priceAvg30d": 25.82
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.37,
          "priceAvg30d": 25.02
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 12.65,
          "priceAvg30d": 24.58
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 15.07,
          "priceAvg30d": 24.22
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.5,
          "priceAvg30d": 23.67
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.46,
          "priceAvg30d": 25.69
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.14,
          "priceAvg30d": 27.18
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.46,
          "priceAvg30d": 27.09
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 11.53,
          "priceAvg30d": 28.47
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 18.11,
          "priceAvg30d": 29.84
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.02,
          "priceAvg30d": 31.5
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 20.58,
          "priceAvg30d": 32.71
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.07,
          "priceAvg30d": 33.8
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 29.72,
          "priceAvg30d": 32.98
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 29.72,
          "priceAvg30d": 32.65
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 32.29,
          "priceAvg30d": 32.05
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 32.29,
          "priceAvg30d": 31.77
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 32.3,
          "priceAvg30d": 31.39
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 43.85,
          "priceAvg30d": 30.84
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 39.01,
          "priceAvg30d": 30.78
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 36.77,
          "priceAvg30d": 29.59
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 39.01,
          "priceAvg30d": 27.75
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 31.0,
          "priceAvg30d": 29.84
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.43,
          "priceAvg30d": 29.73
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.07,
          "priceAvg30d": 26.16
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 26.07,
          "priceAvg30d": 25.05
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.7,
          "priceAvg30d": 24.02
        }
      ],
      "avg": 22.47,
      "max": 43.85,
      "maxBlock": 40,
      "min": 10.37,
      "minBlock": 23,
      "spread3h": 21.86,
      "spreadLowAvg": 13.41,
      "spreadHighAvg": 35.28,
      "avg30d": 27.51,
      "spread30dAvg": 10.63,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.33,
          "priceAvg30d": 22.92
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 23.17
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.0,
          "priceAvg30d": 23.2
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.57,
          "priceAvg30d": 23.12
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.0,
          "priceAvg30d": 23.32
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.54,
          "priceAvg30d": 23.58
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.81,
          "priceAvg30d": 23.79
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.65,
          "priceAvg30d": 23.83
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.83,
          "priceAvg30d": 23.82
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.83,
          "priceAvg30d": 23.96
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 21.22,
          "priceAvg30d": 24.18
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 21.39,
          "priceAvg30d": 24.39
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.33,
          "priceAvg30d": 25.15
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.33,
          "priceAvg30d": 26.5
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.06,
          "priceAvg30d": 27.68
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.0,
          "priceAvg30d": 28.1
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.32,
          "priceAvg30d": 28.02
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 19.93,
          "priceAvg30d": 27.36
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.74,
          "priceAvg30d": 26.51
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.3,
          "priceAvg30d": 24.95
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.66,
          "priceAvg30d": 23.92
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 6.0,
          "priceAvg30d": 23.01
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 22.42
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.34,
          "priceAvg30d": 21.34
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.59,
          "priceAvg30d": 20.29
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.7,
          "priceAvg30d": 20.66
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 12.12,
          "priceAvg30d": 22.76
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.14,
          "priceAvg30d": 24.03
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.46,
          "priceAvg30d": 24.26
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 11.53,
          "priceAvg30d": 25.48
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 15.18,
          "priceAvg30d": 27.09
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.02,
          "priceAvg30d": 28.83
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 20.0,
          "priceAvg30d": 30.64
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.29,
          "priceAvg30d": 30.37
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.03,
          "priceAvg30d": 30.09
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.98,
          "priceAvg30d": 30.15
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.04,
          "priceAvg30d": 29.27
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.03,
          "priceAvg30d": 29.05
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.0,
          "priceAvg30d": 28.64
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.6,
          "priceAvg30d": 28.07
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.31,
          "priceAvg30d": 28.09
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.29,
          "priceAvg30d": 27.73
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.04,
          "priceAvg30d": 27.23
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.21,
          "priceAvg30d": 27.12
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.59,
          "priceAvg30d": 26.99
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.43,
          "priceAvg30d": 25.32
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 24.85
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 20.0,
          "priceAvg30d": 23.73
        }
      ],
      "avg": 19.27,
      "max": 25.03,
      "maxBlock": 38,
      "min": 5.0,
      "minBlock": 23,
      "spread3h": 13.06,
      "spreadLowAvg": 11.27,
      "spreadHighAvg": 24.33,
      "avg30d": 25.6,
      "spread30dAvg": 8.85,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.33,
          "priceAvg30d": 16.97
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 16.63
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.0,
          "priceAvg30d": 14.94
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.57,
          "priceAvg30d": 15.05
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.0,
          "priceAvg30d": 16.21
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.54,
          "priceAvg30d": 16.52
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.81,
          "priceAvg30d": 17.05
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.65,
          "priceAvg30d": 18.42
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.83,
          "priceAvg30d": 18.63
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.83,
          "priceAvg30d": 18.48
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 21.22,
          "priceAvg30d": 18.42
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 21.39,
          "priceAvg30d": 17.73
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.33,
          "priceAvg30d": 18.88
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.33,
          "priceAvg30d": 20.71
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.06,
          "priceAvg30d": 22.42
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.0,
          "priceAvg30d": 21.42
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.32,
          "priceAvg30d": 21.81
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 19.93,
          "priceAvg30d": 22.9
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.74,
          "priceAvg30d": 21.91
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.3,
          "priceAvg30d": 19.4
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.66,
          "priceAvg30d": 19.15
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 6.0,
          "priceAvg30d": 17.72
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 18.2
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.34,
          "priceAvg30d": 18.11
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.59,
          "priceAvg30d": 15.46
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.7,
          "priceAvg30d": 15.13
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 12.12,
          "priceAvg30d": 18.95
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.14,
          "priceAvg30d": 20.23
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.46,
          "priceAvg30d": 20.1
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 11.53,
          "priceAvg30d": 21.1
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 15.18,
          "priceAvg30d": 20.5
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.02,
          "priceAvg30d": 23.03
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.7,
          "priceAvg30d": 23.25
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.29,
          "priceAvg30d": 24.25
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.03,
          "priceAvg30d": 23.59
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.98,
          "priceAvg30d": 23.59
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.04,
          "priceAvg30d": 23.79
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.03,
          "priceAvg30d": 23.3
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.0,
          "priceAvg30d": 23.58
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.6,
          "priceAvg30d": 22.64
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.31,
          "priceAvg30d": 23.67
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.29,
          "priceAvg30d": 22.26
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.04,
          "priceAvg30d": 23.58
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.21,
          "priceAvg30d": 22.17
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.59,
          "priceAvg30d": 22.02
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.43,
          "priceAvg30d": 18.4
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 17.98
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 12.78
        }
      ],
      "avg": 18.89,
      "max": 25.03,
      "maxBlock": 38,
      "min": 5.0,
      "minBlock": 23,
      "spread3h": 13.06,
      "spreadLowAvg": 11.27,
      "spreadHighAvg": 24.33,
      "avg30d": 19.86,
      "spread30dAvg": 9.72,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.33,
          "priceAvg30d": 16.97
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 16.63
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.0,
          "priceAvg30d": 14.94
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.57,
          "priceAvg30d": 15.04
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.0,
          "priceAvg30d": 16.15
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.54,
          "priceAvg30d": 16.51
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.81,
          "priceAvg30d": 17.04
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.65,
          "priceAvg30d": 18.4
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.83,
          "priceAvg30d": 18.62
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.83,
          "priceAvg30d": 18.47
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 21.22,
          "priceAvg30d": 18.04
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 21.39,
          "priceAvg30d": 17.66
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.33,
          "priceAvg30d": 18.74
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.33,
          "priceAvg30d": 20.71
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.06,
          "priceAvg30d": 22.42
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.0,
          "priceAvg30d": 21.42
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.32,
          "priceAvg30d": 21.78
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 19.93,
          "priceAvg30d": 22.6
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.74,
          "priceAvg30d": 21.81
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.3,
          "priceAvg30d": 19.4
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.66,
          "priceAvg30d": 19.15
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 6.0,
          "priceAvg30d": 17.72
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 18.2
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.34,
          "priceAvg30d": 18.11
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.59,
          "priceAvg30d": 15.46
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.7,
          "priceAvg30d": 15.13
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 12.12,
          "priceAvg30d": 18.95
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.14,
          "priceAvg30d": 20.23
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.46,
          "priceAvg30d": 20.1
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 11.53,
          "priceAvg30d": 21.1
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 15.18,
          "priceAvg30d": 20.5
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.02,
          "priceAvg30d": 23.03
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.31,
          "priceAvg30d": 23.25
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 19.13,
          "priceAvg30d": 24.09
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 22.32,
          "priceAvg30d": 23.35
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.98,
          "priceAvg30d": 23.27
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.04,
          "priceAvg30d": 23.47
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.03,
          "priceAvg30d": 23.15
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.0,
          "priceAvg30d": 23.42
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.31,
          "priceAvg30d": 22.5
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.31,
          "priceAvg30d": 23.67
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.06,
          "priceAvg30d": 22.26
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.04,
          "priceAvg30d": 23.58
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.21,
          "priceAvg30d": 22.13
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.59,
          "priceAvg30d": 22.02
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.43,
          "priceAvg30d": 18.4
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 17.98
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 12.31
        }
      ],
      "avg": 18.73,
      "max": 25.03,
      "maxBlock": 38,
      "min": 5.0,
      "minBlock": 23,
      "spread3h": 12.73,
      "spreadLowAvg": 11.27,
      "spreadHighAvg": 23.99,
      "avg30d": 19.79,
      "spread30dAvg": 9.26,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.33,
          "priceAvg30d": 15.81
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 14.6
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.0,
          "priceAvg30d": 13.8
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.57,
          "priceAvg30d": 13.99
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.0,
          "priceAvg30d": 14.94
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.54,
          "priceAvg30d": 15.3
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.81,
          "priceAvg30d": 15.85
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.65,
          "priceAvg30d": 16.74
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.83,
          "priceAvg30d": 16.83
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.83,
          "priceAvg30d": 17.07
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 21.22,
          "priceAvg30d": 16.62
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 21.39,
          "priceAvg30d": 16.71
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.33,
          "priceAvg30d": 17.75
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.33,
          "priceAvg30d": 19.56
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.06,
          "priceAvg30d": 21.3
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.0,
          "priceAvg30d": 20.75
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.32,
          "priceAvg30d": 20.9
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 19.93,
          "priceAvg30d": 19.41
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.74,
          "priceAvg30d": 16.42
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.93,
          "priceAvg30d": 13.69
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.93,
          "priceAvg30d": 13.18
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 5.0,
          "priceAvg30d": 12.15
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 11.51
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 5.0,
          "priceAvg30d": 11.41
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.29,
          "priceAvg30d": 10.41
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 6.0,
          "priceAvg30d": 10.03
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 5.11,
          "priceAvg30d": 11.83
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.03,
          "priceAvg30d": 13.0
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.03,
          "priceAvg30d": 12.7
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.93,
          "priceAvg30d": 14.02
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 15.18,
          "priceAvg30d": 15.08
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.02,
          "priceAvg30d": 17.84
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.31,
          "priceAvg30d": 20.31
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 19.13,
          "priceAvg30d": 22.18
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 22.32,
          "priceAvg30d": 21.91
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.98,
          "priceAvg30d": 21.9
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.04,
          "priceAvg30d": 21.46
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.03,
          "priceAvg30d": 21.1
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.0,
          "priceAvg30d": 21.06
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.31,
          "priceAvg30d": 20.47
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.31,
          "priceAvg30d": 21.35
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.06,
          "priceAvg30d": 20.27
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.04,
          "priceAvg30d": 20.91
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.21,
          "priceAvg30d": 19.47
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.59,
          "priceAvg30d": 19.58
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.43,
          "priceAvg30d": 16.74
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 16.48
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 11.95
        }
      ],
      "avg": 17.97,
      "max": 25.03,
      "maxBlock": 38,
      "min": 5.0,
      "minBlock": 22,
      "spread3h": 14.35,
      "spreadLowAvg": 9.65,
      "spreadHighAvg": 23.99,
      "avg30d": 16.84,
      "spread30dAvg": 10.33,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 8.3,
          "priceAvg30d": 12.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 12.17,
          "priceAvg30d": 11.62
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 8.33,
          "priceAvg30d": 11.32
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 8.33,
          "priceAvg30d": 11.46
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 5.0,
          "priceAvg30d": 11.89
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 8.31,
          "priceAvg30d": 13.52
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 12.17,
          "priceAvg30d": 14.03
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.17,
          "priceAvg30d": 15.15
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.17,
          "priceAvg30d": 15.48
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 12.17,
          "priceAvg30d": 15.67
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 8.31,
          "priceAvg30d": 15.52
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 12.91,
          "priceAvg30d": 15.27
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 5.0,
          "priceAvg30d": 14.87
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 6.5,
          "priceAvg30d": 16.19
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 8.33,
          "priceAvg30d": 17.44
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 8.33,
          "priceAvg30d": 17.29
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 21.28,
          "priceAvg30d": 18.28
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 19.93,
          "priceAvg30d": 16.5
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.74,
          "priceAvg30d": 13.09
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.93,
          "priceAvg30d": 10.31
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.93,
          "priceAvg30d": 10.6
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 5.0,
          "priceAvg30d": 8.76
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 2.5,
          "priceAvg30d": 8.17
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.02,
          "priceAvg30d": 7.39
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 6.59
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.01,
          "priceAvg30d": 6.45
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 0.01,
          "priceAvg30d": 8.74
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 2.5,
          "priceAvg30d": 10.01
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 8.32,
          "priceAvg30d": 10.01
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.93,
          "priceAvg30d": 10.92
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 15.18,
          "priceAvg30d": 10.84
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.02,
          "priceAvg30d": 14.47
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.31,
          "priceAvg30d": 17.04
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.12,
          "priceAvg30d": 19.63
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 12.91,
          "priceAvg30d": 20.02
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.98,
          "priceAvg30d": 20.53
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 12.17,
          "priceAvg30d": 20.22
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 12.17,
          "priceAvg30d": 19.44
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 12.17,
          "priceAvg30d": 18.93
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 8.46,
          "priceAvg30d": 18.03
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.17,
          "priceAvg30d": 18.47
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 8.45,
          "priceAvg30d": 17.56
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 8.44,
          "priceAvg30d": 18.38
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 13.86,
          "priceAvg30d": 16.46
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.59,
          "priceAvg30d": 15.6
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 8.46,
          "priceAvg30d": 13.2
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 8.46,
          "priceAvg30d": 13.15
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 8.26,
          "priceAvg30d": 10.93
        }
      ],
      "avg": 10.18,
      "max": 23.98,
      "maxBlock": 36,
      "min": 0.01,
      "minBlock": 25,
      "spread3h": 10.8,
      "spreadLowAvg": 1.67,
      "spreadHighAvg": 12.47,
      "avg30d": 14.13,
      "spread30dAvg": 10.32,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.33,
          "priceAvg30d": 15.0
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 14.28
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.0,
          "priceAvg30d": 13.43
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.57,
          "priceAvg30d": 13.49
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.0,
          "priceAvg30d": 14.09
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.54,
          "priceAvg30d": 15.05
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.81,
          "priceAvg30d": 15.73
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.65,
          "priceAvg30d": 16.65
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.83,
          "priceAvg30d": 16.83
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.83,
          "priceAvg30d": 17.07
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 21.22,
          "priceAvg30d": 16.62
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 21.39,
          "priceAvg30d": 16.71
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.33,
          "priceAvg30d": 17.75
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.33,
          "priceAvg30d": 19.56
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.06,
          "priceAvg30d": 21.3
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.0,
          "priceAvg30d": 20.75
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 22.32,
          "priceAvg30d": 20.9
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.55,
          "priceAvg30d": 19.41
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.05,
          "priceAvg30d": 16.11
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.93,
          "priceAvg30d": 13.29
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.93,
          "priceAvg30d": 12.16
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 5.0,
          "priceAvg30d": 11.62
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 11.2
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 5.0,
          "priceAvg30d": 11.16
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 4.37,
          "priceAvg30d": 10.0
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 4.37,
          "priceAvg30d": 9.35
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 5.11,
          "priceAvg30d": 11.22
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.03,
          "priceAvg30d": 11.96
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.03,
          "priceAvg30d": 11.51
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.93,
          "priceAvg30d": 12.83
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.05,
          "priceAvg30d": 13.97
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.21,
          "priceAvg30d": 17.21
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.31,
          "priceAvg30d": 19.9
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 17.23,
          "priceAvg30d": 22.0
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 22.32,
          "priceAvg30d": 21.91
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.98,
          "priceAvg30d": 21.9
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.04,
          "priceAvg30d": 21.46
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.03,
          "priceAvg30d": 21.1
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.0,
          "priceAvg30d": 21.06
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.31,
          "priceAvg30d": 20.47
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.31,
          "priceAvg30d": 21.35
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.06,
          "priceAvg30d": 20.27
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.04,
          "priceAvg30d": 20.76
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.21,
          "priceAvg30d": 19.23
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.59,
          "priceAvg30d": 19.27
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.43,
          "priceAvg30d": 16.56
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 16.17
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 11.8
        }
      ],
      "avg": 17.29,
      "max": 25.03,
      "maxBlock": 38,
      "min": 4.37,
      "minBlock": 25,
      "spread3h": 18.41,
      "spreadLowAvg": 5.58,
      "spreadHighAvg": 23.99,
      "avg30d": 16.53,
      "spread30dAvg": 10.7,
      "historyDays": 30
    }
  }
};
