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
  "targetDate": "2026-12-25",
  "fetchedAt": "2026-12-25T12:52:27+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 21.77,
        "priceAvg30d": 23.16
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 21.99,
        "priceAvg30d": 22.37
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 21.77,
        "priceAvg30d": 22.07
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 22.02,
        "priceAvg30d": 22.17
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 22.05,
        "priceAvg30d": 22.39
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 22.0,
        "priceAvg30d": 23.16
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 21.91,
        "priceAvg30d": 23.32
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 21.76,
        "priceAvg30d": 23.55
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 21.91,
        "priceAvg30d": 23.85
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 21.76,
        "priceAvg30d": 23.9
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 21.68,
        "priceAvg30d": 24.36
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 22.19,
        "priceAvg30d": 24.75
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 22.48,
        "priceAvg30d": 26.34
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 23.51,
        "priceAvg30d": 27.93
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 25.32,
        "priceAvg30d": 28.76
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 27.01,
        "priceAvg30d": 28.4
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 30.0,
        "priceAvg30d": 28.23
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 37.73,
        "priceAvg30d": 27.74
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 38.08,
        "priceAvg30d": 25.36
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 29.36,
        "priceAvg30d": 23.16
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 29.36,
        "priceAvg30d": 21.59
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 28.91,
        "priceAvg30d": 19.98
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 29.12,
        "priceAvg30d": 19.25
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 28.64,
        "priceAvg30d": 18.37
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 27.22,
        "priceAvg30d": 16.97
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 27.0,
        "priceAvg30d": 16.85
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 27.22,
        "priceAvg30d": 19.94
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 28.17,
        "priceAvg30d": 21.73
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 28.02,
        "priceAvg30d": 22.33
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 28.02,
        "priceAvg30d": 24.27
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 27.5,
        "priceAvg30d": 26.85
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 27.18,
        "priceAvg30d": 29.57
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 28.05,
        "priceAvg30d": 31.21
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 29.36,
        "priceAvg30d": 31.88
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 28.65,
        "priceAvg30d": 31.61
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 28.12,
        "priceAvg30d": 31.19
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 27.12,
        "priceAvg30d": 30.74
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 27.02,
        "priceAvg30d": 30.37
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 26.09,
        "priceAvg30d": 29.86
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 25.79,
        "priceAvg30d": 29.53
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 25.5,
        "priceAvg30d": 29.57
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 25.52,
        "priceAvg30d": 29.16
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 25.27,
        "priceAvg30d": 28.7
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 25.42,
        "priceAvg30d": 27.73
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.48,
        "priceAvg30d": 27.23
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 22.77,
        "priceAvg30d": 25.56
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 22.32,
        "priceAvg30d": 25.33
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 21.05,
        "priceAvg30d": 22.99
      }
    ],
    "avg": 25.96,
    "max": 38.08,
    "maxBlock": 19,
    "min": 21.05,
    "minBlock": 48,
    "spread3h": 8.41,
    "spreadLowAvg": 21.98,
    "spreadHighAvg": 30.39,
    "avg30d": 25.32,
    "spread30dAvg": 12.92,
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
          "price": 22.88,
          "priceAvg30d": 28.44
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.69,
          "priceAvg30d": 23.6
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.25,
          "priceAvg30d": 22.98
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.42,
          "priceAvg30d": 23.79
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.39,
          "priceAvg30d": 24.15
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.59,
          "priceAvg30d": 24.63
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.39,
          "priceAvg30d": 25.33
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.94,
          "priceAvg30d": 25.71
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.94,
          "priceAvg30d": 25.59
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.94,
          "priceAvg30d": 25.9
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.75,
          "priceAvg30d": 26.58
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.83,
          "priceAvg30d": 27.44
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.16,
          "priceAvg30d": 29.06
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.09,
          "priceAvg30d": 32.55
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.17,
          "priceAvg30d": 29.53
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 28.48,
          "priceAvg30d": 30.01
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 26.44,
          "priceAvg30d": 28.24
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.0,
          "priceAvg30d": 28.09
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 36.39,
          "priceAvg30d": 26.01
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 36.39,
          "priceAvg30d": 23.41
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 36.39,
          "priceAvg30d": 22.01
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.34,
          "priceAvg30d": 21.44
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.34,
          "priceAvg30d": 22.34
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.34,
          "priceAvg30d": 20.89
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.04,
          "priceAvg30d": 19.69
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.34,
          "priceAvg30d": 18.47
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 27.22,
          "priceAvg30d": 23.22
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 36.39,
          "priceAvg30d": 26.28
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 36.39,
          "priceAvg30d": 26.83
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 36.39,
          "priceAvg30d": 30.87
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 36.39,
          "priceAvg30d": 31.85
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.12,
          "priceAvg30d": 36.51
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 41.63,
          "priceAvg30d": 37.05
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 46.73,
          "priceAvg30d": 37.15
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.39,
          "priceAvg30d": 36.29
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.69,
          "priceAvg30d": 36.21
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 39.63,
          "priceAvg30d": 35.71
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 40.0,
          "priceAvg30d": 34.03
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.87,
          "priceAvg30d": 32.71
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.75,
          "priceAvg30d": 31.14
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.82,
          "priceAvg30d": 31.43
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.37,
          "priceAvg30d": 30.35
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.27,
          "priceAvg30d": 29.24
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.2,
          "priceAvg30d": 29.4
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.63,
          "priceAvg30d": 28.03
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.34,
          "priceAvg30d": 25.57
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.94,
          "priceAvg30d": 27.91
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.75,
          "priceAvg30d": 25.1
        }
      ],
      "avg": 28.14,
      "max": 46.73,
      "maxBlock": 34,
      "min": 22.75,
      "minBlock": 11,
      "spread3h": 10.66,
      "spreadLowAvg": 24.32,
      "spreadHighAvg": 34.98,
      "avg30d": 27.89,
      "spread30dAvg": 13.56,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.88,
          "priceAvg30d": 23.15
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.69,
          "priceAvg30d": 20.12
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.25,
          "priceAvg30d": 20.73
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.42,
          "priceAvg30d": 21.5
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.39,
          "priceAvg30d": 22.45
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.59,
          "priceAvg30d": 23.42
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.39,
          "priceAvg30d": 24.06
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.94,
          "priceAvg30d": 24.12
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.94,
          "priceAvg30d": 24.07
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.94,
          "priceAvg30d": 24.2
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.41,
          "priceAvg30d": 24.56
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.7,
          "priceAvg30d": 25.24
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.65,
          "priceAvg30d": 26.25
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.32,
          "priceAvg30d": 28.8
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.54,
          "priceAvg30d": 28.07
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.44,
          "priceAvg30d": 27.17
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.12,
          "priceAvg30d": 26.21
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.0,
          "priceAvg30d": 26.01
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 36.39,
          "priceAvg30d": 23.56
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 36.39,
          "priceAvg30d": 21.21
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 36.39,
          "priceAvg30d": 18.53
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 36.39,
          "priceAvg30d": 17.17
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 36.39,
          "priceAvg30d": 16.36
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 36.39,
          "priceAvg30d": 16.38
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 36.39,
          "priceAvg30d": 15.43
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 27.21,
          "priceAvg30d": 14.97
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 27.22,
          "priceAvg30d": 17.2
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 36.39,
          "priceAvg30d": 20.14
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 36.39,
          "priceAvg30d": 22.19
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 36.39,
          "priceAvg30d": 25.53
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 36.39,
          "priceAvg30d": 28.58
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.12,
          "priceAvg30d": 31.88
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.1,
          "priceAvg30d": 32.98
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 36.39,
          "priceAvg30d": 33.85
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.39,
          "priceAvg30d": 32.9
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.69,
          "priceAvg30d": 32.61
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.11,
          "priceAvg30d": 32.59
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.48,
          "priceAvg30d": 31.93
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.87,
          "priceAvg30d": 31.44
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.75,
          "priceAvg30d": 30.83
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.37,
          "priceAvg30d": 30.85
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.37,
          "priceAvg30d": 29.58
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.19,
          "priceAvg30d": 28.03
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.2,
          "priceAvg30d": 29.23
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.63,
          "priceAvg30d": 26.96
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.2,
          "priceAvg30d": 24.35
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.94,
          "priceAvg30d": 23.94
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 20.31,
          "priceAvg30d": 22.53
        }
      ],
      "avg": 27.82,
      "max": 36.39,
      "maxBlock": 19,
      "min": 20.31,
      "minBlock": 48,
      "spread3h": 10.8,
      "spreadLowAvg": 21.32,
      "spreadHighAvg": 32.12,
      "avg30d": 25.08,
      "spread30dAvg": 15.82,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.88,
          "priceAvg30d": 25.65
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.69,
          "priceAvg30d": 25.01
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.25,
          "priceAvg30d": 24.84
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.42,
          "priceAvg30d": 24.63
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.39,
          "priceAvg30d": 24.6
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.59,
          "priceAvg30d": 24.63
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.39,
          "priceAvg30d": 24.71
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.94,
          "priceAvg30d": 24.69
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.94,
          "priceAvg30d": 24.84
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.94,
          "priceAvg30d": 24.96
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.41,
          "priceAvg30d": 25.25
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.7,
          "priceAvg30d": 25.92
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.65,
          "priceAvg30d": 27.52
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.32,
          "priceAvg30d": 30.17
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.54,
          "priceAvg30d": 31.26
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.44,
          "priceAvg30d": 31.74
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.12,
          "priceAvg30d": 31.02
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.0,
          "priceAvg30d": 30.91
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 36.39,
          "priceAvg30d": 29.93
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 36.39,
          "priceAvg30d": 28.34
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 36.39,
          "priceAvg30d": 27.47
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 36.39,
          "priceAvg30d": 26.05
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 36.39,
          "priceAvg30d": 25.3
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 36.39,
          "priceAvg30d": 24.89
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 36.39,
          "priceAvg30d": 23.98
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 27.21,
          "priceAvg30d": 23.87
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 27.22,
          "priceAvg30d": 26.11
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 36.39,
          "priceAvg30d": 27.45
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 36.39,
          "priceAvg30d": 27.25
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 36.39,
          "priceAvg30d": 28.96
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 36.39,
          "priceAvg30d": 30.84
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.12,
          "priceAvg30d": 33.54
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.1,
          "priceAvg30d": 34.56
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 36.39,
          "priceAvg30d": 35.58
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 36.39,
          "priceAvg30d": 34.86
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.69,
          "priceAvg30d": 34.4
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.11,
          "priceAvg30d": 33.86
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.48,
          "priceAvg30d": 33.58
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.87,
          "priceAvg30d": 33.25
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.75,
          "priceAvg30d": 32.75
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.37,
          "priceAvg30d": 32.65
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.37,
          "priceAvg30d": 31.64
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.19,
          "priceAvg30d": 29.5
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 31.0,
          "priceAvg30d": 31.2
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 40.5,
          "priceAvg30d": 30.58
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.0,
          "priceAvg30d": 27.26
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.56,
          "priceAvg30d": 26.51
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.64,
          "priceAvg30d": 25.26
        }
      ],
      "avg": 28.39,
      "max": 40.5,
      "maxBlock": 45,
      "min": 22.41,
      "minBlock": 11,
      "spread3h": 2.38,
      "spreadLowAvg": 22.92,
      "spreadHighAvg": 25.29,
      "avg30d": 28.62,
      "spread30dAvg": 11.28,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.77,
          "priceAvg30d": 24.5
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.69,
          "priceAvg30d": 24.62
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.77,
          "priceAvg30d": 24.72
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.77,
          "priceAvg30d": 24.61
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.77,
          "priceAvg30d": 24.91
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 21.77,
          "priceAvg30d": 25.2
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.0,
          "priceAvg30d": 25.48
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.99,
          "priceAvg30d": 25.59
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.01,
          "priceAvg30d": 25.68
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.23,
          "priceAvg30d": 25.77
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.3,
          "priceAvg30d": 25.89
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.7,
          "priceAvg30d": 26.04
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.65,
          "priceAvg30d": 27.35
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.32,
          "priceAvg30d": 28.93
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.54,
          "priceAvg30d": 29.96
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.44,
          "priceAvg30d": 30.32
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.12,
          "priceAvg30d": 30.22
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.36,
          "priceAvg30d": 29.08
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 35.92,
          "priceAvg30d": 27.83
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.21,
          "priceAvg30d": 26.01
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.14,
          "priceAvg30d": 24.88
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.1,
          "priceAvg30d": 23.9
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 28.01,
          "priceAvg30d": 23.52
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 28.04,
          "priceAvg30d": 22.47
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 27.22,
          "priceAvg30d": 21.3
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 27.21,
          "priceAvg30d": 21.46
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 27.22,
          "priceAvg30d": 23.63
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 27.2,
          "priceAvg30d": 24.96
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 27.23,
          "priceAvg30d": 25.05
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 27.22,
          "priceAvg30d": 26.96
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.18,
          "priceAvg30d": 29.35
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.12,
          "priceAvg30d": 31.03
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.1,
          "priceAvg30d": 32.96
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 27.04,
          "priceAvg30d": 33.12
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.01,
          "priceAvg30d": 33.03
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.02,
          "priceAvg30d": 32.68
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.11,
          "priceAvg30d": 31.85
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.48,
          "priceAvg30d": 31.72
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.87,
          "priceAvg30d": 31.03
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.75,
          "priceAvg30d": 30.54
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.37,
          "priceAvg30d": 30.55
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.37,
          "priceAvg30d": 30.32
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.19,
          "priceAvg30d": 29.85
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.42,
          "priceAvg30d": 29.53
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.04,
          "priceAvg30d": 29.42
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.98,
          "priceAvg30d": 27.06
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 21.77,
          "priceAvg30d": 26.53
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.53,
          "priceAvg30d": 25.24
        }
      ],
      "avg": 25.19,
      "max": 35.92,
      "maxBlock": 19,
      "min": 21.53,
      "minBlock": 48,
      "spread3h": 5.97,
      "spreadLowAvg": 21.92,
      "spreadHighAvg": 27.89,
      "avg30d": 27.43,
      "spread30dAvg": 10.02,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.77,
          "priceAvg30d": 18.51
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 14.1,
          "priceAvg30d": 18.2
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 12.49,
          "priceAvg30d": 16.52
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 13.72,
          "priceAvg30d": 16.65
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.77,
          "priceAvg30d": 17.75
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 18.48
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.66,
          "priceAvg30d": 19.13
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 11.29,
          "priceAvg30d": 20.54
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.0,
          "priceAvg30d": 20.82
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.7,
          "priceAvg30d": 20.68
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.74,
          "priceAvg30d": 20.51
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.74,
          "priceAvg30d": 20.06
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.74,
          "priceAvg30d": 21.44
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.6,
          "priceAvg30d": 23.27
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.54,
          "priceAvg30d": 24.65
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.44,
          "priceAvg30d": 23.48
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.12,
          "priceAvg30d": 23.74
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.36,
          "priceAvg30d": 24.15
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 35.92,
          "priceAvg30d": 22.99
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.21,
          "priceAvg30d": 20.4
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.14,
          "priceAvg30d": 20.04
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.1,
          "priceAvg30d": 18.52
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 28.01,
          "priceAvg30d": 19.24
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 28.04,
          "priceAvg30d": 19.18
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 27.22,
          "priceAvg30d": 15.8
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 26.16,
          "priceAvg30d": 15.42
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.12,
          "priceAvg30d": 19.84
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.12,
          "priceAvg30d": 21.18
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.42,
          "priceAvg30d": 20.79
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.42,
          "priceAvg30d": 22.5
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.09,
          "priceAvg30d": 22.41
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.32,
          "priceAvg30d": 25.2
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.42,
          "priceAvg30d": 25.17
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.93,
          "priceAvg30d": 26.57
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.01,
          "priceAvg30d": 26.3
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.02,
          "priceAvg30d": 26.12
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.11,
          "priceAvg30d": 26.36
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.48,
          "priceAvg30d": 25.97
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.87,
          "priceAvg30d": 25.95
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.75,
          "priceAvg30d": 25.06
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.37,
          "priceAvg30d": 26.13
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.37,
          "priceAvg30d": 24.8
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.19,
          "priceAvg30d": 26.21
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.42,
          "priceAvg30d": 24.58
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.04,
          "priceAvg30d": 24.42
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.98,
          "priceAvg30d": 20.09
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 20.0
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.7,
          "priceAvg30d": 14.7
        }
      ],
      "avg": 21.88,
      "max": 35.92,
      "maxBlock": 19,
      "min": 10.66,
      "minBlock": 7,
      "spread3h": 14.43,
      "spreadLowAvg": 13.46,
      "spreadHighAvg": 27.89,
      "avg30d": 21.68,
      "spread30dAvg": 11.02,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.77,
          "priceAvg30d": 18.51
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 14.1,
          "priceAvg30d": 18.2
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 12.49,
          "priceAvg30d": 16.52
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 13.72,
          "priceAvg30d": 16.64
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.77,
          "priceAvg30d": 17.68
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 18.47
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.66,
          "priceAvg30d": 19.11
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 11.29,
          "priceAvg30d": 20.52
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.0,
          "priceAvg30d": 20.81
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.7,
          "priceAvg30d": 20.67
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.74,
          "priceAvg30d": 20.48
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.74,
          "priceAvg30d": 19.99
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.74,
          "priceAvg30d": 21.36
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.6,
          "priceAvg30d": 23.27
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.54,
          "priceAvg30d": 24.65
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.44,
          "priceAvg30d": 23.48
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.12,
          "priceAvg30d": 23.74
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.36,
          "priceAvg30d": 24.15
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 35.92,
          "priceAvg30d": 22.99
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.21,
          "priceAvg30d": 20.4
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.14,
          "priceAvg30d": 20.04
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.1,
          "priceAvg30d": 18.52
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 28.01,
          "priceAvg30d": 19.24
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 28.04,
          "priceAvg30d": 19.18
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 27.22,
          "priceAvg30d": 15.8
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 26.16,
          "priceAvg30d": 15.42
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.12,
          "priceAvg30d": 19.84
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.12,
          "priceAvg30d": 21.18
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.42,
          "priceAvg30d": 20.79
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.42,
          "priceAvg30d": 22.5
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.09,
          "priceAvg30d": 22.41
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.32,
          "priceAvg30d": 25.2
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.42,
          "priceAvg30d": 25.17
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.93,
          "priceAvg30d": 26.57
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.01,
          "priceAvg30d": 26.3
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.02,
          "priceAvg30d": 26.12
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.11,
          "priceAvg30d": 26.36
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.48,
          "priceAvg30d": 25.97
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.87,
          "priceAvg30d": 25.95
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.75,
          "priceAvg30d": 25.06
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.37,
          "priceAvg30d": 26.13
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.37,
          "priceAvg30d": 24.8
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.19,
          "priceAvg30d": 26.21
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.42,
          "priceAvg30d": 24.58
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.04,
          "priceAvg30d": 24.42
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.98,
          "priceAvg30d": 20.09
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 20.0
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 14.7
        }
      ],
      "avg": 21.88,
      "max": 35.92,
      "maxBlock": 19,
      "min": 10.49,
      "minBlock": 48,
      "spread3h": 7.72,
      "spreadLowAvg": 20.18,
      "spreadHighAvg": 27.89,
      "avg30d": 21.67,
      "spread30dAvg": 11.02,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.77,
          "priceAvg30d": 17.35
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 14.1,
          "priceAvg30d": 16.18
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 12.49,
          "priceAvg30d": 15.38
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 13.72,
          "priceAvg30d": 15.59
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.77,
          "priceAvg30d": 16.48
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 17.26
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.66,
          "priceAvg30d": 17.92
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 11.29,
          "priceAvg30d": 18.87
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.0,
          "priceAvg30d": 19.02
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.7,
          "priceAvg30d": 19.26
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.74,
          "priceAvg30d": 19.07
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.74,
          "priceAvg30d": 19.04
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.74,
          "priceAvg30d": 20.37
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.6,
          "priceAvg30d": 22.12
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.54,
          "priceAvg30d": 23.52
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.44,
          "priceAvg30d": 22.81
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.12,
          "priceAvg30d": 23.12
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.36,
          "priceAvg30d": 20.96
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 35.92,
          "priceAvg30d": 17.36
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.21,
          "priceAvg30d": 13.92
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.14,
          "priceAvg30d": 12.77
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.1,
          "priceAvg30d": 11.26
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 28.01,
          "priceAvg30d": 10.98
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 28.04,
          "priceAvg30d": 10.92
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 27.22,
          "priceAvg30d": 9.66
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 26.16,
          "priceAvg30d": 9.61
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.12,
          "priceAvg30d": 11.57
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.12,
          "priceAvg30d": 13.54
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.42,
          "priceAvg30d": 13.41
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.42,
          "priceAvg30d": 15.42
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.09,
          "priceAvg30d": 16.9
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 18.55,
          "priceAvg30d": 20.48
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 21.39,
          "priceAvg30d": 22.37
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.93,
          "priceAvg30d": 24.66
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.01,
          "priceAvg30d": 24.87
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.02,
          "priceAvg30d": 24.75
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.11,
          "priceAvg30d": 24.35
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.48,
          "priceAvg30d": 23.92
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.87,
          "priceAvg30d": 23.58
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.75,
          "priceAvg30d": 23.03
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.37,
          "priceAvg30d": 23.8
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.37,
          "priceAvg30d": 22.81
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.19,
          "priceAvg30d": 23.54
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.42,
          "priceAvg30d": 21.92
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.04,
          "priceAvg30d": 21.97
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.98,
          "priceAvg30d": 18.43
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 18.5
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 14.34
        }
      ],
      "avg": 21.65,
      "max": 35.92,
      "maxBlock": 19,
      "min": 10.49,
      "minBlock": 48,
      "spread3h": 7.72,
      "spreadLowAvg": 20.18,
      "spreadHighAvg": 27.89,
      "avg30d": 18.52,
      "spread30dAvg": 13.14,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.21,
          "priceAvg30d": 15.85
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.08,
          "priceAvg30d": 14.84
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.08,
          "priceAvg30d": 14.4
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.13,
          "priceAvg30d": 14.6
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.08,
          "priceAvg30d": 15.15
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.08,
          "priceAvg30d": 16.44
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.13,
          "priceAvg30d": 17.12
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.25,
          "priceAvg30d": 18.3
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.25,
          "priceAvg30d": 18.73
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.25,
          "priceAvg30d": 19.0
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.25,
          "priceAvg30d": 18.71
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.25,
          "priceAvg30d": 18.43
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.13,
          "priceAvg30d": 19.02
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.21,
          "priceAvg30d": 20.86
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 9.21,
          "priceAvg30d": 21.77
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 9.29,
          "priceAvg30d": 21.34
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 9.4,
          "priceAvg30d": 21.68
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 12.91,
          "priceAvg30d": 18.98
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.53,
          "priceAvg30d": 15.11
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 13.11,
          "priceAvg30d": 11.38
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.91,
          "priceAvg30d": 10.52
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 12.91,
          "priceAvg30d": 8.66
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.53,
          "priceAvg30d": 8.1
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.98,
          "priceAvg30d": 7.25
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.16,
          "priceAvg30d": 6.21
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.98,
          "priceAvg30d": 6.19
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.32,
          "priceAvg30d": 8.61
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.16,
          "priceAvg30d": 10.42
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.39,
          "priceAvg30d": 10.74
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.16,
          "priceAvg30d": 12.65
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 8.34,
          "priceAvg30d": 13.85
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 8.46,
          "priceAvg30d": 18.78
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.33,
          "priceAvg30d": 21.83
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.39,
          "priceAvg30d": 24.66
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.41,
          "priceAvg30d": 24.87
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 9.41,
          "priceAvg30d": 24.75
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 9.4,
          "priceAvg30d": 24.35
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 9.38,
          "priceAvg30d": 23.92
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 9.41,
          "priceAvg30d": 23.18
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 9.38,
          "priceAvg30d": 22.3
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 13.11,
          "priceAvg30d": 22.54
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 12.91,
          "priceAvg30d": 22.0
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 12.91,
          "priceAvg30d": 22.94
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.46,
          "priceAvg30d": 20.98
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 9.44,
          "priceAvg30d": 20.23
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 9.36,
          "priceAvg30d": 17.12
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 9.36,
          "priceAvg30d": 16.97
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.36,
          "priceAvg30d": 14.01
        }
      ],
      "avg": 10.09,
      "max": 24.53,
      "maxBlock": 19,
      "min": 8.34,
      "minBlock": 31,
      "spread3h": 2.61,
      "spreadLowAvg": 9.15,
      "spreadHighAvg": 11.76,
      "avg30d": 17.09,
      "spread30dAvg": 14.53,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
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
          "price": 14.1,
          "priceAvg30d": 16.03
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 15.26
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 15.38
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.29,
          "priceAvg30d": 16.09
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 17.12
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.66,
          "priceAvg30d": 17.92
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 11.29,
          "priceAvg30d": 18.87
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.0,
          "priceAvg30d": 19.02
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.7,
          "priceAvg30d": 19.26
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.74,
          "priceAvg30d": 19.07
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.74,
          "priceAvg30d": 19.04
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.74,
          "priceAvg30d": 20.37
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 16.6,
          "priceAvg30d": 22.12
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.54,
          "priceAvg30d": 23.52
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 26.44,
          "priceAvg30d": 22.81
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.12,
          "priceAvg30d": 22.96
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.36,
          "priceAvg30d": 20.55
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 35.92,
          "priceAvg30d": 16.81
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.21,
          "priceAvg30d": 13.66
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.14,
          "priceAvg30d": 12.25
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.1,
          "priceAvg30d": 11.1
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 28.01,
          "priceAvg30d": 10.63
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.02,
          "priceAvg30d": 10.57
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 18.55,
          "priceAvg30d": 9.31
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.29,
          "priceAvg30d": 9.28
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 15.52,
          "priceAvg30d": 11.37
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.55,
          "priceAvg30d": 12.6
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 20.0,
          "priceAvg30d": 12.72
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.24,
          "priceAvg30d": 14.65
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.09,
          "priceAvg30d": 16.33
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 18.55,
          "priceAvg30d": 20.13
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 21.39,
          "priceAvg30d": 22.37
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.93,
          "priceAvg30d": 24.66
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.01,
          "priceAvg30d": 24.87
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.02,
          "priceAvg30d": 24.75
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.11,
          "priceAvg30d": 24.35
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.48,
          "priceAvg30d": 23.92
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.87,
          "priceAvg30d": 23.58
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.75,
          "priceAvg30d": 23.03
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.37,
          "priceAvg30d": 23.8
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.37,
          "priceAvg30d": 22.81
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.19,
          "priceAvg30d": 23.38
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.42,
          "priceAvg30d": 21.67
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.0,
          "priceAvg30d": 21.68
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 17.6,
          "priceAvg30d": 18.43
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 18.34
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 14.34
        }
      ],
      "avg": 20.11,
      "max": 35.92,
      "maxBlock": 19,
      "min": 10.49,
      "minBlock": 48,
      "spread3h": 10.5,
      "spreadLowAvg": 17.4,
      "spreadHighAvg": 27.89,
      "avg30d": 18.32,
      "spread30dAvg": 13.15,
      "historyDays": 30
    }
  }
};
