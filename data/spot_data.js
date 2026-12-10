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
  "targetDate": "2026-12-10",
  "fetchedAt": "2026-12-10T21:03:58+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 21.8,
        "priceAvg30d": 26.79
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 20.69,
        "priceAvg30d": 26.17
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 17.53,
        "priceAvg30d": 26.03
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 20.69,
        "priceAvg30d": 26.13
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 20.69,
        "priceAvg30d": 26.28
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 20.69,
        "priceAvg30d": 27.33
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 20.81,
        "priceAvg30d": 27.72
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 21.39,
        "priceAvg30d": 28.04
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 22.36,
        "priceAvg30d": 28.33
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 23.03,
        "priceAvg30d": 28.58
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 23.2,
        "priceAvg30d": 29.06
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 23.74,
        "priceAvg30d": 29.46
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 24.6,
        "priceAvg30d": 31.34
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 25.23,
        "priceAvg30d": 32.52
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 26.0,
        "priceAvg30d": 32.47
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 27.13,
        "priceAvg30d": 31.27
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 27.8,
        "priceAvg30d": 30.37
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 29.99,
        "priceAvg30d": 29.12
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 30.6,
        "priceAvg30d": 26.3
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 30.5,
        "priceAvg30d": 22.78
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 30.51,
        "priceAvg30d": 21.04
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 30.09,
        "priceAvg30d": 19.66
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 30.0,
        "priceAvg30d": 18.92
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 30.01,
        "priceAvg30d": 17.98
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 27.46,
        "priceAvg30d": 16.11
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 27.21,
        "priceAvg30d": 16.41
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 29.0,
        "priceAvg30d": 20.35
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 30.01,
        "priceAvg30d": 22.57
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 28.76,
        "priceAvg30d": 24.53
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 29.0,
        "priceAvg30d": 27.6
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 29.77,
        "priceAvg30d": 30.55
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 30.51,
        "priceAvg30d": 33.72
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 30.59,
        "priceAvg30d": 36.07
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 30.52,
        "priceAvg30d": 37.17
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 30.5,
        "priceAvg30d": 37.21
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 30.1,
        "priceAvg30d": 36.79
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 28.76,
        "priceAvg30d": 36.37
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 28.54,
        "priceAvg30d": 35.98
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 27.87,
        "priceAvg30d": 35.42
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 29.98,
        "priceAvg30d": 34.51
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 28.76,
        "priceAvg30d": 34.29
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 27.84,
        "priceAvg30d": 33.81
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 27.26,
        "priceAvg30d": 33.5
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 26.19,
        "priceAvg30d": 32.15
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.82,
        "priceAvg30d": 32.27
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 24.79,
        "priceAvg30d": 30.33
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 24.39,
        "priceAvg30d": 29.89
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 23.62,
        "priceAvg30d": 27.11
      }
    ],
    "avg": 26.59,
    "max": 30.6,
    "maxBlock": 19,
    "min": 17.53,
    "minBlock": 3,
    "spread3h": 7.94,
    "spreadLowAvg": 21.4,
    "spreadHighAvg": 29.34,
    "avg30d": 28.72,
    "spread30dAvg": 17.75,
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
          "priceAvg30d": 28.49
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.03,
          "priceAvg30d": 24.71
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.8,
          "priceAvg30d": 24.62
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.76,
          "priceAvg30d": 25.07
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 25.12,
          "priceAvg30d": 25.59
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.78,
          "priceAvg30d": 26.2
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 26.02,
          "priceAvg30d": 26.94
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 26.02,
          "priceAvg30d": 27.35
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.74,
          "priceAvg30d": 27.48
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.98,
          "priceAvg30d": 27.96
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.52,
          "priceAvg30d": 28.28
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 25.29,
          "priceAvg30d": 29.18
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 50.0,
          "priceAvg30d": 30.41
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 50.0,
          "priceAvg30d": 32.27
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 50.0,
          "priceAvg30d": 29.0
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 50.0,
          "priceAvg30d": 27.58
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 29.64,
          "priceAvg30d": 26.51
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.19,
          "priceAvg30d": 24.89
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 38.03,
          "priceAvg30d": 22.91
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 35.81,
          "priceAvg30d": 20.25
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.51,
          "priceAvg30d": 18.44
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.16,
          "priceAvg30d": 17.93
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.02,
          "priceAvg30d": 19.3
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 26.02,
          "priceAvg30d": 17.78
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 26.17,
          "priceAvg30d": 17.28
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 29.55,
          "priceAvg30d": 16.56
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 30.49,
          "priceAvg30d": 21.51
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 30.79,
          "priceAvg30d": 24.9
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 30.2,
          "priceAvg30d": 26.93
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 30.19,
          "priceAvg30d": 30.24
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 50.0,
          "priceAvg30d": 31.75
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 80.0,
          "priceAvg30d": 36.47
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 73.44,
          "priceAvg30d": 37.6
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 73.44,
          "priceAvg30d": 37.66
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 53.55,
          "priceAvg30d": 38.08
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 55.0,
          "priceAvg30d": 36.79
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 50.0,
          "priceAvg30d": 36.75
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 50.0,
          "priceAvg30d": 35.21
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 41.58,
          "priceAvg30d": 34.14
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 37.0,
          "priceAvg30d": 32.72
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.7,
          "priceAvg30d": 32.71
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.5,
          "priceAvg30d": 32.27
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.64,
          "priceAvg30d": 31.91
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 28.32,
          "priceAvg30d": 29.57
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 28.31,
          "priceAvg30d": 29.59
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.21,
          "priceAvg30d": 27.35
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.62,
          "priceAvg30d": 28.09
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.0,
          "priceAvg30d": 24.21
        }
      ],
      "avg": 35.92,
      "max": 80.0,
      "maxBlock": 32,
      "min": 22.78,
      "minBlock": 6,
      "spread3h": 27.23,
      "spreadLowAvg": 24.58,
      "spreadHighAvg": 51.8,
      "avg30d": 27.9,
      "spread30dAvg": 16.7,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.96,
          "priceAvg30d": 26.63
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.03,
          "priceAvg30d": 23.75
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.8,
          "priceAvg30d": 23.93
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.76,
          "priceAvg30d": 24.09
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.76,
          "priceAvg30d": 25.13
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.78,
          "priceAvg30d": 26.12
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.83,
          "priceAvg30d": 26.92
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.03,
          "priceAvg30d": 27.61
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.74,
          "priceAvg30d": 27.71
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.98,
          "priceAvg30d": 28.03
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.02,
          "priceAvg30d": 28.69
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.98,
          "priceAvg30d": 29.49
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.67,
          "priceAvg30d": 30.65
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.47,
          "priceAvg30d": 31.97
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.33,
          "priceAvg30d": 29.23
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 28.06,
          "priceAvg30d": 26.35
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 29.64,
          "priceAvg30d": 25.31
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.19,
          "priceAvg30d": 23.77
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 38.03,
          "priceAvg30d": 21.18
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 35.81,
          "priceAvg30d": 18.58
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.51,
          "priceAvg30d": 16.64
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.16,
          "priceAvg30d": 15.28
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.02,
          "priceAvg30d": 14.27
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 26.02,
          "priceAvg30d": 14.22
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 26.17,
          "priceAvg30d": 13.77
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 29.55,
          "priceAvg30d": 13.96
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 30.49,
          "priceAvg30d": 17.24
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 30.79,
          "priceAvg30d": 20.3
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 30.2,
          "priceAvg30d": 22.74
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 30.19,
          "priceAvg30d": 27.86
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.79,
          "priceAvg30d": 30.37
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 33.8,
          "priceAvg30d": 34.23
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.18,
          "priceAvg30d": 36.19
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 38.03,
          "priceAvg30d": 36.72
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 33.9,
          "priceAvg30d": 36.76
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.18,
          "priceAvg30d": 36.37
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.1,
          "priceAvg30d": 35.87
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.09,
          "priceAvg30d": 35.19
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.99,
          "priceAvg30d": 34.66
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 37.0,
          "priceAvg30d": 33.2
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.7,
          "priceAvg30d": 32.92
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.5,
          "priceAvg30d": 32.19
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.64,
          "priceAvg30d": 31.72
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 28.32,
          "priceAvg30d": 30.89
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 28.31,
          "priceAvg30d": 29.74
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.21,
          "priceAvg30d": 27.87
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.62,
          "priceAvg30d": 26.93
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.0,
          "priceAvg30d": 24.64
        }
      ],
      "avg": 28.22,
      "max": 38.03,
      "maxBlock": 19,
      "min": 22.78,
      "minBlock": 6,
      "spread3h": 6.74,
      "spreadLowAvg": 23.32,
      "spreadHighAvg": 30.06,
      "avg30d": 26.83,
      "spread30dAvg": 19.23,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.96,
          "priceAvg30d": 28.54
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.03,
          "priceAvg30d": 28.42
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.8,
          "priceAvg30d": 28.08
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.76,
          "priceAvg30d": 27.91
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.76,
          "priceAvg30d": 27.76
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.78,
          "priceAvg30d": 27.92
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.83,
          "priceAvg30d": 28.07
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.03,
          "priceAvg30d": 28.18
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.74,
          "priceAvg30d": 28.35
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.98,
          "priceAvg30d": 28.66
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.02,
          "priceAvg30d": 29.12
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.98,
          "priceAvg30d": 30.15
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.67,
          "priceAvg30d": 32.18
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.47,
          "priceAvg30d": 33.75
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.33,
          "priceAvg30d": 33.77
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 28.06,
          "priceAvg30d": 33.02
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 29.64,
          "priceAvg30d": 30.95
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.19,
          "priceAvg30d": 30.36
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 38.03,
          "priceAvg30d": 29.63
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 38.03,
          "priceAvg30d": 27.44
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 38.03,
          "priceAvg30d": 26.18
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 38.03,
          "priceAvg30d": 24.85
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 38.03,
          "priceAvg30d": 23.9
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 38.03,
          "priceAvg30d": 23.11
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 38.03,
          "priceAvg30d": 21.7
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 33.91,
          "priceAvg30d": 22.46
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 30.49,
          "priceAvg30d": 25.75
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 30.79,
          "priceAvg30d": 27.81
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 30.2,
          "priceAvg30d": 28.85
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 30.19,
          "priceAvg30d": 30.57
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.79,
          "priceAvg30d": 32.73
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 33.8,
          "priceAvg30d": 36.6
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 31.18,
          "priceAvg30d": 37.7
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 38.03,
          "priceAvg30d": 38.43
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 33.9,
          "priceAvg30d": 38.44
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.18,
          "priceAvg30d": 37.76
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.1,
          "priceAvg30d": 37.07
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.09,
          "priceAvg30d": 37.02
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.99,
          "priceAvg30d": 36.63
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 37.0,
          "priceAvg30d": 35.88
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.7,
          "priceAvg30d": 35.79
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 30.5,
          "priceAvg30d": 35.17
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.64,
          "priceAvg30d": 34.35
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 28.32,
          "priceAvg30d": 33.59
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 28.31,
          "priceAvg30d": 34.68
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.21,
          "priceAvg30d": 32.35
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.62,
          "priceAvg30d": 31.23
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.0,
          "priceAvg30d": 29.3
        }
      ],
      "avg": 29.5,
      "max": 38.03,
      "maxBlock": 19,
      "min": 22.78,
      "minBlock": 6,
      "spread3h": 10.34,
      "spreadLowAvg": 23.32,
      "spreadHighAvg": 33.66,
      "avg30d": 30.88,
      "spread30dAvg": 13.69,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.69,
          "priceAvg30d": 28.63
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.69,
          "priceAvg30d": 28.81
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.69,
          "priceAvg30d": 28.79
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.69,
          "priceAvg30d": 28.75
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.69,
          "priceAvg30d": 29.01
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.78,
          "priceAvg30d": 29.31
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.83,
          "priceAvg30d": 29.82
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.03,
          "priceAvg30d": 30.13
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.74,
          "priceAvg30d": 30.27
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.98,
          "priceAvg30d": 30.43
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.02,
          "priceAvg30d": 30.63
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.98,
          "priceAvg30d": 31.11
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.31,
          "priceAvg30d": 32.44
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 25.29,
          "priceAvg30d": 33.87
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 26.33,
          "priceAvg30d": 34.44
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 28.06,
          "priceAvg30d": 33.61
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 29.64,
          "priceAvg30d": 32.82
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 30.19,
          "priceAvg30d": 31.41
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 30.6,
          "priceAvg30d": 30.31
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.61,
          "priceAvg30d": 27.14
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.62,
          "priceAvg30d": 26.14
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 30.59,
          "priceAvg30d": 25.24
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 30.5,
          "priceAvg30d": 25.02
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 30.51,
          "priceAvg30d": 24.26
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 30.09,
          "priceAvg30d": 21.72
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 30.1,
          "priceAvg30d": 22.4
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 30.49,
          "priceAvg30d": 25.45
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 30.47,
          "priceAvg30d": 27.41
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 30.2,
          "priceAvg30d": 28.69
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 30.19,
          "priceAvg30d": 31.08
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 30.49,
          "priceAvg30d": 33.37
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 30.51,
          "priceAvg30d": 36.19
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 30.53,
          "priceAvg30d": 37.98
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.52,
          "priceAvg30d": 38.7
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 30.5,
          "priceAvg30d": 38.63
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.52,
          "priceAvg30d": 38.51
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 30.1,
          "priceAvg30d": 37.79
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 30.09,
          "priceAvg30d": 37.6
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.99,
          "priceAvg30d": 36.96
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 30.1,
          "priceAvg30d": 36.23
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 29.29,
          "priceAvg30d": 36.14
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 28.98,
          "priceAvg30d": 35.95
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.64,
          "priceAvg30d": 35.65
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 28.29,
          "priceAvg30d": 34.75
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.16,
          "priceAvg30d": 34.84
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.82,
          "priceAvg30d": 32.49
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.29,
          "priceAvg30d": 31.81
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.25,
          "priceAvg30d": 29.94
        }
      ],
      "avg": 27.43,
      "max": 30.62,
      "maxBlock": 21,
      "min": 20.69,
      "minBlock": 1,
      "spread3h": 8.07,
      "spreadLowAvg": 22.43,
      "spreadHighAvg": 30.5,
      "avg30d": 31.51,
      "spread30dAvg": 13.99,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.69,
          "priceAvg30d": 22.5
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.69,
          "priceAvg30d": 21.77
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 15.09,
          "priceAvg30d": 21.21
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.09,
          "priceAvg30d": 21.26
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.09,
          "priceAvg30d": 23.01
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.78,
          "priceAvg30d": 24.96
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.83,
          "priceAvg30d": 26.52
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.03,
          "priceAvg30d": 27.45
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.74,
          "priceAvg30d": 27.98
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.98,
          "priceAvg30d": 28.06
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.02,
          "priceAvg30d": 27.81
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.98,
          "priceAvg30d": 27.74
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.31,
          "priceAvg30d": 29.19
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.39,
          "priceAvg30d": 30.18
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.86,
          "priceAvg30d": 30.98
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.86,
          "priceAvg30d": 29.6
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.66,
          "priceAvg30d": 29.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.76,
          "priceAvg30d": 28.2
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.57,
          "priceAvg30d": 27.71
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 25.76,
          "priceAvg30d": 25.04
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 25.66,
          "priceAvg30d": 23.2
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.67,
          "priceAvg30d": 21.96
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.76,
          "priceAvg30d": 22.46
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.66,
          "priceAvg30d": 22.21
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.39,
          "priceAvg30d": 17.65
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.86,
          "priceAvg30d": 17.9
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.28,
          "priceAvg30d": 23.0
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.48,
          "priceAvg30d": 24.41
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.48,
          "priceAvg30d": 24.97
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.76,
          "priceAvg30d": 28.0
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.66,
          "priceAvg30d": 28.91
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.48,
          "priceAvg30d": 31.75
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.66,
          "priceAvg30d": 33.11
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.39,
          "priceAvg30d": 35.16
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.41,
          "priceAvg30d": 35.39
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.2,
          "priceAvg30d": 35.48
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.86,
          "priceAvg30d": 34.41
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.55,
          "priceAvg30d": 33.87
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.39,
          "priceAvg30d": 33.39
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.86,
          "priceAvg30d": 32.14
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.39,
          "priceAvg30d": 33.41
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.55,
          "priceAvg30d": 31.86
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.69,
          "priceAvg30d": 32.21
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.39,
          "priceAvg30d": 29.85
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.67,
          "priceAvg30d": 30.58
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.86,
          "priceAvg30d": 27.86
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.86,
          "priceAvg30d": 27.03
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.69,
          "priceAvg30d": 21.85
        }
      ],
      "avg": 23.74,
      "max": 27.57,
      "maxBlock": 19,
      "min": 15.09,
      "minBlock": 3,
      "spread3h": 5.53,
      "spreadLowAvg": 19.7,
      "spreadHighAvg": 25.23,
      "avg30d": 27.6,
      "spread30dAvg": 14.22,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.69,
          "priceAvg30d": 22.5
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.69,
          "priceAvg30d": 21.77
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 15.09,
          "priceAvg30d": 21.21
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.09,
          "priceAvg30d": 21.24
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.09,
          "priceAvg30d": 22.27
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.78,
          "priceAvg30d": 24.39
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.83,
          "priceAvg30d": 25.41
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.03,
          "priceAvg30d": 26.66
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 23.74,
          "priceAvg30d": 26.97
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.98,
          "priceAvg30d": 27.11
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.02,
          "priceAvg30d": 26.44
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.98,
          "priceAvg30d": 26.22
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.31,
          "priceAvg30d": 27.95
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.39,
          "priceAvg30d": 29.69
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.86,
          "priceAvg30d": 30.6
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.86,
          "priceAvg30d": 29.37
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.66,
          "priceAvg30d": 29.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.76,
          "priceAvg30d": 28.2
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.57,
          "priceAvg30d": 27.71
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 25.76,
          "priceAvg30d": 25.04
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 25.66,
          "priceAvg30d": 23.12
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 24.67,
          "priceAvg30d": 21.85
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 25.76,
          "priceAvg30d": 22.46
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.66,
          "priceAvg30d": 22.26
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.39,
          "priceAvg30d": 17.57
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.86,
          "priceAvg30d": 17.82
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 26.28,
          "priceAvg30d": 23.0
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 26.48,
          "priceAvg30d": 24.3
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 26.48,
          "priceAvg30d": 24.88
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.76,
          "priceAvg30d": 27.64
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.66,
          "priceAvg30d": 28.91
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.48,
          "priceAvg30d": 31.75
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.66,
          "priceAvg30d": 33.11
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.39,
          "priceAvg30d": 35.16
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.41,
          "priceAvg30d": 35.14
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.2,
          "priceAvg30d": 35.28
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.86,
          "priceAvg30d": 34.39
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.55,
          "priceAvg30d": 33.86
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.39,
          "priceAvg30d": 33.38
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.86,
          "priceAvg30d": 32.14
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.39,
          "priceAvg30d": 33.34
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.55,
          "priceAvg30d": 31.52
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.69,
          "priceAvg30d": 31.95
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.39,
          "priceAvg30d": 29.85
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.67,
          "priceAvg30d": 29.92
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.86,
          "priceAvg30d": 27.24
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 23.86,
          "priceAvg30d": 26.7
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.69,
          "priceAvg30d": 21.85
        }
      ],
      "avg": 23.74,
      "max": 27.57,
      "maxBlock": 19,
      "min": 15.09,
      "minBlock": 3,
      "spread3h": 5.53,
      "spreadLowAvg": 19.7,
      "spreadHighAvg": 25.23,
      "avg30d": 27.3,
      "spread30dAvg": 13.85,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.69,
          "priceAvg30d": 22.4
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 21.24
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 15.09,
          "priceAvg30d": 20.86
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.09,
          "priceAvg30d": 21.06
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.09,
          "priceAvg30d": 21.93
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 16.69,
          "priceAvg30d": 24.17
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 17.53,
          "priceAvg30d": 25.41
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 17.53,
          "priceAvg30d": 26.66
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.39,
          "priceAvg30d": 26.78
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.98,
          "priceAvg30d": 27.01
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.02,
          "priceAvg30d": 26.44
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.98,
          "priceAvg30d": 26.22
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.31,
          "priceAvg30d": 27.81
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.39,
          "priceAvg30d": 29.69
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.86,
          "priceAvg30d": 30.45
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.2,
          "priceAvg30d": 28.46
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.0,
          "priceAvg30d": 27.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.53,
          "priceAvg30d": 24.48
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.2,
          "priceAvg30d": 20.61
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 17.53,
          "priceAvg30d": 16.96
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.69,
          "priceAvg30d": 15.29
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 16.69,
          "priceAvg30d": 13.83
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 16.69,
          "priceAvg30d": 13.55
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 16.69,
          "priceAvg30d": 13.65
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 15.09,
          "priceAvg30d": 10.68
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.29,
          "priceAvg30d": 11.02
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 16.69,
          "priceAvg30d": 14.54
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 17.53,
          "priceAvg30d": 16.61
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 20.0,
          "priceAvg30d": 17.31
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.0,
          "priceAvg30d": 19.5
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.66,
          "priceAvg30d": 22.86
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.48,
          "priceAvg30d": 27.67
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.66,
          "priceAvg30d": 31.04
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.39,
          "priceAvg30d": 34.64
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.41,
          "priceAvg30d": 35.14
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.2,
          "priceAvg30d": 35.13
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.86,
          "priceAvg30d": 34.26
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.55,
          "priceAvg30d": 33.72
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.39,
          "priceAvg30d": 33.04
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.86,
          "priceAvg30d": 31.98
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.2,
          "priceAvg30d": 32.76
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.0,
          "priceAvg30d": 31.19
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.2,
          "priceAvg30d": 31.58
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 21.39,
          "priceAvg30d": 29.66
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.67,
          "priceAvg30d": 29.68
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.39,
          "priceAvg30d": 26.85
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 19.2,
          "priceAvg30d": 26.39
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.69,
          "priceAvg30d": 21.65
        }
      ],
      "avg": 20.77,
      "max": 26.48,
      "maxBlock": 32,
      "min": 13.29,
      "minBlock": 26,
      "spread3h": 6.91,
      "spreadLowAvg": 17.11,
      "spreadHighAvg": 24.02,
      "avg30d": 24.82,
      "spread30dAvg": 19.97,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 12.17,
          "priceAvg30d": 21.87
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.39,
          "priceAvg30d": 20.65
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.22,
          "priceAvg30d": 20.37
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.39,
          "priceAvg30d": 20.6
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.22,
          "priceAvg30d": 21.51
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 12.17,
          "priceAvg30d": 23.53
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 12.6,
          "priceAvg30d": 25.27
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 12.87,
          "priceAvg30d": 26.52
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.39,
          "priceAvg30d": 26.64
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.98,
          "priceAvg30d": 26.88
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.02,
          "priceAvg30d": 26.17
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.98,
          "priceAvg30d": 25.7
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 12.87,
          "priceAvg30d": 26.52
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 12.87,
          "priceAvg30d": 29.02
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 12.17,
          "priceAvg30d": 30.07
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 12.87,
          "priceAvg30d": 28.29
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.87,
          "priceAvg30d": 27.16
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.42,
          "priceAvg30d": 23.99
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 12.87,
          "priceAvg30d": 19.33
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 12.87,
          "priceAvg30d": 14.16
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.69,
          "priceAvg30d": 12.82
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 16.69,
          "priceAvg30d": 10.79
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 16.69,
          "priceAvg30d": 10.97
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 16.69,
          "priceAvg30d": 10.17
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 12.17,
          "priceAvg30d": 8.03
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 12.17,
          "priceAvg30d": 8.5
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 16.69,
          "priceAvg30d": 12.38
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 17.53,
          "priceAvg30d": 13.72
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 20.0,
          "priceAvg30d": 14.87
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.0,
          "priceAvg30d": 17.36
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.0,
          "priceAvg30d": 20.52
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.48,
          "priceAvg30d": 26.81
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.66,
          "priceAvg30d": 30.83
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.39,
          "priceAvg30d": 34.64
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.41,
          "priceAvg30d": 35.14
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.2,
          "priceAvg30d": 35.13
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.86,
          "priceAvg30d": 34.26
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.55,
          "priceAvg30d": 33.72
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.39,
          "priceAvg30d": 33.04
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.86,
          "priceAvg30d": 31.97
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.2,
          "priceAvg30d": 32.42
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.0,
          "priceAvg30d": 31.04
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.2,
          "priceAvg30d": 31.2
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 21.39,
          "priceAvg30d": 29.41
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.67,
          "priceAvg30d": 29.32
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.39,
          "priceAvg30d": 26.13
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 19.2,
          "priceAvg30d": 25.71
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.69,
          "priceAvg30d": 21.62
        }
      ],
      "avg": 18.33,
      "max": 26.48,
      "maxBlock": 32,
      "min": 9.22,
      "minBlock": 3,
      "spread3h": 12.36,
      "spreadLowAvg": 11.55,
      "spreadHighAvg": 23.91,
      "avg30d": 23.89,
      "spread30dAvg": 22.12,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 16.69,
          "priceAvg30d": 21.61
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.09,
          "priceAvg30d": 20.43
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 15.09,
          "priceAvg30d": 19.86
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 15.09,
          "priceAvg30d": 19.94
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.09,
          "priceAvg30d": 20.9
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 16.69,
          "priceAvg30d": 23.1
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 17.53,
          "priceAvg30d": 24.59
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 17.53,
          "priceAvg30d": 26.04
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.39,
          "priceAvg30d": 26.53
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.98,
          "priceAvg30d": 26.79
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.02,
          "priceAvg30d": 26.36
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 23.98,
          "priceAvg30d": 26.19
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.31,
          "priceAvg30d": 27.77
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.39,
          "priceAvg30d": 29.28
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 23.86,
          "priceAvg30d": 29.88
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 23.2,
          "priceAvg30d": 28.1
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.0,
          "priceAvg30d": 26.65
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 24.53,
          "priceAvg30d": 23.54
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 19.2,
          "priceAvg30d": 19.63
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 17.53,
          "priceAvg30d": 15.93
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 16.69,
          "priceAvg30d": 14.41
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 16.69,
          "priceAvg30d": 12.63
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 16.69,
          "priceAvg30d": 12.01
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 16.69,
          "priceAvg30d": 12.3
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 15.09,
          "priceAvg30d": 9.78
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.29,
          "priceAvg30d": 9.88
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 16.69,
          "priceAvg30d": 13.64
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 17.53,
          "priceAvg30d": 15.47
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 20.0,
          "priceAvg30d": 16.16
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.0,
          "priceAvg30d": 18.79
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.66,
          "priceAvg30d": 22.22
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.48,
          "priceAvg30d": 27.11
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.66,
          "priceAvg30d": 31.04
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 24.39,
          "priceAvg30d": 34.64
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 24.41,
          "priceAvg30d": 34.98
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 24.2,
          "priceAvg30d": 35.13
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.86,
          "priceAvg30d": 34.26
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.55,
          "priceAvg30d": 33.72
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.39,
          "priceAvg30d": 33.04
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.86,
          "priceAvg30d": 31.98
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.2,
          "priceAvg30d": 32.76
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 22.0,
          "priceAvg30d": 31.19
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.2,
          "priceAvg30d": 31.48
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 21.39,
          "priceAvg30d": 29.33
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.67,
          "priceAvg30d": 29.37
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 21.39,
          "priceAvg30d": 26.48
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 19.2,
          "priceAvg30d": 25.37
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 16.69,
          "priceAvg30d": 20.98
        }
      ],
      "avg": 20.77,
      "max": 26.48,
      "maxBlock": 32,
      "min": 13.29,
      "minBlock": 26,
      "spread3h": 6.91,
      "spreadLowAvg": 17.11,
      "spreadHighAvg": 24.02,
      "avg30d": 24.23,
      "spread30dAvg": 20.9,
      "historyDays": 30
    }
  }
};
