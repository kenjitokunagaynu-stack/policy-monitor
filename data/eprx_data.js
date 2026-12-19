// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/19〜2026/12/18）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-19",
  "fetchedAt": "2026-12-19",
  "avgWindowLabel": "過去30日平均（2026/11/19〜2026/12/18）",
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
      "ouatsu": 1457.216,
      "saikou": 8.95,
      "heikin": 2.18,
      "boshuAvg30d": 1039.1,
      "heikinAvg30d": 2.255
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1588.698,
      "saikou": 8.28,
      "heikin": 2.4,
      "boshuAvg30d": 1039.1,
      "heikinAvg30d": 2.288
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1628.571,
      "saikou": 8.48,
      "heikin": 1.9,
      "boshuAvg30d": 1039.1,
      "heikinAvg30d": 2.177
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1638.076,
      "saikou": 8.45,
      "heikin": 1.95,
      "boshuAvg30d": 1038.1,
      "heikinAvg30d": 2.208
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1642.652,
      "saikou": 8.25,
      "heikin": 2.14,
      "boshuAvg30d": 1032.7,
      "heikinAvg30d": 2.203
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 982,
      "ouatsu": 1616.656,
      "saikou": 9.7,
      "heikin": 2.2,
      "boshuAvg30d": 1032.7,
      "heikinAvg30d": 2.349
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1690.528,
      "saikou": 9.8,
      "heikin": 1.85,
      "boshuAvg30d": 1043.0,
      "heikinAvg30d": 2.466
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1741.413,
      "saikou": 10,
      "heikin": 1.94,
      "boshuAvg30d": 1045.8,
      "heikinAvg30d": 2.499
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1835.398,
      "saikou": 9.8,
      "heikin": 1.62,
      "boshuAvg30d": 1046.4,
      "heikinAvg30d": 2.491
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 1821.443,
      "saikou": 10,
      "heikin": 1.78,
      "boshuAvg30d": 1048.4,
      "heikinAvg30d": 2.428
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 1810.835,
      "saikou": 9.8,
      "heikin": 1.59,
      "boshuAvg30d": 1048.4,
      "heikinAvg30d": 2.494
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1760.318,
      "saikou": 9.8,
      "heikin": 1.53,
      "boshuAvg30d": 1048.4,
      "heikinAvg30d": 2.551
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1668.816,
      "saikou": 10,
      "heikin": 2.01,
      "boshuAvg30d": 1108.6,
      "heikinAvg30d": 2.643
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 1657.125,
      "saikou": 9.91,
      "heikin": 2.44,
      "boshuAvg30d": 1132.4,
      "heikinAvg30d": 2.958
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 1685.836,
      "saikou": 10,
      "heikin": 2.4,
      "boshuAvg30d": 1152.7,
      "heikinAvg30d": 3.092
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 1753.786,
      "saikou": 9.91,
      "heikin": 2.81,
      "boshuAvg30d": 1167.1,
      "heikinAvg30d": 3.005
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 1719.787,
      "saikou": 9.7,
      "heikin": 2.09,
      "boshuAvg30d": 1167.1,
      "heikinAvg30d": 2.94
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1715.838,
      "saikou": 10,
      "heikin": 2.38,
      "boshuAvg30d": 1167.1,
      "heikinAvg30d": 2.959
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1016,
      "ouatsu": 1755.061,
      "saikou": 9.8,
      "heikin": 2.16,
      "boshuAvg30d": 1119.1,
      "heikinAvg30d": 2.855
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1025,
      "ouatsu": 1791.999,
      "saikou": 9.8,
      "heikin": 2.36,
      "boshuAvg30d": 1124.1,
      "heikinAvg30d": 2.986
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1031,
      "ouatsu": 1979.556,
      "saikou": 10,
      "heikin": 2.76,
      "boshuAvg30d": 1123.5,
      "heikinAvg30d": 2.98
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1032,
      "ouatsu": 1848.714,
      "saikou": 9.99,
      "heikin": 2.64,
      "boshuAvg30d": 1125.7,
      "heikinAvg30d": 2.926
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1024,
      "ouatsu": 1717.573,
      "saikou": 10,
      "heikin": 2.53,
      "boshuAvg30d": 1120.9,
      "heikinAvg30d": 2.818
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1024,
      "ouatsu": 1806.668,
      "saikou": 9.99,
      "heikin": 2.48,
      "boshuAvg30d": 1120.9,
      "heikinAvg30d": 2.797
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1013,
      "ouatsu": 1638.588,
      "saikou": 9.99,
      "heikin": 2.25,
      "boshuAvg30d": 1109.6,
      "heikinAvg30d": 2.519
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1013,
      "ouatsu": 1710.852,
      "saikou": 9.99,
      "heikin": 2.29,
      "boshuAvg30d": 1109.6,
      "heikinAvg30d": 2.565
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1013,
      "ouatsu": 1799.114,
      "saikou": 9.99,
      "heikin": 2.4,
      "boshuAvg30d": 1109.6,
      "heikinAvg30d": 2.758
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1007,
      "ouatsu": 1853.78,
      "saikou": 9.99,
      "heikin": 2.54,
      "boshuAvg30d": 1104.4,
      "heikinAvg30d": 2.966
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1006,
      "ouatsu": 1622.986,
      "saikou": 9.99,
      "heikin": 2.78,
      "boshuAvg30d": 1100.5,
      "heikinAvg30d": 2.96
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1002,
      "ouatsu": 1893.769,
      "saikou": 9.99,
      "heikin": 2.52,
      "boshuAvg30d": 1095.7,
      "heikinAvg30d": 3.125
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1075,
      "ouatsu": 1691.613,
      "saikou": 9.99,
      "heikin": 2.55,
      "boshuAvg30d": 1149.5,
      "heikinAvg30d": 3.108
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1074,
      "ouatsu": 1826.28,
      "saikou": 9.8,
      "heikin": 2.23,
      "boshuAvg30d": 1150.1,
      "heikinAvg30d": 3.342
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1075,
      "ouatsu": 1680.5,
      "saikou": 10,
      "heikin": 2.32,
      "boshuAvg30d": 1150.7,
      "heikinAvg30d": 3.48
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1071,
      "ouatsu": 1674.779,
      "saikou": 10,
      "heikin": 2.54,
      "boshuAvg30d": 1147.5,
      "heikinAvg30d": 3.55
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1069,
      "ouatsu": 1657.497,
      "saikou": 10,
      "heikin": 2.91,
      "boshuAvg30d": 1145.5,
      "heikinAvg30d": 3.584
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1064,
      "ouatsu": 1557.866,
      "saikou": 10,
      "heikin": 2.64,
      "boshuAvg30d": 1140.5,
      "heikinAvg30d": 3.541
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1647.78,
      "saikou": 10,
      "heikin": 2.81,
      "boshuAvg30d": 1136.5,
      "heikinAvg30d": 3.468
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1658.075,
      "saikou": 10,
      "heikin": 2.96,
      "boshuAvg30d": 1135.9,
      "heikinAvg30d": 3.378
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1540.03,
      "saikou": 10,
      "heikin": 2.87,
      "boshuAvg30d": 1136.5,
      "heikinAvg30d": 3.25
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1645.802,
      "saikou": 10,
      "heikin": 2.42,
      "boshuAvg30d": 1133.9,
      "heikinAvg30d": 3.142
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1739.771,
      "saikou": 10,
      "heikin": 2.26,
      "boshuAvg30d": 1129.3,
      "heikinAvg30d": 3.123
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1067,
      "ouatsu": 1643.392,
      "saikou": 10,
      "heikin": 2.1,
      "boshuAvg30d": 1128.7,
      "heikinAvg30d": 3.013
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 977,
      "ouatsu": 1683.993,
      "saikou": 10,
      "heikin": 2.24,
      "boshuAvg30d": 1039.1,
      "heikinAvg30d": 2.902
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 978,
      "ouatsu": 1774.547,
      "saikou": 10,
      "heikin": 1.92,
      "boshuAvg30d": 1040.9,
      "heikinAvg30d": 2.968
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 978,
      "ouatsu": 1745.476,
      "saikou": 9.1,
      "heikin": 1.92,
      "boshuAvg30d": 1040.5,
      "heikinAvg30d": 2.939
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 969,
      "ouatsu": 1892.765,
      "saikou": 6.08,
      "heikin": 1.63,
      "boshuAvg30d": 1032.3,
      "heikinAvg30d": 2.737
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 959,
      "ouatsu": 1837.426,
      "saikou": 6.33,
      "heikin": 1.88,
      "boshuAvg30d": 1023.1,
      "heikinAvg30d": 2.677
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 951,
      "ouatsu": 1817.337,
      "saikou": 9.99,
      "heikin": 1.84,
      "boshuAvg30d": 1015.1,
      "heikinAvg30d": 2.471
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
        "ouatsu": 142.918,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 5.369
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 207.908,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 5.882
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 184.918,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 5.554
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 182.95,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 6.0
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 206.95,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 5.882
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 187.918,
        "saikou": 9.7,
        "heikin": 1.45,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 6.103
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 203.918,
        "saikou": 9.8,
        "heikin": 2.29,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 6.545
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 189.908,
        "saikou": 10,
        "heikin": 1.9,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 6.329
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 204.918,
        "saikou": 9.8,
        "heikin": 2.4,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 6.974
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 185.908,
        "saikou": 10,
        "heikin": 2.52,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 6.703
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 207.918,
        "saikou": 9.8,
        "heikin": 1.82,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 6.89
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 183.918,
        "saikou": 9.8,
        "heikin": 2.4,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 6.529
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 202.908,
        "saikou": 10,
        "heikin": 3.31,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 6.491
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 231.208,
        "saikou": 9.91,
        "heikin": 5.23,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 6.826
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 206.908,
        "saikou": 10,
        "heikin": 3.3,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 6.727
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 231.208,
        "saikou": 9.91,
        "heikin": 5.23,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 7.121
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 206.908,
        "saikou": 9.7,
        "heikin": 3.22,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 6.557
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 186.908,
        "saikou": 10,
        "heikin": 3.3,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 6.148
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 208.018,
        "saikou": 9.8,
        "heikin": 3.26,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.35
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 184.918,
        "saikou": 9.8,
        "heikin": 3.31,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 6.202
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 206.908,
        "saikou": 10,
        "heikin": 3.29,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 6.166
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 154.918,
        "saikou": 9.7,
        "heikin": 3.27,
        "boshuAvg30d": 52.2,
        "heikinAvg30d": 6.259
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 176.908,
        "saikou": 10,
        "heikin": 3.31,
        "boshuAvg30d": 52.2,
        "heikinAvg30d": 6.284
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 174.918,
        "saikou": 9.6,
        "heikin": 3.2,
        "boshuAvg30d": 52.2,
        "heikinAvg30d": 6.524
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 112.918,
        "saikou": 7.59,
        "heikin": 2.64,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 4.918
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 178.968,
        "saikou": 7.9,
        "heikin": 2.12,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 5.241
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 152.968,
        "saikou": 8.9,
        "heikin": 1.79,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 5.985
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 172.968,
        "saikou": 5.45,
        "heikin": 1.5,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 6.104
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 152.968,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 5.457
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 154.918,
        "saikou": 9.7,
        "heikin": 1.21,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 5.577
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 150.918,
        "saikou": 9.8,
        "heikin": 2.53,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 5.902
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 177.068,
        "saikou": 9.8,
        "heikin": 2.69,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 7.442
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 126.808,
        "saikou": 10,
        "heikin": 5.29,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.879
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 161.948,
        "saikou": 9.8,
        "heikin": 3.56,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.916
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 140.118,
        "saikou": 9.91,
        "heikin": 7.89,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.627
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 114.808,
        "saikou": 10,
        "heikin": 6.38,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.917
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 126.908,
        "saikou": 10,
        "heikin": 4.04,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.305
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 98.908,
        "saikou": 10,
        "heikin": 5.68,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.93
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 112.161,
        "saikou": 9.7,
        "heikin": 5.75,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.86
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 124.918,
        "saikou": 9.4,
        "heikin": 4.09,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.357
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 111.918,
        "saikou": 9.7,
        "heikin": 4.56,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.819
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 152.918,
        "saikou": 9.8,
        "heikin": 3.69,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.066
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 71.968,
        "saikou": 9.2,
        "heikin": 7.81,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.243
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 114.968,
        "saikou": 8.9,
        "heikin": 5.19,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 6.548
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 112.968,
        "saikou": 9.1,
        "heikin": 4.41,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.643
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 173.682,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 6.271
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 155.968,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 6.61
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 175.968,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 6.033
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 81.558,
        "saikou": 2.32,
        "heikin": 1.48,
        "boshuAvg30d": 107.3,
        "heikinAvg30d": 4.54
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 83.394,
        "saikou": 5.73,
        "heikin": 3.1,
        "boshuAvg30d": 107.3,
        "heikinAvg30d": 4.828
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 83.394,
        "saikou": 4.99,
        "heikin": 3.61,
        "boshuAvg30d": 107.3,
        "heikinAvg30d": 5.162
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 85.354,
        "saikou": 4.72,
        "heikin": 2.78,
        "boshuAvg30d": 107.3,
        "heikinAvg30d": 4.994
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 85.354,
        "saikou": 4.53,
        "heikin": 2.6,
        "boshuAvg30d": 106.7,
        "heikinAvg30d": 4.539
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 85.55,
        "saikou": 3.28,
        "heikin": 3.04,
        "boshuAvg30d": 107.3,
        "heikinAvg30d": 4.546
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 85.814,
        "saikou": 2.1,
        "heikin": 1.5,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 4.068
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 87.314,
        "saikou": 1.82,
        "heikin": 1.32,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 3.885
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 87.314,
        "saikou": 2.32,
        "heikin": 1.46,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 4.001
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 87.314,
        "saikou": 2.02,
        "heikin": 1.26,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 4.266
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 83.514,
        "saikou": 2.1,
        "heikin": 1.55,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 4.075
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 85.414,
        "saikou": 1.77,
        "heikin": 1.75,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 3.818
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 109.318,
        "saikou": 3.43,
        "heikin": 1.96,
        "boshuAvg30d": 128.0,
        "heikinAvg30d": 3.961
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 107.849,
        "saikou": 3.32,
        "heikin": 2.05,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.8
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 107.319,
        "saikou": 3.86,
        "heikin": 2.29,
        "boshuAvg30d": 134.4,
        "heikinAvg30d": 4.096
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 95.284,
        "saikou": 7.53,
        "heikin": 4.42,
        "boshuAvg30d": 136.4,
        "heikinAvg30d": 4.332
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 111.35,
        "saikou": 5.37,
        "heikin": 3.63,
        "boshuAvg30d": 136.4,
        "heikinAvg30d": 4.147
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 107.854,
        "saikou": 8.15,
        "heikin": 4.43,
        "boshuAvg30d": 136.4,
        "heikinAvg30d": 4.511
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 109.562,
        "saikou": 7.22,
        "heikin": 4.04,
        "boshuAvg30d": 80.7,
        "heikinAvg30d": 4.288
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 108.835,
        "saikou": 7.33,
        "heikin": 4.09,
        "boshuAvg30d": 81.7,
        "heikinAvg30d": 4.4
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 107.407,
        "saikou": 7.33,
        "heikin": 4.29,
        "boshuAvg30d": 78.0,
        "heikinAvg30d": 4.82
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 75.653,
        "saikou": 9.47,
        "heikin": 6.04,
        "boshuAvg30d": 79.0,
        "heikinAvg30d": 4.701
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 79.608,
        "saikou": 7.33,
        "heikin": 5.46,
        "boshuAvg30d": 79.6,
        "heikinAvg30d": 4.857
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 71.036,
        "saikou": 7.33,
        "heikin": 4.77,
        "boshuAvg30d": 79.6,
        "heikinAvg30d": 4.938
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 69.04,
        "saikou": 7.37,
        "heikin": 5.22,
        "boshuAvg30d": 78.1,
        "heikinAvg30d": 5.281
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 69.04,
        "saikou": 7.03,
        "heikin": 4.92,
        "boshuAvg30d": 78.1,
        "heikinAvg30d": 5.167
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 71.136,
        "saikou": 6.86,
        "heikin": 5.13,
        "boshuAvg30d": 78.1,
        "heikinAvg30d": 4.864
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 69.236,
        "saikou": 6.38,
        "heikin": 4.66,
        "boshuAvg30d": 77.1,
        "heikinAvg30d": 4.949
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 95.606,
        "saikou": 4.94,
        "heikin": 3.23,
        "boshuAvg30d": 74.8,
        "heikinAvg30d": 4.883
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 112.74,
        "saikou": 4.03,
        "heikin": 3.13,
        "boshuAvg30d": 73.2,
        "heikinAvg30d": 4.038
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 125.31,
        "saikou": 4.01,
        "heikin": 2.6,
        "boshuAvg30d": 137.2,
        "heikinAvg30d": 3.512
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 123.546,
        "saikou": 4.11,
        "heikin": 2.6,
        "boshuAvg30d": 137.2,
        "heikinAvg30d": 3.49
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 125.346,
        "saikou": 4.01,
        "heikin": 2.67,
        "boshuAvg30d": 137.2,
        "heikinAvg30d": 3.47
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 90.108,
        "saikou": 4.01,
        "heikin": 2.42,
        "boshuAvg30d": 136.6,
        "heikinAvg30d": 3.112
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 93.605,
        "saikou": 4.11,
        "heikin": 2.61,
        "boshuAvg30d": 135.6,
        "heikinAvg30d": 3.284
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 72.407,
        "saikou": 4.11,
        "heikin": 2.19,
        "boshuAvg30d": 133.6,
        "heikinAvg30d": 3.14
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 81.574,
        "saikou": 4.11,
        "heikin": 2.41,
        "boshuAvg30d": 133.0,
        "heikinAvg30d": 3.05
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 80.074,
        "saikou": 4.03,
        "heikin": 2.23,
        "boshuAvg30d": 133.0,
        "heikinAvg30d": 2.959
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 81.574,
        "saikou": 4.02,
        "heikin": 2.41,
        "boshuAvg30d": 133.0,
        "heikinAvg30d": 3.047
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 81.574,
        "saikou": 4.02,
        "heikin": 2.36,
        "boshuAvg30d": 132.6,
        "heikinAvg30d": 3.114
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 107.359,
        "saikou": 4.01,
        "heikin": 2.41,
        "boshuAvg30d": 132.0,
        "heikinAvg30d": 3.267
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 105.363,
        "saikou": 3.91,
        "heikin": 2.12,
        "boshuAvg30d": 132.6,
        "heikinAvg30d": 3.284
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 95.518,
        "saikou": 3.9,
        "heikin": 1.7,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 2.592
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 82.948,
        "saikou": 3.9,
        "heikin": 2.12,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 3.194
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 72.748,
        "saikou": 1.62,
        "heikin": 1.42,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 3.167
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 72.784,
        "saikou": 4.31,
        "heikin": 4.28,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 4.092
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 70.848,
        "saikou": 1.69,
        "heikin": 1.4,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 4.46
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 69.484,
        "saikou": 4.56,
        "heikin": 4.53,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 5.292
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 357.253,
        "saikou": 1.93,
        "heikin": 0.73,
        "boshuAvg30d": 164.7,
        "heikinAvg30d": 0.881
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 409.986,
        "saikou": 1.48,
        "heikin": 0.69,
        "boshuAvg30d": 164.7,
        "heikinAvg30d": 0.895
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 478.389,
        "saikou": 1.04,
        "heikin": 0.37,
        "boshuAvg30d": 164.7,
        "heikinAvg30d": 0.823
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 481.601,
        "saikou": 1.66,
        "heikin": 0.8,
        "boshuAvg30d": 164.1,
        "heikinAvg30d": 0.777
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 493.473,
        "saikou": 1.5,
        "heikin": 0.69,
        "boshuAvg30d": 162.7,
        "heikinAvg30d": 0.716
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 508.942,
        "saikou": 1.84,
        "heikin": 0.9,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 0.837
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 465.369,
        "saikou": 1.64,
        "heikin": 0.6,
        "boshuAvg30d": 159.7,
        "heikinAvg30d": 0.783
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 568.348,
        "saikou": 0.9,
        "heikin": 0.49,
        "boshuAvg30d": 161.7,
        "heikinAvg30d": 0.856
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 568.487,
        "saikou": 0.59,
        "heikin": 0.38,
        "boshuAvg30d": 161.7,
        "heikinAvg30d": 0.791
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 611.033,
        "saikou": 0.46,
        "heikin": 0.34,
        "boshuAvg30d": 162.7,
        "heikinAvg30d": 0.882
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 547.493,
        "saikou": 2.65,
        "heikin": 0.47,
        "boshuAvg30d": 162.7,
        "heikinAvg30d": 0.842
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 552.281,
        "saikou": 0.39,
        "heikin": 0.2,
        "boshuAvg30d": 162.7,
        "heikinAvg30d": 0.92
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 479.438,
        "saikou": 2.27,
        "heikin": 0.97,
        "boshuAvg30d": 183.3,
        "heikinAvg30d": 1.293
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 450.095,
        "saikou": 1.59,
        "heikin": 0.78,
        "boshuAvg30d": 191.3,
        "heikinAvg30d": 1.682
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 509.524,
        "saikou": 2.32,
        "heikin": 0.87,
        "boshuAvg30d": 196.6,
        "heikinAvg30d": 1.871
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 572.58,
        "saikou": 2.15,
        "heikin": 1.27,
        "boshuAvg30d": 201.0,
        "heikinAvg30d": 1.743
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 472.657,
        "saikou": 2,
        "heikin": 1.12,
        "boshuAvg30d": 201.0,
        "heikinAvg30d": 1.34
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 500.186,
        "saikou": 2.57,
        "heikin": 1.15,
        "boshuAvg30d": 201.0,
        "heikinAvg30d": 1.706
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 149,
        "ouatsu": 482.817,
        "saikou": 2.89,
        "heikin": 1.59,
        "boshuAvg30d": 191.6,
        "heikinAvg30d": 1.444
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 153,
        "ouatsu": 539.584,
        "saikou": 3.27,
        "heikin": 2.18,
        "boshuAvg30d": 191.6,
        "heikinAvg30d": 1.382
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 153,
        "ouatsu": 687.436,
        "saikou": 2.94,
        "heikin": 1.81,
        "boshuAvg30d": 191.6,
        "heikinAvg30d": 1.285
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 152,
        "ouatsu": 655.913,
        "saikou": 2.37,
        "heikin": 1.73,
        "boshuAvg30d": 191.0,
        "heikinAvg30d": 1.298
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 144,
        "ouatsu": 520.336,
        "saikou": 2.67,
        "heikin": 1.69,
        "boshuAvg30d": 187.4,
        "heikinAvg30d": 1.269
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 145,
        "ouatsu": 652.867,
        "saikou": 2.76,
        "heikin": 1.8,
        "boshuAvg30d": 188.0,
        "heikinAvg30d": 1.379
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 145,
        "ouatsu": 616.579,
        "saikou": 3.06,
        "heikin": 1.42,
        "boshuAvg30d": 187.2,
        "heikinAvg30d": 0.852
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 145,
        "ouatsu": 601.981,
        "saikou": 2.84,
        "heikin": 1.69,
        "boshuAvg30d": 187.2,
        "heikinAvg30d": 0.813
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 145,
        "ouatsu": 610.784,
        "saikou": 2.52,
        "heikin": 1.59,
        "boshuAvg30d": 187.2,
        "heikinAvg30d": 1.234
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 144,
        "ouatsu": 627.496,
        "saikou": 2.89,
        "heikin": 1.61,
        "boshuAvg30d": 186.6,
        "heikinAvg30d": 1.265
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 144,
        "ouatsu": 439.404,
        "saikou": 2.92,
        "heikin": 1.7,
        "boshuAvg30d": 186.2,
        "heikinAvg30d": 1.185
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 144,
        "ouatsu": 650.295,
        "saikou": 2.74,
        "heikin": 1.86,
        "boshuAvg30d": 186.2,
        "heikinAvg30d": 1.373
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 145,
        "ouatsu": 545.856,
        "saikou": 2.09,
        "heikin": 1.14,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.154
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 143,
        "ouatsu": 577.718,
        "saikou": 1.89,
        "heikin": 0.9,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.177
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 143,
        "ouatsu": 462.914,
        "saikou": 1.54,
        "heikin": 0.78,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.201
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 143,
        "ouatsu": 486.22,
        "saikou": 1.69,
        "heikin": 0.88,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.315
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 143,
        "ouatsu": 474.573,
        "saikou": 1.24,
        "heikin": 0.65,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.263
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 143,
        "ouatsu": 457.601,
        "saikou": 1.13,
        "heikin": 0.63,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.247
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 546.548,
        "saikou": 2.42,
        "heikin": 1.09,
        "boshuAvg30d": 185.6,
        "heikinAvg30d": 1.032
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 570.617,
        "saikou": 2.24,
        "heikin": 1.05,
        "boshuAvg30d": 185.6,
        "heikinAvg30d": 1.043
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 452.312,
        "saikou": 2.91,
        "heikin": 1.21,
        "boshuAvg30d": 185.6,
        "heikinAvg30d": 0.959
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 505.546,
        "saikou": 1.84,
        "heikin": 0.97,
        "boshuAvg30d": 185.0,
        "heikinAvg30d": 0.93
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 513.111,
        "saikou": 2.36,
        "heikin": 1.08,
        "boshuAvg30d": 184.6,
        "heikinAvg30d": 0.959
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 385.294,
        "saikou": 1.58,
        "heikin": 0.78,
        "boshuAvg30d": 184.6,
        "heikinAvg30d": 0.949
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 490.297,
        "saikou": 2.14,
        "heikin": 1.05,
        "boshuAvg30d": 183.6,
        "heikinAvg30d": 0.785
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 490.076,
        "saikou": 2.51,
        "heikin": 1.23,
        "boshuAvg30d": 183.6,
        "heikinAvg30d": 0.973
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 492.298,
        "saikou": 2.14,
        "heikin": 0.87,
        "boshuAvg30d": 183.6,
        "heikinAvg30d": 0.963
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 567.533,
        "saikou": 2.19,
        "heikin": 0.84,
        "boshuAvg30d": 181.6,
        "heikinAvg30d": 0.993
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 651.686,
        "saikou": 1.88,
        "heikin": 0.86,
        "boshuAvg30d": 179.6,
        "heikinAvg30d": 1.076
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 681.609,
        "saikou": 1.34,
        "heikin": 0.56,
        "boshuAvg30d": 178.6,
        "heikinAvg30d": 1.065
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 152.21,
        "saikou": 5.1,
        "heikin": 1.72,
        "boshuAvg30d": 78.1,
        "heikinAvg30d": 1.886
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 156.349,
        "saikou": 5.1,
        "heikin": 1.73,
        "boshuAvg30d": 78.1,
        "heikinAvg30d": 1.585
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 165.149,
        "saikou": 5.15,
        "heikin": 2.06,
        "boshuAvg30d": 78.1,
        "heikinAvg30d": 1.654
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 161.568,
        "saikou": 5.1,
        "heikin": 1.97,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 1.658
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 148.1,
        "saikou": 5.15,
        "heikin": 1.96,
        "boshuAvg30d": 77.1,
        "heikinAvg30d": 1.704
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 156.024,
        "saikou": 5.98,
        "heikin": 1.99,
        "boshuAvg30d": 76.7,
        "heikinAvg30d": 1.708
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 218.491,
        "saikou": 5.98,
        "heikin": 2.86,
        "boshuAvg30d": 75.1,
        "heikinAvg30d": 1.681
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 210.979,
        "saikou": 5.98,
        "heikin": 2.82,
        "boshuAvg30d": 75.1,
        "heikinAvg30d": 1.685
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 235.47,
        "saikou": 4,
        "heikin": 1.89,
        "boshuAvg30d": 75.1,
        "heikinAvg30d": 1.61
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 230.059,
        "saikou": 4,
        "heikin": 2.41,
        "boshuAvg30d": 75.1,
        "heikinAvg30d": 1.616
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 231.681,
        "saikou": 4,
        "heikin": 1.75,
        "boshuAvg30d": 75.1,
        "heikinAvg30d": 1.513
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 198.465,
        "saikou": 2.9,
        "heikin": 1.2,
        "boshuAvg30d": 75.1,
        "heikinAvg30d": 1.575
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 205.625,
        "saikou": 3.7,
        "heikin": 1.62,
        "boshuAvg30d": 85.1,
        "heikinAvg30d": 1.844
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 196.031,
        "saikou": 5.15,
        "heikin": 1.69,
        "boshuAvg30d": 89.5,
        "heikinAvg30d": 2.212
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 194.103,
        "saikou": 5.1,
        "heikin": 2.5,
        "boshuAvg30d": 92.5,
        "heikinAvg30d": 2.395
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 190.604,
        "saikou": 4.67,
        "heikin": 2.09,
        "boshuAvg30d": 94.5,
        "heikinAvg30d": 2.255
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 221.808,
        "saikou": 5.15,
        "heikin": 1.5,
        "boshuAvg30d": 94.5,
        "heikinAvg30d": 2.274
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 217.907,
        "saikou": 5.49,
        "heikin": 2.47,
        "boshuAvg30d": 94.5,
        "heikinAvg30d": 2.401
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 214.231,
        "saikou": 5.15,
        "heikin": 2.23,
        "boshuAvg30d": 99.5,
        "heikinAvg30d": 2.254
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 218.229,
        "saikou": 3.53,
        "heikin": 2.63,
        "boshuAvg30d": 99.5,
        "heikinAvg30d": 3.249
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 212.382,
        "saikou": 9.47,
        "heikin": 3.42,
        "boshuAvg30d": 100.1,
        "heikinAvg30d": 3.585
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 214.418,
        "saikou": 9.47,
        "heikin": 3.51,
        "boshuAvg30d": 99.5,
        "heikinAvg30d": 3.542
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 210.368,
        "saikou": 9.47,
        "heikin": 3.57,
        "boshuAvg30d": 99.1,
        "heikinAvg30d": 3.179
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 212.448,
        "saikou": 9.47,
        "heikin": 3.57,
        "boshuAvg30d": 98.1,
        "heikinAvg30d": 3.212
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 204.376,
        "saikou": 5.15,
        "heikin": 3.1,
        "boshuAvg30d": 94.1,
        "heikinAvg30d": 3.421
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 208.275,
        "saikou": 5.15,
        "heikin": 3.03,
        "boshuAvg30d": 94.1,
        "heikinAvg30d": 3.404
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 208.266,
        "saikou": 5.15,
        "heikin": 2.73,
        "boshuAvg30d": 94.1,
        "heikinAvg30d": 2.569
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 208.266,
        "saikou": 5.15,
        "heikin": 2.5,
        "boshuAvg30d": 93.5,
        "heikinAvg30d": 2.577
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 168.494,
        "saikou": 5.15,
        "heikin": 2.35,
        "boshuAvg30d": 93.5,
        "heikinAvg30d": 2.714
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 187.412,
        "saikou": 5.15,
        "heikin": 2.4,
        "boshuAvg30d": 93.5,
        "heikinAvg30d": 2.83
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 169.532,
        "saikou": 5.15,
        "heikin": 2.44,
        "boshuAvg30d": 92.1,
        "heikinAvg30d": 2.9
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 240.948,
        "saikou": 5.15,
        "heikin": 2.68,
        "boshuAvg30d": 92.1,
        "heikinAvg30d": 2.793
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 262.834,
        "saikou": 5.15,
        "heikin": 3.36,
        "boshuAvg30d": 92.1,
        "heikinAvg30d": 2.949
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 275.121,
        "saikou": 6.44,
        "heikin": 3.07,
        "boshuAvg30d": 91.1,
        "heikinAvg30d": 3.502
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 287.909,
        "saikou": 6.44,
        "heikin": 2.82,
        "boshuAvg30d": 91.1,
        "heikinAvg30d": 3.448
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 282.019,
        "saikou": 6.44,
        "heikin": 2.74,
        "boshuAvg30d": 90.7,
        "heikinAvg30d": 2.853
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 289.814,
        "saikou": 6.44,
        "heikin": 2.71,
        "boshuAvg30d": 89.3,
        "heikinAvg30d": 3.173
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 291.714,
        "saikou": 6.44,
        "heikin": 2.81,
        "boshuAvg30d": 88.7,
        "heikinAvg30d": 3.134
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 273.263,
        "saikou": 9.47,
        "heikin": 1.9,
        "boshuAvg30d": 89.3,
        "heikinAvg30d": 2.327
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 283.772,
        "saikou": 5.15,
        "heikin": 1.62,
        "boshuAvg30d": 89.3,
        "heikinAvg30d": 2.352
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 279.826,
        "saikou": 5.15,
        "heikin": 1.47,
        "boshuAvg30d": 89.3,
        "heikinAvg30d": 2.266
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 283.899,
        "saikou": 3.05,
        "heikin": 1.22,
        "boshuAvg30d": 89.3,
        "heikinAvg30d": 2.147
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 312.385,
        "saikou": 2.73,
        "heikin": 1.1,
        "boshuAvg30d": 90.7,
        "heikinAvg30d": 2.011
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 310.386,
        "saikou": 1.01,
        "heikin": 0.85,
        "boshuAvg30d": 90.7,
        "heikinAvg30d": 2.319
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 311.877,
        "saikou": 3.68,
        "heikin": 1.31,
        "boshuAvg30d": 90.7,
        "heikinAvg30d": 2.323
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 309.878,
        "saikou": 2.57,
        "heikin": 1.18,
        "boshuAvg30d": 89.3,
        "heikinAvg30d": 2.038
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 236.027,
        "saikou": 3.68,
        "heikin": 1.45,
        "boshuAvg30d": 87.7,
        "heikinAvg30d": 2.034
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 221.469,
        "saikou": 4.8,
        "heikin": 2,
        "boshuAvg30d": 84.7,
        "heikinAvg30d": 1.824
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 8.95,
        "heikin": 6.44,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.726
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 8.25,
        "heikin": 6.37,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.509
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 7.35,
        "heikin": 0.82,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.242
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 8.45,
        "heikin": 0.91,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.796
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 8.25,
        "boshuAvg30d": 59.4,
        "heikinAvg30d": 4.169
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 8.25,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.312
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 5.416
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 5.478
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.312
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.781
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.308
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.489
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 6.1,
        "heikin": 6.1,
        "boshuAvg30d": 64.4,
        "heikinAvg30d": 4.433
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 7.6,
        "heikin": 7.6,
        "boshuAvg30d": 65.4,
        "heikinAvg30d": 4.822
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 5.1,
        "heikin": 5.1,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.085
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 7,
        "boshuAvg30d": 67.4,
        "heikinAvg30d": 4.516
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 44.868,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 67.4,
        "heikinAvg30d": 5.725
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 38.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 67.4,
        "heikinAvg30d": 4.905
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.064
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.133
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 96.898,
        "saikou": 9.99,
        "heikin": 4.01,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.41
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 85.602,
        "saikou": 9.99,
        "heikin": 3.89,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 4.924
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 96.898,
        "saikou": 3.41,
        "heikin": 3.26,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.453
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 4.717
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.58,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 2.918
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.58,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 3.408
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 96.898,
        "saikou": 9.99,
        "heikin": 5.15,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.531
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 96.898,
        "saikou": 9.99,
        "heikin": 6.18,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.994
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 96.898,
        "saikou": 9.99,
        "heikin": 6.69,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 6.751
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 96.898,
        "saikou": 9.99,
        "heikin": 2.43,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 6.891
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.51,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 7.067
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 7.313
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 6.785
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 6.012
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 8.25,
        "heikin": 0.69,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 6.315
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 7.75,
        "heikin": 0.91,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 5.988
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 7.45,
        "heikin": 0.92,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.877
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.49,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.893
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 30.896,
        "saikou": 7.5,
        "heikin": 0.91,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.461
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 60.632,
        "saikou": 6.95,
        "heikin": 0.6,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 6.758
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 0.62,
        "heikin": 0.52,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.208
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 57.02,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 5.256
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 4.753
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 96.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 4.358
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 96.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 5.683
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 96.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 65.4,
        "heikinAvg30d": 5.075
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 47.64,
        "saikou": 1.32,
        "heikin": 1.16,
        "boshuAvg30d": 65.4,
        "heikinAvg30d": 4.694
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 32.606,
        "saikou": 3.25,
        "heikin": 0.6,
        "boshuAvg30d": 64.4,
        "heikinAvg30d": 3.155
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 174.407,
        "saikou": 7.4,
        "heikin": 2.4,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 2.953
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 180.273,
        "saikou": 8.28,
        "heikin": 3.57,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 2.714
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 162.331,
        "saikou": 8.48,
        "heikin": 3.17,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 2.776
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 160.305,
        "saikou": 8.28,
        "heikin": 3.03,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 2.517
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 176.287,
        "saikou": 8.2,
        "heikin": 3.59,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 2.969
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 137.065,
        "saikou": 8.2,
        "heikin": 4.49,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 3.489
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 131.324,
        "saikou": 6.5,
        "heikin": 2.93,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 3.834
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 131.324,
        "saikou": 7.5,
        "heikin": 4.23,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 4.07
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 131.324,
        "saikou": 2.19,
        "heikin": 2.19,
        "boshuAvg30d": 262.4,
        "heikinAvg30d": 3.609
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 131.324,
        "saikou": 4.48,
        "heikin": 2.6,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 3.172
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 131.324,
        "saikou": 2,
        "heikin": 2,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 3.084
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 131.324,
        "saikou": 3.41,
        "heikin": 2.28,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 2.952
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 132.798,
        "saikou": 3.8,
        "heikin": 2.39,
        "boshuAvg30d": 273.0,
        "heikinAvg30d": 3.193
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 131.324,
        "saikou": 8.48,
        "heikin": 4,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 3.434
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 131.324,
        "saikou": 7.4,
        "heikin": 4.09,
        "boshuAvg30d": 281.4,
        "heikinAvg30d": 4.026
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 131.324,
        "saikou": 7.4,
        "heikin": 4.08,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 3.98
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 131.324,
        "saikou": 5.22,
        "heikin": 2.78,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 4.223
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 131.324,
        "saikou": 6.9,
        "heikin": 3.03,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 4.603
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 131.324,
        "saikou": 4.66,
        "heikin": 2.13,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.509
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 131.324,
        "saikou": 4,
        "heikin": 2.35,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.653
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 148.953,
        "saikou": 8.78,
        "heikin": 4.67,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.592
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 148.953,
        "saikou": 9.99,
        "heikin": 4.99,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 4.455
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 150.938,
        "saikou": 8.48,
        "heikin": 4.71,
        "boshuAvg30d": 283.6,
        "heikinAvg30d": 4.303
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 149.068,
        "saikou": 9.99,
        "heikin": 5,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 3.834
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 147.07,
        "saikou": 9.99,
        "heikin": 4.9,
        "boshuAvg30d": 282.6,
        "heikinAvg30d": 3.493
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 150.938,
        "saikou": 9.99,
        "heikin": 5.02,
        "boshuAvg30d": 282.6,
        "heikinAvg30d": 3.617
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 150.938,
        "saikou": 9.99,
        "heikin": 4.94,
        "boshuAvg30d": 282.6,
        "heikinAvg30d": 4.32
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 150.938,
        "saikou": 9.99,
        "heikin": 4.93,
        "boshuAvg30d": 282.6,
        "heikinAvg30d": 5.677
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 150.938,
        "saikou": 9.99,
        "heikin": 5.16,
        "boshuAvg30d": 282.6,
        "heikinAvg30d": 6.046
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 150.938,
        "saikou": 9.99,
        "heikin": 5.18,
        "boshuAvg30d": 282.6,
        "heikinAvg30d": 6.092
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 129.641,
        "saikou": 9.99,
        "heikin": 5.78,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 5.609
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 149.255,
        "saikou": 7.45,
        "heikin": 3.17,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 5.779
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 131.324,
        "saikou": 3,
        "heikin": 2.24,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 4.986
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 133.814,
        "saikou": 10,
        "heikin": 5.22,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 4.721
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 133.814,
        "saikou": 10,
        "heikin": 4.85,
        "boshuAvg30d": 281.4,
        "heikinAvg30d": 5.008
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 133.814,
        "saikou": 10,
        "heikin": 4.99,
        "boshuAvg30d": 280.4,
        "heikinAvg30d": 5.331
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 131.854,
        "saikou": 10,
        "heikin": 4.93,
        "boshuAvg30d": 279.6,
        "heikinAvg30d": 5.358
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 131.854,
        "saikou": 10,
        "heikin": 5.59,
        "boshuAvg30d": 279.6,
        "heikinAvg30d": 5.68
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 133.814,
        "saikou": 10,
        "heikin": 5.58,
        "boshuAvg30d": 279.6,
        "heikinAvg30d": 5.88
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 133.814,
        "saikou": 10,
        "heikin": 4.88,
        "boshuAvg30d": 278.6,
        "heikinAvg30d": 5.843
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 131.829,
        "saikou": 10,
        "heikin": 3.39,
        "boshuAvg30d": 278.2,
        "heikinAvg30d": 5.732
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 131.829,
        "saikou": 10,
        "heikin": 3.21,
        "boshuAvg30d": 278.6,
        "heikinAvg30d": 4.105
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 133.814,
        "saikou": 10,
        "heikin": 3.23,
        "boshuAvg30d": 278.6,
        "heikinAvg30d": 3.946
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 133.814,
        "saikou": 10,
        "heikin": 2.67,
        "boshuAvg30d": 278.6,
        "heikinAvg30d": 4.021
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 131.324,
        "saikou": 2.82,
        "heikin": 2.21,
        "boshuAvg30d": 278.6,
        "heikinAvg30d": 4.164
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 125.851,
        "saikou": 2,
        "heikin": 2,
        "boshuAvg30d": 276.6,
        "heikinAvg30d": 3.997
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 145.465,
        "saikou": 3.99,
        "heikin": 2.36,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 3.483
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 96.042,
        "saikou": 9.99,
        "heikin": 4.2,
        "boshuAvg30d": 272.4,
        "heikinAvg30d": 3.27
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 173.937,
        "saikou": 2.29,
        "heikin": 1.58,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.173
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 173.937,
        "saikou": 1.99,
        "heikin": 1.41,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.052
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 175.557,
        "saikou": 1.5,
        "heikin": 1.14,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.0
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 177.547,
        "saikou": 1.27,
        "heikin": 1.13,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.782
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 177.547,
        "saikou": 1.55,
        "heikin": 1.36,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.8
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 177.547,
        "saikou": 2.29,
        "heikin": 1.48,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.096
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 198.389,
        "saikou": 2.29,
        "heikin": 1.27,
        "boshuAvg30d": 112.4,
        "heikinAvg30d": 2.357
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 185.662,
        "saikou": 2.29,
        "heikin": 1.41,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.844
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 185.662,
        "saikou": 2.29,
        "heikin": 1.36,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.621
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 185.662,
        "saikou": 2.29,
        "heikin": 1.41,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.967
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 185.662,
        "saikou": 2.29,
        "heikin": 1.37,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.338
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 185.662,
        "saikou": 2.29,
        "heikin": 1.41,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.277
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 182.792,
        "saikou": 2.69,
        "heikin": 1.61,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.3
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 182.792,
        "saikou": 2.69,
        "heikin": 1.43,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.462
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 182.792,
        "saikou": 2.9,
        "heikin": 1.87,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 3.934
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 182.792,
        "saikou": 3.22,
        "heikin": 1.99,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 3.653
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 182.792,
        "saikou": 3.03,
        "heikin": 1.66,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 4.083
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 182.792,
        "saikou": 3.01,
        "heikin": 1.64,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 3.352
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 205.121,
        "saikou": 3.2,
        "heikin": 1.51,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 2.948
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 205.121,
        "saikou": 3.4,
        "heikin": 1.44,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 2.798
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 203.221,
        "saikou": 2.29,
        "heikin": 1.58,
        "boshuAvg30d": 122.4,
        "heikinAvg30d": 2.726
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 179.355,
        "saikou": 2.29,
        "heikin": 1.48,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.454
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 181.255,
        "saikou": 2.29,
        "heikin": 1.39,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.515
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 181.255,
        "saikou": 2.29,
        "heikin": 1.39,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.374
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 167.307,
        "saikou": 2.29,
        "heikin": 1.27,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 2.02
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 177.297,
        "saikou": 2.29,
        "heikin": 1.27,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 2.047
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 181.255,
        "saikou": 2.29,
        "heikin": 1.36,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 2.39
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 181.255,
        "saikou": 2.29,
        "heikin": 1.37,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 2.467
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 181.255,
        "saikou": 2.29,
        "heikin": 1.4,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 2.507
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 205.121,
        "saikou": 2.29,
        "heikin": 1.54,
        "boshuAvg30d": 120.0,
        "heikinAvg30d": 2.821
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 205.121,
        "saikou": 2.29,
        "heikin": 1.53,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 3.355
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 192.394,
        "saikou": 3,
        "heikin": 1.64,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.009
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 192.394,
        "saikou": 3.8,
        "heikin": 1.59,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.311
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 168.528,
        "saikou": 4.61,
        "heikin": 1.84,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.617
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 168.528,
        "saikou": 4.04,
        "heikin": 1.54,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.682
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 168.528,
        "saikou": 3.5,
        "heikin": 1.63,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.661
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 169.408,
        "saikou": 5,
        "heikin": 2.14,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.933
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 169.408,
        "saikou": 5,
        "heikin": 2.05,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.69
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 169.408,
        "saikou": 4.28,
        "heikin": 1.98,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.497
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 171.398,
        "saikou": 3.3,
        "heikin": 1.68,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.272
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 195.264,
        "saikou": 3.3,
        "heikin": 1.93,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 4.468
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 195.264,
        "saikou": 3.31,
        "heikin": 1.79,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 4.431
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 185.662,
        "saikou": 2.69,
        "heikin": 1.56,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 3.861
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 185.662,
        "saikou": 2.29,
        "heikin": 1.45,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 3.404
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 185.662,
        "saikou": 3.27,
        "heikin": 1.52,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 3.51
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 198.389,
        "saikou": 2.29,
        "heikin": 1.39,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 3.113
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 196.769,
        "saikou": 3.9,
        "heikin": 1.84,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 3.096
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 198.389,
        "saikou": 3.27,
        "heikin": 1.72,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.469
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 110.343,
        "saikou": 1.7,
        "heikin": 1.18,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.869
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 110.343,
        "saikou": 1.7,
        "heikin": 1.22,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.783
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 110.343,
        "saikou": 1.7,
        "heikin": 0.85,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.771
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 0.85,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.773
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 136.526,
        "saikou": 1.6,
        "heikin": 0.49,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.826
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 141.326,
        "saikou": 1.7,
        "heikin": 1.03,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.805
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.826
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 126.783,
        "saikou": 1.7,
        "heikin": 1.05,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.792
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.841
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.865
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.883
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.897
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 107.326,
        "saikou": 1.7,
        "heikin": 1.29,
        "boshuAvg30d": 43.8,
        "heikinAvg30d": 1.049
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 107.326,
        "saikou": 1.7,
        "heikin": 1.28,
        "boshuAvg30d": 44.8,
        "heikinAvg30d": 1.079
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 107.326,
        "saikou": 1.7,
        "heikin": 1.29,
        "boshuAvg30d": 45.2,
        "heikinAvg30d": 1.061
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 107.326,
        "saikou": 2.4,
        "heikin": 1.32,
        "boshuAvg30d": 46.2,
        "heikinAvg30d": 1.041
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 107.326,
        "saikou": 1.7,
        "heikin": 1.29,
        "boshuAvg30d": 46.2,
        "heikinAvg30d": 1.077
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 107.326,
        "saikou": 3.4,
        "heikin": 1.35,
        "boshuAvg30d": 46.2,
        "heikinAvg30d": 1.002
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 107.326,
        "saikou": 1.7,
        "heikin": 1.28,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 0.977
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 107.326,
        "saikou": 2.15,
        "heikin": 1.32,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 0.971
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 107.326,
        "saikou": 1.6,
        "heikin": 1.39,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 0.884
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 1.39,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 0.927
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.39,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 0.949
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.24,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 0.935
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 125.043,
        "saikou": 1.6,
        "heikin": 1.24,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 0.958
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 125.043,
        "saikou": 1.6,
        "heikin": 1.1,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 0.98
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 0.933
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 1.41,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 0.893
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 107.326,
        "saikou": 1.6,
        "heikin": 0.83,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 0.938
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 107.326,
        "saikou": 1.6,
        "heikin": 0.78,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 0.977
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 107.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 44.8,
        "heikinAvg30d": 1.084
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 107.326,
        "saikou": 1.72,
        "heikin": 1.29,
        "boshuAvg30d": 44.8,
        "heikinAvg30d": 1.1
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 107.326,
        "saikou": 3.15,
        "heikin": 1.38,
        "boshuAvg30d": 44.8,
        "heikinAvg30d": 1.216
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 107.326,
        "saikou": 3.68,
        "heikin": 1.59,
        "boshuAvg30d": 44.2,
        "heikinAvg30d": 1.244
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 107.326,
        "saikou": 4.1,
        "heikin": 1.47,
        "boshuAvg30d": 43.8,
        "heikinAvg30d": 1.258
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 105.343,
        "saikou": 3.4,
        "heikin": 1.52,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 1.231
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 77.343,
        "saikou": 3.4,
        "heikin": 1.93,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 1.259
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 76.343,
        "saikou": 3.19,
        "heikin": 1.92,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 1.223
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 76.343,
        "saikou": 3.8,
        "heikin": 1.97,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 1.184
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 76.343,
        "saikou": 3.8,
        "heikin": 1.97,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 1.22
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 104.343,
        "saikou": 3.19,
        "heikin": 1.51,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 1.166
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 105.343,
        "saikou": 2.7,
        "heikin": 1.42,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 1.232
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 139.343,
        "saikou": 1.7,
        "heikin": 1.09,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 1.079
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 139.343,
        "saikou": 1.7,
        "heikin": 1.09,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 1.035
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 113.326,
        "saikou": 1.7,
        "heikin": 1.26,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 0.999
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 1.23,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 0.96
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 108.526,
        "saikou": 3.34,
        "heikin": 1.44,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 0.999
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 0.89,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 1.004
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 200.692,
        "saikou": 6.8,
        "heikin": 4.41,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.557
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 202.61,
        "saikou": 6.38,
        "heikin": 4.15,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.513
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 204.592,
        "saikou": 6.08,
        "heikin": 3.94,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.521
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 212.527,
        "saikou": 5.97,
        "heikin": 3.85,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.463
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 214.517,
        "saikou": 6.14,
        "heikin": 3.98,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.319
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 218.386,
        "saikou": 6.02,
        "heikin": 3.91,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 3.607
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 244.999,
        "saikou": 5.35,
        "heikin": 3.42,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.401
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 237.197,
        "saikou": 5.35,
        "heikin": 3.44,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.419
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 244.999,
        "saikou": 5.35,
        "heikin": 3.43,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.44
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 247.919,
        "saikou": 5.35,
        "heikin": 3.44,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.521
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 246.019,
        "saikou": 5.35,
        "heikin": 3.44,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.684
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 246.03,
        "saikou": 5.5,
        "heikin": 3.54,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.956
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 244.713,
        "saikou": 6.08,
        "heikin": 3.85,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 4.287
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 246.602,
        "saikou": 6.57,
        "heikin": 4.16,
        "boshuAvg30d": 168.4,
        "heikinAvg30d": 4.55
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 242.642,
        "saikou": 6.74,
        "heikin": 4.24,
        "boshuAvg30d": 169.4,
        "heikinAvg30d": 4.403
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 238.77,
        "saikou": 6.74,
        "heikin": 4.25,
        "boshuAvg30d": 170.4,
        "heikinAvg30d": 4.246
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 240.754,
        "saikou": 6.64,
        "heikin": 4.16,
        "boshuAvg30d": 170.4,
        "heikinAvg30d": 4.382
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 242.643,
        "saikou": 6.45,
        "heikin": 4.04,
        "boshuAvg30d": 170.4,
        "heikinAvg30d": 4.366
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 232.764,
        "saikou": 5.97,
        "heikin": 3.79,
        "boshuAvg30d": 174.0,
        "heikinAvg30d": 4.195
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 232.764,
        "saikou": 5.33,
        "heikin": 3.44,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 4.188
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 209.025,
        "saikou": 5.23,
        "heikin": 3.51,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 4.488
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 203.076,
        "saikou": 2.1,
        "heikin": 1.71,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 3.968
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 172.419,
        "saikou": 1.92,
        "heikin": 1.5,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 3.538
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 172.335,
        "saikou": 1.94,
        "heikin": 1.29,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 3.212
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 167.357,
        "saikou": 1.58,
        "heikin": 1.22,
        "boshuAvg30d": 176.6,
        "heikinAvg30d": 3.133
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 170.412,
        "saikou": 1.58,
        "heikin": 1.25,
        "boshuAvg30d": 176.6,
        "heikinAvg30d": 3.117
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 196.043,
        "saikou": 1.75,
        "heikin": 1.26,
        "boshuAvg30d": 176.6,
        "heikinAvg30d": 3.765
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 215.897,
        "saikou": 3.54,
        "heikin": 2.32,
        "boshuAvg30d": 175.6,
        "heikinAvg30d": 4.42
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 230.097,
        "saikou": 6.25,
        "heikin": 3.97,
        "boshuAvg30d": 175.6,
        "heikinAvg30d": 4.258
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 228.121,
        "saikou": 6.06,
        "heikin": 3.91,
        "boshuAvg30d": 173.6,
        "heikinAvg30d": 4.756
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 229.011,
        "saikou": 6.57,
        "heikin": 4.42,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.886
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 229.127,
        "saikou": 6.79,
        "heikin": 4.45,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 5.383
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 242.656,
        "saikou": 6.64,
        "heikin": 4.43,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 5.457
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 222.816,
        "saikou": 6.63,
        "heikin": 4.39,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 6.039
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 222.726,
        "saikou": 6.91,
        "heikin": 4.64,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 6.121
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 194.448,
        "saikou": 7.01,
        "heikin": 4.57,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 6.005
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 195.433,
        "saikou": 7.01,
        "heikin": 4.58,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 6.136
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 210.259,
        "saikou": 6.96,
        "heikin": 4.71,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 6.043
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 210.259,
        "saikou": 6.98,
        "heikin": 4.72,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 6.075
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 207.805,
        "saikou": 6.8,
        "heikin": 4.38,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.811
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 232.223,
        "saikou": 6.8,
        "heikin": 4.33,
        "boshuAvg30d": 166.6,
        "heikinAvg30d": 5.576
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 226.462,
        "saikou": 6.8,
        "heikin": 4.33,
        "boshuAvg30d": 166.6,
        "heikinAvg30d": 5.516
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 226.108,
        "saikou": 6.7,
        "heikin": 4.28,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.451
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 220.452,
        "saikou": 6.27,
        "heikin": 4.01,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.23
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 228.375,
        "saikou": 6.45,
        "heikin": 4.08,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.747
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 235.424,
        "saikou": 6.08,
        "heikin": 3.85,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 4.375
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 224.497,
        "saikou": 6.33,
        "heikin": 4,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 4.048
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 229.444,
        "saikou": 4.28,
        "heikin": 2.73,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 3.701
      }
    ]
  }
};
