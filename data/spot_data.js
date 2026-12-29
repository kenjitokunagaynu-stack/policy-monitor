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
  "targetDate": "2026-12-29",
  "fetchedAt": "2026-12-29T14:17:44+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 22.07,
        "priceAvg30d": 22.05
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 20.9,
        "priceAvg30d": 21.28
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 20.65,
        "priceAvg30d": 20.9
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 20.9,
        "priceAvg30d": 21.01
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 20.99,
        "priceAvg30d": 21.16
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 22.11,
        "priceAvg30d": 21.9
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 22.39,
        "priceAvg30d": 22.05
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 22.59,
        "priceAvg30d": 22.21
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 22.75,
        "priceAvg30d": 22.45
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 23.21,
        "priceAvg30d": 22.47
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 22.59,
        "priceAvg30d": 22.82
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 23.23,
        "priceAvg30d": 23.26
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 24.78,
        "priceAvg30d": 24.25
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 26.98,
        "priceAvg30d": 25.7
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 27.44,
        "priceAvg30d": 26.69
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 27.44,
        "priceAvg30d": 26.62
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 25.99,
        "priceAvg30d": 26.72
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 23.62,
        "priceAvg30d": 26.82
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 19.51,
        "priceAvg30d": 24.81
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 15.54,
        "priceAvg30d": 22.46
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 15.5,
        "priceAvg30d": 21.03
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 11.7,
        "priceAvg30d": 19.48
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 10.77,
        "priceAvg30d": 18.69
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 10.51,
        "priceAvg30d": 18.19
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 11.59,
        "priceAvg30d": 17.08
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 10.86,
        "priceAvg30d": 16.93
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 11.29,
        "priceAvg30d": 19.24
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 11.64,
        "priceAvg30d": 21.14
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 10.49,
        "priceAvg30d": 21.85
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 12.13,
        "priceAvg30d": 23.4
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 18.05,
        "priceAvg30d": 25.39
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 20.0,
        "priceAvg30d": 27.58
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 24.06,
        "priceAvg30d": 29.15
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 25.99,
        "priceAvg30d": 29.88
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 25.99,
        "priceAvg30d": 29.41
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 25.99,
        "priceAvg30d": 29.31
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 26.98,
        "priceAvg30d": 28.84
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 27.0,
        "priceAvg30d": 28.5
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 25.99,
        "priceAvg30d": 28.05
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 25.99,
        "priceAvg30d": 27.68
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 25.99,
        "priceAvg30d": 27.69
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 25.99,
        "priceAvg30d": 27.27
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 25.99,
        "priceAvg30d": 26.82
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 25.29,
        "priceAvg30d": 26.3
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.99,
        "priceAvg30d": 25.72
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 23.7,
        "priceAvg30d": 24.22
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 23.54,
        "priceAvg30d": 24.02
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 20.97,
        "priceAvg30d": 21.81
      }
    ],
    "avg": 21.16,
    "max": 27.44,
    "maxBlock": 15,
    "min": 10.49,
    "minBlock": 29,
    "spread3h": 11.35,
    "spreadLowAvg": 13.99,
    "spreadHighAvg": 25.34,
    "avg30d": 24.01,
    "spread30dAvg": 12.16,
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
          "price": 23.64,
          "priceAvg30d": 27.94
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 25.76,
          "priceAvg30d": 23.88
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.86,
          "priceAvg30d": 23.07
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 28.17,
          "priceAvg30d": 23.98
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 28.17,
          "priceAvg30d": 24.02
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.75,
          "priceAvg30d": 24.31
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.75,
          "priceAvg30d": 25.15
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.75,
          "priceAvg30d": 24.99
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.75,
          "priceAvg30d": 25.1
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.75,
          "priceAvg30d": 25.34
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.91,
          "priceAvg30d": 25.9
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.99,
          "priceAvg30d": 26.45
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 35.01,
          "priceAvg30d": 28.12
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 48.07,
          "priceAvg30d": 31.42
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 37.63,
          "priceAvg30d": 29.02
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 35.0,
          "priceAvg30d": 29.95
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.8,
          "priceAvg30d": 28.2
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 28.09,
          "priceAvg30d": 28.48
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 22.39,
          "priceAvg30d": 26.63
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 20.99,
          "priceAvg30d": 24.33
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.17,
          "priceAvg30d": 23.06
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 20.99,
          "priceAvg30d": 22.31
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 20.99,
          "priceAvg30d": 23.37
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 20.99,
          "priceAvg30d": 22.69
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 20.98,
          "priceAvg30d": 21.52
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 20.98,
          "priceAvg30d": 20.25
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.27,
          "priceAvg30d": 24.36
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.98,
          "priceAvg30d": 27.43
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 20.99,
          "priceAvg30d": 27.82
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.62,
          "priceAvg30d": 31.61
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 27.78,
          "priceAvg30d": 32.35
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 28.8,
          "priceAvg30d": 35.82
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 35.0,
          "priceAvg30d": 35.93
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.0,
          "priceAvg30d": 36.19
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 27.52,
          "priceAvg30d": 35.0
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.01,
          "priceAvg30d": 34.92
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.5,
          "priceAvg30d": 34.77
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 29.85,
          "priceAvg30d": 33.27
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.44,
          "priceAvg30d": 31.33
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.44,
          "priceAvg30d": 30.77
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.99,
          "priceAvg30d": 30.84
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.99,
          "priceAvg30d": 29.74
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.77,
          "priceAvg30d": 28.59
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.99,
          "priceAvg30d": 29.09
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.76,
          "priceAvg30d": 28.04
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.7,
          "priceAvg30d": 25.72
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.7,
          "priceAvg30d": 27.53
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 22.75,
          "priceAvg30d": 25.35
        }
      ],
      "avg": 26.25,
      "max": 48.07,
      "maxBlock": 14,
      "min": 20.98,
      "minBlock": 25,
      "spread3h": 9.69,
      "spreadLowAvg": 21.2,
      "spreadHighAvg": 30.89,
      "avg30d": 27.83,
      "spread30dAvg": 12.17,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.64,
          "priceAvg30d": 22.07
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.19,
          "priceAvg30d": 19.91
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.69,
          "priceAvg30d": 20.15
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.31,
          "priceAvg30d": 20.77
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.42,
          "priceAvg30d": 21.38
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.11,
          "priceAvg30d": 22.26
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.39,
          "priceAvg30d": 22.54
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.59,
          "priceAvg30d": 22.53
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.39,
          "priceAvg30d": 22.63
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.43,
          "priceAvg30d": 22.77
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.91,
          "priceAvg30d": 23.2
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.99,
          "priceAvg30d": 23.72
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 35.01,
          "priceAvg30d": 24.84
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 48.07,
          "priceAvg30d": 27.47
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 37.63,
          "priceAvg30d": 27.36
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 35.0,
          "priceAvg30d": 26.76
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 27.44,
          "priceAvg30d": 25.94
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 23.91,
          "priceAvg30d": 25.7
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 22.39,
          "priceAvg30d": 23.88
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.51,
          "priceAvg30d": 21.75
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.05,
          "priceAvg30d": 19.39
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 13.97,
          "priceAvg30d": 18.1
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 12.11,
          "priceAvg30d": 17.21
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.29,
          "priceAvg30d": 17.28
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 17.03,
          "priceAvg30d": 16.34
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 14.55,
          "priceAvg30d": 15.56
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.05,
          "priceAvg30d": 17.51
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 13.97,
          "priceAvg30d": 20.59
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 14.55,
          "priceAvg30d": 22.36
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 18.08,
          "priceAvg30d": 25.29
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 19.43,
          "priceAvg30d": 28.26
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.19,
          "priceAvg30d": 30.59
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.1,
          "priceAvg30d": 31.14
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.17,
          "priceAvg30d": 32.23
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.2,
          "priceAvg30d": 31.47
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.01,
          "priceAvg30d": 31.18
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.5,
          "priceAvg30d": 31.06
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 29.85,
          "priceAvg30d": 30.37
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.44,
          "priceAvg30d": 29.85
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.44,
          "priceAvg30d": 29.65
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.99,
          "priceAvg30d": 29.54
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.99,
          "priceAvg30d": 28.44
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.0,
          "priceAvg30d": 26.97
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.99,
          "priceAvg30d": 28.18
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.76,
          "priceAvg30d": 26.12
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.7,
          "priceAvg30d": 23.6
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.7,
          "priceAvg30d": 23.06
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 20.65,
          "priceAvg30d": 21.88
        }
      ],
      "avg": 23.43,
      "max": 48.07,
      "maxBlock": 14,
      "min": 11.29,
      "minBlock": 24,
      "spread3h": 15.2,
      "spreadLowAvg": 15.63,
      "spreadHighAvg": 30.83,
      "avg30d": 24.39,
      "spread30dAvg": 14.53,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 30.5,
          "priceAvg30d": 24.68
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.19,
          "priceAvg30d": 23.97
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 21.69,
          "priceAvg30d": 23.72
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 21.31,
          "priceAvg30d": 23.56
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 21.42,
          "priceAvg30d": 23.43
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.11,
          "priceAvg30d": 23.51
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.39,
          "priceAvg30d": 23.6
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.59,
          "priceAvg30d": 23.51
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.39,
          "priceAvg30d": 23.62
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.43,
          "priceAvg30d": 23.73
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 23.91,
          "priceAvg30d": 24.03
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.99,
          "priceAvg30d": 24.48
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 35.01,
          "priceAvg30d": 25.63
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 48.07,
          "priceAvg30d": 28.29
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 40.48,
          "priceAvg30d": 29.97
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 43.85,
          "priceAvg30d": 30.17
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 41.77,
          "priceAvg30d": 29.86
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.99,
          "priceAvg30d": 30.07
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 22.39,
          "priceAvg30d": 29.34
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.51,
          "priceAvg30d": 27.86
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.05,
          "priceAvg30d": 27.16
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 13.97,
          "priceAvg30d": 25.71
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 12.11,
          "priceAvg30d": 25.01
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.29,
          "priceAvg30d": 24.57
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 18.05,
          "priceAvg30d": 23.98
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 14.55,
          "priceAvg30d": 23.55
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 18.05,
          "priceAvg30d": 25.48
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 13.97,
          "priceAvg30d": 27.08
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 14.55,
          "priceAvg30d": 26.97
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 18.08,
          "priceAvg30d": 28.65
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 19.43,
          "priceAvg30d": 30.0
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.19,
          "priceAvg30d": 31.6
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.1,
          "priceAvg30d": 32.79
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.17,
          "priceAvg30d": 34.15
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 26.2,
          "priceAvg30d": 33.34
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.01,
          "priceAvg30d": 32.93
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 27.5,
          "priceAvg30d": 32.35
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 29.85,
          "priceAvg30d": 31.99
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.44,
          "priceAvg30d": 31.58
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 27.44,
          "priceAvg30d": 31.02
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.99,
          "priceAvg30d": 30.93
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.99,
          "priceAvg30d": 29.83
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.99,
          "priceAvg30d": 28.08
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.99,
          "priceAvg30d": 30.21
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 31.29,
          "priceAvg30d": 29.9
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.99,
          "priceAvg30d": 26.3
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.25,
          "priceAvg30d": 25.23
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 20.65,
          "priceAvg30d": 24.25
        }
      ],
      "avg": 24.42,
      "max": 48.07,
      "maxBlock": 14,
      "min": 11.29,
      "minBlock": 24,
      "spread3h": 19.37,
      "spreadLowAvg": 15.8,
      "spreadHighAvg": 35.17,
      "avg30d": 27.53,
      "spread30dAvg": 10.55,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 23.1
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 23.34
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.43,
          "priceAvg30d": 23.37
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.58,
          "priceAvg30d": 23.3
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.12,
          "priceAvg30d": 23.51
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.11,
          "priceAvg30d": 23.75
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.39,
          "priceAvg30d": 23.95
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.59,
          "priceAvg30d": 23.97
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.39,
          "priceAvg30d": 23.97
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.43,
          "priceAvg30d": 24.11
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 21.18,
          "priceAvg30d": 24.37
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 21.66,
          "priceAvg30d": 24.56
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.59,
          "priceAvg30d": 25.29
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.99,
          "priceAvg30d": 26.57
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.9,
          "priceAvg30d": 27.71
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.57,
          "priceAvg30d": 28.09
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.99,
          "priceAvg30d": 27.98
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.18,
          "priceAvg30d": 27.44
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.51,
          "priceAvg30d": 26.62
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.51,
          "priceAvg30d": 24.96
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.05,
          "priceAvg30d": 23.99
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 13.97,
          "priceAvg30d": 23.02
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 12.11,
          "priceAvg30d": 22.55
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.29,
          "priceAvg30d": 21.36
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.92,
          "priceAvg30d": 20.25
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.97,
          "priceAvg30d": 20.56
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 13.97,
          "priceAvg30d": 22.69
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 13.97,
          "priceAvg30d": 23.93
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 14.55,
          "priceAvg30d": 24.14
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 18.08,
          "priceAvg30d": 25.65
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 19.43,
          "priceAvg30d": 27.25
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.19,
          "priceAvg30d": 28.93
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.59,
          "priceAvg30d": 30.77
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.17,
          "priceAvg30d": 30.72
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.96,
          "priceAvg30d": 30.52
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.01,
          "priceAvg30d": 30.47
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.98,
          "priceAvg30d": 29.6
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.58,
          "priceAvg30d": 29.49
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.28,
          "priceAvg30d": 28.97
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.1,
          "priceAvg30d": 28.39
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.21,
          "priceAvg30d": 28.33
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.43,
          "priceAvg30d": 28.08
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.54,
          "priceAvg30d": 27.64
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.21,
          "priceAvg30d": 27.58
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.96,
          "priceAvg30d": 27.4
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.29,
          "priceAvg30d": 25.58
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.33,
          "priceAvg30d": 25.1
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 19.57,
          "priceAvg30d": 24.0
        }
      ],
      "avg": 20.79,
      "max": 27.01,
      "maxBlock": 36,
      "min": 11.29,
      "minBlock": 24,
      "spread3h": 10.43,
      "spreadLowAvg": 14.17,
      "spreadHighAvg": 24.59,
      "avg30d": 25.77,
      "spread30dAvg": 9.2,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 17.16
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 16.8
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.55,
          "priceAvg30d": 15.14
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 18.55,
          "priceAvg30d": 15.26
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.12,
          "priceAvg30d": 16.41
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.11,
          "priceAvg30d": 16.7
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.39,
          "priceAvg30d": 17.21
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.59,
          "priceAvg30d": 18.57
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.39,
          "priceAvg30d": 18.78
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.43,
          "priceAvg30d": 18.63
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 21.18,
          "priceAvg30d": 18.61
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 11.29,
          "priceAvg30d": 18.22
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 20.3,
          "priceAvg30d": 19.05
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.99,
          "priceAvg30d": 20.76
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.9,
          "priceAvg30d": 22.45
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.57,
          "priceAvg30d": 21.41
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.99,
          "priceAvg30d": 21.61
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 21.18,
          "priceAvg30d": 22.64
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.51,
          "priceAvg30d": 21.88
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.51,
          "priceAvg30d": 19.41
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.05,
          "priceAvg30d": 19.22
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 13.97,
          "priceAvg30d": 17.73
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 12.11,
          "priceAvg30d": 18.32
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.29,
          "priceAvg30d": 18.13
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.92,
          "priceAvg30d": 15.42
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.97,
          "priceAvg30d": 15.03
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 13.97,
          "priceAvg30d": 18.88
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 13.97,
          "priceAvg30d": 20.12
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 14.55,
          "priceAvg30d": 19.98
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 18.08,
          "priceAvg30d": 21.27
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 19.43,
          "priceAvg30d": 20.67
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.19,
          "priceAvg30d": 23.13
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.59,
          "priceAvg30d": 23.08
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.17,
          "priceAvg30d": 24.31
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.96,
          "priceAvg30d": 24.01
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 27.01,
          "priceAvg30d": 23.91
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.98,
          "priceAvg30d": 24.11
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.58,
          "priceAvg30d": 23.74
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.28,
          "priceAvg30d": 23.9
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.1,
          "priceAvg30d": 22.96
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.21,
          "priceAvg30d": 23.92
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.43,
          "priceAvg30d": 22.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.54,
          "priceAvg30d": 24.0
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.21,
          "priceAvg30d": 22.62
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.96,
          "priceAvg30d": 22.4
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.29,
          "priceAvg30d": 18.61
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.33,
          "priceAvg30d": 18.23
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 13.32
        }
      ],
      "avg": 20.32,
      "max": 27.01,
      "maxBlock": 36,
      "min": 11.29,
      "minBlock": 12,
      "spread3h": 1.89,
      "spreadLowAvg": 22.7,
      "spreadHighAvg": 24.59,
      "avg30d": 20.01,
      "spread30dAvg": 10.27,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 17.16
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 16.8
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.55,
          "priceAvg30d": 15.14
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 18.55,
          "priceAvg30d": 15.25
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.12,
          "priceAvg30d": 16.35
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.11,
          "priceAvg30d": 16.68
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.39,
          "priceAvg30d": 17.2
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.59,
          "priceAvg30d": 18.55
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.39,
          "priceAvg30d": 18.77
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.43,
          "priceAvg30d": 18.62
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.38,
          "priceAvg30d": 18.58
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 11.29,
          "priceAvg30d": 18.14
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 20.3,
          "priceAvg30d": 18.91
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.99,
          "priceAvg30d": 20.76
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.9,
          "priceAvg30d": 22.45
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.57,
          "priceAvg30d": 21.41
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.31,
          "priceAvg30d": 21.61
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.0,
          "priceAvg30d": 22.54
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.51,
          "priceAvg30d": 21.78
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 18.51,
          "priceAvg30d": 19.41
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 18.05,
          "priceAvg30d": 19.22
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 13.97,
          "priceAvg30d": 17.73
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 12.11,
          "priceAvg30d": 18.32
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.29,
          "priceAvg30d": 18.13
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.92,
          "priceAvg30d": 15.42
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.97,
          "priceAvg30d": 15.03
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 13.97,
          "priceAvg30d": 18.88
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 13.97,
          "priceAvg30d": 20.12
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 14.55,
          "priceAvg30d": 19.98
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 18.08,
          "priceAvg30d": 21.27
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 19.43,
          "priceAvg30d": 20.67
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 22.19,
          "priceAvg30d": 23.13
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.59,
          "priceAvg30d": 23.08
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.94,
          "priceAvg30d": 24.22
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.55,
          "priceAvg30d": 23.95
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 18.55,
          "priceAvg30d": 23.88
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 18.55,
          "priceAvg30d": 24.07
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 20.1,
          "priceAvg30d": 23.7
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 20.3,
          "priceAvg30d": 23.85
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 20.1,
          "priceAvg30d": 22.92
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.21,
          "priceAvg30d": 23.92
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.43,
          "priceAvg30d": 22.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.54,
          "priceAvg30d": 24.0
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.21,
          "priceAvg30d": 22.58
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.96,
          "priceAvg30d": 22.4
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.29,
          "priceAvg30d": 18.61
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.33,
          "priceAvg30d": 18.23
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 12.85
        }
      ],
      "avg": 19.24,
      "max": 25.9,
      "maxBlock": 15,
      "min": 10.38,
      "minBlock": 11,
      "spread3h": -0.42,
      "spreadLowAvg": 20.5,
      "spreadHighAvg": 20.08,
      "avg30d": 19.98,
      "spread30dAvg": 9.88,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 16.0
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 14.77
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.55,
          "priceAvg30d": 14.0
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 18.55,
          "priceAvg30d": 14.2
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.12,
          "priceAvg30d": 15.14
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.11,
          "priceAvg30d": 15.47
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.39,
          "priceAvg30d": 16.01
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.59,
          "priceAvg30d": 16.89
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.39,
          "priceAvg30d": 16.98
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.43,
          "priceAvg30d": 17.22
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.38,
          "priceAvg30d": 17.17
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 11.29,
          "priceAvg30d": 17.19
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 20.3,
          "priceAvg30d": 17.92
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.99,
          "priceAvg30d": 19.61
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.9,
          "priceAvg30d": 21.32
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.57,
          "priceAvg30d": 20.74
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 16.38,
          "priceAvg30d": 20.99
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.0,
          "priceAvg30d": 19.35
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.49,
          "priceAvg30d": 16.41
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.04,
          "priceAvg30d": 13.72
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.25,
          "priceAvg30d": 13.19
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.09,
          "priceAvg30d": 12.01
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.09,
          "priceAvg30d": 11.46
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.09,
          "priceAvg30d": 11.37
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.05,
          "priceAvg30d": 10.41
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.35,
          "priceAvg30d": 9.98
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.93,
          "priceAvg30d": 11.7
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.09,
          "priceAvg30d": 12.95
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.37,
          "priceAvg30d": 12.65
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.74,
          "priceAvg30d": 14.33
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.37,
          "priceAvg30d": 15.55
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 16.84,
          "priceAvg30d": 17.98
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.59,
          "priceAvg30d": 20.15
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.94,
          "priceAvg30d": 22.31
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.55,
          "priceAvg30d": 22.52
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 18.55,
          "priceAvg30d": 22.5
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 18.55,
          "priceAvg30d": 22.06
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 20.1,
          "priceAvg30d": 21.66
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 20.3,
          "priceAvg30d": 21.48
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 20.1,
          "priceAvg30d": 20.89
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.21,
          "priceAvg30d": 21.59
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.43,
          "priceAvg30d": 20.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.54,
          "priceAvg30d": 21.33
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.21,
          "priceAvg30d": 19.92
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.96,
          "priceAvg30d": 19.95
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.29,
          "priceAvg30d": 16.96
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.33,
          "priceAvg30d": 16.72
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 12.49
        }
      ],
      "avg": 17.5,
      "max": 25.9,
      "maxBlock": 15,
      "min": 9.04,
      "minBlock": 20,
      "spread3h": 6.71,
      "spreadLowAvg": 12.05,
      "spreadHighAvg": 18.75,
      "avg30d": 17.04,
      "spread30dAvg": 10.78,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.42,
          "priceAvg30d": 13.25
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.42,
          "priceAvg30d": 12.13
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.42,
          "priceAvg30d": 11.83
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.42,
          "priceAvg30d": 11.98
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.41,
          "priceAvg30d": 12.41
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 14.81,
          "priceAvg30d": 13.93
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.74,
          "priceAvg30d": 14.58
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.41,
          "priceAvg30d": 15.7
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.41,
          "priceAvg30d": 16.02
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.41,
          "priceAvg30d": 16.22
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.01,
          "priceAvg30d": 16.08
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.42,
          "priceAvg30d": 15.81
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.37,
          "priceAvg30d": 15.41
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.37,
          "priceAvg30d": 16.73
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 9.37,
          "priceAvg30d": 18.02
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 9.37,
          "priceAvg30d": 17.82
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 9.42,
          "priceAvg30d": 18.6
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.0,
          "priceAvg30d": 16.45
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 2.0,
          "priceAvg30d": 13.09
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 0.01,
          "priceAvg30d": 10.31
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 2.5,
          "priceAvg30d": 10.52
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 0.01,
          "priceAvg30d": 8.76
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 0.01,
          "priceAvg30d": 8.17
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 0.01,
          "priceAvg30d": 7.39
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 0.01,
          "priceAvg30d": 6.59
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 2.5,
          "priceAvg30d": 6.36
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 8.32,
          "priceAvg30d": 8.46
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.09,
          "priceAvg30d": 9.67
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.37,
          "priceAvg30d": 9.67
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.74,
          "priceAvg30d": 10.57
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.37,
          "priceAvg30d": 10.68
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 0.01,
          "priceAvg30d": 15.1
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 0.01,
          "priceAvg30d": 17.66
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 3.5,
          "priceAvg30d": 20.44
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 5.01,
          "priceAvg30d": 21.08
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 8.31,
          "priceAvg30d": 21.48
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 10.41,
          "priceAvg30d": 21.1
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 10.41,
          "priceAvg30d": 20.31
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 10.41,
          "priceAvg30d": 19.68
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 10.41,
          "priceAvg30d": 18.78
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 10.41,
          "priceAvg30d": 19.14
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 10.41,
          "priceAvg30d": 18.31
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 10.41,
          "priceAvg30d": 19.23
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 8.46,
          "priceAvg30d": 17.4
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 8.43,
          "priceAvg30d": 16.49
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 8.23,
          "priceAvg30d": 13.89
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 8.23,
          "priceAvg30d": 13.87
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 8.2,
          "priceAvg30d": 11.57
        }
      ],
      "avg": 7.8,
      "max": 15.0,
      "maxBlock": 18,
      "min": 0.01,
      "minBlock": 20,
      "spread3h": 0.62,
      "spreadLowAvg": 4.82,
      "spreadHighAvg": 5.45,
      "avg30d": 14.56,
      "spread30dAvg": 11.09,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 15.18
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.57,
          "priceAvg30d": 14.45
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.55,
          "priceAvg30d": 13.63
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 18.55,
          "priceAvg30d": 13.71
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.12,
          "priceAvg30d": 14.28
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.11,
          "priceAvg30d": 15.23
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.39,
          "priceAvg30d": 15.89
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.59,
          "priceAvg30d": 16.8
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.39,
          "priceAvg30d": 16.98
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.43,
          "priceAvg30d": 17.22
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.38,
          "priceAvg30d": 17.17
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 11.29,
          "priceAvg30d": 17.19
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 20.3,
          "priceAvg30d": 17.92
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 23.99,
          "priceAvg30d": 19.61
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.9,
          "priceAvg30d": 21.32
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.57,
          "priceAvg30d": 20.74
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 16.38,
          "priceAvg30d": 20.99
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.0,
          "priceAvg30d": 19.35
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.49,
          "priceAvg30d": 16.1
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.04,
          "priceAvg30d": 13.32
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.25,
          "priceAvg30d": 12.17
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.09,
          "priceAvg30d": 11.37
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.09,
          "priceAvg30d": 10.86
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.09,
          "priceAvg30d": 10.83
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.05,
          "priceAvg30d": 9.7
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.35,
          "priceAvg30d": 9.03
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.93,
          "priceAvg30d": 10.89
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.09,
          "priceAvg30d": 11.63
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
          "price": 10.25,
          "priceAvg30d": 12.83
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.25,
          "priceAvg30d": 14.05
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.49,
          "priceAvg30d": 17.56
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 11.29,
          "priceAvg30d": 20.15
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 18.55,
          "priceAvg30d": 22.31
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 18.55,
          "priceAvg30d": 22.52
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 18.55,
          "priceAvg30d": 22.5
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 18.55,
          "priceAvg30d": 22.06
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 20.1,
          "priceAvg30d": 21.66
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 20.3,
          "priceAvg30d": 21.48
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 20.1,
          "priceAvg30d": 20.89
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.21,
          "priceAvg30d": 21.59
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.43,
          "priceAvg30d": 20.62
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.54,
          "priceAvg30d": 21.17
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.21,
          "priceAvg30d": 19.68
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.48,
          "priceAvg30d": 19.66
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.39,
          "priceAvg30d": 16.81
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 18.55,
          "priceAvg30d": 16.54
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.29,
          "priceAvg30d": 12.34
        }
      ],
      "avg": 16.87,
      "max": 25.9,
      "maxBlock": 15,
      "min": 9.04,
      "minBlock": 20,
      "spread3h": 6.71,
      "spreadLowAvg": 12.05,
      "spreadHighAvg": 18.75,
      "avg30d": 16.69,
      "spread30dAvg": 11.34,
      "historyDays": 30
    }
  }
};
