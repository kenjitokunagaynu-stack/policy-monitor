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
  "targetDate": "2026-12-23",
  "fetchedAt": "2026-12-23T13:01:02+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 23.39,
        "priceAvg30d": 23.71
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 23.23,
        "priceAvg30d": 22.91
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 22.88,
        "priceAvg30d": 22.62
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 22.87,
        "priceAvg30d": 22.71
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 23.24,
        "priceAvg30d": 22.92
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 23.04,
        "priceAvg30d": 23.71
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 23.04,
        "priceAvg30d": 23.92
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 23.2,
        "priceAvg30d": 24.16
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 23.13,
        "priceAvg30d": 24.46
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 23.23,
        "priceAvg30d": 24.55
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 23.43,
        "priceAvg30d": 25.07
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 24.25,
        "priceAvg30d": 25.44
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 25.89,
        "priceAvg30d": 27.07
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 29.36,
        "priceAvg30d": 28.47
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 30.11,
        "priceAvg30d": 29.28
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 30.21,
        "priceAvg30d": 28.89
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 30.21,
        "priceAvg30d": 28.87
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 30.21,
        "priceAvg30d": 28.41
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 27.57,
        "priceAvg30d": 26.08
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 23.98,
        "priceAvg30d": 23.85
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 22.36,
        "priceAvg30d": 22.36
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 21.03,
        "priceAvg30d": 20.82
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 20.3,
        "priceAvg30d": 20.02
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 20.69,
        "priceAvg30d": 19.1
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 19.01,
        "priceAvg30d": 17.51
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 19.01,
        "priceAvg30d": 17.35
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 21.77,
        "priceAvg30d": 20.69
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 22.63,
        "priceAvg30d": 22.5
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 23.5,
        "priceAvg30d": 23.24
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 24.39,
        "priceAvg30d": 25.17
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 27.32,
        "priceAvg30d": 27.66
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 30.19,
        "priceAvg30d": 30.44
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 32.59,
        "priceAvg30d": 32.21
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 30.91,
        "priceAvg30d": 32.93
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 32.09,
        "priceAvg30d": 32.64
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 32.25,
        "priceAvg30d": 32.25
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 30.22,
        "priceAvg30d": 31.81
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 34.0,
        "priceAvg30d": 31.29
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 30.18,
        "priceAvg30d": 30.88
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 30.02,
        "priceAvg30d": 30.46
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 30.0,
        "priceAvg30d": 30.43
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 29.36,
        "priceAvg30d": 29.9
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 27.24,
        "priceAvg30d": 29.48
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 26.97,
        "priceAvg30d": 28.52
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.03,
        "priceAvg30d": 28.07
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 23.93,
        "priceAvg30d": 26.37
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 24.1,
        "priceAvg30d": 26.16
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 23.16,
        "priceAvg30d": 23.63
      }
    ],
    "avg": 25.85,
    "max": 34.0,
    "maxBlock": 38,
    "min": 19.01,
    "minBlock": 25,
    "spread3h": 9.89,
    "spreadLowAvg": 20.91,
    "spreadHighAvg": 30.79,
    "avg30d": 26.06,
    "spread30dAvg": 13.62,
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
          "price": 24.88,
          "priceAvg30d": 28.6
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 30.0,
          "priceAvg30d": 23.48
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 27.33,
          "priceAvg30d": 22.93
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 28.22,
          "priceAvg30d": 23.71
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 27.61,
          "priceAvg30d": 24.19
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.2,
          "priceAvg30d": 24.92
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 28.17,
          "priceAvg30d": 25.28
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 28.14,
          "priceAvg30d": 25.65
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 28.16,
          "priceAvg30d": 25.55
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 28.27,
          "priceAvg30d": 25.87
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 28.8,
          "priceAvg30d": 26.59
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 30.87,
          "priceAvg30d": 27.38
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 43.23,
          "priceAvg30d": 28.71
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 50.0,
          "priceAvg30d": 32.09
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 45.71,
          "priceAvg30d": 28.99
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 45.71,
          "priceAvg30d": 29.33
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.91,
          "priceAvg30d": 28.13
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 37.0,
          "priceAvg30d": 27.35
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.2,
          "priceAvg30d": 25.8
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 22.57,
          "priceAvg30d": 23.22
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 22.57,
          "priceAvg30d": 21.95
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 22.57,
          "priceAvg30d": 21.31
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 22.57,
          "priceAvg30d": 22.15
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 22.57,
          "priceAvg30d": 21.03
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 16.5,
          "priceAvg30d": 20.08
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 15.01,
          "priceAvg30d": 18.91
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.57,
          "priceAvg30d": 23.56
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.42,
          "priceAvg30d": 26.62
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.17,
          "priceAvg30d": 27.22
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 27.47,
          "priceAvg30d": 31.3
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 31.01,
          "priceAvg30d": 32.11
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 43.83,
          "priceAvg30d": 36.59
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 43.28,
          "priceAvg30d": 37.33
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 43.28,
          "priceAvg30d": 37.34
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 38.44,
          "priceAvg30d": 37.08
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 38.44,
          "priceAvg30d": 36.97
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 38.44,
          "priceAvg30d": 36.47
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 37.0,
          "priceAvg30d": 34.21
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 33.0,
          "priceAvg30d": 32.94
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 38.44,
          "priceAvg30d": 31.14
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.0,
          "priceAvg30d": 31.41
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 37.0,
          "priceAvg30d": 30.27
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.34,
          "priceAvg30d": 29.58
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 37.33,
          "priceAvg30d": 29.34
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.0,
          "priceAvg30d": 28.05
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.32,
          "priceAvg30d": 25.76
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 27.07,
          "priceAvg30d": 28.02
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.06,
          "priceAvg30d": 24.74
        }
      ],
      "avg": 30.79,
      "max": 50.0,
      "maxBlock": 14,
      "min": 15.01,
      "minBlock": 26,
      "spread3h": 14.74,
      "spreadLowAvg": 22.3,
      "spreadHighAvg": 37.04,
      "avg30d": 27.94,
      "spread30dAvg": 14.07,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.41,
          "priceAvg30d": 23.43
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.78,
          "priceAvg30d": 20.31
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.8,
          "priceAvg30d": 20.95
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.94,
          "priceAvg30d": 21.74
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.94,
          "priceAvg30d": 22.88
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.2,
          "priceAvg30d": 23.85
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.18,
          "priceAvg30d": 24.45
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.18,
          "priceAvg30d": 24.51
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.25,
          "priceAvg30d": 24.47
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.69,
          "priceAvg30d": 24.59
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.69,
          "priceAvg30d": 25.08
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.9,
          "priceAvg30d": 25.75
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.33,
          "priceAvg30d": 26.69
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 38.44,
          "priceAvg30d": 28.72
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 38.44,
          "priceAvg30d": 27.89
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 37.0,
          "priceAvg30d": 26.89
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.21,
          "priceAvg30d": 26.26
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 37.0,
          "priceAvg30d": 25.43
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 23.2,
          "priceAvg30d": 23.45
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 20.31,
          "priceAvg30d": 21.1
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 15.17,
          "priceAvg30d": 18.8
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 15.6,
          "priceAvg30d": 17.32
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 13.42,
          "priceAvg30d": 16.53
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.38,
          "priceAvg30d": 16.68
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.72,
          "priceAvg30d": 16.02
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.82,
          "priceAvg30d": 15.56
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 13.98,
          "priceAvg30d": 17.81
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 18.78,
          "priceAvg30d": 20.55
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 20.31,
          "priceAvg30d": 22.57
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.97,
          "priceAvg30d": 26.16
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 31.01,
          "priceAvg30d": 28.96
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 38.44,
          "priceAvg30d": 32.25
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 38.5,
          "priceAvg30d": 33.42
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 38.44,
          "priceAvg30d": 34.21
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 38.44,
          "priceAvg30d": 33.69
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 38.44,
          "priceAvg30d": 33.37
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 38.44,
          "priceAvg30d": 33.35
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 37.0,
          "priceAvg30d": 32.24
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 33.0,
          "priceAvg30d": 31.9
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 38.44,
          "priceAvg30d": 30.91
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.0,
          "priceAvg30d": 30.97
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 37.0,
          "priceAvg30d": 29.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.34,
          "priceAvg30d": 28.49
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 37.33,
          "priceAvg30d": 29.24
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.0,
          "priceAvg30d": 27.09
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.32,
          "priceAvg30d": 24.55
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.4,
          "priceAvg30d": 24.14
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.06,
          "priceAvg30d": 22.67
        }
      ],
      "avg": 26.99,
      "max": 38.5,
      "maxBlock": 33,
      "min": 10.72,
      "minBlock": 25,
      "spread3h": 20.63,
      "spreadLowAvg": 14.33,
      "spreadHighAvg": 34.96,
      "avg30d": 25.36,
      "spread30dAvg": 16.21,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.41,
          "priceAvg30d": 26.23
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.03,
          "priceAvg30d": 25.6
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 25.15,
          "priceAvg30d": 25.35
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.67,
          "priceAvg30d": 25.17
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.25,
          "priceAvg30d": 25.15
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.25,
          "priceAvg30d": 25.16
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.18,
          "priceAvg30d": 25.26
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.18,
          "priceAvg30d": 25.25
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.25,
          "priceAvg30d": 25.36
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.69,
          "priceAvg30d": 25.51
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.69,
          "priceAvg30d": 25.87
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.9,
          "priceAvg30d": 26.65
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.33,
          "priceAvg30d": 28.15
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 38.44,
          "priceAvg30d": 30.26
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 38.44,
          "priceAvg30d": 31.48
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 38.44,
          "priceAvg30d": 31.85
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 38.44,
          "priceAvg30d": 30.85
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 37.0,
          "priceAvg30d": 30.71
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.98,
          "priceAvg30d": 30.13
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.62,
          "priceAvg30d": 28.8
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.96,
          "priceAvg30d": 28.04
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.42,
          "priceAvg30d": 26.85
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.42,
          "priceAvg30d": 26.04
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 23.49,
          "priceAvg30d": 25.45
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.04,
          "priceAvg30d": 24.47
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.04,
          "priceAvg30d": 24.38
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 23.88,
          "priceAvg30d": 26.91
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.9,
          "priceAvg30d": 28.27
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.69,
          "priceAvg30d": 28.07
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.97,
          "priceAvg30d": 29.86
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 31.01,
          "priceAvg30d": 31.56
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 38.44,
          "priceAvg30d": 34.23
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 38.5,
          "priceAvg30d": 35.2
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 38.44,
          "priceAvg30d": 36.22
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 38.44,
          "priceAvg30d": 35.54
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 38.44,
          "priceAvg30d": 34.99
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 38.44,
          "priceAvg30d": 34.43
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 38.44,
          "priceAvg30d": 34.13
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 38.44,
          "priceAvg30d": 33.8
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 38.44,
          "priceAvg30d": 33.29
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 38.44,
          "priceAvg30d": 33.33
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 37.0,
          "priceAvg30d": 32.04
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.59,
          "priceAvg30d": 30.34
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 37.33,
          "priceAvg30d": 31.72
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 37.57,
          "priceAvg30d": 31.12
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.33,
          "priceAvg30d": 28.18
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.4,
          "priceAvg30d": 27.43
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.06,
          "priceAvg30d": 25.94
        }
      ],
      "avg": 29.87,
      "max": 38.5,
      "maxBlock": 33,
      "min": 23.04,
      "minBlock": 25,
      "spread3h": 11.43,
      "spreadLowAvg": 23.53,
      "spreadHighAvg": 34.96,
      "avg30d": 29.18,
      "spread30dAvg": 11.56,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.36,
          "priceAvg30d": 25.14
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.01,
          "priceAvg30d": 25.25
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.45,
          "priceAvg30d": 25.33
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.92,
          "priceAvg30d": 25.26
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.25,
          "priceAvg30d": 25.54
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.25,
          "priceAvg30d": 25.85
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.18,
          "priceAvg30d": 26.17
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.18,
          "priceAvg30d": 26.32
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.92,
          "priceAvg30d": 26.38
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.45,
          "priceAvg30d": 26.46
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.69,
          "priceAvg30d": 26.67
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.99,
          "priceAvg30d": 26.84
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.31,
          "priceAvg30d": 28.07
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 27.3,
          "priceAvg30d": 29.63
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 27.62,
          "priceAvg30d": 30.75
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 29.36,
          "priceAvg30d": 30.98
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.1,
          "priceAvg30d": 31.04
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.09,
          "priceAvg30d": 29.82
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.98,
          "priceAvg30d": 28.56
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.62,
          "priceAvg30d": 26.93
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.96,
          "priceAvg30d": 25.95
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 22.92,
          "priceAvg30d": 25.01
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 21.77,
          "priceAvg30d": 24.78
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 22.93,
          "priceAvg30d": 23.7
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 22.36,
          "priceAvg30d": 22.4
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 22.92,
          "priceAvg30d": 22.42
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 23.88,
          "priceAvg30d": 24.7
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.9,
          "priceAvg30d": 25.94
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.69,
          "priceAvg30d": 25.91
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.97,
          "priceAvg30d": 27.9
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 29.98,
          "priceAvg30d": 30.1
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.02,
          "priceAvg30d": 32.01
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.0,
          "priceAvg30d": 34.05
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.09,
          "priceAvg30d": 34.21
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.09,
          "priceAvg30d": 34.12
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.08,
          "priceAvg30d": 33.83
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.99,
          "priceAvg30d": 32.94
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.1,
          "priceAvg30d": 32.84
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.01,
          "priceAvg30d": 32.16
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.33,
          "priceAvg30d": 31.74
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.99,
          "priceAvg30d": 31.62
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.59,
          "priceAvg30d": 31.42
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.59,
          "priceAvg30d": 31.04
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.97,
          "priceAvg30d": 30.6
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.59,
          "priceAvg30d": 30.5
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.41,
          "priceAvg30d": 28.05
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.4,
          "priceAvg30d": 27.57
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.82,
          "priceAvg30d": 25.99
        }
      ],
      "avg": 26.24,
      "max": 30.1,
      "maxBlock": 17,
      "min": 21.77,
      "minBlock": 23,
      "spread3h": 4.88,
      "spreadLowAvg": 23.29,
      "spreadHighAvg": 28.16,
      "avg30d": 28.34,
      "spread30dAvg": 10.49,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.27,
          "priceAvg30d": 19.59
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.77,
          "priceAvg30d": 19.33
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 17.74
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 17.74
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 17.5,
          "priceAvg30d": 18.49
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 19.92
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 20.58
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 11.29,
          "priceAvg30d": 22.02
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 11.29,
          "priceAvg30d": 22.26
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 22.12
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 11.29,
          "priceAvg30d": 22.12
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 15.89,
          "priceAvg30d": 21.56
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 16.81,
          "priceAvg30d": 22.91
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.42,
          "priceAvg30d": 24.29
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 27.24,
          "priceAvg30d": 25.45
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 29.36,
          "priceAvg30d": 24.14
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 28.58,
          "priceAvg30d": 24.61
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.93,
          "priceAvg30d": 25.15
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.98,
          "priceAvg30d": 24.12
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.62,
          "priceAvg30d": 21.66
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 14.75,
          "priceAvg30d": 21.36
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 20.05
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 20.0,
          "priceAvg30d": 20.49
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 17.9,
          "priceAvg30d": 20.43
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.25,
          "priceAvg30d": 17.09
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 16.67
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.74,
          "priceAvg30d": 21.03
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.9,
          "priceAvg30d": 22.34
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.69,
          "priceAvg30d": 21.92
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.34,
          "priceAvg30d": 23.39
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 16.39,
          "priceAvg30d": 23.67
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.42,
          "priceAvg30d": 26.0
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.93,
          "priceAvg30d": 26.41
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.42,
          "priceAvg30d": 27.85
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.02,
          "priceAvg30d": 27.6
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.02,
          "priceAvg30d": 27.53
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.34,
          "priceAvg30d": 27.7
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.34,
          "priceAvg30d": 27.41
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 27.62
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.51,
          "priceAvg30d": 26.61
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.53,
          "priceAvg30d": 27.65
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.4,
          "priceAvg30d": 26.61
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.36,
          "priceAvg30d": 27.78
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.36,
          "priceAvg30d": 26.22
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 21.39,
          "priceAvg30d": 25.95
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 21.87
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.0,
          "priceAvg30d": 21.48
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 16.27
        }
      ],
      "avg": 18.95,
      "max": 29.98,
      "maxBlock": 19,
      "min": 10.25,
      "minBlock": 25,
      "spread3h": 6.74,
      "spreadLowAvg": 15.55,
      "spreadHighAvg": 22.29,
      "avg30d": 22.97,
      "spread30dAvg": 11.74,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.27,
          "priceAvg30d": 19.59
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.77,
          "priceAvg30d": 19.33
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 17.74
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 17.73
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 17.5,
          "priceAvg30d": 18.42
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 19.9
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 20.56
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 11.29,
          "priceAvg30d": 22.0
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 11.29,
          "priceAvg30d": 22.25
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 22.11
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 11.29,
          "priceAvg30d": 22.09
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 15.89,
          "priceAvg30d": 21.49
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 16.81,
          "priceAvg30d": 22.82
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.42,
          "priceAvg30d": 24.29
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 27.24,
          "priceAvg30d": 25.45
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 29.36,
          "priceAvg30d": 24.14
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 28.58,
          "priceAvg30d": 24.61
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.93,
          "priceAvg30d": 25.15
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 29.98,
          "priceAvg30d": 24.12
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.62,
          "priceAvg30d": 21.66
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 14.75,
          "priceAvg30d": 21.36
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 20.05
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 20.0,
          "priceAvg30d": 20.49
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 17.9,
          "priceAvg30d": 20.43
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.25,
          "priceAvg30d": 17.09
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 16.67
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.74,
          "priceAvg30d": 21.03
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.9,
          "priceAvg30d": 22.34
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.69,
          "priceAvg30d": 21.92
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.34,
          "priceAvg30d": 23.39
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 16.39,
          "priceAvg30d": 23.67
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.42,
          "priceAvg30d": 26.0
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.93,
          "priceAvg30d": 26.41
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.42,
          "priceAvg30d": 27.85
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.02,
          "priceAvg30d": 27.6
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.02,
          "priceAvg30d": 27.53
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.34,
          "priceAvg30d": 27.7
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.34,
          "priceAvg30d": 27.41
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 27.62
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.51,
          "priceAvg30d": 26.61
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.53,
          "priceAvg30d": 27.65
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.4,
          "priceAvg30d": 26.61
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.36,
          "priceAvg30d": 27.78
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.36,
          "priceAvg30d": 26.22
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 21.39,
          "priceAvg30d": 25.95
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 21.87
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.0,
          "priceAvg30d": 21.48
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 16.27
        }
      ],
      "avg": 18.95,
      "max": 29.98,
      "maxBlock": 19,
      "min": 10.25,
      "minBlock": 25,
      "spread3h": 6.74,
      "spreadLowAvg": 15.55,
      "spreadHighAvg": 22.29,
      "avg30d": 22.97,
      "spread30dAvg": 11.74,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 21.27,
          "priceAvg30d": 18.43
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.77,
          "priceAvg30d": 17.3
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 16.61
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 16.68
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 17.5,
          "priceAvg30d": 17.22
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 18.69
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 19.37
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 11.29,
          "priceAvg30d": 20.34
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 11.29,
          "priceAvg30d": 20.46
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 20.71
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 11.29,
          "priceAvg30d": 20.67
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 15.89,
          "priceAvg30d": 20.54
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 16.81,
          "priceAvg30d": 21.83
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.42,
          "priceAvg30d": 23.14
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 27.24,
          "priceAvg30d": 24.33
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 29.36,
          "priceAvg30d": 23.47
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 28.58,
          "priceAvg30d": 23.99
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.9,
          "priceAvg30d": 21.96
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.8,
          "priceAvg30d": 18.72
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 16.4,
          "priceAvg30d": 15.23
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 14.75,
          "priceAvg30d": 13.86
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 12.44
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.49,
          "priceAvg30d": 12.14
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.55,
          "priceAvg30d": 12.14
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.25,
          "priceAvg30d": 10.71
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 10.52
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.74,
          "priceAvg30d": 12.62
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 16.87,
          "priceAvg30d": 14.44
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.69,
          "priceAvg30d": 14.46
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.34,
          "priceAvg30d": 16.19
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 16.39,
          "priceAvg30d": 18.24
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.42,
          "priceAvg30d": 21.51
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.93,
          "priceAvg30d": 23.69
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.42,
          "priceAvg30d": 25.94
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.02,
          "priceAvg30d": 26.16
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.02,
          "priceAvg30d": 26.16
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.34,
          "priceAvg30d": 25.69
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.34,
          "priceAvg30d": 25.37
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 25.25
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.51,
          "priceAvg30d": 24.58
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.53,
          "priceAvg30d": 25.33
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.4,
          "priceAvg30d": 24.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.36,
          "priceAvg30d": 25.11
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.36,
          "priceAvg30d": 23.56
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 21.39,
          "priceAvg30d": 23.5
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 20.21
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.0,
          "priceAvg30d": 19.98
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 15.91
        }
      ],
      "avg": 18.09,
      "max": 29.36,
      "maxBlock": 16,
      "min": 10.25,
      "minBlock": 25,
      "spread3h": 12.56,
      "spreadLowAvg": 11.56,
      "spreadHighAvg": 24.12,
      "avg30d": 19.79,
      "spread30dAvg": 13.94,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 8.46,
          "priceAvg30d": 17.4
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 8.41,
          "priceAvg30d": 16.27
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 8.41,
          "priceAvg30d": 15.79
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 8.41,
          "priceAvg30d": 15.98
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 8.34,
          "priceAvg30d": 16.6
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 8.41,
          "priceAvg30d": 17.97
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 8.46,
          "priceAvg30d": 18.66
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.16,
          "priceAvg30d": 19.85
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.32,
          "priceAvg30d": 20.32
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.53,
          "priceAvg30d": 20.58
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.53,
          "priceAvg30d": 20.4
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 12.17,
          "priceAvg30d": 20.09
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 12.17,
          "priceAvg30d": 20.64
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 12.91,
          "priceAvg30d": 22.45
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 13.11,
          "priceAvg30d": 23.57
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 20.59,
          "priceAvg30d": 22.82
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 26.15,
          "priceAvg30d": 23.15
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 13.11,
          "priceAvg30d": 21.08
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.16,
          "priceAvg30d": 17.21
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 8.41,
          "priceAvg30d": 12.73
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 8.41,
          "priceAvg30d": 11.86
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 8.34,
          "priceAvg30d": 9.95
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 8.34,
          "priceAvg30d": 9.69
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.28,
          "priceAvg30d": 8.88
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 2.9,
          "priceAvg30d": 7.84
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 5.01,
          "priceAvg30d": 7.6
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 8.39,
          "priceAvg30d": 10.09
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 8.46,
          "priceAvg30d": 11.62
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 8.15,
          "priceAvg30d": 12.0
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 8.42,
          "priceAvg30d": 14.0
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 8.42,
          "priceAvg30d": 15.82
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.42,
          "priceAvg30d": 20.34
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.93,
          "priceAvg30d": 23.48
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.42,
          "priceAvg30d": 25.94
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.02,
          "priceAvg30d": 26.16
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.02,
          "priceAvg30d": 26.16
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.34,
          "priceAvg30d": 25.69
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.34,
          "priceAvg30d": 25.37
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 24.85
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.51,
          "priceAvg30d": 24.2
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.53,
          "priceAvg30d": 24.39
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.4,
          "priceAvg30d": 24.01
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.36,
          "priceAvg30d": 24.73
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.36,
          "priceAvg30d": 22.7
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 21.39,
          "priceAvg30d": 22.01
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 18.97
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 13.11,
          "priceAvg30d": 18.87
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 15.65
        }
      ],
      "avg": 13.64,
      "max": 26.15,
      "maxBlock": 17,
      "min": 2.9,
      "minBlock": 25,
      "spread3h": 5.08,
      "spreadLowAvg": 7.8,
      "spreadHighAvg": 12.88,
      "avg30d": 18.68,
      "spread30dAvg": 15.66,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.92,
          "priceAvg30d": 17.95
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.77,
          "priceAvg30d": 17.15
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 11.29,
          "priceAvg30d": 16.49
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 11.29,
          "priceAvg30d": 16.6
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.0,
          "priceAvg30d": 17.22
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 11.29,
          "priceAvg30d": 18.55
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 11.29,
          "priceAvg30d": 19.37
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 11.29,
          "priceAvg30d": 20.34
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 11.29,
          "priceAvg30d": 20.46
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 20.71
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 11.29,
          "priceAvg30d": 20.67
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 15.89,
          "priceAvg30d": 20.54
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 16.81,
          "priceAvg30d": 21.83
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.42,
          "priceAvg30d": 23.14
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 27.24,
          "priceAvg30d": 24.33
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 29.36,
          "priceAvg30d": 23.47
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 28.58,
          "priceAvg30d": 23.84
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.9,
          "priceAvg30d": 21.55
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 20.8,
          "priceAvg30d": 18.14
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 16.4,
          "priceAvg30d": 14.97
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.29,
          "priceAvg30d": 13.46
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.49,
          "priceAvg30d": 12.28
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.49,
          "priceAvg30d": 11.79
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.55,
          "priceAvg30d": 11.78
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.25,
          "priceAvg30d": 10.36
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.25,
          "priceAvg30d": 10.19
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.74,
          "priceAvg30d": 12.42
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.29,
          "priceAvg30d": 13.69
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.29,
          "priceAvg30d": 13.86
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.74,
          "priceAvg30d": 15.86
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 11.29,
          "priceAvg30d": 17.85
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 17.53,
          "priceAvg30d": 21.5
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.93,
          "priceAvg30d": 23.69
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.42,
          "priceAvg30d": 25.94
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.02,
          "priceAvg30d": 26.16
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.02,
          "priceAvg30d": 26.16
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 24.34,
          "priceAvg30d": 25.69
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.34,
          "priceAvg30d": 25.37
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 17.53,
          "priceAvg30d": 25.25
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 17.51,
          "priceAvg30d": 24.58
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 17.53,
          "priceAvg30d": 25.33
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.4,
          "priceAvg30d": 24.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.36,
          "priceAvg30d": 24.95
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.36,
          "priceAvg30d": 23.31
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 21.39,
          "priceAvg30d": 23.22
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 11.29,
          "priceAvg30d": 20.21
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 18.15,
          "priceAvg30d": 19.98
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.49,
          "priceAvg30d": 15.91
        }
      ],
      "avg": 16.85,
      "max": 29.36,
      "maxBlock": 16,
      "min": 10.25,
      "minBlock": 25,
      "spread3h": 13.49,
      "spreadLowAvg": 10.63,
      "spreadHighAvg": 24.12,
      "avg30d": 19.64,
      "spread30dAvg": 13.99,
      "historyDays": 30
    }
  }
};
