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
  "targetDate": "2026-11-29",
  "fetchedAt": "2026-11-29T13:37:55+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 24.67,
        "priceAvg30d": 27.37
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 24.49,
        "priceAvg30d": 26.56
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 24.14,
        "priceAvg30d": 25.93
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 24.66,
        "priceAvg30d": 25.87
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 24.59,
        "priceAvg30d": 26.07
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 25.28,
        "priceAvg30d": 27.09
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 25.31,
        "priceAvg30d": 28.13
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 25.04,
        "priceAvg30d": 28.93
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 24.93,
        "priceAvg30d": 29.32
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 25.04,
        "priceAvg30d": 29.69
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 25.42,
        "priceAvg30d": 30.2
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 25.36,
        "priceAvg30d": 30.53
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 25.81,
        "priceAvg30d": 31.97
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 25.94,
        "priceAvg30d": 32.68
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 25.94,
        "priceAvg30d": 31.55
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 24.8,
        "priceAvg30d": 29.36
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 23.06,
        "priceAvg30d": 28.42
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 21.5,
        "priceAvg30d": 26.8
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 11.9,
        "priceAvg30d": 24.63
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 10.82,
        "priceAvg30d": 21.22
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 10.92,
        "priceAvg30d": 19.83
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 10.0,
        "priceAvg30d": 18.57
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 10.0,
        "priceAvg30d": 18.0
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 8.39,
        "priceAvg30d": 17.12
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 8.77,
        "priceAvg30d": 15.02
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 8.0,
        "priceAvg30d": 15.49
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 8.0,
        "priceAvg30d": 20.29
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 8.43,
        "priceAvg30d": 22.31
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 8.43,
        "priceAvg30d": 24.46
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 17.17,
        "priceAvg30d": 27.57
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 23.47,
        "priceAvg30d": 30.7
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 24.8,
        "priceAvg30d": 33.82
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 25.49,
        "priceAvg30d": 37.1
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 31.35,
        "priceAvg30d": 38.19
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 36.31,
        "priceAvg30d": 38.17
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 36.0,
        "priceAvg30d": 37.71
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 36.29,
        "priceAvg30d": 37.2
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 36.29,
        "priceAvg30d": 37.04
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 33.0,
        "priceAvg30d": 36.47
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 31.35,
        "priceAvg30d": 35.6
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 30.54,
        "priceAvg30d": 35.23
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 32.32,
        "priceAvg30d": 34.79
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 33.08,
        "priceAvg30d": 34.31
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 36.3,
        "priceAvg30d": 32.76
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 29.99,
        "priceAvg30d": 32.93
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 28.36,
        "priceAvg30d": 31.12
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 28.15,
        "priceAvg30d": 30.58
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 26.77,
        "priceAvg30d": 27.65
      }
    ],
    "avg": 23.47,
    "max": 36.31,
    "maxBlock": 35,
    "min": 8.0,
    "minBlock": 26,
    "spread3h": 23.03,
    "spreadLowAvg": 8.67,
    "spreadHighAvg": 31.7,
    "avg30d": 28.8,
    "spread30dAvg": 20.44,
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
          "price": 25.41,
          "priceAvg30d": 27.08
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.06,
          "priceAvg30d": 25.22
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 15.49,
          "priceAvg30d": 24.88
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.33,
          "priceAvg30d": 24.9
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.47,
          "priceAvg30d": 25.51
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.47,
          "priceAvg30d": 25.92
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.66,
          "priceAvg30d": 26.62
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.62,
          "priceAvg30d": 26.99
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.47,
          "priceAvg30d": 27.08
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.62,
          "priceAvg30d": 27.5
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.8,
          "priceAvg30d": 27.93
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.94,
          "priceAvg30d": 28.69
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.23,
          "priceAvg30d": 29.4
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.03,
          "priceAvg30d": 30.47
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 11.9,
          "priceAvg30d": 27.69
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.9,
          "priceAvg30d": 25.63
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.87,
          "priceAvg30d": 24.5
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.87,
          "priceAvg30d": 21.68
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.88,
          "priceAvg30d": 20.05
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.88,
          "priceAvg30d": 17.37
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.88,
          "priceAvg30d": 16.53
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 9.88,
          "priceAvg30d": 14.92
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.88,
          "priceAvg30d": 15.37
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.87,
          "priceAvg30d": 14.59
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.88,
          "priceAvg30d": 13.38
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.88,
          "priceAvg30d": 13.66
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.87,
          "priceAvg30d": 17.65
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.88,
          "priceAvg30d": 21.94
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.87,
          "priceAvg30d": 23.98
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.87,
          "priceAvg30d": 27.14
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.12,
          "priceAvg30d": 29.23
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.25,
          "priceAvg30d": 32.53
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 22.79,
          "priceAvg30d": 36.17
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.0,
          "priceAvg30d": 37.01
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.01,
          "priceAvg30d": 36.68
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.18,
          "priceAvg30d": 35.47
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.19,
          "priceAvg30d": 35.48
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.17,
          "priceAvg30d": 34.75
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.04,
          "priceAvg30d": 33.92
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.99,
          "priceAvg30d": 32.5
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.06,
          "priceAvg30d": 32.48
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.83,
          "priceAvg30d": 31.81
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.77,
          "priceAvg30d": 31.45
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.72,
          "priceAvg30d": 29.76
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.58,
          "priceAvg30d": 29.13
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.9,
          "priceAvg30d": 27.63
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 21.5,
          "priceAvg30d": 27.42
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 19.08,
          "priceAvg30d": 23.8
        }
      ],
      "avg": 18.5,
      "max": 25.77,
      "maxBlock": 43,
      "min": 9.88,
      "minBlock": 19,
      "spread3h": 11.63,
      "spreadLowAvg": 10.55,
      "spreadHighAvg": 22.18,
      "avg30d": 26.49,
      "spread30dAvg": 18.61,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.43,
          "priceAvg30d": 26.77
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.05,
          "priceAvg30d": 24.77
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.72,
          "priceAvg30d": 24.06
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.33,
          "priceAvg30d": 23.82
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.47,
          "priceAvg30d": 24.99
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.47,
          "priceAvg30d": 25.84
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.66,
          "priceAvg30d": 26.76
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.62,
          "priceAvg30d": 27.45
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.47,
          "priceAvg30d": 27.57
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.62,
          "priceAvg30d": 27.89
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.8,
          "priceAvg30d": 28.54
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.94,
          "priceAvg30d": 28.98
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.23,
          "priceAvg30d": 29.85
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.03,
          "priceAvg30d": 30.48
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 11.38,
          "priceAvg30d": 27.48
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 9.18,
          "priceAvg30d": 24.43
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 9.18,
          "priceAvg30d": 24.56
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 8.5,
          "priceAvg30d": 22.26
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 8.43,
          "priceAvg30d": 19.94
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 8.43,
          "priceAvg30d": 17.95
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 8.23,
          "priceAvg30d": 16.41
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 8.0,
          "priceAvg30d": 15.12
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 4.0,
          "priceAvg30d": 14.29
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.0,
          "priceAvg30d": 14.18
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.23,
          "priceAvg30d": 13.64
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.0,
          "priceAvg30d": 13.97
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 3.85,
          "priceAvg30d": 17.55
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 8.43,
          "priceAvg30d": 20.16
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 8.43,
          "priceAvg30d": 22.61
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.18,
          "priceAvg30d": 26.59
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.12,
          "priceAvg30d": 29.32
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.25,
          "priceAvg30d": 32.86
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 22.79,
          "priceAvg30d": 36.27
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.0,
          "priceAvg30d": 37.56
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.01,
          "priceAvg30d": 37.63
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.18,
          "priceAvg30d": 36.9
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.19,
          "priceAvg30d": 36.33
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.17,
          "priceAvg30d": 35.89
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.04,
          "priceAvg30d": 35.58
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.99,
          "priceAvg30d": 34.06
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.06,
          "priceAvg30d": 34.01
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.83,
          "priceAvg30d": 33.12
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.77,
          "priceAvg30d": 32.76
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.72,
          "priceAvg30d": 31.61
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 11.66,
          "priceAvg30d": 29.98
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.66,
          "priceAvg30d": 28.14
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.66,
          "priceAvg30d": 27.34
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.36,
          "priceAvg30d": 24.51
        }
      ],
      "avg": 16.37,
      "max": 25.77,
      "maxBlock": 43,
      "min": 3.85,
      "minBlock": 27,
      "spread3h": 11.78,
      "spreadLowAvg": 8.38,
      "spreadHighAvg": 20.15,
      "avg30d": 26.73,
      "spread30dAvg": 21.52,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.8,
          "priceAvg30d": 30.22
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.8,
          "priceAvg30d": 29.94
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.34,
          "priceAvg30d": 29.57
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.8,
          "priceAvg30d": 29.33
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.47,
          "priceAvg30d": 29.41
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.47,
          "priceAvg30d": 29.57
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.66,
          "priceAvg30d": 29.66
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.62,
          "priceAvg30d": 29.82
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.47,
          "priceAvg30d": 30.0
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.62,
          "priceAvg30d": 30.31
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.8,
          "priceAvg30d": 30.61
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.94,
          "priceAvg30d": 31.52
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.91,
          "priceAvg30d": 33.34
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.04,
          "priceAvg30d": 34.24
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.48,
          "priceAvg30d": 33.91
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.31,
          "priceAvg30d": 32.97
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.9,
          "priceAvg30d": 30.52
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.47,
          "priceAvg30d": 29.95
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 22.86,
          "priceAvg30d": 29.31
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.74,
          "priceAvg30d": 26.91
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.97,
          "priceAvg30d": 26.35
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.9,
          "priceAvg30d": 25.58
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 12.07,
          "priceAvg30d": 24.91
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.9,
          "priceAvg30d": 24.68
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.9,
          "priceAvg30d": 23.58
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.9,
          "priceAvg30d": 24.82
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.84,
          "priceAvg30d": 27.57
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.9,
          "priceAvg30d": 29.09
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.9,
          "priceAvg30d": 30.87
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.21,
          "priceAvg30d": 32.48
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.44,
          "priceAvg30d": 34.37
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.25,
          "priceAvg30d": 37.67
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.53,
          "priceAvg30d": 39.24
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 36.62,
          "priceAvg30d": 39.99
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.94,
          "priceAvg30d": 40.05
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.5,
          "priceAvg30d": 39.17
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.5,
          "priceAvg30d": 38.06
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.3,
          "priceAvg30d": 38.38
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 33.05,
          "priceAvg30d": 38.07
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 32.71,
          "priceAvg30d": 37.73
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.55,
          "priceAvg30d": 37.26
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.08,
          "priceAvg30d": 36.57
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 35.96,
          "priceAvg30d": 35.87
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 36.94,
          "priceAvg30d": 35.0
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 36.29,
          "priceAvg30d": 36.28
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 30.18,
          "priceAvg30d": 34.2
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 29.72,
          "priceAvg30d": 32.8
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.5,
          "priceAvg30d": 30.85
        }
      ],
      "avg": 25.02,
      "max": 36.94,
      "maxBlock": 35,
      "min": 10.9,
      "minBlock": 22,
      "spread3h": 17.04,
      "spreadLowAvg": 15.91,
      "spreadHighAvg": 32.95,
      "avg30d": 32.14,
      "spread30dAvg": 14.67,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.11,
          "priceAvg30d": 30.39
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.81,
          "priceAvg30d": 30.5
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.61,
          "priceAvg30d": 30.25
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.04,
          "priceAvg30d": 30.17
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.06,
          "priceAvg30d": 30.59
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.32,
          "priceAvg30d": 30.88
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.22,
          "priceAvg30d": 31.32
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.0,
          "priceAvg30d": 31.74
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.82,
          "priceAvg30d": 31.97
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.92,
          "priceAvg30d": 32.04
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.82,
          "priceAvg30d": 32.22
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 26.82,
          "priceAvg30d": 32.55
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 27.0,
          "priceAvg30d": 33.6
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.04,
          "priceAvg30d": 34.58
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 33.94
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.31,
          "priceAvg30d": 32.46
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.9,
          "priceAvg30d": 31.34
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.47,
          "priceAvg30d": 30.31
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 22.86,
          "priceAvg30d": 28.7
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.74,
          "priceAvg30d": 25.91
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.97,
          "priceAvg30d": 25.16
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 14.36,
          "priceAvg30d": 24.5
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 15.82,
          "priceAvg30d": 24.14
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.84,
          "priceAvg30d": 23.93
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.58,
          "priceAvg30d": 21.68
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.9,
          "priceAvg30d": 22.53
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.84,
          "priceAvg30d": 25.31
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.9,
          "priceAvg30d": 27.4
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.9,
          "priceAvg30d": 29.45
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.21,
          "priceAvg30d": 31.49
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.44,
          "priceAvg30d": 33.94
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.25,
          "priceAvg30d": 36.95
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.53,
          "priceAvg30d": 38.34
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 36.62,
          "priceAvg30d": 38.62
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.94,
          "priceAvg30d": 39.36
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.6,
          "priceAvg30d": 39.19
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.68,
          "priceAvg30d": 38.66
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.68,
          "priceAvg30d": 38.61
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 33.05,
          "priceAvg30d": 38.39
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 32.71,
          "priceAvg30d": 38.12
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.55,
          "priceAvg30d": 37.26
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.08,
          "priceAvg30d": 37.13
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 35.96,
          "priceAvg30d": 36.63
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 36.94,
          "priceAvg30d": 35.83
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 36.29,
          "priceAvg30d": 35.75
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 30.18,
          "priceAvg30d": 34.08
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 29.72,
          "priceAvg30d": 33.58
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.5,
          "priceAvg30d": 31.9
        }
      ],
      "avg": 25.76,
      "max": 36.94,
      "maxBlock": 35,
      "min": 10.9,
      "minBlock": 26,
      "spread3h": 21.08,
      "spreadLowAvg": 12.15,
      "spreadHighAvg": 33.23,
      "avg30d": 32.15,
      "spread30dAvg": 16.12,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.11,
          "priceAvg30d": 20.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.81,
          "priceAvg30d": 20.31
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.61,
          "priceAvg30d": 19.96
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.04,
          "priceAvg30d": 19.96
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.06,
          "priceAvg30d": 21.42
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.32,
          "priceAvg30d": 23.88
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.22,
          "priceAvg30d": 25.94
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.0,
          "priceAvg30d": 26.75
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.82,
          "priceAvg30d": 27.1
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.92,
          "priceAvg30d": 28.03
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.8,
          "priceAvg30d": 28.72
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.81,
          "priceAvg30d": 28.3
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.33,
          "priceAvg30d": 28.21
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.5,
          "priceAvg30d": 29.41
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 29.77
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.31,
          "priceAvg30d": 28.09
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 19.08,
          "priceAvg30d": 27.46
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 13.22,
          "priceAvg30d": 26.56
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.74,
          "priceAvg30d": 25.41
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.74,
          "priceAvg30d": 23.76
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.97,
          "priceAvg30d": 22.62
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 14.36,
          "priceAvg30d": 21.61
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 15.82,
          "priceAvg30d": 21.77
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.84,
          "priceAvg30d": 20.97
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.58,
          "priceAvg30d": 16.41
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.9,
          "priceAvg30d": 17.2
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.84,
          "priceAvg30d": 22.99
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.9,
          "priceAvg30d": 25.14
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.9,
          "priceAvg30d": 26.54
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.21,
          "priceAvg30d": 28.87
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.44,
          "priceAvg30d": 30.32
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.04,
          "priceAvg30d": 33.05
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.74,
          "priceAvg30d": 34.12
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.84,
          "priceAvg30d": 35.84
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.68,
          "priceAvg30d": 35.65
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.6,
          "priceAvg30d": 36.2
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.68,
          "priceAvg30d": 34.55
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.68,
          "priceAvg30d": 34.26
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 33.05,
          "priceAvg30d": 33.91
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 32.71,
          "priceAvg30d": 32.67
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.55,
          "priceAvg30d": 33.02
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.08,
          "priceAvg30d": 31.83
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 35.96,
          "priceAvg30d": 31.34
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 36.68,
          "priceAvg30d": 29.57
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 35.16,
          "priceAvg30d": 30.85
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.82,
          "priceAvg30d": 27.77
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 29.72,
          "priceAvg30d": 26.75
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.5,
          "priceAvg30d": 21.03
        }
      ],
      "avg": 24.86,
      "max": 36.68,
      "maxBlock": 35,
      "min": 10.9,
      "minBlock": 26,
      "spread3h": 18.12,
      "spreadLowAvg": 12.15,
      "spreadHighAvg": 30.26,
      "avg30d": 27.22,
      "spread30dAvg": 16.75,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.11,
          "priceAvg30d": 20.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.81,
          "priceAvg30d": 20.31
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.61,
          "priceAvg30d": 19.96
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.04,
          "priceAvg30d": 19.96
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.06,
          "priceAvg30d": 20.75
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.32,
          "priceAvg30d": 23.32
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.22,
          "priceAvg30d": 24.84
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.0,
          "priceAvg30d": 25.97
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.82,
          "priceAvg30d": 26.1
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.92,
          "priceAvg30d": 26.58
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.8,
          "priceAvg30d": 26.4
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.81,
          "priceAvg30d": 25.86
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.33,
          "priceAvg30d": 26.8
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.5,
          "priceAvg30d": 28.59
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 29.2
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.31,
          "priceAvg30d": 27.6
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 19.08,
          "priceAvg30d": 27.26
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 13.22,
          "priceAvg30d": 26.56
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.74,
          "priceAvg30d": 25.41
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.74,
          "priceAvg30d": 23.76
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 19.97,
          "priceAvg30d": 22.54
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 14.36,
          "priceAvg30d": 21.5
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 15.82,
          "priceAvg30d": 21.77
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.84,
          "priceAvg30d": 21.02
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.58,
          "priceAvg30d": 16.33
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.9,
          "priceAvg30d": 17.12
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.84,
          "priceAvg30d": 22.99
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.9,
          "priceAvg30d": 25.04
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.9,
          "priceAvg30d": 26.21
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.21,
          "priceAvg30d": 28.1
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.44,
          "priceAvg30d": 30.26
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.04,
          "priceAvg30d": 33.05
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.74,
          "priceAvg30d": 34.12
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.84,
          "priceAvg30d": 35.84
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.68,
          "priceAvg30d": 35.15
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.6,
          "priceAvg30d": 35.64
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.68,
          "priceAvg30d": 34.54
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.68,
          "priceAvg30d": 34.24
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 33.05,
          "priceAvg30d": 33.89
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 32.71,
          "priceAvg30d": 32.67
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.55,
          "priceAvg30d": 32.94
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.08,
          "priceAvg30d": 31.49
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 35.96,
          "priceAvg30d": 31.07
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 36.68,
          "priceAvg30d": 29.57
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 35.16,
          "priceAvg30d": 29.86
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.82,
          "priceAvg30d": 27.15
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 29.72,
          "priceAvg30d": 26.42
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.5,
          "priceAvg30d": 21.03
        }
      ],
      "avg": 24.86,
      "max": 36.68,
      "maxBlock": 35,
      "min": 10.9,
      "minBlock": 26,
      "spread3h": 18.12,
      "spreadLowAvg": 12.15,
      "spreadHighAvg": 30.26,
      "avg30d": 26.82,
      "spread30dAvg": 16.34,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.11,
          "priceAvg30d": 20.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.81,
          "priceAvg30d": 20.23
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.61,
          "priceAvg30d": 19.64
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.04,
          "priceAvg30d": 19.65
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.06,
          "priceAvg30d": 20.75
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.32,
          "priceAvg30d": 22.84
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.22,
          "priceAvg30d": 24.36
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.0,
          "priceAvg30d": 25.5
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.82,
          "priceAvg30d": 26.02
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.92,
          "priceAvg30d": 26.54
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.8,
          "priceAvg30d": 26.32
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.81,
          "priceAvg30d": 25.85
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.33,
          "priceAvg30d": 26.69
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.5,
          "priceAvg30d": 28.5
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 27.66
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.31,
          "priceAvg30d": 25.88
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 19.08,
          "priceAvg30d": 24.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 13.22,
          "priceAvg30d": 20.92
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.16,
          "priceAvg30d": 17.67
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.0,
          "priceAvg30d": 14.56
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.46,
          "priceAvg30d": 12.85
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 6.0,
          "priceAvg30d": 12.06
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 8.81,
          "priceAvg30d": 11.79
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.82,
          "priceAvg30d": 11.77
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.82,
          "priceAvg30d": 9.98
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.07,
          "priceAvg30d": 10.63
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 6.0,
          "priceAvg30d": 12.83
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 8.81,
          "priceAvg30d": 14.15
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 8.81,
          "priceAvg30d": 15.77
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.01,
          "priceAvg30d": 17.31
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.44,
          "priceAvg30d": 21.71
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 20.92,
          "priceAvg30d": 25.66
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.74,
          "priceAvg30d": 28.95
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.84,
          "priceAvg30d": 32.89
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.68,
          "priceAvg30d": 33.33
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.6,
          "priceAvg30d": 33.61
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.68,
          "priceAvg30d": 32.95
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.68,
          "priceAvg30d": 32.67
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 33.05,
          "priceAvg30d": 31.77
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 32.71,
          "priceAvg30d": 31.18
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.55,
          "priceAvg30d": 31.48
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.08,
          "priceAvg30d": 30.68
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 35.96,
          "priceAvg30d": 30.47
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 36.68,
          "priceAvg30d": 29.05
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 35.16,
          "priceAvg30d": 28.23
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.82,
          "priceAvg30d": 25.63
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 29.72,
          "priceAvg30d": 25.21
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.5,
          "priceAvg30d": 20.95
        }
      ],
      "avg": 23.44,
      "max": 36.68,
      "maxBlock": 35,
      "min": 6.0,
      "minBlock": 22,
      "spread3h": 20.07,
      "spreadLowAvg": 9.51,
      "spreadHighAvg": 29.58,
      "avg30d": 23.34,
      "spread30dAvg": 19.15,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.11,
          "priceAvg30d": 20.14
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.81,
          "priceAvg30d": 19.27
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.61,
          "priceAvg30d": 18.93
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.04,
          "priceAvg30d": 19.09
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.06,
          "priceAvg30d": 19.87
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.32,
          "priceAvg30d": 21.83
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.22,
          "priceAvg30d": 23.56
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.0,
          "priceAvg30d": 25.37
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.82,
          "priceAvg30d": 26.02
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.92,
          "priceAvg30d": 26.54
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.8,
          "priceAvg30d": 26.32
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.81,
          "priceAvg30d": 25.78
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.33,
          "priceAvg30d": 26.06
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.5,
          "priceAvg30d": 26.93
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 26.52
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.31,
          "priceAvg30d": 25.29
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 19.08,
          "priceAvg30d": 24.02
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 13.22,
          "priceAvg30d": 20.91
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 2.0,
          "priceAvg30d": 17.38
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 0.01,
          "priceAvg30d": 13.16
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 0.01,
          "priceAvg30d": 11.71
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
          "priceAvg30d": 10.82
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.01,
          "priceAvg30d": 10.36
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 8.26
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.01,
          "priceAvg30d": 8.79
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 0.01,
          "priceAvg30d": 11.4
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 0.01,
          "priceAvg30d": 12.32
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 0.01,
          "priceAvg30d": 13.9
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 0.01,
          "priceAvg30d": 16.25
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 5.5,
          "priceAvg30d": 19.74
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.0,
          "priceAvg30d": 24.73
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.74,
          "priceAvg30d": 28.41
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.84,
          "priceAvg30d": 32.5
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.68,
          "priceAvg30d": 32.95
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.6,
          "priceAvg30d": 33.49
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.68,
          "priceAvg30d": 32.51
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.68,
          "priceAvg30d": 32.37
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 33.05,
          "priceAvg30d": 31.2
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 32.71,
          "priceAvg30d": 30.39
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.55,
          "priceAvg30d": 30.66
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.08,
          "priceAvg30d": 28.52
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 35.96,
          "priceAvg30d": 29.7
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 36.68,
          "priceAvg30d": 27.91
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 35.16,
          "priceAvg30d": 26.98
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.82,
          "priceAvg30d": 24.35
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 29.72,
          "priceAvg30d": 24.34
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.5,
          "priceAvg30d": 20.49
        }
      ],
      "avg": 20.66,
      "max": 36.68,
      "maxBlock": 35,
      "min": 0.01,
      "minBlock": 20,
      "spread3h": 23.53,
      "spreadLowAvg": 5.72,
      "spreadHighAvg": 29.26,
      "avg30d": 22.46,
      "spread30dAvg": 20.99,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.11,
          "priceAvg30d": 19.94
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.81,
          "priceAvg30d": 19.19
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.61,
          "priceAvg30d": 18.62
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.04,
          "priceAvg30d": 18.6
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.06,
          "priceAvg30d": 19.69
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.32,
          "priceAvg30d": 21.76
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.22,
          "priceAvg30d": 23.42
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.0,
          "priceAvg30d": 24.85
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.82,
          "priceAvg30d": 25.58
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.92,
          "priceAvg30d": 26.02
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.8,
          "priceAvg30d": 25.93
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.81,
          "priceAvg30d": 25.51
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.33,
          "priceAvg30d": 26.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.5,
          "priceAvg30d": 27.93
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.78,
          "priceAvg30d": 27.02
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.31,
          "priceAvg30d": 25.52
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 19.08,
          "priceAvg30d": 23.65
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 13.22,
          "priceAvg30d": 19.97
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.16,
          "priceAvg30d": 16.05
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.0,
          "priceAvg30d": 12.94
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.46,
          "priceAvg30d": 11.7
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 2.5,
          "priceAvg30d": 10.5
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 0.01,
          "priceAvg30d": 10.15
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.01,
          "priceAvg30d": 10.34
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 8.45
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.01,
          "priceAvg30d": 8.81
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 0.01,
          "priceAvg30d": 11.46
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 0.01,
          "priceAvg30d": 12.95
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 3.01,
          "priceAvg30d": 14.53
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.34,
          "priceAvg30d": 16.84
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 12.62,
          "priceAvg30d": 21.47
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 20.92,
          "priceAvg30d": 25.1
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.74,
          "priceAvg30d": 28.95
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.84,
          "priceAvg30d": 32.89
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.68,
          "priceAvg30d": 33.17
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.6,
          "priceAvg30d": 33.61
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.68,
          "priceAvg30d": 32.95
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.68,
          "priceAvg30d": 32.67
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 33.05,
          "priceAvg30d": 31.77
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 32.71,
          "priceAvg30d": 31.18
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.55,
          "priceAvg30d": 31.48
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.08,
          "priceAvg30d": 30.68
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 35.96,
          "priceAvg30d": 30.37
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 36.68,
          "priceAvg30d": 28.72
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 35.16,
          "priceAvg30d": 27.92
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.82,
          "priceAvg30d": 25.26
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 29.72,
          "priceAvg30d": 24.18
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 27.5,
          "priceAvg30d": 20.29
        }
      ],
      "avg": 21.78,
      "max": 36.68,
      "maxBlock": 35,
      "min": 0.01,
      "minBlock": 23,
      "spread3h": 25.75,
      "spreadLowAvg": 3.83,
      "spreadHighAvg": 29.58,
      "avg30d": 22.65,
      "spread30dAvg": 20.13,
      "historyDays": 30
    }
  }
};
