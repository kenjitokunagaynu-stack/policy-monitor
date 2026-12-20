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
  "targetDate": "2026-12-20",
  "fetchedAt": "2026-12-20T11:50:51+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 19.24,
        "priceAvg30d": 24.44
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 15.66,
        "priceAvg30d": 23.8
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 14.55,
        "priceAvg30d": 23.55
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 14.55,
        "priceAvg30d": 23.7
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 14.55,
        "priceAvg30d": 23.87
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 14.55,
        "priceAvg30d": 24.79
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 14.74,
        "priceAvg30d": 24.95
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 15.27,
        "priceAvg30d": 25.18
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 16.69,
        "priceAvg30d": 25.44
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 15.0,
        "priceAvg30d": 25.66
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 16.69,
        "priceAvg30d": 26.17
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 15.0,
        "priceAvg30d": 26.6
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 12.6,
        "priceAvg30d": 28.46
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 15.27,
        "priceAvg30d": 29.67
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 19.38,
        "priceAvg30d": 29.99
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 20.6,
        "priceAvg30d": 29.14
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 21.67,
        "priceAvg30d": 28.78
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 22.65,
        "priceAvg30d": 28.03
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 22.99,
        "priceAvg30d": 25.37
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 22.69,
        "priceAvg30d": 23.02
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 23.16,
        "priceAvg30d": 21.69
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 23.0,
        "priceAvg30d": 20.17
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 23.0,
        "priceAvg30d": 19.44
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 23.0,
        "priceAvg30d": 18.64
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 23.51,
        "priceAvg30d": 17.13
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 23.86,
        "priceAvg30d": 17.06
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 24.13,
        "priceAvg30d": 20.45
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 24.59,
        "priceAvg30d": 22.22
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 24.61,
        "priceAvg30d": 23.23
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 24.55,
        "priceAvg30d": 25.48
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 24.69,
        "priceAvg30d": 28.27
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 25.69,
        "priceAvg30d": 31.08
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 26.64,
        "priceAvg30d": 32.66
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 27.99,
        "priceAvg30d": 33.59
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 28.19,
        "priceAvg30d": 33.55
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 28.2,
        "priceAvg30d": 33.36
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 30.0,
        "priceAvg30d": 32.87
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 28.17,
        "priceAvg30d": 32.52
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 28.44,
        "priceAvg30d": 32.08
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 28.31,
        "priceAvg30d": 31.52
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 30.5,
        "priceAvg30d": 31.46
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 30.0,
        "priceAvg30d": 30.86
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 28.44,
        "priceAvg30d": 30.42
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 28.1,
        "priceAvg30d": 29.3
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 27.01,
        "priceAvg30d": 29.09
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 23.73,
        "priceAvg30d": 27.38
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 24.25,
        "priceAvg30d": 27.04
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 23.56,
        "priceAvg30d": 24.36
      }
    ],
    "avg": 22.37,
    "max": 30.5,
    "maxBlock": 41,
    "min": 12.6,
    "minBlock": 13,
    "spread3h": 11.59,
    "spreadLowAvg": 16.99,
    "spreadHighAvg": 28.58,
    "avg30d": 26.61,
    "spread30dAvg": 14.84,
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
          "price": 15.91,
          "priceAvg30d": 28.94
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 22.57,
          "priceAvg30d": 23.33
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 22.57,
          "priceAvg30d": 22.77
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 22.75,
          "priceAvg30d": 23.25
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 22.75,
          "priceAvg30d": 24.17
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 22.57,
          "priceAvg30d": 24.94
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 22.75,
          "priceAvg30d": 25.29
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 22.75,
          "priceAvg30d": 25.79
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 22.57,
          "priceAvg30d": 25.73
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 22.75,
          "priceAvg30d": 26.1
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 22.75,
          "priceAvg30d": 26.88
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 22.75,
          "priceAvg30d": 27.72
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 22.57,
          "priceAvg30d": 28.53
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 22.57,
          "priceAvg30d": 31.65
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 22.57,
          "priceAvg30d": 28.32
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.57,
          "priceAvg30d": 28.4
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.01,
          "priceAvg30d": 27.51
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.57,
          "priceAvg30d": 26.47
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.75,
          "priceAvg30d": 24.94
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.9,
          "priceAvg30d": 22.72
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.0,
          "priceAvg30d": 21.33
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.6,
          "priceAvg30d": 20.72
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.9,
          "priceAvg30d": 21.47
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.8,
          "priceAvg30d": 20.24
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 13.36,
          "priceAvg30d": 19.57
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.36,
          "priceAvg30d": 18.31
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 13.36,
          "priceAvg30d": 23.11
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 22.22,
          "priceAvg30d": 26.31
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 24.34,
          "priceAvg30d": 27.43
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.94,
          "priceAvg30d": 31.17
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.47,
          "priceAvg30d": 32.06
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.14,
          "priceAvg30d": 36.57
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.27,
          "priceAvg30d": 37.79
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.63,
          "priceAvg30d": 37.82
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 28.1,
          "priceAvg30d": 37.57
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.37,
          "priceAvg30d": 37.41
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 35.88,
          "priceAvg30d": 36.49
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.06,
          "priceAvg30d": 34.12
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 35.88,
          "priceAvg30d": 33.0
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 35.88,
          "priceAvg30d": 31.3
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.88,
          "priceAvg30d": 31.37
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 35.88,
          "priceAvg30d": 30.33
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.43,
          "priceAvg30d": 29.78
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 35.88,
          "priceAvg30d": 29.08
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 30.0,
          "priceAvg30d": 27.54
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.16,
          "priceAvg30d": 25.61
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 28.42,
          "priceAvg30d": 27.72
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.18,
          "priceAvg30d": 23.99
        }
      ],
      "avg": 23.63,
      "max": 35.88,
      "maxBlock": 37,
      "min": 10.6,
      "minBlock": 22,
      "spread3h": 18.37,
      "spreadLowAvg": 13.29,
      "spreadHighAvg": 31.65,
      "avg30d": 27.76,
      "spread30dAvg": 14.59,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 15.91,
          "priceAvg30d": 23.59
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 13.36,
          "priceAvg30d": 20.55
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 14.0,
          "priceAvg30d": 21.16
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 13.37,
          "priceAvg30d": 21.8
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 15.94,
          "priceAvg30d": 23.24
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.52,
          "priceAvg30d": 24.11
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.83,
          "priceAvg30d": 24.7
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.83,
          "priceAvg30d": 24.89
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.29,
          "priceAvg30d": 24.85
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.69,
          "priceAvg30d": 25.1
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.92,
          "priceAvg30d": 25.67
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.71,
          "priceAvg30d": 26.39
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 20.54,
          "priceAvg30d": 27.37
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.0,
          "priceAvg30d": 28.92
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 21.83,
          "priceAvg30d": 27.25
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.51,
          "priceAvg30d": 25.97
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.01,
          "priceAvg30d": 25.64
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 22.57,
          "priceAvg30d": 24.57
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 18.75,
          "priceAvg30d": 22.59
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 12.14,
          "priceAvg30d": 20.59
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 12.0,
          "priceAvg30d": 18.18
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.6,
          "priceAvg30d": 16.64
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.6,
          "priceAvg30d": 15.79
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.8,
          "priceAvg30d": 15.92
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 13.36,
          "priceAvg30d": 15.51
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.36,
          "priceAvg30d": 14.91
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 13.36,
          "priceAvg30d": 17.36
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 15.94,
          "priceAvg30d": 20.36
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 22.78,
          "priceAvg30d": 22.3
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 22.94,
          "priceAvg30d": 25.77
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 22.94,
          "priceAvg30d": 28.93
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 25.44,
          "priceAvg30d": 32.25
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 23.2,
          "priceAvg30d": 33.52
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 26.63,
          "priceAvg30d": 34.44
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 28.1,
          "priceAvg30d": 33.9
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.37,
          "priceAvg30d": 33.81
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 35.88,
          "priceAvg30d": 33.37
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.06,
          "priceAvg30d": 32.41
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 35.88,
          "priceAvg30d": 31.97
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 35.88,
          "priceAvg30d": 31.07
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.88,
          "priceAvg30d": 30.93
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 35.88,
          "priceAvg30d": 29.68
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.43,
          "priceAvg30d": 28.69
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 35.88,
          "priceAvg30d": 29.37
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.1,
          "priceAvg30d": 27.27
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.94,
          "priceAvg30d": 25.01
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.55,
          "priceAvg30d": 24.0
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.18,
          "priceAvg30d": 22.17
        }
      ],
      "avg": 22.06,
      "max": 35.88,
      "maxBlock": 37,
      "min": 10.6,
      "minBlock": 22,
      "spread3h": 18.55,
      "spreadLowAvg": 13.11,
      "spreadHighAvg": 31.65,
      "avg30d": 25.3,
      "spread30dAvg": 16.81,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.71,
          "priceAvg30d": 26.45
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.54,
          "priceAvg30d": 26.28
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 20.48,
          "priceAvg30d": 25.95
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.48,
          "priceAvg30d": 25.83
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.48,
          "priceAvg30d": 25.71
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.52,
          "priceAvg30d": 25.83
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.83,
          "priceAvg30d": 25.88
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.83,
          "priceAvg30d": 25.91
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.29,
          "priceAvg30d": 26.03
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.69,
          "priceAvg30d": 26.24
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.92,
          "priceAvg30d": 26.65
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.71,
          "priceAvg30d": 27.55
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 20.54,
          "priceAvg30d": 29.28
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.0,
          "priceAvg30d": 31.01
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 21.83,
          "priceAvg30d": 31.52
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.51,
          "priceAvg30d": 31.47
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.85,
          "priceAvg30d": 30.41
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.23,
          "priceAvg30d": 29.84
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.23,
          "priceAvg30d": 29.1
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.09,
          "priceAvg30d": 27.1
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 30.0,
          "priceAvg30d": 26.52
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 34.0,
          "priceAvg30d": 25.15
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 35.88,
          "priceAvg30d": 24.38
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 35.88,
          "priceAvg30d": 23.9
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 35.88,
          "priceAvg30d": 22.94
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 42.0,
          "priceAvg30d": 22.86
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 43.9,
          "priceAvg30d": 25.41
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 46.0,
          "priceAvg30d": 26.9
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 35.9,
          "priceAvg30d": 27.46
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 35.88,
          "priceAvg30d": 29.36
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 35.88,
          "priceAvg30d": 31.22
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.99,
          "priceAvg30d": 34.15
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 34.99,
          "priceAvg30d": 34.91
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 35.88,
          "priceAvg30d": 36.14
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 28.1,
          "priceAvg30d": 35.74
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.37,
          "priceAvg30d": 35.47
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 35.88,
          "priceAvg30d": 34.52
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 35.06,
          "priceAvg30d": 34.38
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 35.88,
          "priceAvg30d": 34.0
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 35.88,
          "priceAvg30d": 33.65
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 35.88,
          "priceAvg30d": 33.53
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 35.88,
          "priceAvg30d": 32.4
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 28.43,
          "priceAvg30d": 31.07
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 35.88,
          "priceAvg30d": 31.81
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 35.88,
          "priceAvg30d": 31.89
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.26,
          "priceAvg30d": 29.27
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.55,
          "priceAvg30d": 28.48
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 25.18,
          "priceAvg30d": 26.78
        }
      ],
      "avg": 29.02,
      "max": 46.0,
      "maxBlock": 28,
      "min": 20.48,
      "minBlock": 3,
      "spread3h": 17.47,
      "spreadLowAvg": 20.77,
      "spreadHighAvg": 38.24,
      "avg30d": 29.13,
      "spread30dAvg": 11.96,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.71,
          "priceAvg30d": 25.94
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 19.38,
          "priceAvg30d": 26.17
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.38,
          "priceAvg30d": 26.31
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 20.48,
          "priceAvg30d": 26.21
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 20.48,
          "priceAvg30d": 26.47
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 20.52,
          "priceAvg30d": 26.76
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 20.83,
          "priceAvg30d": 27.17
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 20.83,
          "priceAvg30d": 27.36
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 21.29,
          "priceAvg30d": 27.43
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 20.69,
          "priceAvg30d": 27.57
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 20.92,
          "priceAvg30d": 27.76
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 20.71,
          "priceAvg30d": 27.96
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 20.54,
          "priceAvg30d": 29.22
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 21.0,
          "priceAvg30d": 30.78
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 21.83,
          "priceAvg30d": 31.72
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 22.51,
          "priceAvg30d": 31.58
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 23.85,
          "priceAvg30d": 31.27
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 25.23,
          "priceAvg30d": 29.77
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.23,
          "priceAvg30d": 28.38
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 28.09,
          "priceAvg30d": 25.95
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 28.19,
          "priceAvg30d": 25.16
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 28.2,
          "priceAvg30d": 24.14
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 28.2,
          "priceAvg30d": 23.93
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 28.18,
          "priceAvg30d": 22.88
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 28.19,
          "priceAvg30d": 21.64
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 28.18,
          "priceAvg30d": 21.92
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 28.21,
          "priceAvg30d": 24.23
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 28.19,
          "priceAvg30d": 25.42
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 28.18,
          "priceAvg30d": 25.88
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 28.2,
          "priceAvg30d": 28.01
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 29.15,
          "priceAvg30d": 30.4
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.99,
          "priceAvg30d": 32.62
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 27.99,
          "priceAvg30d": 34.56
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 28.1,
          "priceAvg30d": 35.08
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 28.1,
          "priceAvg30d": 35.21
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 28.09,
          "priceAvg30d": 35.21
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 28.11,
          "priceAvg30d": 34.29
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 28.1,
          "priceAvg30d": 34.2
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 28.1,
          "priceAvg30d": 33.51
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.09,
          "priceAvg30d": 33.08
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 28.08,
          "priceAvg30d": 32.96
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.97,
          "priceAvg30d": 32.77
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.99,
          "priceAvg30d": 32.24
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.61,
          "priceAvg30d": 31.65
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 27.01,
          "priceAvg30d": 31.56
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 24.26,
          "priceAvg30d": 29.14
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.26,
          "priceAvg30d": 28.64
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 23.6,
          "priceAvg30d": 26.89
        }
      ],
      "avg": 25.21,
      "max": 29.15,
      "maxBlock": 31,
      "min": 19.38,
      "minBlock": 2,
      "spread3h": 7.21,
      "spreadLowAvg": 20.9,
      "spreadHighAvg": 28.11,
      "avg30d": 28.94,
      "spread30dAvg": 11.97,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.71,
          "priceAvg30d": 20.95
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.58,
          "priceAvg30d": 20.95
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 19.54
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 19.48
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.08,
          "priceAvg30d": 20.3
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.49,
          "priceAvg30d": 21.57
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.1,
          "priceAvg30d": 22.42
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.26,
          "priceAvg30d": 23.71
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.38,
          "priceAvg30d": 24.12
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.4,
          "priceAvg30d": 23.99
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.4,
          "priceAvg30d": 24.0
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.16,
          "priceAvg30d": 23.52
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.0,
          "priceAvg30d": 24.92
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.93,
          "priceAvg30d": 26.38
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.74,
          "priceAvg30d": 27.44
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.74,
          "priceAvg30d": 25.63
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.49,
          "priceAvg30d": 25.46
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 11.29,
          "priceAvg30d": 25.6
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.29,
          "priceAvg30d": 24.71
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.29,
          "priceAvg30d": 22.36
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.23,
          "priceAvg30d": 21.13
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.23,
          "priceAvg30d": 20.3
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.23,
          "priceAvg30d": 20.73
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 23.56,
          "priceAvg30d": 20.67
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.64,
          "priceAvg30d": 17.28
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.64,
          "priceAvg30d": 17.09
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.08,
          "priceAvg30d": 21.58
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.08,
          "priceAvg30d": 22.95
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.64,
          "priceAvg30d": 23.07
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.19,
          "priceAvg30d": 24.94
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 11.29,
          "priceAvg30d": 25.8
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 28.28
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.74,
          "priceAvg30d": 28.83
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.66,
          "priceAvg30d": 29.78
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.2,
          "priceAvg30d": 29.56
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.42,
          "priceAvg30d": 29.71
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 28.11,
          "priceAvg30d": 29.5
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 28.1,
          "priceAvg30d": 29.23
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 28.1,
          "priceAvg30d": 29.36
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.09,
          "priceAvg30d": 28.47
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 28.08,
          "priceAvg30d": 29.31
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.97,
          "priceAvg30d": 28.23
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.99,
          "priceAvg30d": 29.17
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.61,
          "priceAvg30d": 27.86
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.12,
          "priceAvg30d": 27.72
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.66,
          "priceAvg30d": 24.3
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.08,
          "priceAvg30d": 23.51
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.08,
          "priceAvg30d": 18.47
        }
      ],
      "avg": 17.85,
      "max": 28.11,
      "maxBlock": 37,
      "min": 9.93,
      "minBlock": 14,
      "spread3h": 14.34,
      "spreadLowAvg": 10.42,
      "spreadHighAvg": 24.76,
      "avg30d": 24.46,
      "spread30dAvg": 12.63,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.71,
          "priceAvg30d": 20.95
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.58,
          "priceAvg30d": 20.95
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 19.54
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 19.47
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.08,
          "priceAvg30d": 20.24
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.49,
          "priceAvg30d": 21.56
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.1,
          "priceAvg30d": 22.31
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.26,
          "priceAvg30d": 23.69
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.38,
          "priceAvg30d": 23.9
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.4,
          "priceAvg30d": 23.77
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.4,
          "priceAvg30d": 23.78
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.16,
          "priceAvg30d": 23.29
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.0,
          "priceAvg30d": 24.74
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.93,
          "priceAvg30d": 26.35
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.74,
          "priceAvg30d": 27.44
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.74,
          "priceAvg30d": 25.63
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.49,
          "priceAvg30d": 25.46
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 11.29,
          "priceAvg30d": 25.6
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.29,
          "priceAvg30d": 24.71
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.29,
          "priceAvg30d": 22.36
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.23,
          "priceAvg30d": 21.13
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 23.23,
          "priceAvg30d": 20.3
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 23.23,
          "priceAvg30d": 20.73
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 23.56,
          "priceAvg30d": 20.71
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 23.64,
          "priceAvg30d": 17.28
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 23.64,
          "priceAvg30d": 17.09
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.08,
          "priceAvg30d": 21.58
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 24.08,
          "priceAvg30d": 22.95
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.64,
          "priceAvg30d": 23.07
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 19.19,
          "priceAvg30d": 24.94
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 11.29,
          "priceAvg30d": 25.8
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 28.28
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.74,
          "priceAvg30d": 28.83
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.66,
          "priceAvg30d": 29.78
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.2,
          "priceAvg30d": 29.56
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.42,
          "priceAvg30d": 29.71
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 28.11,
          "priceAvg30d": 29.5
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 28.1,
          "priceAvg30d": 29.23
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 28.1,
          "priceAvg30d": 29.36
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.09,
          "priceAvg30d": 28.47
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 28.08,
          "priceAvg30d": 29.31
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.97,
          "priceAvg30d": 28.23
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.99,
          "priceAvg30d": 29.17
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.61,
          "priceAvg30d": 27.86
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.12,
          "priceAvg30d": 27.72
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.66,
          "priceAvg30d": 24.3
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 24.08,
          "priceAvg30d": 23.51
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.08,
          "priceAvg30d": 18.47
        }
      ],
      "avg": 17.85,
      "max": 28.11,
      "maxBlock": 37,
      "min": 9.93,
      "minBlock": 14,
      "spread3h": 14.34,
      "spreadLowAvg": 10.42,
      "spreadHighAvg": 24.76,
      "avg30d": 24.43,
      "spread30dAvg": 12.63,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 20.71,
          "priceAvg30d": 19.8
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 15.58,
          "priceAvg30d": 18.93
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 18.41
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 18.42
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.08,
          "priceAvg30d": 19.04
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.49,
          "priceAvg30d": 20.35
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.1,
          "priceAvg30d": 21.12
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.26,
          "priceAvg30d": 22.03
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.38,
          "priceAvg30d": 22.11
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.4,
          "priceAvg30d": 22.36
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.4,
          "priceAvg30d": 22.36
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.16,
          "priceAvg30d": 22.34
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.0,
          "priceAvg30d": 23.75
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.93,
          "priceAvg30d": 25.2
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.74,
          "priceAvg30d": 26.32
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.74,
          "priceAvg30d": 24.97
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.49,
          "priceAvg30d": 24.84
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 11.29,
          "priceAvg30d": 22.44
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.29,
          "priceAvg30d": 19.31
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.29,
          "priceAvg30d": 15.88
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.23,
          "priceAvg30d": 14.06
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 12.6,
          "priceAvg30d": 12.67
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 13.11,
          "priceAvg30d": 12.24
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.11,
          "priceAvg30d": 12.64
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 13.11,
          "priceAvg30d": 10.88
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.11,
          "priceAvg30d": 10.8
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.29,
          "priceAvg30d": 13.51
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.91,
          "priceAvg30d": 15.19
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 12.91,
          "priceAvg30d": 15.42
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 15.5,
          "priceAvg30d": 17.33
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 11.29,
          "priceAvg30d": 20.1
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 23.78
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.74,
          "priceAvg30d": 26.1
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.66,
          "priceAvg30d": 27.87
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.2,
          "priceAvg30d": 28.13
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.58,
          "priceAvg30d": 28.39
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.58,
          "priceAvg30d": 27.64
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 27.41
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 21.39,
          "priceAvg30d": 27.22
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 22.78,
          "priceAvg30d": 26.62
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.2,
          "priceAvg30d": 27.15
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.2,
          "priceAvg30d": 26.39
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.0,
          "priceAvg30d": 26.56
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 27.61,
          "priceAvg30d": 25.19
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 26.12,
          "priceAvg30d": 25.27
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.66,
          "priceAvg30d": 22.64
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.66,
          "priceAvg30d": 22.29
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.08,
          "priceAvg30d": 18.11
        }
      ],
      "avg": 15.02,
      "max": 27.61,
      "maxBlock": 44,
      "min": 9.93,
      "minBlock": 14,
      "spread3h": 11.22,
      "spreadLowAvg": 10.42,
      "spreadHighAvg": 21.64,
      "avg30d": 21.28,
      "spread30dAvg": 15.17,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.53,
          "priceAvg30d": 19.14
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.22,
          "priceAvg30d": 18.11
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.22,
          "priceAvg30d": 17.69
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.39,
          "priceAvg30d": 17.76
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.08,
          "priceAvg30d": 18.42
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.49,
          "priceAvg30d": 19.63
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.1,
          "priceAvg30d": 20.81
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.26,
          "priceAvg30d": 21.74
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.38,
          "priceAvg30d": 21.97
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.4,
          "priceAvg30d": 22.24
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.4,
          "priceAvg30d": 22.09
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.16,
          "priceAvg30d": 21.89
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.0,
          "priceAvg30d": 22.56
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.93,
          "priceAvg30d": 24.51
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.74,
          "priceAvg30d": 25.56
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.74,
          "priceAvg30d": 24.32
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.49,
          "priceAvg30d": 24.0
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 11.29,
          "priceAvg30d": 21.56
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.29,
          "priceAvg30d": 17.52
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.29,
          "priceAvg30d": 13.1
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 23.23,
          "priceAvg30d": 11.81
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 12.6,
          "priceAvg30d": 9.9
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 13.11,
          "priceAvg30d": 9.85
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 13.11,
          "priceAvg30d": 9.17
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 13.11,
          "priceAvg30d": 8.06
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 13.11,
          "priceAvg30d": 8.1
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.29,
          "priceAvg30d": 11.38
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.91,
          "priceAvg30d": 12.31
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 12.91,
          "priceAvg30d": 12.77
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 15.5,
          "priceAvg30d": 14.85
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 9.39,
          "priceAvg30d": 17.32
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 22.68
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.74,
          "priceAvg30d": 25.9
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.66,
          "priceAvg30d": 27.87
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.2,
          "priceAvg30d": 28.13
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.58,
          "priceAvg30d": 28.39
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.58,
          "priceAvg30d": 27.64
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 27.41
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 21.39,
          "priceAvg30d": 27.22
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 22.78,
          "priceAvg30d": 26.6
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.2,
          "priceAvg30d": 26.81
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.2,
          "priceAvg30d": 26.25
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 26.0,
          "priceAvg30d": 26.18
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 19.73,
          "priceAvg30d": 24.94
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 13.11,
          "priceAvg30d": 24.74
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 9.53,
          "priceAvg30d": 21.7
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 9.53,
          "priceAvg30d": 21.48
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 9.39,
          "priceAvg30d": 17.97
        }
      ],
      "avg": 13.83,
      "max": 26.0,
      "maxBlock": 43,
      "min": 9.22,
      "minBlock": 2,
      "spread3h": 8.12,
      "spreadLowAvg": 10.47,
      "spreadHighAvg": 18.59,
      "avg30d": 20.25,
      "spread30dAvg": 17.23,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 11.29,
          "priceAvg30d": 19.8
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 11.08,
          "priceAvg30d": 18.93
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 10.74,
          "priceAvg30d": 18.29
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 10.74,
          "priceAvg30d": 18.34
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 11.08,
          "priceAvg30d": 19.04
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 10.49,
          "priceAvg30d": 20.35
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 10.1,
          "priceAvg30d": 21.12
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 10.26,
          "priceAvg30d": 22.03
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 10.38,
          "priceAvg30d": 22.11
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 10.4,
          "priceAvg30d": 22.36
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 10.4,
          "priceAvg30d": 22.36
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 10.16,
          "priceAvg30d": 22.34
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 10.0,
          "priceAvg30d": 23.75
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 9.93,
          "priceAvg30d": 25.2
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 10.74,
          "priceAvg30d": 26.32
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 10.74,
          "priceAvg30d": 24.97
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 10.49,
          "priceAvg30d": 24.68
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 11.29,
          "priceAvg30d": 22.03
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.29,
          "priceAvg30d": 18.98
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 11.29,
          "priceAvg30d": 15.62
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.29,
          "priceAvg30d": 14.06
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 11.29,
          "priceAvg30d": 12.56
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.29,
          "priceAvg30d": 11.94
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.29,
          "priceAvg30d": 12.34
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.29,
          "priceAvg30d": 10.59
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.29,
          "priceAvg30d": 10.53
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.29,
          "priceAvg30d": 13.31
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 11.29,
          "priceAvg30d": 14.49
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 11.29,
          "priceAvg30d": 14.86
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 15.5,
          "priceAvg30d": 17.01
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 11.29,
          "priceAvg30d": 19.71
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.29,
          "priceAvg30d": 23.77
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.74,
          "priceAvg30d": 26.1
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 15.66,
          "priceAvg30d": 27.87
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 23.2,
          "priceAvg30d": 28.13
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 23.58,
          "priceAvg30d": 28.39
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 23.58,
          "priceAvg30d": 27.64
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 21.39,
          "priceAvg30d": 27.41
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 21.39,
          "priceAvg30d": 27.22
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 22.78,
          "priceAvg30d": 26.62
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 23.2,
          "priceAvg30d": 27.15
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 23.2,
          "priceAvg30d": 26.39
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 21.39,
          "priceAvg30d": 26.56
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 20.3,
          "priceAvg30d": 25.19
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 17.53,
          "priceAvg30d": 25.27
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 15.66,
          "priceAvg30d": 22.64
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 15.66,
          "priceAvg30d": 22.29
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 11.08,
          "priceAvg30d": 18.11
        }
      ],
      "avg": 13.81,
      "max": 23.58,
      "maxBlock": 36,
      "min": 9.93,
      "minBlock": 14,
      "spread3h": 8.9,
      "spreadLowAvg": 10.42,
      "spreadHighAvg": 19.33,
      "avg30d": 21.18,
      "spread30dAvg": 15.35,
      "historyDays": 30
    }
  }
};
