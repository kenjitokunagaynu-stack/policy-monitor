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
  "targetDate": "2026-12-12",
  "fetchedAt": "2026-12-12T21:58:26+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 22.71,
        "priceAvg30d": 26.24
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 22.86,
        "priceAvg30d": 25.58
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 22.52,
        "priceAvg30d": 25.34
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 22.15,
        "priceAvg30d": 25.54
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 22.52,
        "priceAvg30d": 25.7
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 22.8,
        "priceAvg30d": 26.7
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 23.02,
        "priceAvg30d": 27.08
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 23.04,
        "priceAvg30d": 27.4
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 22.86,
        "priceAvg30d": 27.73
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 22.97,
        "priceAvg30d": 28.01
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 22.69,
        "priceAvg30d": 28.47
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 23.02,
        "priceAvg30d": 28.86
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 23.14,
        "priceAvg30d": 30.71
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 23.44,
        "priceAvg30d": 31.92
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 23.7,
        "priceAvg30d": 31.91
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 23.7,
        "priceAvg30d": 30.8
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 22.52,
        "priceAvg30d": 30.07
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 21.21,
        "priceAvg30d": 28.91
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 15.35,
        "priceAvg30d": 26.35
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 11.56,
        "priceAvg30d": 23.14
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 11.56,
        "priceAvg30d": 21.51
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 11.04,
        "priceAvg30d": 20.27
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 10.4,
        "priceAvg30d": 19.55
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 10.15,
        "priceAvg30d": 18.61
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 10.01,
        "priceAvg30d": 16.88
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 9.24,
        "priceAvg30d": 17.05
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 10.32,
        "priceAvg30d": 21.1
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 10.36,
        "priceAvg30d": 23.13
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 10.32,
        "priceAvg30d": 24.72
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 10.41,
        "priceAvg30d": 27.55
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 20.29,
        "priceAvg30d": 30.28
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 21.34,
        "priceAvg30d": 33.27
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 22.94,
        "priceAvg30d": 35.37
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 23.05,
        "priceAvg30d": 36.37
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 23.42,
        "priceAvg30d": 36.4
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 23.31,
        "priceAvg30d": 36.0
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 23.48,
        "priceAvg30d": 35.55
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 23.48,
        "priceAvg30d": 35.16
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 23.65,
        "priceAvg30d": 34.57
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 23.48,
        "priceAvg30d": 33.71
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 22.87,
        "priceAvg30d": 33.56
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 22.78,
        "priceAvg30d": 33.08
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 22.01,
        "priceAvg30d": 32.81
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 21.16,
        "priceAvg30d": 31.46
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 21.39,
        "priceAvg30d": 31.55
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 20.39,
        "priceAvg30d": 29.69
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 20.71,
        "priceAvg30d": 29.26
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 17.53,
        "priceAvg30d": 26.51
      }
    ],
    "avg": 19.56,
    "max": 23.7,
    "maxBlock": 15,
    "min": 9.24,
    "minBlock": 26,
    "spread3h": 12.58,
    "spreadLowAvg": 10.26,
    "spreadHighAvg": 22.84,
    "avg30d": 28.36,
    "spread30dAvg": 16.72,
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
          "price": 25.94,
          "priceAvg30d": 29.64
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.99,
          "priceAvg30d": 24.09
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.4,
          "priceAvg30d": 24.03
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.86,
          "priceAvg30d": 24.55
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.86,
          "priceAvg30d": 25.15
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 25.31,
          "priceAvg30d": 25.68
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.42,
          "priceAvg30d": 26.54
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 26.37,
          "priceAvg30d": 26.92
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 26.87,
          "priceAvg30d": 26.96
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 26.4,
          "priceAvg30d": 27.43
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.63,
          "priceAvg30d": 28.5
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 26.6,
          "priceAvg30d": 29.4
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.71,
          "priceAvg30d": 30.52
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 30.0,
          "priceAvg30d": 32.48
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.77,
          "priceAvg30d": 29.32
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.75,
          "priceAvg30d": 27.94
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.46,
          "priceAvg30d": 26.38
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.91,
          "priceAvg30d": 25.13
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 25.32,
          "priceAvg30d": 23.2
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.87,
          "priceAvg30d": 20.54
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 24.87,
          "priceAvg30d": 18.87
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.87,
          "priceAvg30d": 18.65
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.87,
          "priceAvg30d": 19.95
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 19.33,
          "priceAvg30d": 18.62
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.5,
          "priceAvg30d": 18.15
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.31,
          "priceAvg30d": 17.4
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.31,
          "priceAvg30d": 21.71
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.87,
          "priceAvg30d": 25.36
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.31,
          "priceAvg30d": 27.08
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.41,
          "priceAvg30d": 30.45
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.87,
          "priceAvg30d": 32.09
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 28.33,
          "priceAvg30d": 37.71
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.88,
          "priceAvg30d": 38.6
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 28.18,
          "priceAvg30d": 38.46
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 28.05,
          "priceAvg30d": 38.17
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.18,
          "priceAvg30d": 37.08
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.84,
          "priceAvg30d": 36.25
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.4,
          "priceAvg30d": 34.77
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.35,
          "priceAvg30d": 33.79
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 26.4,
          "priceAvg30d": 32.13
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 27.16,
          "priceAvg30d": 31.87
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.02,
          "priceAvg30d": 31.32
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.01,
          "priceAvg30d": 30.91
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.8,
          "priceAvg30d": 28.74
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.59,
          "priceAvg30d": 28.28
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.87,
          "priceAvg30d": 26.93
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.87,
          "priceAvg30d": 27.4
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.87,
          "priceAvg30d": 23.47
        }
      ],
      "avg": 26.04,
      "max": 30.0,
      "maxBlock": 14,
      "min": 19.33,
      "minBlock": 24,
      "spread3h": 2.2,
      "spreadLowAvg": 24.62,
      "spreadHighAvg": 26.82,
      "avg30d": 27.89,
      "spread30dAvg": 16.23,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.85,
          "priceAvg30d": 26.1
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.72,
          "priceAvg30d": 23.08
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.72,
          "priceAvg30d": 23.34
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.73,
          "priceAvg30d": 23.54
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.78,
          "priceAvg30d": 24.58
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.7,
          "priceAvg30d": 25.53
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.7,
          "priceAvg30d": 26.34
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.41,
          "priceAvg30d": 27.0
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.41,
          "priceAvg30d": 27.1
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.7,
          "priceAvg30d": 27.43
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.27,
          "priceAvg30d": 28.06
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.22,
          "priceAvg30d": 28.86
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.22,
          "priceAvg30d": 29.91
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.22,
          "priceAvg30d": 31.37
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.22,
          "priceAvg30d": 28.76
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.38,
          "priceAvg30d": 25.99
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.22,
          "priceAvg30d": 25.18
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.99,
          "priceAvg30d": 23.74
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.55,
          "priceAvg30d": 21.42
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 22.8,
          "priceAvg30d": 18.87
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 14.83,
          "priceAvg30d": 17.06
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 12.0,
          "priceAvg30d": 16.0
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.73,
          "priceAvg30d": 15.18
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.73,
          "priceAvg30d": 15.06
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.0,
          "priceAvg30d": 14.64
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.73,
          "priceAvg30d": 14.74
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 17.91,
          "priceAvg30d": 17.44
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.77,
          "priceAvg30d": 20.27
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.78,
          "priceAvg30d": 22.42
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 12.0,
          "priceAvg30d": 27.35
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.94,
          "priceAvg30d": 29.95
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.99,
          "priceAvg30d": 33.7
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.04,
          "priceAvg30d": 35.35
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.23,
          "priceAvg30d": 36.11
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.23,
          "priceAvg30d": 35.98
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.25,
          "priceAvg30d": 35.63
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.23,
          "priceAvg30d": 35.11
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.19,
          "priceAvg30d": 34.35
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.25,
          "priceAvg30d": 33.93
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.23,
          "priceAvg30d": 32.61
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.99,
          "priceAvg30d": 32.08
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.98,
          "priceAvg30d": 31.31
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.09,
          "priceAvg30d": 30.71
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.09,
          "priceAvg30d": 30.05
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.66,
          "priceAvg30d": 28.63
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 19.77,
          "priceAvg30d": 27.11
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 14.11,
          "priceAvg30d": 26.26
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 17.01,
          "priceAvg30d": 24.01
        }
      ],
      "avg": 20.6,
      "max": 24.38,
      "maxBlock": 16,
      "min": 10.72,
      "minBlock": 2,
      "spread3h": 4.4,
      "spreadLowAvg": 19.67,
      "spreadHighAvg": 24.07,
      "avg30d": 26.44,
      "spread30dAvg": 17.89,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.85,
          "priceAvg30d": 28.01
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.21,
          "priceAvg30d": 27.84
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.99,
          "priceAvg30d": 27.49
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.7,
          "priceAvg30d": 27.37
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.85,
          "priceAvg30d": 27.22
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.7,
          "priceAvg30d": 27.33
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.7,
          "priceAvg30d": 27.48
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.41,
          "priceAvg30d": 27.56
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.41,
          "priceAvg30d": 27.75
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.7,
          "priceAvg30d": 28.07
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.27,
          "priceAvg30d": 28.5
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.22,
          "priceAvg30d": 29.52
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.22,
          "priceAvg30d": 31.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.22,
          "priceAvg30d": 33.14
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.22,
          "priceAvg30d": 33.3
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.38,
          "priceAvg30d": 32.61
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.22,
          "priceAvg30d": 30.79
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.99,
          "priceAvg30d": 29.95
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.55,
          "priceAvg30d": 29.42
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 23.27,
          "priceAvg30d": 27.23
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.4,
          "priceAvg30d": 26.29
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.52,
          "priceAvg30d": 25.09
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.51,
          "priceAvg30d": 24.21
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 23.4,
          "priceAvg30d": 23.46
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.25,
          "priceAvg30d": 22.32
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.98,
          "priceAvg30d": 22.89
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.15,
          "priceAvg30d": 25.8
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 21.99,
          "priceAvg30d": 27.65
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.24,
          "priceAvg30d": 28.51
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.18,
          "priceAvg30d": 30.05
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.94,
          "priceAvg30d": 32.31
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.99,
          "priceAvg30d": 36.07
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.04,
          "priceAvg30d": 36.86
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.23,
          "priceAvg30d": 37.82
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.23,
          "priceAvg30d": 37.67
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.25,
          "priceAvg30d": 37.02
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.23,
          "priceAvg30d": 36.31
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.19,
          "priceAvg30d": 36.18
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.25,
          "priceAvg30d": 35.89
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.23,
          "priceAvg30d": 35.29
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.99,
          "priceAvg30d": 34.95
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.98,
          "priceAvg30d": 34.29
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.09,
          "priceAvg30d": 33.34
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.09,
          "priceAvg30d": 32.76
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.66,
          "priceAvg30d": 33.57
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.98,
          "priceAvg30d": 31.59
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 21.98,
          "priceAvg30d": 30.58
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.79,
          "priceAvg30d": 28.68
        }
      ],
      "avg": 23.52,
      "max": 24.38,
      "maxBlock": 16,
      "min": 21.79,
      "minBlock": 48,
      "spread3h": 0.95,
      "spreadLowAvg": 23.12,
      "spreadHighAvg": 24.07,
      "avg30d": 30.41,
      "spread30dAvg": 13.05,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.3,
          "priceAvg30d": 27.84
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.92,
          "priceAvg30d": 27.98
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.23,
          "priceAvg30d": 28.07
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.04,
          "priceAvg30d": 28.05
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.98,
          "priceAvg30d": 28.3
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.29,
          "priceAvg30d": 28.67
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.3,
          "priceAvg30d": 29.19
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.3,
          "priceAvg30d": 29.49
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.41,
          "priceAvg30d": 29.63
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.31,
          "priceAvg30d": 29.8
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.23,
          "priceAvg30d": 29.97
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.66,
          "priceAvg30d": 30.42
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.66,
          "priceAvg30d": 31.75
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.3,
          "priceAvg30d": 33.19
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.59,
          "priceAvg30d": 33.83
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.23,
          "priceAvg30d": 33.11
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 21.81,
          "priceAvg30d": 32.49
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.39,
          "priceAvg30d": 31.1
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 15.55,
          "priceAvg30d": 30.04
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 12.38,
          "priceAvg30d": 27.04
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.91,
          "priceAvg30d": 26.11
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.61,
          "priceAvg30d": 25.28
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.5,
          "priceAvg30d": 25.08
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 3.0,
          "priceAvg30d": 24.35
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 5.01,
          "priceAvg30d": 22.15
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 5.61,
          "priceAvg30d": 22.75
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.3,
          "priceAvg30d": 25.53
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.9,
          "priceAvg30d": 27.31
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 12.38,
          "priceAvg30d": 28.35
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 12.58,
          "priceAvg30d": 30.63
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 20.39,
          "priceAvg30d": 32.86
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 21.93,
          "priceAvg30d": 35.36
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.51,
          "priceAvg30d": 37.22
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 20.0,
          "priceAvg30d": 37.94
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 22.27,
          "priceAvg30d": 37.92
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.48,
          "priceAvg30d": 37.8
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.23,
          "priceAvg30d": 37.06
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.19,
          "priceAvg30d": 36.92
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.25,
          "priceAvg30d": 36.23
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.23,
          "priceAvg30d": 35.55
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.7,
          "priceAvg30d": 35.43
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.16,
          "priceAvg30d": 35.38
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.09,
          "priceAvg30d": 34.98
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.09,
          "priceAvg30d": 34.07
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 22.66,
          "priceAvg30d": 34.17
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.98,
          "priceAvg30d": 31.79
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 21.98,
          "priceAvg30d": 31.15
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.79,
          "priceAvg30d": 29.29
        }
      ],
      "avg": 19.64,
      "max": 24.25,
      "maxBlock": 39,
      "min": 3.0,
      "minBlock": 24,
      "spread3h": 14.51,
      "spreadLowAvg": 9.16,
      "spreadHighAvg": 23.67,
      "avg30d": 31.01,
      "spread30dAvg": 13.45,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 14.65,
          "priceAvg30d": 22.92
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.0,
          "priceAvg30d": 22.34
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.79,
          "priceAvg30d": 21.33
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.79,
          "priceAvg30d": 21.4
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.79,
          "priceAvg30d": 22.52
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.87,
          "priceAvg30d": 24.62
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 16.64,
          "priceAvg30d": 25.9
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.3,
          "priceAvg30d": 26.81
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.41,
          "priceAvg30d": 27.34
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.31,
          "priceAvg30d": 27.43
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.23,
          "priceAvg30d": 27.15
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 16.64,
          "priceAvg30d": 27.02
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.66,
          "priceAvg30d": 28.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.3,
          "priceAvg30d": 29.4
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.59,
          "priceAvg30d": 30.2
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.23,
          "priceAvg30d": 28.8
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 21.81,
          "priceAvg30d": 28.53
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.39,
          "priceAvg30d": 27.3
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 15.55,
          "priceAvg30d": 26.75
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 12.38,
          "priceAvg30d": 24.14
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.91,
          "priceAvg30d": 22.42
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.61,
          "priceAvg30d": 21.51
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.5,
          "priceAvg30d": 21.89
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 3.0,
          "priceAvg30d": 21.96
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 5.01,
          "priceAvg30d": 18.09
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 5.61,
          "priceAvg30d": 18.32
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.3,
          "priceAvg30d": 22.73
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.9,
          "priceAvg30d": 23.69
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 12.38,
          "priceAvg30d": 24.33
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 12.58,
          "priceAvg30d": 27.04
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.55,
          "priceAvg30d": 28.14
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 21.93,
          "priceAvg30d": 30.45
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.51,
          "priceAvg30d": 31.76
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 18.55,
          "priceAvg30d": 33.8
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.68,
          "priceAvg30d": 34.05
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.53,
          "priceAvg30d": 34.12
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.23,
          "priceAvg30d": 33.29
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.19,
          "priceAvg30d": 32.82
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.25,
          "priceAvg30d": 32.07
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.23,
          "priceAvg30d": 30.88
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.7,
          "priceAvg30d": 32.32
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.16,
          "priceAvg30d": 31.0
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.09,
          "priceAvg30d": 31.45
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.53,
          "priceAvg30d": 29.51
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 16.69,
          "priceAvg30d": 29.96
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.01,
          "priceAvg30d": 27.28
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.6,
          "priceAvg30d": 26.47
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.09,
          "priceAvg30d": 21.23
        }
      ],
      "avg": 16.87,
      "max": 24.25,
      "maxBlock": 39,
      "min": 3.0,
      "minBlock": 24,
      "spread3h": 13.68,
      "spreadLowAvg": 9.16,
      "spreadHighAvg": 22.84,
      "avg30d": 26.94,
      "spread30dAvg": 13.74,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 14.65,
          "priceAvg30d": 22.92
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.0,
          "priceAvg30d": 22.34
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.79,
          "priceAvg30d": 21.33
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.79,
          "priceAvg30d": 21.38
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.79,
          "priceAvg30d": 22.45
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.87,
          "priceAvg30d": 24.44
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 16.64,
          "priceAvg30d": 25.42
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.3,
          "priceAvg30d": 26.39
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.41,
          "priceAvg30d": 26.56
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.31,
          "priceAvg30d": 26.7
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.23,
          "priceAvg30d": 26.15
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 16.64,
          "priceAvg30d": 25.89
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.66,
          "priceAvg30d": 27.43
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.3,
          "priceAvg30d": 29.07
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.59,
          "priceAvg30d": 29.82
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.23,
          "priceAvg30d": 28.57
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 21.81,
          "priceAvg30d": 28.53
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.39,
          "priceAvg30d": 27.3
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 15.55,
          "priceAvg30d": 26.75
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 12.38,
          "priceAvg30d": 24.14
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.91,
          "priceAvg30d": 22.34
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.61,
          "priceAvg30d": 21.4
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.5,
          "priceAvg30d": 21.89
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 3.0,
          "priceAvg30d": 22.01
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 5.01,
          "priceAvg30d": 18.09
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 5.61,
          "priceAvg30d": 18.32
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.3,
          "priceAvg30d": 22.73
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.9,
          "priceAvg30d": 23.58
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 12.38,
          "priceAvg30d": 24.27
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 12.58,
          "priceAvg30d": 27.04
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.55,
          "priceAvg30d": 28.13
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 21.93,
          "priceAvg30d": 30.45
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.51,
          "priceAvg30d": 31.76
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 18.55,
          "priceAvg30d": 33.8
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.68,
          "priceAvg30d": 34.05
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.53,
          "priceAvg30d": 34.12
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.23,
          "priceAvg30d": 33.29
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.19,
          "priceAvg30d": 32.82
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.25,
          "priceAvg30d": 32.05
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.23,
          "priceAvg30d": 30.88
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.7,
          "priceAvg30d": 32.32
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.16,
          "priceAvg30d": 31.0
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.09,
          "priceAvg30d": 31.45
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.53,
          "priceAvg30d": 29.51
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 16.69,
          "priceAvg30d": 29.66
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.01,
          "priceAvg30d": 27.02
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.6,
          "priceAvg30d": 26.47
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.09,
          "priceAvg30d": 21.23
        }
      ],
      "avg": 16.87,
      "max": 24.25,
      "maxBlock": 39,
      "min": 3.0,
      "minBlock": 24,
      "spread3h": 13.68,
      "spreadLowAvg": 9.16,
      "spreadHighAvg": 22.84,
      "avg30d": 26.78,
      "spread30dAvg": 13.56,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 14.65,
          "priceAvg30d": 22.47
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.0,
          "priceAvg30d": 21.46
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.79,
          "priceAvg30d": 20.97
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.79,
          "priceAvg30d": 21.2
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.79,
          "priceAvg30d": 22.11
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.87,
          "priceAvg30d": 24.03
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 16.64,
          "priceAvg30d": 25.11
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 17.73,
          "priceAvg30d": 26.18
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 16.64,
          "priceAvg30d": 26.27
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 16.64,
          "priceAvg30d": 26.57
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 17.32,
          "priceAvg30d": 26.15
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 16.64,
          "priceAvg30d": 25.89
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 16.64,
          "priceAvg30d": 27.29
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 17.73,
          "priceAvg30d": 29.07
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 19.5,
          "priceAvg30d": 29.82
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 17.73,
          "priceAvg30d": 28.54
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 17.53,
          "priceAvg30d": 27.55
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.37,
          "priceAvg30d": 24.75
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 8.88,
          "priceAvg30d": 21.21
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 0.04,
          "priceAvg30d": 17.54
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 0.01,
          "priceAvg30d": 15.84
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 0.04,
          "priceAvg30d": 14.36
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 0.04,
          "priceAvg30d": 13.99
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.01,
          "priceAvg30d": 14.4
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 11.48
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.01,
          "priceAvg30d": 11.77
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 0.01,
          "priceAvg30d": 15.27
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 0.01,
          "priceAvg30d": 17.24
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 0.02,
          "priceAvg30d": 17.94
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 1.0,
          "priceAvg30d": 20.28
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.15,
          "priceAvg30d": 23.43
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.4,
          "priceAvg30d": 27.83
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.99,
          "priceAvg30d": 30.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 18.55,
          "priceAvg30d": 33.55
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.68,
          "priceAvg30d": 34.05
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.53,
          "priceAvg30d": 33.98
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 17.53,
          "priceAvg30d": 33.15
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 17.53,
          "priceAvg30d": 32.69
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 31.97
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.53,
          "priceAvg30d": 30.88
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.53,
          "priceAvg30d": 31.89
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 18.55,
          "priceAvg30d": 30.61
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.53,
          "priceAvg30d": 31.03
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.53,
          "priceAvg30d": 29.21
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 16.69,
          "priceAvg30d": 29.42
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.01,
          "priceAvg30d": 26.55
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.6,
          "priceAvg30d": 26.01
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.09,
          "priceAvg30d": 21.04
        }
      ],
      "avg": 11.71,
      "max": 19.5,
      "maxBlock": 15,
      "min": 0.01,
      "minBlock": 21,
      "spread3h": 12.88,
      "spreadLowAvg": 3.23,
      "spreadHighAvg": 16.11,
      "avg30d": 24.69,
      "spread30dAvg": 18.82,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 14.65,
          "priceAvg30d": 21.83
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.0,
          "priceAvg30d": 20.67
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.79,
          "priceAvg30d": 20.28
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.79,
          "priceAvg30d": 20.55
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.79,
          "priceAvg30d": 21.5
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.87,
          "priceAvg30d": 23.31
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 16.64,
          "priceAvg30d": 24.81
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 17.73,
          "priceAvg30d": 25.89
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 16.64,
          "priceAvg30d": 26.12
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 16.64,
          "priceAvg30d": 26.45
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 17.32,
          "priceAvg30d": 25.88
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 16.64,
          "priceAvg30d": 25.44
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 16.64,
          "priceAvg30d": 26.2
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 17.73,
          "priceAvg30d": 28.57
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 19.5,
          "priceAvg30d": 29.3
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 14.64,
          "priceAvg30d": 28.2
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.6,
          "priceAvg30d": 26.88
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 2.9,
          "priceAvg30d": 24.18
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 0.02,
          "priceAvg30d": 19.72
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 0.01,
          "priceAvg30d": 14.59
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 0.01,
          "priceAvg30d": 13.36
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 0.01,
          "priceAvg30d": 11.31
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 0.01,
          "priceAvg30d": 11.41
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.01,
          "priceAvg30d": 10.93
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 8.73
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.01,
          "priceAvg30d": 9.22
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 0.01,
          "priceAvg30d": 13.18
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 0.01,
          "priceAvg30d": 14.4
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 0.01,
          "priceAvg30d": 15.5
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 0.01,
          "priceAvg30d": 18.14
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 0.01,
          "priceAvg30d": 21.34
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 3.0,
          "priceAvg30d": 27.03
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.99,
          "priceAvg30d": 30.78
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 18.55,
          "priceAvg30d": 33.55
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.68,
          "priceAvg30d": 34.05
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.53,
          "priceAvg30d": 33.98
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 17.53,
          "priceAvg30d": 33.15
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 17.53,
          "priceAvg30d": 32.69
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 31.97
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.53,
          "priceAvg30d": 30.87
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.53,
          "priceAvg30d": 31.55
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 18.55,
          "priceAvg30d": 30.47
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.53,
          "priceAvg30d": 30.66
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.53,
          "priceAvg30d": 28.96
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 16.69,
          "priceAvg30d": 29.06
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.01,
          "priceAvg30d": 25.83
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.6,
          "priceAvg30d": 25.33
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.09,
          "priceAvg30d": 21.0
        }
      ],
      "avg": 10.81,
      "max": 19.5,
      "maxBlock": 15,
      "min": 0.01,
      "minBlock": 20,
      "spread3h": 10.93,
      "spreadLowAvg": 2.59,
      "spreadHighAvg": 13.53,
      "avg30d": 23.73,
      "spread30dAvg": 21.16,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 14.65,
          "priceAvg30d": 21.67
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.0,
          "priceAvg30d": 20.64
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.79,
          "priceAvg30d": 19.98
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.79,
          "priceAvg30d": 20.08
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.79,
          "priceAvg30d": 21.09
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.87,
          "priceAvg30d": 23.23
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 16.64,
          "priceAvg30d": 24.54
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 17.73,
          "priceAvg30d": 25.57
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 16.64,
          "priceAvg30d": 26.01
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 16.64,
          "priceAvg30d": 26.35
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 17.32,
          "priceAvg30d": 26.06
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 16.64,
          "priceAvg30d": 25.86
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 16.64,
          "priceAvg30d": 27.25
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 17.73,
          "priceAvg30d": 28.66
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 19.5,
          "priceAvg30d": 29.26
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 17.73,
          "priceAvg30d": 28.18
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 17.53,
          "priceAvg30d": 27.08
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.37,
          "priceAvg30d": 24.19
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 8.88,
          "priceAvg30d": 20.32
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 0.04,
          "priceAvg30d": 16.79
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 0.01,
          "priceAvg30d": 15.25
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 0.04,
          "priceAvg30d": 13.47
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 0.04,
          "priceAvg30d": 12.87
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.01,
          "priceAvg30d": 13.19
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 10.61
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 0.01,
          "priceAvg30d": 10.65
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 0.01,
          "priceAvg30d": 14.54
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 0.01,
          "priceAvg30d": 16.4
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 0.02,
          "priceAvg30d": 17.17
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 1.0,
          "priceAvg30d": 19.87
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.15,
          "priceAvg30d": 22.8
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.4,
          "priceAvg30d": 27.82
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.99,
          "priceAvg30d": 30.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 18.55,
          "priceAvg30d": 33.55
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.68,
          "priceAvg30d": 33.89
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.53,
          "priceAvg30d": 33.98
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 17.53,
          "priceAvg30d": 33.15
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 17.53,
          "priceAvg30d": 32.69
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 31.97
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.53,
          "priceAvg30d": 30.88
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.53,
          "priceAvg30d": 31.89
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 18.55,
          "priceAvg30d": 30.61
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 17.53,
          "priceAvg30d": 30.94
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 17.53,
          "priceAvg30d": 28.88
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 16.69,
          "priceAvg30d": 29.11
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.01,
          "priceAvg30d": 26.2
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.6,
          "priceAvg30d": 25.05
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.09,
          "priceAvg30d": 20.59
        }
      ],
      "avg": 11.71,
      "max": 19.5,
      "maxBlock": 15,
      "min": 0.01,
      "minBlock": 21,
      "spread3h": 12.88,
      "spreadLowAvg": 3.23,
      "spreadHighAvg": 16.11,
      "avg30d": 24.2,
      "spread30dAvg": 19.9,
      "historyDays": 30
    }
  }
};
