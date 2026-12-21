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
  "targetDate": "2026-12-21",
  "fetchedAt": "2026-12-21T12:07:48+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 22.57,
        "priceAvg30d": 24.12
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 22.32,
        "priceAvg30d": 23.36
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 22.16,
        "priceAvg30d": 23.08
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 21.6,
        "priceAvg30d": 23.19
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 22.39,
        "priceAvg30d": 23.4
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 21.71,
        "priceAvg30d": 24.29
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 22.02,
        "priceAvg30d": 24.46
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 21.69,
        "priceAvg30d": 24.69
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 22.16,
        "priceAvg30d": 24.97
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 21.74,
        "priceAvg30d": 25.1
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 22.08,
        "priceAvg30d": 25.64
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 22.68,
        "priceAvg30d": 25.99
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 22.75,
        "priceAvg30d": 27.66
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 24.11,
        "priceAvg30d": 28.85
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 27.6,
        "priceAvg30d": 29.33
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 30.22,
        "priceAvg30d": 28.6
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 36.0,
        "priceAvg30d": 28.4
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 38.84,
        "priceAvg30d": 27.7
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 37.75,
        "priceAvg30d": 25.14
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 30.2,
        "priceAvg30d": 22.81
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 26.96,
        "priceAvg30d": 21.55
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 24.43,
        "priceAvg30d": 20.03
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 23.27,
        "priceAvg30d": 19.31
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 22.86,
        "priceAvg30d": 18.5
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 21.46,
        "priceAvg30d": 17.13
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 21.27,
        "priceAvg30d": 17.04
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 21.9,
        "priceAvg30d": 20.35
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 22.87,
        "priceAvg30d": 22.11
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 23.47,
        "priceAvg30d": 23.05
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 25.02,
        "priceAvg30d": 25.26
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 26.99,
        "priceAvg30d": 27.82
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 30.08,
        "priceAvg30d": 30.49
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 37.22,
        "priceAvg30d": 32.1
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 36.0,
        "priceAvg30d": 33.04
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 31.9,
        "priceAvg30d": 33.04
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 30.21,
        "priceAvg30d": 32.86
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 30.18,
        "priceAvg30d": 32.43
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 30.08,
        "priceAvg30d": 32.02
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 30.1,
        "priceAvg30d": 31.58
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 30.0,
        "priceAvg30d": 31.16
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 30.02,
        "priceAvg30d": 31.12
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 30.09,
        "priceAvg30d": 30.52
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 30.0,
        "priceAvg30d": 30.09
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 30.01,
        "priceAvg30d": 28.98
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 27.6,
        "priceAvg30d": 28.63
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 24.36,
        "priceAvg30d": 26.88
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 25.16,
        "priceAvg30d": 26.57
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 23.72,
        "priceAvg30d": 24.05
      }
    ],
    "avg": 26.66,
    "max": 38.84,
    "maxBlock": 18,
    "min": 21.27,
    "minBlock": 26,
    "spread3h": 8.82,
    "spreadLowAvg": 22.64,
    "spreadHighAvg": 31.45,
    "avg30d": 26.22,
    "spread30dAvg": 14.71,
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
          "price": 30.0,
          "priceAvg30d": 28.49
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.46,
          "priceAvg30d": 23.63
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.56,
          "priceAvg30d": 23.07
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 28.57,
          "priceAvg30d": 23.56
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 28.01,
          "priceAvg30d": 24.07
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 28.15,
          "priceAvg30d": 24.83
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 28.27,
          "priceAvg30d": 25.18
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 28.13,
          "priceAvg30d": 25.69
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 28.04,
          "priceAvg30d": 25.59
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 29.19,
          "priceAvg30d": 25.89
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.65,
          "priceAvg30d": 26.65
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 28.67,
          "priceAvg30d": 27.48
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 45.44,
          "priceAvg30d": 28.29
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 44.04,
          "priceAvg30d": 31.39
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 46.0,
          "priceAvg30d": 28.11
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 50.0,
          "priceAvg30d": 28.19
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 46.0,
          "priceAvg30d": 27.32
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 48.74,
          "priceAvg30d": 26.29
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 35.0,
          "priceAvg30d": 24.64
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 27.05,
          "priceAvg30d": 22.28
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 26.63,
          "priceAvg30d": 20.99
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.2,
          "priceAvg30d": 20.61
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.75,
          "priceAvg30d": 21.46
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 20.31,
          "priceAvg30d": 20.23
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 18.1,
          "priceAvg30d": 19.65
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 18.78,
          "priceAvg30d": 18.37
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.57,
          "priceAvg30d": 22.8
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.75,
          "priceAvg30d": 26.2
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.29,
          "priceAvg30d": 27.32
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 38.0,
          "priceAvg30d": 30.97
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 39.65,
          "priceAvg30d": 31.78
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 38.84,
          "priceAvg30d": 36.08
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 46.0,
          "priceAvg30d": 37.34
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 46.0,
          "priceAvg30d": 37.32
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 43.9,
          "priceAvg30d": 37.14
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 38.84,
          "priceAvg30d": 37.11
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 38.84,
          "priceAvg30d": 36.46
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 38.84,
          "priceAvg30d": 34.06
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.84,
          "priceAvg30d": 33.03
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 38.0,
          "priceAvg30d": 31.43
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 38.84,
          "priceAvg30d": 31.5
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 38.84,
          "priceAvg30d": 30.53
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 38.84,
          "priceAvg30d": 29.75
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.18,
          "priceAvg30d": 29.31
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.63,
          "priceAvg30d": 27.66
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.94,
          "priceAvg30d": 25.63
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.38,
          "priceAvg30d": 27.79
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.36,
          "priceAvg30d": 24.46
        }
      ],
      "avg": 32.65,
      "max": 50.0,
      "maxBlock": 16,
      "min": 18.1,
      "minBlock": 25,
      "spread3h": 22.48,
      "spreadLowAvg": 21.73,
      "spreadHighAvg": 44.2,
      "avg30d": 27.66,
      "spread30dAvg": 14.48,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.39,
          "priceAvg30d": 23.54
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.07,
          "priceAvg30d": 20.54
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.07,
          "priceAvg30d": 21.17
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.75,
          "priceAvg30d": 21.79
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.36,
          "priceAvg30d": 22.91
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.07,
          "priceAvg30d": 23.93
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.2,
          "priceAvg30d": 24.53
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.89,
          "priceAvg30d": 24.71
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.2,
          "priceAvg30d": 24.67
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.8,
          "priceAvg30d": 24.82
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.26,
          "priceAvg30d": 25.33
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.6,
          "priceAvg30d": 26.02
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.96,
          "priceAvg30d": 26.99
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.64,
          "priceAvg30d": 28.6
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 46.0,
          "priceAvg30d": 27.01
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 50.0,
          "priceAvg30d": 25.75
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 46.0,
          "priceAvg30d": 25.44
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 48.74,
          "priceAvg30d": 24.36
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 35.0,
          "priceAvg30d": 22.29
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 27.05,
          "priceAvg30d": 20.16
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 26.63,
          "priceAvg30d": 17.84
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.2,
          "priceAvg30d": 16.53
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.75,
          "priceAvg30d": 15.73
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 20.31,
          "priceAvg30d": 15.92
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 18.1,
          "priceAvg30d": 15.57
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 18.78,
          "priceAvg30d": 14.97
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 19.11,
          "priceAvg30d": 17.05
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.31,
          "priceAvg30d": 20.04
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.2,
          "priceAvg30d": 22.14
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 38.0,
          "priceAvg30d": 25.57
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 39.65,
          "priceAvg30d": 28.63
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 38.84,
          "priceAvg30d": 31.73
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 46.0,
          "priceAvg30d": 33.0
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 46.0,
          "priceAvg30d": 33.95
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 43.9,
          "priceAvg30d": 33.47
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 38.84,
          "priceAvg30d": 33.51
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 38.84,
          "priceAvg30d": 33.34
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 38.84,
          "priceAvg30d": 32.35
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.84,
          "priceAvg30d": 32.0
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 38.0,
          "priceAvg30d": 31.2
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 38.84,
          "priceAvg30d": 31.06
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 38.84,
          "priceAvg30d": 29.88
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 38.84,
          "priceAvg30d": 28.66
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.18,
          "priceAvg30d": 29.6
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.63,
          "priceAvg30d": 27.28
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.94,
          "priceAvg30d": 24.95
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.15,
          "priceAvg30d": 24.31
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.0,
          "priceAvg30d": 22.84
        }
      ],
      "avg": 30.45,
      "max": 50.0,
      "maxBlock": 16,
      "min": 18.1,
      "minBlock": 25,
      "spread3h": 16.98,
      "spreadLowAvg": 20.74,
      "spreadHighAvg": 37.72,
      "avg30d": 25.16,
      "spread30dAvg": 16.91,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.39,
          "priceAvg30d": 26.14
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.07,
          "priceAvg30d": 25.95
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.07,
          "priceAvg30d": 25.7
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.75,
          "priceAvg30d": 25.51
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.36,
          "priceAvg30d": 25.45
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.07,
          "priceAvg30d": 25.5
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.2,
          "priceAvg30d": 25.6
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.89,
          "priceAvg30d": 25.61
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.2,
          "priceAvg30d": 25.74
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.8,
          "priceAvg30d": 25.89
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.26,
          "priceAvg30d": 26.31
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.6,
          "priceAvg30d": 27.18
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.96,
          "priceAvg30d": 28.76
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.64,
          "priceAvg30d": 30.41
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 46.0,
          "priceAvg30d": 30.95
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 50.0,
          "priceAvg30d": 30.95
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 46.0,
          "priceAvg30d": 30.15
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 48.74,
          "priceAvg30d": 29.66
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 50.0,
          "priceAvg30d": 29.04
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 50.01,
          "priceAvg30d": 27.12
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 48.74,
          "priceAvg30d": 26.61
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 45.0,
          "priceAvg30d": 25.38
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 41.0,
          "priceAvg30d": 24.66
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 38.84,
          "priceAvg30d": 24.18
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 38.84,
          "priceAvg30d": 23.24
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 38.84,
          "priceAvg30d": 23.35
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 38.84,
          "priceAvg30d": 25.96
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 38.84,
          "priceAvg30d": 27.51
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 38.84,
          "priceAvg30d": 27.65
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 38.84,
          "priceAvg30d": 29.53
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 39.65,
          "priceAvg30d": 31.22
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 38.84,
          "priceAvg30d": 33.72
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 46.0,
          "priceAvg30d": 34.78
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 46.0,
          "priceAvg30d": 35.96
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 43.9,
          "priceAvg30d": 35.31
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 38.84,
          "priceAvg30d": 35.12
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 38.84,
          "priceAvg30d": 34.42
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 38.84,
          "priceAvg30d": 34.25
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.84,
          "priceAvg30d": 33.9
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 38.84,
          "priceAvg30d": 33.55
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 38.84,
          "priceAvg30d": 33.43
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 38.84,
          "priceAvg30d": 32.3
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 38.84,
          "priceAvg30d": 30.72
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 38.84,
          "priceAvg30d": 31.9
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.01,
          "priceAvg30d": 31.64
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.19,
          "priceAvg30d": 28.64
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.15,
          "priceAvg30d": 27.88
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.0,
          "priceAvg30d": 26.35
        }
      ],
      "avg": 35.31,
      "max": 50.01,
      "maxBlock": 20,
      "min": 22.75,
      "minBlock": 4,
      "spread3h": 23.39,
      "spreadLowAvg": 23.19,
      "spreadHighAvg": 46.58,
      "avg30d": 28.97,
      "spread30dAvg": 12.15,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 22.36,
          "priceAvg30d": 25.62
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.07,
          "priceAvg30d": 25.79
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.89,
          "priceAvg30d": 25.89
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.75,
          "priceAvg30d": 25.83
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.36,
          "priceAvg30d": 26.1
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.07,
          "priceAvg30d": 26.43
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.2,
          "priceAvg30d": 26.84
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.89,
          "priceAvg30d": 26.99
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.2,
          "priceAvg30d": 27.04
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.8,
          "priceAvg30d": 27.15
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.26,
          "priceAvg30d": 27.34
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.6,
          "priceAvg30d": 27.45
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.96,
          "priceAvg30d": 28.68
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.64,
          "priceAvg30d": 30.05
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.09,
          "priceAvg30d": 31.02
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.22,
          "priceAvg30d": 30.89
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.1,
          "priceAvg30d": 30.88
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.22,
          "priceAvg30d": 29.42
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 30.21,
          "priceAvg30d": 28.13
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.2,
          "priceAvg30d": 25.91
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 29.99,
          "priceAvg30d": 25.15
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 26.64,
          "priceAvg30d": 24.15
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.31,
          "priceAvg30d": 23.94
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.99,
          "priceAvg30d": 22.9
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.3,
          "priceAvg30d": 21.73
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.29,
          "priceAvg30d": 21.95
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.28,
          "priceAvg30d": 24.25
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 27.31,
          "priceAvg30d": 25.4
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 27.61,
          "priceAvg30d": 25.81
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 30.03,
          "priceAvg30d": 27.85
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.01,
          "priceAvg30d": 30.09
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.2,
          "priceAvg30d": 32.1
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 37.12,
          "priceAvg30d": 33.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.21,
          "priceAvg30d": 34.48
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.2,
          "priceAvg30d": 34.7
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.09,
          "priceAvg30d": 34.7
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.11,
          "priceAvg30d": 33.78
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.03,
          "priceAvg30d": 33.7
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.1,
          "priceAvg30d": 32.99
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.09,
          "priceAvg30d": 32.57
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.02,
          "priceAvg30d": 32.46
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.01,
          "priceAvg30d": 32.26
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 30.04,
          "priceAvg30d": 31.73
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.01,
          "priceAvg30d": 31.14
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.01,
          "priceAvg30d": 31.02
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.19,
          "priceAvg30d": 28.51
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.15,
          "priceAvg30d": 28.02
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.0,
          "priceAvg30d": 26.41
        }
      ],
      "avg": 27.24,
      "max": 37.12,
      "maxBlock": 33,
      "min": 22.36,
      "minBlock": 1,
      "spread3h": 6.65,
      "spreadLowAvg": 23.47,
      "spreadHighAvg": 30.12,
      "avg30d": 28.57,
      "spread30dAvg": 11.7,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.08,
          "priceAvg30d": 20.64
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.74,
          "priceAvg30d": 20.44
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 18.84
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 18.78
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.74,
          "priceAvg30d": 19.63
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.48,
          "priceAvg30d": 21.04
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.41,
          "priceAvg30d": 21.73
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.74,
          "priceAvg30d": 22.99
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.55,
          "priceAvg30d": 23.36
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.74,
          "priceAvg30d": 23.22
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.55,
          "priceAvg30d": 23.23
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.41,
          "priceAvg30d": 22.66
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.24,
          "priceAvg30d": 24.04
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.55,
          "priceAvg30d": 25.27
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.37,
          "priceAvg30d": 26.37
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.0,
          "priceAvg30d": 24.56
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.36,
          "priceAvg30d": 24.62
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.18,
          "priceAvg30d": 24.79
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.17,
          "priceAvg30d": 23.97
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.74,
          "priceAvg30d": 21.76
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.1,
          "priceAvg30d": 20.96
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 20.15
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.49,
          "priceAvg30d": 20.57
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.49,
          "priceAvg30d": 20.54
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.33,
          "priceAvg30d": 17.23
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 17.04
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.44,
          "priceAvg30d": 21.47
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.44,
          "priceAvg30d": 22.8
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.4,
          "priceAvg30d": 22.85
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.49,
          "priceAvg30d": 24.48
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.49,
          "priceAvg30d": 24.89
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 27.2
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 17.69,
          "priceAvg30d": 27.68
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.02,
          "priceAvg30d": 28.76
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.85,
          "priceAvg30d": 28.88
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 15.89,
          "priceAvg30d": 29.11
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 21.39,
          "priceAvg30d": 29.0
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 28.72
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.2,
          "priceAvg30d": 28.84
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 21.39,
          "priceAvg30d": 27.97
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.2,
          "priceAvg30d": 28.81
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.02,
          "priceAvg30d": 27.72
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.93,
          "priceAvg30d": 28.66
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 19.2,
          "priceAvg30d": 27.34
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 14.5,
          "priceAvg30d": 27.15
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 23.38
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 22.88
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 17.57
        }
      ],
      "avg": 14.78,
      "max": 29.18,
      "maxBlock": 18,
      "min": 9.24,
      "minBlock": 13,
      "spread3h": 7.35,
      "spreadLowAvg": 11.27,
      "spreadHighAvg": 18.62,
      "avg30d": 23.85,
      "spread30dAvg": 12.59,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.08,
          "priceAvg30d": 20.64
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.74,
          "priceAvg30d": 20.44
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 18.84
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 18.77
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.74,
          "priceAvg30d": 19.56
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.48,
          "priceAvg30d": 21.02
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.41,
          "priceAvg30d": 21.71
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.74,
          "priceAvg30d": 22.97
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.55,
          "priceAvg30d": 23.15
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.74,
          "priceAvg30d": 23.0
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.55,
          "priceAvg30d": 23.01
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.41,
          "priceAvg30d": 22.43
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.24,
          "priceAvg30d": 23.85
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.55,
          "priceAvg30d": 25.25
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.37,
          "priceAvg30d": 26.37
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.0,
          "priceAvg30d": 24.56
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.36,
          "priceAvg30d": 24.62
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.18,
          "priceAvg30d": 24.79
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.17,
          "priceAvg30d": 23.97
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.74,
          "priceAvg30d": 21.76
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.1,
          "priceAvg30d": 20.96
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 20.15
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.49,
          "priceAvg30d": 20.57
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.49,
          "priceAvg30d": 20.59
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.33,
          "priceAvg30d": 17.23
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 17.04
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.44,
          "priceAvg30d": 21.47
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.44,
          "priceAvg30d": 22.8
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.4,
          "priceAvg30d": 22.85
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.49,
          "priceAvg30d": 24.48
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.49,
          "priceAvg30d": 24.89
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 27.2
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 17.69,
          "priceAvg30d": 27.68
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.02,
          "priceAvg30d": 28.76
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.85,
          "priceAvg30d": 28.88
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 15.89,
          "priceAvg30d": 29.11
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 21.39,
          "priceAvg30d": 29.0
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 28.72
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.2,
          "priceAvg30d": 28.84
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 21.39,
          "priceAvg30d": 27.97
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.2,
          "priceAvg30d": 28.81
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.02,
          "priceAvg30d": 27.72
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.93,
          "priceAvg30d": 28.66
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 19.2,
          "priceAvg30d": 27.34
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 14.5,
          "priceAvg30d": 27.15
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 23.38
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 22.88
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 17.57
        }
      ],
      "avg": 14.78,
      "max": 29.18,
      "maxBlock": 18,
      "min": 9.24,
      "minBlock": 13,
      "spread3h": 7.35,
      "spreadLowAvg": 11.27,
      "spreadHighAvg": 18.62,
      "avg30d": 23.82,
      "spread30dAvg": 12.59,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.08,
          "priceAvg30d": 19.48
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.74,
          "priceAvg30d": 18.41
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 17.7
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 17.72
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.74,
          "priceAvg30d": 18.36
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.48,
          "priceAvg30d": 19.81
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.41,
          "priceAvg30d": 20.52
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.74,
          "priceAvg30d": 21.32
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.55,
          "priceAvg30d": 21.36
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.74,
          "priceAvg30d": 21.6
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.55,
          "priceAvg30d": 21.59
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.41,
          "priceAvg30d": 21.48
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.24,
          "priceAvg30d": 22.86
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.55,
          "priceAvg30d": 24.1
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.37,
          "priceAvg30d": 25.24
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.0,
          "priceAvg30d": 23.89
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.36,
          "priceAvg30d": 24.0
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.18,
          "priceAvg30d": 21.63
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.17,
          "priceAvg30d": 18.56
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.74,
          "priceAvg30d": 15.28
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.74,
          "priceAvg30d": 14.05
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 12.54
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.49,
          "priceAvg30d": 12.21
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.49,
          "priceAvg30d": 12.29
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.33,
          "priceAvg30d": 10.86
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 10.74
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.44,
          "priceAvg30d": 12.97
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.44,
          "priceAvg30d": 14.81
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.4,
          "priceAvg30d": 14.84
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.49,
          "priceAvg30d": 16.75
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.49,
          "priceAvg30d": 19.19
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 22.7
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 17.69,
          "priceAvg30d": 24.96
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.02,
          "priceAvg30d": 26.85
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.85,
          "priceAvg30d": 27.45
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 15.89,
          "priceAvg30d": 27.74
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 21.39,
          "priceAvg30d": 26.99
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 26.68
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.2,
          "priceAvg30d": 26.48
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 21.39,
          "priceAvg30d": 25.94
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.2,
          "priceAvg30d": 26.48
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.02,
          "priceAvg30d": 25.72
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.93,
          "priceAvg30d": 25.99
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 19.2,
          "priceAvg30d": 24.68
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 14.5,
          "priceAvg30d": 24.7
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 21.72
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 21.38
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 17.21
        }
      ],
      "avg": 14.54,
      "max": 29.18,
      "maxBlock": 18,
      "min": 9.24,
      "minBlock": 13,
      "spread3h": 5.46,
      "spreadLowAvg": 11.27,
      "spreadHighAvg": 16.73,
      "avg30d": 20.62,
      "spread30dAvg": 14.79,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.08,
          "priceAvg30d": 18.45
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.74,
          "priceAvg30d": 17.39
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 16.93
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 17.02
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.74,
          "priceAvg30d": 17.74
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.48,
          "priceAvg30d": 19.09
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.41,
          "priceAvg30d": 20.22
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.74,
          "priceAvg30d": 21.02
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.55,
          "priceAvg30d": 21.22
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.74,
          "priceAvg30d": 21.47
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.55,
          "priceAvg30d": 21.32
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.41,
          "priceAvg30d": 21.03
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.24,
          "priceAvg30d": 21.67
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.55,
          "priceAvg30d": 23.4
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.37,
          "priceAvg30d": 24.49
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.0,
          "priceAvg30d": 23.24
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.36,
          "priceAvg30d": 23.16
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.18,
          "priceAvg30d": 20.75
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.17,
          "priceAvg30d": 16.78
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.74,
          "priceAvg30d": 12.5
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.74,
          "priceAvg30d": 11.8
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 9.76
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 9.53,
          "priceAvg30d": 9.83
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 7.64,
          "priceAvg30d": 8.82
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 2.5,
          "priceAvg30d": 8.04
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 2.0,
          "priceAvg30d": 8.04
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 8.16,
          "priceAvg30d": 10.84
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.39,
          "priceAvg30d": 11.92
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.4,
          "priceAvg30d": 12.19
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.49,
          "priceAvg30d": 14.27
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 9.05,
          "priceAvg30d": 16.34
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 21.61
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 17.69,
          "priceAvg30d": 24.76
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.02,
          "priceAvg30d": 26.85
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.85,
          "priceAvg30d": 27.45
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 15.89,
          "priceAvg30d": 27.74
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 21.39,
          "priceAvg30d": 26.99
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 26.68
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.2,
          "priceAvg30d": 26.48
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 21.39,
          "priceAvg30d": 25.92
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.2,
          "priceAvg30d": 26.14
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.02,
          "priceAvg30d": 25.58
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.93,
          "priceAvg30d": 25.61
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 19.2,
          "priceAvg30d": 24.17
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 14.5,
          "priceAvg30d": 23.73
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 20.58
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 20.37
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 17.02
        }
      ],
      "avg": 14.03,
      "max": 29.18,
      "maxBlock": 18,
      "min": 2.0,
      "minBlock": 26,
      "spread3h": 8.79,
      "spreadLowAvg": 7.94,
      "spreadHighAvg": 16.73,
      "avg30d": 19.55,
      "spread30dAvg": 16.74,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.08,
          "priceAvg30d": 19.17
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.74,
          "priceAvg30d": 18.26
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 17.59
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 17.64
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.74,
          "priceAvg30d": 18.36
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.48,
          "priceAvg30d": 19.81
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.41,
          "priceAvg30d": 20.52
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.74,
          "priceAvg30d": 21.32
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.55,
          "priceAvg30d": 21.36
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.74,
          "priceAvg30d": 21.6
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.55,
          "priceAvg30d": 21.59
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.41,
          "priceAvg30d": 21.48
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.24,
          "priceAvg30d": 22.86
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 10.55,
          "priceAvg30d": 24.1
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.37,
          "priceAvg30d": 25.24
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 15.0,
          "priceAvg30d": 23.89
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.36,
          "priceAvg30d": 23.84
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 29.18,
          "priceAvg30d": 21.22
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 21.39,
          "priceAvg30d": 18.24
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.74,
          "priceAvg30d": 15.02
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.74,
          "priceAvg30d": 13.65
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 12.38
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.49,
          "priceAvg30d": 11.86
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.49,
          "priceAvg30d": 11.93
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.33,
          "priceAvg30d": 10.5
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 10.41
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.44,
          "priceAvg30d": 12.77
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.44,
          "priceAvg30d": 14.05
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.4,
          "priceAvg30d": 14.23
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.49,
          "priceAvg30d": 16.42
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.49,
          "priceAvg30d": 18.8
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 22.69
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 17.69,
          "priceAvg30d": 24.96
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.02,
          "priceAvg30d": 26.85
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.85,
          "priceAvg30d": 27.45
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 15.89,
          "priceAvg30d": 27.74
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 21.39,
          "priceAvg30d": 26.99
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 26.68
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.2,
          "priceAvg30d": 26.48
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 21.39,
          "priceAvg30d": 25.94
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.2,
          "priceAvg30d": 26.48
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.02,
          "priceAvg30d": 25.72
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.93,
          "priceAvg30d": 25.84
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 19.2,
          "priceAvg30d": 24.44
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 14.5,
          "priceAvg30d": 24.41
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.74,
          "priceAvg30d": 21.72
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 11.29,
          "priceAvg30d": 21.38
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 17.21
        }
      ],
      "avg": 14.38,
      "max": 29.18,
      "maxBlock": 18,
      "min": 9.24,
      "minBlock": 13,
      "spread3h": 4.16,
      "spreadLowAvg": 11.27,
      "spreadHighAvg": 15.43,
      "avg30d": 20.48,
      "spread30dAvg": 14.88,
      "historyDays": 30
    }
  }
};
