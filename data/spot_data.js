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
  "targetDate": "2026-12-17",
  "fetchedAt": "2026-12-17T12:54:41+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 23.27,
        "priceAvg30d": 25.03
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 23.42,
        "priceAvg30d": 24.42
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 23.24,
        "priceAvg30d": 24.17
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 22.96,
        "priceAvg30d": 24.34
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 23.12,
        "priceAvg30d": 24.5
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 23.18,
        "priceAvg30d": 25.47
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 23.18,
        "priceAvg30d": 25.74
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 23.21,
        "priceAvg30d": 26.06
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 23.36,
        "priceAvg30d": 26.29
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 23.5,
        "priceAvg30d": 26.54
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 23.51,
        "priceAvg30d": 27.1
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 23.43,
        "priceAvg30d": 27.56
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 23.36,
        "priceAvg30d": 29.45
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 24.26,
        "priceAvg30d": 30.77
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 25.36,
        "priceAvg30d": 30.95
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 26.71,
        "priceAvg30d": 30.02
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 30.09,
        "priceAvg30d": 29.63
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 31.04,
        "priceAvg30d": 28.83
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 30.62,
        "priceAvg30d": 26.18
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 30.54,
        "priceAvg30d": 23.66
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 30.11,
        "priceAvg30d": 22.35
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 30.0,
        "priceAvg30d": 21.07
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 30.6,
        "priceAvg30d": 20.36
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 30.51,
        "priceAvg30d": 19.41
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 26.98,
        "priceAvg30d": 17.75
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 25.83,
        "priceAvg30d": 17.77
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 30.53,
        "priceAvg30d": 21.72
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 30.5,
        "priceAvg30d": 23.32
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 30.48,
        "priceAvg30d": 24.21
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 30.62,
        "priceAvg30d": 26.62
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 30.6,
        "priceAvg30d": 29.57
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 30.71,
        "priceAvg30d": 32.45
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 30.53,
        "priceAvg30d": 34.12
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 30.61,
        "priceAvg30d": 34.99
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 30.5,
        "priceAvg30d": 34.97
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 30.53,
        "priceAvg30d": 34.81
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 30.5,
        "priceAvg30d": 34.23
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 30.09,
        "priceAvg30d": 33.93
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 30.0,
        "priceAvg30d": 33.41
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 28.72,
        "priceAvg30d": 32.72
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 27.2,
        "priceAvg30d": 32.59
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 26.44,
        "priceAvg30d": 32.08
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 25.63,
        "priceAvg30d": 31.65
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 25.12,
        "priceAvg30d": 30.41
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 24.61,
        "priceAvg30d": 30.33
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 23.56,
        "priceAvg30d": 28.52
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 22.86,
        "priceAvg30d": 28.09
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 21.21,
        "priceAvg30d": 25.42
      }
    ],
    "avg": 27.02,
    "max": 31.04,
    "maxBlock": 18,
    "min": 21.21,
    "minBlock": 48,
    "spread3h": 6.35,
    "spreadLowAvg": 22.56,
    "spreadHighAvg": 28.91,
    "avg30d": 27.62,
    "spread30dAvg": 15.28,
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
          "price": 40.0,
          "priceAvg30d": 29.02
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 44.75,
          "priceAvg30d": 23.46
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 27.63,
          "priceAvg30d": 23.46
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 27.6,
          "priceAvg30d": 23.88
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.29,
          "priceAvg30d": 24.54
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.51,
          "priceAvg30d": 25.07
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.01,
          "priceAvg30d": 25.76
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.41,
          "priceAvg30d": 26.3
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.19,
          "priceAvg30d": 26.3
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.1,
          "priceAvg30d": 26.71
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.02,
          "priceAvg30d": 27.56
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.27,
          "priceAvg30d": 28.48
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 25.27,
          "priceAvg30d": 29.33
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 41.5,
          "priceAvg30d": 31.98
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.93,
          "priceAvg30d": 28.88
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 43.11,
          "priceAvg30d": 28.45
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 31.34,
          "priceAvg30d": 28.22
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 37.43,
          "priceAvg30d": 26.86
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 37.43,
          "priceAvg30d": 24.88
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 37.43,
          "priceAvg30d": 22.55
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.92,
          "priceAvg30d": 21.17
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 31.13,
          "priceAvg30d": 20.43
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 27.81,
          "priceAvg30d": 21.76
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 29.9,
          "priceAvg30d": 20.3
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 29.9,
          "priceAvg30d": 19.74
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 27.86,
          "priceAvg30d": 18.5
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.97,
          "priceAvg30d": 23.34
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 37.43,
          "priceAvg30d": 26.6
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 37.43,
          "priceAvg30d": 28.22
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 46.79,
          "priceAvg30d": 31.45
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 40.0,
          "priceAvg30d": 32.7
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 37.43,
          "priceAvg30d": 37.58
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 38.26,
          "priceAvg30d": 38.77
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 37.43,
          "priceAvg30d": 38.81
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 37.43,
          "priceAvg30d": 38.6
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 37.43,
          "priceAvg30d": 38.39
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 50.0,
          "priceAvg30d": 36.73
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.01,
          "priceAvg30d": 35.04
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 32.0,
          "priceAvg30d": 33.84
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.92,
          "priceAvg30d": 32.25
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.0,
          "priceAvg30d": 31.92
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.11,
          "priceAvg30d": 31.05
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.0,
          "priceAvg30d": 30.37
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 33.0,
          "priceAvg30d": 29.54
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.17,
          "priceAvg30d": 28.36
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.02,
          "priceAvg30d": 26.62
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 46.23,
          "priceAvg30d": 27.55
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 40.0,
          "priceAvg30d": 24.08
        }
      ],
      "avg": 33.27,
      "max": 50.0,
      "maxBlock": 37,
      "min": 25.17,
      "minBlock": 45,
      "spread3h": 1.14,
      "spreadLowAvg": 33.89,
      "spreadHighAvg": 35.04,
      "avg30d": 28.24,
      "spread30dAvg": 15.36,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 26.19,
          "priceAvg30d": 24.59
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 26.29,
          "priceAvg30d": 21.82
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 26.29,
          "priceAvg30d": 22.38
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 26.29,
          "priceAvg30d": 22.47
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.29,
          "priceAvg30d": 23.85
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.29,
          "priceAvg30d": 24.75
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.01,
          "priceAvg30d": 25.69
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 26.01,
          "priceAvg30d": 25.93
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.19,
          "priceAvg30d": 25.9
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.1,
          "priceAvg30d": 26.18
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.02,
          "priceAvg30d": 26.8
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.0,
          "priceAvg30d": 27.6
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.25,
          "priceAvg30d": 28.55
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.95,
          "priceAvg30d": 30.14
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.93,
          "priceAvg30d": 28.19
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.51,
          "priceAvg30d": 26.91
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 31.34,
          "priceAvg30d": 26.83
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 37.43,
          "priceAvg30d": 25.58
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 37.43,
          "priceAvg30d": 23.13
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 37.43,
          "priceAvg30d": 21.03
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.92,
          "priceAvg30d": 18.69
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 31.13,
          "priceAvg30d": 17.16
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 27.81,
          "priceAvg30d": 16.07
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 29.9,
          "priceAvg30d": 16.08
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 29.9,
          "priceAvg30d": 15.52
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 27.86,
          "priceAvg30d": 15.19
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.97,
          "priceAvg30d": 18.19
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 37.43,
          "priceAvg30d": 21.09
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 37.43,
          "priceAvg30d": 23.11
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 43.68,
          "priceAvg30d": 26.51
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 40.0,
          "priceAvg30d": 29.7
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 37.43,
          "priceAvg30d": 33.35
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 37.43,
          "priceAvg30d": 34.53
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 37.43,
          "priceAvg30d": 35.43
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 37.43,
          "priceAvg30d": 34.93
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 37.43,
          "priceAvg30d": 34.79
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 37.43,
          "priceAvg30d": 34.03
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.01,
          "priceAvg30d": 33.34
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 32.0,
          "priceAvg30d": 33.0
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.92,
          "priceAvg30d": 32.09
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.0,
          "priceAvg30d": 31.6
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.11,
          "priceAvg30d": 30.56
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.62,
          "priceAvg30d": 29.51
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 33.0,
          "priceAvg30d": 29.9
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 21.79,
          "priceAvg30d": 28.21
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.79,
          "priceAvg30d": 26.27
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.01,
          "priceAvg30d": 25.14
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 13.36,
          "priceAvg30d": 23.18
        }
      ],
      "avg": 30.09,
      "max": 43.68,
      "maxBlock": 30,
      "min": 13.36,
      "minBlock": 48,
      "spread3h": 21.24,
      "spreadLowAvg": 14.88,
      "spreadHighAvg": 36.12,
      "avg30d": 26.16,
      "spread30dAvg": 16.58,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 26.19,
          "priceAvg30d": 26.93
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 26.29,
          "priceAvg30d": 26.77
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 26.29,
          "priceAvg30d": 26.44
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 26.29,
          "priceAvg30d": 26.35
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.29,
          "priceAvg30d": 26.17
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 26.29,
          "priceAvg30d": 26.35
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.01,
          "priceAvg30d": 26.43
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 26.01,
          "priceAvg30d": 26.5
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.19,
          "priceAvg30d": 26.55
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.1,
          "priceAvg30d": 26.82
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.02,
          "priceAvg30d": 27.24
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.0,
          "priceAvg30d": 28.27
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.25,
          "priceAvg30d": 30.08
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.95,
          "priceAvg30d": 31.86
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.93,
          "priceAvg30d": 32.25
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.51,
          "priceAvg30d": 32.04
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 31.34,
          "priceAvg30d": 30.94
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 37.43,
          "priceAvg30d": 30.23
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 37.43,
          "priceAvg30d": 29.5
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 37.43,
          "priceAvg30d": 27.46
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 37.43,
          "priceAvg30d": 26.88
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 37.43,
          "priceAvg30d": 25.51
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 37.43,
          "priceAvg30d": 24.73
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 37.43,
          "priceAvg30d": 24.28
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 37.43,
          "priceAvg30d": 23.01
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 37.43,
          "priceAvg30d": 22.98
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 37.43,
          "priceAvg30d": 25.86
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 37.43,
          "priceAvg30d": 27.42
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 37.43,
          "priceAvg30d": 28.1
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 43.68,
          "priceAvg30d": 29.83
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 40.0,
          "priceAvg30d": 31.77
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 37.43,
          "priceAvg30d": 35.17
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 37.43,
          "priceAvg30d": 35.62
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 37.43,
          "priceAvg30d": 36.77
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 37.43,
          "priceAvg30d": 36.35
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 37.43,
          "priceAvg30d": 36.18
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 37.43,
          "priceAvg30d": 35.23
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.01,
          "priceAvg30d": 35.17
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 32.0,
          "priceAvg30d": 34.92
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.92,
          "priceAvg30d": 34.56
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.0,
          "priceAvg30d": 34.05
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.11,
          "priceAvg30d": 33.3
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.62,
          "priceAvg30d": 32.09
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 33.0,
          "priceAvg30d": 32.54
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 35.0,
          "priceAvg30d": 32.8
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.98,
          "priceAvg30d": 30.24
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.01,
          "priceAvg30d": 29.41
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.85,
          "priceAvg30d": 27.56
        }
      ],
      "avg": 32.1,
      "max": 43.68,
      "maxBlock": 30,
      "min": 23.85,
      "minBlock": 48,
      "spread3h": 11.17,
      "spreadLowAvg": 26.69,
      "spreadHighAvg": 37.86,
      "avg30d": 29.74,
      "spread30dAvg": 12.18,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.54,
          "priceAvg30d": 26.44
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 26.0,
          "priceAvg30d": 26.67
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.99,
          "priceAvg30d": 26.8
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.57,
          "priceAvg30d": 26.75
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 26.01,
          "priceAvg30d": 26.94
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 25.99,
          "priceAvg30d": 27.3
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.01,
          "priceAvg30d": 27.77
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 26.01,
          "priceAvg30d": 28.06
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.19,
          "priceAvg30d": 28.13
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.1,
          "priceAvg30d": 28.27
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.02,
          "priceAvg30d": 28.43
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.0,
          "priceAvg30d": 28.74
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.25,
          "priceAvg30d": 30.02
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.95,
          "priceAvg30d": 31.63
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.93,
          "priceAvg30d": 32.52
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.51,
          "priceAvg30d": 32.17
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.61,
          "priceAvg30d": 31.95
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.69,
          "priceAvg30d": 30.56
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 30.62,
          "priceAvg30d": 29.15
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.54,
          "priceAvg30d": 26.63
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.48,
          "priceAvg30d": 25.8
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 30.51,
          "priceAvg30d": 24.85
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 35.0,
          "priceAvg30d": 24.52
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 30.69,
          "priceAvg30d": 23.57
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 30.6,
          "priceAvg30d": 22.01
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 30.48,
          "priceAvg30d": 22.36
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 30.68,
          "priceAvg30d": 24.97
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 30.61,
          "priceAvg30d": 26.35
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 30.59,
          "priceAvg30d": 27.0
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 30.62,
          "priceAvg30d": 29.25
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.69,
          "priceAvg30d": 31.58
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.71,
          "priceAvg30d": 33.87
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.59,
          "priceAvg30d": 35.51
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.61,
          "priceAvg30d": 36.04
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.59,
          "priceAvg30d": 36.16
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.59,
          "priceAvg30d": 36.17
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.62,
          "priceAvg30d": 35.47
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.61,
          "priceAvg30d": 35.41
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.47,
          "priceAvg30d": 34.73
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.2,
          "priceAvg30d": 34.22
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 28.2,
          "priceAvg30d": 34.02
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.11,
          "priceAvg30d": 33.91
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.62,
          "priceAvg30d": 33.47
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 28.18,
          "priceAvg30d": 32.72
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 29.0,
          "priceAvg30d": 32.71
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.98,
          "priceAvg30d": 30.24
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.01,
          "priceAvg30d": 29.57
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.85,
          "priceAvg30d": 27.74
        }
      ],
      "avg": 28.59,
      "max": 35.0,
      "maxBlock": 23,
      "min": 23.85,
      "minBlock": 48,
      "spread3h": 4.86,
      "spreadLowAvg": 25.69,
      "spreadHighAvg": 30.55,
      "avg30d": 29.77,
      "spread30dAvg": 12.54,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.49,
          "priceAvg30d": 21.95
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.74,
          "priceAvg30d": 21.41
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.7,
          "priceAvg30d": 20.34
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.51,
          "priceAvg30d": 20.28
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.51,
          "priceAvg30d": 21.17
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.51,
          "priceAvg30d": 22.62
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.36,
          "priceAvg30d": 23.72
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.51,
          "priceAvg30d": 25.38
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.51,
          "priceAvg30d": 25.81
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.36,
          "priceAvg30d": 25.62
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.36,
          "priceAvg30d": 25.66
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.64,
          "priceAvg30d": 25.32
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.74,
          "priceAvg30d": 26.83
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 19.74,
          "priceAvg30d": 28.32
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.51,
          "priceAvg30d": 29.22
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 14.66,
          "priceAvg30d": 27.79
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.64,
          "priceAvg30d": 27.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.69,
          "priceAvg30d": 26.83
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 30.62,
          "priceAvg30d": 26.07
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.72,
          "priceAvg30d": 23.6
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.72,
          "priceAvg30d": 21.98
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.72,
          "priceAvg30d": 21.11
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 28.72,
          "priceAvg30d": 21.4
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 27.35,
          "priceAvg30d": 21.27
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.38,
          "priceAvg30d": 17.82
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.36,
          "priceAvg30d": 17.68
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.25,
          "priceAvg30d": 22.38
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.73,
          "priceAvg30d": 24.05
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.73,
          "priceAvg30d": 24.48
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.63,
          "priceAvg30d": 26.74
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.64,
          "priceAvg30d": 27.84
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.36,
          "priceAvg30d": 30.4
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.38,
          "priceAvg30d": 30.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.63,
          "priceAvg30d": 31.91
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 21.43,
          "priceAvg30d": 31.88
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 19.74,
          "priceAvg30d": 32.0
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 14.66,
          "priceAvg30d": 31.71
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.49,
          "priceAvg30d": 31.46
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 19.74,
          "priceAvg30d": 31.44
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.49,
          "priceAvg30d": 30.73
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.5,
          "priceAvg30d": 31.54
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.74,
          "priceAvg30d": 30.55
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.38,
          "priceAvg30d": 30.96
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.51,
          "priceAvg30d": 29.31
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.51,
          "priceAvg30d": 29.53
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.83,
          "priceAvg30d": 26.18
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.74,
          "priceAvg30d": 25.13
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.89,
          "priceAvg30d": 20.05
        }
      ],
      "avg": 22.04,
      "max": 30.69,
      "maxBlock": 18,
      "min": 9.89,
      "minBlock": 48,
      "spread3h": 11.44,
      "spreadLowAvg": 13.7,
      "spreadHighAvg": 25.14,
      "avg30d": 26.0,
      "spread30dAvg": 13.64,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.49,
          "priceAvg30d": 21.95
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.74,
          "priceAvg30d": 21.41
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.7,
          "priceAvg30d": 20.34
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.51,
          "priceAvg30d": 20.27
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.51,
          "priceAvg30d": 21.1
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.51,
          "priceAvg30d": 22.6
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.36,
          "priceAvg30d": 23.61
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.51,
          "priceAvg30d": 25.36
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.51,
          "priceAvg30d": 25.59
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.36,
          "priceAvg30d": 25.4
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.36,
          "priceAvg30d": 25.28
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.64,
          "priceAvg30d": 24.87
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.74,
          "priceAvg30d": 26.41
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 19.74,
          "priceAvg30d": 28.24
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.51,
          "priceAvg30d": 29.16
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 14.66,
          "priceAvg30d": 27.73
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.64,
          "priceAvg30d": 27.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.69,
          "priceAvg30d": 26.83
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 30.62,
          "priceAvg30d": 26.07
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.72,
          "priceAvg30d": 23.6
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.72,
          "priceAvg30d": 21.9
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.72,
          "priceAvg30d": 21.0
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 28.72,
          "priceAvg30d": 21.4
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 27.35,
          "priceAvg30d": 21.32
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.38,
          "priceAvg30d": 17.82
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.36,
          "priceAvg30d": 17.68
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.25,
          "priceAvg30d": 22.38
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.73,
          "priceAvg30d": 23.94
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.73,
          "priceAvg30d": 24.42
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.63,
          "priceAvg30d": 26.74
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 24.64,
          "priceAvg30d": 27.83
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.36,
          "priceAvg30d": 30.4
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.38,
          "priceAvg30d": 30.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.63,
          "priceAvg30d": 31.91
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 21.43,
          "priceAvg30d": 31.88
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 19.74,
          "priceAvg30d": 32.0
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 14.66,
          "priceAvg30d": 31.71
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.49,
          "priceAvg30d": 31.46
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 19.74,
          "priceAvg30d": 31.44
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.49,
          "priceAvg30d": 30.73
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.5,
          "priceAvg30d": 31.54
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.74,
          "priceAvg30d": 30.55
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.38,
          "priceAvg30d": 30.96
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.51,
          "priceAvg30d": 29.31
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.51,
          "priceAvg30d": 29.24
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.83,
          "priceAvg30d": 25.92
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.74,
          "priceAvg30d": 25.13
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.89,
          "priceAvg30d": 20.05
        }
      ],
      "avg": 22.04,
      "max": 30.69,
      "maxBlock": 18,
      "min": 9.89,
      "minBlock": 48,
      "spread3h": 11.44,
      "spreadLowAvg": 13.7,
      "spreadHighAvg": 25.14,
      "avg30d": 25.94,
      "spread30dAvg": 13.46,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.49,
          "priceAvg30d": 21.18
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.74,
          "priceAvg30d": 20.07
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 19.53
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 19.64
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.74,
          "priceAvg30d": 20.32
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.49,
          "priceAvg30d": 21.82
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.49,
          "priceAvg30d": 22.88
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.49,
          "priceAvg30d": 24.14
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.49,
          "priceAvg30d": 24.23
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.74,
          "priceAvg30d": 24.45
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.74,
          "priceAvg30d": 24.32
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.74,
          "priceAvg30d": 24.25
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.74,
          "priceAvg30d": 25.72
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.74,
          "priceAvg30d": 27.39
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.74,
          "priceAvg30d": 28.46
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.29,
          "priceAvg30d": 27.18
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 13.29,
          "priceAvg30d": 26.91
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.95,
          "priceAvg30d": 24.29
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.08,
          "priceAvg30d": 20.5
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 16.69,
          "priceAvg30d": 16.68
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.91,
          "priceAvg30d": 14.84
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.29,
          "priceAvg30d": 13.52
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.74,
          "priceAvg30d": 13.12
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.74,
          "priceAvg30d": 13.53
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.74,
          "priceAvg30d": 11.38
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.49,
          "priceAvg30d": 11.32
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.74,
          "priceAvg30d": 14.43
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.29,
          "priceAvg30d": 16.44
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.74,
          "priceAvg30d": 17.14
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.74,
          "priceAvg30d": 19.45
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.74,
          "priceAvg30d": 22.81
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.74,
          "priceAvg30d": 26.81
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 11.29,
          "priceAvg30d": 29.16
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 13.11,
          "priceAvg30d": 30.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 13.29,
          "priceAvg30d": 31.1
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 13.29,
          "priceAvg30d": 31.11
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 13.11,
          "priceAvg30d": 30.43
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 11.29,
          "priceAvg30d": 30.27
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 11.29,
          "priceAvg30d": 30.05
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 11.29,
          "priceAvg30d": 29.5
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 11.29,
          "priceAvg30d": 29.8
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.74,
          "priceAvg30d": 28.85
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 11.29,
          "priceAvg30d": 29.06
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.74,
          "priceAvg30d": 27.56
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.74,
          "priceAvg30d": 27.71
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 24.97
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.74,
          "priceAvg30d": 24.37
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.89,
          "priceAvg30d": 19.85
        }
      ],
      "avg": 11.48,
      "max": 18.08,
      "maxBlock": 19,
      "min": 9.89,
      "minBlock": 48,
      "spread3h": 3.01,
      "spreadLowAvg": 10.56,
      "spreadHighAvg": 13.57,
      "avg30d": 23.2,
      "spread30dAvg": 16.83,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.49,
          "priceAvg30d": 20.52
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.74,
          "priceAvg30d": 19.26
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 18.81
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 18.99
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.74,
          "priceAvg30d": 19.71
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.49,
          "priceAvg30d": 21.11
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.49,
          "priceAvg30d": 22.58
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.49,
          "priceAvg30d": 23.84
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.49,
          "priceAvg30d": 24.09
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.74,
          "priceAvg30d": 24.33
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.74,
          "priceAvg30d": 24.05
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.74,
          "priceAvg30d": 23.8
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.74,
          "priceAvg30d": 24.52
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.74,
          "priceAvg30d": 26.7
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.74,
          "priceAvg30d": 27.71
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.29,
          "priceAvg30d": 26.52
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 13.29,
          "priceAvg30d": 26.07
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.95,
          "priceAvg30d": 23.41
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.08,
          "priceAvg30d": 18.72
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 16.69,
          "priceAvg30d": 13.7
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.91,
          "priceAvg30d": 12.5
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.29,
          "priceAvg30d": 10.55
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.74,
          "priceAvg30d": 10.59
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.74,
          "priceAvg30d": 10.17
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.74,
          "priceAvg30d": 8.64
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.49,
          "priceAvg30d": 8.69
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.74,
          "priceAvg30d": 12.27
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.29,
          "priceAvg30d": 13.6
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.74,
          "priceAvg30d": 14.62
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.74,
          "priceAvg30d": 17.22
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.74,
          "priceAvg30d": 20.06
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.74,
          "priceAvg30d": 25.72
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 11.29,
          "priceAvg30d": 28.96
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 13.11,
          "priceAvg30d": 30.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 13.29,
          "priceAvg30d": 31.1
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 13.29,
          "priceAvg30d": 31.11
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 13.11,
          "priceAvg30d": 30.43
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 11.29,
          "priceAvg30d": 30.27
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 11.29,
          "priceAvg30d": 30.05
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 11.29,
          "priceAvg30d": 29.48
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 11.29,
          "priceAvg30d": 29.46
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.74,
          "priceAvg30d": 28.71
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 11.29,
          "priceAvg30d": 28.69
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.74,
          "priceAvg30d": 27.31
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.74,
          "priceAvg30d": 27.18
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 24.03
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.74,
          "priceAvg30d": 23.57
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.89,
          "priceAvg30d": 19.71
        }
      ],
      "avg": 11.48,
      "max": 18.08,
      "maxBlock": 19,
      "min": 9.89,
      "minBlock": 48,
      "spread3h": 3.01,
      "spreadLowAvg": 10.56,
      "spreadHighAvg": 13.57,
      "avg30d": 22.17,
      "spread30dAvg": 19.02,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.49,
          "priceAvg30d": 20.86
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.74,
          "priceAvg30d": 19.78
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 19.13
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 19.19
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.74,
          "priceAvg30d": 19.92
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.49,
          "priceAvg30d": 21.37
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.49,
          "priceAvg30d": 22.33
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.49,
          "priceAvg30d": 23.52
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.49,
          "priceAvg30d": 23.98
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.74,
          "priceAvg30d": 24.23
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.74,
          "priceAvg30d": 24.23
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.74,
          "priceAvg30d": 24.22
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.74,
          "priceAvg30d": 25.7
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.74,
          "priceAvg30d": 27.3
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.74,
          "priceAvg30d": 28.29
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.29,
          "priceAvg30d": 27.18
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 13.29,
          "priceAvg30d": 26.7
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.95,
          "priceAvg30d": 23.81
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.08,
          "priceAvg30d": 20.17
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 16.69,
          "priceAvg30d": 16.42
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.91,
          "priceAvg30d": 14.84
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.29,
          "priceAvg30d": 13.24
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.74,
          "priceAvg30d": 12.82
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.74,
          "priceAvg30d": 13.19
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.74,
          "priceAvg30d": 11.09
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.49,
          "priceAvg30d": 11.05
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.74,
          "priceAvg30d": 14.23
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.29,
          "priceAvg30d": 15.74
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.74,
          "priceAvg30d": 16.59
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.74,
          "priceAvg30d": 19.13
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.74,
          "priceAvg30d": 22.42
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.74,
          "priceAvg30d": 26.8
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 11.29,
          "priceAvg30d": 29.16
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 13.11,
          "priceAvg30d": 30.9
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 13.29,
          "priceAvg30d": 31.1
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 13.29,
          "priceAvg30d": 31.11
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 13.11,
          "priceAvg30d": 30.43
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 11.29,
          "priceAvg30d": 30.27
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 11.29,
          "priceAvg30d": 30.05
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 11.29,
          "priceAvg30d": 29.5
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 11.29,
          "priceAvg30d": 29.8
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.74,
          "priceAvg30d": 28.85
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 11.29,
          "priceAvg30d": 29.05
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 10.74,
          "priceAvg30d": 27.47
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.74,
          "priceAvg30d": 27.71
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 24.85
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.74,
          "priceAvg30d": 23.96
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.89,
          "priceAvg30d": 19.56
        }
      ],
      "avg": 11.48,
      "max": 18.08,
      "maxBlock": 19,
      "min": 9.89,
      "minBlock": 48,
      "spread3h": 3.01,
      "spreadLowAvg": 10.56,
      "spreadHighAvg": 13.57,
      "avg30d": 22.98,
      "spread30dAvg": 17.4,
      "historyDays": 30
    }
  }
};
