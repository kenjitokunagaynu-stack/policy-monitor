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
  "targetDate": "2026-12-06",
  "fetchedAt": "2026-12-06T13:52:29+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 16.0,
        "priceAvg30d": 27.12
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 12.14,
        "priceAvg30d": 26.71
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 12.19,
        "priceAvg30d": 26.2
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 11.38,
        "priceAvg30d": 26.43
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 11.85,
        "priceAvg30d": 26.72
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 19.7,
        "priceAvg30d": 27.44
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 19.7,
        "priceAvg30d": 28.13
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 19.7,
        "priceAvg30d": 28.64
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 20.81,
        "priceAvg30d": 28.97
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 19.7,
        "priceAvg30d": 29.28
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 20.81,
        "priceAvg30d": 29.67
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 19.7,
        "priceAvg30d": 30.12
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 19.7,
        "priceAvg30d": 32.0
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 19.7,
        "priceAvg30d": 33.01
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 21.97,
        "priceAvg30d": 32.33
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 20.81,
        "priceAvg30d": 30.56
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 22.59,
        "priceAvg30d": 29.36
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 23.08,
        "priceAvg30d": 27.57
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 23.08,
        "priceAvg30d": 24.79
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 23.48,
        "priceAvg30d": 21.0
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 23.83,
        "priceAvg30d": 19.23
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 23.41,
        "priceAvg30d": 17.77
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 23.19,
        "priceAvg30d": 17.03
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 22.63,
        "priceAvg30d": 16.13
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 23.14,
        "priceAvg30d": 14.09
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 22.8,
        "priceAvg30d": 14.43
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 22.62,
        "priceAvg30d": 18.59
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 22.4,
        "priceAvg30d": 21.05
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 20.81,
        "priceAvg30d": 23.03
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 22.64,
        "priceAvg30d": 26.69
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 22.99,
        "priceAvg30d": 29.96
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 23.55,
        "priceAvg30d": 33.39
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 23.55,
        "priceAvg30d": 36.37
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 24.57,
        "priceAvg30d": 37.64
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 25.18,
        "priceAvg30d": 37.68
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 25.62,
        "priceAvg30d": 37.26
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 25.54,
        "priceAvg30d": 36.82
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 25.67,
        "priceAvg30d": 36.49
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 25.31,
        "priceAvg30d": 36.01
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 25.13,
        "priceAvg30d": 35.04
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 25.31,
        "priceAvg30d": 34.82
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 25.0,
        "priceAvg30d": 34.32
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 24.57,
        "priceAvg30d": 34.05
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 23.56,
        "priceAvg30d": 32.69
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 23.08,
        "priceAvg30d": 32.96
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 22.35,
        "priceAvg30d": 31.01
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 22.19,
        "priceAvg30d": 30.57
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 12.25,
        "priceAvg30d": 27.77
      }
    ],
    "avg": 21.48,
    "max": 25.67,
    "maxBlock": 38,
    "min": 11.38,
    "minBlock": 4,
    "spread3h": 10.08,
    "spreadLowAvg": 15.26,
    "spreadHighAvg": 25.35,
    "avg30d": 28.52,
    "spread30dAvg": 19.69,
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
          "price": 43.35,
          "priceAvg30d": 26.68
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.03,
          "priceAvg30d": 24.16
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.08,
          "priceAvg30d": 24.04
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.08,
          "priceAvg30d": 24.44
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.23,
          "priceAvg30d": 24.95
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.59,
          "priceAvg30d": 25.57
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.57,
          "priceAvg30d": 26.25
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.81,
          "priceAvg30d": 26.69
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.0,
          "priceAvg30d": 26.8
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.81,
          "priceAvg30d": 27.31
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.1,
          "priceAvg30d": 27.76
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.1,
          "priceAvg30d": 28.5
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 26.59,
          "priceAvg30d": 29.71
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 26.39,
          "priceAvg30d": 31.1
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.48,
          "priceAvg30d": 27.98
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 30.0,
          "priceAvg30d": 26.21
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 26.77,
          "priceAvg30d": 24.79
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.63,
          "priceAvg30d": 22.7
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.48,
          "priceAvg30d": 20.27
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.1,
          "priceAvg30d": 17.13
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 29.29,
          "priceAvg30d": 15.9
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 27.15,
          "priceAvg30d": 15.45
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.5,
          "priceAvg30d": 16.35
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.73,
          "priceAvg30d": 15.23
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 26.32,
          "priceAvg30d": 14.91
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 25.73,
          "priceAvg30d": 14.08
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.73,
          "priceAvg30d": 18.09
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.73,
          "priceAvg30d": 22.42
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.73,
          "priceAvg30d": 24.49
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 26.85,
          "priceAvg30d": 27.7
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 26.85,
          "priceAvg30d": 30.04
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 46.0,
          "priceAvg30d": 33.96
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 40.0,
          "priceAvg30d": 36.24
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.0,
          "priceAvg30d": 36.78
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.19,
          "priceAvg30d": 36.36
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.19,
          "priceAvg30d": 35.58
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 31.9,
          "priceAvg30d": 35.75
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 31.19,
          "priceAvg30d": 33.87
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.99,
          "priceAvg30d": 33.01
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.78,
          "priceAvg30d": 31.39
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.0,
          "priceAvg30d": 31.51
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 54.65,
          "priceAvg30d": 30.7
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 54.65,
          "priceAvg30d": 30.58
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 30.0,
          "priceAvg30d": 28.81
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 28.94,
          "priceAvg30d": 28.55
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 26.93,
          "priceAvg30d": 26.59
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 30.0,
          "priceAvg30d": 27.1
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 26.47,
          "priceAvg30d": 23.31
        }
      ],
      "avg": 29.08,
      "max": 54.65,
      "maxBlock": 42,
      "min": 23.03,
      "minBlock": 2,
      "spread3h": 3.8,
      "spreadLowAvg": 29.92,
      "spreadHighAvg": 33.73,
      "avg30d": 26.41,
      "spread30dAvg": 17.63,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.13,
          "priceAvg30d": 26.04
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.03,
          "priceAvg30d": 23.18
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.08,
          "priceAvg30d": 23.32
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.08,
          "priceAvg30d": 23.44
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.23,
          "priceAvg30d": 24.49
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.59,
          "priceAvg30d": 25.53
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.57,
          "priceAvg30d": 26.32
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.81,
          "priceAvg30d": 27.05
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.0,
          "priceAvg30d": 27.18
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.81,
          "priceAvg30d": 27.53
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.1,
          "priceAvg30d": 28.29
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.1,
          "priceAvg30d": 28.9
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.1,
          "priceAvg30d": 30.13
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.57,
          "priceAvg30d": 31.36
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.48,
          "priceAvg30d": 28.14
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.77,
          "priceAvg30d": 24.71
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 26.77,
          "priceAvg30d": 23.55
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.63,
          "priceAvg30d": 21.12
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.48,
          "priceAvg30d": 18.44
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.1,
          "priceAvg30d": 16.16
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 29.29,
          "priceAvg30d": 14.39
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 27.15,
          "priceAvg30d": 13.13
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.5,
          "priceAvg30d": 12.24
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.73,
          "priceAvg30d": 12.22
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 26.32,
          "priceAvg30d": 11.96
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 25.73,
          "priceAvg30d": 12.41
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.73,
          "priceAvg30d": 15.23
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.73,
          "priceAvg30d": 17.88
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.73,
          "priceAvg30d": 20.44
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.73,
          "priceAvg30d": 25.8
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.73,
          "priceAvg30d": 28.76
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.16,
          "priceAvg30d": 33.05
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 28.0,
          "priceAvg30d": 36.04
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.0,
          "priceAvg30d": 36.79
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.19,
          "priceAvg30d": 36.7
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.19,
          "priceAvg30d": 36.24
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.91,
          "priceAvg30d": 35.87
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 31.19,
          "priceAvg30d": 35.12
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.99,
          "priceAvg30d": 34.79
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.78,
          "priceAvg30d": 32.9
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.0,
          "priceAvg30d": 32.75
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.29,
          "priceAvg30d": 31.84
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.29,
          "priceAvg30d": 31.54
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.4,
          "priceAvg30d": 30.39
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.3,
          "priceAvg30d": 28.95
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.16,
          "priceAvg30d": 27.13
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.0,
          "priceAvg30d": 26.25
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.19,
          "priceAvg30d": 23.7
        }
      ],
      "avg": 26.25,
      "max": 31.19,
      "maxBlock": 35,
      "min": 23.03,
      "minBlock": 2,
      "spread3h": 5.73,
      "spreadLowAvg": 23.68,
      "spreadHighAvg": 29.41,
      "avg30d": 25.82,
      "spread30dAvg": 20.83,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.13,
          "priceAvg30d": 29.25
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.03,
          "priceAvg30d": 29.07
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.08,
          "priceAvg30d": 28.6
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.08,
          "priceAvg30d": 28.28
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.23,
          "priceAvg30d": 28.33
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.59,
          "priceAvg30d": 28.52
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.57,
          "priceAvg30d": 28.64
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.81,
          "priceAvg30d": 28.81
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.0,
          "priceAvg30d": 29.0
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.81,
          "priceAvg30d": 29.34
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.1,
          "priceAvg30d": 29.76
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.1,
          "priceAvg30d": 30.83
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.1,
          "priceAvg30d": 32.92
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.57,
          "priceAvg30d": 34.4
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.48,
          "priceAvg30d": 34.03
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.77,
          "priceAvg30d": 32.9
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 26.77,
          "priceAvg30d": 29.89
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.63,
          "priceAvg30d": 29.05
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 26.48,
          "priceAvg30d": 28.22
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 30.1,
          "priceAvg30d": 25.54
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 29.29,
          "priceAvg30d": 24.7
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 27.15,
          "priceAvg30d": 23.28
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 26.5,
          "priceAvg30d": 22.28
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 25.73,
          "priceAvg30d": 21.65
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 26.32,
          "priceAvg30d": 20.2
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 25.73,
          "priceAvg30d": 21.1
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 25.73,
          "priceAvg30d": 24.34
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.73,
          "priceAvg30d": 26.72
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 25.73,
          "priceAvg30d": 27.85
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 25.73,
          "priceAvg30d": 30.24
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 25.73,
          "priceAvg30d": 32.37
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 26.16,
          "priceAvg30d": 36.66
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 28.0,
          "priceAvg30d": 38.16
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 30.0,
          "priceAvg30d": 39.12
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 31.19,
          "priceAvg30d": 39.3
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 31.19,
          "priceAvg30d": 38.47
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 29.91,
          "priceAvg30d": 37.6
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 31.19,
          "priceAvg30d": 37.7
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 29.99,
          "priceAvg30d": 37.52
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 28.78,
          "priceAvg30d": 36.46
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 30.0,
          "priceAvg30d": 35.95
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 27.29,
          "priceAvg30d": 35.5
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 27.29,
          "priceAvg30d": 34.86
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 26.4,
          "priceAvg30d": 34.06
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.3,
          "priceAvg30d": 35.45
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.16,
          "priceAvg30d": 33.17
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.0,
          "priceAvg30d": 32.05
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.19,
          "priceAvg30d": 30.11
        }
      ],
      "avg": 26.25,
      "max": 31.19,
      "maxBlock": 35,
      "min": 23.03,
      "minBlock": 2,
      "spread3h": 5.73,
      "spreadLowAvg": 23.68,
      "spreadHighAvg": 29.41,
      "avg30d": 30.88,
      "spread30dAvg": 14.99,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 23.13,
          "priceAvg30d": 29.49
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 23.03,
          "priceAvg30d": 29.71
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 23.08,
          "priceAvg30d": 29.7
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 23.08,
          "priceAvg30d": 29.61
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 23.23,
          "priceAvg30d": 29.89
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 23.59,
          "priceAvg30d": 30.18
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 23.59,
          "priceAvg30d": 30.69
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 23.81,
          "priceAvg30d": 31.1
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 24.0,
          "priceAvg30d": 31.24
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 23.81,
          "priceAvg30d": 31.37
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 24.1,
          "priceAvg30d": 31.57
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 24.1,
          "priceAvg30d": 31.99
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 24.1,
          "priceAvg30d": 33.33
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 24.57,
          "priceAvg30d": 34.65
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 25.48,
          "priceAvg30d": 34.77
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 25.77,
          "priceAvg30d": 33.54
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 26.77,
          "priceAvg30d": 32.16
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.63,
          "priceAvg30d": 30.51
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 25.95,
          "priceAvg30d": 29.08
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 23.6,
          "priceAvg30d": 25.5
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 25.8,
          "priceAvg30d": 24.2
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 25.21,
          "priceAvg30d": 23.32
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 24.76,
          "priceAvg30d": 23.17
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 24.59,
          "priceAvg30d": 22.56
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.59,
          "priceAvg30d": 19.93
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 24.59,
          "priceAvg30d": 20.75
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 24.88,
          "priceAvg30d": 24.15
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 25.0,
          "priceAvg30d": 26.57
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 23.17,
          "priceAvg30d": 27.96
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 24.64,
          "priceAvg30d": 30.45
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 23.81,
          "priceAvg30d": 33.01
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 24.14,
          "priceAvg30d": 36.65
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 25.01,
          "priceAvg30d": 38.35
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 25.3,
          "priceAvg30d": 38.84
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 28.24,
          "priceAvg30d": 39.16
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 30.03,
          "priceAvg30d": 39.0
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.31,
          "priceAvg30d": 38.3
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.1,
          "priceAvg30d": 38.28
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 25.07,
          "priceAvg30d": 37.71
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 25.07,
          "priceAvg30d": 36.97
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 25.04,
          "priceAvg30d": 36.76
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 25.0,
          "priceAvg30d": 36.64
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 25.01,
          "priceAvg30d": 36.39
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 24.15,
          "priceAvg30d": 35.47
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 25.3,
          "priceAvg30d": 35.66
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 25.16,
          "priceAvg30d": 33.4
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 25.0,
          "priceAvg30d": 32.74
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 24.19,
          "priceAvg30d": 30.91
        }
      ],
      "avg": 24.78,
      "max": 30.03,
      "maxBlock": 36,
      "min": 23.03,
      "minBlock": 2,
      "spread3h": 1.99,
      "spreadLowAvg": 23.68,
      "spreadHighAvg": 25.67,
      "avg30d": 31.61,
      "spread30dAvg": 15.66,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.48,
          "priceAvg30d": 22.57
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.48,
          "priceAvg30d": 22.34
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.43,
          "priceAvg30d": 21.96
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.48,
          "priceAvg30d": 22.01
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 9.48,
          "priceAvg30d": 23.58
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.59,
          "priceAvg30d": 25.73
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.59,
          "priceAvg30d": 27.71
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.65,
          "priceAvg30d": 28.69
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.48,
          "priceAvg30d": 28.97
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.48,
          "priceAvg30d": 29.51
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 9.59,
          "priceAvg30d": 29.21
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 9.48,
          "priceAvg30d": 29.2
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 9.48,
          "priceAvg30d": 30.08
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 7.3,
          "priceAvg30d": 31.91
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 8.81,
          "priceAvg30d": 32.3
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 5.0,
          "priceAvg30d": 30.78
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 2.5,
          "priceAvg30d": 30.11
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 6.0,
          "priceAvg30d": 28.77
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.4,
          "priceAvg30d": 27.99
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.41,
          "priceAvg30d": 25.0
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.27,
          "priceAvg30d": 23.28
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.27,
          "priceAvg30d": 22.01
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.27,
          "priceAvg30d": 21.55
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 22.45,
          "priceAvg30d": 20.74
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.27,
          "priceAvg30d": 16.33
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.27,
          "priceAvg30d": 17.03
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.41,
          "priceAvg30d": 22.63
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.58,
          "priceAvg30d": 24.61
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.41,
          "priceAvg30d": 25.04
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.43,
          "priceAvg30d": 28.32
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 9.62,
          "priceAvg30d": 29.61
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 9.59,
          "priceAvg30d": 32.67
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.1,
          "priceAvg30d": 33.8
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.54,
          "priceAvg30d": 36.3
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.79,
          "priceAvg30d": 36.65
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 12.11,
          "priceAvg30d": 36.77
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 18.26,
          "priceAvg30d": 35.13
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.0,
          "priceAvg30d": 34.69
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 21.39,
          "priceAvg30d": 34.47
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.0,
          "priceAvg30d": 33.3
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.39,
          "priceAvg30d": 34.15
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 19.9,
          "priceAvg30d": 32.88
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 15.0,
          "priceAvg30d": 33.02
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.62,
          "priceAvg30d": 30.81
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 9.61,
          "priceAvg30d": 32.18
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 9.14,
          "priceAvg30d": 29.28
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 9.38,
          "priceAvg30d": 28.21
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 5.0,
          "priceAvg30d": 22.08
        }
      ],
      "avg": 10.86,
      "max": 24.39,
      "maxBlock": 41,
      "min": 2.5,
      "minBlock": 17,
      "spread3h": 8.16,
      "spreadLowAvg": 7.99,
      "spreadHighAvg": 16.15,
      "avg30d": 28.25,
      "spread30dAvg": 15.52,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.48,
          "priceAvg30d": 22.57
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.48,
          "priceAvg30d": 22.34
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.43,
          "priceAvg30d": 21.96
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.1,
          "priceAvg30d": 22.01
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 7.5,
          "priceAvg30d": 22.9
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.14,
          "priceAvg30d": 25.17
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.1,
          "priceAvg30d": 26.61
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.08,
          "priceAvg30d": 27.92
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.14,
          "priceAvg30d": 27.97
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.1,
          "priceAvg30d": 28.07
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 8.82,
          "priceAvg30d": 27.47
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 7.3,
          "priceAvg30d": 27.19
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 7.0,
          "priceAvg30d": 28.67
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 7.3,
          "priceAvg30d": 31.08
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 8.81,
          "priceAvg30d": 31.73
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 5.0,
          "priceAvg30d": 30.28
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 2.5,
          "priceAvg30d": 29.91
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 6.0,
          "priceAvg30d": 28.77
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.4,
          "priceAvg30d": 27.99
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.41,
          "priceAvg30d": 25.0
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.27,
          "priceAvg30d": 23.21
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.27,
          "priceAvg30d": 21.9
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.27,
          "priceAvg30d": 21.55
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 22.45,
          "priceAvg30d": 20.78
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.27,
          "priceAvg30d": 16.25
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.27,
          "priceAvg30d": 16.94
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.41,
          "priceAvg30d": 22.63
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.58,
          "priceAvg30d": 24.51
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.41,
          "priceAvg30d": 24.7
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.43,
          "priceAvg30d": 27.55
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 9.62,
          "priceAvg30d": 29.55
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 9.59,
          "priceAvg30d": 32.67
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.1,
          "priceAvg30d": 33.8
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.54,
          "priceAvg30d": 36.3
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.79,
          "priceAvg30d": 36.15
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 12.11,
          "priceAvg30d": 36.21
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 18.26,
          "priceAvg30d": 35.12
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.0,
          "priceAvg30d": 34.68
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 21.39,
          "priceAvg30d": 34.46
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.0,
          "priceAvg30d": 33.3
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.39,
          "priceAvg30d": 34.07
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 19.9,
          "priceAvg30d": 32.54
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 15.0,
          "priceAvg30d": 32.76
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.62,
          "priceAvg30d": 30.81
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 9.61,
          "priceAvg30d": 31.19
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 9.14,
          "priceAvg30d": 28.67
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 9.38,
          "priceAvg30d": 27.88
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 5.0,
          "priceAvg30d": 22.08
        }
      ],
      "avg": 10.65,
      "max": 24.39,
      "maxBlock": 41,
      "min": 2.5,
      "minBlock": 17,
      "spread3h": 8.16,
      "spreadLowAvg": 7.99,
      "spreadHighAvg": 16.15,
      "avg30d": 27.87,
      "spread30dAvg": 15.11,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.48,
          "priceAvg30d": 22.47
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.48,
          "priceAvg30d": 21.73
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.43,
          "priceAvg30d": 21.29
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.1,
          "priceAvg30d": 21.52
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 7.5,
          "priceAvg30d": 22.56
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.14,
          "priceAvg30d": 24.68
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.1,
          "priceAvg30d": 26.47
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.08,
          "priceAvg30d": 27.69
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.14,
          "priceAvg30d": 27.89
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.1,
          "priceAvg30d": 28.03
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 8.82,
          "priceAvg30d": 27.42
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 7.3,
          "priceAvg30d": 27.19
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 7.0,
          "priceAvg30d": 28.63
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 7.3,
          "priceAvg30d": 31.04
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 8.81,
          "priceAvg30d": 31.14
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 5.0,
          "priceAvg30d": 28.78
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 2.5,
          "priceAvg30d": 27.44
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 6.0,
          "priceAvg30d": 23.33
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.4,
          "priceAvg30d": 19.12
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.41,
          "priceAvg30d": 15.35
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.27,
          "priceAvg30d": 13.86
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.27,
          "priceAvg30d": 12.67
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.27,
          "priceAvg30d": 12.29
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.27,
          "priceAvg30d": 12.2
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.27,
          "priceAvg30d": 9.59
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.27,
          "priceAvg30d": 9.99
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.41,
          "priceAvg30d": 13.3
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.58,
          "priceAvg30d": 14.91
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.41,
          "priceAvg30d": 15.9
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.43,
          "priceAvg30d": 18.24
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 9.62,
          "priceAvg30d": 22.22
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 9.59,
          "priceAvg30d": 27.04
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.1,
          "priceAvg30d": 30.66
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.54,
          "priceAvg30d": 35.03
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.79,
          "priceAvg30d": 35.61
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 12.11,
          "priceAvg30d": 35.6
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 18.26,
          "priceAvg30d": 34.75
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.0,
          "priceAvg30d": 34.32
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 21.39,
          "priceAvg30d": 33.45
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.0,
          "priceAvg30d": 32.87
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 18.55,
          "priceAvg30d": 33.4
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.42,
          "priceAvg30d": 32.04
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 15.0,
          "priceAvg30d": 32.25
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.62,
          "priceAvg30d": 30.52
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 9.61,
          "priceAvg30d": 30.38
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 9.14,
          "priceAvg30d": 27.45
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 9.38,
          "priceAvg30d": 26.9
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 5.0,
          "priceAvg30d": 22.08
        }
      ],
      "avg": 10.18,
      "max": 21.39,
      "maxBlock": 39,
      "min": 2.5,
      "minBlock": 17,
      "spread3h": 7.9,
      "spreadLowAvg": 7.99,
      "spreadHighAvg": 15.89,
      "avg30d": 24.86,
      "spread30dAvg": 21.08,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.14,
          "priceAvg30d": 22.11
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 7.0,
          "priceAvg30d": 21.14
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 7.0,
          "priceAvg30d": 20.7
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 7.0,
          "priceAvg30d": 20.92
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 7.0,
          "priceAvg30d": 21.8
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 8.79,
          "priceAvg30d": 23.92
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.08,
          "priceAvg30d": 25.71
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.08,
          "priceAvg30d": 27.56
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.14,
          "priceAvg30d": 27.89
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.1,
          "priceAvg30d": 28.03
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 8.82,
          "priceAvg30d": 27.42
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 7.3,
          "priceAvg30d": 27.12
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 7.0,
          "priceAvg30d": 28.0
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 5.0,
          "priceAvg30d": 29.72
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 5.0,
          "priceAvg30d": 30.26
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 5.0,
          "priceAvg30d": 28.46
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 2.5,
          "priceAvg30d": 27.06
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 2.9,
          "priceAvg30d": 23.05
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 8.89,
          "priceAvg30d": 18.09
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 5.0,
          "priceAvg30d": 12.75
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 4.0,
          "priceAvg30d": 11.66
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 2.9,
          "priceAvg30d": 10.15
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 2.5,
          "priceAvg30d": 10.59
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 2.9,
          "priceAvg30d": 9.93
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 9.39,
          "priceAvg30d": 7.7
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 9.53,
          "priceAvg30d": 8.21
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 8.78,
          "priceAvg30d": 11.7
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 5.01,
          "priceAvg30d": 12.38
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 8.79,
          "priceAvg30d": 13.26
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 8.85,
          "priceAvg30d": 15.77
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 8.95,
          "priceAvg30d": 19.54
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 9.53,
          "priceAvg30d": 25.78
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.1,
          "priceAvg30d": 30.25
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.54,
          "priceAvg30d": 34.87
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.79,
          "priceAvg30d": 35.36
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 12.11,
          "priceAvg30d": 35.6
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 18.26,
          "priceAvg30d": 34.43
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.0,
          "priceAvg30d": 34.02
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 21.39,
          "priceAvg30d": 32.99
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.0,
          "priceAvg30d": 32.46
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 12.6,
          "priceAvg30d": 32.9
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 12.17,
          "priceAvg30d": 30.9
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 9.24,
          "priceAvg30d": 31.8
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.06,
          "priceAvg30d": 30.09
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 8.97,
          "priceAvg30d": 29.79
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 8.78,
          "priceAvg30d": 26.62
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 9.04,
          "priceAvg30d": 26.32
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 5.0,
          "priceAvg30d": 21.83
        }
      ],
      "avg": 8.48,
      "max": 21.39,
      "maxBlock": 39,
      "min": 2.5,
      "minBlock": 17,
      "spread3h": 9.06,
      "spreadLowAvg": 5.3,
      "spreadHighAvg": 14.36,
      "avg30d": 23.93,
      "spread30dAvg": 22.83,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 9.48,
          "priceAvg30d": 21.68
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 9.48,
          "priceAvg30d": 20.92
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 9.43,
          "priceAvg30d": 20.29
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 9.1,
          "priceAvg30d": 20.39
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 7.5,
          "priceAvg30d": 21.54
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 9.14,
          "priceAvg30d": 23.62
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 9.1,
          "priceAvg30d": 25.6
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 9.08,
          "priceAvg30d": 27.07
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 9.14,
          "priceAvg30d": 27.5
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 9.1,
          "priceAvg30d": 27.65
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 8.82,
          "priceAvg30d": 27.17
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 7.3,
          "priceAvg30d": 26.95
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 7.0,
          "priceAvg30d": 28.42
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 7.3,
          "priceAvg30d": 30.48
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 8.81,
          "priceAvg30d": 30.57
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 5.0,
          "priceAvg30d": 28.41
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 2.5,
          "priceAvg30d": 26.66
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 6.0,
          "priceAvg30d": 22.38
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 10.4,
          "priceAvg30d": 17.97
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.41,
          "priceAvg30d": 14.16
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 10.27,
          "priceAvg30d": 12.79
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.27,
          "priceAvg30d": 11.3
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.27,
          "priceAvg30d": 10.44
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.27,
          "priceAvg30d": 10.56
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.27,
          "priceAvg30d": 8.46
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.27,
          "priceAvg30d": 8.54
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.41,
          "priceAvg30d": 12.0
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.58,
          "priceAvg30d": 13.5
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.41,
          "priceAvg30d": 14.55
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 9.43,
          "priceAvg30d": 17.53
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 9.62,
          "priceAvg30d": 21.58
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 9.59,
          "priceAvg30d": 26.47
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 9.1,
          "priceAvg30d": 30.66
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 9.54,
          "priceAvg30d": 35.03
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.79,
          "priceAvg30d": 35.45
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 12.11,
          "priceAvg30d": 35.6
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 18.26,
          "priceAvg30d": 34.75
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 16.0,
          "priceAvg30d": 34.32
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 21.39,
          "priceAvg30d": 33.45
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 15.0,
          "priceAvg30d": 32.87
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 18.55,
          "priceAvg30d": 33.4
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 15.42,
          "priceAvg30d": 32.04
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 15.0,
          "priceAvg30d": 32.16
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.62,
          "priceAvg30d": 30.19
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 9.61,
          "priceAvg30d": 30.07
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 9.14,
          "priceAvg30d": 27.08
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 9.38,
          "priceAvg30d": 25.87
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 5.0,
          "priceAvg30d": 21.41
        }
      ],
      "avg": 10.18,
      "max": 21.39,
      "maxBlock": 39,
      "min": 2.5,
      "minBlock": 17,
      "spread3h": 7.9,
      "spreadLowAvg": 7.99,
      "spreadHighAvg": 15.89,
      "avg30d": 24.2,
      "spread30dAvg": 21.91,
      "historyDays": 30
    }
  }
};
