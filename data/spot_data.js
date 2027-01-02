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
  "targetDate": "2027-01-02",
  "fetchedAt": "2027-01-02T13:03:13+09:00",
  "sourceUrl": "https://www.jepx.jp/electricpower/market-data/spot/",
  "avgWindowLabel": "過去30日平均",
  "national": {
    "label": "システムプライス（全国）",
    "blocks": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "price": 19.56,
        "priceAvg30d": 21.31
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "price": 19.47,
        "priceAvg30d": 20.53
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "price": 19.19,
        "priceAvg30d": 20.19
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "price": 18.86,
        "priceAvg30d": 20.26
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "price": 18.85,
        "priceAvg30d": 20.42
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "price": 19.22,
        "priceAvg30d": 21.17
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "price": 19.09,
        "priceAvg30d": 21.33
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "price": 18.83,
        "priceAvg30d": 21.43
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "price": 18.66,
        "priceAvg30d": 21.69
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "price": 18.52,
        "priceAvg30d": 21.68
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "price": 18.59,
        "priceAvg30d": 21.96
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "price": 18.6,
        "priceAvg30d": 22.35
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "price": 18.52,
        "priceAvg30d": 22.92
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "price": 19.22,
        "priceAvg30d": 24.21
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "price": 19.67,
        "priceAvg30d": 25.31
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "price": 19.87,
        "priceAvg30d": 25.49
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "price": 18.52,
        "priceAvg30d": 25.83
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "price": 18.21,
        "priceAvg30d": 25.89
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "price": 16.1,
        "priceAvg30d": 24.11
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "price": 12.1,
        "priceAvg30d": 21.59
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "price": 12.3,
        "priceAvg30d": 20.9
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "price": 10.65,
        "priceAvg30d": 19.36
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "price": 10.92,
        "priceAvg30d": 18.69
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "price": 11.08,
        "priceAvg30d": 18.45
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "price": 11.43,
        "priceAvg30d": 17.55
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "price": 11.3,
        "priceAvg30d": 17.41
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "price": 11.43,
        "priceAvg30d": 19.52
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "price": 11.66,
        "priceAvg30d": 20.85
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "price": 11.08,
        "priceAvg30d": 21.16
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "price": 11.55,
        "priceAvg30d": 22.17
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "price": 16.1,
        "priceAvg30d": 24.06
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "price": 18.52,
        "priceAvg30d": 26.19
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "price": 19.32,
        "priceAvg30d": 27.64
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "price": 21.58,
        "priceAvg30d": 28.33
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "price": 22.54,
        "priceAvg30d": 27.85
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "price": 23.28,
        "priceAvg30d": 27.96
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "price": 23.28,
        "priceAvg30d": 27.61
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "price": 23.28,
        "priceAvg30d": 27.44
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "price": 22.53,
        "priceAvg30d": 27.05
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "price": 22.53,
        "priceAvg30d": 26.95
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "price": 22.7,
        "priceAvg30d": 26.9
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "price": 22.53,
        "priceAvg30d": 26.57
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "price": 22.53,
        "priceAvg30d": 26.13
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "price": 22.55,
        "priceAvg30d": 25.53
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "price": 22.32,
        "priceAvg30d": 24.98
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "price": 20.56,
        "priceAvg30d": 23.57
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "price": 20.45,
        "priceAvg30d": 23.5
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "price": 19.22,
        "priceAvg30d": 21.13
      }
    ],
    "avg": 18.1,
    "max": 23.28,
    "maxBlock": 36,
    "min": 10.65,
    "minBlock": 22,
    "spread3h": 9.77,
    "spreadLowAvg": 12.32,
    "spreadHighAvg": 22.09,
    "avg30d": 23.23,
    "spread30dAvg": 10.99,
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
          "price": 19.59,
          "priceAvg30d": 28.2
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 26.99,
          "priceAvg30d": 25.02
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 27.1,
          "priceAvg30d": 24.32
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 27.1,
          "priceAvg30d": 25.03
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 27.1,
          "priceAvg30d": 24.88
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 19.59,
          "priceAvg30d": 24.72
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 19.59,
          "priceAvg30d": 25.41
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.59,
          "priceAvg30d": 25.21
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.6,
          "priceAvg30d": 25.32
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 19.6,
          "priceAvg30d": 25.48
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 25.93,
          "priceAvg30d": 25.83
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.6,
          "priceAvg30d": 26.33
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.6,
          "priceAvg30d": 28.25
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 20.13,
          "priceAvg30d": 31.55
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 20.52,
          "priceAvg30d": 29.64
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 27.1,
          "priceAvg30d": 30.68
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 25.96,
          "priceAvg30d": 28.67
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 27.1,
          "priceAvg30d": 29.07
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 27.1,
          "priceAvg30d": 27.98
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 19.6,
          "priceAvg30d": 25.52
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 27.1,
          "priceAvg30d": 24.92
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 19.59,
          "priceAvg30d": 23.4
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 27.1,
          "priceAvg30d": 24.43
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 19.59,
          "priceAvg30d": 24.04
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 24.34,
          "priceAvg30d": 23.04
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 19.59,
          "priceAvg30d": 21.64
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 19.59,
          "priceAvg30d": 25.11
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 27.1,
          "priceAvg30d": 27.71
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 19.59,
          "priceAvg30d": 28.22
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 27.1,
          "priceAvg30d": 32.06
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 19.59,
          "priceAvg30d": 32.45
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 27.1,
          "priceAvg30d": 35.42
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 19.67,
          "priceAvg30d": 35.29
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.91,
          "priceAvg30d": 35.33
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.09,
          "priceAvg30d": 34.38
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.09,
          "priceAvg30d": 34.2
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.21,
          "priceAvg30d": 34.07
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.2,
          "priceAvg30d": 32.93
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.3,
          "priceAvg30d": 30.88
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.29,
          "priceAvg30d": 31.06
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.31,
          "priceAvg30d": 30.96
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.02,
          "priceAvg30d": 29.85
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.3,
          "priceAvg30d": 28.86
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.03,
          "priceAvg30d": 29.19
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.79,
          "priceAvg30d": 28.17
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 19.6,
          "priceAvg30d": 26.03
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.79,
          "priceAvg30d": 28.46
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 20.09,
          "priceAvg30d": 26.19
        }
      ],
      "avg": 23.18,
      "max": 27.1,
      "maxBlock": 3,
      "min": 19.59,
      "minBlock": 1,
      "spread3h": -0.83,
      "spreadLowAvg": 24.38,
      "spreadHighAvg": 23.55,
      "avg30d": 28.24,
      "spread30dAvg": 11.77,
      "historyDays": 30
    },
    "東北": {
      "label": "エリアプライス（東北）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 22.09
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.01,
          "priceAvg30d": 20.55
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.41,
          "priceAvg30d": 20.63
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.35,
          "priceAvg30d": 20.57
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 19.37,
          "priceAvg30d": 21.12
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 19.47,
          "priceAvg30d": 21.71
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 19.44,
          "priceAvg30d": 21.96
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.35,
          "priceAvg30d": 21.9
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.23,
          "priceAvg30d": 21.97
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 19.09,
          "priceAvg30d": 22.05
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.09,
          "priceAvg30d": 22.42
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.09,
          "priceAvg30d": 22.85
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.01,
          "priceAvg30d": 24.05
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 19.47,
          "priceAvg30d": 26.76
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 20.52,
          "priceAvg30d": 27.16
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 20.14,
          "priceAvg30d": 27.13
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 19.16,
          "priceAvg30d": 26.58
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.51,
          "priceAvg30d": 26.4
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 17.55,
          "priceAvg30d": 24.59
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.61,
          "priceAvg30d": 22.12
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 15.03,
          "priceAvg30d": 19.88
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.82,
          "priceAvg30d": 18.29
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.43,
          "priceAvg30d": 17.4
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.44,
          "priceAvg30d": 17.48
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.55,
          "priceAvg30d": 16.85
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.55,
          "priceAvg30d": 16.03
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.81,
          "priceAvg30d": 18.34
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.6,
          "priceAvg30d": 21.11
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 13.95,
          "priceAvg30d": 22.43
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 16.84,
          "priceAvg30d": 24.66
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 18.48,
          "priceAvg30d": 27.66
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 18.93,
          "priceAvg30d": 29.24
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 19.67,
          "priceAvg30d": 29.83
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.91,
          "priceAvg30d": 31.14
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.09,
          "priceAvg30d": 30.8
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.09,
          "priceAvg30d": 30.47
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.21,
          "priceAvg30d": 30.36
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.2,
          "priceAvg30d": 30.03
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.3,
          "priceAvg30d": 29.41
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.29,
          "priceAvg30d": 29.76
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.31,
          "priceAvg30d": 29.49
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.02,
          "priceAvg30d": 28.55
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.3,
          "priceAvg30d": 27.12
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.03,
          "priceAvg30d": 28.21
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 23.79,
          "priceAvg30d": 26.33
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 19.6,
          "priceAvg30d": 23.72
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.79,
          "priceAvg30d": 23.34
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 20.09,
          "priceAvg30d": 21.99
        }
      ],
      "avg": 19.24,
      "max": 25.21,
      "maxBlock": 37,
      "min": 10.82,
      "minBlock": 22,
      "spread3h": 10.88,
      "spreadLowAvg": 13.77,
      "spreadHighAvg": 24.65,
      "avg30d": 24.26,
      "spread30dAvg": 14.24,
      "historyDays": 30
    },
    "東京": {
      "label": "エリアプライス（東京）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 24.27
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.01,
          "priceAvg30d": 23.17
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.41,
          "priceAvg30d": 22.95
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.35,
          "priceAvg30d": 22.76
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 19.37,
          "priceAvg30d": 22.73
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 19.47,
          "priceAvg30d": 22.88
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 19.44,
          "priceAvg30d": 22.97
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.35,
          "priceAvg30d": 22.88
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.23,
          "priceAvg30d": 22.96
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 19.09,
          "priceAvg30d": 23.01
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.09,
          "priceAvg30d": 23.26
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.09,
          "priceAvg30d": 23.61
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.01,
          "priceAvg30d": 24.68
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 19.47,
          "priceAvg30d": 27.5
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 20.52,
          "priceAvg30d": 29.05
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 20.14,
          "priceAvg30d": 29.51
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 19.16,
          "priceAvg30d": 29.59
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.51,
          "priceAvg30d": 29.34
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 17.55,
          "priceAvg30d": 28.44
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.61,
          "priceAvg30d": 26.68
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 15.03,
          "priceAvg30d": 26.0
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.82,
          "priceAvg30d": 24.95
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.43,
          "priceAvg30d": 24.32
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.44,
          "priceAvg30d": 24.09
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.55,
          "priceAvg30d": 24.09
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.55,
          "priceAvg30d": 23.65
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.81,
          "priceAvg30d": 25.14
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.6,
          "priceAvg30d": 26.24
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 13.95,
          "priceAvg30d": 26.06
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 16.84,
          "priceAvg30d": 27.36
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 18.48,
          "priceAvg30d": 28.96
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 18.93,
          "priceAvg30d": 29.9
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 19.67,
          "priceAvg30d": 31.18
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.91,
          "priceAvg30d": 32.49
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.09,
          "priceAvg30d": 31.88
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.09,
          "priceAvg30d": 31.56
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.21,
          "priceAvg30d": 31.03
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.2,
          "priceAvg30d": 30.84
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.3,
          "priceAvg30d": 30.39
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.29,
          "priceAvg30d": 30.75
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.31,
          "priceAvg30d": 30.44
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.02,
          "priceAvg30d": 29.3
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.3,
          "priceAvg30d": 27.73
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.03,
          "priceAvg30d": 29.59
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 31.0,
          "priceAvg30d": 29.24
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 23.28,
          "priceAvg30d": 25.68
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.79,
          "priceAvg30d": 24.74
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.15,
          "priceAvg30d": 23.56
        }
      ],
      "avg": 19.49,
      "max": 31.0,
      "maxBlock": 45,
      "min": 10.82,
      "minBlock": 22,
      "spread3h": 9.66,
      "spreadLowAvg": 13.77,
      "spreadHighAvg": 23.43,
      "avg30d": 26.74,
      "spread30dAvg": 10.73,
      "historyDays": 30
    },
    "中部": {
      "label": "エリアプライス（中部）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 22.15
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.01,
          "priceAvg30d": 22.46
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.41,
          "priceAvg30d": 22.51
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.35,
          "priceAvg30d": 22.39
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 19.37,
          "priceAvg30d": 22.57
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 19.47,
          "priceAvg30d": 22.84
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 19.44,
          "priceAvg30d": 23.03
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.35,
          "priceAvg30d": 22.96
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.23,
          "priceAvg30d": 23.02
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 19.09,
          "priceAvg30d": 23.06
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.09,
          "priceAvg30d": 23.26
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.09,
          "priceAvg30d": 23.37
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.01,
          "priceAvg30d": 23.87
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 19.47,
          "priceAvg30d": 24.92
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 20.52,
          "priceAvg30d": 26.04
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 20.14,
          "priceAvg30d": 26.7
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 19.16,
          "priceAvg30d": 26.66
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.51,
          "priceAvg30d": 26.25
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 17.55,
          "priceAvg30d": 25.42
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.61,
          "priceAvg30d": 23.75
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 15.03,
          "priceAvg30d": 22.81
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.82,
          "priceAvg30d": 21.52
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.43,
          "priceAvg30d": 21.04
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.44,
          "priceAvg30d": 20.21
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.55,
          "priceAvg30d": 19.97
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.55,
          "priceAvg30d": 20.16
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.81,
          "priceAvg30d": 21.82
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.6,
          "priceAvg30d": 23.07
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 13.95,
          "priceAvg30d": 23.24
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 16.84,
          "priceAvg30d": 24.48
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 18.48,
          "priceAvg30d": 26.14
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.38,
          "priceAvg30d": 27.13
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 19.67,
          "priceAvg30d": 28.79
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.91,
          "priceAvg30d": 28.78
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.09,
          "priceAvg30d": 28.48
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.09,
          "priceAvg30d": 28.6
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.21,
          "priceAvg30d": 27.92
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.2,
          "priceAvg30d": 27.84
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.3,
          "priceAvg30d": 27.39
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.29,
          "priceAvg30d": 27.32
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.31,
          "priceAvg30d": 27.25
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.02,
          "priceAvg30d": 26.96
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.3,
          "priceAvg30d": 26.5
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.03,
          "priceAvg30d": 26.59
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.6,
          "priceAvg30d": 26.18
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.7,
          "priceAvg30d": 24.72
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.79,
          "priceAvg30d": 24.41
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.15,
          "priceAvg30d": 23.15
        }
      ],
      "avg": 19.35,
      "max": 25.21,
      "maxBlock": 37,
      "min": 10.82,
      "minBlock": 22,
      "spread3h": 10.88,
      "spreadLowAvg": 13.77,
      "spreadHighAvg": 24.65,
      "avg30d": 24.58,
      "spread30dAvg": 8.79,
      "historyDays": 30
    },
    "北陸": {
      "label": "エリアプライス（北陸）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 15.94
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.01,
          "priceAvg30d": 15.79
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.41,
          "priceAvg30d": 14.27
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.35,
          "priceAvg30d": 14.25
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 19.37,
          "priceAvg30d": 15.52
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 19.47,
          "priceAvg30d": 15.86
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 19.44,
          "priceAvg30d": 16.3
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.35,
          "priceAvg30d": 17.56
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.23,
          "priceAvg30d": 17.86
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 19.09,
          "priceAvg30d": 17.68
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.09,
          "priceAvg30d": 17.73
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.09,
          "priceAvg30d": 16.84
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.01,
          "priceAvg30d": 17.58
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 19.47,
          "priceAvg30d": 18.95
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 20.52,
          "priceAvg30d": 20.73
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 20.14,
          "priceAvg30d": 20.03
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 19.16,
          "priceAvg30d": 20.45
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 18.51,
          "priceAvg30d": 21.79
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 17.55,
          "priceAvg30d": 20.81
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.61,
          "priceAvg30d": 18.2
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 15.03,
          "priceAvg30d": 18.04
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.82,
          "priceAvg30d": 16.24
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.43,
          "priceAvg30d": 17.12
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.44,
          "priceAvg30d": 16.97
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.55,
          "priceAvg30d": 15.15
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.55,
          "priceAvg30d": 14.63
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.81,
          "priceAvg30d": 18.1
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.6,
          "priceAvg30d": 19.6
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 13.95,
          "priceAvg30d": 19.49
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 16.84,
          "priceAvg30d": 20.15
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 18.48,
          "priceAvg30d": 19.64
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.38,
          "priceAvg30d": 21.91
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 19.67,
          "priceAvg30d": 21.59
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 23.91,
          "priceAvg30d": 22.89
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 25.09,
          "priceAvg30d": 22.25
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 25.09,
          "priceAvg30d": 22.38
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 25.21,
          "priceAvg30d": 23.01
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 25.2,
          "priceAvg30d": 22.64
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 24.3,
          "priceAvg30d": 22.88
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 24.29,
          "priceAvg30d": 22.02
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 24.31,
          "priceAvg30d": 22.92
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 24.02,
          "priceAvg30d": 21.82
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 24.3,
          "priceAvg30d": 23.09
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 25.03,
          "priceAvg30d": 21.67
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 24.6,
          "priceAvg30d": 21.33
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 22.7,
          "priceAvg30d": 17.77
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 22.79,
          "priceAvg30d": 17.85
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 21.15,
          "priceAvg30d": 12.52
        }
      ],
      "avg": 19.35,
      "max": 25.21,
      "maxBlock": 37,
      "min": 10.82,
      "minBlock": 22,
      "spread3h": 10.88,
      "spreadLowAvg": 13.77,
      "spreadHighAvg": 24.65,
      "avg30d": 18.95,
      "spread30dAvg": 9.86,
      "historyDays": 30
    },
    "関西": {
      "label": "エリアプライス（関西）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 15.94
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.01,
          "priceAvg30d": 15.79
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.41,
          "priceAvg30d": 14.27
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.35,
          "priceAvg30d": 14.24
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 19.37,
          "priceAvg30d": 15.46
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 19.47,
          "priceAvg30d": 15.84
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 19.44,
          "priceAvg30d": 16.28
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.35,
          "priceAvg30d": 17.54
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.23,
          "priceAvg30d": 17.85
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 19.09,
          "priceAvg30d": 17.67
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.09,
          "priceAvg30d": 17.34
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.09,
          "priceAvg30d": 16.76
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.01,
          "priceAvg30d": 17.45
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 19.47,
          "priceAvg30d": 18.95
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 19.87,
          "priceAvg30d": 20.73
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 20.04,
          "priceAvg30d": 20.03
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.14,
          "priceAvg30d": 20.43
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.3,
          "priceAvg30d": 21.49
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 17.55,
          "priceAvg30d": 20.71
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.61,
          "priceAvg30d": 18.2
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 15.03,
          "priceAvg30d": 18.04
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.82,
          "priceAvg30d": 16.24
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.43,
          "priceAvg30d": 17.12
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.44,
          "priceAvg30d": 16.97
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.55,
          "priceAvg30d": 15.15
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.55,
          "priceAvg30d": 14.63
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.81,
          "priceAvg30d": 18.1
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.6,
          "priceAvg30d": 19.6
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 13.95,
          "priceAvg30d": 19.49
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 16.84,
          "priceAvg30d": 20.15
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 18.48,
          "priceAvg30d": 19.64
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.38,
          "priceAvg30d": 21.91
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 19.67,
          "priceAvg30d": 21.58
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 19.22,
          "priceAvg30d": 22.55
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.3,
          "priceAvg30d": 21.96
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.98,
          "priceAvg30d": 22.06
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 17.06,
          "priceAvg30d": 22.69
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 19.22,
          "priceAvg30d": 22.48
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 19.47,
          "priceAvg30d": 22.72
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 19.47,
          "priceAvg30d": 21.87
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 19.92,
          "priceAvg30d": 22.92
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 19.87,
          "priceAvg30d": 21.82
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 19.92,
          "priceAvg30d": 23.09
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 19.87,
          "priceAvg30d": 21.63
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 20.82,
          "priceAvg30d": 21.33
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 19.87,
          "priceAvg30d": 17.77
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 19.87,
          "priceAvg30d": 17.85
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 15.3,
          "priceAvg30d": 12.05
        }
      ],
      "avg": 17.48,
      "max": 20.82,
      "maxBlock": 45,
      "min": 10.82,
      "minBlock": 22,
      "spread3h": 5.35,
      "spreadLowAvg": 13.77,
      "spreadHighAvg": 19.12,
      "avg30d": 18.88,
      "spread30dAvg": 9.38,
      "historyDays": 30
    },
    "中国": {
      "label": "エリアプライス（中国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 14.79
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.01,
          "priceAvg30d": 13.77
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.41,
          "priceAvg30d": 13.13
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.35,
          "priceAvg30d": 13.19
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 19.37,
          "priceAvg30d": 14.25
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 19.47,
          "priceAvg30d": 14.63
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 19.44,
          "priceAvg30d": 15.09
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.35,
          "priceAvg30d": 15.88
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.23,
          "priceAvg30d": 16.06
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 19.09,
          "priceAvg30d": 16.26
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.09,
          "priceAvg30d": 15.92
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.09,
          "priceAvg30d": 15.82
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.01,
          "priceAvg30d": 16.46
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 19.47,
          "priceAvg30d": 17.79
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 19.87,
          "priceAvg30d": 19.61
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 20.04,
          "priceAvg30d": 19.36
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.14,
          "priceAvg30d": 19.55
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.3,
          "priceAvg30d": 18.55
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 17.55,
          "priceAvg30d": 16.48
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.61,
          "priceAvg30d": 13.97
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 15.03,
          "priceAvg30d": 13.37
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.82,
          "priceAvg30d": 11.99
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.43,
          "priceAvg30d": 11.71
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.44,
          "priceAvg30d": 11.75
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 11.55,
          "priceAvg30d": 11.14
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 11.55,
          "priceAvg30d": 10.69
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 11.81,
          "priceAvg30d": 12.1
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 12.6,
          "priceAvg30d": 13.39
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 13.95,
          "priceAvg30d": 13.45
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 16.84,
          "priceAvg30d": 14.71
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 18.48,
          "priceAvg30d": 15.48
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 19.38,
          "priceAvg30d": 17.45
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 19.67,
          "priceAvg30d": 18.73
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 19.22,
          "priceAvg30d": 20.64
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.3,
          "priceAvg30d": 20.52
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.98,
          "priceAvg30d": 20.69
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 17.06,
          "priceAvg30d": 20.68
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 19.22,
          "priceAvg30d": 20.44
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 19.47,
          "priceAvg30d": 20.36
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 19.47,
          "priceAvg30d": 19.84
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 19.92,
          "priceAvg30d": 20.6
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 19.87,
          "priceAvg30d": 19.82
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 19.92,
          "priceAvg30d": 20.42
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 19.87,
          "priceAvg30d": 18.97
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 20.82,
          "priceAvg30d": 18.88
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 19.87,
          "priceAvg30d": 16.11
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 19.87,
          "priceAvg30d": 16.34
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 15.3,
          "priceAvg30d": 11.69
        }
      ],
      "avg": 17.48,
      "max": 20.82,
      "maxBlock": 45,
      "min": 10.82,
      "minBlock": 22,
      "spread3h": 5.35,
      "spreadLowAvg": 13.77,
      "spreadHighAvg": 19.12,
      "avg30d": 16.3,
      "spread30dAvg": 9.2,
      "historyDays": 30
    },
    "四国": {
      "label": "エリアプライス（四国）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 10.97
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.01,
          "priceAvg30d": 10.03
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.41,
          "priceAvg30d": 9.85
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.35,
          "priceAvg30d": 10.01
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 19.37,
          "priceAvg30d": 10.43
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 19.47,
          "priceAvg30d": 12.02
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 19.44,
          "priceAvg30d": 12.56
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.35,
          "priceAvg30d": 13.58
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.23,
          "priceAvg30d": 14.0
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 19.09,
          "priceAvg30d": 14.16
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.09,
          "priceAvg30d": 13.98
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.09,
          "priceAvg30d": 13.68
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.01,
          "priceAvg30d": 12.52
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 19.47,
          "priceAvg30d": 13.31
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 19.87,
          "priceAvg30d": 14.58
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 8.52,
          "priceAvg30d": 14.6
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 8.52,
          "priceAvg30d": 16.28
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 8.47,
          "priceAvg30d": 15.18
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 8.59,
          "priceAvg30d": 12.72
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 15.61,
          "priceAvg30d": 10.47
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 15.03,
          "priceAvg30d": 11.16
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.82,
          "priceAvg30d": 8.95
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 11.43,
          "priceAvg30d": 8.63
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 11.44,
          "priceAvg30d": 7.86
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 8.71,
          "priceAvg30d": 7.36
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 8.71,
          "priceAvg30d": 7.2
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 8.71,
          "priceAvg30d": 9.13
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 8.71,
          "priceAvg30d": 10.53
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 8.72,
          "priceAvg30d": 11.03
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.22,
          "priceAvg30d": 11.91
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 18.48,
          "priceAvg30d": 11.5
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.53,
          "priceAvg30d": 13.65
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 10.31,
          "priceAvg30d": 15.39
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 10.03,
          "priceAvg30d": 17.49
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 9.94,
          "priceAvg30d": 17.41
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 10.0,
          "priceAvg30d": 18.69
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 10.0,
          "priceAvg30d": 18.5
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 10.04,
          "priceAvg30d": 17.81
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 10.03,
          "priceAvg30d": 17.17
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 10.02,
          "priceAvg30d": 16.24
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 10.04,
          "priceAvg30d": 16.7
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 9.95,
          "priceAvg30d": 15.94
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 10.04,
          "priceAvg30d": 16.9
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 9.95,
          "priceAvg30d": 15.07
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 10.14,
          "priceAvg30d": 14.0
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 12.58,
          "priceAvg30d": 11.11
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 12.32,
          "priceAvg30d": 11.91
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 10.31,
          "priceAvg30d": 10.29
        }
      ],
      "avg": 13.31,
      "max": 20.01,
      "maxBlock": 2,
      "min": 8.47,
      "minBlock": 18,
      "spread3h": 7.87,
      "spreadLowAvg": 12.69,
      "spreadHighAvg": 20.56,
      "avg30d": 13.01,
      "spread30dAvg": 8.74,
      "historyDays": 30
    },
    "九州": {
      "label": "エリアプライス（九州）",
      "blocks": [
        {
          "block": 1,
          "label": "00:00~00:30",
          "price": 19.58,
          "priceAvg30d": 13.97
        },
        {
          "block": 2,
          "label": "00:30~01:00",
          "price": 20.01,
          "priceAvg30d": 13.36
        },
        {
          "block": 3,
          "label": "01:00~01:30",
          "price": 19.41,
          "priceAvg30d": 12.61
        },
        {
          "block": 4,
          "label": "01:30~02:00",
          "price": 19.35,
          "priceAvg30d": 12.46
        },
        {
          "block": 5,
          "label": "02:00~02:30",
          "price": 19.37,
          "priceAvg30d": 13.05
        },
        {
          "block": 6,
          "label": "02:30~03:00",
          "price": 19.47,
          "priceAvg30d": 14.29
        },
        {
          "block": 7,
          "label": "03:00~03:30",
          "price": 19.44,
          "priceAvg30d": 14.95
        },
        {
          "block": 8,
          "label": "03:30~04:00",
          "price": 19.35,
          "priceAvg30d": 15.79
        },
        {
          "block": 9,
          "label": "04:00~04:30",
          "price": 19.23,
          "priceAvg30d": 16.06
        },
        {
          "block": 10,
          "label": "04:30~05:00",
          "price": 19.09,
          "priceAvg30d": 16.26
        },
        {
          "block": 11,
          "label": "05:00~05:30",
          "price": 19.09,
          "priceAvg30d": 15.91
        },
        {
          "block": 12,
          "label": "05:30~06:00",
          "price": 19.09,
          "priceAvg30d": 15.76
        },
        {
          "block": 13,
          "label": "06:00~06:30",
          "price": 19.01,
          "priceAvg30d": 16.18
        },
        {
          "block": 14,
          "label": "06:30~07:00",
          "price": 19.47,
          "priceAvg30d": 17.48
        },
        {
          "block": 15,
          "label": "07:00~07:30",
          "price": 19.87,
          "priceAvg30d": 19.47
        },
        {
          "block": 16,
          "label": "07:30~08:00",
          "price": 20.04,
          "priceAvg30d": 19.25
        },
        {
          "block": 17,
          "label": "08:00~08:30",
          "price": 12.14,
          "priceAvg30d": 19.51
        },
        {
          "block": 18,
          "label": "08:30~09:00",
          "price": 15.3,
          "priceAvg30d": 18.4
        },
        {
          "block": 19,
          "label": "09:00~09:30",
          "price": 11.92,
          "priceAvg30d": 15.76
        },
        {
          "block": 20,
          "label": "09:30~10:00",
          "price": 10.65,
          "priceAvg30d": 13.55
        },
        {
          "block": 21,
          "label": "10:00~10:30",
          "price": 11.34,
          "priceAvg30d": 12.35
        },
        {
          "block": 22,
          "label": "10:30~11:00",
          "price": 10.65,
          "priceAvg30d": 11.47
        },
        {
          "block": 23,
          "label": "11:00~11:30",
          "price": 10.65,
          "priceAvg30d": 11.4
        },
        {
          "block": 24,
          "label": "11:30~12:00",
          "price": 10.48,
          "priceAvg30d": 11.49
        },
        {
          "block": 25,
          "label": "12:00~12:30",
          "price": 10.48,
          "priceAvg30d": 10.33
        },
        {
          "block": 26,
          "label": "12:30~13:00",
          "price": 10.48,
          "priceAvg30d": 9.82
        },
        {
          "block": 27,
          "label": "13:00~13:30",
          "price": 10.48,
          "priceAvg30d": 11.15
        },
        {
          "block": 28,
          "label": "13:30~14:00",
          "price": 10.48,
          "priceAvg30d": 12.05
        },
        {
          "block": 29,
          "label": "14:00~14:30",
          "price": 10.65,
          "priceAvg30d": 11.91
        },
        {
          "block": 30,
          "label": "14:30~15:00",
          "price": 10.65,
          "priceAvg30d": 12.93
        },
        {
          "block": 31,
          "label": "15:00~15:30",
          "price": 10.65,
          "priceAvg30d": 13.74
        },
        {
          "block": 32,
          "label": "15:30~16:00",
          "price": 11.08,
          "priceAvg30d": 16.04
        },
        {
          "block": 33,
          "label": "16:00~16:30",
          "price": 11.92,
          "priceAvg30d": 17.94
        },
        {
          "block": 34,
          "label": "16:30~17:00",
          "price": 19.22,
          "priceAvg30d": 20.32
        },
        {
          "block": 35,
          "label": "17:00~17:30",
          "price": 15.3,
          "priceAvg30d": 20.52
        },
        {
          "block": 36,
          "label": "17:30~18:00",
          "price": 17.98,
          "priceAvg30d": 20.69
        },
        {
          "block": 37,
          "label": "18:00~18:30",
          "price": 17.06,
          "priceAvg30d": 20.68
        },
        {
          "block": 38,
          "label": "18:30~19:00",
          "price": 19.22,
          "priceAvg30d": 20.44
        },
        {
          "block": 39,
          "label": "19:00~19:30",
          "price": 19.47,
          "priceAvg30d": 20.34
        },
        {
          "block": 40,
          "label": "19:30~20:00",
          "price": 19.47,
          "priceAvg30d": 19.82
        },
        {
          "block": 41,
          "label": "20:00~20:30",
          "price": 19.92,
          "priceAvg30d": 20.59
        },
        {
          "block": 42,
          "label": "20:30~21:00",
          "price": 19.87,
          "priceAvg30d": 19.8
        },
        {
          "block": 43,
          "label": "21:00~21:30",
          "price": 19.92,
          "priceAvg30d": 20.27
        },
        {
          "block": 44,
          "label": "21:30~22:00",
          "price": 19.87,
          "priceAvg30d": 18.73
        },
        {
          "block": 45,
          "label": "22:00~22:30",
          "price": 20.82,
          "priceAvg30d": 18.52
        },
        {
          "block": 46,
          "label": "22:30~23:00",
          "price": 19.87,
          "priceAvg30d": 15.93
        },
        {
          "block": 47,
          "label": "23:00~23:30",
          "price": 19.87,
          "priceAvg30d": 15.94
        },
        {
          "block": 48,
          "label": "23:30~24:00",
          "price": 15.3,
          "priceAvg30d": 11.54
        }
      ],
      "avg": 16.33,
      "max": 20.82,
      "maxBlock": 45,
      "min": 10.48,
      "minBlock": 24,
      "spread3h": 8.44,
      "spreadLowAvg": 10.68,
      "spreadHighAvg": 19.12,
      "avg30d": 15.85,
      "spread30dAvg": 9.72,
      "historyDays": 30
    }
  }
};
