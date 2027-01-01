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
  "targetDate": "2027-01-01",
  "fetchedAt": "2027-01-01T13:39:32+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 19.0,
        "priceAvg30d": 21.5
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 18.72,
        "priceAvg30d": 20.73
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 18.55,
        "priceAvg30d": 20.38
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 18.52,
        "priceAvg30d": 20.46
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 18.52,
        "priceAvg30d": 20.62
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 18.52,
        "priceAvg30d": 21.37
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 18.52,
        "priceAvg30d": 21.53
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 18.52,
        "priceAvg30d": 21.64
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 18.42,
        "priceAvg30d": 21.9
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 18.42,
        "priceAvg30d": 21.91
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 18.06,
        "priceAvg30d": 22.21
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 17.98,
        "priceAvg30d": 22.6
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 17.98,
        "priceAvg30d": 23.22
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 17.81,
        "priceAvg30d": 24.6
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 18.0,
        "priceAvg30d": 25.66
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 18.44,
        "priceAvg30d": 25.77
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 18.28,
        "priceAvg30d": 26.06
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 12.2,
        "priceAvg30d": 26.29
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 10.67,
        "priceAvg30d": 24.53
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 9.05,
        "priceAvg30d": 21.97
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 10.37,
        "priceAvg30d": 20.92
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 5.0,
        "priceAvg30d": 19.52
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 8.0,
        "priceAvg30d": 18.71
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 10.21,
        "priceAvg30d": 18.43
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 10.7,
        "priceAvg30d": 17.43
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 10.48,
        "priceAvg30d": 17.34
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 10.83,
        "priceAvg30d": 19.52
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 11.39,
        "priceAvg30d": 20.95
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 10.48,
        "priceAvg30d": 21.54
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 10.67,
        "priceAvg30d": 22.61
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 11.92,
        "priceAvg30d": 24.5
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 17.53,
        "priceAvg30d": 26.52
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 18.15,
        "priceAvg30d": 28.08
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 20.0,
        "priceAvg30d": 28.83
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 20.61,
        "priceAvg30d": 28.17
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 22.21,
        "priceAvg30d": 28.19
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 22.39,
        "priceAvg30d": 27.79
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 23.92,
        "priceAvg30d": 27.57
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 23.34,
        "priceAvg30d": 27.2
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 23.96,
        "priceAvg30d": 27.08
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 23.37,
        "priceAvg30d": 27.09
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 24.67,
        "priceAvg30d": 26.7
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 24.77,
        "priceAvg30d": 26.25
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 24.6,
        "priceAvg30d": 25.61
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 25.02,
        "priceAvg30d": 25.04
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 23.34,
        "priceAvg30d": 23.65
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 23.65,
        "priceAvg30d": 23.55
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 20.69,
        "priceAvg30d": 21.25
      }
    ],
    "avg": 17.43,
    "max": 25.02,
    "maxBlock": 45,
    "min": 5.0,
    "minBlock": 22,
    "spread3h": 13.79,
    "spreadLowAvg": 9.83,
    "spreadHighAvg": 23.62,
    "avg30d": 23.44,
    "spread30dAvg": 11.14,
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
          "price": 27.1,
          "priceAvg30d": 28.14
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 27.1,
          "priceAvg30d": 24.52
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 27.1,
          "priceAvg30d": 23.86
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 29.5,
          "priceAvg30d": 24.8
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 27.1,
          "priceAvg30d": 24.74
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 29.5,
          "priceAvg30d": 24.58
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 27.62,
          "priceAvg30d": 25.33
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 27.1,
          "priceAvg30d": 25.14
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 27.1,
          "priceAvg30d": 25.26
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 27.1,
          "priceAvg30d": 25.42
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 29.49,
          "priceAvg30d": 25.71
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 28.66,
          "priceAvg30d": 26.24
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 29.41,
          "priceAvg30d": 28.19
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 29.5,
          "priceAvg30d": 31.61
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 29.5,
          "priceAvg30d": 29.57
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 28.55,
          "priceAvg30d": 30.51
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 28.19,
          "priceAvg30d": 28.93
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 28.21,
          "priceAvg30d": 28.9
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.1,
          "priceAvg30d": 27.44
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 27.1,
          "priceAvg30d": 24.98
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 27.1,
          "priceAvg30d": 24.38
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 20.83,
          "priceAvg30d": 23.07
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 20.83,
          "priceAvg30d": 24.1
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.0,
          "priceAvg30d": 23.57
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 27.0,
          "priceAvg30d": 22.47
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 26.8,
          "priceAvg30d": 21.07
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 20.85,
          "priceAvg30d": 24.81
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 20.85,
          "priceAvg30d": 27.89
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 20.89,
          "priceAvg30d": 28.24
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 20.89,
          "priceAvg30d": 32.24
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 20.89,
          "priceAvg30d": 32.67
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.1,
          "priceAvg30d": 35.72
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 20.9,
          "priceAvg30d": 35.84
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 20.9,
          "priceAvg30d": 35.88
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.9,
          "priceAvg30d": 34.93
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.21,
          "priceAvg30d": 34.71
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.44,
          "priceAvg30d": 34.54
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.92,
          "priceAvg30d": 33.35
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.34,
          "priceAvg30d": 31.32
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.91,
          "priceAvg30d": 31.26
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.37,
          "priceAvg30d": 31.21
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.67,
          "priceAvg30d": 30.03
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.91,
          "priceAvg30d": 29.06
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.8,
          "priceAvg30d": 29.39
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 20.91,
          "priceAvg30d": 28.47
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 18.52,
          "priceAvg30d": 26.33
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.64,
          "priceAvg30d": 28.49
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 20.91,
          "priceAvg30d": 26.4
        }
      ],
      "avg": 25.03,
      "max": 29.5,
      "maxBlock": 4,
      "min": 18.52,
      "minBlock": 46,
      "spread3h": 5.13,
      "spreadLowAvg": 22.46,
      "spreadHighAvg": 27.59,
      "avg30d": 28.24,
      "spread30dAvg": 12.27,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.73,
          "priceAvg30d": 22.24
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.34,
          "priceAvg30d": 20.3
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.94,
          "priceAvg30d": 20.44
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 18.53,
          "priceAvg30d": 20.72
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 18.52,
          "priceAvg30d": 21.26
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 18.52,
          "priceAvg30d": 21.93
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 18.52,
          "priceAvg30d": 22.17
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.5,
          "priceAvg30d": 22.12
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 18.42,
          "priceAvg30d": 22.19
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 18.29,
          "priceAvg30d": 22.29
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.3,
          "priceAvg30d": 22.67
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 18.08,
          "priceAvg30d": 23.11
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 18.42,
          "priceAvg30d": 24.36
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 18.14,
          "priceAvg30d": 27.19
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 18.17,
          "priceAvg30d": 27.47
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 18.42,
          "priceAvg30d": 27.29
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 18.42,
          "priceAvg30d": 26.5
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 14.0,
          "priceAvg30d": 26.27
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.7,
          "priceAvg30d": 24.56
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 5.0,
          "priceAvg30d": 22.31
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 5.0,
          "priceAvg30d": 20.03
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 3.0,
          "priceAvg30d": 18.51
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 17.52
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 7.01,
          "priceAvg30d": 17.53
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.39,
          "priceAvg30d": 16.76
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.7,
          "priceAvg30d": 15.96
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.41,
          "priceAvg30d": 18.28
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.02,
          "priceAvg30d": 21.07
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.0,
          "priceAvg30d": 22.79
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 11.4,
          "priceAvg30d": 25.16
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.53,
          "priceAvg30d": 27.99
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 18.37,
          "priceAvg30d": 29.83
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.59,
          "priceAvg30d": 30.45
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 20.3,
          "priceAvg30d": 31.71
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.8,
          "priceAvg30d": 31.35
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.21,
          "priceAvg30d": 30.97
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.44,
          "priceAvg30d": 30.83
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.92,
          "priceAvg30d": 30.45
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.34,
          "priceAvg30d": 29.84
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.91,
          "priceAvg30d": 29.97
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.37,
          "priceAvg30d": 29.74
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.67,
          "priceAvg30d": 28.73
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 23.91,
          "priceAvg30d": 27.32
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 23.8,
          "priceAvg30d": 28.41
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 18.52,
          "priceAvg30d": 26.7
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 18.52,
          "priceAvg30d": 24.02
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 18.52,
          "priceAvg30d": 23.6
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 18.52,
          "priceAvg30d": 22.28
        }
      ],
      "avg": 17.0,
      "max": 24.67,
      "maxBlock": 42,
      "min": 3.0,
      "minBlock": 22,
      "spread3h": 15.29,
      "spreadLowAvg": 7.52,
      "spreadHighAvg": 22.81,
      "avg30d": 24.48,
      "spread30dAvg": 14.48,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.73,
          "priceAvg30d": 24.44
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.34,
          "priceAvg30d": 23.38
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.94,
          "priceAvg30d": 23.16
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 18.53,
          "priceAvg30d": 22.99
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 18.52,
          "priceAvg30d": 22.96
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 18.52,
          "priceAvg30d": 23.09
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 18.52,
          "priceAvg30d": 23.18
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.5,
          "priceAvg30d": 23.1
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 18.42,
          "priceAvg30d": 23.19
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 18.29,
          "priceAvg30d": 23.25
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.3,
          "priceAvg30d": 23.51
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 18.08,
          "priceAvg30d": 23.87
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 18.42,
          "priceAvg30d": 24.99
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 18.14,
          "priceAvg30d": 27.93
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 18.17,
          "priceAvg30d": 29.42
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 18.42,
          "priceAvg30d": 29.8
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 18.42,
          "priceAvg30d": 29.84
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 14.0,
          "priceAvg30d": 29.71
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.7,
          "priceAvg30d": 28.89
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 5.0,
          "priceAvg30d": 27.33
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 5.0,
          "priceAvg30d": 26.6
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 3.0,
          "priceAvg30d": 25.59
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 24.88
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 7.01,
          "priceAvg30d": 24.6
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.39,
          "priceAvg30d": 24.4
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.7,
          "priceAvg30d": 24.05
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.41,
          "priceAvg30d": 25.54
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.02,
          "priceAvg30d": 26.68
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.0,
          "priceAvg30d": 26.54
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 11.4,
          "priceAvg30d": 27.85
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.53,
          "priceAvg30d": 29.29
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 18.37,
          "priceAvg30d": 30.49
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.59,
          "priceAvg30d": 31.81
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 20.3,
          "priceAvg30d": 33.06
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.8,
          "priceAvg30d": 32.43
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.21,
          "priceAvg30d": 32.07
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.44,
          "priceAvg30d": 31.5
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.92,
          "priceAvg30d": 31.25
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.34,
          "priceAvg30d": 30.82
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.96,
          "priceAvg30d": 30.95
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.37,
          "priceAvg30d": 30.68
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.67,
          "priceAvg30d": 29.48
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.01,
          "priceAvg30d": 27.89
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.0,
          "priceAvg30d": 29.75
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.12,
          "priceAvg30d": 29.39
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 25.8
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.02,
          "priceAvg30d": 24.82
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.62,
          "priceAvg30d": 23.75
        }
      ],
      "avg": 17.48,
      "max": 25.12,
      "maxBlock": 45,
      "min": 3.0,
      "minBlock": 22,
      "spread3h": 16.53,
      "spreadLowAvg": 7.52,
      "spreadHighAvg": 24.05,
      "avg30d": 27.08,
      "spread30dAvg": 10.53,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.08,
          "priceAvg30d": 22.37
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.34,
          "priceAvg30d": 22.67
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 18.94,
          "priceAvg30d": 22.73
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 18.53,
          "priceAvg30d": 22.61
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 18.52,
          "priceAvg30d": 22.81
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 18.52,
          "priceAvg30d": 23.08
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 18.52,
          "priceAvg30d": 23.28
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.5,
          "priceAvg30d": 23.21
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 18.42,
          "priceAvg30d": 23.28
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 18.29,
          "priceAvg30d": 23.34
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.3,
          "priceAvg30d": 23.57
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 18.08,
          "priceAvg30d": 23.71
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 18.42,
          "priceAvg30d": 24.19
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 18.14,
          "priceAvg30d": 25.36
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 18.17,
          "priceAvg30d": 26.45
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 18.42,
          "priceAvg30d": 27.08
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 18.42,
          "priceAvg30d": 26.98
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 14.0,
          "priceAvg30d": 26.67
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.7,
          "priceAvg30d": 25.87
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.48,
          "priceAvg30d": 24.22
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.05,
          "priceAvg30d": 23.28
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 3.0,
          "priceAvg30d": 22.17
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 21.6
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 7.01,
          "priceAvg30d": 20.71
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.39,
          "priceAvg30d": 19.98
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.7,
          "priceAvg30d": 20.17
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.46,
          "priceAvg30d": 22.18
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.02,
          "priceAvg30d": 23.43
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.86,
          "priceAvg30d": 23.68
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 15.5,
          "priceAvg30d": 24.84
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.81,
          "priceAvg30d": 26.46
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.18,
          "priceAvg30d": 27.69
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.59,
          "priceAvg30d": 29.41
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 20.3,
          "priceAvg30d": 29.35
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.8,
          "priceAvg30d": 29.03
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.21,
          "priceAvg30d": 29.1
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.44,
          "priceAvg30d": 28.39
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.92,
          "priceAvg30d": 28.26
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.34,
          "priceAvg30d": 27.82
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.96,
          "priceAvg30d": 27.53
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.37,
          "priceAvg30d": 27.5
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.67,
          "priceAvg30d": 27.14
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.01,
          "priceAvg30d": 26.66
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.0,
          "priceAvg30d": 26.75
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.12,
          "priceAvg30d": 26.34
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 24.84
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.02,
          "priceAvg30d": 24.5
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.62,
          "priceAvg30d": 23.34
        }
      ],
      "avg": 17.77,
      "max": 25.12,
      "maxBlock": 45,
      "min": 3.0,
      "minBlock": 22,
      "spread3h": 14.94,
      "spreadLowAvg": 9.11,
      "spreadHighAvg": 24.05,
      "avg30d": 24.91,
      "spread30dAvg": 8.72,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.38,
          "priceAvg30d": 16.49
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.19,
          "priceAvg30d": 16.28
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 14.75,
          "priceAvg30d": 14.63
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.15,
          "priceAvg30d": 14.69
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.0,
          "priceAvg30d": 15.85
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 18.52,
          "priceAvg30d": 16.1
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 18.52,
          "priceAvg30d": 16.54
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.5,
          "priceAvg30d": 17.81
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 18.42,
          "priceAvg30d": 18.12
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 18.29,
          "priceAvg30d": 17.97
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.3,
          "priceAvg30d": 17.98
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 13.95,
          "priceAvg30d": 17.23
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.92,
          "priceAvg30d": 18.11
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 11.32,
          "priceAvg30d": 19.57
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.4,
          "priceAvg30d": 21.2
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 18.42,
          "priceAvg30d": 20.41
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 18.42,
          "priceAvg30d": 20.77
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 14.0,
          "priceAvg30d": 22.21
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.7,
          "priceAvg30d": 21.26
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.48,
          "priceAvg30d": 18.66
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.05,
          "priceAvg30d": 18.51
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 3.0,
          "priceAvg30d": 16.88
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 17.38
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 7.01,
          "priceAvg30d": 17.48
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.39,
          "priceAvg30d": 15.16
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.7,
          "priceAvg30d": 14.64
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.46,
          "priceAvg30d": 18.38
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.02,
          "priceAvg30d": 19.62
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.86,
          "priceAvg30d": 19.52
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 15.5,
          "priceAvg30d": 20.47
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.81,
          "priceAvg30d": 19.88
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.18,
          "priceAvg30d": 22.13
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.59,
          "priceAvg30d": 21.86
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 20.3,
          "priceAvg30d": 23.14
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.8,
          "priceAvg30d": 22.49
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.21,
          "priceAvg30d": 22.54
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.44,
          "priceAvg30d": 23.13
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.92,
          "priceAvg30d": 22.7
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.34,
          "priceAvg30d": 22.96
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.96,
          "priceAvg30d": 22.09
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.37,
          "priceAvg30d": 23.07
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.67,
          "priceAvg30d": 21.91
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.01,
          "priceAvg30d": 23.19
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.0,
          "priceAvg30d": 21.71
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.12,
          "priceAvg30d": 21.36
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 17.83
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.02,
          "priceAvg30d": 17.72
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.62,
          "priceAvg30d": 12.19
        }
      ],
      "avg": 16.73,
      "max": 25.12,
      "maxBlock": 45,
      "min": 3.0,
      "minBlock": 22,
      "spread3h": 14.94,
      "spreadLowAvg": 9.11,
      "spreadHighAvg": 24.05,
      "avg30d": 19.2,
      "spread30dAvg": 9.79,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.38,
          "priceAvg30d": 16.49
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.19,
          "priceAvg30d": 16.28
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 14.75,
          "priceAvg30d": 14.63
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.15,
          "priceAvg30d": 14.67
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.0,
          "priceAvg30d": 15.78
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 18.52,
          "priceAvg30d": 16.08
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 18.52,
          "priceAvg30d": 16.52
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.5,
          "priceAvg30d": 17.79
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 18.42,
          "priceAvg30d": 18.11
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 18.29,
          "priceAvg30d": 17.96
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.3,
          "priceAvg30d": 17.59
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 13.95,
          "priceAvg30d": 17.16
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.92,
          "priceAvg30d": 17.98
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 11.32,
          "priceAvg30d": 19.57
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.4,
          "priceAvg30d": 21.2
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 18.42,
          "priceAvg30d": 20.41
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 18.42,
          "priceAvg30d": 20.75
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 14.0,
          "priceAvg30d": 21.91
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.7,
          "priceAvg30d": 21.16
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.48,
          "priceAvg30d": 18.66
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.05,
          "priceAvg30d": 18.51
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 3.0,
          "priceAvg30d": 16.88
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 17.38
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 7.01,
          "priceAvg30d": 17.48
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.39,
          "priceAvg30d": 15.16
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.7,
          "priceAvg30d": 14.64
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.46,
          "priceAvg30d": 18.38
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.02,
          "priceAvg30d": 19.62
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.86,
          "priceAvg30d": 19.52
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 15.5,
          "priceAvg30d": 20.47
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.81,
          "priceAvg30d": 19.88
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.18,
          "priceAvg30d": 22.13
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.59,
          "priceAvg30d": 21.84
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 20.3,
          "priceAvg30d": 22.8
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.8,
          "priceAvg30d": 22.19
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.21,
          "priceAvg30d": 22.23
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.44,
          "priceAvg30d": 22.81
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.92,
          "priceAvg30d": 22.55
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.34,
          "priceAvg30d": 22.81
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.96,
          "priceAvg30d": 21.94
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.37,
          "priceAvg30d": 23.07
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.67,
          "priceAvg30d": 21.9
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.01,
          "priceAvg30d": 23.19
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.0,
          "priceAvg30d": 21.67
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.12,
          "priceAvg30d": 21.36
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 17.83
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.02,
          "priceAvg30d": 17.72
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.62,
          "priceAvg30d": 11.73
        }
      ],
      "avg": 16.73,
      "max": 25.12,
      "maxBlock": 45,
      "min": 3.0,
      "minBlock": 22,
      "spread3h": 14.94,
      "spreadLowAvg": 9.11,
      "spreadHighAvg": 24.05,
      "avg30d": 19.13,
      "spread30dAvg": 9.31,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.38,
          "priceAvg30d": 15.33
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.19,
          "priceAvg30d": 14.25
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 14.75,
          "priceAvg30d": 13.49
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.15,
          "priceAvg30d": 13.63
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.0,
          "priceAvg30d": 14.58
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 18.52,
          "priceAvg30d": 14.87
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 18.52,
          "priceAvg30d": 15.33
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.5,
          "priceAvg30d": 16.13
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 18.42,
          "priceAvg30d": 16.32
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 18.29,
          "priceAvg30d": 16.55
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.3,
          "priceAvg30d": 16.17
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 13.95,
          "priceAvg30d": 16.21
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.92,
          "priceAvg30d": 16.99
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 11.32,
          "priceAvg30d": 18.42
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.4,
          "priceAvg30d": 20.07
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 18.42,
          "priceAvg30d": 19.74
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 18.42,
          "priceAvg30d": 19.86
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 14.0,
          "priceAvg30d": 18.87
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.7,
          "priceAvg30d": 16.48
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.48,
          "priceAvg30d": 13.97
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.05,
          "priceAvg30d": 13.43
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 3.0,
          "priceAvg30d": 12.24
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 11.65
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 7.01,
          "priceAvg30d": 11.6
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.39,
          "priceAvg30d": 10.8
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.6,
          "priceAvg30d": 10.44
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.46,
          "priceAvg30d": 12.01
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.02,
          "priceAvg30d": 13.34
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.86,
          "priceAvg30d": 13.34
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 15.5,
          "priceAvg30d": 14.49
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.81,
          "priceAvg30d": 15.24
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.18,
          "priceAvg30d": 17.33
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.59,
          "priceAvg30d": 18.99
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 20.3,
          "priceAvg30d": 20.89
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.8,
          "priceAvg30d": 20.75
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.21,
          "priceAvg30d": 20.85
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.44,
          "priceAvg30d": 20.8
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.92,
          "priceAvg30d": 20.5
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.34,
          "priceAvg30d": 20.45
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.96,
          "priceAvg30d": 19.91
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.37,
          "priceAvg30d": 20.75
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.67,
          "priceAvg30d": 19.91
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.01,
          "priceAvg30d": 20.51
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.0,
          "priceAvg30d": 19.0
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.12,
          "priceAvg30d": 18.91
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 16.17
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.02,
          "priceAvg30d": 16.22
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.62,
          "priceAvg30d": 11.37
        }
      ],
      "avg": 16.68,
      "max": 25.12,
      "maxBlock": 45,
      "min": 3.0,
      "minBlock": 22,
      "spread3h": 14.94,
      "spreadLowAvg": 9.11,
      "spreadHighAvg": 24.05,
      "avg30d": 16.44,
      "spread30dAvg": 9.42,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 8.41,
          "priceAvg30d": 11.55
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 8.63,
          "priceAvg30d": 10.6
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 14.75,
          "priceAvg30d": 10.21
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.15,
          "priceAvg30d": 10.44
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 16.0,
          "priceAvg30d": 10.76
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 18.52,
          "priceAvg30d": 12.26
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 18.52,
          "priceAvg30d": 12.8
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.5,
          "priceAvg30d": 13.83
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 18.42,
          "priceAvg30d": 14.26
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 18.29,
          "priceAvg30d": 14.45
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.3,
          "priceAvg30d": 14.23
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 13.95,
          "priceAvg30d": 14.08
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.92,
          "priceAvg30d": 13.05
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 11.32,
          "priceAvg30d": 13.93
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.4,
          "priceAvg30d": 15.05
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 8.69,
          "priceAvg30d": 15.3
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 15.18,
          "priceAvg30d": 16.71
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 14.0,
          "priceAvg30d": 15.49
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.7,
          "priceAvg30d": 12.72
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.48,
          "priceAvg30d": 10.22
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.05,
          "priceAvg30d": 10.85
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 3.0,
          "priceAvg30d": 8.85
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 8.46
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 7.01,
          "priceAvg30d": 7.63
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.39,
          "priceAvg30d": 6.98
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.6,
          "priceAvg30d": 6.92
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.46,
          "priceAvg30d": 8.75
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.02,
          "priceAvg30d": 10.13
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.86,
          "priceAvg30d": 10.63
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 15.5,
          "priceAvg30d": 11.4
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 17.81,
          "priceAvg30d": 11.0
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.18,
          "priceAvg30d": 13.44
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 18.59,
          "priceAvg30d": 15.65
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 20.3,
          "priceAvg30d": 17.74
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 8.76,
          "priceAvg30d": 18.04
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 20.0,
          "priceAvg30d": 18.93
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.44,
          "priceAvg30d": 18.62
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.92,
          "priceAvg30d": 17.88
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 20.0,
          "priceAvg30d": 17.37
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 20.0,
          "priceAvg30d": 16.44
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 20.0,
          "priceAvg30d": 16.96
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 20.0,
          "priceAvg30d": 16.18
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.01,
          "priceAvg30d": 17.0
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 20.0,
          "priceAvg30d": 15.27
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 16.0,
          "priceAvg30d": 14.33
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 8.75,
          "priceAvg30d": 11.68
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.02,
          "priceAvg30d": 11.78
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.62,
          "priceAvg30d": 9.96
        }
      ],
      "avg": 15.11,
      "max": 25.01,
      "maxBlock": 43,
      "min": 3.0,
      "minBlock": 22,
      "spread3h": 8.35,
      "spreadLowAvg": 9.11,
      "spreadHighAvg": 17.46,
      "avg30d": 13.14,
      "spread30dAvg": 9.29,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.38,
          "priceAvg30d": 14.52
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.19,
          "priceAvg30d": 13.85
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 14.75,
          "priceAvg30d": 12.96
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 12.15,
          "priceAvg30d": 12.9
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.0,
          "priceAvg30d": 13.41
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 17.98,
          "priceAvg30d": 14.55
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 17.98,
          "priceAvg30d": 15.22
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 18.5,
          "priceAvg30d": 16.04
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 18.42,
          "priceAvg30d": 16.32
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 18.29,
          "priceAvg30d": 16.55
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 18.02,
          "priceAvg30d": 16.17
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 13.95,
          "priceAvg30d": 16.15
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 11.92,
          "priceAvg30d": 16.72
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 11.32,
          "priceAvg30d": 18.1
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 16.4,
          "priceAvg30d": 19.94
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 18.42,
          "priceAvg30d": 19.63
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 17.98,
          "priceAvg30d": 19.84
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 11.92,
          "priceAvg30d": 18.79
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.67,
          "priceAvg30d": 15.8
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.48,
          "priceAvg30d": 13.55
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 9.05,
          "priceAvg30d": 12.42
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 3.0,
          "priceAvg30d": 11.71
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 5.0,
          "priceAvg30d": 11.34
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 7.01,
          "priceAvg30d": 11.34
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 5.0,
          "priceAvg30d": 10.2
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 5.0,
          "priceAvg30d": 9.69
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 3.0,
          "priceAvg30d": 11.34
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 5.0,
          "priceAvg30d": 12.23
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 6.5,
          "priceAvg30d": 11.98
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 6.5,
          "priceAvg30d": 13.01
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.39,
          "priceAvg30d": 13.74
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 10.48,
          "priceAvg30d": 16.22
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.67,
          "priceAvg30d": 18.47
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 17.98,
          "priceAvg30d": 20.65
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 20.8,
          "priceAvg30d": 20.75
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 22.21,
          "priceAvg30d": 20.85
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 22.44,
          "priceAvg30d": 20.8
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 23.92,
          "priceAvg30d": 20.5
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 23.34,
          "priceAvg30d": 20.43
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 23.96,
          "priceAvg30d": 19.89
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.37,
          "priceAvg30d": 20.74
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.67,
          "priceAvg30d": 19.89
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.01,
          "priceAvg30d": 20.36
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.0,
          "priceAvg30d": 18.76
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.12,
          "priceAvg30d": 18.55
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.96,
          "priceAvg30d": 15.99
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.02,
          "priceAvg30d": 15.81
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.62,
          "priceAvg30d": 11.22
        }
      ],
      "avg": 15.18,
      "max": 25.12,
      "maxBlock": 45,
      "min": 3.0,
      "minBlock": 22,
      "spread3h": 16.18,
      "spreadLowAvg": 7.87,
      "spreadHighAvg": 24.05,
      "avg30d": 16.04,
      "spread30dAvg": 9.9,
      "historyDays": 30
    }
  }
};
