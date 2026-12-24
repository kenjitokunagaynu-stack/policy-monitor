// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/24〜2026/12/23）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-24",
  "fetchedAt": "2026-12-24",
  "avgWindowLabel": "過去30日平均（2026/11/24〜2026/12/23）",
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
      "ouatsu": 1435.25,
      "saikou": 10,
      "heikin": 2.07,
      "boshuAvg30d": 1035.8,
      "heikinAvg30d": 2.314
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1556.178,
      "saikou": 9.91,
      "heikin": 2.47,
      "boshuAvg30d": 1035.8,
      "heikinAvg30d": 2.375
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1541.299,
      "saikou": 10,
      "heikin": 2.15,
      "boshuAvg30d": 1035.8,
      "heikinAvg30d": 2.215
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1734.462,
      "saikou": 10,
      "heikin": 2.56,
      "boshuAvg30d": 1034.8,
      "heikinAvg30d": 2.271
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1720.273,
      "saikou": 10,
      "heikin": 2.64,
      "boshuAvg30d": 1029.6,
      "heikinAvg30d": 2.288
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 982,
      "ouatsu": 1636.813,
      "saikou": 9.7,
      "heikin": 2.21,
      "boshuAvg30d": 1029.2,
      "heikinAvg30d": 2.379
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1672.477,
      "saikou": 9.91,
      "heikin": 2.58,
      "boshuAvg30d": 1033.7,
      "heikinAvg30d": 2.491
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1575.729,
      "saikou": 10,
      "heikin": 2.6,
      "boshuAvg30d": 1036.2,
      "heikinAvg30d": 2.554
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1638.204,
      "saikou": 9.7,
      "heikin": 2.21,
      "boshuAvg30d": 1036.9,
      "heikinAvg30d": 2.497
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 1672.153,
      "saikou": 9.91,
      "heikin": 2.56,
      "boshuAvg30d": 1038.9,
      "heikinAvg30d": 2.474
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 1734.271,
      "saikou": 10,
      "heikin": 2.12,
      "boshuAvg30d": 1038.9,
      "heikinAvg30d": 2.479
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1751.329,
      "saikou": 9.91,
      "heikin": 2.51,
      "boshuAvg30d": 1038.9,
      "heikinAvg30d": 2.526
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1964.899,
      "saikou": 10,
      "heikin": 2.16,
      "boshuAvg30d": 1099.5,
      "heikinAvg30d": 2.598
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 1933.964,
      "saikou": 10,
      "heikin": 2.54,
      "boshuAvg30d": 1122.9,
      "heikinAvg30d": 2.911
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 2108.776,
      "saikou": 10,
      "heikin": 2.99,
      "boshuAvg30d": 1143.4,
      "heikinAvg30d": 3.073
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 2108.591,
      "saikou": 10,
      "heikin": 2.43,
      "boshuAvg30d": 1157.6,
      "heikinAvg30d": 3.057
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 2098.666,
      "saikou": 9.91,
      "heikin": 2.82,
      "boshuAvg30d": 1157.6,
      "heikinAvg30d": 2.931
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1953.815,
      "saikou": 9.7,
      "heikin": 2.55,
      "boshuAvg30d": 1157.6,
      "heikinAvg30d": 2.993
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1030,
      "ouatsu": 2079.119,
      "saikou": 10,
      "heikin": 2.41,
      "boshuAvg30d": 1101.5,
      "heikinAvg30d": 2.834
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1035,
      "ouatsu": 2193.239,
      "saikou": 9.7,
      "heikin": 2.31,
      "boshuAvg30d": 1106.6,
      "heikinAvg30d": 2.902
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1041,
      "ouatsu": 1918.844,
      "saikou": 9.7,
      "heikin": 2.52,
      "boshuAvg30d": 1106.4,
      "heikinAvg30d": 2.894
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1042,
      "ouatsu": 1970.451,
      "saikou": 9.6,
      "heikin": 2.06,
      "boshuAvg30d": 1108.1,
      "heikinAvg30d": 2.809
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1038,
      "ouatsu": 1843.599,
      "saikou": 9.7,
      "heikin": 2.37,
      "boshuAvg30d": 1103.5,
      "heikinAvg30d": 2.745
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1038,
      "ouatsu": 1781.061,
      "saikou": 9.99,
      "heikin": 2.36,
      "boshuAvg30d": 1103.5,
      "heikinAvg30d": 2.675
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1027,
      "ouatsu": 1774.147,
      "saikou": 7.03,
      "heikin": 1.64,
      "boshuAvg30d": 1093.5,
      "heikinAvg30d": 2.401
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1027,
      "ouatsu": 1774.385,
      "saikou": 7.13,
      "heikin": 1.65,
      "boshuAvg30d": 1093.5,
      "heikinAvg30d": 2.461
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1027,
      "ouatsu": 1699.475,
      "saikou": 10,
      "heikin": 2.05,
      "boshuAvg30d": 1093.5,
      "heikinAvg30d": 2.657
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1021,
      "ouatsu": 1830.641,
      "saikou": 10,
      "heikin": 2.31,
      "boshuAvg30d": 1088.0,
      "heikinAvg30d": 2.88
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1020,
      "ouatsu": 1662.76,
      "saikou": 10,
      "heikin": 2.39,
      "boshuAvg30d": 1084.1,
      "heikinAvg30d": 2.865
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1016,
      "ouatsu": 1608.312,
      "saikou": 10,
      "heikin": 2.64,
      "boshuAvg30d": 1079.7,
      "heikinAvg30d": 3.05
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1087,
      "ouatsu": 1649.262,
      "saikou": 10,
      "heikin": 2.57,
      "boshuAvg30d": 1142.1,
      "heikinAvg30d": 3.078
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1088,
      "ouatsu": 1517.218,
      "saikou": 10,
      "heikin": 2.98,
      "boshuAvg30d": 1142.8,
      "heikinAvg30d": 3.276
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1089,
      "ouatsu": 1532.962,
      "saikou": 10,
      "heikin": 3.19,
      "boshuAvg30d": 1143.6,
      "heikinAvg30d": 3.386
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1085,
      "ouatsu": 1616.361,
      "saikou": 10,
      "heikin": 3.99,
      "boshuAvg30d": 1140.1,
      "heikinAvg30d": 3.512
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1083,
      "ouatsu": 1456.206,
      "saikou": 10,
      "heikin": 3.43,
      "boshuAvg30d": 1137.1,
      "heikinAvg30d": 3.512
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1078,
      "ouatsu": 1495.622,
      "saikou": 9.91,
      "heikin": 3.32,
      "boshuAvg30d": 1132.1,
      "heikinAvg30d": 3.504
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1362.535,
      "saikou": 10,
      "heikin": 3.67,
      "boshuAvg30d": 1128.5,
      "heikinAvg30d": 3.463
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1387.487,
      "saikou": 9.6,
      "heikin": 3.45,
      "boshuAvg30d": 1127.8,
      "heikinAvg30d": 3.404
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1620.348,
      "saikou": 9.91,
      "heikin": 3.2,
      "boshuAvg30d": 1128.5,
      "heikinAvg30d": 3.25
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1508.334,
      "saikou": 9.91,
      "heikin": 3.15,
      "boshuAvg30d": 1125.8,
      "heikinAvg30d": 3.153
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1586.706,
      "saikou": 9.7,
      "heikin": 2.53,
      "boshuAvg30d": 1121.8,
      "heikinAvg30d": 3.12
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1067,
      "ouatsu": 1412.044,
      "saikou": 10,
      "heikin": 2.75,
      "boshuAvg30d": 1120.6,
      "heikinAvg30d": 2.973
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 977,
      "ouatsu": 1543.418,
      "saikou": 10,
      "heikin": 2.62,
      "boshuAvg30d": 1030.8,
      "heikinAvg30d": 2.876
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 978,
      "ouatsu": 1451.566,
      "saikou": 9,
      "heikin": 2.56,
      "boshuAvg30d": 1032.3,
      "heikinAvg30d": 3.003
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 978,
      "ouatsu": 1514.41,
      "saikou": 7.89,
      "heikin": 2.33,
      "boshuAvg30d": 1032.1,
      "heikinAvg30d": 2.942
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 969,
      "ouatsu": 1599.049,
      "saikou": 7.89,
      "heikin": 2.13,
      "boshuAvg30d": 1023.5,
      "heikinAvg30d": 2.621
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 959,
      "ouatsu": 1467.999,
      "saikou": 9.6,
      "heikin": 2.34,
      "boshuAvg30d": 1014.0,
      "heikinAvg30d": 2.685
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 951,
      "ouatsu": 1526.673,
      "saikou": 9.5,
      "heikin": 2.22,
      "boshuAvg30d": 1006.0,
      "heikinAvg30d": 2.437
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
        "ouatsu": 32.408,
        "saikou": 10,
        "heikin": 9.2,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 5.763
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 148.718,
        "saikou": 9.91,
        "heikin": 9.25,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.326
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 70.508,
        "saikou": 10,
        "heikin": 7.15,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 5.861
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 110.708,
        "saikou": 10,
        "heikin": 9.25,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.545
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 150.708,
        "saikou": 10,
        "heikin": 9.33,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.413
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 102.948,
        "saikou": 9.7,
        "heikin": 7.03,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.436
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 148.718,
        "saikou": 9.91,
        "heikin": 9.24,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 7.311
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 150.708,
        "saikou": 10,
        "heikin": 9.3,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 6.978
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 119.428,
        "saikou": 9.7,
        "heikin": 6.57,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 7.003
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 148.718,
        "saikou": 9.91,
        "heikin": 9.23,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 7.295
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 121.418,
        "saikou": 10,
        "heikin": 6.91,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 7.212
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 148.718,
        "saikou": 9.91,
        "heikin": 9.29,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 7.008
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 123.488,
        "saikou": 10,
        "heikin": 6.84,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 6.84
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 123.488,
        "saikou": 10,
        "heikin": 6.89,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 7.288
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 150.708,
        "saikou": 10,
        "heikin": 9.25,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 7.046
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 116.768,
        "saikou": 10,
        "heikin": 6.9,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 7.854
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 148.718,
        "saikou": 9.91,
        "heikin": 9.13,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 6.97
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 110.518,
        "saikou": 9.7,
        "heikin": 6.85,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 6.674
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 148.718,
        "saikou": 9.91,
        "heikin": 8.84,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 6.689
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 109.518,
        "saikou": 9.7,
        "heikin": 6.81,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.496
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 110.918,
        "saikou": 9.7,
        "heikin": 5.91,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.38
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 159,
        "saikou": 9.6,
        "heikin": 2.99,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 6.332
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 150.968,
        "saikou": 9.7,
        "heikin": 3.2,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 6.514
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 152.918,
        "saikou": 9.1,
        "heikin": 2,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 6.534
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 118.032,
        "saikou": 6.2,
        "heikin": 2.41,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 4.961
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 110.9,
        "saikou": 4.2,
        "heikin": 1.92,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 5.247
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 161.432,
        "saikou": 8.9,
        "heikin": 1.49,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 6.026
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 148.368,
        "saikou": 6.89,
        "heikin": 2.06,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.185
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 124.5,
        "saikou": 7.34,
        "heikin": 2.92,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.692
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 66.5,
        "saikou": 8.4,
        "heikin": 6.14,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.007
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 91.5,
        "saikou": 9,
        "heikin": 5.98,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.3
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 49.648,
        "saikou": 9.7,
        "heikin": 6.56,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 7.565
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 78.718,
        "saikou": 9.91,
        "heikin": 9.63,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.08
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 80.708,
        "saikou": 10,
        "heikin": 9.67,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.162
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 94.588,
        "saikou": 10,
        "heikin": 6.79,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.856
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 118.718,
        "saikou": 9.91,
        "heikin": 9.13,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.082
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 92.498,
        "saikou": 9.6,
        "heikin": 6.35,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.298
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 122.498,
        "saikou": 9.6,
        "heikin": 6.45,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.175
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 148.718,
        "saikou": 9.91,
        "heikin": 9.07,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.934
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 148.718,
        "saikou": 9.91,
        "heikin": 8.98,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.588
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 109.518,
        "saikou": 9.7,
        "heikin": 6.6,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.942
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 100.418,
        "saikou": 9.4,
        "heikin": 6.66,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.462
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 110.098,
        "saikou": 9.3,
        "heikin": 6.32,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.598
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 98.468,
        "saikou": 9,
        "heikin": 6.3,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.961
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 98.468,
        "saikou": 7.89,
        "heikin": 5.87,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.976
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 107.6,
        "saikou": 7.89,
        "heikin": 5.63,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.149
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 96.5,
        "saikou": 9.6,
        "heikin": 6.72,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 6.918
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 98.468,
        "saikou": 9.5,
        "heikin": 6.61,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.221
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 109.426,
        "saikou": 3.2,
        "heikin": 1.67,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.204
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 109.426,
        "saikou": 3.38,
        "heikin": 1.79,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.52
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 109.426,
        "saikou": 3.41,
        "heikin": 2,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.814
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 109.387,
        "saikou": 3.41,
        "heikin": 1.77,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.557
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 131.386,
        "saikou": 5.26,
        "heikin": 2.51,
        "boshuAvg30d": 111.6,
        "heikinAvg30d": 4.153
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 131.386,
        "saikou": 5.25,
        "heikin": 3.31,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.223
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 133.186,
        "saikou": 5.25,
        "heikin": 2.78,
        "boshuAvg30d": 119.9,
        "heikinAvg30d": 3.925
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 133.186,
        "saikou": 5.25,
        "heikin": 2.54,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 3.821
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 133.186,
        "saikou": 5.19,
        "heikin": 2.47,
        "boshuAvg30d": 119.9,
        "heikinAvg30d": 3.855
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 129.356,
        "saikou": 5.16,
        "heikin": 2.58,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 4.134
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 131.286,
        "saikou": 5.09,
        "heikin": 2.48,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 3.946
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 131.536,
        "saikou": 4.76,
        "heikin": 2.2,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 3.742
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 155.386,
        "saikou": 4.27,
        "heikin": 2.46,
        "boshuAvg30d": 127.2,
        "heikinAvg30d": 3.825
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 151.521,
        "saikou": 6.69,
        "heikin": 3.59,
        "boshuAvg30d": 130.2,
        "heikinAvg30d": 3.705
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 157.335,
        "saikou": 5.07,
        "heikin": 2.42,
        "boshuAvg30d": 133.4,
        "heikinAvg30d": 3.953
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 146.565,
        "saikou": 4.5,
        "heikin": 2.29,
        "boshuAvg30d": 135.4,
        "heikinAvg30d": 4.155
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 157.17,
        "saikou": 6.59,
        "heikin": 3.09,
        "boshuAvg30d": 135.4,
        "heikinAvg30d": 3.926
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 159.135,
        "saikou": 4.97,
        "heikin": 2.45,
        "boshuAvg30d": 135.4,
        "heikinAvg30d": 4.08
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 161.131,
        "saikou": 2.71,
        "heikin": 1.81,
        "boshuAvg30d": 71.0,
        "heikinAvg30d": 3.926
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 137.131,
        "saikou": 5.18,
        "heikin": 3.12,
        "boshuAvg30d": 72.0,
        "heikinAvg30d": 4.071
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 98.71,
        "saikou": 2.75,
        "heikin": 2.15,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.424
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 90.603,
        "saikou": 3.09,
        "heikin": 2.43,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 4.345
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 93.484,
        "saikou": 4.72,
        "heikin": 2.7,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 4.362
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 73.336,
        "saikou": 6.12,
        "heikin": 4.31,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 4.467
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 71.536,
        "saikou": 7.03,
        "heikin": 5.08,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.868
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 77.464,
        "saikou": 7.13,
        "heikin": 4.98,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.798
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 88.032,
        "saikou": 6.78,
        "heikin": 5.09,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.565
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 79.114,
        "saikou": 6.13,
        "heikin": 3.89,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 4.638
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 95.629,
        "saikou": 3.51,
        "heikin": 2.62,
        "boshuAvg30d": 65.5,
        "heikinAvg30d": 4.597
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 98.801,
        "saikou": 3.29,
        "heikin": 2.89,
        "boshuAvg30d": 63.8,
        "heikinAvg30d": 3.9
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 115.331,
        "saikou": 2.43,
        "heikin": 1.9,
        "boshuAvg30d": 136.7,
        "heikinAvg30d": 3.47
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 139.218,
        "saikou": 3.33,
        "heikin": 2.07,
        "boshuAvg30d": 136.7,
        "heikinAvg30d": 3.633
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 139.218,
        "saikou": 4.05,
        "heikin": 2.27,
        "boshuAvg30d": 136.7,
        "heikinAvg30d": 3.466
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 99.831,
        "saikou": 6.1,
        "heikin": 3.56,
        "boshuAvg30d": 135.9,
        "heikinAvg30d": 3.273
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 105.83,
        "saikou": 4.41,
        "heikin": 2.48,
        "boshuAvg30d": 134.9,
        "heikinAvg30d": 3.422
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 85.129,
        "saikou": 2.07,
        "heikin": 1.7,
        "boshuAvg30d": 132.9,
        "heikinAvg30d": 3.191
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 81.747,
        "saikou": 2.14,
        "heikin": 1.89,
        "boshuAvg30d": 132.2,
        "heikinAvg30d": 3.355
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 84.747,
        "saikou": 3.24,
        "heikin": 2.14,
        "boshuAvg30d": 132.2,
        "heikinAvg30d": 3.165
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 83.397,
        "saikou": 1.95,
        "heikin": 1.82,
        "boshuAvg30d": 132.2,
        "heikinAvg30d": 3.203
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 84.747,
        "saikou": 2.55,
        "heikin": 1.79,
        "boshuAvg30d": 131.9,
        "heikinAvg30d": 3.319
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 112.53,
        "saikou": 2.43,
        "heikin": 1.86,
        "boshuAvg30d": 131.2,
        "heikinAvg30d": 3.3
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 112.53,
        "saikou": 3.19,
        "heikin": 1.61,
        "boshuAvg30d": 131.9,
        "heikinAvg30d": 3.266
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 115.135,
        "saikou": 2.28,
        "heikin": 1.45,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 2.384
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 102.535,
        "saikou": 3.14,
        "heikin": 1.86,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 3.272
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 98.636,
        "saikou": 2.47,
        "heikin": 1.74,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 3.044
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 98.835,
        "saikou": 3.14,
        "heikin": 2.11,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 3.928
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 72.935,
        "saikou": 1.47,
        "heikin": 1.35,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 4.124
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 76.635,
        "saikou": 1.64,
        "heikin": 1.46,
        "boshuAvg30d": 39.9,
        "heikinAvg30d": 4.818
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 315.031,
        "saikou": 1.18,
        "heikin": 0.76,
        "boshuAvg30d": 161.2,
        "heikinAvg30d": 0.863
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 296.903,
        "saikou": 1.27,
        "heikin": 0.78,
        "boshuAvg30d": 161.2,
        "heikinAvg30d": 0.843
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 382.159,
        "saikou": 1.7,
        "heikin": 0.52,
        "boshuAvg30d": 161.2,
        "heikinAvg30d": 0.779
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 499.524,
        "saikou": 1.52,
        "heikin": 0.94,
        "boshuAvg30d": 160.4,
        "heikinAvg30d": 0.764
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 452.826,
        "saikou": 1.52,
        "heikin": 0.85,
        "boshuAvg30d": 159.2,
        "heikinAvg30d": 0.713
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 448.509,
        "saikou": 1.51,
        "heikin": 0.51,
        "boshuAvg30d": 158.0,
        "heikinAvg30d": 0.77
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 351.608,
        "saikou": 1.55,
        "heikin": 0.75,
        "boshuAvg30d": 155.7,
        "heikinAvg30d": 0.719
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 284.937,
        "saikou": 1.43,
        "heikin": 0.69,
        "boshuAvg30d": 157.7,
        "heikinAvg30d": 0.814
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 304.956,
        "saikou": 1.41,
        "heikin": 0.69,
        "boshuAvg30d": 157.7,
        "heikinAvg30d": 0.761
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 342.463,
        "saikou": 1.48,
        "heikin": 0.74,
        "boshuAvg30d": 158.7,
        "heikinAvg30d": 0.733
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 414.71,
        "saikou": 1.62,
        "heikin": 0.75,
        "boshuAvg30d": 158.7,
        "heikinAvg30d": 0.719
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 477.458,
        "saikou": 1.75,
        "heikin": 0.78,
        "boshuAvg30d": 158.7,
        "heikinAvg30d": 0.811
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 491.456,
        "saikou": 0.9,
        "heikin": 0.54,
        "boshuAvg30d": 179.4,
        "heikinAvg30d": 1.153
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 511.242,
        "saikou": 1.75,
        "heikin": 1.02,
        "boshuAvg30d": 187.4,
        "heikinAvg30d": 1.452
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 605.035,
        "saikou": 1.87,
        "heikin": 1.26,
        "boshuAvg30d": 192.9,
        "heikinAvg30d": 1.671
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 668.058,
        "saikou": 1.59,
        "heikin": 0.87,
        "boshuAvg30d": 197.1,
        "heikinAvg30d": 1.636
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 615.031,
        "saikou": 1.62,
        "heikin": 0.81,
        "boshuAvg30d": 197.1,
        "heikinAvg30d": 1.233
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 555.88,
        "saikou": 1.99,
        "heikin": 1.14,
        "boshuAvg30d": 197.1,
        "heikinAvg30d": 1.52
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 589.469,
        "saikou": 1.67,
        "heikin": 0.91,
        "boshuAvg30d": 188.4,
        "heikinAvg30d": 1.399
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 670.415,
        "saikou": 0.92,
        "heikin": 0.46,
        "boshuAvg30d": 188.6,
        "heikinAvg30d": 1.361
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 573.003,
        "saikou": 1.12,
        "heikin": 0.84,
        "boshuAvg30d": 188.6,
        "heikinAvg30d": 1.261
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 631.215,
        "saikou": 1.18,
        "heikin": 0.63,
        "boshuAvg30d": 187.8,
        "heikinAvg30d": 1.341
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 599.043,
        "saikou": 1.08,
        "heikin": 0.76,
        "boshuAvg30d": 183.9,
        "heikinAvg30d": 1.29
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 561.845,
        "saikou": 1.03,
        "heikin": 0.74,
        "boshuAvg30d": 184.7,
        "heikinAvg30d": 1.375
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 632.135,
        "saikou": 1.38,
        "heikin": 1.02,
        "boshuAvg30d": 184.2,
        "heikinAvg30d": 0.945
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 633.215,
        "saikou": 1.38,
        "heikin": 1.01,
        "boshuAvg30d": 184.2,
        "heikinAvg30d": 0.956
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 551.375,
        "saikou": 1.43,
        "heikin": 0.91,
        "boshuAvg30d": 184.2,
        "heikinAvg30d": 1.296
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 623.262,
        "saikou": 1.56,
        "heikin": 1.05,
        "boshuAvg30d": 183.4,
        "heikinAvg30d": 1.361
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 520.198,
        "saikou": 1.59,
        "heikin": 0.64,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.175
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 531.301,
        "saikou": 1.4,
        "heikin": 1,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.293
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 549.309,
        "saikou": 1.94,
        "heikin": 1.08,
        "boshuAvg30d": 182.0,
        "heikinAvg30d": 1.173
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 412.104,
        "saikou": 2.35,
        "heikin": 1.04,
        "boshuAvg30d": 182.0,
        "heikinAvg30d": 1.212
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 415.966,
        "saikou": 4.74,
        "heikin": 1.76,
        "boshuAvg30d": 182.0,
        "heikinAvg30d": 1.149
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 557.544,
        "saikou": 6.42,
        "heikin": 3.49,
        "boshuAvg30d": 182.0,
        "heikinAvg30d": 1.267
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 400.171,
        "saikou": 4.06,
        "heikin": 1.98,
        "boshuAvg30d": 181.0,
        "heikinAvg30d": 1.316
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 437.319,
        "saikou": 3.55,
        "heikin": 1.75,
        "boshuAvg30d": 181.0,
        "heikinAvg30d": 1.31
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 483.999,
        "saikou": 3.14,
        "heikin": 1.67,
        "boshuAvg30d": 181.9,
        "heikinAvg30d": 1.183
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 466.755,
        "saikou": 3.02,
        "heikin": 1.56,
        "boshuAvg30d": 181.9,
        "heikinAvg30d": 1.175
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 497.467,
        "saikou": 3.04,
        "heikin": 1.17,
        "boshuAvg30d": 181.9,
        "heikinAvg30d": 1.095
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 393.339,
        "saikou": 1.57,
        "heikin": 0.95,
        "boshuAvg30d": 181.1,
        "heikinAvg30d": 0.983
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 428.529,
        "saikou": 1.31,
        "heikin": 0.66,
        "boshuAvg30d": 180.9,
        "heikinAvg30d": 0.955
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 370.497,
        "saikou": 1.3,
        "heikin": 0.8,
        "boshuAvg30d": 180.4,
        "heikinAvg30d": 0.851
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 282.877,
        "saikou": 1.81,
        "heikin": 0.99,
        "boshuAvg30d": 179.4,
        "heikinAvg30d": 0.751
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 346.467,
        "saikou": 1.88,
        "heikin": 1.07,
        "boshuAvg30d": 179.4,
        "heikinAvg30d": 1.25
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 304.607,
        "saikou": 1.24,
        "heikin": 0.56,
        "boshuAvg30d": 179.4,
        "heikinAvg30d": 1.076
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 331.118,
        "saikou": 1.97,
        "heikin": 0.95,
        "boshuAvg30d": 177.4,
        "heikinAvg30d": 0.96
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 236.742,
        "saikou": 2.3,
        "heikin": 0.89,
        "boshuAvg30d": 175.4,
        "heikinAvg30d": 1.027
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 344.15,
        "saikou": 4,
        "heikin": 0.56,
        "boshuAvg30d": 174.4,
        "heikinAvg30d": 0.92
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 320.402,
        "saikou": 2.51,
        "heikin": 1.42,
        "boshuAvg30d": 72.1,
        "heikinAvg30d": 1.869
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 320.246,
        "saikou": 2.58,
        "heikin": 1.63,
        "boshuAvg30d": 72.1,
        "heikinAvg30d": 1.617
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 322.236,
        "saikou": 2.63,
        "heikin": 1.9,
        "boshuAvg30d": 72.1,
        "heikinAvg30d": 1.709
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 324.209,
        "saikou": 2.9,
        "heikin": 1.79,
        "boshuAvg30d": 71.9,
        "heikinAvg30d": 1.647
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 320.309,
        "saikou": 3.98,
        "heikin": 1.76,
        "boshuAvg30d": 71.1,
        "heikinAvg30d": 1.678
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 320.591,
        "saikou": 3.98,
        "heikin": 1.72,
        "boshuAvg30d": 70.9,
        "heikinAvg30d": 1.663
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 373.853,
        "saikou": 2.27,
        "heikin": 1.55,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 1.629
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 356.165,
        "saikou": 2.46,
        "heikin": 1.53,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 1.641
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 385.61,
        "saikou": 2.56,
        "heikin": 1.47,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 1.548
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 351.697,
        "saikou": 2.25,
        "heikin": 1.38,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 1.587
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 350.613,
        "saikou": 2.52,
        "heikin": 1.19,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 1.442
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 309.257,
        "saikou": 3.55,
        "heikin": 0.84,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 1.458
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 487.861,
        "saikou": 3.04,
        "heikin": 1.35,
        "boshuAvg30d": 79.1,
        "heikinAvg30d": 1.73
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 441.281,
        "saikou": 4.15,
        "heikin": 1.9,
        "boshuAvg30d": 83.4,
        "heikinAvg30d": 2.152
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 465.446,
        "saikou": 3.1,
        "heikin": 1.59,
        "boshuAvg30d": 86.4,
        "heikinAvg30d": 2.417
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 484.552,
        "saikou": 2.92,
        "heikin": 1.46,
        "boshuAvg30d": 88.4,
        "heikinAvg30d": 2.209
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 448.936,
        "saikou": 4.24,
        "heikin": 1.8,
        "boshuAvg30d": 88.4,
        "heikinAvg30d": 2.244
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 441.653,
        "saikou": 4.49,
        "heikin": 2.06,
        "boshuAvg30d": 88.4,
        "heikinAvg30d": 2.483
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 480.957,
        "saikou": 3.38,
        "heikin": 1.95,
        "boshuAvg30d": 93.4,
        "heikinAvg30d": 2.292
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 502.018,
        "saikou": 4.09,
        "heikin": 2.1,
        "boshuAvg30d": 93.4,
        "heikinAvg30d": 3.0
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 425.932,
        "saikou": 5.96,
        "heikin": 2.64,
        "boshuAvg30d": 94.1,
        "heikinAvg30d": 3.376
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 416.168,
        "saikou": 9.39,
        "heikin": 2.69,
        "boshuAvg30d": 93.4,
        "heikinAvg30d": 3.323
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 314.33,
        "saikou": 9.39,
        "heikin": 3.22,
        "boshuAvg30d": 93.1,
        "heikinAvg30d": 3.082
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 320.162,
        "saikou": 9.69,
        "heikin": 3.79,
        "boshuAvg30d": 92.1,
        "heikinAvg30d": 2.987
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 218.348,
        "saikou": 3.1,
        "heikin": 1.81,
        "boshuAvg30d": 88.1,
        "heikinAvg30d": 3.047
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 220.384,
        "saikou": 3,
        "heikin": 1.76,
        "boshuAvg30d": 88.1,
        "heikinAvg30d": 3.022
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 242.618,
        "saikou": 9.39,
        "heikin": 1.96,
        "boshuAvg30d": 88.1,
        "heikinAvg30d": 2.451
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 274.275,
        "saikou": 9.39,
        "heikin": 2.08,
        "boshuAvg30d": 87.4,
        "heikinAvg30d": 2.453
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 233.039,
        "saikou": 9.39,
        "heikin": 2.44,
        "boshuAvg30d": 87.4,
        "heikinAvg30d": 2.564
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 256.847,
        "saikou": 9.39,
        "heikin": 2.46,
        "boshuAvg30d": 87.4,
        "heikinAvg30d": 2.674
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 240.458,
        "saikou": 9.39,
        "heikin": 3.08,
        "boshuAvg30d": 86.1,
        "heikinAvg30d": 2.704
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 256.728,
        "saikou": 9.39,
        "heikin": 3.54,
        "boshuAvg30d": 86.1,
        "heikinAvg30d": 2.606
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 257.557,
        "saikou": 9.39,
        "heikin": 2.12,
        "boshuAvg30d": 86.1,
        "heikinAvg30d": 2.837
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 262.859,
        "saikou": 9.39,
        "heikin": 2.13,
        "boshuAvg30d": 85.1,
        "heikinAvg30d": 3.297
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 270.801,
        "saikou": 9.39,
        "heikin": 1.98,
        "boshuAvg30d": 85.1,
        "heikinAvg30d": 3.202
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 288.754,
        "saikou": 4.3,
        "heikin": 1.7,
        "boshuAvg30d": 84.9,
        "heikinAvg30d": 2.683
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 155.885,
        "saikou": 9.39,
        "heikin": 3.43,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 3.058
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 155.885,
        "saikou": 9.39,
        "heikin": 3.38,
        "boshuAvg30d": 82.9,
        "heikinAvg30d": 3.036
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 305.295,
        "saikou": 5.02,
        "heikin": 2.37,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 2.214
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 305.232,
        "saikou": 5.15,
        "heikin": 2.54,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 2.254
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 305.248,
        "saikou": 3.58,
        "heikin": 2.35,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 2.153
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 165.998,
        "saikou": 9.39,
        "heikin": 2.12,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 1.995
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 317.154,
        "saikou": 3.55,
        "heikin": 2.25,
        "boshuAvg30d": 84.9,
        "heikinAvg30d": 1.887
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 192.814,
        "saikou": 3.55,
        "heikin": 1.43,
        "boshuAvg30d": 84.9,
        "heikinAvg30d": 2.07
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 297.333,
        "saikou": 3.55,
        "heikin": 2.18,
        "boshuAvg30d": 84.9,
        "heikinAvg30d": 2.176
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 319.142,
        "saikou": 2.84,
        "heikin": 1.95,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 1.88
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 309.652,
        "saikou": 3.26,
        "heikin": 2.14,
        "boshuAvg30d": 81.9,
        "heikinAvg30d": 1.961
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 299.968,
        "saikou": 3,
        "heikin": 2.07,
        "boshuAvg30d": 78.9,
        "heikinAvg30d": 1.808
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.166
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.142
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.506
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.107
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 59.2,
        "heikinAvg30d": 3.464
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.765
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 4.254
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 4.443
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.564
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.665
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.258
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.421
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.2,
        "heikinAvg30d": 3.814
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.2,
        "heikinAvg30d": 4.459
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 28.898,
        "saikou": 7.22,
        "heikin": 7.22,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.321
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 28.898,
        "saikou": 7.22,
        "heikin": 7.22,
        "boshuAvg30d": 67.2,
        "heikinAvg30d": 4.717
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 18.674,
        "saikou": 6.96,
        "heikin": 6.96,
        "boshuAvg30d": 67.2,
        "heikinAvg30d": 4.834
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6.35,
        "heikin": 6.35,
        "boshuAvg30d": 67.2,
        "heikinAvg30d": 5.023
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 5.177
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.516
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 8.25,
        "heikin": 7.92,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.891
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 8.25,
        "heikin": 8.05,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.284
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.762
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 31.937,
        "saikou": 9.99,
        "heikin": 1.39,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 3.972
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 66.937,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 2.147
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 66.937,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 2.647
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 10,
        "heikin": 8.92,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.876
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 10,
        "heikin": 9.4,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 5.447
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 10,
        "heikin": 9.52,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 6.091
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 10,
        "heikin": 9.96,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 6.107
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 10,
        "heikin": 9.96,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 6.505
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 4.939,
        "saikou": 10,
        "heikin": 9,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 6.733
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 4.939,
        "saikou": 10,
        "heikin": 8.06,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.764
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 4.939,
        "saikou": 10,
        "heikin": 8.98,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.709
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.623
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.431
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 1.9,
        "saikou": 7.15,
        "heikin": 7.15,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.629
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 1.9,
        "saikou": 7.15,
        "heikin": 7.15,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.63
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.001
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 6.15,
        "heikin": 6.15,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 6.109
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.337
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 1.9,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 5.084
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 1.9,
        "saikou": 7.35,
        "heikin": 7.35,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 4.586
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 1.9,
        "saikou": 6.2,
        "heikin": 6.2,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 3.736
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 4.664
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.2,
        "heikinAvg30d": 3.952
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.2,
        "heikinAvg30d": 3.707
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 31.652,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 64.2,
        "heikinAvg30d": 2.403
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 163.342,
        "saikou": 2.27,
        "heikin": 1.1,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 2.85
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 183.32,
        "saikou": 2.3,
        "heikin": 1.13,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 2.847
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 163.342,
        "saikou": 2.5,
        "heikin": 1.2,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 2.904
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 183.29,
        "saikou": 3,
        "heikin": 1.13,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 2.617
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 183.29,
        "saikou": 3.32,
        "heikin": 1.33,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 2.917
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 144.068,
        "saikou": 3.23,
        "heikin": 1.66,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 3.464
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 136.367,
        "saikou": 2.27,
        "heikin": 1.07,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 3.599
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 136.367,
        "saikou": 2.27,
        "heikin": 1.57,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 3.87
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 136.367,
        "saikou": 2.8,
        "heikin": 1.84,
        "boshuAvg30d": 264.7,
        "heikinAvg30d": 3.452
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 136.367,
        "saikou": 3,
        "heikin": 1.88,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 3.005
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 134.408,
        "saikou": 2.38,
        "heikin": 1.64,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 3.025
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 130.522,
        "saikou": 5,
        "heikin": 2.1,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 2.856
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 132.481,
        "saikou": 2.65,
        "heikin": 1.81,
        "boshuAvg30d": 275.5,
        "heikinAvg30d": 3.047
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 136.367,
        "saikou": 4.04,
        "heikin": 1.79,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 3.576
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 116.755,
        "saikou": 2.43,
        "heikin": 2.24,
        "boshuAvg30d": 283.7,
        "heikinAvg30d": 3.656
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 116.755,
        "saikou": 2.8,
        "heikin": 2.26,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 3.579
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 116.755,
        "saikou": 2.27,
        "heikin": 2.1,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 3.701
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 136.367,
        "saikou": 6.34,
        "heikin": 2.89,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 4.261
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 138.877,
        "saikou": 10,
        "heikin": 1.86,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 3.894
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 136.367,
        "saikou": 4.67,
        "heikin": 1.86,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 4.142
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 116.74,
        "saikou": 7.78,
        "heikin": 5.04,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 4.15
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 116.74,
        "saikou": 7.78,
        "heikin": 4.9,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 3.966
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 118.725,
        "saikou": 8.01,
        "heikin": 5,
        "boshuAvg30d": 286.3,
        "heikinAvg30d": 3.878
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 118.725,
        "saikou": 8.21,
        "heikin": 4.86,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 3.423
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 114.729,
        "saikou": 3.98,
        "heikin": 2.57,
        "boshuAvg30d": 285.3,
        "heikinAvg30d": 3.231
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 118.725,
        "saikou": 6.77,
        "heikin": 2.88,
        "boshuAvg30d": 285.3,
        "heikinAvg30d": 3.374
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 118.725,
        "saikou": 8.21,
        "heikin": 5.11,
        "boshuAvg30d": 285.3,
        "heikinAvg30d": 3.91
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 118.725,
        "saikou": 8.21,
        "heikin": 4.84,
        "boshuAvg30d": 285.3,
        "heikinAvg30d": 5.283
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 118.725,
        "saikou": 8.21,
        "heikin": 4.88,
        "boshuAvg30d": 285.3,
        "heikinAvg30d": 5.45
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 118.725,
        "saikou": 9.99,
        "heikin": 5.12,
        "boshuAvg30d": 285.3,
        "heikinAvg30d": 5.485
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 118.725,
        "saikou": 7.4,
        "heikin": 4.74,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 5.328
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 118.725,
        "saikou": 7.46,
        "heikin": 4.76,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 5.338
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 138.339,
        "saikou": 7.43,
        "heikin": 4.16,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 4.479
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 118.725,
        "saikou": 7.43,
        "heikin": 4.61,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 4.551
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 118.725,
        "saikou": 7.4,
        "heikin": 4.01,
        "boshuAvg30d": 283.7,
        "heikinAvg30d": 4.743
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 138.337,
        "saikou": 7.2,
        "heikin": 3.13,
        "boshuAvg30d": 282.7,
        "heikinAvg30d": 5.045
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 138.337,
        "saikou": 7.4,
        "heikin": 4.27,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 5.24
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 138.337,
        "saikou": 7.4,
        "heikin": 4.3,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 5.58
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 140.297,
        "saikou": 5.07,
        "heikin": 2.51,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 5.739
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 140.297,
        "saikou": 7,
        "heikin": 2.94,
        "boshuAvg30d": 281.3,
        "heikinAvg30d": 5.771
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 138.312,
        "saikou": 5,
        "heikin": 2.07,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 5.594
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 143.312,
        "saikou": 10,
        "heikin": 4.02,
        "boshuAvg30d": 281.3,
        "heikinAvg30d": 3.934
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 182.009,
        "saikou": 10,
        "heikin": 2.8,
        "boshuAvg30d": 281.3,
        "heikinAvg30d": 3.702
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 179.519,
        "saikou": 7.4,
        "heikin": 3.09,
        "boshuAvg30d": 281.3,
        "heikinAvg30d": 3.721
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 179.519,
        "saikou": 3.4,
        "heikin": 1.37,
        "boshuAvg30d": 281.3,
        "heikinAvg30d": 3.778
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 175.729,
        "saikou": 2.01,
        "heikin": 1.11,
        "boshuAvg30d": 279.3,
        "heikinAvg30d": 3.53
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 179.519,
        "saikou": 3.2,
        "heikin": 1.49,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 3.045
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 114.897,
        "saikou": 3.1,
        "heikin": 2.25,
        "boshuAvg30d": 274.7,
        "heikinAvg30d": 2.918
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 150.612,
        "saikou": 2.29,
        "heikin": 1.8,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.07
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 150.612,
        "saikou": 2.57,
        "heikin": 1.85,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.969
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 150.612,
        "saikou": 2.29,
        "heikin": 1.82,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.86
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 154.402,
        "saikou": 2.9,
        "heikin": 2,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.636
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 152.602,
        "saikou": 3.9,
        "heikin": 2,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.674
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 154.402,
        "saikou": 2.29,
        "heikin": 1.63,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.053
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 175.244,
        "saikou": 2.29,
        "heikin": 1.76,
        "boshuAvg30d": 112.6,
        "heikinAvg30d": 2.017
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 175.244,
        "saikou": 2.29,
        "heikin": 1.84,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.474
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 175.244,
        "saikou": 2.29,
        "heikin": 1.85,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.306
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 175.244,
        "saikou": 2.29,
        "heikin": 1.9,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.659
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 173.374,
        "saikou": 2.29,
        "heikin": 1.64,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.934
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 173.374,
        "saikou": 2.29,
        "heikin": 1.68,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.89
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 178.172,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.98
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 178.172,
        "saikou": 2.5,
        "heikin": 2,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.142
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 178.172,
        "saikou": 2.35,
        "heikin": 2.05,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 3.58
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 178.172,
        "saikou": 2.35,
        "heikin": 2.05,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.334
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 178.172,
        "saikou": 2.96,
        "heikin": 2.05,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.744
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 178.172,
        "saikou": 2.29,
        "heikin": 2.03,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.18
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 180.984,
        "saikou": 1.99,
        "heikin": 1.35,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.709
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 193.711,
        "saikou": 2.52,
        "heikin": 1.58,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 2.522
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 181.294,
        "saikou": 1.99,
        "heikin": 1.14,
        "boshuAvg30d": 122.6,
        "heikinAvg30d": 2.444
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 159.416,
        "saikou": 1.75,
        "heikin": 1.11,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.214
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 159.416,
        "saikou": 1.63,
        "heikin": 1.12,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.321
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 159.416,
        "saikou": 1.59,
        "heikin": 1.22,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.12
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 159.416,
        "saikou": 2.29,
        "heikin": 1.3,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 1.79
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 159.416,
        "saikou": 2.29,
        "heikin": 1.31,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 1.897
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 159.416,
        "saikou": 2.29,
        "heikin": 1.45,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 2.099
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 159.416,
        "saikou": 2.29,
        "heikin": 1.43,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 2.235
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 159.416,
        "saikou": 1.56,
        "heikin": 1.12,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.288
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 182.445,
        "saikou": 1.82,
        "heikin": 1.42,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 2.569
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 191.214,
        "saikou": 2.29,
        "heikin": 1.58,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.004
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 191.214,
        "saikou": 5.27,
        "heikin": 2.56,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.492
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 181.515,
        "saikou": 2.53,
        "heikin": 1.37,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.67
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 163.929,
        "saikou": 2.53,
        "heikin": 1.72,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 4.078
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 159.248,
        "saikou": 8.56,
        "heikin": 3.8,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 4.046
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 159.248,
        "saikou": 7.4,
        "heikin": 3.4,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 4.084
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 153.359,
        "saikou": 8.07,
        "heikin": 3.74,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.336
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 153.359,
        "saikou": 6.59,
        "heikin": 3.03,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.187
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 153.359,
        "saikou": 6.05,
        "heikin": 3.16,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.948
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 155.349,
        "saikou": 7.58,
        "heikin": 3.06,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.814
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 179.215,
        "saikou": 7.15,
        "heikin": 2.79,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 3.886
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 179.215,
        "saikou": 3.42,
        "heikin": 2.19,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 3.678
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 179.215,
        "saikou": 1.99,
        "heikin": 1.62,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 3.298
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 179.215,
        "saikou": 2.9,
        "heikin": 1.72,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 2.896
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 179.215,
        "saikou": 3.76,
        "heikin": 2.12,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 2.958
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 179.215,
        "saikou": 2.29,
        "heikin": 1.7,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 2.61
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 179.215,
        "saikou": 3.01,
        "heikin": 1.86,
        "boshuAvg30d": 115.6,
        "heikinAvg30d": 2.529
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 179.215,
        "saikou": 2.91,
        "heikin": 1.87,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.175
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 125.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.856
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 126.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.758
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 126.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.722
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 128.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.735
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 100.326,
        "saikou": 1.6,
        "heikin": 0.58,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.771
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 112.326,
        "saikou": 1.6,
        "heikin": 0.6,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.803
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 96.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.811
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 81.983,
        "saikou": 1.6,
        "heikin": 0.71,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.813
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 125.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.866
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 125.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.893
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 125.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.905
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 125.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.92
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 141.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 1.092
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 141.326,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 1.129
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 128.326,
        "saikou": 1.6,
        "heikin": 0.67,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 1.1
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 128.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 1.088
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 128.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 1.156
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 128.326,
        "saikou": 1.07,
        "heikin": 0.55,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 1.073
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 1.3,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 1.081
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 117.826,
        "saikou": 1.6,
        "heikin": 1.29,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 1.088
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 117.826,
        "saikou": 1.6,
        "heikin": 1.28,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 1.028
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 117.826,
        "saikou": 1.6,
        "heikin": 1.28,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 1.023
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 115.843,
        "saikou": 1.6,
        "heikin": 1.38,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 1.039
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 115.843,
        "saikou": 1.6,
        "heikin": 1.38,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 1.018
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 115.843,
        "saikou": 1.6,
        "heikin": 1.38,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 0.996
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 115.843,
        "saikou": 1.6,
        "heikin": 1.38,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 1.007
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 117.826,
        "saikou": 1.6,
        "heikin": 1.38,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 0.98
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 117.826,
        "saikou": 1.6,
        "heikin": 1.39,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.97
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 117.826,
        "saikou": 1.6,
        "heikin": 1.31,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 1.029
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 114.026,
        "saikou": 1.6,
        "heikin": 1.31,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 1.026
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 101.026,
        "saikou": 1.6,
        "heikin": 1.28,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 1.14
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 1.28,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 1.126
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 52.326,
        "saikou": 1.6,
        "heikin": 1.43,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 1.276
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 52.326,
        "saikou": 10,
        "heikin": 3.7,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 1.369
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 3.6,
        "heikin": 1.82,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 1.409
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 62.343,
        "saikou": 3.3,
        "heikin": 1.73,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 1.394
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 10,
        "heikin": 3.74,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.542
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 2.75,
        "heikin": 1.66,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.489
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 74.343,
        "saikou": 1.7,
        "heikin": 1.62,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.337
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 73.343,
        "saikou": 1.6,
        "heikin": 1.53,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.358
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 87.543,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.282
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 105.343,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.349
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 139.343,
        "saikou": 1.6,
        "heikin": 0.57,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.14
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 126.343,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.056
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 128.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 0.97
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 147.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 0.877
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 151.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 0.913
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 151.326,
        "saikou": 1.6,
        "heikin": 0.71,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 0.926
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 214.788,
        "saikou": 6.72,
        "heikin": 4.23,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 3.817
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 216.712,
        "saikou": 6.55,
        "heikin": 4.12,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 3.605
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 212.775,
        "saikou": 6.48,
        "heikin": 4.45,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 3.58
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 220.718,
        "saikou": 6.49,
        "heikin": 4.35,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 3.589
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 224.928,
        "saikou": 6.57,
        "heikin": 4.38,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 3.663
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 218.685,
        "saikou": 6.46,
        "heikin": 4.05,
        "boshuAvg30d": 162.4,
        "heikinAvg30d": 3.827
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 253.277,
        "saikou": 6.57,
        "heikin": 4.06,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 3.655
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 253.241,
        "saikou": 6.57,
        "heikin": 4.05,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 3.78
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 254.189,
        "saikou": 6.6,
        "heikin": 4.06,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 3.855
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 259.084,
        "saikou": 6.6,
        "heikin": 4.02,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 3.916
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 254.238,
        "saikou": 6.6,
        "heikin": 4.09,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 4.067
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 251.24,
        "saikou": 7.01,
        "heikin": 4.36,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 4.136
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 250.831,
        "saikou": 7.48,
        "heikin": 4.63,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 4.432
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 246.669,
        "saikou": 8,
        "heikin": 4.96,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 4.604
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 278.101,
        "saikou": 8.38,
        "heikin": 5.33,
        "boshuAvg30d": 168.4,
        "heikinAvg30d": 4.784
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 240.497,
        "saikou": 8.05,
        "heikin": 4.76,
        "boshuAvg30d": 169.4,
        "heikinAvg30d": 4.711
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 286.884,
        "saikou": 8.23,
        "heikin": 5.21,
        "boshuAvg30d": 169.4,
        "heikinAvg30d": 4.657
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 239.866,
        "saikou": 7.8,
        "heikin": 4.82,
        "boshuAvg30d": 169.4,
        "heikinAvg30d": 4.667
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 244.259,
        "saikou": 7.03,
        "heikin": 4.44,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 4.47
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 322.355,
        "saikou": 7.19,
        "heikin": 4.7,
        "boshuAvg30d": 174.2,
        "heikinAvg30d": 4.452
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 287.484,
        "saikou": 5.57,
        "heikin": 3.59,
        "boshuAvg30d": 175.2,
        "heikinAvg30d": 4.608
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 272.546,
        "saikou": 3.06,
        "heikin": 2.1,
        "boshuAvg30d": 176.2,
        "heikinAvg30d": 4.045
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 284.853,
        "saikou": 2.71,
        "heikin": 1.81,
        "boshuAvg30d": 176.2,
        "heikinAvg30d": 3.68
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 246.879,
        "saikou": 2.13,
        "heikin": 1.59,
        "boshuAvg30d": 176.2,
        "heikinAvg30d": 3.38
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 277.171,
        "saikou": 4,
        "heikin": 1.65,
        "boshuAvg30d": 175.9,
        "heikinAvg30d": 3.329
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 271.501,
        "saikou": 5,
        "heikin": 1.89,
        "boshuAvg30d": 175.9,
        "heikinAvg30d": 3.306
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 255.112,
        "saikou": 2.82,
        "heikin": 1.84,
        "boshuAvg30d": 175.9,
        "heikinAvg30d": 3.741
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 304.716,
        "saikou": 4.99,
        "heikin": 3.29,
        "boshuAvg30d": 174.9,
        "heikinAvg30d": 4.358
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 288.488,
        "saikou": 5.53,
        "heikin": 3.34,
        "boshuAvg30d": 174.9,
        "heikinAvg30d": 4.318
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 234.728,
        "saikou": 5.81,
        "heikin": 3.75,
        "boshuAvg30d": 172.9,
        "heikinAvg30d": 4.988
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 236.76,
        "saikou": 6.82,
        "heikin": 4.4,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 5.301
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 240.816,
        "saikou": 7.94,
        "heikin": 5.33,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 5.663
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 264.384,
        "saikou": 8.74,
        "heikin": 5.64,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 5.635
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 275.5,
        "saikou": 8.88,
        "heikin": 5.94,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 6.159
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 253.617,
        "saikou": 8.71,
        "heikin": 6.01,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 6.157
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 203.874,
        "saikou": 8.64,
        "heikin": 5.5,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 6.01
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 205.467,
        "saikou": 8.57,
        "heikin": 5.46,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 6.057
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 214.663,
        "saikou": 8.37,
        "heikin": 5.43,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 5.963
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 215.572,
        "saikou": 8.33,
        "heikin": 5.34,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 6.062
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 205.409,
        "saikou": 8.17,
        "heikin": 5.14,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 5.778
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 223.911,
        "saikou": 8.07,
        "heikin": 5,
        "boshuAvg30d": 165.9,
        "heikinAvg30d": 5.615
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 232.831,
        "saikou": 8.03,
        "heikin": 5.02,
        "boshuAvg30d": 165.9,
        "heikinAvg30d": 5.585
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 215.687,
        "saikou": 7.73,
        "heikin": 4.87,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 5.576
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 224.305,
        "saikou": 7.41,
        "heikin": 4.6,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 5.475
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 226.406,
        "saikou": 7.51,
        "heikin": 4.66,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 5.156
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 238.184,
        "saikou": 7.04,
        "heikin": 4.36,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 4.674
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 240.21,
        "saikou": 7.03,
        "heikin": 4.62,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 4.592
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 230.362,
        "saikou": 6.38,
        "heikin": 3.94,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 4.001
      }
    ]
  }
};
