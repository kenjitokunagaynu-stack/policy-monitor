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
  "targetDate": "2026-12-18",
  "fetchedAt": "2026-12-18T12:13:25+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 21.8,
        "priceAvg30d": 24.86
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 21.3,
        "priceAvg30d": 24.28
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 21.21,
        "priceAvg30d": 24.02
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 21.21,
        "priceAvg30d": 24.17
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 21.27,
        "priceAvg30d": 24.35
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 21.74,
        "priceAvg30d": 25.3
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 22.02,
        "priceAvg30d": 25.54
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 22.03,
        "priceAvg30d": 25.8
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 22.61,
        "priceAvg30d": 26.05
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 23.08,
        "priceAvg30d": 26.3
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 23.3,
        "priceAvg30d": 26.83
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 23.1,
        "priceAvg30d": 27.28
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 23.89,
        "priceAvg30d": 29.15
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 25.63,
        "priceAvg30d": 30.4
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 25.02,
        "priceAvg30d": 30.62
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 24.36,
        "priceAvg30d": 29.73
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 23.44,
        "priceAvg30d": 29.33
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 23.51,
        "priceAvg30d": 28.54
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 22.14,
        "priceAvg30d": 25.88
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 20.29,
        "priceAvg30d": 23.55
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 16.39,
        "priceAvg30d": 22.29
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 11.57,
        "priceAvg30d": 21.03
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 10.52,
        "priceAvg30d": 20.33
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 10.52,
        "priceAvg30d": 19.38
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 9.93,
        "priceAvg30d": 17.64
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 9.93,
        "priceAvg30d": 17.6
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 12.97,
        "priceAvg30d": 21.42
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 17.11,
        "priceAvg30d": 23.0
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 20.68,
        "priceAvg30d": 23.79
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 21.65,
        "priceAvg30d": 26.21
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 23.65,
        "priceAvg30d": 29.16
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 26.41,
        "priceAvg30d": 32.04
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 27.9,
        "priceAvg30d": 33.71
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 29.99,
        "priceAvg30d": 34.57
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 28.72,
        "priceAvg30d": 34.56
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 28.02,
        "priceAvg30d": 34.39
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 29.97,
        "priceAvg30d": 33.82
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 29.17,
        "priceAvg30d": 33.5
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 27.29,
        "priceAvg30d": 33.01
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 27.02,
        "priceAvg30d": 32.34
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 26.44,
        "priceAvg30d": 32.25
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 26.25,
        "priceAvg30d": 31.73
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 26.25,
        "priceAvg30d": 31.27
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 25.83,
        "priceAvg30d": 30.07
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 24.79,
        "priceAvg30d": 29.94
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 23.89,
        "priceAvg30d": 28.2
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 23.45,
        "priceAvg30d": 27.81
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 21.27,
        "priceAvg30d": 25.17
      }
    ],
    "avg": 22.3,
    "max": 29.99,
    "maxBlock": 34,
    "min": 9.93,
    "minBlock": 25,
    "spread3h": 15.34,
    "spreadLowAvg": 12.1,
    "spreadHighAvg": 27.44,
    "avg30d": 27.34,
    "spread30dAvg": 15.02,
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
          "price": 24.34,
          "priceAvg30d": 29.37
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.34,
          "priceAvg30d": 23.99
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.34,
          "priceAvg30d": 23.41
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.34,
          "priceAvg30d": 23.83
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.73,
          "priceAvg30d": 24.46
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.61,
          "priceAvg30d": 25.0
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 25.26,
          "priceAvg30d": 25.64
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.61,
          "priceAvg30d": 26.18
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.61,
          "priceAvg30d": 26.16
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 24.61,
          "priceAvg30d": 26.56
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.08,
          "priceAvg30d": 27.39
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.76,
          "priceAvg30d": 28.26
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 23.78,
          "priceAvg30d": 29.09
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.61,
          "priceAvg30d": 32.18
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 24.61,
          "priceAvg30d": 28.59
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 24.61,
          "priceAvg30d": 28.69
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 24.61,
          "priceAvg30d": 27.94
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.61,
          "priceAvg30d": 26.9
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 24.61,
          "priceAvg30d": 25.12
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.61,
          "priceAvg30d": 22.84
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 24.61,
          "priceAvg30d": 21.38
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.61,
          "priceAvg30d": 20.72
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 12.0,
          "priceAvg30d": 21.98
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 16.58,
          "priceAvg30d": 20.6
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.81,
          "priceAvg30d": 20.04
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 16.86,
          "priceAvg30d": 18.67
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.75,
          "priceAvg30d": 23.25
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.61,
          "priceAvg30d": 26.38
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 12.0,
          "priceAvg30d": 27.97
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.75,
          "priceAvg30d": 31.51
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.75,
          "priceAvg30d": 32.53
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.61,
          "priceAvg30d": 37.33
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.61,
          "priceAvg30d": 38.55
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.0,
          "priceAvg30d": 38.56
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 22.78,
          "priceAvg30d": 38.38
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.75,
          "priceAvg30d": 38.17
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.46,
          "priceAvg30d": 37.06
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.61,
          "priceAvg30d": 34.87
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 22.75,
          "priceAvg30d": 33.58
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 21.79,
          "priceAvg30d": 31.88
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 21.79,
          "priceAvg30d": 31.87
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.75,
          "priceAvg30d": 30.78
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.61,
          "priceAvg30d": 30.18
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.8,
          "priceAvg30d": 29.48
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.1,
          "priceAvg30d": 27.97
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.6,
          "priceAvg30d": 26.34
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.75,
          "priceAvg30d": 28.04
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 13.36,
          "priceAvg30d": 24.41
        }
      ],
      "avg": 22.59,
      "max": 26.46,
      "maxBlock": 37,
      "min": 12.0,
      "minBlock": 23,
      "spread3h": 3.27,
      "spreadLowAvg": 20.01,
      "spreadHighAvg": 23.28,
      "avg30d": 28.21,
      "spread30dAvg": 15.01,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.55,
          "priceAvg30d": 24.49
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.55,
          "priceAvg30d": 21.74
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.58,
          "priceAvg30d": 22.29
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.62,
          "priceAvg30d": 22.37
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.75,
          "priceAvg30d": 23.78
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.74,
          "priceAvg30d": 24.66
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.78,
          "priceAvg30d": 25.57
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.78,
          "priceAvg30d": 25.77
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.02,
          "priceAvg30d": 25.76
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.5,
          "priceAvg30d": 26.03
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.51,
          "priceAvg30d": 26.63
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.39,
          "priceAvg30d": 27.38
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 13.38,
          "priceAvg30d": 28.27
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 13.39,
          "priceAvg30d": 29.82
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 13.37,
          "priceAvg30d": 27.89
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.43,
          "priceAvg30d": 26.73
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.02,
          "priceAvg30d": 26.55
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.02,
          "priceAvg30d": 25.49
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.02,
          "priceAvg30d": 23.31
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 7.5,
          "priceAvg30d": 21.32
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 6.06,
          "priceAvg30d": 18.9
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 7.3,
          "priceAvg30d": 17.45
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 8.66,
          "priceAvg30d": 16.29
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.66,
          "priceAvg30d": 16.38
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.66,
          "priceAvg30d": 15.82
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.0,
          "priceAvg30d": 15.35
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.69,
          "priceAvg30d": 17.92
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.0,
          "priceAvg30d": 20.87
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.35,
          "priceAvg30d": 22.86
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 12.06,
          "priceAvg30d": 26.46
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 19.06,
          "priceAvg30d": 29.53
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 21.8,
          "priceAvg30d": 33.1
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.61,
          "priceAvg30d": 34.28
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.0,
          "priceAvg30d": 35.18
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 22.78,
          "priceAvg30d": 34.71
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.75,
          "priceAvg30d": 34.57
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 26.46,
          "priceAvg30d": 33.94
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 24.61,
          "priceAvg30d": 33.17
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 22.75,
          "priceAvg30d": 32.74
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 21.79,
          "priceAvg30d": 31.72
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 21.79,
          "priceAvg30d": 31.55
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.75,
          "priceAvg30d": 30.29
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.61,
          "priceAvg30d": 29.2
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 22.8,
          "priceAvg30d": 29.84
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.1,
          "priceAvg30d": 27.7
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.6,
          "priceAvg30d": 25.85
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.55,
          "priceAvg30d": 24.59
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 13.36,
          "priceAvg30d": 22.62
        }
      ],
      "avg": 14.39,
      "max": 26.46,
      "maxBlock": 37,
      "min": 6.06,
      "minBlock": 21,
      "spread3h": 14.59,
      "spreadLowAvg": 8.69,
      "spreadHighAvg": 23.28,
      "avg30d": 26.02,
      "spread30dAvg": 16.89,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.21,
          "priceAvg30d": 26.83
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.63,
          "priceAvg30d": 26.68
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.31,
          "priceAvg30d": 26.34
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.3,
          "priceAvg30d": 26.25
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.29,
          "priceAvg30d": 26.1
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.61,
          "priceAvg30d": 26.26
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.82,
          "priceAvg30d": 26.31
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.82,
          "priceAvg30d": 26.34
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 25.05,
          "priceAvg30d": 26.41
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 25.38,
          "priceAvg30d": 26.67
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.93,
          "priceAvg30d": 27.06
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.38,
          "priceAvg30d": 28.04
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 27.32,
          "priceAvg30d": 29.81
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 30.12,
          "priceAvg30d": 31.54
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.1,
          "priceAvg30d": 31.96
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.0,
          "priceAvg30d": 31.86
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.0,
          "priceAvg30d": 30.66
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.0,
          "priceAvg30d": 30.15
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.6,
          "priceAvg30d": 29.33
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.33,
          "priceAvg30d": 27.37
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.98,
          "priceAvg30d": 26.79
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.66,
          "priceAvg30d": 25.43
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.0,
          "priceAvg30d": 24.65
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 22.61,
          "priceAvg30d": 24.2
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 21.67,
          "priceAvg30d": 23.08
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.7,
          "priceAvg30d": 23.04
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 22.99,
          "priceAvg30d": 25.73
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 23.41,
          "priceAvg30d": 27.2
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.89,
          "priceAvg30d": 27.85
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 27.01,
          "priceAvg30d": 29.78
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.03,
          "priceAvg30d": 31.6
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.19,
          "priceAvg30d": 34.92
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 38.16,
          "priceAvg30d": 35.38
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 38.32,
          "priceAvg30d": 36.52
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 38.02,
          "priceAvg30d": 36.14
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.1,
          "priceAvg30d": 35.96
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.09,
          "priceAvg30d": 35.15
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 34.0,
          "priceAvg30d": 35.0
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 30.37,
          "priceAvg30d": 34.65
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 29.98,
          "priceAvg30d": 34.19
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.98,
          "priceAvg30d": 34.0
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.09,
          "priceAvg30d": 33.04
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.28,
          "priceAvg30d": 31.79
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.61,
          "priceAvg30d": 32.48
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.62,
          "priceAvg30d": 32.73
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.29,
          "priceAvg30d": 29.99
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.89,
          "priceAvg30d": 29.19
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.89,
          "priceAvg30d": 27.35
        }
      ],
      "avg": 27.27,
      "max": 38.32,
      "maxBlock": 34,
      "min": 21.67,
      "minBlock": 25,
      "spread3h": 10.7,
      "spreadLowAvg": 22.89,
      "spreadHighAvg": 33.6,
      "avg30d": 29.58,
      "spread30dAvg": 12.11,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 24.21,
          "priceAvg30d": 26.31
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 24.63,
          "priceAvg30d": 26.58
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 24.31,
          "priceAvg30d": 26.7
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 24.3,
          "priceAvg30d": 26.63
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 24.29,
          "priceAvg30d": 26.86
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 24.61,
          "priceAvg30d": 27.2
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 24.82,
          "priceAvg30d": 27.65
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 24.82,
          "priceAvg30d": 27.89
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 25.05,
          "priceAvg30d": 27.99
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 25.38,
          "priceAvg30d": 28.12
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 26.93,
          "priceAvg30d": 28.25
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.38,
          "priceAvg30d": 28.51
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 27.32,
          "priceAvg30d": 29.75
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 30.12,
          "priceAvg30d": 31.32
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 30.1,
          "priceAvg30d": 32.23
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.0,
          "priceAvg30d": 31.99
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 30.0,
          "priceAvg30d": 31.65
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.0,
          "priceAvg30d": 30.25
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.6,
          "priceAvg30d": 28.75
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 24.33,
          "priceAvg30d": 26.31
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.98,
          "priceAvg30d": 25.48
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 21.6,
          "priceAvg30d": 24.54
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 21.32,
          "priceAvg30d": 24.36
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 21.27,
          "priceAvg30d": 23.26
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 21.27,
          "priceAvg30d": 21.85
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 21.27,
          "priceAvg30d": 22.18
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 21.81,
          "priceAvg30d": 24.66
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.3,
          "priceAvg30d": 25.94
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.89,
          "priceAvg30d": 26.59
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 27.01,
          "priceAvg30d": 28.83
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.03,
          "priceAvg30d": 31.17
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.19,
          "priceAvg30d": 33.52
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 38.16,
          "priceAvg30d": 35.1
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 38.01,
          "priceAvg30d": 35.62
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 38.02,
          "priceAvg30d": 35.75
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 35.1,
          "priceAvg30d": 35.86
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.09,
          "priceAvg30d": 35.16
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.11,
          "priceAvg30d": 35.09
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 28.15,
          "priceAvg30d": 34.41
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 29.98,
          "priceAvg30d": 33.9
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.98,
          "priceAvg30d": 33.76
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.09,
          "priceAvg30d": 33.64
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.28,
          "priceAvg30d": 33.16
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.61,
          "priceAvg30d": 32.49
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.62,
          "priceAvg30d": 32.48
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.29,
          "priceAvg30d": 29.99
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.89,
          "priceAvg30d": 29.35
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.89,
          "priceAvg30d": 27.53
        }
      ],
      "avg": 26.97,
      "max": 38.16,
      "maxBlock": 33,
      "min": 21.27,
      "minBlock": 24,
      "spread3h": 11.19,
      "spreadLowAvg": 21.88,
      "spreadHighAvg": 33.06,
      "avg30d": 29.51,
      "spread30dAvg": 12.32,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.38,
          "priceAvg30d": 21.54
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.37,
          "priceAvg30d": 21.4
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.37,
          "priceAvg30d": 20.36
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.37,
          "priceAvg30d": 20.31
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.37,
          "priceAvg30d": 21.17
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.52,
          "priceAvg30d": 22.55
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.38,
          "priceAvg30d": 23.55
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.52,
          "priceAvg30d": 25.13
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.38,
          "priceAvg30d": 25.58
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 25.41
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 11.29,
          "priceAvg30d": 25.43
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 11.29,
          "priceAvg30d": 24.95
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.29,
          "priceAvg30d": 26.41
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 17.11,
          "priceAvg30d": 27.79
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 17.11,
          "priceAvg30d": 28.81
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.29,
          "priceAvg30d": 27.09
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 11.29,
          "priceAvg30d": 26.92
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.36,
          "priceAvg30d": 26.52
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.26,
          "priceAvg30d": 25.67
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 20.0,
          "priceAvg30d": 23.22
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.59,
          "priceAvg30d": 22.04
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.59,
          "priceAvg30d": 21.23
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.62,
          "priceAvg30d": 21.52
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 20.0,
          "priceAvg30d": 21.35
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.13,
          "priceAvg30d": 17.85
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.12,
          "priceAvg30d": 17.66
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 21.81,
          "priceAvg30d": 21.98
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.3,
          "priceAvg30d": 23.47
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.9,
          "priceAvg30d": 23.91
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.51,
          "priceAvg30d": 26.16
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.51,
          "priceAvg30d": 27.22
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.64,
          "priceAvg30d": 29.83
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.38,
          "priceAvg30d": 30.43
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.73,
          "priceAvg30d": 31.34
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.36,
          "priceAvg30d": 31.16
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.93,
          "priceAvg30d": 31.32
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 28.72,
          "priceAvg30d": 30.87
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.53,
          "priceAvg30d": 30.64
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 30.76
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.63,
          "priceAvg30d": 29.92
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.38,
          "priceAvg30d": 30.75
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.36,
          "priceAvg30d": 29.7
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.64,
          "priceAvg30d": 30.62
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.73,
          "priceAvg30d": 29.2
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.25,
          "priceAvg30d": 29.12
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.63,
          "priceAvg30d": 25.59
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.64,
          "priceAvg30d": 24.6
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 15.4,
          "priceAvg30d": 19.61
        }
      ],
      "avg": 18.04,
      "max": 28.72,
      "maxBlock": 37,
      "min": 10.12,
      "minBlock": 26,
      "spread3h": 8.33,
      "spreadLowAvg": 17.46,
      "spreadHighAvg": 25.79,
      "avg30d": 25.62,
      "spread30dAvg": 13.35,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.38,
          "priceAvg30d": 21.54
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.37,
          "priceAvg30d": 21.4
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.37,
          "priceAvg30d": 20.36
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.37,
          "priceAvg30d": 20.3
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.37,
          "priceAvg30d": 21.1
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.52,
          "priceAvg30d": 22.53
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.38,
          "priceAvg30d": 23.44
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.52,
          "priceAvg30d": 25.11
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.38,
          "priceAvg30d": 25.36
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 25.2
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 11.29,
          "priceAvg30d": 25.2
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 11.29,
          "priceAvg30d": 24.73
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.29,
          "priceAvg30d": 26.21
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 17.11,
          "priceAvg30d": 27.77
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 17.11,
          "priceAvg30d": 28.81
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.29,
          "priceAvg30d": 27.09
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 11.29,
          "priceAvg30d": 26.92
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.36,
          "priceAvg30d": 26.52
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.26,
          "priceAvg30d": 25.67
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 20.0,
          "priceAvg30d": 23.22
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.59,
          "priceAvg30d": 21.97
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.59,
          "priceAvg30d": 21.12
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.62,
          "priceAvg30d": 21.52
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 20.0,
          "priceAvg30d": 21.4
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.13,
          "priceAvg30d": 17.85
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.12,
          "priceAvg30d": 17.66
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 21.81,
          "priceAvg30d": 21.98
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.3,
          "priceAvg30d": 23.37
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.9,
          "priceAvg30d": 23.85
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 23.51,
          "priceAvg30d": 26.16
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.51,
          "priceAvg30d": 27.22
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.64,
          "priceAvg30d": 29.83
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 24.38,
          "priceAvg30d": 30.43
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.73,
          "priceAvg30d": 31.34
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.36,
          "priceAvg30d": 31.16
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.93,
          "priceAvg30d": 31.32
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 28.72,
          "priceAvg30d": 30.87
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 27.53,
          "priceAvg30d": 30.64
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 27.53,
          "priceAvg30d": 30.76
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.63,
          "priceAvg30d": 29.92
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.38,
          "priceAvg30d": 30.75
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.36,
          "priceAvg30d": 29.7
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.64,
          "priceAvg30d": 30.62
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.73,
          "priceAvg30d": 29.2
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.25,
          "priceAvg30d": 29.12
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.63,
          "priceAvg30d": 25.59
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.64,
          "priceAvg30d": 24.6
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 15.4,
          "priceAvg30d": 19.61
        }
      ],
      "avg": 18.04,
      "max": 28.72,
      "maxBlock": 37,
      "min": 10.12,
      "minBlock": 26,
      "spread3h": 8.33,
      "spreadLowAvg": 17.46,
      "spreadHighAvg": 25.79,
      "avg30d": 25.58,
      "spread30dAvg": 13.39,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.38,
          "priceAvg30d": 20.77
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.37,
          "priceAvg30d": 19.76
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.37,
          "priceAvg30d": 19.23
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.37,
          "priceAvg30d": 19.25
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.37,
          "priceAvg30d": 19.9
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.52,
          "priceAvg30d": 21.32
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.38,
          "priceAvg30d": 22.25
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.52,
          "priceAvg30d": 23.45
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.38,
          "priceAvg30d": 23.57
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 23.79
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 11.29,
          "priceAvg30d": 23.79
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 11.29,
          "priceAvg30d": 23.78
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.29,
          "priceAvg30d": 25.22
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 17.11,
          "priceAvg30d": 26.62
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 17.11,
          "priceAvg30d": 27.68
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.29,
          "priceAvg30d": 26.42
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 11.29,
          "priceAvg30d": 26.3
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.52,
          "priceAvg30d": 23.82
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.93,
          "priceAvg30d": 20.58
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.93,
          "priceAvg30d": 16.74
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.93,
          "priceAvg30d": 14.61
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 9.85,
          "priceAvg30d": 13.4
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 8.97,
          "priceAvg30d": 12.95
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.83,
          "priceAvg30d": 13.37
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 6.0,
          "priceAvg30d": 11.22
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 6.0,
          "priceAvg30d": 11.15
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.93,
          "priceAvg30d": 13.78
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.93,
          "priceAvg30d": 15.77
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.93,
          "priceAvg30d": 16.37
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.93,
          "priceAvg30d": 18.48
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.37,
          "priceAvg30d": 21.74
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.74,
          "priceAvg30d": 25.8
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.74,
          "priceAvg30d": 28.16
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 11.29,
          "priceAvg30d": 29.91
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 12.6,
          "priceAvg30d": 30.12
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.8,
          "priceAvg30d": 30.21
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 13.11,
          "priceAvg30d": 29.53
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 13.11,
          "priceAvg30d": 29.31
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 13.11,
          "priceAvg30d": 29.1
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 11.29,
          "priceAvg30d": 28.55
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.91,
          "priceAvg30d": 28.97
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.38,
          "priceAvg30d": 28.13
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 16.39,
          "priceAvg30d": 28.29
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 11.29,
          "priceAvg30d": 27.02
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 11.29,
          "priceAvg30d": 27.16
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.52,
          "priceAvg30d": 24.44
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.52,
          "priceAvg30d": 23.84
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.52,
          "priceAvg30d": 19.42
        }
      ],
      "avg": 11.23,
      "max": 17.8,
      "maxBlock": 36,
      "min": 6.0,
      "minBlock": 25,
      "spread3h": 3.41,
      "spreadLowAvg": 8.92,
      "spreadHighAvg": 12.33,
      "avg30d": 22.61,
      "spread30dAvg": 16.36,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.38,
          "priceAvg30d": 20.11
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.37,
          "priceAvg30d": 18.95
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.37,
          "priceAvg30d": 18.5
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.37,
          "priceAvg30d": 18.59
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.37,
          "priceAvg30d": 19.28
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.52,
          "priceAvg30d": 20.61
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.38,
          "priceAvg30d": 21.94
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.52,
          "priceAvg30d": 23.16
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.38,
          "priceAvg30d": 23.43
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 23.66
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 11.29,
          "priceAvg30d": 23.52
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 11.29,
          "priceAvg30d": 23.33
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.29,
          "priceAvg30d": 24.03
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 17.11,
          "priceAvg30d": 25.92
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 17.11,
          "priceAvg30d": 26.93
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.29,
          "priceAvg30d": 25.77
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 11.29,
          "priceAvg30d": 25.46
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.52,
          "priceAvg30d": 22.94
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.93,
          "priceAvg30d": 18.8
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.93,
          "priceAvg30d": 13.76
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.93,
          "priceAvg30d": 12.26
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 9.85,
          "priceAvg30d": 10.43
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 8.97,
          "priceAvg30d": 10.42
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 3.51,
          "priceAvg30d": 10.01
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 2.5,
          "priceAvg30d": 8.48
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 2.5,
          "priceAvg30d": 8.52
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.53,
          "priceAvg30d": 11.62
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.93,
          "priceAvg30d": 12.93
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.93,
          "priceAvg30d": 13.85
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.93,
          "priceAvg30d": 16.24
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.37,
          "priceAvg30d": 18.99
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.74,
          "priceAvg30d": 24.71
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.74,
          "priceAvg30d": 27.96
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 11.29,
          "priceAvg30d": 29.91
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 12.6,
          "priceAvg30d": 30.12
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.8,
          "priceAvg30d": 30.21
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 13.11,
          "priceAvg30d": 29.53
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 13.11,
          "priceAvg30d": 29.31
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 13.11,
          "priceAvg30d": 29.1
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 11.29,
          "priceAvg30d": 28.53
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.91,
          "priceAvg30d": 28.63
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.38,
          "priceAvg30d": 27.99
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 16.39,
          "priceAvg30d": 27.92
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 11.29,
          "priceAvg30d": 26.77
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 11.29,
          "priceAvg30d": 26.63
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.52,
          "priceAvg30d": 23.5
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.52,
          "priceAvg30d": 23.04
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.52,
          "priceAvg30d": 19.28
        }
      ],
      "avg": 10.97,
      "max": 17.8,
      "maxBlock": 36,
      "min": 2.5,
      "minBlock": 25,
      "spread3h": 4.94,
      "spreadLowAvg": 7.38,
      "spreadHighAvg": 12.33,
      "avg30d": 21.57,
      "spread30dAvg": 18.55,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 10.38,
          "priceAvg30d": 20.77
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 10.37,
          "priceAvg30d": 19.76
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.37,
          "priceAvg30d": 19.11
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.37,
          "priceAvg30d": 19.17
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 10.37,
          "priceAvg30d": 19.9
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.52,
          "priceAvg30d": 21.32
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.38,
          "priceAvg30d": 22.25
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.52,
          "priceAvg30d": 23.45
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.38,
          "priceAvg30d": 23.57
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 11.29,
          "priceAvg30d": 23.79
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 11.29,
          "priceAvg30d": 23.79
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 11.29,
          "priceAvg30d": 23.78
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.29,
          "priceAvg30d": 25.22
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 17.11,
          "priceAvg30d": 26.62
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 17.11,
          "priceAvg30d": 27.68
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 11.29,
          "priceAvg30d": 26.42
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 11.29,
          "priceAvg30d": 26.15
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 10.52,
          "priceAvg30d": 23.41
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 9.93,
          "priceAvg30d": 20.25
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 9.93,
          "priceAvg30d": 16.48
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.93,
          "priceAvg30d": 14.61
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 9.85,
          "priceAvg30d": 13.12
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 8.97,
          "priceAvg30d": 12.66
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 8.83,
          "priceAvg30d": 13.03
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 6.0,
          "priceAvg30d": 10.93
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 6.0,
          "priceAvg30d": 10.88
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 9.93,
          "priceAvg30d": 13.58
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 9.93,
          "priceAvg30d": 15.07
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 9.93,
          "priceAvg30d": 15.82
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.93,
          "priceAvg30d": 18.15
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.37,
          "priceAvg30d": 21.35
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.74,
          "priceAvg30d": 25.79
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.74,
          "priceAvg30d": 28.16
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 11.29,
          "priceAvg30d": 29.91
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 12.6,
          "priceAvg30d": 30.12
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.8,
          "priceAvg30d": 30.21
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 13.11,
          "priceAvg30d": 29.53
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 13.11,
          "priceAvg30d": 29.31
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 13.11,
          "priceAvg30d": 29.1
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 11.29,
          "priceAvg30d": 28.55
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.91,
          "priceAvg30d": 28.97
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 16.38,
          "priceAvg30d": 28.13
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 16.39,
          "priceAvg30d": 28.29
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 11.29,
          "priceAvg30d": 27.02
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 11.29,
          "priceAvg30d": 27.16
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 10.52,
          "priceAvg30d": 24.44
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 10.52,
          "priceAvg30d": 23.84
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.52,
          "priceAvg30d": 19.42
        }
      ],
      "avg": 11.23,
      "max": 17.8,
      "maxBlock": 36,
      "min": 6.0,
      "minBlock": 25,
      "spread3h": 3.41,
      "spreadLowAvg": 8.92,
      "spreadHighAvg": 12.33,
      "avg30d": 22.5,
      "spread30dAvg": 16.64,
      "historyDays": 30
    }
  }
};
