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
  "targetDate": "2026-12-19",
  "fetchedAt": "2026-12-19T12:06:17+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 22.15,
        "priceAvg30d": 24.64
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 21.3,
        "priceAvg30d": 24.02
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 20.71,
        "priceAvg30d": 23.79
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 20.48,
        "priceAvg30d": 23.92
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 20.83,
        "priceAvg30d": 24.1
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 20.59,
        "priceAvg30d": 25.05
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 19.24,
        "priceAvg30d": 25.29
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 19.24,
        "priceAvg30d": 25.54
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 19.24,
        "priceAvg30d": 25.8
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 19.24,
        "priceAvg30d": 26.06
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 19.24,
        "priceAvg30d": 26.58
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 19.54,
        "priceAvg30d": 27.01
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 20.71,
        "priceAvg30d": 28.88
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 21.69,
        "priceAvg30d": 30.15
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 22.02,
        "priceAvg30d": 30.35
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 22.02,
        "priceAvg30d": 29.46
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 21.83,
        "priceAvg30d": 29.04
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 21.44,
        "priceAvg30d": 28.27
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 20.48,
        "priceAvg30d": 25.61
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 19.2,
        "priceAvg30d": 23.29
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 19.0,
        "priceAvg30d": 21.92
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 12.6,
        "priceAvg30d": 20.51
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 12.25,
        "priceAvg30d": 19.78
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 11.29,
        "priceAvg30d": 18.84
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 11.56,
        "priceAvg30d": 17.17
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 11.56,
        "priceAvg30d": 17.14
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 11.9,
        "priceAvg30d": 20.93
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 15.49,
        "priceAvg30d": 22.61
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 21.04,
        "priceAvg30d": 23.47
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 20.66,
        "priceAvg30d": 25.84
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 21.69,
        "priceAvg30d": 28.71
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 22.12,
        "priceAvg30d": 31.63
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 21.83,
        "priceAvg30d": 33.36
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 21.8,
        "priceAvg30d": 34.29
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 22.36,
        "priceAvg30d": 34.24
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 22.57,
        "priceAvg30d": 34.04
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 22.57,
        "priceAvg30d": 33.55
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 22.47,
        "priceAvg30d": 33.2
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 22.51,
        "priceAvg30d": 32.66
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 22.15,
        "priceAvg30d": 32.07
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 22.15,
        "priceAvg30d": 32.01
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 22.15,
        "priceAvg30d": 31.41
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 21.94,
        "priceAvg30d": 30.97
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 21.09,
        "priceAvg30d": 29.85
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 21.45,
        "priceAvg30d": 29.67
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 20.71,
        "priceAvg30d": 27.95
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 21.21,
        "priceAvg30d": 27.57
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 17.11,
        "priceAvg30d": 24.91
      }
    ],
    "avg": 19.76,
    "max": 22.57,
    "maxBlock": 36,
    "min": 11.29,
    "minBlock": 24,
    "spread3h": 9.11,
    "spreadLowAvg": 13.15,
    "spreadHighAvg": 22.26,
    "avg30d": 27.02,
    "spread30dAvg": 15.23,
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
          "price": 21.0,
          "priceAvg30d": 29.22
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 13.33,
          "priceAvg30d": 23.8
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 15.0,
          "priceAvg30d": 23.25
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.59,
          "priceAvg30d": 23.65
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.02,
          "priceAvg30d": 24.32
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 18.8,
          "priceAvg30d": 24.82
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.31,
          "priceAvg30d": 25.48
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.15,
          "priceAvg30d": 25.99
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.0,
          "priceAvg30d": 25.98
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.15,
          "priceAvg30d": 26.37
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.15,
          "priceAvg30d": 27.16
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.28,
          "priceAvg30d": 28.01
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.57,
          "priceAvg30d": 28.8
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.8,
          "priceAvg30d": 31.9
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 21.67,
          "priceAvg30d": 28.31
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 13.86,
          "priceAvg30d": 28.44
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 18.46,
          "priceAvg30d": 27.7
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 12.55,
          "priceAvg30d": 26.71
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.49,
          "priceAvg30d": 24.97
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.49,
          "priceAvg30d": 22.73
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.49,
          "priceAvg30d": 21.29
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.9,
          "priceAvg30d": 20.65
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.49,
          "priceAvg30d": 21.45
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.49,
          "priceAvg30d": 20.21
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.49,
          "priceAvg30d": 19.53
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.44,
          "priceAvg30d": 18.29
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.82,
          "priceAvg30d": 23.08
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.9,
          "priceAvg30d": 26.27
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 15.1,
          "priceAvg30d": 27.36
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.51,
          "priceAvg30d": 31.24
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.0,
          "priceAvg30d": 32.23
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.2,
          "priceAvg30d": 36.86
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.0,
          "priceAvg30d": 38.09
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.0,
          "priceAvg30d": 38.12
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.2,
          "priceAvg30d": 37.86
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.2,
          "priceAvg30d": 37.64
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.2,
          "priceAvg30d": 36.79
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.04,
          "priceAvg30d": 34.42
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.03,
          "priceAvg30d": 33.3
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.02,
          "priceAvg30d": 31.6
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.0,
          "priceAvg30d": 31.59
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.8,
          "priceAvg30d": 30.53
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 22.78,
          "priceAvg30d": 29.99
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.75,
          "priceAvg30d": 29.24
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.62,
          "priceAvg30d": 27.74
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.5,
          "priceAvg30d": 25.91
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.57,
          "priceAvg30d": 27.8
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 15.94,
          "priceAvg30d": 23.91
        }
      ],
      "avg": 18.61,
      "max": 23.2,
      "maxBlock": 32,
      "min": 10.44,
      "minBlock": 26,
      "spread3h": 9.25,
      "spreadLowAvg": 12.05,
      "spreadHighAvg": 21.3,
      "avg30d": 27.93,
      "spread30dAvg": 14.89,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.0,
          "priceAvg30d": 23.87
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 13.33,
          "priceAvg30d": 21.08
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 15.0,
          "priceAvg30d": 21.64
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.59,
          "priceAvg30d": 21.71
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.02,
          "priceAvg30d": 23.13
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 18.8,
          "priceAvg30d": 23.98
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.31,
          "priceAvg30d": 24.89
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.15,
          "priceAvg30d": 25.08
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.0,
          "priceAvg30d": 25.09
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.15,
          "priceAvg30d": 25.37
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.15,
          "priceAvg30d": 25.95
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.28,
          "priceAvg30d": 26.68
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.57,
          "priceAvg30d": 27.64
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.8,
          "priceAvg30d": 29.16
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 21.67,
          "priceAvg30d": 27.23
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 13.86,
          "priceAvg30d": 26.0
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 18.46,
          "priceAvg30d": 25.83
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 12.55,
          "priceAvg30d": 24.81
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.02,
          "priceAvg30d": 22.67
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.78,
          "priceAvg30d": 20.65
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.78,
          "priceAvg30d": 18.2
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 5.0,
          "priceAvg30d": 16.8
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.78,
          "priceAvg30d": 15.72
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.78,
          "priceAvg30d": 15.81
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.69,
          "priceAvg30d": 15.36
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.44,
          "priceAvg30d": 14.87
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.82,
          "priceAvg30d": 17.33
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.9,
          "priceAvg30d": 20.32
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 15.1,
          "priceAvg30d": 22.23
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.51,
          "priceAvg30d": 25.83
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.0,
          "priceAvg30d": 29.1
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.2,
          "priceAvg30d": 32.54
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.0,
          "priceAvg30d": 33.82
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.0,
          "priceAvg30d": 34.74
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.2,
          "priceAvg30d": 34.19
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.2,
          "priceAvg30d": 34.04
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.2,
          "priceAvg30d": 33.67
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.04,
          "priceAvg30d": 32.71
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.03,
          "priceAvg30d": 32.27
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.02,
          "priceAvg30d": 31.37
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.0,
          "priceAvg30d": 31.22
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.8,
          "priceAvg30d": 29.95
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 22.78,
          "priceAvg30d": 28.9
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.78,
          "priceAvg30d": 29.52
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.62,
          "priceAvg30d": 27.38
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.5,
          "priceAvg30d": 25.31
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.46,
          "priceAvg30d": 24.08
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 15.94,
          "priceAvg30d": 22.09
        }
      ],
      "avg": 18.25,
      "max": 23.2,
      "maxBlock": 32,
      "min": 5.0,
      "minBlock": 22,
      "spread3h": 11.5,
      "spreadLowAvg": 9.8,
      "spreadHighAvg": 21.3,
      "avg30d": 25.46,
      "spread30dAvg": 17.11,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.91,
          "priceAvg30d": 26.67
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.77,
          "priceAvg30d": 26.5
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.58,
          "priceAvg30d": 26.18
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.15,
          "priceAvg30d": 26.07
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.54,
          "priceAvg30d": 25.94
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.54,
          "priceAvg30d": 26.08
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.31,
          "priceAvg30d": 26.14
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.15,
          "priceAvg30d": 26.16
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.15,
          "priceAvg30d": 26.24
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.15,
          "priceAvg30d": 26.5
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.15,
          "priceAvg30d": 26.93
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.28,
          "priceAvg30d": 27.85
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.7,
          "priceAvg30d": 29.64
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.3,
          "priceAvg30d": 31.44
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.82,
          "priceAvg30d": 31.86
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.52,
          "priceAvg30d": 31.79
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.25,
          "priceAvg30d": 30.61
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.79,
          "priceAvg30d": 30.04
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.32,
          "priceAvg30d": 29.24
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 22.75,
          "priceAvg30d": 27.26
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.3,
          "priceAvg30d": 26.69
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 21.96,
          "priceAvg30d": 25.33
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.65,
          "priceAvg30d": 24.52
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 21.61,
          "priceAvg30d": 24.05
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 22.7,
          "priceAvg30d": 22.94
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 22.7,
          "priceAvg30d": 22.88
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.18,
          "priceAvg30d": 25.58
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.48,
          "priceAvg30d": 27.06
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.23,
          "priceAvg30d": 27.67
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.55,
          "priceAvg30d": 29.65
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.52,
          "priceAvg30d": 31.53
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.24,
          "priceAvg30d": 34.64
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.3,
          "priceAvg30d": 35.37
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.31,
          "priceAvg30d": 36.52
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.29,
          "priceAvg30d": 36.13
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.61,
          "priceAvg30d": 35.84
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.69,
          "priceAvg30d": 34.99
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.44,
          "priceAvg30d": 34.85
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.46,
          "priceAvg30d": 34.44
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.86,
          "priceAvg30d": 34.11
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.85,
          "priceAvg30d": 33.95
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.69,
          "priceAvg30d": 32.87
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.85,
          "priceAvg30d": 31.57
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.2,
          "priceAvg30d": 32.33
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.18,
          "priceAvg30d": 32.55
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.7,
          "priceAvg30d": 29.81
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.46,
          "priceAvg30d": 29.02
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.91,
          "priceAvg30d": 27.17
        }
      ],
      "avg": 23.42,
      "max": 27.61,
      "maxBlock": 36,
      "min": 21.61,
      "minBlock": 24,
      "spread3h": 3.67,
      "spreadLowAvg": 22.42,
      "spreadHighAvg": 26.08,
      "avg30d": 29.44,
      "spread30dAvg": 12.22,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.91,
          "priceAvg30d": 26.15
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.77,
          "priceAvg30d": 26.4
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.58,
          "priceAvg30d": 26.54
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.15,
          "priceAvg30d": 26.45
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.54,
          "priceAvg30d": 26.7
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.54,
          "priceAvg30d": 27.02
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.31,
          "priceAvg30d": 27.47
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.15,
          "priceAvg30d": 27.68
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.15,
          "priceAvg30d": 27.79
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.15,
          "priceAvg30d": 27.92
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.15,
          "priceAvg30d": 28.11
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.28,
          "priceAvg30d": 28.32
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.7,
          "priceAvg30d": 29.58
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.3,
          "priceAvg30d": 31.21
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.82,
          "priceAvg30d": 32.13
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.52,
          "priceAvg30d": 31.89
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.25,
          "priceAvg30d": 31.47
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.79,
          "priceAvg30d": 29.97
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.32,
          "priceAvg30d": 28.55
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 22.75,
          "priceAvg30d": 26.13
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.15,
          "priceAvg30d": 25.33
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 21.96,
          "priceAvg30d": 24.32
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 21.21,
          "priceAvg30d": 24.13
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 21.04,
          "priceAvg30d": 23.04
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 21.04,
          "priceAvg30d": 21.69
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.21,
          "priceAvg30d": 21.99
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.12,
          "priceAvg30d": 24.42
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.15,
          "priceAvg30d": 25.63
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.23,
          "priceAvg30d": 26.12
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.55,
          "priceAvg30d": 28.46
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.52,
          "priceAvg30d": 30.89
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.24,
          "priceAvg30d": 33.24
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.3,
          "priceAvg30d": 35.09
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.31,
          "priceAvg30d": 35.61
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.29,
          "priceAvg30d": 35.75
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.61,
          "priceAvg30d": 35.74
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.69,
          "priceAvg30d": 34.89
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.44,
          "priceAvg30d": 34.82
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.46,
          "priceAvg30d": 34.09
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.86,
          "priceAvg30d": 33.68
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.85,
          "priceAvg30d": 33.56
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.69,
          "priceAvg30d": 33.37
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.85,
          "priceAvg30d": 32.88
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.2,
          "priceAvg30d": 32.31
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.18,
          "priceAvg30d": 32.23
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.7,
          "priceAvg30d": 29.81
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.46,
          "priceAvg30d": 29.19
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.91,
          "priceAvg30d": 27.35
        }
      ],
      "avg": 23.3,
      "max": 27.61,
      "maxBlock": 36,
      "min": 21.04,
      "minBlock": 24,
      "spread3h": 4.47,
      "spreadLowAvg": 21.61,
      "spreadHighAvg": 26.08,
      "avg30d": 29.32,
      "spread30dAvg": 12.37,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.91,
          "priceAvg30d": 21.04
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.77,
          "priceAvg30d": 20.96
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 19.94
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 19.89
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 20.7
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.74,
          "priceAvg30d": 22.07
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.53,
          "priceAvg30d": 23.01
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.83,
          "priceAvg30d": 24.45
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.82,
          "priceAvg30d": 24.89
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.96,
          "priceAvg30d": 24.74
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.82,
          "priceAvg30d": 24.76
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.93,
          "priceAvg30d": 24.29
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.98,
          "priceAvg30d": 25.71
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.93,
          "priceAvg30d": 27.26
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 11.08,
          "priceAvg30d": 28.27
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.08,
          "priceAvg30d": 26.36
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.03,
          "priceAvg30d": 26.12
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.03,
          "priceAvg30d": 26.15
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.83,
          "priceAvg30d": 25.23
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.05,
          "priceAvg30d": 22.89
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 17.73,
          "priceAvg30d": 21.45
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.31,
          "priceAvg30d": 20.64
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 16.52,
          "priceAvg30d": 20.94
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.25,
          "priceAvg30d": 21.09
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.16,
          "priceAvg30d": 17.36
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 17.17
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.0,
          "priceAvg30d": 21.75
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.15,
          "priceAvg30d": 23.17
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.23,
          "priceAvg30d": 23.31
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 14.2,
          "priceAvg30d": 25.67
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.49,
          "priceAvg30d": 26.73
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.12,
          "priceAvg30d": 29.37
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.03,
          "priceAvg30d": 29.97
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.04,
          "priceAvg30d": 30.92
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.24,
          "priceAvg30d": 30.7
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 9.81,
          "priceAvg30d": 30.83
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 11.29,
          "priceAvg30d": 30.56
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 11.29,
          "priceAvg30d": 30.29
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 11.29,
          "priceAvg30d": 30.41
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 10.41,
          "priceAvg30d": 29.55
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 11.08,
          "priceAvg30d": 30.37
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.41,
          "priceAvg30d": 29.31
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 10.4,
          "priceAvg30d": 30.26
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.93,
          "priceAvg30d": 28.96
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.05,
          "priceAvg30d": 28.82
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.03,
          "priceAvg30d": 25.39
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 12.5,
          "priceAvg30d": 24.39
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.08,
          "priceAvg30d": 19.29
        }
      ],
      "avg": 12.05,
      "max": 23.23,
      "maxBlock": 29,
      "min": 9.03,
      "minBlock": 33,
      "spread3h": 4.05,
      "spreadLowAvg": 10.48,
      "spreadHighAvg": 14.53,
      "avg30d": 25.15,
      "spread30dAvg": 13.16,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.91,
          "priceAvg30d": 21.04
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.77,
          "priceAvg30d": 20.96
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 19.94
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 19.87
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 20.63
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.74,
          "priceAvg30d": 22.05
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.53,
          "priceAvg30d": 22.9
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.83,
          "priceAvg30d": 24.43
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.82,
          "priceAvg30d": 24.67
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.96,
          "priceAvg30d": 24.52
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.82,
          "priceAvg30d": 24.54
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.93,
          "priceAvg30d": 24.06
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.98,
          "priceAvg30d": 25.53
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.93,
          "priceAvg30d": 27.23
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 11.08,
          "priceAvg30d": 28.27
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.08,
          "priceAvg30d": 26.36
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.03,
          "priceAvg30d": 26.12
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.03,
          "priceAvg30d": 26.15
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.83,
          "priceAvg30d": 25.23
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.05,
          "priceAvg30d": 22.89
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 17.73,
          "priceAvg30d": 21.37
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 17.31,
          "priceAvg30d": 20.53
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 16.52,
          "priceAvg30d": 20.94
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.25,
          "priceAvg30d": 21.13
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.16,
          "priceAvg30d": 17.36
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 17.17
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.0,
          "priceAvg30d": 21.75
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.15,
          "priceAvg30d": 23.06
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.23,
          "priceAvg30d": 23.25
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 14.2,
          "priceAvg30d": 25.67
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.49,
          "priceAvg30d": 26.73
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.12,
          "priceAvg30d": 29.37
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.03,
          "priceAvg30d": 29.97
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.04,
          "priceAvg30d": 30.92
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.24,
          "priceAvg30d": 30.7
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 9.81,
          "priceAvg30d": 30.83
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 11.29,
          "priceAvg30d": 30.56
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 11.29,
          "priceAvg30d": 30.29
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 11.29,
          "priceAvg30d": 30.41
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 10.41,
          "priceAvg30d": 29.55
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 11.08,
          "priceAvg30d": 30.37
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.41,
          "priceAvg30d": 29.31
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 10.4,
          "priceAvg30d": 30.26
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.93,
          "priceAvg30d": 28.96
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.05,
          "priceAvg30d": 28.82
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.03,
          "priceAvg30d": 25.39
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 12.5,
          "priceAvg30d": 24.39
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.08,
          "priceAvg30d": 19.29
        }
      ],
      "avg": 12.05,
      "max": 23.23,
      "maxBlock": 29,
      "min": 9.03,
      "minBlock": 33,
      "spread3h": 4.05,
      "spreadLowAvg": 10.48,
      "spreadHighAvg": 14.53,
      "avg30d": 25.12,
      "spread30dAvg": 13.19,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.29,
          "priceAvg30d": 20.27
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.08,
          "priceAvg30d": 19.33
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 18.8
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 18.82
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 19.43
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.74,
          "priceAvg30d": 20.84
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.53,
          "priceAvg30d": 21.71
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.83,
          "priceAvg30d": 22.77
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.82,
          "priceAvg30d": 22.88
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.96,
          "priceAvg30d": 23.12
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.82,
          "priceAvg30d": 23.12
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.93,
          "priceAvg30d": 23.11
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.98,
          "priceAvg30d": 24.54
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.93,
          "priceAvg30d": 26.08
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 11.08,
          "priceAvg30d": 27.15
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.08,
          "priceAvg30d": 25.7
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.03,
          "priceAvg30d": 25.5
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.03,
          "priceAvg30d": 23.0
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.83,
          "priceAvg30d": 19.83
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.05,
          "priceAvg30d": 16.08
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.49,
          "priceAvg30d": 14.38
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 12.78
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.25,
          "priceAvg30d": 12.31
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.25,
          "priceAvg30d": 12.73
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.16,
          "priceAvg30d": 10.92
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 10.84
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.34,
          "priceAvg30d": 13.6
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.38,
          "priceAvg30d": 15.37
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.49,
          "priceAvg30d": 15.84
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.74,
          "priceAvg30d": 17.74
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.49,
          "priceAvg30d": 20.85
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.12,
          "priceAvg30d": 24.87
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.03,
          "priceAvg30d": 27.25
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.04,
          "priceAvg30d": 29.01
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.24,
          "priceAvg30d": 29.26
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 9.81,
          "priceAvg30d": 29.52
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 11.29,
          "priceAvg30d": 28.7
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 11.29,
          "priceAvg30d": 28.47
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 11.29,
          "priceAvg30d": 28.27
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 10.41,
          "priceAvg30d": 27.7
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 11.08,
          "priceAvg30d": 28.21
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.41,
          "priceAvg30d": 27.48
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 10.4,
          "priceAvg30d": 27.66
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.93,
          "priceAvg30d": 26.3
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.05,
          "priceAvg30d": 26.37
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.03,
          "priceAvg30d": 23.73
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 12.5,
          "priceAvg30d": 23.16
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.08,
          "priceAvg30d": 18.93
        }
      ],
      "avg": 10.36,
      "max": 12.5,
      "maxBlock": 47,
      "min": 9.03,
      "minBlock": 33,
      "spread3h": 2.99,
      "spreadLowAvg": 9.91,
      "spreadHighAvg": 12.9,
      "avg30d": 21.96,
      "spread30dAvg": 16.07,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.29,
          "priceAvg30d": 19.61
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.08,
          "priceAvg30d": 18.51
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 18.08
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 18.17
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 18.81
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.74,
          "priceAvg30d": 20.13
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.53,
          "priceAvg30d": 21.4
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.83,
          "priceAvg30d": 22.47
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.82,
          "priceAvg30d": 22.74
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.96,
          "priceAvg30d": 22.99
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.82,
          "priceAvg30d": 22.85
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.93,
          "priceAvg30d": 22.66
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.98,
          "priceAvg30d": 23.35
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.93,
          "priceAvg30d": 25.39
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 11.08,
          "priceAvg30d": 26.39
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.08,
          "priceAvg30d": 25.05
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.03,
          "priceAvg30d": 24.66
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.03,
          "priceAvg30d": 22.11
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.83,
          "priceAvg30d": 18.05
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.05,
          "priceAvg30d": 13.1
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.22,
          "priceAvg30d": 12.03
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 9.53,
          "priceAvg30d": 9.81
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.22,
          "priceAvg30d": 9.78
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 4.0,
          "priceAvg30d": 9.2
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 2.5,
          "priceAvg30d": 8.06
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 2.5,
          "priceAvg30d": 8.1
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 3.51,
          "priceAvg30d": 11.43
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.05,
          "priceAvg30d": 12.53
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 2.9,
          "priceAvg30d": 13.32
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 3.5,
          "priceAvg30d": 15.51
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 9.39,
          "priceAvg30d": 18.1
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.12,
          "priceAvg30d": 23.78
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.03,
          "priceAvg30d": 27.04
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.04,
          "priceAvg30d": 29.01
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.24,
          "priceAvg30d": 29.26
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 9.81,
          "priceAvg30d": 29.52
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 11.29,
          "priceAvg30d": 28.7
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 11.29,
          "priceAvg30d": 28.47
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 11.29,
          "priceAvg30d": 28.27
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 10.41,
          "priceAvg30d": 27.68
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 11.08,
          "priceAvg30d": 27.87
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.41,
          "priceAvg30d": 27.33
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 10.4,
          "priceAvg30d": 27.28
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.93,
          "priceAvg30d": 26.05
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.05,
          "priceAvg30d": 25.84
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.03,
          "priceAvg30d": 22.8
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 12.5,
          "priceAvg30d": 22.36
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.08,
          "priceAvg30d": 18.8
        }
      ],
      "avg": 9.34,
      "max": 12.5,
      "maxBlock": 47,
      "min": 2.5,
      "minBlock": 25,
      "spread3h": 3.67,
      "spreadLowAvg": 6.3,
      "spreadHighAvg": 9.97,
      "avg30d": 20.93,
      "spread30dAvg": 18.31,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.29,
          "priceAvg30d": 20.27
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.08,
          "priceAvg30d": 19.33
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 18.69
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 18.74
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 19.43
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.74,
          "priceAvg30d": 20.84
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.53,
          "priceAvg30d": 21.71
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.83,
          "priceAvg30d": 22.77
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.82,
          "priceAvg30d": 22.88
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.96,
          "priceAvg30d": 23.12
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.82,
          "priceAvg30d": 23.12
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.93,
          "priceAvg30d": 23.11
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.98,
          "priceAvg30d": 24.54
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.93,
          "priceAvg30d": 26.08
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 11.08,
          "priceAvg30d": 27.15
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.08,
          "priceAvg30d": 25.7
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.03,
          "priceAvg30d": 25.34
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.03,
          "priceAvg30d": 22.59
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.83,
          "priceAvg30d": 19.5
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.05,
          "priceAvg30d": 15.82
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.49,
          "priceAvg30d": 14.38
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 12.67
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.25,
          "priceAvg30d": 12.02
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.25,
          "priceAvg30d": 12.44
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.16,
          "priceAvg30d": 10.63
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 10.57
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.34,
          "priceAvg30d": 13.4
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.38,
          "priceAvg30d": 14.67
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.49,
          "priceAvg30d": 15.28
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.74,
          "priceAvg30d": 17.42
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.49,
          "priceAvg30d": 20.46
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.12,
          "priceAvg30d": 24.86
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.03,
          "priceAvg30d": 27.25
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.04,
          "priceAvg30d": 29.01
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.24,
          "priceAvg30d": 29.26
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 9.81,
          "priceAvg30d": 29.52
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 11.29,
          "priceAvg30d": 28.7
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 11.29,
          "priceAvg30d": 28.47
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 11.29,
          "priceAvg30d": 28.27
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 10.41,
          "priceAvg30d": 27.7
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 11.08,
          "priceAvg30d": 28.21
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.41,
          "priceAvg30d": 27.48
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 10.4,
          "priceAvg30d": 27.66
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.93,
          "priceAvg30d": 26.3
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.05,
          "priceAvg30d": 26.37
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.03,
          "priceAvg30d": 23.73
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 12.5,
          "priceAvg30d": 23.16
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.08,
          "priceAvg30d": 18.93
        }
      ],
      "avg": 10.36,
      "max": 12.5,
      "maxBlock": 47,
      "min": 9.03,
      "minBlock": 33,
      "spread3h": 0.67,
      "spreadLowAvg": 9.91,
      "spreadHighAvg": 10.58,
      "avg30d": 21.87,
      "spread30dAvg": 16.32,
      "historyDays": 30
    }
  }
};
