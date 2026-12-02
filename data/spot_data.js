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
  "targetDate": "2026-12-03",
  "fetchedAt": "2026-12-03T04:11:36+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 22.18,
        "priceAvg30d": 27.55
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 22.19,
        "priceAvg30d": 27.08
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 22.91,
        "priceAvg30d": 26.52
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 22.7,
        "priceAvg30d": 26.6
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 22.19,
        "priceAvg30d": 26.71
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 22.91,
        "priceAvg30d": 27.6
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 23.26,
        "priceAvg30d": 28.52
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 23.47,
        "priceAvg30d": 29.04
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 23.47,
        "priceAvg30d": 29.37
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 23.58,
        "priceAvg30d": 29.69
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 24.04,
        "priceAvg30d": 30.13
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 24.31,
        "priceAvg30d": 30.49
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 24.85,
        "priceAvg30d": 32.37
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 25.6,
        "priceAvg30d": 33.34
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 26.11,
        "priceAvg30d": 32.54
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 26.11,
        "priceAvg30d": 30.65
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 26.96,
        "priceAvg30d": 29.45
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 27.08,
        "priceAvg30d": 27.63
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 26.1,
        "priceAvg30d": 25.18
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 25.25,
        "priceAvg30d": 21.53
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 24.31,
        "priceAvg30d": 19.55
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 23.94,
        "priceAvg30d": 17.86
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 23.21,
        "priceAvg30d": 17.13
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 22.78,
        "priceAvg30d": 16.29
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 20.0,
        "priceAvg30d": 14.23
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 20.71,
        "priceAvg30d": 14.69
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 24.3,
        "priceAvg30d": 19.3
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 25.25,
        "priceAvg30d": 21.83
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 25.25,
        "priceAvg30d": 24.01
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 25.84,
        "priceAvg30d": 27.39
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 25.94,
        "priceAvg30d": 30.74
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 27.58,
        "priceAvg30d": 34.08
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 27.74,
        "priceAvg30d": 37.1
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 27.72,
        "priceAvg30d": 38.33
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 26.92,
        "priceAvg30d": 38.42
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 26.5,
        "priceAvg30d": 37.96
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 26.03,
        "priceAvg30d": 37.49
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 25.76,
        "priceAvg30d": 37.16
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 25.47,
        "priceAvg30d": 36.57
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 25.08,
        "priceAvg30d": 35.6
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 25.67,
        "priceAvg30d": 35.32
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 24.96,
        "priceAvg30d": 34.82
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 25.25,
        "priceAvg30d": 34.42
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 24.23,
        "priceAvg30d": 33.07
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 24.49,
        "priceAvg30d": 33.28
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 24.03,
        "priceAvg30d": 31.31
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 23.21,
        "priceAvg30d": 30.84
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 16.69,
        "priceAvg30d": 28.06
      }
    ],
    "avg": 24.46,
    "max": 27.74,
    "maxBlock": 33,
    "min": 16.69,
    "minBlock": 48,
    "spread3h": 2.84,
    "spreadLowAvg": 23.91,
    "spreadHighAvg": 26.75,
    "avg30d": 28.94,
    "spread30dAvg": 20.27,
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
          "price": 24.03,
          "priceAvg30d": 27.22
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.93,
          "priceAvg30d": 24.88
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.21,
          "priceAvg30d": 24.38
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.15,
          "priceAvg30d": 25.03
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.04,
          "priceAvg30d": 25.42
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.17,
          "priceAvg30d": 26.01
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.25,
          "priceAvg30d": 26.74
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.31,
          "priceAvg30d": 27.11
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.3,
          "priceAvg30d": 27.23
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.49,
          "priceAvg30d": 27.69
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.06,
          "priceAvg30d": 28.15
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.57,
          "priceAvg30d": 28.96
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 35.26,
          "priceAvg30d": 29.91
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 28.0,
          "priceAvg30d": 31.46
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 27.62,
          "priceAvg30d": 27.81
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.96,
          "priceAvg30d": 25.76
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.53,
          "priceAvg30d": 24.56
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.44,
          "priceAvg30d": 22.16
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 25.63,
          "priceAvg30d": 19.46
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 22.44,
          "priceAvg30d": 16.56
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.0,
          "priceAvg30d": 15.68
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.15,
          "priceAvg30d": 14.55
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 43.84,
          "priceAvg30d": 14.77
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 31.44,
          "priceAvg30d": 14.07
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 40.0,
          "priceAvg30d": 13.44
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 25.27,
          "priceAvg30d": 13.74
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.08,
          "priceAvg30d": 17.44
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 30.0,
          "priceAvg30d": 21.56
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 50.0,
          "priceAvg30d": 23.35
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 50.0,
          "priceAvg30d": 26.43
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 50.0,
          "priceAvg30d": 28.93
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 50.0,
          "priceAvg30d": 33.11
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.36,
          "priceAvg30d": 36.42
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.17,
          "priceAvg30d": 36.88
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 28.03,
          "priceAvg30d": 36.53
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.32,
          "priceAvg30d": 35.52
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.5,
          "priceAvg30d": 35.85
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.18,
          "priceAvg30d": 34.41
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.0,
          "priceAvg30d": 33.49
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.42,
          "priceAvg30d": 31.85
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.01,
          "priceAvg30d": 32.01
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.68,
          "priceAvg30d": 31.5
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.35,
          "priceAvg30d": 30.94
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.44,
          "priceAvg30d": 29.49
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.68,
          "priceAvg30d": 28.8
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.04,
          "priceAvg30d": 27.02
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.78,
          "priceAvg30d": 27.08
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 17.4,
          "priceAvg30d": 23.76
        }
      ],
      "avg": 28.64,
      "max": 50.0,
      "maxBlock": 29,
      "min": 17.4,
      "minBlock": 48,
      "spread3h": 14.06,
      "spreadLowAvg": 24.5,
      "spreadHighAvg": 38.56,
      "avg30d": 26.36,
      "spread30dAvg": 17.79,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.03,
          "priceAvg30d": 26.58
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.93,
          "priceAvg30d": 23.9
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.21,
          "priceAvg30d": 23.66
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.15,
          "priceAvg30d": 24.05
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.04,
          "priceAvg30d": 24.96
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.17,
          "priceAvg30d": 25.98
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.25,
          "priceAvg30d": 26.92
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.31,
          "priceAvg30d": 27.59
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.22,
          "priceAvg30d": 27.72
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.49,
          "priceAvg30d": 28.07
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.06,
          "priceAvg30d": 28.8
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.57,
          "priceAvg30d": 29.36
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.1,
          "priceAvg30d": 30.64
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 28.0,
          "priceAvg30d": 31.66
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 27.62,
          "priceAvg30d": 27.88
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.96,
          "priceAvg30d": 24.26
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.53,
          "priceAvg30d": 23.79
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.44,
          "priceAvg30d": 21.39
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 21.84,
          "priceAvg30d": 18.95
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.89,
          "priceAvg30d": 16.85
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.02,
          "priceAvg30d": 15.17
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 9.78,
          "priceAvg30d": 13.78
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.78,
          "priceAvg30d": 12.91
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.62,
          "priceAvg30d": 12.93
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.62,
          "priceAvg30d": 12.62
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.41,
          "priceAvg30d": 13.11
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.94,
          "priceAvg30d": 16.19
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 21.32,
          "priceAvg30d": 18.47
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.46,
          "priceAvg30d": 21.05
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.83,
          "priceAvg30d": 25.85
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 26.98,
          "priceAvg30d": 29.1
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 31.1,
          "priceAvg30d": 33.49
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.36,
          "priceAvg30d": 36.83
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.17,
          "priceAvg30d": 37.5
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 28.03,
          "priceAvg30d": 37.48
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.32,
          "priceAvg30d": 36.95
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.5,
          "priceAvg30d": 36.55
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.18,
          "priceAvg30d": 35.83
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.0,
          "priceAvg30d": 35.46
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.42,
          "priceAvg30d": 33.69
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.01,
          "priceAvg30d": 33.81
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.68,
          "priceAvg30d": 32.76
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.35,
          "priceAvg30d": 32.25
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.44,
          "priceAvg30d": 31.07
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.68,
          "priceAvg30d": 29.39
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.04,
          "priceAvg30d": 27.61
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.78,
          "priceAvg30d": 26.72
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 17.4,
          "priceAvg30d": 24.18
        }
      ],
      "avg": 22.94,
      "max": 31.36,
      "maxBlock": 33,
      "min": 8.41,
      "minBlock": 26,
      "spread3h": 13.95,
      "spreadLowAvg": 14.12,
      "spreadHighAvg": 28.07,
      "avg30d": 26.37,
      "spread30dAvg": 21.38,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.03,
          "priceAvg30d": 29.81
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.93,
          "priceAvg30d": 29.64
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.21,
          "priceAvg30d": 29.28
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.15,
          "priceAvg30d": 29.04
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.04,
          "priceAvg30d": 29.03
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.17,
          "priceAvg30d": 29.15
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.25,
          "priceAvg30d": 29.23
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.31,
          "priceAvg30d": 29.34
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.22,
          "priceAvg30d": 29.54
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.49,
          "priceAvg30d": 29.88
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.06,
          "priceAvg30d": 30.27
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.57,
          "priceAvg30d": 31.29
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.1,
          "priceAvg30d": 33.43
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 28.0,
          "priceAvg30d": 34.7
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 27.62,
          "priceAvg30d": 34.37
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.96,
          "priceAvg30d": 33.32
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.6,
          "priceAvg30d": 30.55
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.44,
          "priceAvg30d": 29.75
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.63,
          "priceAvg30d": 29.13
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.31,
          "priceAvg30d": 26.61
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.27,
          "priceAvg30d": 26.03
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.21,
          "priceAvg30d": 24.61
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.67,
          "priceAvg30d": 23.86
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 20.71,
          "priceAvg30d": 23.44
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.17,
          "priceAvg30d": 22.2
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 14.49,
          "priceAvg30d": 23.01
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 23.21,
          "priceAvg30d": 26.0
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.11,
          "priceAvg30d": 27.83
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.46,
          "priceAvg30d": 29.31
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.83,
          "priceAvg30d": 31.22
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 26.98,
          "priceAvg30d": 33.31
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 31.1,
          "priceAvg30d": 37.37
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.36,
          "priceAvg30d": 38.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.17,
          "priceAvg30d": 39.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 28.03,
          "priceAvg30d": 40.08
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.32,
          "priceAvg30d": 39.19
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.5,
          "priceAvg30d": 38.28
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.18,
          "priceAvg30d": 38.4
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.0,
          "priceAvg30d": 38.18
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.42,
          "priceAvg30d": 37.35
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 26.01,
          "priceAvg30d": 37.01
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.87,
          "priceAvg30d": 36.41
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.67,
          "priceAvg30d": 35.57
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.19,
          "priceAvg30d": 34.65
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.68,
          "priceAvg30d": 35.89
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.04,
          "priceAvg30d": 33.65
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.17,
          "priceAvg30d": 32.47
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.47,
          "priceAvg30d": 30.52
        }
      ],
      "avg": 24.95,
      "max": 31.36,
      "maxBlock": 33,
      "min": 11.17,
      "minBlock": 25,
      "spread3h": 6.67,
      "spreadLowAvg": 21.4,
      "spreadHighAvg": 28.07,
      "avg30d": 31.71,
      "spread30dAvg": 14.51,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.03,
          "priceAvg30d": 30.09
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.93,
          "priceAvg30d": 30.37
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.21,
          "priceAvg30d": 30.37
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.15,
          "priceAvg30d": 30.29
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.04,
          "priceAvg30d": 30.42
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.17,
          "priceAvg30d": 30.75
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.25,
          "priceAvg30d": 31.19
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.31,
          "priceAvg30d": 31.65
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.22,
          "priceAvg30d": 31.8
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.49,
          "priceAvg30d": 31.94
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.06,
          "priceAvg30d": 32.12
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.57,
          "priceAvg30d": 32.49
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.1,
          "priceAvg30d": 33.77
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 28.0,
          "priceAvg30d": 35.07
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 28.0,
          "priceAvg30d": 35.17
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 28.3,
          "priceAvg30d": 33.96
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 29.09,
          "priceAvg30d": 32.59
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.98,
          "priceAvg30d": 30.98
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 31.0,
          "priceAvg30d": 29.43
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.35,
          "priceAvg30d": 26.17
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 29.09,
          "priceAvg30d": 25.29
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 27.08,
          "priceAvg30d": 24.42
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.43,
          "priceAvg30d": 24.14
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.91,
          "priceAvg30d": 23.74
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.49,
          "priceAvg30d": 20.95
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.67,
          "priceAvg30d": 21.98
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 30.0,
          "priceAvg30d": 25.27
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 38.01,
          "priceAvg30d": 27.38
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 38.04,
          "priceAvg30d": 29.09
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 38.3,
          "priceAvg30d": 31.4
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 38.02,
          "priceAvg30d": 33.83
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 38.03,
          "priceAvg30d": 37.55
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 38.0,
          "priceAvg30d": 39.02
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 38.01,
          "priceAvg30d": 39.52
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 38.03,
          "priceAvg30d": 39.79
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 38.01,
          "priceAvg30d": 39.62
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 33.91,
          "priceAvg30d": 39.05
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.0,
          "priceAvg30d": 38.91
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.16,
          "priceAvg30d": 38.69
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.76,
          "priceAvg30d": 38.02
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.5,
          "priceAvg30d": 37.43
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.88,
          "priceAvg30d": 37.34
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.76,
          "priceAvg30d": 37.04
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.62,
          "priceAvg30d": 36.09
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.74,
          "priceAvg30d": 36.17
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.04,
          "priceAvg30d": 34.02
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.04,
          "priceAvg30d": 33.37
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.84,
          "priceAvg30d": 31.61
        }
      ],
      "avg": 29.01,
      "max": 38.3,
      "maxBlock": 30,
      "min": 23.84,
      "minBlock": 48,
      "spread3h": 11.41,
      "spreadLowAvg": 25.27,
      "spreadHighAvg": 36.68,
      "avg30d": 32.32,
      "spread30dAvg": 15.46,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 15.09,
          "priceAvg30d": 22.22
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.93,
          "priceAvg30d": 21.62
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.0,
          "priceAvg30d": 21.44
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.3,
          "priceAvg30d": 21.63
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 18.0,
          "priceAvg30d": 23.0
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 15.3,
          "priceAvg30d": 25.39
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 16.69,
          "priceAvg30d": 27.16
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.55,
          "priceAvg30d": 28.01
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.0,
          "priceAvg30d": 28.33
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 13.9,
          "priceAvg30d": 29.13
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.7,
          "priceAvg30d": 29.7
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 16.0,
          "priceAvg30d": 29.43
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 17.53,
          "priceAvg30d": 29.73
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.39,
          "priceAvg30d": 31.41
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.74,
          "priceAvg30d": 31.67
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.03,
          "priceAvg30d": 30.13
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 29.09,
          "priceAvg30d": 29.3
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.98,
          "priceAvg30d": 27.53
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 31.0,
          "priceAvg30d": 26.79
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.35,
          "priceAvg30d": 24.73
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 29.09,
          "priceAvg30d": 23.5
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 27.08,
          "priceAvg30d": 22.26
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.43,
          "priceAvg30d": 21.71
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.91,
          "priceAvg30d": 21.03
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.49,
          "priceAvg30d": 15.86
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.67,
          "priceAvg30d": 16.84
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 27.94,
          "priceAvg30d": 22.86
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 34.99,
          "priceAvg30d": 24.98
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 30.0,
          "priceAvg30d": 25.84
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 29.09,
          "priceAvg30d": 28.9
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.76,
          "priceAvg30d": 30.28
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.91,
          "priceAvg30d": 33.22
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.08,
          "priceAvg30d": 34.32
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.19,
          "priceAvg30d": 36.65
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.91,
          "priceAvg30d": 36.78
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.76,
          "priceAvg30d": 37.2
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.85,
          "priceAvg30d": 35.29
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.3,
          "priceAvg30d": 34.98
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.5,
          "priceAvg30d": 34.58
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.0,
          "priceAvg30d": 33.29
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.85,
          "priceAvg30d": 33.75
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.0,
          "priceAvg30d": 32.66
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.03,
          "priceAvg30d": 32.66
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.74,
          "priceAvg30d": 30.82
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.74,
          "priceAvg30d": 32.25
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.04,
          "priceAvg30d": 29.13
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.04,
          "priceAvg30d": 27.96
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 22.04
        }
      ],
      "avg": 23.78,
      "max": 34.99,
      "maxBlock": 28,
      "min": 10.38,
      "minBlock": 48,
      "spread3h": 1.72,
      "spreadLowAvg": 25.27,
      "spreadHighAvg": 26.99,
      "avg30d": 28.12,
      "spread30dAvg": 16.06,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 15.09,
          "priceAvg30d": 22.22
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.93,
          "priceAvg30d": 21.62
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.0,
          "priceAvg30d": 21.44
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.3,
          "priceAvg30d": 21.63
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 18.0,
          "priceAvg30d": 22.32
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 15.3,
          "priceAvg30d": 24.83
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 16.69,
          "priceAvg30d": 26.06
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.55,
          "priceAvg30d": 27.24
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.0,
          "priceAvg30d": 27.33
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 13.9,
          "priceAvg30d": 27.68
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.7,
          "priceAvg30d": 27.39
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 16.0,
          "priceAvg30d": 26.98
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 17.53,
          "priceAvg30d": 28.31
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.39,
          "priceAvg30d": 30.59
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.74,
          "priceAvg30d": 31.1
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.03,
          "priceAvg30d": 29.64
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 29.09,
          "priceAvg30d": 29.11
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.98,
          "priceAvg30d": 27.53
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 31.0,
          "priceAvg30d": 26.79
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.35,
          "priceAvg30d": 24.73
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 29.09,
          "priceAvg30d": 23.43
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 27.08,
          "priceAvg30d": 22.15
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.43,
          "priceAvg30d": 21.71
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.91,
          "priceAvg30d": 21.08
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.49,
          "priceAvg30d": 15.78
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.67,
          "priceAvg30d": 16.76
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 27.94,
          "priceAvg30d": 22.86
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 34.99,
          "priceAvg30d": 24.87
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 30.0,
          "priceAvg30d": 25.51
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 29.09,
          "priceAvg30d": 28.13
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.76,
          "priceAvg30d": 30.23
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.91,
          "priceAvg30d": 33.22
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.08,
          "priceAvg30d": 34.32
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.19,
          "priceAvg30d": 36.65
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.91,
          "priceAvg30d": 36.28
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.76,
          "priceAvg30d": 36.65
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.85,
          "priceAvg30d": 35.28
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.3,
          "priceAvg30d": 34.96
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.5,
          "priceAvg30d": 34.56
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.0,
          "priceAvg30d": 33.29
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.85,
          "priceAvg30d": 33.67
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.0,
          "priceAvg30d": 32.32
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.03,
          "priceAvg30d": 32.39
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.74,
          "priceAvg30d": 30.82
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.74,
          "priceAvg30d": 31.25
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.04,
          "priceAvg30d": 28.51
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.04,
          "priceAvg30d": 27.63
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 22.04
        }
      ],
      "avg": 23.78,
      "max": 34.99,
      "maxBlock": 28,
      "min": 10.38,
      "minBlock": 48,
      "spread3h": 1.72,
      "spreadLowAvg": 25.27,
      "spreadHighAvg": 26.99,
      "avg30d": 27.73,
      "spread30dAvg": 15.66,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 15.09,
          "priceAvg30d": 22.22
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 21.54
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 15.09,
          "priceAvg30d": 21.12
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.09,
          "priceAvg30d": 21.32
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.09,
          "priceAvg30d": 22.32
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 15.3,
          "priceAvg30d": 24.34
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 16.69,
          "priceAvg30d": 25.93
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.55,
          "priceAvg30d": 27.01
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.0,
          "priceAvg30d": 27.26
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 13.9,
          "priceAvg30d": 27.64
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.7,
          "priceAvg30d": 27.33
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 16.0,
          "priceAvg30d": 26.98
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 17.53,
          "priceAvg30d": 28.27
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.39,
          "priceAvg30d": 30.55
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.74,
          "priceAvg30d": 30.2
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.03,
          "priceAvg30d": 28.03
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 29.09,
          "priceAvg30d": 26.49
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.98,
          "priceAvg30d": 22.38
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 31.0,
          "priceAvg30d": 18.3
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.0,
          "priceAvg30d": 14.62
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 27.53,
          "priceAvg30d": 13.4
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 25.73,
          "priceAvg30d": 12.27
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.73,
          "priceAvg30d": 12.03
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.25,
          "priceAvg30d": 11.99
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 18.55,
          "priceAvg30d": 9.52
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 16.69,
          "priceAvg30d": 10.06
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.47,
          "priceAvg30d": 13.04
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.25,
          "priceAvg30d": 14.68
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 18.55,
          "priceAvg30d": 15.97
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.0,
          "priceAvg30d": 18.09
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.34,
          "priceAvg30d": 22.63
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.91,
          "priceAvg30d": 27.25
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.08,
          "priceAvg30d": 30.82
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.19,
          "priceAvg30d": 34.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.91,
          "priceAvg30d": 35.61
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.76,
          "priceAvg30d": 35.78
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.85,
          "priceAvg30d": 34.77
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.3,
          "priceAvg30d": 34.48
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.5,
          "priceAvg30d": 33.51
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.0,
          "priceAvg30d": 32.86
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.85,
          "priceAvg30d": 33.09
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.0,
          "priceAvg30d": 31.88
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.25,
          "priceAvg30d": 31.97
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.0,
          "priceAvg30d": 30.52
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 21.39,
          "priceAvg30d": 30.26
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.69,
          "priceAvg30d": 27.42
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 16.69,
          "priceAvg30d": 26.77
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 22.04
        }
      ],
      "avg": 21.84,
      "max": 31.0,
      "maxBlock": 19,
      "min": 10.38,
      "minBlock": 48,
      "spread3h": 9.97,
      "spreadLowAvg": 18.26,
      "spreadHighAvg": 28.23,
      "avg30d": 24.61,
      "spread30dAvg": 20.82,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 15.09,
          "priceAvg30d": 22.05
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 21.14
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 12.87,
          "priceAvg30d": 20.77
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.87,
          "priceAvg30d": 20.97
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.09,
          "priceAvg30d": 21.8
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 15.3,
          "priceAvg30d": 23.85
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 16.69,
          "priceAvg30d": 25.17
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.55,
          "priceAvg30d": 26.88
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.0,
          "priceAvg30d": 27.26
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 13.9,
          "priceAvg30d": 27.64
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.7,
          "priceAvg30d": 27.33
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 16.0,
          "priceAvg30d": 26.92
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 17.53,
          "priceAvg30d": 27.64
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.39,
          "priceAvg30d": 29.23
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.74,
          "priceAvg30d": 29.24
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.03,
          "priceAvg30d": 27.64
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 29.09,
          "priceAvg30d": 26.09
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.98,
          "priceAvg30d": 22.37
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 31.0,
          "priceAvg30d": 17.74
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.0,
          "priceAvg30d": 12.64
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 27.53,
          "priceAvg30d": 11.54
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 22.42,
          "priceAvg30d": 10.07
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.79,
          "priceAvg30d": 10.43
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 17.29,
          "priceAvg30d": 9.98
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.03,
          "priceAvg30d": 7.89
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 12.87,
          "priceAvg30d": 8.4
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.47,
          "priceAvg30d": 11.47
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.25,
          "priceAvg30d": 12.27
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 18.55,
          "priceAvg30d": 13.59
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.0,
          "priceAvg30d": 16.12
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.34,
          "priceAvg30d": 20.24
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.91,
          "priceAvg30d": 26.56
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.08,
          "priceAvg30d": 30.56
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.19,
          "priceAvg30d": 34.73
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.91,
          "priceAvg30d": 35.36
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.76,
          "priceAvg30d": 35.78
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.85,
          "priceAvg30d": 34.45
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.3,
          "priceAvg30d": 34.18
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.5,
          "priceAvg30d": 33.05
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.0,
          "priceAvg30d": 32.39
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.85,
          "priceAvg30d": 32.65
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.0,
          "priceAvg30d": 30.64
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.25,
          "priceAvg30d": 31.55
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.0,
          "priceAvg30d": 30.09
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 21.39,
          "priceAvg30d": 29.35
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 12.45,
          "priceAvg30d": 26.36
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 12.45,
          "priceAvg30d": 26.09
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 21.7
        }
      ],
      "avg": 21.08,
      "max": 31.0,
      "maxBlock": 19,
      "min": 10.38,
      "minBlock": 48,
      "spread3h": 12.25,
      "spreadLowAvg": 15.43,
      "spreadHighAvg": 27.68,
      "avg30d": 23.79,
      "spread30dAvg": 22.74,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 15.09,
          "priceAvg30d": 21.42
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 20.72
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 15.09,
          "priceAvg30d": 20.13
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.09,
          "priceAvg30d": 20.19
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.09,
          "priceAvg30d": 21.29
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 15.3,
          "priceAvg30d": 23.28
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 16.69,
          "priceAvg30d": 25.05
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.55,
          "priceAvg30d": 26.38
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 20.0,
          "priceAvg30d": 26.86
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 13.9,
          "priceAvg30d": 27.26
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 12.7,
          "priceAvg30d": 27.09
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 16.0,
          "priceAvg30d": 26.75
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 17.53,
          "priceAvg30d": 28.06
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.39,
          "priceAvg30d": 29.98
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.74,
          "priceAvg30d": 29.63
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.03,
          "priceAvg30d": 27.66
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 29.09,
          "priceAvg30d": 25.71
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.98,
          "priceAvg30d": 21.43
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 31.0,
          "priceAvg30d": 17.14
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.0,
          "priceAvg30d": 13.43
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 27.53,
          "priceAvg30d": 12.34
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 25.73,
          "priceAvg30d": 10.89
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.73,
          "priceAvg30d": 10.19
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.25,
          "priceAvg30d": 10.35
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 18.55,
          "priceAvg30d": 8.38
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 16.69,
          "priceAvg30d": 8.6
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.47,
          "priceAvg30d": 11.74
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.25,
          "priceAvg30d": 13.27
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 18.55,
          "priceAvg30d": 14.63
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.0,
          "priceAvg30d": 17.38
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.34,
          "priceAvg30d": 22.0
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.91,
          "priceAvg30d": 26.69
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.08,
          "priceAvg30d": 30.82
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.19,
          "priceAvg30d": 34.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.91,
          "priceAvg30d": 35.45
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.76,
          "priceAvg30d": 35.78
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.85,
          "priceAvg30d": 34.77
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.3,
          "priceAvg30d": 34.48
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.5,
          "priceAvg30d": 33.51
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.0,
          "priceAvg30d": 32.86
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.85,
          "priceAvg30d": 33.09
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.0,
          "priceAvg30d": 31.88
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.25,
          "priceAvg30d": 31.88
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.0,
          "priceAvg30d": 30.19
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 21.39,
          "priceAvg30d": 29.95
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.69,
          "priceAvg30d": 27.04
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 16.69,
          "priceAvg30d": 25.75
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 21.37
        }
      ],
      "avg": 21.84,
      "max": 31.0,
      "maxBlock": 19,
      "min": 10.38,
      "minBlock": 48,
      "spread3h": 9.97,
      "spreadLowAvg": 18.26,
      "spreadHighAvg": 28.23,
      "avg30d": 23.95,
      "spread30dAvg": 21.64,
      "historyDays": 30
    }
  }
};
