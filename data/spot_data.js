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
  "targetDate": "2026-12-28",
  "fetchedAt": "2026-12-28T12:54:13+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 21.12,
        "priceAvg30d": 22.24
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 20.9,
        "priceAvg30d": 21.49
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 20.33,
        "priceAvg30d": 21.14
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 20.18,
        "priceAvg30d": 21.25
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 20.18,
        "priceAvg30d": 21.41
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 20.9,
        "priceAvg30d": 22.18
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 21.16,
        "priceAvg30d": 22.32
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 20.97,
        "priceAvg30d": 22.49
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 21.16,
        "priceAvg30d": 22.72
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 22.15,
        "priceAvg30d": 22.71
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 22.39,
        "priceAvg30d": 23.05
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 23.96,
        "priceAvg30d": 23.39
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 27.44,
        "priceAvg30d": 24.28
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 30.17,
        "priceAvg30d": 25.67
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 31.15,
        "priceAvg30d": 26.65
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 30.17,
        "priceAvg30d": 26.6
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 30.01,
        "priceAvg30d": 26.72
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 26.1,
        "priceAvg30d": 26.95
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 23.62,
        "priceAvg30d": 24.94
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 21.66,
        "priceAvg30d": 22.6
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 19.61,
        "priceAvg30d": 21.18
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 18.52,
        "priceAvg30d": 19.63
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 13.81,
        "priceAvg30d": 18.96
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 12.14,
        "priceAvg30d": 18.22
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 11.29,
        "priceAvg30d": 17.17
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 11.75,
        "priceAvg30d": 16.97
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 13.81,
        "priceAvg30d": 19.32
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 17.98,
        "priceAvg30d": 21.04
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 19.02,
        "priceAvg30d": 21.64
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 19.63,
        "priceAvg30d": 23.52
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 21.95,
        "priceAvg30d": 25.48
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 24.64,
        "priceAvg30d": 27.63
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 25.5,
        "priceAvg30d": 29.22
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 25.9,
        "priceAvg30d": 30.0
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 25.39,
        "priceAvg30d": 29.76
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 26.97,
        "priceAvg30d": 29.39
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 26.99,
        "priceAvg30d": 28.92
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 27.02,
        "priceAvg30d": 28.56
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 27.01,
        "priceAvg30d": 28.09
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 25.5,
        "priceAvg30d": 27.76
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 26.0,
        "priceAvg30d": 27.79
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 25.69,
        "priceAvg30d": 27.36
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 25.39,
        "priceAvg30d": 26.94
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 24.31,
        "priceAvg30d": 26.41
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 23.64,
        "priceAvg30d": 25.84
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 22.28,
        "priceAvg30d": 24.37
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 22.09,
        "priceAvg30d": 24.16
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 19.76,
        "priceAvg30d": 21.98
      }
    ],
    "avg": 22.49,
    "max": 31.15,
    "maxBlock": 15,
    "min": 11.29,
    "minBlock": 25,
    "spread3h": 13.31,
    "spreadLowAvg": 14.67,
    "spreadHighAvg": 27.98,
    "avg30d": 24.13,
    "spread30dAvg": 12.0,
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
          "priceAvg30d": 28.0
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.57,
          "priceAvg30d": 23.72
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.75,
          "priceAvg30d": 23.13
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 25.64,
          "priceAvg30d": 23.95
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.6,
          "priceAvg30d": 23.99
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 25.55,
          "priceAvg30d": 24.3
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.51,
          "priceAvg30d": 25.16
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.75,
          "priceAvg30d": 25.11
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 25.44,
          "priceAvg30d": 25.14
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 25.45,
          "priceAvg30d": 25.44
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.04,
          "priceAvg30d": 26.05
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.27,
          "priceAvg30d": 26.55
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 31.4,
          "priceAvg30d": 28.05
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 37.34,
          "priceAvg30d": 31.17
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 40.06,
          "priceAvg30d": 28.68
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 31.4,
          "priceAvg30d": 29.98
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 37.34,
          "priceAvg30d": 27.99
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.0,
          "priceAvg30d": 28.53
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 36.79,
          "priceAvg30d": 26.4
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.57,
          "priceAvg30d": 24.35
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 29.99,
          "priceAvg30d": 22.92
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 30.0,
          "priceAvg30d": 22.13
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 37.34,
          "priceAvg30d": 22.91
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 37.34,
          "priceAvg30d": 22.22
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 37.15,
          "priceAvg30d": 21.06
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 37.34,
          "priceAvg30d": 19.75
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 37.34,
          "priceAvg30d": 23.89
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 37.34,
          "priceAvg30d": 26.98
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 37.34,
          "priceAvg30d": 27.36
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 37.34,
          "priceAvg30d": 31.18
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 37.34,
          "priceAvg30d": 31.96
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 37.34,
          "priceAvg30d": 35.47
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 26.29,
          "priceAvg30d": 36.04
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 29.67,
          "priceAvg30d": 36.31
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.06,
          "priceAvg30d": 35.2
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.4,
          "priceAvg30d": 34.85
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.4,
          "priceAvg30d": 34.7
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 28.8,
          "priceAvg30d": 33.27
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.29,
          "priceAvg30d": 31.3
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.44,
          "priceAvg30d": 30.82
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.61,
          "priceAvg30d": 30.96
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.55,
          "priceAvg30d": 29.79
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.66,
          "priceAvg30d": 28.7
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.12,
          "priceAvg30d": 29.11
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.63,
          "priceAvg30d": 28.04
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.82,
          "priceAvg30d": 25.64
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.7,
          "priceAvg30d": 27.47
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.76,
          "priceAvg30d": 24.92
        }
      ],
      "avg": 30.14,
      "max": 40.06,
      "maxBlock": 15,
      "min": 22.75,
      "minBlock": 1,
      "spread3h": 7.78,
      "spreadLowAvg": 24.34,
      "spreadHighAvg": 32.12,
      "avg30d": 27.72,
      "spread30dAvg": 12.12,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.95,
          "priceAvg30d": 22.25
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.16,
          "priceAvg30d": 19.87
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.58,
          "priceAvg30d": 20.32
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.33,
          "priceAvg30d": 20.95
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.33,
          "priceAvg30d": 21.57
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.9,
          "priceAvg30d": 22.47
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.19,
          "priceAvg30d": 22.74
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.16,
          "priceAvg30d": 22.74
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.42,
          "priceAvg30d": 22.83
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.59,
          "priceAvg30d": 22.96
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.8,
          "priceAvg30d": 23.39
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.02,
          "priceAvg30d": 23.86
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 31.4,
          "priceAvg30d": 24.77
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 37.34,
          "priceAvg30d": 27.22
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 40.06,
          "priceAvg30d": 27.02
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 31.4,
          "priceAvg30d": 26.8
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.68,
          "priceAvg30d": 25.95
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.91,
          "priceAvg30d": 25.95
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 22.78,
          "priceAvg30d": 24.12
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.52,
          "priceAvg30d": 22.11
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 15.28,
          "priceAvg30d": 19.74
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 14.55,
          "priceAvg30d": 18.44
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 12.14,
          "priceAvg30d": 17.59
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 12.14,
          "priceAvg30d": 17.65
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.6,
          "priceAvg30d": 16.76
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.6,
          "priceAvg30d": 15.96
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 14.04,
          "priceAvg30d": 17.81
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 17.98,
          "priceAvg30d": 20.76
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.35,
          "priceAvg30d": 22.47
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.97,
          "priceAvg30d": 25.45
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 21.95,
          "priceAvg30d": 28.39
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.92,
          "priceAvg30d": 30.69
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 26.29,
          "priceAvg30d": 31.26
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 29.67,
          "priceAvg30d": 32.35
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.06,
          "priceAvg30d": 31.66
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.4,
          "priceAvg30d": 31.11
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.4,
          "priceAvg30d": 30.99
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 28.8,
          "priceAvg30d": 30.37
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.29,
          "priceAvg30d": 29.82
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.44,
          "priceAvg30d": 29.69
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.51,
          "priceAvg30d": 29.69
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.25,
          "priceAvg30d": 28.6
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.91,
          "priceAvg30d": 27.13
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.78,
          "priceAvg30d": 28.2
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.64,
          "priceAvg30d": 26.25
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.8,
          "priceAvg30d": 23.62
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 23.1
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 20.0,
          "priceAvg30d": 21.64
        }
      ],
      "avg": 23.12,
      "max": 40.06,
      "maxBlock": 15,
      "min": 10.6,
      "minBlock": 25,
      "spread3h": 16.22,
      "spreadLowAvg": 13.58,
      "spreadHighAvg": 29.79,
      "avg30d": 24.52,
      "spread30dAvg": 14.39,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.95,
          "priceAvg30d": 24.86
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.16,
          "priceAvg30d": 24.13
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.58,
          "priceAvg30d": 23.9
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.33,
          "priceAvg30d": 23.74
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.33,
          "priceAvg30d": 23.62
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.9,
          "priceAvg30d": 23.72
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.19,
          "priceAvg30d": 23.8
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.16,
          "priceAvg30d": 23.72
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.42,
          "priceAvg30d": 23.83
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.59,
          "priceAvg30d": 23.92
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.8,
          "priceAvg30d": 24.23
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.02,
          "priceAvg30d": 24.63
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 31.4,
          "priceAvg30d": 25.56
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 37.34,
          "priceAvg30d": 28.04
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 40.06,
          "priceAvg30d": 29.63
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 31.4,
          "priceAvg30d": 30.2
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 31.4,
          "priceAvg30d": 29.85
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 28.1,
          "priceAvg30d": 30.18
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.54,
          "priceAvg30d": 29.55
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 21.66,
          "priceAvg30d": 28.11
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 20.01,
          "priceAvg30d": 27.36
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 19.02,
          "priceAvg30d": 25.9
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.42,
          "priceAvg30d": 25.19
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.81,
          "priceAvg30d": 24.88
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.51,
          "priceAvg30d": 24.33
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 17.69,
          "priceAvg30d": 23.71
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.42,
          "priceAvg30d": 25.65
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.62,
          "priceAvg30d": 27.22
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.35,
          "priceAvg30d": 27.08
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.97,
          "priceAvg30d": 28.8
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 21.95,
          "priceAvg30d": 30.13
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.92,
          "priceAvg30d": 31.7
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 26.29,
          "priceAvg30d": 32.9
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 29.67,
          "priceAvg30d": 34.27
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.06,
          "priceAvg30d": 33.56
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.4,
          "priceAvg30d": 32.86
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.4,
          "priceAvg30d": 32.28
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 28.8,
          "priceAvg30d": 31.99
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.29,
          "priceAvg30d": 31.55
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.44,
          "priceAvg30d": 31.07
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.51,
          "priceAvg30d": 31.09
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.25,
          "priceAvg30d": 30.0
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.31,
          "priceAvg30d": 28.23
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.78,
          "priceAvg30d": 30.23
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 31.4,
          "priceAvg30d": 29.77
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 28.3,
          "priceAvg30d": 26.27
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 25.37
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 20.34,
          "priceAvg30d": 24.42
        }
      ],
      "avg": 24.25,
      "max": 40.06,
      "maxBlock": 15,
      "min": 12.51,
      "minBlock": 25,
      "spread3h": 12.95,
      "spreadLowAvg": 17.66,
      "spreadHighAvg": 30.61,
      "avg30d": 27.65,
      "spread30dAvg": 10.33,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.12,
          "priceAvg30d": 23.31
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.16,
          "priceAvg30d": 23.64
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.33,
          "priceAvg30d": 23.72
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.33,
          "priceAvg30d": 23.66
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.33,
          "priceAvg30d": 23.87
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.9,
          "priceAvg30d": 24.12
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.19,
          "priceAvg30d": 24.4
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.16,
          "priceAvg30d": 24.42
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.42,
          "priceAvg30d": 24.41
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.59,
          "priceAvg30d": 24.49
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.8,
          "priceAvg30d": 24.59
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.02,
          "priceAvg30d": 24.7
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 27.01,
          "priceAvg30d": 25.36
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 27.62,
          "priceAvg30d": 26.64
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.14,
          "priceAvg30d": 27.7
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.17,
          "priceAvg30d": 28.16
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.58,
          "priceAvg30d": 28.1
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.52,
          "priceAvg30d": 27.63
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.54,
          "priceAvg30d": 26.83
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 21.66,
          "priceAvg30d": 25.21
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 20.01,
          "priceAvg30d": 24.18
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 19.02,
          "priceAvg30d": 23.21
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.42,
          "priceAvg30d": 22.72
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.81,
          "priceAvg30d": 21.67
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.51,
          "priceAvg30d": 20.61
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.81,
          "priceAvg30d": 20.85
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.42,
          "priceAvg30d": 22.85
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.62,
          "priceAvg30d": 24.08
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.35,
          "priceAvg30d": 24.24
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.97,
          "priceAvg30d": 25.8
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 21.95,
          "priceAvg30d": 27.38
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.92,
          "priceAvg30d": 29.03
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.29,
          "priceAvg30d": 30.92
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.74,
          "priceAvg30d": 31.04
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.59,
          "priceAvg30d": 30.95
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.96,
          "priceAvg30d": 30.65
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.54,
          "priceAvg30d": 29.78
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.04,
          "priceAvg30d": 29.65
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.06,
          "priceAvg30d": 29.12
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.98,
          "priceAvg30d": 28.56
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.51,
          "priceAvg30d": 28.49
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.25,
          "priceAvg30d": 28.25
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.31,
          "priceAvg30d": 27.8
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.31,
          "priceAvg30d": 27.68
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.62,
          "priceAvg30d": 27.53
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.59,
          "priceAvg30d": 25.74
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 25.24
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 19.87,
          "priceAvg30d": 24.19
        }
      ],
      "avg": 22.26,
      "max": 30.17,
      "maxBlock": 16,
      "min": 12.51,
      "minBlock": 25,
      "spread3h": 9.88,
      "spreadLowAvg": 17.02,
      "spreadHighAvg": 26.9,
      "avg30d": 25.98,
      "spread30dAvg": 9.09,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.12,
          "priceAvg30d": 17.36
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.16,
          "priceAvg30d": 17.09
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.33,
          "priceAvg30d": 15.42
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.33,
          "priceAvg30d": 15.57
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.33,
          "priceAvg30d": 16.77
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.9,
          "priceAvg30d": 17.07
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.19,
          "priceAvg30d": 17.66
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.16,
          "priceAvg30d": 19.02
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.42,
          "priceAvg30d": 19.22
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.59,
          "priceAvg30d": 19.02
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.8,
          "priceAvg30d": 18.83
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.02,
          "priceAvg30d": 18.33
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 27.01,
          "priceAvg30d": 19.06
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 27.62,
          "priceAvg30d": 20.75
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.14,
          "priceAvg30d": 22.38
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.17,
          "priceAvg30d": 21.32
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.58,
          "priceAvg30d": 21.62
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.52,
          "priceAvg30d": 22.7
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.54,
          "priceAvg30d": 21.99
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 21.66,
          "priceAvg30d": 19.6
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 20.01,
          "priceAvg30d": 19.37
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 19.02,
          "priceAvg30d": 17.91
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.42,
          "priceAvg30d": 18.5
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.81,
          "priceAvg30d": 18.38
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.51,
          "priceAvg30d": 15.36
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.81,
          "priceAvg30d": 15.0
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.42,
          "priceAvg30d": 19.04
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.62,
          "priceAvg30d": 20.27
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.35,
          "priceAvg30d": 20.05
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.97,
          "priceAvg30d": 21.42
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 21.95,
          "priceAvg30d": 20.77
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.92,
          "priceAvg30d": 23.14
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.29,
          "priceAvg30d": 23.08
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.74,
          "priceAvg30d": 24.45
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.59,
          "priceAvg30d": 24.23
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.96,
          "priceAvg30d": 24.08
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.54,
          "priceAvg30d": 24.3
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.04,
          "priceAvg30d": 23.9
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.06,
          "priceAvg30d": 24.03
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.98,
          "priceAvg30d": 23.08
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.51,
          "priceAvg30d": 24.06
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.25,
          "priceAvg30d": 22.74
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.31,
          "priceAvg30d": 24.15
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.31,
          "priceAvg30d": 22.73
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.62,
          "priceAvg30d": 22.53
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.59,
          "priceAvg30d": 18.77
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 18.37
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 19.87,
          "priceAvg30d": 13.29
        }
      ],
      "avg": 22.26,
      "max": 30.17,
      "maxBlock": 16,
      "min": 12.51,
      "minBlock": 25,
      "spread3h": 9.88,
      "spreadLowAvg": 17.02,
      "spreadHighAvg": 26.9,
      "avg30d": 20.16,
      "spread30dAvg": 10.31,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.12,
          "priceAvg30d": 17.36
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.16,
          "priceAvg30d": 17.09
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.33,
          "priceAvg30d": 15.42
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.33,
          "priceAvg30d": 15.55
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.33,
          "priceAvg30d": 16.7
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.9,
          "priceAvg30d": 17.05
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.19,
          "priceAvg30d": 17.64
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.16,
          "priceAvg30d": 19.0
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.42,
          "priceAvg30d": 19.21
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.59,
          "priceAvg30d": 19.0
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.8,
          "priceAvg30d": 18.8
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.02,
          "priceAvg30d": 18.26
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 27.01,
          "priceAvg30d": 18.93
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 27.62,
          "priceAvg30d": 20.75
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.14,
          "priceAvg30d": 22.38
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.17,
          "priceAvg30d": 21.32
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.58,
          "priceAvg30d": 21.62
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.52,
          "priceAvg30d": 22.61
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.54,
          "priceAvg30d": 21.89
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 21.66,
          "priceAvg30d": 19.6
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 20.01,
          "priceAvg30d": 19.37
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 19.02,
          "priceAvg30d": 17.91
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.42,
          "priceAvg30d": 18.5
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.81,
          "priceAvg30d": 18.38
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.51,
          "priceAvg30d": 15.36
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.81,
          "priceAvg30d": 15.0
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.42,
          "priceAvg30d": 19.04
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.62,
          "priceAvg30d": 20.27
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.35,
          "priceAvg30d": 20.05
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.97,
          "priceAvg30d": 21.42
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 21.95,
          "priceAvg30d": 20.77
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.92,
          "priceAvg30d": 23.14
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.29,
          "priceAvg30d": 23.08
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.74,
          "priceAvg30d": 24.36
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.59,
          "priceAvg30d": 24.17
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.96,
          "priceAvg30d": 24.05
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.54,
          "priceAvg30d": 24.26
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.04,
          "priceAvg30d": 23.86
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.06,
          "priceAvg30d": 23.97
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.62,
          "priceAvg30d": 23.05
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.51,
          "priceAvg30d": 24.06
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.25,
          "priceAvg30d": 22.74
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.31,
          "priceAvg30d": 24.15
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.31,
          "priceAvg30d": 22.69
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.62,
          "priceAvg30d": 22.53
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.59,
          "priceAvg30d": 18.77
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 18.37
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 13.11
        }
      ],
      "avg": 22.08,
      "max": 30.17,
      "maxBlock": 16,
      "min": 11.29,
      "minBlock": 48,
      "spread3h": 5.82,
      "spreadLowAvg": 21.08,
      "spreadHighAvg": 26.9,
      "avg30d": 20.14,
      "spread30dAvg": 10.06,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.12,
          "priceAvg30d": 16.2
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.16,
          "priceAvg30d": 15.07
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.33,
          "priceAvg30d": 14.28
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.33,
          "priceAvg30d": 14.5
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.33,
          "priceAvg30d": 15.5
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.9,
          "priceAvg30d": 15.84
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.19,
          "priceAvg30d": 16.45
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.16,
          "priceAvg30d": 17.34
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.42,
          "priceAvg30d": 17.42
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.59,
          "priceAvg30d": 17.6
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.8,
          "priceAvg30d": 17.38
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.02,
          "priceAvg30d": 17.31
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 27.01,
          "priceAvg30d": 17.94
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 27.62,
          "priceAvg30d": 19.6
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.14,
          "priceAvg30d": 21.25
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.17,
          "priceAvg30d": 20.65
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.58,
          "priceAvg30d": 21.0
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.52,
          "priceAvg30d": 19.41
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.54,
          "priceAvg30d": 16.29
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 21.66,
          "priceAvg30d": 13.63
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 20.01,
          "priceAvg30d": 12.87
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 19.02,
          "priceAvg30d": 11.73
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.42,
          "priceAvg30d": 11.19
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.81,
          "priceAvg30d": 11.23
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.51,
          "priceAvg30d": 10.34
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.81,
          "priceAvg30d": 9.87
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.42,
          "priceAvg30d": 11.44
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.62,
          "priceAvg30d": 13.1
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.35,
          "priceAvg30d": 12.35
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.97,
          "priceAvg30d": 14.02
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 21.95,
          "priceAvg30d": 15.26
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.92,
          "priceAvg30d": 18.0
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.29,
          "priceAvg30d": 20.14
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.74,
          "priceAvg30d": 22.45
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.59,
          "priceAvg30d": 22.74
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.96,
          "priceAvg30d": 22.68
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.54,
          "priceAvg30d": 22.25
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.04,
          "priceAvg30d": 21.81
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.06,
          "priceAvg30d": 21.61
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.62,
          "priceAvg30d": 21.02
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.51,
          "priceAvg30d": 21.74
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.25,
          "priceAvg30d": 20.74
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.31,
          "priceAvg30d": 21.48
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.31,
          "priceAvg30d": 20.03
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.62,
          "priceAvg30d": 20.08
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.59,
          "priceAvg30d": 17.12
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 16.87
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 12.75
        }
      ],
      "avg": 22.08,
      "max": 30.17,
      "maxBlock": 16,
      "min": 11.29,
      "minBlock": 48,
      "spread3h": 5.82,
      "spreadLowAvg": 21.08,
      "spreadHighAvg": 26.9,
      "avg30d": 17.12,
      "spread30dAvg": 11.32,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.41,
          "priceAvg30d": 13.82
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.74,
          "priceAvg30d": 12.78
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 12.43
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.41,
          "priceAvg30d": 12.61
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.41,
          "priceAvg30d": 13.1
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.6,
          "priceAvg30d": 14.58
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 12.6,
          "priceAvg30d": 15.32
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.6,
          "priceAvg30d": 16.43
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 12.05,
          "priceAvg30d": 16.78
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.74,
          "priceAvg30d": 16.99
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.74,
          "priceAvg30d": 16.7
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.74,
          "priceAvg30d": 16.37
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.55,
          "priceAvg30d": 16.0
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.41,
          "priceAvg30d": 17.3
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 20.75,
          "priceAvg30d": 18.27
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.5,
          "priceAvg30d": 17.89
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.5,
          "priceAvg30d": 18.68
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 20.0,
          "priceAvg30d": 16.69
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.55,
          "priceAvg30d": 13.44
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.42,
          "priceAvg30d": 10.39
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 20.01,
          "priceAvg30d": 9.95
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 19.02,
          "priceAvg30d": 8.21
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 18.42,
          "priceAvg30d": 7.64
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.81,
          "priceAvg30d": 6.93
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.51,
          "priceAvg30d": 6.21
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.81,
          "priceAvg30d": 5.9
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.42,
          "priceAvg30d": 7.85
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.62,
          "priceAvg30d": 9.05
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.35,
          "priceAvg30d": 9.06
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.97,
          "priceAvg30d": 10.26
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 9.55,
          "priceAvg30d": 10.8
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 20.75,
          "priceAvg30d": 15.23
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.55,
          "priceAvg30d": 18.18
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 12.6,
          "priceAvg30d": 20.95
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 10.74,
          "priceAvg30d": 21.72
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 10.84,
          "priceAvg30d": 22.09
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 14.98,
          "priceAvg30d": 21.57
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 10.74,
          "priceAvg30d": 20.92
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 10.41,
          "priceAvg30d": 20.26
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 10.41,
          "priceAvg30d": 19.35
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.6,
          "priceAvg30d": 19.69
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.84,
          "priceAvg30d": 18.88
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 12.6,
          "priceAvg30d": 19.77
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.31,
          "priceAvg30d": 17.5
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 12.6,
          "priceAvg30d": 16.99
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.41,
          "priceAvg30d": 14.45
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.41,
          "priceAvg30d": 14.42
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.42,
          "priceAvg30d": 11.89
        }
      ],
      "avg": 13.82,
      "max": 25.5,
      "maxBlock": 16,
      "min": 9.42,
      "minBlock": 20,
      "spread3h": -2.79,
      "spreadLowAvg": 18.75,
      "spreadHighAvg": 15.96,
      "avg30d": 14.84,
      "spread30dAvg": 12.24,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.12,
          "priceAvg30d": 15.39
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 21.16,
          "priceAvg30d": 14.75
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.55,
          "priceAvg30d": 13.97
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 18.55,
          "priceAvg30d": 14.07
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.33,
          "priceAvg30d": 14.64
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.9,
          "priceAvg30d": 15.6
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 21.19,
          "priceAvg30d": 16.34
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 21.16,
          "priceAvg30d": 17.25
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.42,
          "priceAvg30d": 17.42
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.59,
          "priceAvg30d": 17.6
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.8,
          "priceAvg30d": 17.38
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.02,
          "priceAvg30d": 17.31
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 27.01,
          "priceAvg30d": 17.94
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 27.62,
          "priceAvg30d": 19.6
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.14,
          "priceAvg30d": 21.25
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.17,
          "priceAvg30d": 20.65
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.58,
          "priceAvg30d": 20.84
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.52,
          "priceAvg30d": 19.0
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.54,
          "priceAvg30d": 15.69
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 21.66,
          "priceAvg30d": 12.97
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 20.01,
          "priceAvg30d": 11.85
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 18.55,
          "priceAvg30d": 11.1
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.29,
          "priceAvg30d": 10.83
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.29,
          "priceAvg30d": 10.77
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.74,
          "priceAvg30d": 9.68
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 9.04
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.29,
          "priceAvg30d": 10.87
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.29,
          "priceAvg30d": 11.61
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.25,
          "priceAvg30d": 11.27
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 11.29,
          "priceAvg30d": 12.81
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 13.46,
          "priceAvg30d": 14.04
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 23.92,
          "priceAvg30d": 17.56
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.29,
          "priceAvg30d": 20.14
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.74,
          "priceAvg30d": 22.45
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.59,
          "priceAvg30d": 22.74
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.96,
          "priceAvg30d": 22.68
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.54,
          "priceAvg30d": 22.25
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.04,
          "priceAvg30d": 21.81
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.06,
          "priceAvg30d": 21.61
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.62,
          "priceAvg30d": 21.02
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.51,
          "priceAvg30d": 21.74
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.25,
          "priceAvg30d": 20.74
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.31,
          "priceAvg30d": 21.33
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.31,
          "priceAvg30d": 19.78
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.62,
          "priceAvg30d": 19.79
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.59,
          "priceAvg30d": 16.97
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.59,
          "priceAvg30d": 16.68
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 12.6
        }
      ],
      "avg": 20.83,
      "max": 30.17,
      "maxBlock": 16,
      "min": 10.25,
      "minBlock": 26,
      "spread3h": 15.88,
      "spreadLowAvg": 11.02,
      "spreadHighAvg": 26.9,
      "avg30d": 16.78,
      "spread30dAvg": 11.55,
      "historyDays": 30
    }
  }
};
