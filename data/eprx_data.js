// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/12/02〜2026/12/31）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2027-01-01",
  "fetchedAt": "2027-01-01",
  "avgWindowLabel": "過去30日平均（2026/12/02〜2026/12/31）",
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
      "boshu": 991,
      "ouatsu": 1290.964,
      "saikou": 10,
      "heikin": 1.88,
      "boshuAvg30d": 1010.1,
      "heikinAvg30d": 2.311
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 991,
      "ouatsu": 1531.994,
      "saikou": 10,
      "heikin": 2.39,
      "boshuAvg30d": 1010.1,
      "heikinAvg30d": 2.466
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 991,
      "ouatsu": 1499.308,
      "saikou": 9.7,
      "heikin": 2.04,
      "boshuAvg30d": 1010.1,
      "heikinAvg30d": 2.242
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 990,
      "ouatsu": 1562.745,
      "saikou": 9.91,
      "heikin": 2.14,
      "boshuAvg30d": 1009.1,
      "heikinAvg30d": 2.42
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 985,
      "ouatsu": 1491.139,
      "saikou": 9.99,
      "heikin": 2.04,
      "boshuAvg30d": 1004.1,
      "heikinAvg30d": 2.426
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 985,
      "ouatsu": 1531.396,
      "saikou": 10,
      "heikin": 2.44,
      "boshuAvg30d": 1003.8,
      "heikinAvg30d": 2.437
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1662.75,
      "saikou": 10,
      "heikin": 2.34,
      "boshuAvg30d": 1008.0,
      "heikinAvg30d": 2.57
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1703.653,
      "saikou": 9.7,
      "heikin": 1.79,
      "boshuAvg30d": 1010.0,
      "heikinAvg30d": 2.552
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1812.9,
      "saikou": 10,
      "heikin": 2.13,
      "boshuAvg30d": 1011.0,
      "heikinAvg30d": 2.515
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 982,
      "ouatsu": 1794.07,
      "saikou": 10,
      "heikin": 1.67,
      "boshuAvg30d": 1013.0,
      "heikinAvg30d": 2.522
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 982,
      "ouatsu": 1809.37,
      "saikou": 10,
      "heikin": 2.01,
      "boshuAvg30d": 1013.0,
      "heikinAvg30d": 2.404
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 982,
      "ouatsu": 1662.636,
      "saikou": 9.91,
      "heikin": 1.96,
      "boshuAvg30d": 1013.0,
      "heikinAvg30d": 2.506
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1047,
      "ouatsu": 1658.796,
      "saikou": 10,
      "heikin": 1.61,
      "boshuAvg30d": 1074.0,
      "heikinAvg30d": 2.394
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1071,
      "ouatsu": 1713.94,
      "saikou": 10,
      "heikin": 2.04,
      "boshuAvg30d": 1097.0,
      "heikinAvg30d": 2.709
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1089,
      "ouatsu": 1667.499,
      "saikou": 10,
      "heikin": 1.91,
      "boshuAvg30d": 1117.7,
      "heikinAvg30d": 2.889
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1105,
      "ouatsu": 1750.384,
      "saikou": 9.99,
      "heikin": 2.77,
      "boshuAvg30d": 1131.7,
      "heikinAvg30d": 2.912
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1105,
      "ouatsu": 1705.34,
      "saikou": 10,
      "heikin": 2.47,
      "boshuAvg30d": 1131.7,
      "heikinAvg30d": 2.778
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1105,
      "ouatsu": 1647.854,
      "saikou": 10,
      "heikin": 2.22,
      "boshuAvg30d": 1131.7,
      "heikinAvg30d": 2.926
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1028,
      "ouatsu": 1645.027,
      "saikou": 10,
      "heikin": 1.51,
      "boshuAvg30d": 1075.6,
      "heikinAvg30d": 2.737
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1032,
      "ouatsu": 1718.942,
      "saikou": 9.99,
      "heikin": 1.81,
      "boshuAvg30d": 1080.7,
      "heikinAvg30d": 2.774
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1038,
      "ouatsu": 1749.769,
      "saikou": 10,
      "heikin": 1.76,
      "boshuAvg30d": 1081.0,
      "heikinAvg30d": 2.755
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1039,
      "ouatsu": 1515.735,
      "saikou": 10,
      "heikin": 1.4,
      "boshuAvg30d": 1082.0,
      "heikinAvg30d": 2.621
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1034,
      "ouatsu": 1547.787,
      "saikou": 10,
      "heikin": 1.9,
      "boshuAvg30d": 1077.8,
      "heikinAvg30d": 2.66
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1034,
      "ouatsu": 1448.498,
      "saikou": 10,
      "heikin": 2.16,
      "boshuAvg30d": 1077.8,
      "heikinAvg30d": 2.604
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1024,
      "ouatsu": 1410.811,
      "saikou": 9.99,
      "heikin": 2.09,
      "boshuAvg30d": 1066.8,
      "heikinAvg30d": 2.312
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1025,
      "ouatsu": 1417.512,
      "saikou": 10,
      "heikin": 2.49,
      "boshuAvg30d": 1066.8,
      "heikinAvg30d": 2.373
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1025,
      "ouatsu": 1489.055,
      "saikou": 10,
      "heikin": 1.97,
      "boshuAvg30d": 1066.8,
      "heikinAvg30d": 2.544
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1023,
      "ouatsu": 1501.656,
      "saikou": 10,
      "heikin": 2.47,
      "boshuAvg30d": 1060.8,
      "heikinAvg30d": 2.776
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1021,
      "ouatsu": 1625.956,
      "saikou": 10,
      "heikin": 1.58,
      "boshuAvg30d": 1057.0,
      "heikinAvg30d": 2.75
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1018,
      "ouatsu": 1595.497,
      "saikou": 9.91,
      "heikin": 2.35,
      "boshuAvg30d": 1053.0,
      "heikinAvg30d": 2.829
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1089,
      "ouatsu": 1717.572,
      "saikou": 8.09,
      "heikin": 2,
      "boshuAvg30d": 1118.3,
      "heikinAvg30d": 2.913
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1091,
      "ouatsu": 1759.783,
      "saikou": 10,
      "heikin": 2.68,
      "boshuAvg30d": 1119.2,
      "heikinAvg30d": 3.017
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1093,
      "ouatsu": 1579.169,
      "saikou": 10,
      "heikin": 3.41,
      "boshuAvg30d": 1120.2,
      "heikinAvg30d": 3.218
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1092,
      "ouatsu": 1594.359,
      "saikou": 10,
      "heikin": 3.17,
      "boshuAvg30d": 1116.2,
      "heikinAvg30d": 3.467
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1087,
      "ouatsu": 1759.894,
      "saikou": 9.99,
      "heikin": 3.67,
      "boshuAvg30d": 1113.2,
      "heikinAvg30d": 3.32
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1085,
      "ouatsu": 1653.98,
      "saikou": 10,
      "heikin": 3.01,
      "boshuAvg30d": 1108.2,
      "heikinAvg30d": 3.34
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1076,
      "ouatsu": 1563.997,
      "saikou": 10,
      "heikin": 2.89,
      "boshuAvg30d": 1104.7,
      "heikinAvg30d": 3.299
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1078,
      "ouatsu": 1628.577,
      "saikou": 10,
      "heikin": 3.62,
      "boshuAvg30d": 1103.7,
      "heikinAvg30d": 3.355
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1078,
      "ouatsu": 1704.671,
      "saikou": 9.99,
      "heikin": 3.04,
      "boshuAvg30d": 1104.7,
      "heikinAvg30d": 3.173
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1076,
      "ouatsu": 1641.171,
      "saikou": 9.99,
      "heikin": 3.47,
      "boshuAvg30d": 1101.7,
      "heikinAvg30d": 3.153
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1072,
      "ouatsu": 1744.862,
      "saikou": 9.5,
      "heikin": 2.5,
      "boshuAvg30d": 1098.7,
      "heikinAvg30d": 3.037
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1071,
      "ouatsu": 1835.744,
      "saikou": 9.91,
      "heikin": 3.24,
      "boshuAvg30d": 1097.2,
      "heikinAvg30d": 2.869
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 979,
      "ouatsu": 1814.581,
      "saikou": 8.49,
      "heikin": 2.88,
      "boshuAvg30d": 1007.2,
      "heikinAvg30d": 2.779
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 981,
      "ouatsu": 1874.402,
      "saikou": 9.91,
      "heikin": 3.21,
      "boshuAvg30d": 1008.2,
      "heikinAvg30d": 2.864
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 980,
      "ouatsu": 1897.391,
      "saikou": 9.91,
      "heikin": 3.15,
      "boshuAvg30d": 1008.2,
      "heikinAvg30d": 2.846
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 973,
      "ouatsu": 1830.665,
      "saikou": 9,
      "heikin": 2.72,
      "boshuAvg30d": 999.2,
      "heikinAvg30d": 2.472
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 964,
      "ouatsu": 1783.806,
      "saikou": 9.91,
      "heikin": 2.62,
      "boshuAvg30d": 989.2,
      "heikinAvg30d": 2.576
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 957,
      "ouatsu": 1785.469,
      "saikou": 9.99,
      "heikin": 2.21,
      "boshuAvg30d": 981.2,
      "heikinAvg30d": 2.37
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
        "boshu": 45,
        "ouatsu": 80.908,
        "saikou": 10,
        "heikin": 6.41,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 6.895
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 45,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.09,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.793
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 45,
        "ouatsu": 120.908,
        "saikou": 9.7,
        "heikin": 6.21,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 6.753
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 45,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 9.16,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.923
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 45,
        "ouatsu": 126.908,
        "saikou": 9.7,
        "heikin": 6.38,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.33
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 45,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.01,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.144
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 44,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.18,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 8.225
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 44,
        "ouatsu": 118.918,
        "saikou": 9.7,
        "heikin": 6.53,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 7.567
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 44,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.667
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 44,
        "ouatsu": 126.908,
        "saikou": 10,
        "heikin": 6.66,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 8.005
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 44,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 9.28,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.596
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 44,
        "ouatsu": 107.218,
        "saikou": 9.91,
        "heikin": 9.33,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 8.136
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 46,
        "ouatsu": 80.908,
        "saikou": 10,
        "heikin": 6.37,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 7.173
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 47,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 9.21,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 8.022
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 47,
        "ouatsu": 80.908,
        "saikou": 10,
        "heikin": 6.27,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.551
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 48,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.75,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 8.251
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 48,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.16,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.382
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 48,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.79,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.453
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 48,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.14,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.276
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 49,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.83,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.459
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 49,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.86,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.33
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 49,
        "ouatsu": 116.504,
        "saikou": 10,
        "heikin": 6.02,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.512
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 49,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.88,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.22
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 49,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.69,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.064
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 50,
        "ouatsu": 53.068,
        "saikou": 9.8,
        "heikin": 3.97,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.056
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 50,
        "ouatsu": 79.208,
        "saikou": 10,
        "heikin": 9.58,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.637
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 50,
        "ouatsu": 96.908,
        "saikou": 10,
        "heikin": 5.27,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.307
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.05,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.418
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 95.908,
        "saikou": 10,
        "heikin": 4.71,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.103
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 117.218,
        "saikou": 9.91,
        "heikin": 8.46,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.732
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 88.918,
        "saikou": 8.09,
        "heikin": 5.18,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.148
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.78,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 8.022
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.85,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.285
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 86.504,
        "saikou": 10,
        "heikin": 5.92,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.706
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 117.218,
        "saikou": 9.91,
        "heikin": 8.77,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.803
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 9.11,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.72
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 50,
        "ouatsu": 91.14,
        "saikou": 10,
        "heikin": 5.67,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.464
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 117.258,
        "saikou": 10,
        "heikin": 8.66,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.961
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 89.15,
        "saikou": 9.29,
        "heikin": 5.47,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.702
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 115.268,
        "saikou": 9.91,
        "heikin": 8.44,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.685
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 90.1,
        "saikou": 9.5,
        "heikin": 5.56,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.632
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.59,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.322
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 48,
        "ouatsu": 118.15,
        "saikou": 8.49,
        "heikin": 5.31,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.425
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 48,
        "ouatsu": 145.268,
        "saikou": 9.91,
        "heikin": 8.34,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.406
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 48,
        "ouatsu": 145.268,
        "saikou": 9.91,
        "heikin": 8.05,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.523
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 48,
        "ouatsu": 112.564,
        "saikou": 7.48,
        "heikin": 4.79,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.336
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 47,
        "ouatsu": 145.268,
        "saikou": 9.91,
        "heikin": 8.48,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.603
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 48,
        "ouatsu": 145.268,
        "saikou": 9.91,
        "heikin": 8.52,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.98
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 114,
        "ouatsu": 84.737,
        "saikou": 2.77,
        "heikin": 1.7,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 3.834
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 114,
        "ouatsu": 98.971,
        "saikou": 3.27,
        "heikin": 2.25,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 4.001
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 114,
        "ouatsu": 95.342,
        "saikou": 3.44,
        "heikin": 2.24,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 4.336
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 114,
        "ouatsu": 106.686,
        "saikou": 3.61,
        "heikin": 2.49,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 4.247
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 113,
        "ouatsu": 100.938,
        "saikou": 3.61,
        "heikin": 2.4,
        "boshuAvg30d": 110.4,
        "heikinAvg30d": 3.941
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 114,
        "ouatsu": 106.686,
        "saikou": 3.61,
        "heikin": 2.28,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 4.06
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 112,
        "ouatsu": 104.886,
        "saikou": 3.61,
        "heikin": 2.14,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 3.886
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 113,
        "ouatsu": 106.686,
        "saikou": 3.62,
        "heikin": 2.15,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 3.761
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 112,
        "ouatsu": 106.686,
        "saikou": 3.65,
        "heikin": 3.08,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 3.789
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 113,
        "ouatsu": 108.036,
        "saikou": 3.71,
        "heikin": 3.12,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 4.136
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 113,
        "ouatsu": 108.036,
        "saikou": 3.7,
        "heikin": 3.11,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 3.903
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 113,
        "ouatsu": 108.036,
        "saikou": 3.79,
        "heikin": 3.18,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 3.614
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 120,
        "ouatsu": 118.686,
        "saikou": 3.81,
        "heikin": 2.86,
        "boshuAvg30d": 126.0,
        "heikinAvg30d": 3.487
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 123,
        "ouatsu": 118.686,
        "saikou": 3.93,
        "heikin": 2.29,
        "boshuAvg30d": 129.0,
        "heikinAvg30d": 3.552
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 126,
        "ouatsu": 117.036,
        "saikou": 3.92,
        "heikin": 2.23,
        "boshuAvg30d": 132.0,
        "heikinAvg30d": 3.585
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 128,
        "ouatsu": 116.886,
        "saikou": 3.81,
        "heikin": 2.25,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.619
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 128,
        "ouatsu": 116.687,
        "saikou": 3.81,
        "heikin": 2.29,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.573
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 128,
        "ouatsu": 116.687,
        "saikou": 5.8,
        "heikin": 4,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.78
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 48,
        "ouatsu": 116.687,
        "saikou": 6.45,
        "heikin": 2.82,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 3.608
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 49,
        "ouatsu": 114.688,
        "saikou": 9.86,
        "heikin": 4.26,
        "boshuAvg30d": 70.3,
        "heikinAvg30d": 3.661
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 111.238,
        "saikou": 9.86,
        "heikin": 4.2,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 3.887
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 75.552,
        "saikou": 10,
        "heikin": 6.28,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 3.994
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 52,
        "ouatsu": 78.742,
        "saikou": 9.86,
        "heikin": 5.71,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.201
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 52,
        "ouatsu": 80.741,
        "saikou": 8.95,
        "heikin": 5.09,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.41
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 50,
        "ouatsu": 64.545,
        "saikou": 6.98,
        "heikin": 4.82,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 4.759
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 50,
        "ouatsu": 65.895,
        "saikou": 7.29,
        "heikin": 4.88,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 4.665
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 50,
        "ouatsu": 70.496,
        "saikou": 6.97,
        "heikin": 4.84,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 4.334
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 49,
        "ouatsu": 86.965,
        "saikou": 6.69,
        "heikin": 4.13,
        "boshuAvg30d": 63.6,
        "heikinAvg30d": 4.323
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 83.016,
        "saikou": 7.15,
        "heikin": 4.25,
        "boshuAvg30d": 61.7,
        "heikinAvg30d": 4.275
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 118.882,
        "saikou": 6.97,
        "heikin": 5.48,
        "boshuAvg30d": 59.7,
        "heikinAvg30d": 3.829
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 130,
        "ouatsu": 130.882,
        "saikou": 6.22,
        "heikin": 3.84,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 3.412
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 130,
        "ouatsu": 132.682,
        "saikou": 5.83,
        "heikin": 3.57,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 3.432
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 130,
        "ouatsu": 130.686,
        "saikou": 5.72,
        "heikin": 3.5,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 3.127
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 129,
        "ouatsu": 100.944,
        "saikou": 4.92,
        "heikin": 3.08,
        "boshuAvg30d": 135.0,
        "heikinAvg30d": 3.191
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 128,
        "ouatsu": 62.948,
        "saikou": 2.8,
        "heikin": 2.22,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.202
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 126,
        "ouatsu": 57.343,
        "saikou": 2.1,
        "heikin": 1.8,
        "boshuAvg30d": 132.0,
        "heikinAvg30d": 2.825
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 125,
        "ouatsu": 54.01,
        "saikou": 2.6,
        "heikin": 1.97,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.106
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 125,
        "ouatsu": 69.307,
        "saikou": 3.22,
        "heikin": 1.93,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.079
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 125,
        "ouatsu": 69.307,
        "saikou": 3.49,
        "heikin": 2.23,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.006
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 125,
        "ouatsu": 67.81,
        "saikou": 3.22,
        "heikin": 1.86,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.19
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 125,
        "ouatsu": 101.198,
        "saikou": 3.48,
        "heikin": 1.79,
        "boshuAvg30d": 130.0,
        "heikinAvg30d": 2.99
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 125,
        "ouatsu": 95.235,
        "saikou": 2.86,
        "heikin": 1.5,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 2.928
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 36,
        "ouatsu": 79.287,
        "saikou": 3.22,
        "heikin": 1.69,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 2.28
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 36,
        "ouatsu": 85.25,
        "saikou": 3.27,
        "heikin": 1.41,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 3.144
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 36,
        "ouatsu": 86.908,
        "saikou": 3.76,
        "heikin": 2.17,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 2.815
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 35,
        "ouatsu": 89.056,
        "saikou": 5.76,
        "heikin": 2.71,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 3.302
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 34,
        "ouatsu": 90.856,
        "saikou": 5.76,
        "heikin": 2.65,
        "boshuAvg30d": 39.0,
        "heikinAvg30d": 3.476
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 34,
        "ouatsu": 94.686,
        "saikou": 5.76,
        "heikin": 3.76,
        "boshuAvg30d": 39.0,
        "heikinAvg30d": 4.067
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 144,
        "ouatsu": 220.76,
        "saikou": 2.06,
        "heikin": 0.69,
        "boshuAvg30d": 156.3,
        "heikinAvg30d": 0.774
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 144,
        "ouatsu": 404.788,
        "saikou": 1.7,
        "heikin": 0.88,
        "boshuAvg30d": 156.3,
        "heikinAvg30d": 0.758
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 144,
        "ouatsu": 357.809,
        "saikou": 1.22,
        "heikin": 0.64,
        "boshuAvg30d": 156.3,
        "heikinAvg30d": 0.692
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 143,
        "ouatsu": 359.858,
        "saikou": 0.9,
        "heikin": 0.54,
        "boshuAvg30d": 155.3,
        "heikinAvg30d": 0.752
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 141,
        "ouatsu": 362.04,
        "saikou": 0.52,
        "heikin": 0.4,
        "boshuAvg30d": 154.3,
        "heikinAvg30d": 0.7
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 140,
        "ouatsu": 350.831,
        "saikou": 0.52,
        "heikin": 0.37,
        "boshuAvg30d": 153.0,
        "heikinAvg30d": 0.693
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 139,
        "ouatsu": 391.832,
        "saikou": 1.48,
        "heikin": 0.47,
        "boshuAvg30d": 150.6,
        "heikinAvg30d": 0.637
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 140,
        "ouatsu": 414.156,
        "saikou": 1.52,
        "heikin": 0.49,
        "boshuAvg30d": 152.6,
        "heikinAvg30d": 0.697
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 141,
        "ouatsu": 476.398,
        "saikou": 0.51,
        "heikin": 0.34,
        "boshuAvg30d": 152.6,
        "heikinAvg30d": 0.674
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 141,
        "ouatsu": 479.479,
        "saikou": 0.39,
        "heikin": 0.34,
        "boshuAvg30d": 153.6,
        "heikinAvg30d": 0.617
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 141,
        "ouatsu": 480.297,
        "saikou": 0.39,
        "heikin": 0.33,
        "boshuAvg30d": 153.6,
        "heikinAvg30d": 0.589
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 141,
        "ouatsu": 436.297,
        "saikou": 0.39,
        "heikin": 0.34,
        "boshuAvg30d": 153.6,
        "heikinAvg30d": 0.637
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 163,
        "ouatsu": 436.407,
        "saikou": 0.39,
        "heikin": 0.34,
        "boshuAvg30d": 174.6,
        "heikinAvg30d": 0.822
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 172,
        "ouatsu": 459.532,
        "saikou": 1.7,
        "heikin": 0.91,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.181
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 176,
        "ouatsu": 454.217,
        "saikou": 1.96,
        "heikin": 1.23,
        "boshuAvg30d": 188.3,
        "heikinAvg30d": 1.343
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 181,
        "ouatsu": 430.046,
        "saikou": 1.68,
        "heikin": 1.12,
        "boshuAvg30d": 192.3,
        "heikinAvg30d": 1.465
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 181,
        "ouatsu": 397.614,
        "saikou": 1.58,
        "heikin": 0.76,
        "boshuAvg30d": 192.3,
        "heikinAvg30d": 1.124
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 181,
        "ouatsu": 411.99,
        "saikou": 0.64,
        "heikin": 0.44,
        "boshuAvg30d": 192.3,
        "heikinAvg30d": 1.263
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 170,
        "ouatsu": 420.672,
        "saikou": 5.15,
        "heikin": 0.71,
        "boshuAvg30d": 183.8,
        "heikinAvg30d": 1.228
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 170,
        "ouatsu": 407.237,
        "saikou": 1.5,
        "heikin": 0.63,
        "boshuAvg30d": 184.0,
        "heikinAvg30d": 1.275
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 170,
        "ouatsu": 384.935,
        "saikou": 0.82,
        "heikin": 0.5,
        "boshuAvg30d": 184.0,
        "heikinAvg30d": 1.189
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 169,
        "ouatsu": 291.782,
        "saikou": 1.22,
        "heikin": 0.59,
        "boshuAvg30d": 183.0,
        "heikinAvg30d": 1.238
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 165,
        "ouatsu": 335.654,
        "saikou": 8.97,
        "heikin": 1.38,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 1.305
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 166,
        "ouatsu": 331.283,
        "saikou": 7.75,
        "heikin": 1.68,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 1.35
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 165,
        "ouatsu": 330.401,
        "saikou": 6.58,
        "heikin": 1.25,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 1.067
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 165,
        "ouatsu": 323.074,
        "saikou": 6.66,
        "heikin": 1.43,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 1.014
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 165,
        "ouatsu": 350.481,
        "saikou": 3.4,
        "heikin": 0.73,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 1.211
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 165,
        "ouatsu": 310.469,
        "saikou": 5.86,
        "heikin": 1.38,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 1.368
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 165,
        "ouatsu": 368.923,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 1.168
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 165,
        "ouatsu": 367.706,
        "saikou": 0.39,
        "heikin": 0.35,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 1.244
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 164,
        "ouatsu": 464.322,
        "saikou": 1.3,
        "heikin": 0.77,
        "boshuAvg30d": 177.9,
        "heikinAvg30d": 1.076
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 165,
        "ouatsu": 458.915,
        "saikou": 1.81,
        "heikin": 0.94,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.103
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 166,
        "ouatsu": 383.435,
        "saikou": 1.19,
        "heikin": 0.7,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.109
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 166,
        "ouatsu": 382.368,
        "saikou": 1.71,
        "heikin": 0.94,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.438
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 166,
        "ouatsu": 529.137,
        "saikou": 2.87,
        "heikin": 1.52,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 1.417
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 425.84,
        "saikou": 2.31,
        "heikin": 1.13,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 1.251
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 164,
        "ouatsu": 428.35,
        "saikou": 2.86,
        "heikin": 1.32,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 1.136
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 164,
        "ouatsu": 477.857,
        "saikou": 2.87,
        "heikin": 1.17,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 1.096
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 164,
        "ouatsu": 528.102,
        "saikou": 2.98,
        "heikin": 1.11,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 1.097
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 164,
        "ouatsu": 494.172,
        "saikou": 2.49,
        "heikin": 0.88,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 0.925
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 163,
        "ouatsu": 501.388,
        "saikou": 2.74,
        "heikin": 1.01,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 0.918
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 163,
        "ouatsu": 523.387,
        "saikou": 2.72,
        "heikin": 0.96,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 0.752
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 163,
        "ouatsu": 541.738,
        "saikou": 3.77,
        "heikin": 1.07,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 0.668
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 163,
        "ouatsu": 566.555,
        "saikou": 4.33,
        "heikin": 1.35,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 1.159
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 163,
        "ouatsu": 561.691,
        "saikou": 1.63,
        "heikin": 0.91,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 1.078
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 161,
        "ouatsu": 546.26,
        "saikou": 3.68,
        "heikin": 1.04,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 0.852
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 159,
        "ouatsu": 503.531,
        "saikou": 1.59,
        "heikin": 0.9,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 0.908
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 158,
        "ouatsu": 491.791,
        "saikou": 2.15,
        "heikin": 0.8,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 0.781
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 50,
        "ouatsu": 226.05,
        "saikou": 9.35,
        "heikin": 1.58,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 1.674
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 50,
        "ouatsu": 213.024,
        "saikou": 9.35,
        "heikin": 1.66,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 1.586
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 50,
        "ouatsu": 209.03,
        "saikou": 3.11,
        "heikin": 1.42,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 1.652
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 50,
        "ouatsu": 212.924,
        "saikou": 3.84,
        "heikin": 1.33,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 1.533
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 49,
        "ouatsu": 197.811,
        "saikou": 9.35,
        "heikin": 2.33,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 1.609
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 49,
        "ouatsu": 203.336,
        "saikou": 9.35,
        "heikin": 2.2,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 1.525
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 48,
        "ouatsu": 262.432,
        "saikou": 2.81,
        "heikin": 1.18,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 1.442
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 48,
        "ouatsu": 256.867,
        "saikou": 3.07,
        "heikin": 1.23,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 1.465
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 48,
        "ouatsu": 264.368,
        "saikou": 2.92,
        "heikin": 1.16,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 1.359
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 48,
        "ouatsu": 252.463,
        "saikou": 2.54,
        "heikin": 1.1,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 1.36
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 48,
        "ouatsu": 254.532,
        "saikou": 2.15,
        "heikin": 0.86,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 1.187
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 48,
        "ouatsu": 222.84,
        "saikou": 2.18,
        "heikin": 0.88,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 1.184
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 58,
        "ouatsu": 213.34,
        "saikou": 2.29,
        "heikin": 0.87,
        "boshuAvg30d": 58.1,
        "heikinAvg30d": 1.443
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 61,
        "ouatsu": 207.659,
        "saikou": 2.9,
        "heikin": 0.98,
        "boshuAvg30d": 62.1,
        "heikinAvg30d": 1.698
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 64,
        "ouatsu": 219.167,
        "saikou": 3.04,
        "heikin": 2.08,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 2.083
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 66,
        "ouatsu": 219.167,
        "saikou": 9.35,
        "heikin": 2.89,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 1.829
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 66,
        "ouatsu": 221.157,
        "saikou": 9.35,
        "heikin": 2.87,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 1.872
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 66,
        "ouatsu": 161.098,
        "saikou": 9.35,
        "heikin": 2.38,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 2.202
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 69,
        "ouatsu": 178.988,
        "saikou": 5.65,
        "heikin": 1.96,
        "boshuAvg30d": 72.1,
        "heikinAvg30d": 2.141
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 157.179,
        "saikou": 1.92,
        "heikin": 1.37,
        "boshuAvg30d": 72.1,
        "heikinAvg30d": 2.622
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 70,
        "ouatsu": 157.179,
        "saikou": 2.35,
        "heikin": 1.6,
        "boshuAvg30d": 73.1,
        "heikinAvg30d": 2.942
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 137.465,
        "saikou": 2.87,
        "heikin": 2.05,
        "boshuAvg30d": 72.1,
        "heikinAvg30d": 2.97
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 69,
        "ouatsu": 120.08,
        "saikou": 2.84,
        "heikin": 1.82,
        "boshuAvg30d": 72.1,
        "heikinAvg30d": 2.747
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 124.076,
        "saikou": 2.54,
        "heikin": 1.75,
        "boshuAvg30d": 71.1,
        "heikinAvg30d": 2.682
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 64,
        "ouatsu": 137.914,
        "saikou": 5.15,
        "heikin": 2.07,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 2.552
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 64,
        "ouatsu": 137.914,
        "saikou": 2.84,
        "heikin": 1.73,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 2.564
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 64,
        "ouatsu": 147.415,
        "saikou": 5.15,
        "heikin": 1.73,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 2.247
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 151.424,
        "saikou": 4.93,
        "heikin": 1.68,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 2.346
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 63,
        "ouatsu": 153.184,
        "saikou": 1.72,
        "heikin": 1.21,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 2.371
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 159.1,
        "saikou": 5.15,
        "heikin": 1.7,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 2.405
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 62,
        "ouatsu": 161.099,
        "saikou": 2.69,
        "heikin": 1.71,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 2.452
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 62,
        "ouatsu": 200.767,
        "saikou": 4.86,
        "heikin": 2.37,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 2.362
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 62,
        "ouatsu": 195.899,
        "saikou": 9.35,
        "heikin": 3.23,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 2.554
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 334.326,
        "saikou": 9.35,
        "heikin": 2.57,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 2.769
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 360.194,
        "saikou": 9.35,
        "heikin": 2.61,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 2.681
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 336.284,
        "saikou": 5.15,
        "heikin": 2,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 2.394
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 318.048,
        "saikou": 5.15,
        "heikin": 1.84,
        "boshuAvg30d": 63.1,
        "heikinAvg30d": 2.59
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 62,
        "ouatsu": 316.148,
        "saikou": 5.15,
        "heikin": 1.79,
        "boshuAvg30d": 62.1,
        "heikinAvg30d": 2.583
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 62,
        "ouatsu": 318.635,
        "saikou": 5.15,
        "heikin": 1.21,
        "boshuAvg30d": 63.1,
        "heikinAvg30d": 1.916
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 62,
        "ouatsu": 316.537,
        "saikou": 5.15,
        "heikin": 1.3,
        "boshuAvg30d": 63.1,
        "heikinAvg30d": 1.975
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 62,
        "ouatsu": 316.537,
        "saikou": 5.15,
        "heikin": 1.33,
        "boshuAvg30d": 63.1,
        "heikinAvg30d": 1.857
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 62,
        "ouatsu": 316.327,
        "saikou": 5.15,
        "heikin": 1.33,
        "boshuAvg30d": 63.1,
        "heikinAvg30d": 1.734
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 64,
        "ouatsu": 308.057,
        "saikou": 4.76,
        "heikin": 1.17,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 1.514
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 64,
        "ouatsu": 304.053,
        "saikou": 4.76,
        "heikin": 1.22,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 1.614
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 64,
        "ouatsu": 311.859,
        "saikou": 4.76,
        "heikin": 1.31,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 1.768
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 62,
        "ouatsu": 325.611,
        "saikou": 2.84,
        "heikin": 0.93,
        "boshuAvg30d": 63.1,
        "heikinAvg30d": 1.59
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 61,
        "ouatsu": 310.285,
        "saikou": 2.84,
        "heikin": 1,
        "boshuAvg30d": 61.1,
        "heikinAvg30d": 1.638
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 58,
        "ouatsu": 318.232,
        "saikou": 3.18,
        "heikin": 0.94,
        "boshuAvg30d": 58.1,
        "heikinAvg30d": 1.611
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 58,
        "ouatsu": 32.192,
        "saikou": 9.99,
        "heikin": 1.1,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.862
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 58,
        "ouatsu": 1.998,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.922
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 6,
        "heikin": 5.78,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.638
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.891
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.35,
        "boshuAvg30d": 59.0,
        "heikinAvg30d": 3.67
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 4.079
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 4.366
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 5.034
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 4.13
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 3.393
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 3.68
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.839
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 62,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 3.269
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 63,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 3.785
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.206
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.51
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 6.65,
        "heikin": 3.43,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 3.214
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 6,
        "heikin": 5.75,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.793
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 65,
        "ouatsu": 28.996,
        "saikou": 0.66,
        "heikin": 0.66,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.609
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 65,
        "ouatsu": 63.996,
        "saikou": 9.99,
        "heikin": 0.89,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 3.587
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.87,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.046
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.12,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.375
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.45,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.877
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.97,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.048
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 63.996,
        "saikou": 9.99,
        "heikin": 1.16,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 2.755
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 66,
        "ouatsu": 50.726,
        "saikou": 9.99,
        "heikin": 1.02,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 2.979
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 66,
        "ouatsu": 63.996,
        "saikou": 9.99,
        "heikin": 1.17,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.047
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 66,
        "ouatsu": 63.996,
        "saikou": 9.99,
        "heikin": 1.51,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.91
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 66,
        "ouatsu": 28.996,
        "saikou": 9.99,
        "heikin": 2.01,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.585
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 5.85,
        "heikin": 5.85,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.563
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.128
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.357
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.32,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.923
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.87,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.999
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.07,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.072
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.57,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.856
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 4.987
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.57,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.445
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 7.22,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.563
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.32,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.718
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 6.98,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.375
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 8,
        "heikin": 7.55,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 4.215
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 6.6,
        "heikin": 6.3,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 4.247
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 5.55,
        "heikin": 5.28,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 3.951
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 6.18,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 4.236
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 63,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 7.98,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 3.049
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 62,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 6.13,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 3.292
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 62,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 1.79
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 271,
        "ouatsu": 90.141,
        "saikou": 6.7,
        "heikin": 2.56,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.291
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 271,
        "ouatsu": 99.945,
        "saikou": 6.7,
        "heikin": 2.17,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.499
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 271,
        "ouatsu": 157.338,
        "saikou": 6.7,
        "heikin": 2.46,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.72
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 271,
        "ouatsu": 165.095,
        "saikou": 2.45,
        "heikin": 1.6,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.59
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 270,
        "ouatsu": 139.319,
        "saikou": 6.7,
        "heikin": 2.99,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 2.776
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 270,
        "ouatsu": 139.319,
        "saikou": 6.7,
        "heikin": 2.93,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 3.331
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 270,
        "ouatsu": 153.192,
        "saikou": 3.21,
        "heikin": 1.76,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 3.218
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 270,
        "ouatsu": 166.192,
        "saikou": 4.35,
        "heikin": 1.98,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 3.319
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 271,
        "ouatsu": 155.042,
        "saikou": 4.68,
        "heikin": 2.14,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 3.022
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 271,
        "ouatsu": 169.982,
        "saikou": 2.58,
        "heikin": 1.82,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.691
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 271,
        "ouatsu": 166.096,
        "saikou": 2.01,
        "heikin": 1.44,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.451
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 271,
        "ouatsu": 166.096,
        "saikou": 2.24,
        "heikin": 1.58,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.446
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 281,
        "ouatsu": 168.299,
        "saikou": 2.01,
        "heikin": 0.94,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 2.445
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 285,
        "ouatsu": 169.982,
        "saikou": 2,
        "heikin": 0.76,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 2.799
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 289,
        "ouatsu": 168.299,
        "saikou": 4.84,
        "heikin": 1.97,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 2.852
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 292,
        "ouatsu": 156.982,
        "saikou": 6.7,
        "heikin": 3.28,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 2.774
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 292,
        "ouatsu": 169.982,
        "saikou": 6.7,
        "heikin": 3.05,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 2.906
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 292,
        "ouatsu": 169.982,
        "saikou": 6.7,
        "heikin": 4.11,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 3.588
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 294,
        "ouatsu": 169.982,
        "saikou": 4.21,
        "heikin": 1.52,
        "boshuAvg30d": 292.0,
        "heikinAvg30d": 3.222
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 294,
        "ouatsu": 169.932,
        "saikou": 3.01,
        "heikin": 1.94,
        "boshuAvg30d": 292.0,
        "heikinAvg30d": 3.434
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 294,
        "ouatsu": 178.942,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 292.0,
        "heikinAvg30d": 3.79
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 294,
        "ouatsu": 156.966,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 291.0,
        "heikinAvg30d": 3.503
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 293,
        "ouatsu": 154.338,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 3.623
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 293,
        "ouatsu": 154.338,
        "saikou": 7.5,
        "heikin": 0.92,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 3.17
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 291,
        "ouatsu": 180.927,
        "saikou": 7.5,
        "heikin": 3.67,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 2.937
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 291,
        "ouatsu": 180.927,
        "saikou": 7.5,
        "heikin": 4.2,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 3.126
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 291,
        "ouatsu": 180.927,
        "saikou": 7.5,
        "heikin": 3.8,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 3.806
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 291,
        "ouatsu": 180.927,
        "saikou": 7.5,
        "heikin": 3.7,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 4.915
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 291,
        "ouatsu": 156.982,
        "saikou": 7.5,
        "heikin": 1.58,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 4.655
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 291,
        "ouatsu": 156.982,
        "saikou": 7.37,
        "heikin": 4.26,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 4.607
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 291,
        "ouatsu": 180.927,
        "saikou": 3.95,
        "heikin": 2.04,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.262
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 291,
        "ouatsu": 203.189,
        "saikou": 5.1,
        "heikin": 1.55,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.139
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 291,
        "ouatsu": 137.368,
        "saikou": 9.99,
        "heikin": 5.66,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 3.885
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 291,
        "ouatsu": 137.368,
        "saikou": 8.49,
        "heikin": 5.53,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.107
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 290,
        "ouatsu": 137.368,
        "saikou": 9.99,
        "heikin": 5.6,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 4.274
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 290,
        "ouatsu": 204.872,
        "saikou": 6.7,
        "heikin": 3.27,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.305
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 289,
        "ouatsu": 202.912,
        "saikou": 7.24,
        "heikin": 3.17,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.823
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 289,
        "ouatsu": 135.408,
        "saikou": 8.49,
        "heikin": 5.03,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 5.182
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 289,
        "ouatsu": 180.927,
        "saikou": 6,
        "heikin": 3.53,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 5.167
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 288,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.86,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 5.444
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 288,
        "ouatsu": 178.942,
        "saikou": 6,
        "heikin": 3.2,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 4.947
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 288,
        "ouatsu": 135.383,
        "saikou": 6.7,
        "heikin": 4.82,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 3.496
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.47,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 3.21
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 5.58,
        "heikin": 3.61,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 3.27
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.16,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 3.286
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 286,
        "ouatsu": 135.685,
        "saikou": 5,
        "heikin": 2.33,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 2.851
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 284,
        "ouatsu": 135.518,
        "saikou": 3,
        "heikin": 2.66,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 2.367
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 281,
        "ouatsu": 133.52,
        "saikou": 2.42,
        "heikin": 2.38,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 2.56
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 102,
        "ouatsu": 132.304,
        "saikou": 2.28,
        "heikin": 0.93,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 1.843
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 102,
        "ouatsu": 138.264,
        "saikou": 3.9,
        "heikin": 1.44,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 1.819
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 102,
        "ouatsu": 144.093,
        "saikou": 3.9,
        "heikin": 2.28,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 1.67
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 102,
        "ouatsu": 148.246,
        "saikou": 1.98,
        "heikin": 1.55,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 1.694
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 102,
        "ouatsu": 148.242,
        "saikou": 1.58,
        "heikin": 0.81,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 1.711
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 102,
        "ouatsu": 148.241,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 1.972
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 101,
        "ouatsu": 170.885,
        "saikou": 5.16,
        "heikin": 2.94,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 1.853
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 101,
        "ouatsu": 170.886,
        "saikou": 2.48,
        "heikin": 1.55,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 1.991
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 101,
        "ouatsu": 170.883,
        "saikou": 2.48,
        "heikin": 1.55,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 1.985
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 101,
        "ouatsu": 170.883,
        "saikou": 2.2,
        "heikin": 1.54,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 2.179
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 101,
        "ouatsu": 170.886,
        "saikou": 2,
        "heikin": 1.54,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 2.223
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 101,
        "ouatsu": 170.885,
        "saikou": 2.18,
        "heikin": 1.55,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 2.163
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 104,
        "ouatsu": 170.888,
        "saikou": 2,
        "heikin": 1.66,
        "boshuAvg30d": 114.3,
        "heikinAvg30d": 2.245
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 105,
        "ouatsu": 175.685,
        "saikou": 2,
        "heikin": 1.54,
        "boshuAvg30d": 115.3,
        "heikinAvg30d": 2.209
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 106,
        "ouatsu": 175.684,
        "saikou": 2.98,
        "heikin": 1.66,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 2.572
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 107,
        "ouatsu": 175.685,
        "saikou": 5.12,
        "heikin": 3.41,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 2.742
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 107,
        "ouatsu": 175.687,
        "saikou": 5.12,
        "heikin": 3.59,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 2.811
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 107,
        "ouatsu": 175.684,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 2.531
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 110,
        "ouatsu": 180.489,
        "saikou": 2.08,
        "heikin": 1.63,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 2.227
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 110,
        "ouatsu": 180.487,
        "saikou": 2.28,
        "heikin": 1.38,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 2.054
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 111,
        "ouatsu": 299.871,
        "saikou": 2,
        "heikin": 0.77,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 2.034
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 112,
        "ouatsu": 277.99,
        "saikou": 2,
        "heikin": 0.68,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 1.889
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 112,
        "ouatsu": 277.993,
        "saikou": 1.83,
        "heikin": 0.58,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 1.834
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 112,
        "ouatsu": 207.01,
        "saikou": 2,
        "heikin": 0.66,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 1.75
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 111,
        "ouatsu": 163.917,
        "saikou": 6,
        "heikin": 1.38,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 1.511
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 111,
        "ouatsu": 163.916,
        "saikou": 1.58,
        "heikin": 0.51,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 1.489
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 111,
        "ouatsu": 156.808,
        "saikou": 1.64,
        "heikin": 1.36,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 1.668
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 110,
        "ouatsu": 156.81,
        "saikou": 2,
        "heikin": 1.55,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 1.845
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 110,
        "ouatsu": 257.379,
        "saikou": 1.84,
        "heikin": 1.56,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 1.927
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 110,
        "ouatsu": 184.421,
        "saikou": 3.98,
        "heikin": 2.39,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 2.067
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 109,
        "ouatsu": 202.14,
        "saikou": 4.82,
        "heikin": 3.13,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 2.409
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 109,
        "ouatsu": 180.488,
        "saikou": 5.5,
        "heikin": 3.35,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 2.769
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 109,
        "ouatsu": 180.49,
        "saikou": 9.48,
        "heikin": 3.31,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 2.928
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 109,
        "ouatsu": 158.608,
        "saikou": 6.13,
        "heikin": 4.42,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 3.255
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 108,
        "ouatsu": 158.61,
        "saikou": 9.48,
        "heikin": 4.73,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 3.209
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 109,
        "ouatsu": 158.609,
        "saikou": 5.21,
        "heikin": 2.52,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 3.311
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 108,
        "ouatsu": 159.49,
        "saikou": 7.98,
        "heikin": 5.1,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 3.519
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 108,
        "ouatsu": 159.488,
        "saikou": 7.98,
        "heikin": 5.59,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 3.317
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 108,
        "ouatsu": 159.49,
        "saikou": 7.58,
        "heikin": 5.22,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 3.38
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 108,
        "ouatsu": 161.48,
        "saikou": 7.89,
        "heikin": 5.19,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 3.174
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 108,
        "ouatsu": 183.355,
        "saikou": 5.48,
        "heikin": 2.39,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 3.154
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 108,
        "ouatsu": 183.355,
        "saikou": 5.28,
        "heikin": 2.38,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 2.876
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 106,
        "ouatsu": 178.556,
        "saikou": 4.88,
        "heikin": 2.32,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 2.534
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 106,
        "ouatsu": 178.556,
        "saikou": 5.28,
        "heikin": 2.34,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 2.219
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 106,
        "ouatsu": 178.555,
        "saikou": 4.48,
        "heikin": 2.18,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 2.136
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 106,
        "ouatsu": 183.355,
        "saikou": 7.89,
        "heikin": 4.43,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 2.016
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 105,
        "ouatsu": 183.158,
        "saikou": 2.88,
        "heikin": 1.79,
        "boshuAvg30d": 115.3,
        "heikinAvg30d": 2.025
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 105,
        "ouatsu": 183.156,
        "saikou": 2.26,
        "heikin": 1.2,
        "boshuAvg30d": 114.3,
        "heikinAvg30d": 1.721
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 41,
        "ouatsu": 225.343,
        "saikou": 1.07,
        "heikin": 0.52,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.795
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 41,
        "ouatsu": 225.343,
        "saikou": 1.07,
        "heikin": 0.52,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.701
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 41,
        "ouatsu": 208.343,
        "saikou": 1.6,
        "heikin": 0.88,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.635
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 41,
        "ouatsu": 210.326,
        "saikou": 1.7,
        "heikin": 1.2,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.677
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 41,
        "ouatsu": 209.326,
        "saikou": 1.7,
        "heikin": 0.77,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.743
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 41,
        "ouatsu": 227.326,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.785
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 41,
        "ouatsu": 192.326,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.854
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 41,
        "ouatsu": 181.783,
        "saikou": 1.7,
        "heikin": 0.84,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.876
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 41,
        "ouatsu": 194.326,
        "saikou": 1.7,
        "heikin": 0.91,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.906
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 41,
        "ouatsu": 194.326,
        "saikou": 1.7,
        "heikin": 0.92,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.905
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 41,
        "ouatsu": 224.326,
        "saikou": 1.7,
        "heikin": 1.02,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.871
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 41,
        "ouatsu": 204.326,
        "saikou": 1.7,
        "heikin": 0.95,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.907
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 44,
        "ouatsu": 227.326,
        "saikou": 1.7,
        "heikin": 1.17,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.01
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 45,
        "ouatsu": 227.326,
        "saikou": 1.7,
        "heikin": 1.28,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.016
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 206.326,
        "saikou": 1.7,
        "heikin": 0.96,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.07
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 46,
        "ouatsu": 226.326,
        "saikou": 1.07,
        "heikin": 0.63,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 1.067
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 46,
        "ouatsu": 220.326,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 1.147
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 46,
        "ouatsu": 219.326,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 1.093
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 48,
        "ouatsu": 193.326,
        "saikou": 1.73,
        "heikin": 1.29,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.169
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 49,
        "ouatsu": 168.326,
        "saikou": 1.68,
        "heikin": 1.22,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 1.203
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 179.326,
        "saikou": 1.74,
        "heikin": 1.25,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.107
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 50,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 1.23,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.13
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 50,
        "ouatsu": 177.343,
        "saikou": 1.7,
        "heikin": 1.22,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.119
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 50,
        "ouatsu": 177.343,
        "saikou": 1.7,
        "heikin": 1.22,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.104
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 49,
        "ouatsu": 177.343,
        "saikou": 1.7,
        "heikin": 1.29,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.107
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 49,
        "ouatsu": 177.343,
        "saikou": 1.7,
        "heikin": 1.32,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.1
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 49,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 1.26,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.093
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 49,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 1.3,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 1.095
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 48,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 1.26,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.148
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 47,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.89,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.136
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 45,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.89,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.221
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 45,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.88,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.202
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 45,
        "ouatsu": 191.326,
        "saikou": 1.7,
        "heikin": 1.48,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.382
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 171.326,
        "saikou": 1.6,
        "heikin": 1.12,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.544
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 44,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.34,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.502
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 160.343,
        "saikou": 1.6,
        "heikin": 0.91,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 1.513
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 42,
        "ouatsu": 159.343,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.668
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 42,
        "ouatsu": 161.343,
        "saikou": 1.6,
        "heikin": 1.01,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.555
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 42,
        "ouatsu": 161.343,
        "saikou": 1.6,
        "heikin": 1.01,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.385
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 42,
        "ouatsu": 160.343,
        "saikou": 1.6,
        "heikin": 0.99,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.395
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 42,
        "ouatsu": 162.343,
        "saikou": 1.6,
        "heikin": 1.04,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.326
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 42,
        "ouatsu": 162.343,
        "saikou": 1.6,
        "heikin": 1.04,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.414
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 194.343,
        "saikou": 1.6,
        "heikin": 1.46,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.081
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 195.343,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.988
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 196.326,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.907
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 42,
        "ouatsu": 213.326,
        "saikou": 1.6,
        "heikin": 0.56,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.767
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 42,
        "ouatsu": 196.326,
        "saikou": 1.6,
        "heikin": 1.04,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.813
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 42,
        "ouatsu": 195.326,
        "saikou": 1.6,
        "heikin": 0.9,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.826
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 166,
        "ouatsu": 198.529,
        "saikou": 4.97,
        "heikin": 3.19,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.16
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 166,
        "ouatsu": 200.453,
        "saikou": 4.79,
        "heikin": 3.05,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.848
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 166,
        "ouatsu": 202.449,
        "saikou": 4.71,
        "heikin": 2.99,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.781
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 166,
        "ouatsu": 208.396,
        "saikou": 4.69,
        "heikin": 2.96,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.778
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 166,
        "ouatsu": 202.559,
        "saikou": 4.69,
        "heikin": 2.97,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.894
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 166,
        "ouatsu": 202.453,
        "saikou": 4.69,
        "heikin": 3.13,
        "boshuAvg30d": 161.0,
        "heikinAvg30d": 3.953
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 165,
        "ouatsu": 233.993,
        "saikou": 4.69,
        "heikin": 2.9,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.864
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 165,
        "ouatsu": 284.169,
        "saikou": 4.69,
        "heikin": 3.16,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.967
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 165,
        "ouatsu": 291.993,
        "saikou": 4.64,
        "heikin": 3.12,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.985
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 165,
        "ouatsu": 287.997,
        "saikou": 4.64,
        "heikin": 2.82,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.037
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 165,
        "ouatsu": 291.993,
        "saikou": 4.46,
        "heikin": 2.99,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.167
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 165,
        "ouatsu": 242.942,
        "saikou": 4.42,
        "heikin": 2.72,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.239
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 169,
        "ouatsu": 238.946,
        "saikou": 4.42,
        "heikin": 2.7,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 4.534
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 170,
        "ouatsu": 241.866,
        "saikou": 4.34,
        "heikin": 2.64,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 4.676
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 171,
        "ouatsu": 241.866,
        "saikou": 4.43,
        "heikin": 2.69,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 4.966
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 274.078,
        "saikou": 4.65,
        "heikin": 2.98,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.023
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 278.983,
        "saikou": 4.57,
        "heikin": 2.97,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.902
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 239.883,
        "saikou": 1.53,
        "heikin": 1,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.088
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 176,
        "ouatsu": 234.979,
        "saikou": 1.4,
        "heikin": 0.91,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 4.696
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 176,
        "ouatsu": 309.879,
        "saikou": 1.37,
        "heikin": 1,
        "boshuAvg30d": 173.0,
        "heikinAvg30d": 4.142
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 178,
        "ouatsu": 285.074,
        "saikou": 2.03,
        "heikin": 1.65,
        "boshuAvg30d": 174.0,
        "heikinAvg30d": 4.151
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 179,
        "ouatsu": 276.154,
        "saikou": 1.79,
        "heikin": 0.61,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.805
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 179,
        "ouatsu": 250.433,
        "saikou": 2.3,
        "heikin": 0.93,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.625
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 179,
        "ouatsu": 250.503,
        "saikou": 1.95,
        "heikin": 1.7,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.495
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 179,
        "ouatsu": 238.7,
        "saikou": 2.2,
        "heikin": 2.01,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.573
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 179,
        "ouatsu": 238.509,
        "saikou": 2.09,
        "heikin": 1.86,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.524
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 179,
        "ouatsu": 242.698,
        "saikou": 2.26,
        "heikin": 1.97,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.848
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 179,
        "ouatsu": 252.531,
        "saikou": 2.54,
        "heikin": 2.09,
        "boshuAvg30d": 174.0,
        "heikinAvg30d": 4.26
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 178,
        "ouatsu": 302.242,
        "saikou": 2.09,
        "heikin": 1.73,
        "boshuAvg30d": 174.0,
        "heikinAvg30d": 4.193
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 176,
        "ouatsu": 307.866,
        "saikou": 2.18,
        "heikin": 1.78,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 4.36
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 172,
        "ouatsu": 305.962,
        "saikou": 2.81,
        "heikin": 2.04,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.147
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 172,
        "ouatsu": 281.212,
        "saikou": 5.61,
        "heikin": 3.65,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.407
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 172,
        "ouatsu": 236.761,
        "saikou": 4.61,
        "heikin": 3.18,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.588
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 172,
        "ouatsu": 218.919,
        "saikou": 5.43,
        "heikin": 3.63,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.986
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 171,
        "ouatsu": 211.097,
        "saikou": 5.74,
        "heikin": 3.73,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.717
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 170,
        "ouatsu": 187.485,
        "saikou": 6.54,
        "heikin": 4.35,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.56
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 169,
        "ouatsu": 146.708,
        "saikou": 6.63,
        "heikin": 3.98,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.627
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 169,
        "ouatsu": 187.772,
        "saikou": 7.39,
        "heikin": 4.87,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.782
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 169,
        "ouatsu": 193.721,
        "saikou": 7.1,
        "heikin": 4.58,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.769
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 169,
        "ouatsu": 184.197,
        "saikou": 7.41,
        "heikin": 4.72,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.615
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 169,
        "ouatsu": 207.003,
        "saikou": 7.12,
        "heikin": 4.51,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.521
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 169,
        "ouatsu": 268.5,
        "saikou": 7.77,
        "heikin": 5.28,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.364
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 169,
        "ouatsu": 253.086,
        "saikou": 7.82,
        "heikin": 5.13,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.399
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 170,
        "ouatsu": 258.013,
        "saikou": 7.73,
        "heikin": 5.22,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.278
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 170,
        "ouatsu": 275.42,
        "saikou": 7.94,
        "heikin": 5.14,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.214
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 170,
        "ouatsu": 220.812,
        "saikou": 7.1,
        "heikin": 4.4,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 4.688
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 170,
        "ouatsu": 214.868,
        "saikou": 7.26,
        "heikin": 4.49,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 4.708
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 169,
        "ouatsu": 219.494,
        "saikou": 5.78,
        "heikin": 3.59,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 4.056
      }
    ]
  }
};
