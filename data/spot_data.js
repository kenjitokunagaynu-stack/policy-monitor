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
  "targetDate": "2026-12-11",
  "fetchedAt": "2026-12-11T21:49:35+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 23.41,
        "priceAvg30d": 26.52
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 23.31,
        "priceAvg30d": 25.87
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 23.15,
        "priceAvg30d": 25.63
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 23.2,
        "priceAvg30d": 25.83
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 23.55,
        "priceAvg30d": 25.99
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 23.63,
        "priceAvg30d": 27.02
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 23.55,
        "priceAvg30d": 27.4
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 23.63,
        "priceAvg30d": 27.74
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 23.89,
        "priceAvg30d": 28.06
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 23.99,
        "priceAvg30d": 28.33
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 24.01,
        "priceAvg30d": 28.82
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 24.25,
        "priceAvg30d": 29.22
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 24.6,
        "priceAvg30d": 31.09
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 25.59,
        "priceAvg30d": 32.28
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 25.95,
        "priceAvg30d": 32.23
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 26.16,
        "priceAvg30d": 31.07
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 26.0,
        "priceAvg30d": 30.22
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 26.28,
        "priceAvg30d": 29.0
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 25.05,
        "priceAvg30d": 26.27
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 24.25,
        "priceAvg30d": 22.79
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 23.0,
        "priceAvg30d": 21.13
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 20.15,
        "priceAvg30d": 19.93
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 18.82,
        "priceAvg30d": 19.23
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 16.0,
        "priceAvg30d": 18.38
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 12.36,
        "priceAvg30d": 16.63
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 12.41,
        "priceAvg30d": 16.91
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 19.91,
        "priceAvg30d": 20.82
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 22.55,
        "priceAvg30d": 22.86
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 24.17,
        "priceAvg30d": 24.55
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 24.72,
        "priceAvg30d": 27.56
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 25.7,
        "priceAvg30d": 30.47
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 27.91,
        "priceAvg30d": 33.51
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 28.54,
        "priceAvg30d": 35.75
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 28.6,
        "priceAvg30d": 36.85
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 27.19,
        "priceAvg30d": 36.93
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 26.66,
        "priceAvg30d": 36.54
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 26.95,
        "priceAvg30d": 36.07
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 26.97,
        "priceAvg30d": 35.68
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 26.48,
        "priceAvg30d": 35.11
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 26.48,
        "priceAvg30d": 34.25
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 26.5,
        "priceAvg30d": 34.01
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 26.28,
        "priceAvg30d": 33.48
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 25.99,
        "priceAvg30d": 33.21
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 25.27,
        "priceAvg30d": 31.86
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 24.88,
        "priceAvg30d": 31.99
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 24.31,
        "priceAvg30d": 30.05
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 24.08,
        "priceAvg30d": 29.6
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 23.08,
        "priceAvg30d": 26.85
      }
    ],
    "avg": 24.03,
    "max": 28.6,
    "maxBlock": 34,
    "min": 12.36,
    "minBlock": 25,
    "spread3h": 8.85,
    "spreadLowAvg": 18.31,
    "spreadHighAvg": 27.16,
    "avg30d": 28.58,
    "spread30dAvg": 17.38,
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
          "price": 50.0,
          "priceAvg30d": 29.09
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.34,
          "priceAvg30d": 24.43
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.35,
          "priceAvg30d": 24.33
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 26.01,
          "priceAvg30d": 24.82
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 27.27,
          "priceAvg30d": 25.38
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 27.55,
          "priceAvg30d": 25.91
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.52,
          "priceAvg30d": 26.76
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.3,
          "priceAvg30d": 27.16
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.34,
          "priceAvg30d": 27.2
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.2,
          "priceAvg30d": 27.68
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 48.76,
          "priceAvg30d": 28.06
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 50.0,
          "priceAvg30d": 28.93
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.62,
          "priceAvg30d": 30.97
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 31.18,
          "priceAvg30d": 32.78
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 31.09,
          "priceAvg30d": 29.49
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.87,
          "priceAvg30d": 28.08
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 33.3,
          "priceAvg30d": 26.34
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 35.5,
          "priceAvg30d": 24.92
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.22,
          "priceAvg30d": 23.2
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 27.95,
          "priceAvg30d": 20.51
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 26.98,
          "priceAvg30d": 18.64
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 26.94,
          "priceAvg30d": 18.21
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.17,
          "priceAvg30d": 19.77
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.75,
          "priceAvg30d": 18.21
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 22.78,
          "priceAvg30d": 17.79
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 22.75,
          "priceAvg30d": 17.11
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.22,
          "priceAvg30d": 21.62
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 40.0,
          "priceAvg30d": 24.98
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 41.03,
          "priceAvg30d": 26.79
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 50.01,
          "priceAvg30d": 29.91
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 40.0,
          "priceAvg30d": 31.98
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 50.0,
          "priceAvg30d": 37.71
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 59.45,
          "priceAvg30d": 38.38
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 53.51,
          "priceAvg30d": 38.44
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 50.01,
          "priceAvg30d": 38.32
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 50.0,
          "priceAvg30d": 36.96
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 39.9,
          "priceAvg30d": 36.59
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.12,
          "priceAvg30d": 35.08
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 36.12,
          "priceAvg30d": 34.09
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 36.12,
          "priceAvg30d": 32.43
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.12,
          "priceAvg30d": 32.18
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.01,
          "priceAvg30d": 31.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.4,
          "priceAvg30d": 31.4
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.6,
          "priceAvg30d": 29.09
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.02,
          "priceAvg30d": 28.9
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 50.0,
          "priceAvg30d": 26.6
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 30.0,
          "priceAvg30d": 27.61
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.73,
          "priceAvg30d": 23.8
        }
      ],
      "avg": 34.42,
      "max": 59.45,
      "maxBlock": 33,
      "min": 22.75,
      "minBlock": 26,
      "spread3h": 18.76,
      "spreadLowAvg": 30.16,
      "spreadHighAvg": 48.92,
      "avg30d": 27.92,
      "spread30dAvg": 16.63,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.51,
          "priceAvg30d": 26.37
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.8,
          "priceAvg30d": 23.47
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.22,
          "priceAvg30d": 23.64
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.22,
          "priceAvg30d": 23.84
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.22,
          "priceAvg30d": 24.88
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 25.28,
          "priceAvg30d": 25.84
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.18,
          "priceAvg30d": 26.63
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.88,
          "priceAvg30d": 27.32
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.88,
          "priceAvg30d": 27.43
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.99,
          "priceAvg30d": 27.75
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.22,
          "priceAvg30d": 28.41
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.85,
          "priceAvg30d": 29.2
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.62,
          "priceAvg30d": 30.36
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 31.18,
          "priceAvg30d": 31.66
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 31.09,
          "priceAvg30d": 28.93
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.87,
          "priceAvg30d": 26.13
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 33.3,
          "priceAvg30d": 25.14
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 35.5,
          "priceAvg30d": 23.62
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.22,
          "priceAvg30d": 21.42
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 27.95,
          "priceAvg30d": 18.84
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 26.98,
          "priceAvg30d": 16.84
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 26.94,
          "priceAvg30d": 15.55
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.17,
          "priceAvg30d": 14.74
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.75,
          "priceAvg30d": 14.65
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 22.78,
          "priceAvg30d": 14.28
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 20.32,
          "priceAvg30d": 14.52
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.22,
          "priceAvg30d": 17.36
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.56,
          "priceAvg30d": 20.38
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.88,
          "priceAvg30d": 22.6
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 28.27,
          "priceAvg30d": 27.54
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 36.12,
          "priceAvg30d": 29.96
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 36.12,
          "priceAvg30d": 33.93
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 36.12,
          "priceAvg30d": 35.68
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 36.12,
          "priceAvg30d": 36.46
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.12,
          "priceAvg30d": 36.35
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.12,
          "priceAvg30d": 35.98
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.12,
          "priceAvg30d": 35.44
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.12,
          "priceAvg30d": 34.66
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 36.12,
          "priceAvg30d": 34.23
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 36.12,
          "priceAvg30d": 32.91
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.12,
          "priceAvg30d": 32.38
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.01,
          "priceAvg30d": 31.61
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.4,
          "priceAvg30d": 31.21
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.6,
          "priceAvg30d": 30.4
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.02,
          "priceAvg30d": 29.25
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.2,
          "priceAvg30d": 27.57
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.22,
          "priceAvg30d": 26.63
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.73,
          "priceAvg30d": 24.34
        }
      ],
      "avg": 29.01,
      "max": 36.12,
      "maxBlock": 31,
      "min": 20.32,
      "minBlock": 26,
      "spread3h": 6.12,
      "spreadLowAvg": 25.39,
      "spreadHighAvg": 31.51,
      "avg30d": 26.63,
      "spread30dAvg": 18.62,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 25.51,
          "priceAvg30d": 28.28
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.35,
          "priceAvg30d": 28.14
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.35,
          "priceAvg30d": 27.79
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.35,
          "priceAvg30d": 27.66
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.35,
          "priceAvg30d": 27.51
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 25.28,
          "priceAvg30d": 27.64
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.18,
          "priceAvg30d": 27.78
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.88,
          "priceAvg30d": 27.89
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.88,
          "priceAvg30d": 28.07
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.99,
          "priceAvg30d": 28.39
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.22,
          "priceAvg30d": 28.85
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.85,
          "priceAvg30d": 29.86
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.62,
          "priceAvg30d": 31.89
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 31.18,
          "priceAvg30d": 33.44
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 31.09,
          "priceAvg30d": 33.47
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.87,
          "priceAvg30d": 32.75
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 33.3,
          "priceAvg30d": 30.74
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 35.5,
          "priceAvg30d": 29.83
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.22,
          "priceAvg30d": 29.47
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 27.95,
          "priceAvg30d": 27.28
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 26.98,
          "priceAvg30d": 26.28
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 26.94,
          "priceAvg30d": 24.99
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.17,
          "priceAvg30d": 24.07
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.75,
          "priceAvg30d": 23.3
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 25.19,
          "priceAvg30d": 21.91
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 25.18,
          "priceAvg30d": 22.55
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.63,
          "priceAvg30d": 25.7
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.02,
          "priceAvg30d": 27.75
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.88,
          "priceAvg30d": 28.69
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 28.27,
          "priceAvg30d": 30.24
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 36.12,
          "priceAvg30d": 32.33
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 36.12,
          "priceAvg30d": 36.3
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 36.12,
          "priceAvg30d": 37.19
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 36.12,
          "priceAvg30d": 38.17
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.12,
          "priceAvg30d": 38.03
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 36.12,
          "priceAvg30d": 37.37
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 36.12,
          "priceAvg30d": 36.64
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 36.12,
          "priceAvg30d": 36.49
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 36.12,
          "priceAvg30d": 36.2
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 36.12,
          "priceAvg30d": 35.6
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 36.12,
          "priceAvg30d": 35.26
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 33.01,
          "priceAvg30d": 34.58
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.4,
          "priceAvg30d": 33.84
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.6,
          "priceAvg30d": 33.11
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.02,
          "priceAvg30d": 34.19
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.2,
          "priceAvg30d": 32.05
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.55,
          "priceAvg30d": 30.93
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.73,
          "priceAvg30d": 29.0
        }
      ],
      "avg": 29.25,
      "max": 36.12,
      "maxBlock": 31,
      "min": 24.73,
      "minBlock": 48,
      "spread3h": 6.45,
      "spreadLowAvg": 25.14,
      "spreadHighAvg": 31.59,
      "avg30d": 30.61,
      "spread30dAvg": 13.62,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.15,
          "priceAvg30d": 28.29
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.15,
          "priceAvg30d": 28.45
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.54,
          "priceAvg30d": 28.43
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.53,
          "priceAvg30d": 28.4
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.63,
          "priceAvg30d": 28.65
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.8,
          "priceAvg30d": 29.03
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.99,
          "priceAvg30d": 29.53
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.03,
          "priceAvg30d": 29.84
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.0,
          "priceAvg30d": 29.98
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.0,
          "priceAvg30d": 30.15
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.16,
          "priceAvg30d": 30.36
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.02,
          "priceAvg30d": 30.82
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.31,
          "priceAvg30d": 32.14
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.29,
          "priceAvg30d": 33.55
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.76,
          "priceAvg30d": 34.14
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 27.98,
          "priceAvg30d": 33.34
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 28.6,
          "priceAvg30d": 32.61
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 28.62,
          "priceAvg30d": 31.21
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 28.3,
          "priceAvg30d": 30.13
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 27.95,
          "priceAvg30d": 26.96
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 26.01,
          "priceAvg30d": 25.99
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.08,
          "priceAvg30d": 25.22
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.89,
          "priceAvg30d": 25.01
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 23.53,
          "priceAvg30d": 24.26
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 20.15,
          "priceAvg30d": 21.9
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 20.15,
          "priceAvg30d": 22.58
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 23.9,
          "priceAvg30d": 25.48
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.81,
          "priceAvg30d": 27.42
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.88,
          "priceAvg30d": 28.53
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 27.22,
          "priceAvg30d": 30.85
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 28.01,
          "priceAvg30d": 33.15
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 28.61,
          "priceAvg30d": 35.84
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.52,
          "priceAvg30d": 37.63
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 29.99,
          "priceAvg30d": 38.38
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 28.6,
          "priceAvg30d": 38.4
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.62,
          "priceAvg30d": 38.28
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 28.62,
          "priceAvg30d": 37.55
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.0,
          "priceAvg30d": 37.36
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 28.6,
          "priceAvg30d": 36.71
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.0,
          "priceAvg30d": 35.99
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.94,
          "priceAvg30d": 35.87
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 29.94,
          "priceAvg30d": 35.65
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.46,
          "priceAvg30d": 35.3
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.6,
          "priceAvg30d": 34.42
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.02,
          "priceAvg30d": 34.54
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.2,
          "priceAvg30d": 32.18
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.55,
          "priceAvg30d": 31.5
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.73,
          "priceAvg30d": 29.62
        }
      ],
      "avg": 26.01,
      "max": 30.52,
      "maxBlock": 33,
      "min": 20.15,
      "minBlock": 1,
      "spread3h": 4.75,
      "spreadLowAvg": 23.76,
      "spreadHighAvg": 28.51,
      "avg30d": 31.28,
      "spread30dAvg": 13.98,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.15,
          "priceAvg30d": 22.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.15,
          "priceAvg30d": 22.08
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 12.0,
          "priceAvg30d": 21.34
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.87,
          "priceAvg30d": 21.38
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.0,
          "priceAvg30d": 23.12
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.8,
          "priceAvg30d": 24.98
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.99,
          "priceAvg30d": 26.24
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.03,
          "priceAvg30d": 27.16
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.0,
          "priceAvg30d": 27.7
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.0,
          "priceAvg30d": 27.79
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.16,
          "priceAvg30d": 27.53
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.2,
          "priceAvg30d": 27.45
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.99,
          "priceAvg30d": 28.89
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.2,
          "priceAvg30d": 29.83
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.0,
          "priceAvg30d": 30.6
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.55,
          "priceAvg30d": 29.19
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 15.09,
          "priceAvg30d": 29.09
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.09,
          "priceAvg30d": 27.86
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.64,
          "priceAvg30d": 27.42
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 8.82,
          "priceAvg30d": 24.7
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 8.51,
          "priceAvg30d": 22.88
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 8.51,
          "priceAvg30d": 21.97
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.14,
          "priceAvg30d": 22.31
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.98,
          "priceAvg30d": 22.32
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.8,
          "priceAvg30d": 18.1
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.8,
          "priceAvg30d": 18.34
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 12.52,
          "priceAvg30d": 23.06
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.32,
          "priceAvg30d": 24.28
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 12.52,
          "priceAvg30d": 24.98
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 12.52,
          "priceAvg30d": 27.62
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 12.52,
          "priceAvg30d": 28.89
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.53,
          "priceAvg30d": 31.26
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 17.53,
          "priceAvg30d": 32.6
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 17.53,
          "priceAvg30d": 34.64
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.72,
          "priceAvg30d": 34.96
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 15.72,
          "priceAvg30d": 35.04
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 15.72,
          "priceAvg30d": 34.2
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.71,
          "priceAvg30d": 33.74
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.99,
          "priceAvg30d": 32.96
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.69,
          "priceAvg30d": 31.69
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 15.99,
          "priceAvg30d": 32.98
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.99,
          "priceAvg30d": 31.38
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.53,
          "priceAvg30d": 31.77
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.53,
          "priceAvg30d": 29.76
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 17.53,
          "priceAvg30d": 30.2
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.69,
          "priceAvg30d": 27.48
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 16.69,
          "priceAvg30d": 26.67
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 21.63
        }
      ],
      "avg": 16.32,
      "max": 24.16,
      "maxBlock": 11,
      "min": 8.51,
      "minBlock": 21,
      "spread3h": 13.21,
      "spreadLowAvg": 10.36,
      "spreadHighAvg": 23.57,
      "avg30d": 27.39,
      "spread30dAvg": 13.98,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.15,
          "priceAvg30d": 22.73
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.15,
          "priceAvg30d": 22.08
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 12.0,
          "priceAvg30d": 21.34
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.87,
          "priceAvg30d": 21.37
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.0,
          "priceAvg30d": 22.38
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.8,
          "priceAvg30d": 24.4
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.99,
          "priceAvg30d": 25.4
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.03,
          "priceAvg30d": 26.43
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.0,
          "priceAvg30d": 26.76
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.0,
          "priceAvg30d": 26.91
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.16,
          "priceAvg30d": 26.34
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.2,
          "priceAvg30d": 26.12
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.99,
          "priceAvg30d": 27.74
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.2,
          "priceAvg30d": 29.5
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.0,
          "priceAvg30d": 30.23
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.55,
          "priceAvg30d": 28.96
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 15.09,
          "priceAvg30d": 29.09
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.09,
          "priceAvg30d": 27.86
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.64,
          "priceAvg30d": 27.42
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 8.82,
          "priceAvg30d": 24.7
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 8.51,
          "priceAvg30d": 22.8
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 8.51,
          "priceAvg30d": 21.86
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.14,
          "priceAvg30d": 22.31
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.98,
          "priceAvg30d": 22.37
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.8,
          "priceAvg30d": 18.1
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.8,
          "priceAvg30d": 18.34
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 12.52,
          "priceAvg30d": 23.06
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.32,
          "priceAvg30d": 24.18
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 12.52,
          "priceAvg30d": 24.92
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 12.52,
          "priceAvg30d": 27.62
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 12.52,
          "priceAvg30d": 28.88
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.53,
          "priceAvg30d": 31.26
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 17.53,
          "priceAvg30d": 32.6
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 17.53,
          "priceAvg30d": 34.64
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.72,
          "priceAvg30d": 34.96
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 15.72,
          "priceAvg30d": 35.03
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 15.72,
          "priceAvg30d": 34.19
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.71,
          "priceAvg30d": 33.72
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.99,
          "priceAvg30d": 32.95
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.69,
          "priceAvg30d": 31.69
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 15.99,
          "priceAvg30d": 32.98
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.99,
          "priceAvg30d": 31.38
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.53,
          "priceAvg30d": 31.77
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.53,
          "priceAvg30d": 29.76
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 17.53,
          "priceAvg30d": 29.9
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.69,
          "priceAvg30d": 27.22
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 16.69,
          "priceAvg30d": 26.67
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 21.63
        }
      ],
      "avg": 16.32,
      "max": 24.16,
      "maxBlock": 11,
      "min": 8.51,
      "minBlock": 21,
      "spread3h": 13.21,
      "spreadLowAvg": 10.36,
      "spreadHighAvg": 23.57,
      "avg30d": 27.18,
      "spread30dAvg": 13.73,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 13.29,
          "priceAvg30d": 22.5
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 21.37
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 12.0,
          "priceAvg30d": 20.98
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.87,
          "priceAvg30d": 21.19
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.0,
          "priceAvg30d": 22.04
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 17.53,
          "priceAvg30d": 24.2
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
          "price": 23.2,
          "priceAvg30d": 26.24
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.2,
          "priceAvg30d": 26.49
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.2,
          "priceAvg30d": 26.81
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.16,
          "priceAvg30d": 26.34
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.2,
          "priceAvg30d": 26.12
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.99,
          "priceAvg30d": 27.59
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.2,
          "priceAvg30d": 29.5
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.0,
          "priceAvg30d": 30.23
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.2,
          "priceAvg30d": 28.25
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 15.09,
          "priceAvg30d": 27.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.09,
          "priceAvg30d": 24.53
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.64,
          "priceAvg30d": 20.94
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 8.82,
          "priceAvg30d": 17.25
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 8.51,
          "priceAvg30d": 15.55
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 8.51,
          "priceAvg30d": 14.07
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.14,
          "priceAvg30d": 13.69
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.98,
          "priceAvg30d": 14.07
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.8,
          "priceAvg30d": 11.15
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.8,
          "priceAvg30d": 11.45
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.37,
          "priceAvg30d": 15.0
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.32,
          "priceAvg30d": 17.03
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.37,
          "priceAvg30d": 17.69
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.81,
          "priceAvg30d": 20.22
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 12.52,
          "priceAvg30d": 23.37
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.53,
          "priceAvg30d": 28.17
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 17.53,
          "priceAvg30d": 31.37
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 17.53,
          "priceAvg30d": 34.39
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.72,
          "priceAvg30d": 34.96
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 15.72,
          "priceAvg30d": 34.88
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 15.72,
          "priceAvg30d": 34.05
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.71,
          "priceAvg30d": 33.59
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.99,
          "priceAvg30d": 32.86
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.69,
          "priceAvg30d": 31.69
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 15.99,
          "priceAvg30d": 32.56
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.99,
          "priceAvg30d": 31.0
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.53,
          "priceAvg30d": 31.35
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.53,
          "priceAvg30d": 29.47
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 17.53,
          "priceAvg30d": 29.66
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.69,
          "priceAvg30d": 26.75
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 16.69,
          "priceAvg30d": 26.21
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 21.44
        }
      ],
      "avg": 15.67,
      "max": 24.16,
      "maxBlock": 11,
      "min": 8.51,
      "minBlock": 21,
      "spread3h": 12.8,
      "spreadLowAvg": 10.36,
      "spreadHighAvg": 23.17,
      "avg30d": 24.85,
      "spread30dAvg": 19.42,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 13.29,
          "priceAvg30d": 21.86
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 20.58
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 12.0,
          "priceAvg30d": 20.29
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.87,
          "priceAvg30d": 20.53
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.0,
          "priceAvg30d": 21.43
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 17.53,
          "priceAvg30d": 23.48
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.0,
          "priceAvg30d": 24.91
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.2,
          "priceAvg30d": 25.95
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.2,
          "priceAvg30d": 26.35
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.2,
          "priceAvg30d": 26.68
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.16,
          "priceAvg30d": 26.07
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.2,
          "priceAvg30d": 25.67
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.99,
          "priceAvg30d": 26.5
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.2,
          "priceAvg30d": 29.0
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.0,
          "priceAvg30d": 29.71
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.2,
          "priceAvg30d": 27.91
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 15.09,
          "priceAvg30d": 26.76
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.09,
          "priceAvg30d": 23.97
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.64,
          "priceAvg30d": 19.45
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 8.82,
          "priceAvg30d": 14.3
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 8.51,
          "priceAvg30d": 13.08
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 8.51,
          "priceAvg30d": 11.03
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.14,
          "priceAvg30d": 11.11
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.98,
          "priceAvg30d": 10.6
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.8,
          "priceAvg30d": 8.4
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.8,
          "priceAvg30d": 8.89
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.37,
          "priceAvg30d": 12.84
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.32,
          "priceAvg30d": 14.14
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.37,
          "priceAvg30d": 15.25
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.81,
          "priceAvg30d": 18.08
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 12.52,
          "priceAvg30d": 21.27
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.53,
          "priceAvg30d": 27.38
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 17.53,
          "priceAvg30d": 31.17
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 17.53,
          "priceAvg30d": 34.39
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.72,
          "priceAvg30d": 34.96
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 15.72,
          "priceAvg30d": 34.88
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 15.72,
          "priceAvg30d": 34.05
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.71,
          "priceAvg30d": 33.59
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.99,
          "priceAvg30d": 32.86
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.69,
          "priceAvg30d": 31.68
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 15.99,
          "priceAvg30d": 32.22
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.99,
          "priceAvg30d": 30.86
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.53,
          "priceAvg30d": 30.97
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.53,
          "priceAvg30d": 29.22
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 17.53,
          "priceAvg30d": 29.3
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.69,
          "priceAvg30d": 26.03
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 16.69,
          "priceAvg30d": 25.53
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 21.4
        }
      ],
      "avg": 15.67,
      "max": 24.16,
      "maxBlock": 11,
      "min": 8.51,
      "minBlock": 21,
      "spread3h": 12.8,
      "spreadLowAvg": 10.36,
      "spreadHighAvg": 23.17,
      "avg30d": 23.89,
      "spread30dAvg": 21.75,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 13.29,
          "priceAvg30d": 21.7
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 20.55
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 12.0,
          "priceAvg30d": 19.99
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.87,
          "priceAvg30d": 20.06
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.0,
          "priceAvg30d": 21.02
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 17.53,
          "priceAvg30d": 23.13
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.0,
          "priceAvg30d": 24.4
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.2,
          "priceAvg30d": 25.63
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.2,
          "priceAvg30d": 26.24
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.2,
          "priceAvg30d": 26.59
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.16,
          "priceAvg30d": 26.26
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.2,
          "priceAvg30d": 26.08
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.99,
          "priceAvg30d": 27.55
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.2,
          "priceAvg30d": 29.09
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.0,
          "priceAvg30d": 29.66
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.2,
          "priceAvg30d": 27.89
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 15.09,
          "priceAvg30d": 26.96
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.09,
          "priceAvg30d": 23.97
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.64,
          "priceAvg30d": 19.96
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 8.82,
          "priceAvg30d": 16.5
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 8.51,
          "priceAvg30d": 14.97
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 8.51,
          "priceAvg30d": 13.18
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.14,
          "priceAvg30d": 12.57
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 9.98,
          "priceAvg30d": 12.85
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.8,
          "priceAvg30d": 10.28
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.8,
          "priceAvg30d": 10.32
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.37,
          "priceAvg30d": 14.19
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.32,
          "priceAvg30d": 16.05
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.37,
          "priceAvg30d": 16.83
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.81,
          "priceAvg30d": 19.51
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 12.52,
          "priceAvg30d": 22.73
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.53,
          "priceAvg30d": 27.61
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 17.53,
          "priceAvg30d": 31.37
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 17.53,
          "priceAvg30d": 34.39
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.72,
          "priceAvg30d": 34.79
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 15.72,
          "priceAvg30d": 34.88
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 15.72,
          "priceAvg30d": 34.05
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 15.71,
          "priceAvg30d": 33.59
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 15.99,
          "priceAvg30d": 32.86
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.69,
          "priceAvg30d": 31.69
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 15.99,
          "priceAvg30d": 32.56
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.99,
          "priceAvg30d": 31.0
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.53,
          "priceAvg30d": 31.25
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.53,
          "priceAvg30d": 29.14
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 17.53,
          "priceAvg30d": 29.35
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 16.69,
          "priceAvg30d": 26.38
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 16.69,
          "priceAvg30d": 25.19
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.38,
          "priceAvg30d": 20.77
        }
      ],
      "avg": 15.67,
      "max": 24.16,
      "maxBlock": 11,
      "min": 8.51,
      "minBlock": 21,
      "spread3h": 12.8,
      "spreadLowAvg": 10.36,
      "spreadHighAvg": 23.17,
      "avg30d": 24.32,
      "spread30dAvg": 20.28,
      "historyDays": 30
    }
  }
};
