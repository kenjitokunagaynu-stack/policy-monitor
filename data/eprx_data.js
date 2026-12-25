// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/25〜2026/12/24）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-25",
  "fetchedAt": "2026-12-25",
  "avgWindowLabel": "過去30日平均（2026/11/25〜2026/12/24）",
  "sourceUrl": "https://www.eprx.or.jp/information/results.php",
  "units": {
    "boshu": "MW",
    "ouatsu": "MW",
    "saikou": "円/kW・30分",
    "heikin": "円/kW・30分"
  },
  "labels": {
    "boshu": "募集量",
    "ouatsu": "応札量合計（電源属地別）",
    "saikou": "最高落札価格（電源属地別）",
    "heikin": "平均落札価格（電源属地別）",
    "boshuAvg30d": "募集量（過去30日平均）",
    "heikinAvg30d": "平均落札価格（過去30日平均）"
  },
  "blocks": [
    {
      "block": 1,
      "label": "00:00~00:30",
      "boshu": 988,
      "ouatsu": 1424.259,
      "saikou": 9.6,
      "heikin": 2.38,
      "boshuAvg30d": 1032.8,
      "heikinAvg30d": 2.292
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1522.478,
      "saikou": 10,
      "heikin": 2.55,
      "boshuAvg30d": 1032.8,
      "heikinAvg30d": 2.384
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1388.095,
      "saikou": 10,
      "heikin": 2.25,
      "boshuAvg30d": 1032.8,
      "heikinAvg30d": 2.214
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1468.756,
      "saikou": 10,
      "heikin": 2.67,
      "boshuAvg30d": 1031.8,
      "heikinAvg30d": 2.284
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1492.945,
      "saikou": 10,
      "heikin": 2.85,
      "boshuAvg30d": 1026.6,
      "heikinAvg30d": 2.298
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 982,
      "ouatsu": 1469.802,
      "saikou": 9.7,
      "heikin": 2.13,
      "boshuAvg30d": 1026.2,
      "heikinAvg30d": 2.38
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1642.039,
      "saikou": 10,
      "heikin": 2.51,
      "boshuAvg30d": 1030.7,
      "heikinAvg30d": 2.496
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1737.242,
      "saikou": 10,
      "heikin": 2.49,
      "boshuAvg30d": 1033.1,
      "heikinAvg30d": 2.562
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1744.819,
      "saikou": 10,
      "heikin": 2.19,
      "boshuAvg30d": 1033.9,
      "heikinAvg30d": 2.493
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 1731.052,
      "saikou": 9.91,
      "heikin": 2.57,
      "boshuAvg30d": 1035.9,
      "heikinAvg30d": 2.487
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 1830.779,
      "saikou": 10,
      "heikin": 2.07,
      "boshuAvg30d": 1035.9,
      "heikinAvg30d": 2.461
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1636.035,
      "saikou": 10,
      "heikin": 2.34,
      "boshuAvg30d": 1035.9,
      "heikinAvg30d": 2.515
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1869.194,
      "saikou": 9.7,
      "heikin": 1.92,
      "boshuAvg30d": 1096.5,
      "heikinAvg30d": 2.576
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 1683.191,
      "saikou": 10,
      "heikin": 2.22,
      "boshuAvg30d": 1119.9,
      "heikinAvg30d": 2.893
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 1844.869,
      "saikou": 10,
      "heikin": 2.41,
      "boshuAvg30d": 1140.4,
      "heikinAvg30d": 3.051
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 1760.912,
      "saikou": 9.91,
      "heikin": 2.52,
      "boshuAvg30d": 1154.6,
      "heikinAvg30d": 3.025
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 1745.984,
      "saikou": 10,
      "heikin": 2.29,
      "boshuAvg30d": 1154.6,
      "heikinAvg30d": 2.928
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1713.607,
      "saikou": 10,
      "heikin": 2.82,
      "boshuAvg30d": 1154.6,
      "heikinAvg30d": 2.97
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1030,
      "ouatsu": 1686.18,
      "saikou": 10,
      "heikin": 3.62,
      "boshuAvg30d": 1098.4,
      "heikinAvg30d": 2.814
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1035,
      "ouatsu": 1795.017,
      "saikou": 10,
      "heikin": 3.38,
      "boshuAvg30d": 1103.6,
      "heikinAvg30d": 2.849
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1041,
      "ouatsu": 1619.254,
      "saikou": 10,
      "heikin": 2.82,
      "boshuAvg30d": 1103.4,
      "heikinAvg30d": 2.835
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1042,
      "ouatsu": 1631.19,
      "saikou": 10,
      "heikin": 3.17,
      "boshuAvg30d": 1105.0,
      "heikinAvg30d": 2.736
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1038,
      "ouatsu": 1566.26,
      "saikou": 10,
      "heikin": 3.1,
      "boshuAvg30d": 1100.5,
      "heikinAvg30d": 2.705
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1038,
      "ouatsu": 1562.783,
      "saikou": 10,
      "heikin": 3.4,
      "boshuAvg30d": 1100.5,
      "heikinAvg30d": 2.624
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1027,
      "ouatsu": 1547.531,
      "saikou": 9.34,
      "heikin": 3.19,
      "boshuAvg30d": 1090.8,
      "heikinAvg30d": 2.318
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1027,
      "ouatsu": 1496.588,
      "saikou": 9.23,
      "heikin": 2.55,
      "boshuAvg30d": 1090.8,
      "heikinAvg30d": 2.379
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1027,
      "ouatsu": 1511.288,
      "saikou": 9.34,
      "heikin": 2.69,
      "boshuAvg30d": 1090.8,
      "heikinAvg30d": 2.59
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1021,
      "ouatsu": 1609.961,
      "saikou": 9.81,
      "heikin": 3.05,
      "boshuAvg30d": 1085.2,
      "heikinAvg30d": 2.828
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1020,
      "ouatsu": 1723.516,
      "saikou": 9.91,
      "heikin": 3.24,
      "boshuAvg30d": 1081.3,
      "heikinAvg30d": 2.826
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1016,
      "ouatsu": 1790.307,
      "saikou": 9.74,
      "heikin": 2.97,
      "boshuAvg30d": 1076.9,
      "heikinAvg30d": 3.026
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1087,
      "ouatsu": 2005.904,
      "saikou": 9.91,
      "heikin": 2.95,
      "boshuAvg30d": 1139.4,
      "heikinAvg30d": 3.05
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1088,
      "ouatsu": 1921.45,
      "saikou": 9.7,
      "heikin": 2.02,
      "boshuAvg30d": 1140.1,
      "heikinAvg30d": 3.256
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1089,
      "ouatsu": 1933.068,
      "saikou": 9.91,
      "heikin": 2.68,
      "boshuAvg30d": 1140.9,
      "heikinAvg30d": 3.367
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1085,
      "ouatsu": 1780.686,
      "saikou": 10,
      "heikin": 3.29,
      "boshuAvg30d": 1137.3,
      "heikinAvg30d": 3.542
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1083,
      "ouatsu": 1767.937,
      "saikou": 10,
      "heikin": 3.08,
      "boshuAvg30d": 1134.3,
      "heikinAvg30d": 3.513
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1078,
      "ouatsu": 1795.866,
      "saikou": 9.91,
      "heikin": 2.87,
      "boshuAvg30d": 1129.3,
      "heikinAvg30d": 3.51
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1719.272,
      "saikou": 10,
      "heikin": 2.4,
      "boshuAvg30d": 1125.8,
      "heikinAvg30d": 3.489
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1619.846,
      "saikou": 10,
      "heikin": 2.89,
      "boshuAvg30d": 1125.0,
      "heikinAvg30d": 3.429
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1676.559,
      "saikou": 10,
      "heikin": 2.47,
      "boshuAvg30d": 1125.8,
      "heikinAvg30d": 3.266
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1637.987,
      "saikou": 10,
      "heikin": 2.47,
      "boshuAvg30d": 1123.0,
      "heikinAvg30d": 3.166
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1761.946,
      "saikou": 9.91,
      "heikin": 2.52,
      "boshuAvg30d": 1119.2,
      "heikinAvg30d": 3.116
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1067,
      "ouatsu": 1728.361,
      "saikou": 10,
      "heikin": 2.13,
      "boshuAvg30d": 1117.9,
      "heikinAvg30d": 2.973
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 977,
      "ouatsu": 1780.657,
      "saikou": 9.3,
      "heikin": 2.23,
      "boshuAvg30d": 1028.1,
      "heikinAvg30d": 2.87
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 978,
      "ouatsu": 2030.992,
      "saikou": 9,
      "heikin": 1.99,
      "boshuAvg30d": 1029.5,
      "heikinAvg30d": 2.985
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 978,
      "ouatsu": 1887.786,
      "saikou": 9.91,
      "heikin": 2.68,
      "boshuAvg30d": 1029.3,
      "heikinAvg30d": 2.907
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 969,
      "ouatsu": 1826.287,
      "saikou": 7.89,
      "heikin": 2.05,
      "boshuAvg30d": 1020.7,
      "heikinAvg30d": 2.585
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 959,
      "ouatsu": 1811.218,
      "saikou": 9.6,
      "heikin": 2.1,
      "boshuAvg30d": 1011.1,
      "heikinAvg30d": 2.657
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 951,
      "ouatsu": 1789.474,
      "saikou": 9.5,
      "heikin": 2.18,
      "boshuAvg30d": 1003.1,
      "heikinAvg30d": 2.406
    }
  ],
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
    "北海道": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 47,
        "ouatsu": 60.908,
        "saikou": 9.6,
        "heikin": 7.93,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 5.885
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 9.4,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 6.467
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 68.958,
        "saikou": 10,
        "heikin": 7.59,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 6.01
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.22,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 6.714
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.3,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 6.422
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 114.924,
        "saikou": 9.7,
        "heikin": 6.8,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 6.499
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.26,
        "boshuAvg30d": 46.6,
        "heikinAvg30d": 7.372
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.31,
        "boshuAvg30d": 46.6,
        "heikinAvg30d": 7.037
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 119.818,
        "saikou": 10,
        "heikin": 6.85,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 6.918
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 9.22,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 7.352
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 118.658,
        "saikou": 10,
        "heikin": 6.9,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 7.144
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.3,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 7.017
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 118.108,
        "saikou": 9.7,
        "heikin": 6.68,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 6.827
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 120.238,
        "saikou": 10,
        "heikin": 6.86,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 7.275
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.24,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 7.054
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 117.218,
        "saikou": 9.91,
        "heikin": 9.17,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 7.813
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 84.718,
        "saikou": 10,
        "heikin": 6.82,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 6.996
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 84.388,
        "saikou": 10,
        "heikin": 6.84,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 6.685
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 121.108,
        "saikou": 10,
        "heikin": 8.85,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 6.7
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 149.118,
        "saikou": 9.91,
        "heikin": 8.82,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.483
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 108.278,
        "saikou": 10,
        "heikin": 6.84,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.266
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.19,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 6.12
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 110.908,
        "saikou": 10,
        "heikin": 6.78,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 6.338
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.04,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 6.284
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 106,
        "saikou": 6.2,
        "heikin": 4.69,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 4.774
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 95,
        "saikou": 4.2,
        "heikin": 3.87,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 5.075
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 104.04,
        "saikou": 8.9,
        "heikin": 6.08,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 5.885
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 102.528,
        "saikou": 6.89,
        "heikin": 5.13,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.025
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 143.3,
        "saikou": 9.91,
        "heikin": 8.32,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 5.592
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 120,
        "saikou": 8.4,
        "heikin": 5.68,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.013
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 143.3,
        "saikou": 9.91,
        "heikin": 8.84,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.309
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 118.498,
        "saikou": 9.7,
        "heikin": 6.35,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 7.587
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 109.208,
        "saikou": 9.91,
        "heikin": 9.38,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.164
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 109.208,
        "saikou": 9.91,
        "heikin": 9.4,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.292
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 123.918,
        "saikou": 9.7,
        "heikin": 6.51,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.858
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 9.13,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.175
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 109.834,
        "saikou": 10,
        "heikin": 6.59,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.321
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 151.108,
        "saikou": 10,
        "heikin": 9,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.153
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 117.778,
        "saikou": 10,
        "heikin": 6.76,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.038
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 151.108,
        "saikou": 10,
        "heikin": 9.08,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.694
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 149.118,
        "saikou": 9.91,
        "heikin": 8.9,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.92
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 126.808,
        "saikou": 10,
        "heikin": 6.43,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.445
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 98.918,
        "saikou": 9.3,
        "heikin": 6.73,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.549
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 123.918,
        "saikou": 9,
        "heikin": 6.2,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.919
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 145.268,
        "saikou": 9.91,
        "heikin": 8.41,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.859
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 96.968,
        "saikou": 7.89,
        "heikin": 5.81,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.1
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 120.968,
        "saikou": 9.6,
        "heikin": 6.34,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 6.836
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 96.968,
        "saikou": 9.5,
        "heikin": 6.49,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.241
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 133.175,
        "saikou": 5.12,
        "heikin": 2.87,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 4.152
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 131.525,
        "saikou": 4.74,
        "heikin": 2.78,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 4.46
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 131.525,
        "saikou": 4.95,
        "heikin": 2.56,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 4.76
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 129.538,
        "saikou": 4.87,
        "heikin": 2.31,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 4.506
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 131.188,
        "saikou": 4.88,
        "heikin": 2.5,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 4.148
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 131.188,
        "saikou": 4.79,
        "heikin": 2.31,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 4.262
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 133.137,
        "saikou": 4.88,
        "heikin": 2.54,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.916
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 131.188,
        "saikou": 5.09,
        "heikin": 2.51,
        "boshuAvg30d": 120.0,
        "heikinAvg30d": 3.84
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 131.188,
        "saikou": 5.09,
        "heikin": 2.62,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.865
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 131.188,
        "saikou": 5.09,
        "heikin": 2.93,
        "boshuAvg30d": 120.0,
        "heikinAvg30d": 4.145
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 103.174,
        "saikou": 5.35,
        "heikin": 2.96,
        "boshuAvg30d": 120.0,
        "heikinAvg30d": 3.958
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 111.135,
        "saikou": 5.21,
        "heikin": 2.14,
        "boshuAvg30d": 120.0,
        "heikinAvg30d": 3.757
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 103.242,
        "saikou": 5.23,
        "heikin": 2.29,
        "boshuAvg30d": 127.0,
        "heikinAvg30d": 3.8
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 87.135,
        "saikou": 4.91,
        "heikin": 2.33,
        "boshuAvg30d": 130.0,
        "heikinAvg30d": 3.712
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 99.135,
        "saikou": 4.34,
        "heikin": 1.99,
        "boshuAvg30d": 133.2,
        "heikinAvg30d": 3.887
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 97.485,
        "saikou": 3.43,
        "heikin": 2.07,
        "boshuAvg30d": 135.2,
        "heikinAvg30d": 4.095
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 99.135,
        "saikou": 3.11,
        "heikin": 2.01,
        "boshuAvg30d": 135.2,
        "heikinAvg30d": 3.906
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 87.135,
        "saikou": 2.47,
        "heikin": 1.63,
        "boshuAvg30d": 135.2,
        "heikinAvg30d": 4.074
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 91.133,
        "saikou": 9.8,
        "heikin": 3.87,
        "boshuAvg30d": 70.7,
        "heikinAvg30d": 3.912
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 89.233,
        "saikou": 9.8,
        "heikin": 3.9,
        "boshuAvg30d": 71.7,
        "heikinAvg30d": 4.088
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 81.196,
        "saikou": 9.8,
        "heikin": 3.85,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.388
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 58.802,
        "saikou": 9.8,
        "heikin": 5.22,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.331
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 64.722,
        "saikou": 9.95,
        "heikin": 4.96,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 4.366
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 54.052,
        "saikou": 9.18,
        "heikin": 6.13,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 4.514
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 44.228,
        "saikou": 9.18,
        "heikin": 6.65,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 4.942
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 45.076,
        "saikou": 4.59,
        "heikin": 3.81,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 4.883
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 45.123,
        "saikou": 5.86,
        "heikin": 4.69,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 4.62
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 59.922,
        "saikou": 9.18,
        "heikin": 5.53,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 4.643
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 49.002,
        "saikou": 9.18,
        "heikin": 8.11,
        "boshuAvg30d": 65.4,
        "heikinAvg30d": 4.607
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 75.134,
        "saikou": 9.18,
        "heikin": 8.12,
        "boshuAvg30d": 63.6,
        "heikinAvg30d": 3.9
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 95.358,
        "saikou": 5.38,
        "heikin": 2.87,
        "boshuAvg30d": 136.6,
        "heikinAvg30d": 3.422
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 97.39,
        "saikou": 3.11,
        "heikin": 2.28,
        "boshuAvg30d": 136.6,
        "heikinAvg30d": 3.566
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 97.519,
        "saikou": 2.44,
        "heikin": 1.69,
        "boshuAvg30d": 136.6,
        "heikinAvg30d": 3.406
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 65.83,
        "saikou": 5.38,
        "heikin": 4.03,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 3.267
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 67.163,
        "saikou": 5.38,
        "heikin": 3.42,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 3.341
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 68.813,
        "saikou": 2.36,
        "heikin": 1.8,
        "boshuAvg30d": 132.8,
        "heikinAvg30d": 3.129
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 68.777,
        "saikou": 3.59,
        "heikin": 2.63,
        "boshuAvg30d": 132.0,
        "heikinAvg30d": 3.316
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 70.726,
        "saikou": 3.89,
        "heikin": 3,
        "boshuAvg30d": 132.0,
        "heikinAvg30d": 3.147
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 69.376,
        "saikou": 4.18,
        "heikin": 3.27,
        "boshuAvg30d": 132.0,
        "heikinAvg30d": 3.177
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 69.376,
        "saikou": 4.24,
        "heikin": 3.33,
        "boshuAvg30d": 131.8,
        "heikinAvg30d": 3.297
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 97.159,
        "saikou": 4.42,
        "heikin": 2.33,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.261
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 97.159,
        "saikou": 4.42,
        "heikin": 3.5,
        "boshuAvg30d": 131.8,
        "heikinAvg30d": 3.217
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 89.114,
        "saikou": 4.5,
        "heikin": 4.5,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 2.356
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 87.115,
        "saikou": 4.97,
        "heikin": 4.97,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 3.255
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 87.484,
        "saikou": 2.28,
        "heikin": 1.44,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 3.023
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 88.814,
        "saikou": 3.14,
        "heikin": 1.64,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 3.897
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 88.964,
        "saikou": 3.26,
        "heikin": 1.96,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 4.057
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 101.15,
        "saikou": 4.5,
        "heikin": 2.38,
        "boshuAvg30d": 39.8,
        "heikinAvg30d": 4.753
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 277.969,
        "saikou": 2.03,
        "heikin": 0.85,
        "boshuAvg30d": 160.5,
        "heikinAvg30d": 0.821
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 335.088,
        "saikou": 0.75,
        "heikin": 0.45,
        "boshuAvg30d": 160.5,
        "heikinAvg30d": 0.848
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 333.588,
        "saikou": 0.84,
        "heikin": 0.55,
        "boshuAvg30d": 160.5,
        "heikinAvg30d": 0.764
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 320.299,
        "saikou": 1.31,
        "heikin": 0.73,
        "boshuAvg30d": 159.7,
        "heikinAvg30d": 0.765
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 325.68,
        "saikou": 1.35,
        "heikin": 0.68,
        "boshuAvg30d": 158.5,
        "heikinAvg30d": 0.712
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 338.393,
        "saikou": 0.76,
        "heikin": 0.47,
        "boshuAvg30d": 157.3,
        "heikinAvg30d": 0.751
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 346.273,
        "saikou": 1.41,
        "heikin": 0.56,
        "boshuAvg30d": 154.9,
        "heikinAvg30d": 0.701
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 437.11,
        "saikou": 0.94,
        "heikin": 0.49,
        "boshuAvg30d": 156.9,
        "heikinAvg30d": 0.811
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 447.403,
        "saikou": 1.37,
        "heikin": 0.57,
        "boshuAvg30d": 156.9,
        "heikinAvg30d": 0.746
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 447.711,
        "saikou": 1.61,
        "heikin": 0.69,
        "boshuAvg30d": 157.9,
        "heikinAvg30d": 0.716
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 576.744,
        "saikou": 1.77,
        "heikin": 0.81,
        "boshuAvg30d": 157.9,
        "heikinAvg30d": 0.717
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 365.165,
        "saikou": 1.44,
        "heikin": 0.56,
        "boshuAvg30d": 157.9,
        "heikinAvg30d": 0.817
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 515.547,
        "saikou": 3.75,
        "heikin": 1.06,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 1.114
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 330.851,
        "saikou": 6.09,
        "heikin": 1.86,
        "boshuAvg30d": 186.7,
        "heikinAvg30d": 1.385
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 426.842,
        "saikou": 2.29,
        "heikin": 1.01,
        "boshuAvg30d": 192.2,
        "heikinAvg30d": 1.626
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 374.328,
        "saikou": 1.5,
        "heikin": 0.86,
        "boshuAvg30d": 196.4,
        "heikinAvg30d": 1.573
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 414.254,
        "saikou": 1.12,
        "heikin": 0.74,
        "boshuAvg30d": 196.4,
        "heikinAvg30d": 1.192
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 407.116,
        "saikou": 6.72,
        "heikin": 1.99,
        "boshuAvg30d": 196.4,
        "heikinAvg30d": 1.482
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 407.265,
        "saikou": 8.61,
        "heikin": 2.45,
        "boshuAvg30d": 187.8,
        "heikinAvg30d": 1.355
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 447.606,
        "saikou": 9.07,
        "heikin": 2.95,
        "boshuAvg30d": 187.9,
        "heikinAvg30d": 1.277
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 377,
        "saikou": 2.71,
        "heikin": 1.49,
        "boshuAvg30d": 187.9,
        "heikinAvg30d": 1.203
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 373.306,
        "saikou": 3.73,
        "heikin": 1.63,
        "boshuAvg30d": 187.1,
        "heikinAvg30d": 1.263
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 395.095,
        "saikou": 8.38,
        "heikin": 2.65,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.27
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 372.538,
        "saikou": 8.5,
        "heikin": 2.98,
        "boshuAvg30d": 184.0,
        "heikinAvg30d": 1.368
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 386.835,
        "saikou": 7.43,
        "heikin": 3.2,
        "boshuAvg30d": 183.6,
        "heikinAvg30d": 0.943
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 355.529,
        "saikou": 4,
        "heikin": 1.16,
        "boshuAvg30d": 183.6,
        "heikinAvg30d": 0.949
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 351.878,
        "saikou": 4,
        "heikin": 1.06,
        "boshuAvg30d": 183.6,
        "heikinAvg30d": 1.238
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 367.757,
        "saikou": 7.76,
        "heikin": 3.3,
        "boshuAvg30d": 182.8,
        "heikinAvg30d": 1.345
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 331.75,
        "saikou": 7.82,
        "heikin": 2.96,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.144
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 378.651,
        "saikou": 7.51,
        "heikin": 2.87,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.285
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 546.299,
        "saikou": 7.24,
        "heikin": 2.88,
        "boshuAvg30d": 181.4,
        "heikinAvg30d": 1.135
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 505.461,
        "saikou": 4,
        "heikin": 1.01,
        "boshuAvg30d": 181.4,
        "heikinAvg30d": 1.171
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 492.597,
        "saikou": 3.88,
        "heikin": 1.47,
        "boshuAvg30d": 181.4,
        "heikinAvg30d": 1.128
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 474.732,
        "saikou": 5.54,
        "heikin": 2.7,
        "boshuAvg30d": 181.4,
        "heikinAvg30d": 1.311
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 499.315,
        "saikou": 5.54,
        "heikin": 3.17,
        "boshuAvg30d": 180.4,
        "heikinAvg30d": 1.308
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 568.956,
        "saikou": 2.05,
        "heikin": 1.47,
        "boshuAvg30d": 180.4,
        "heikinAvg30d": 1.299
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 590.36,
        "saikou": 2.74,
        "heikin": 1.35,
        "boshuAvg30d": 181.2,
        "heikinAvg30d": 1.191
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 484.14,
        "saikou": 1.97,
        "heikin": 0.68,
        "boshuAvg30d": 181.2,
        "heikinAvg30d": 1.177
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 544.581,
        "saikou": 1.83,
        "heikin": 1.01,
        "boshuAvg30d": 181.2,
        "heikinAvg30d": 1.091
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 475.704,
        "saikou": 1.01,
        "heikin": 0.54,
        "boshuAvg30d": 180.4,
        "heikinAvg30d": 0.944
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 536.906,
        "saikou": 1.64,
        "heikin": 1.04,
        "boshuAvg30d": 180.2,
        "heikinAvg30d": 0.922
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 503.697,
        "saikou": 1.01,
        "heikin": 0.35,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 0.824
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 524.131,
        "saikou": 1.48,
        "heikin": 0.55,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 0.725
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 663.729,
        "saikou": 1.01,
        "heikin": 0.46,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 1.257
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 460.283,
        "saikou": 5.55,
        "heikin": 1.72,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 1.058
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 486.847,
        "saikou": 0.5,
        "heikin": 0.39,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 0.949
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 457.576,
        "saikou": 1.74,
        "heikin": 0.96,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 1.01
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 484.442,
        "saikou": 2.88,
        "heikin": 1.05,
        "boshuAvg30d": 173.8,
        "heikinAvg30d": 0.908
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 262.233,
        "saikou": 2.79,
        "heikin": 1.98,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 1.827
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 271.98,
        "saikou": 2.71,
        "heikin": 1.45,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 1.614
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 210.957,
        "saikou": 3.87,
        "heikin": 1.12,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 1.692
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 203.102,
        "saikou": 3.87,
        "heikin": 1.04,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 1.614
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 205.408,
        "saikou": 3.87,
        "heikin": 1.38,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 1.653
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 214.304,
        "saikou": 3.87,
        "heikin": 1.15,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 1.639
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 316.568,
        "saikou": 2.28,
        "heikin": 1,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 1.591
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 293.345,
        "saikou": 2.31,
        "heikin": 0.95,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 1.598
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 302.746,
        "saikou": 2.28,
        "heikin": 0.91,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 1.511
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 302.62,
        "saikou": 2.28,
        "heikin": 1.01,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 1.545
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 324.642,
        "saikou": 1.77,
        "heikin": 0.73,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 1.384
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 286.797,
        "saikou": 2.98,
        "heikin": 0.72,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 1.374
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 424.308,
        "saikou": 2.31,
        "heikin": 0.64,
        "boshuAvg30d": 76.7,
        "heikinAvg30d": 1.676
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 449.206,
        "saikou": 2.4,
        "heikin": 0.72,
        "boshuAvg30d": 80.9,
        "heikinAvg30d": 2.1
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 479.697,
        "saikou": 2,
        "heikin": 1.01,
        "boshuAvg30d": 83.9,
        "heikinAvg30d": 2.313
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 459.518,
        "saikou": 1.5,
        "heikin": 1.19,
        "boshuAvg30d": 85.9,
        "heikinAvg30d": 2.097
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 481.629,
        "saikou": 1.47,
        "heikin": 1.24,
        "boshuAvg30d": 85.9,
        "heikinAvg30d": 2.182
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 490.408,
        "saikou": 2.76,
        "heikin": 1.69,
        "boshuAvg30d": 85.9,
        "heikinAvg30d": 2.374
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 474.99,
        "saikou": 3.16,
        "heikin": 2.63,
        "boshuAvg30d": 90.9,
        "heikinAvg30d": 2.281
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 496.478,
        "saikou": 2.32,
        "heikin": 1.55,
        "boshuAvg30d": 90.9,
        "heikinAvg30d": 2.861
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 492.55,
        "saikou": 2,
        "heikin": 1.43,
        "boshuAvg30d": 91.7,
        "heikinAvg30d": 3.247
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 494.45,
        "saikou": 2.9,
        "heikin": 1.52,
        "boshuAvg30d": 90.9,
        "heikinAvg30d": 3.197
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 482.41,
        "saikou": 2.81,
        "heikin": 1.57,
        "boshuAvg30d": 90.7,
        "heikinAvg30d": 2.992
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 482.41,
        "saikou": 2.65,
        "heikin": 1.53,
        "boshuAvg30d": 89.7,
        "heikinAvg30d": 2.895
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 463.937,
        "saikou": 2.79,
        "heikin": 1.5,
        "boshuAvg30d": 85.7,
        "heikinAvg30d": 2.861
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 436.694,
        "saikou": 2.6,
        "heikin": 1.51,
        "boshuAvg30d": 85.7,
        "heikinAvg30d": 2.869
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 427.838,
        "saikou": 5.24,
        "heikin": 1.5,
        "boshuAvg30d": 85.7,
        "heikinAvg30d": 2.314
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 498.378,
        "saikou": 2.18,
        "heikin": 1.31,
        "boshuAvg30d": 84.9,
        "heikinAvg30d": 2.352
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 498.487,
        "saikou": 1.99,
        "heikin": 1.22,
        "boshuAvg30d": 84.9,
        "heikinAvg30d": 2.489
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 498.417,
        "saikou": 2.08,
        "heikin": 1.19,
        "boshuAvg30d": 84.9,
        "heikinAvg30d": 2.645
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 500.307,
        "saikou": 2.15,
        "heikin": 1.32,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 2.697
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 547.951,
        "saikou": 1.98,
        "heikin": 1.22,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 2.634
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 506.168,
        "saikou": 3.06,
        "heikin": 1.39,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 2.797
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 511.868,
        "saikou": 4.97,
        "heikin": 1.37,
        "boshuAvg30d": 82.7,
        "heikinAvg30d": 3.219
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 510.288,
        "saikou": 3.56,
        "heikin": 1.37,
        "boshuAvg30d": 82.7,
        "heikinAvg30d": 3.119
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 464.366,
        "saikou": 2.95,
        "heikin": 1.27,
        "boshuAvg30d": 82.5,
        "heikinAvg30d": 2.618
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 436.485,
        "saikou": 5.24,
        "heikin": 1.31,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 3.03
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 345.656,
        "saikou": 5.27,
        "heikin": 1.4,
        "boshuAvg30d": 80.5,
        "heikinAvg30d": 3.01
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 368.78,
        "saikou": 4.97,
        "heikin": 1.13,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 2.205
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 372.76,
        "saikou": 4.97,
        "heikin": 1.04,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 2.251
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 399.219,
        "saikou": 3.32,
        "heikin": 0.99,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 2.149
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 399.182,
        "saikou": 3.2,
        "heikin": 1.19,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 1.985
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 390.61,
        "saikou": 3.34,
        "heikin": 1.14,
        "boshuAvg30d": 82.5,
        "heikinAvg30d": 1.881
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 449.056,
        "saikou": 3.63,
        "heikin": 0.83,
        "boshuAvg30d": 82.5,
        "heikinAvg30d": 1.946
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 451.002,
        "saikou": 3.46,
        "heikin": 1.1,
        "boshuAvg30d": 82.5,
        "heikinAvg30d": 2.078
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 388.572,
        "saikou": 2.78,
        "heikin": 1.3,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 1.844
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 390.896,
        "saikou": 2.78,
        "heikin": 1.23,
        "boshuAvg30d": 79.5,
        "heikinAvg30d": 1.882
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 390.659,
        "saikou": 2.78,
        "heikin": 1.55,
        "boshuAvg30d": 76.5,
        "heikinAvg30d": 1.776
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 26.9,
        "saikou": 5.6,
        "heikin": 5.4,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.895
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.844
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 7.35,
        "heikin": 7.35,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.359
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.847
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 59.2,
        "heikinAvg30d": 3.186
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.765
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 6.45,
        "heikin": 6.45,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.994
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 4.165
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.564
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.405
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.009
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.159
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.2,
        "heikinAvg30d": 3.563
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.2,
        "heikinAvg30d": 4.188
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.268
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.2,
        "heikinAvg30d": 4.63
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.2,
        "heikinAvg30d": 4.772
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.2,
        "heikinAvg30d": 4.956
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.845
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.184
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 31.937,
        "saikou": 8.76,
        "heikin": 8.76,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.823
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 31.937,
        "saikou": 8.74,
        "heikin": 8.74,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.221
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 19.605,
        "saikou": 8.69,
        "heikin": 8.69,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.712
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 3.687
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 31.937,
        "saikou": 8.3,
        "heikin": 8.3,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 1.829
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 31.937,
        "saikou": 7.78,
        "heikin": 7.78,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 2.328
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 31.937,
        "saikou": 7.76,
        "heikin": 7.76,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.842
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 31.937,
        "saikou": 7.76,
        "heikin": 7.76,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 5.43
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 31.937,
        "saikou": 7.41,
        "heikin": 7.41,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 6.077
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 31.937,
        "saikou": 7.41,
        "heikin": 7.41,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 6.108
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 6.508
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 6.701
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.701
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.706
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.307
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.129
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.545
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7.15,
        "heikin": 7.15,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.579
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 4.45,
        "heikin": 4.45,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.697
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.993
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.007
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 5.034
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 5.95,
        "heikin": 5.95,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 4.542
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 4,
        "heikin": 4,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 3.647
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 4.358
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 6.95,
        "heikin": 5.44,
        "boshuAvg30d": 65.2,
        "heikinAvg30d": 3.638
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 3.25,
        "heikin": 3.25,
        "boshuAvg30d": 65.2,
        "heikinAvg30d": 3.405
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 64.2,
        "heikinAvg30d": 2.113
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 163.818,
        "saikou": 3.12,
        "heikin": 1.29,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 2.749
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 165.668,
        "saikou": 2.2,
        "heikin": 1.36,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 2.789
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 159.822,
        "saikou": 7.4,
        "heikin": 1.95,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 2.867
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 165.648,
        "saikou": 7.4,
        "heikin": 2.16,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 2.6
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 165.648,
        "saikou": 7.4,
        "heikin": 1.97,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 2.816
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 146.034,
        "saikou": 6.04,
        "heikin": 1.88,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 3.416
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 118.835,
        "saikou": 7.4,
        "heikin": 2.09,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 3.487
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 120.685,
        "saikou": 2.2,
        "heikin": 1.92,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 3.754
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 120.685,
        "saikou": 2.71,
        "heikin": 2.32,
        "boshuAvg30d": 265.2,
        "heikinAvg30d": 3.433
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 120.685,
        "saikou": 3,
        "heikin": 2.72,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 2.944
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 120.685,
        "saikou": 2.01,
        "heikin": 2,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 2.856
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 116.799,
        "saikou": 2.63,
        "heikin": 1.99,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 2.776
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 120.685,
        "saikou": 2.21,
        "heikin": 2.05,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 2.935
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 120.685,
        "saikou": 2.25,
        "heikin": 2.13,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 3.466
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 120.685,
        "saikou": 2.16,
        "heikin": 2.03,
        "boshuAvg30d": 284.2,
        "heikinAvg30d": 3.528
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 120.685,
        "saikou": 2.01,
        "heikin": 2.01,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 3.454
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 120.685,
        "saikou": 1.4,
        "heikin": 0.89,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 3.57
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 120.685,
        "saikou": 2.51,
        "heikin": 2.51,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 4.153
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 114.751,
        "saikou": 2.01,
        "heikin": 1.99,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 3.752
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 114.751,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 3.987
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 65.341,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 4.1
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 65.341,
        "saikou": 2.93,
        "heikin": 2.93,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 3.912
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 67.326,
        "saikou": 4.66,
        "heikin": 4.66,
        "boshuAvg30d": 286.8,
        "heikinAvg30d": 3.827
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 65.328,
        "saikou": 4.82,
        "heikin": 2.69,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 3.368
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 65.386,
        "saikou": 3,
        "heikin": 2.93,
        "boshuAvg30d": 285.8,
        "heikinAvg30d": 3.1
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 65.386,
        "saikou": 4.17,
        "heikin": 3.35,
        "boshuAvg30d": 285.8,
        "heikinAvg30d": 3.253
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 67.326,
        "saikou": 7.2,
        "heikin": 6.95,
        "boshuAvg30d": 285.8,
        "heikinAvg30d": 3.863
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 65.386,
        "saikou": 3.2,
        "heikin": 3.2,
        "boshuAvg30d": 285.8,
        "heikinAvg30d": 5.23
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 124.226,
        "saikou": 2,
        "heikin": 0.6,
        "boshuAvg30d": 285.8,
        "heikinAvg30d": 5.395
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 116.498,
        "saikou": 2,
        "heikin": 0.87,
        "boshuAvg30d": 285.8,
        "heikinAvg30d": 5.438
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 143.834,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 5.274
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 124.226,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 5.29
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 124.226,
        "saikou": 4.23,
        "heikin": 0.84,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 4.402
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 65.386,
        "saikou": 4.46,
        "heikin": 3.13,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 4.512
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 65.386,
        "saikou": 2.85,
        "heikin": 2.85,
        "boshuAvg30d": 284.2,
        "heikinAvg30d": 4.677
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 65.386,
        "saikou": 3.35,
        "heikin": 3.35,
        "boshuAvg30d": 283.2,
        "heikinAvg30d": 4.944
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 63.426,
        "saikou": 6.05,
        "heikin": 6.05,
        "boshuAvg30d": 282.8,
        "heikinAvg30d": 5.193
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 63.426,
        "saikou": 7.24,
        "heikin": 6.96,
        "boshuAvg30d": 282.8,
        "heikinAvg30d": 5.531
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 65.386,
        "saikou": 4.9,
        "heikin": 4.56,
        "boshuAvg30d": 282.8,
        "heikinAvg30d": 5.623
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 65.386,
        "saikou": 5.17,
        "heikin": 2.92,
        "boshuAvg30d": 281.8,
        "heikinAvg30d": 5.704
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 65.341,
        "saikou": 2.61,
        "heikin": 1.51,
        "boshuAvg30d": 281.6,
        "heikinAvg30d": 5.5
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 112.766,
        "saikou": 2.51,
        "heikin": 2.51,
        "boshuAvg30d": 281.8,
        "heikinAvg30d": 3.898
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 153.973,
        "saikou": 6.65,
        "heikin": 2.28,
        "boshuAvg30d": 281.8,
        "heikinAvg30d": 3.602
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 144.857,
        "saikou": 5.79,
        "heikin": 1.58,
        "boshuAvg30d": 281.8,
        "heikinAvg30d": 3.632
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 153.973,
        "saikou": 3.4,
        "heikin": 2.06,
        "boshuAvg30d": 281.8,
        "heikinAvg30d": 3.636
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 153.973,
        "saikou": 7.4,
        "heikin": 2.21,
        "boshuAvg30d": 279.8,
        "heikinAvg30d": 3.362
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 153.973,
        "saikou": 3.2,
        "heikin": 2.03,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 2.927
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 112.753,
        "saikou": 2.53,
        "heikin": 2.43,
        "boshuAvg30d": 275.2,
        "heikinAvg30d": 2.785
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 149.821,
        "saikou": 1.99,
        "heikin": 1.09,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.887
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 149.952,
        "saikou": 2.95,
        "heikin": 2.15,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.788
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 151.752,
        "saikou": 3.9,
        "heikin": 1.94,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.674
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 153.742,
        "saikou": 3.9,
        "heikin": 2.1,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.607
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 153.742,
        "saikou": 6.79,
        "heikin": 3.21,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.625
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 153.742,
        "saikou": 2.29,
        "heikin": 1.69,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.009
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 179.379,
        "saikou": 2.29,
        "heikin": 1.63,
        "boshuAvg30d": 112.6,
        "heikinAvg30d": 1.997
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 174.584,
        "saikou": 2.29,
        "heikin": 1.7,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.457
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 174.584,
        "saikou": 2.29,
        "heikin": 1.78,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.303
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 174.775,
        "saikou": 2.5,
        "heikin": 1.7,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.658
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 174.775,
        "saikou": 2.29,
        "heikin": 1.71,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.812
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 198.274,
        "saikou": 2.29,
        "heikin": 1.42,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.771
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 205.881,
        "saikou": 2.01,
        "heikin": 1.31,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.862
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 185.817,
        "saikou": 2.15,
        "heikin": 1.45,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.038
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 185.817,
        "saikou": 2.05,
        "heikin": 1.45,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 3.428
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 185.817,
        "saikou": 2.05,
        "heikin": 1.42,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.178
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 185.817,
        "saikou": 1.78,
        "heikin": 1.44,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.538
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 185.817,
        "saikou": 2.29,
        "heikin": 2.11,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.072
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 185.817,
        "saikou": 5.42,
        "heikin": 2.47,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.572
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 185.817,
        "saikou": 2.33,
        "heikin": 2,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 2.312
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 187.795,
        "saikou": 2.29,
        "heikin": 1.96,
        "boshuAvg30d": 122.6,
        "heikinAvg30d": 2.209
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 163.929,
        "saikou": 2.29,
        "heikin": 1.94,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.06
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 163.929,
        "saikou": 2.23,
        "heikin": 1.75,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.131
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 163.929,
        "saikou": 2.29,
        "heikin": 1.75,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 1.934
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 163.929,
        "saikou": 2.09,
        "heikin": 1.54,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 1.606
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 187.583,
        "saikou": 1.72,
        "heikin": 1.05,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 1.71
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 162.129,
        "saikou": 1.56,
        "heikin": 1.07,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 1.914
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 161.01,
        "saikou": 1.56,
        "heikin": 1.1,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 2.094
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 163.929,
        "saikou": 1.81,
        "heikin": 1.13,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.126
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 187.795,
        "saikou": 1.76,
        "heikin": 1.21,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 2.429
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 213.249,
        "saikou": 1.56,
        "heikin": 0.89,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 2.837
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 187.795,
        "saikou": 1.99,
        "heikin": 1.11,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.308
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 187.795,
        "saikou": 1.99,
        "heikin": 1.05,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.438
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 163.929,
        "saikou": 2.5,
        "heikin": 1.08,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.89
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 163.929,
        "saikou": 3.75,
        "heikin": 1.71,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.924
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 163.929,
        "saikou": 3.9,
        "heikin": 2.08,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.951
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 162.831,
        "saikou": 5.01,
        "heikin": 2.25,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.197
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 162.831,
        "saikou": 3.25,
        "heikin": 1.78,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.05
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 162.831,
        "saikou": 4.05,
        "heikin": 2,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.809
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 164.821,
        "saikou": 2.84,
        "heikin": 1.65,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.679
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 213.141,
        "saikou": 2.29,
        "heikin": 1.49,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 3.739
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 187.687,
        "saikou": 2.5,
        "heikin": 1.64,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 3.48
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 173.351,
        "saikou": 1.65,
        "heikin": 1.05,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 3.129
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 213.141,
        "saikou": 1.57,
        "heikin": 0.87,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 2.721
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 211.271,
        "saikou": 1.63,
        "heikin": 0.89,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 2.806
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 211.271,
        "saikou": 1.56,
        "heikin": 0.87,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 2.416
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 195.404,
        "saikou": 1.99,
        "heikin": 0.91,
        "boshuAvg30d": 115.6,
        "heikinAvg30d": 2.328
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 195.404,
        "saikou": 2.65,
        "heikin": 1.53,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 1.981
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 142.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.833
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 142.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.737
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 142.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.7
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 144.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.713
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 144.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.75
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 148.526,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.782
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 149.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.797
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 137.783,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.804
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 157.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.86
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 157.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.876
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 157.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.885
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 157.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.898
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 138.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 44.4,
        "heikinAvg30d": 1.07
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 138.326,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 45.4,
        "heikinAvg30d": 1.108
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 138.326,
        "saikou": 1.6,
        "heikin": 0.67,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 1.09
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 146.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 46.6,
        "heikinAvg30d": 1.078
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 94.326,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 46.6,
        "heikinAvg30d": 1.147
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 98.326,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 46.6,
        "heikinAvg30d": 1.058
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 47.526,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 1.097
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 51.326,
        "saikou": 2.04,
        "heikin": 1.7,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 1.103
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 51.326,
        "saikou": 1.61,
        "heikin": 1.46,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 1.044
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 73.326,
        "saikou": 1.6,
        "heikin": 1.51,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 1.038
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.46,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 1.056
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 50.343,
        "saikou": 1.6,
        "heikin": 1.43,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 1.039
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 92.343,
        "saikou": 1.6,
        "heikin": 1.07,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 1.014
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 92.343,
        "saikou": 1.6,
        "heikin": 1.16,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 1.026
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 94.326,
        "saikou": 1.6,
        "heikin": 1.07,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 1.001
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 94.326,
        "saikou": 1.6,
        "heikin": 1.13,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 0.989
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 126.326,
        "saikou": 1.7,
        "heikin": 1.45,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 1.045
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 126.326,
        "saikou": 1.7,
        "heikin": 1.45,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 1.044
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 105.783,
        "saikou": 1.7,
        "heikin": 1.46,
        "boshuAvg30d": 45.4,
        "heikinAvg30d": 1.157
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 82.783,
        "saikou": 1.6,
        "heikin": 1.15,
        "boshuAvg30d": 45.4,
        "heikinAvg30d": 1.14
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 127.326,
        "saikou": 1.7,
        "heikin": 1.46,
        "boshuAvg30d": 45.4,
        "heikinAvg30d": 1.296
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 127.326,
        "saikou": 1.7,
        "heikin": 1.49,
        "boshuAvg30d": 44.6,
        "heikinAvg30d": 1.465
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 108.326,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 44.4,
        "heikinAvg30d": 1.443
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 105.343,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 1.427
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 104.343,
        "saikou": 1.7,
        "heikin": 1.48,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 1.639
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 124.343,
        "saikou": 1.7,
        "heikin": 1.48,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 1.52
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 124.343,
        "saikou": 1.7,
        "heikin": 1.48,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 1.345
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 115.343,
        "saikou": 1.7,
        "heikin": 1.48,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 1.366
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 63.343,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 1.286
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 63.343,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 1.353
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 110.343,
        "saikou": 1.6,
        "heikin": 0.62,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 1.115
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 111.343,
        "saikou": 1.6,
        "heikin": 0.64,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 1.031
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 141.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 0.946
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 160.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 0.853
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 158.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 0.887
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 160.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 0.905
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 207.092,
        "saikou": 6.61,
        "heikin": 4.42,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 3.92
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 214.814,
        "saikou": 6.72,
        "heikin": 4.23,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 3.703
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 187.25,
        "saikou": 6.61,
        "heikin": 4.43,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 3.666
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 200.993,
        "saikou": 6.74,
        "heikin": 4.5,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 3.668
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 215.845,
        "saikou": 6.75,
        "heikin": 4.5,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 3.768
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 220.791,
        "saikou": 6.73,
        "heikin": 4.21,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 3.927
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 247.413,
        "saikou": 6.68,
        "heikin": 4.13,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 3.764
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 291.439,
        "saikou": 6.61,
        "heikin": 3.97,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 3.882
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 289.169,
        "saikou": 6.68,
        "heikin": 4.03,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 3.964
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 247.629,
        "saikou": 6.61,
        "heikin": 4.08,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 4.026
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 252.875,
        "saikou": 6.57,
        "heikin": 4.06,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 4.183
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 249.431,
        "saikou": 6.82,
        "heikin": 4.23,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 4.244
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 241.197,
        "saikou": 6.97,
        "heikin": 4.28,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 4.549
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 249.033,
        "saikou": 7.48,
        "heikin": 4.61,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 4.745
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 243.259,
        "saikou": 8.39,
        "heikin": 5.14,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 4.939
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 257.635,
        "saikou": 9.23,
        "heikin": 5.7,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 4.849
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 263.52,
        "saikou": 10,
        "heikin": 6.45,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 4.808
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 237.832,
        "saikou": 10,
        "heikin": 6.91,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 4.802
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 241.69,
        "saikou": 10,
        "heikin": 6.9,
        "boshuAvg30d": 173.0,
        "heikinAvg30d": 4.578
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 258.788,
        "saikou": 10,
        "heikin": 6.38,
        "boshuAvg30d": 174.0,
        "heikinAvg30d": 4.515
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 223.831,
        "saikou": 10,
        "heikin": 6.45,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 4.564
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 220.891,
        "saikou": 10,
        "heikin": 6.3,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 3.99
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 212.922,
        "saikou": 10,
        "heikin": 6.27,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 3.67
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 218.038,
        "saikou": 10,
        "heikin": 6.79,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 3.359
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 192.936,
        "saikou": 9.34,
        "heikin": 6.69,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 3.285
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 187.04,
        "saikou": 9.23,
        "heikin": 6.75,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 3.284
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 226.691,
        "saikou": 9.34,
        "heikin": 6.1,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 3.76
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 228.717,
        "saikou": 9.81,
        "heikin": 6.51,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 4.378
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 254.559,
        "saikou": 9.74,
        "heikin": 6.54,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 4.363
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 255.549,
        "saikou": 9.74,
        "heikin": 6.61,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 5.029
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 250.837,
        "saikou": 9.48,
        "heikin": 6.39,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 5.381
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 250.409,
        "saikou": 9.32,
        "heikin": 5.97,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 5.755
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 281.292,
        "saikou": 9.75,
        "heikin": 6.22,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 5.777
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 255.47,
        "saikou": 10,
        "heikin": 6.62,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 6.321
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 225.714,
        "saikou": 10,
        "heikin": 6.37,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 6.313
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 207.957,
        "saikou": 9.79,
        "heikin": 6.02,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 6.151
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 179.318,
        "saikou": 9.06,
        "heikin": 5.29,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 6.192
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 213.718,
        "saikou": 9.24,
        "heikin": 5.76,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 6.1
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 219.586,
        "saikou": 8.77,
        "heikin": 5.38,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 6.193
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 219.591,
        "saikou": 8.62,
        "heikin": 5.17,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.9
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 233.821,
        "saikou": 8.48,
        "heikin": 5.04,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 5.742
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 233.821,
        "saikou": 8.49,
        "heikin": 5.04,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 5.712
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 236.319,
        "saikou": 8.36,
        "heikin": 5.01,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.713
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 233.935,
        "saikou": 8.44,
        "heikin": 5.7,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.604
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 233.281,
        "saikou": 8.47,
        "heikin": 5.92,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.286
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 235.618,
        "saikou": 7.11,
        "heikin": 4.9,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 4.783
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 241.213,
        "saikou": 6.89,
        "heikin": 4.72,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 4.717
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 218.874,
        "saikou": 6.25,
        "heikin": 3.84,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 4.087
      }
    ]
  }
};
