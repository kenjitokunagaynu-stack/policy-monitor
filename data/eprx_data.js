// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/12/01〜2026/12/30）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-31",
  "fetchedAt": "2026-12-31",
  "avgWindowLabel": "過去30日平均（2026/12/01〜2026/12/30）",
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
      "boshu": 998,
      "ouatsu": 1472.404,
      "saikou": 10,
      "heikin": 2.19,
      "boshuAvg30d": 1012.4,
      "heikinAvg30d": 2.316
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 998,
      "ouatsu": 1638.602,
      "saikou": 10,
      "heikin": 2.71,
      "boshuAvg30d": 1012.4,
      "heikinAvg30d": 2.446
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 998,
      "ouatsu": 1629.591,
      "saikou": 10,
      "heikin": 2.35,
      "boshuAvg30d": 1012.4,
      "heikinAvg30d": 2.235
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 997,
      "ouatsu": 1669.753,
      "saikou": 10,
      "heikin": 2.88,
      "boshuAvg30d": 1011.4,
      "heikinAvg30d": 2.402
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 992,
      "ouatsu": 1554.062,
      "saikou": 9.99,
      "heikin": 2.58,
      "boshuAvg30d": 1006.4,
      "heikinAvg30d": 2.415
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 992,
      "ouatsu": 1587.996,
      "saikou": 10,
      "heikin": 2.75,
      "boshuAvg30d": 1006.0,
      "heikinAvg30d": 2.43
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 988,
      "ouatsu": 1705.381,
      "saikou": 10,
      "heikin": 2.71,
      "boshuAvg30d": 1010.2,
      "heikinAvg30d": 2.562
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 990,
      "ouatsu": 1720.87,
      "saikou": 10,
      "heikin": 2.02,
      "boshuAvg30d": 1012.2,
      "heikinAvg30d": 2.577
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 991,
      "ouatsu": 1761.817,
      "saikou": 9.99,
      "heikin": 2.38,
      "boshuAvg30d": 1013.2,
      "heikinAvg30d": 2.531
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 993,
      "ouatsu": 1737.149,
      "saikou": 10,
      "heikin": 2.15,
      "boshuAvg30d": 1015.2,
      "heikinAvg30d": 2.54
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 993,
      "ouatsu": 1723.38,
      "saikou": 10,
      "heikin": 2.52,
      "boshuAvg30d": 1015.2,
      "heikinAvg30d": 2.422
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 993,
      "ouatsu": 1704.944,
      "saikou": 10,
      "heikin": 2.5,
      "boshuAvg30d": 1015.2,
      "heikinAvg30d": 2.522
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1054,
      "ouatsu": 1635.472,
      "saikou": 9.7,
      "heikin": 2.02,
      "boshuAvg30d": 1076.2,
      "heikinAvg30d": 2.43
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1077,
      "ouatsu": 1693.887,
      "saikou": 10,
      "heikin": 2.56,
      "boshuAvg30d": 1099.2,
      "heikinAvg30d": 2.743
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1097,
      "ouatsu": 1675.188,
      "saikou": 10,
      "heikin": 2.33,
      "boshuAvg30d": 1119.9,
      "heikinAvg30d": 2.928
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1111,
      "ouatsu": 1675.48,
      "saikou": 10,
      "heikin": 2.7,
      "boshuAvg30d": 1133.9,
      "heikinAvg30d": 2.928
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1111,
      "ouatsu": 1682.8,
      "saikou": 9.7,
      "heikin": 2.34,
      "boshuAvg30d": 1133.9,
      "heikinAvg30d": 2.814
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1111,
      "ouatsu": 1762.065,
      "saikou": 10,
      "heikin": 2.85,
      "boshuAvg30d": 1133.9,
      "heikinAvg30d": 2.925
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1040,
      "ouatsu": 1686.479,
      "saikou": 10,
      "heikin": 2.48,
      "boshuAvg30d": 1077.8,
      "heikinAvg30d": 2.758
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1045,
      "ouatsu": 1696.982,
      "saikou": 10,
      "heikin": 2.92,
      "boshuAvg30d": 1082.9,
      "heikinAvg30d": 2.778
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1051,
      "ouatsu": 1614.494,
      "saikou": 9.99,
      "heikin": 2.97,
      "boshuAvg30d": 1083.2,
      "heikinAvg30d": 2.755
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1052,
      "ouatsu": 1554.757,
      "saikou": 9.7,
      "heikin": 2.03,
      "boshuAvg30d": 1084.2,
      "heikinAvg30d": 2.643
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1048,
      "ouatsu": 1525.324,
      "saikou": 10,
      "heikin": 2.56,
      "boshuAvg30d": 1080.1,
      "heikinAvg30d": 2.66
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1048,
      "ouatsu": 1415.619,
      "saikou": 10,
      "heikin": 2.67,
      "boshuAvg30d": 1080.1,
      "heikinAvg30d": 2.599
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1037,
      "ouatsu": 1322.087,
      "saikou": 10,
      "heikin": 2.16,
      "boshuAvg30d": 1069.1,
      "heikinAvg30d": 2.312
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1037,
      "ouatsu": 1385.745,
      "saikou": 10,
      "heikin": 2.5,
      "boshuAvg30d": 1069.1,
      "heikinAvg30d": 2.361
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1037,
      "ouatsu": 1452.455,
      "saikou": 7.89,
      "heikin": 2.13,
      "boshuAvg30d": 1069.1,
      "heikinAvg30d": 2.548
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1031,
      "ouatsu": 1548.368,
      "saikou": 10,
      "heikin": 2.51,
      "boshuAvg30d": 1063.1,
      "heikinAvg30d": 2.786
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1030,
      "ouatsu": 1545.981,
      "saikou": 10,
      "heikin": 2.34,
      "boshuAvg30d": 1059.2,
      "heikinAvg30d": 2.763
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1026,
      "ouatsu": 1731.315,
      "saikou": 10,
      "heikin": 2.73,
      "boshuAvg30d": 1055.2,
      "heikinAvg30d": 2.845
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1097,
      "ouatsu": 1704.996,
      "saikou": 10,
      "heikin": 2.77,
      "boshuAvg30d": 1120.5,
      "heikinAvg30d": 2.916
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1098,
      "ouatsu": 1706.723,
      "saikou": 9.5,
      "heikin": 2.81,
      "boshuAvg30d": 1121.5,
      "heikinAvg30d": 3.051
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1099,
      "ouatsu": 1733.518,
      "saikou": 10,
      "heikin": 3.29,
      "boshuAvg30d": 1122.5,
      "heikinAvg30d": 3.238
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1095,
      "ouatsu": 1615.822,
      "saikou": 10,
      "heikin": 3.27,
      "boshuAvg30d": 1118.5,
      "heikinAvg30d": 3.499
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1093,
      "ouatsu": 1739.75,
      "saikou": 10,
      "heikin": 3.61,
      "boshuAvg30d": 1115.5,
      "heikinAvg30d": 3.346
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1088,
      "ouatsu": 1683.729,
      "saikou": 10,
      "heikin": 3.63,
      "boshuAvg30d": 1110.5,
      "heikinAvg30d": 3.37
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1084,
      "ouatsu": 1724.787,
      "saikou": 9.99,
      "heikin": 3.29,
      "boshuAvg30d": 1106.9,
      "heikinAvg30d": 3.328
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1083,
      "ouatsu": 1736.216,
      "saikou": 9.99,
      "heikin": 3.48,
      "boshuAvg30d": 1105.9,
      "heikinAvg30d": 3.372
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1084,
      "ouatsu": 1666.233,
      "saikou": 10,
      "heikin": 2.98,
      "boshuAvg30d": 1106.9,
      "heikinAvg30d": 3.205
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1081,
      "ouatsu": 1727.021,
      "saikou": 9.91,
      "heikin": 3.05,
      "boshuAvg30d": 1103.9,
      "heikinAvg30d": 3.173
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1078,
      "ouatsu": 1785.608,
      "saikou": 10,
      "heikin": 2.69,
      "boshuAvg30d": 1100.9,
      "heikinAvg30d": 3.064
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1077,
      "ouatsu": 1833.052,
      "saikou": 9.91,
      "heikin": 2.74,
      "boshuAvg30d": 1099.5,
      "heikinAvg30d": 2.897
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 987,
      "ouatsu": 1816.426,
      "saikou": 10,
      "heikin": 2.77,
      "boshuAvg30d": 1009.5,
      "heikinAvg30d": 2.792
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 988,
      "ouatsu": 1826.091,
      "saikou": 8.5,
      "heikin": 2.37,
      "boshuAvg30d": 1010.5,
      "heikinAvg30d": 2.887
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 988,
      "ouatsu": 1890.857,
      "saikou": 10,
      "heikin": 2.84,
      "boshuAvg30d": 1010.5,
      "heikinAvg30d": 2.863
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 979,
      "ouatsu": 1907.862,
      "saikou": 7.48,
      "heikin": 2.37,
      "boshuAvg30d": 1001.5,
      "heikinAvg30d": 2.489
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 969,
      "ouatsu": 1894.85,
      "saikou": 9.91,
      "heikin": 2.52,
      "boshuAvg30d": 991.5,
      "heikinAvg30d": 2.587
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 961,
      "ouatsu": 1812.595,
      "saikou": 10,
      "heikin": 2.52,
      "boshuAvg30d": 983.5,
      "heikinAvg30d": 2.361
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
        "ouatsu": 80.908,
        "saikou": 10,
        "heikin": 6.23,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 6.721
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.03,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.526
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.23,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 6.607
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.02,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.724
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 124.918,
        "saikou": 9.7,
        "heikin": 6.24,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.229
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.01,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.113
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 147.24,
        "saikou": 10,
        "heikin": 9.19,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 8.214
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.48,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 7.635
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.9,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.56
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 126.908,
        "saikou": 10,
        "heikin": 6.39,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 8.074
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.04,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.49
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.1,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 7.961
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 118.918,
        "saikou": 9.7,
        "heikin": 6.04,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 7.117
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.91,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 7.878
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.11,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.526
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.88,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 8.078
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 118.918,
        "saikou": 9.7,
        "heikin": 5.95,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.279
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.88,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.239
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.06,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.229
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 170.208,
        "saikou": 10,
        "heikin": 7,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.338
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 145.25,
        "saikou": 9.91,
        "heikin": 8.93,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.188
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 163.514,
        "saikou": 9.7,
        "heikin": 3.72,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.556
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 9.19,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.039
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 79.208,
        "saikou": 10,
        "heikin": 9.33,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.903
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 51.544,
        "saikou": 10,
        "heikin": 3.94,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.026
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 77.258,
        "saikou": 10,
        "heikin": 9.58,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.417
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 92.968,
        "saikou": 7.89,
        "heikin": 4.81,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.295
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 117.258,
        "saikou": 10,
        "heikin": 7.9,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.312
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 93.958,
        "saikou": 10,
        "heikin": 4.46,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.056
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 117.258,
        "saikou": 10,
        "heikin": 8.34,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.494
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.48,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.899
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 88.918,
        "saikou": 9.5,
        "heikin": 5.86,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 8.091
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.86,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.312
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 90.908,
        "saikou": 10,
        "heikin": 5.96,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.768
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.97,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.805
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 9.11,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.729
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 89.132,
        "saikou": 9.2,
        "heikin": 5.58,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.515
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 115.25,
        "saikou": 9.91,
        "heikin": 8.65,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.818
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 93.09,
        "saikou": 10,
        "heikin": 6.12,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.644
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 117.218,
        "saikou": 9.91,
        "heikin": 8.72,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.539
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 92.09,
        "saikou": 10,
        "heikin": 5.84,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.58
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.58,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.18
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.55,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.21
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 118.918,
        "saikou": 8.5,
        "heikin": 5.27,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.264
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.17,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.284
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 118.918,
        "saikou": 7.48,
        "heikin": 4.87,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.207
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 107.218,
        "saikou": 9.91,
        "heikin": 8.93,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.339
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 8.93,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.717
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 88.735,
        "saikou": 4.28,
        "heikin": 3.21,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 3.92
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 88.735,
        "saikou": 4.55,
        "heikin": 2.44,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 4.067
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 74.087,
        "saikou": 4.55,
        "heikin": 2.85,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 4.498
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 94.65,
        "saikou": 4.74,
        "heikin": 2.37,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 4.334
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 90.702,
        "saikou": 4.77,
        "heikin": 2.35,
        "boshuAvg30d": 110.4,
        "heikinAvg30d": 4.02
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 83.98,
        "saikou": 4.59,
        "heikin": 2.54,
        "boshuAvg30d": 111.4,
        "heikinAvg30d": 4.145
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 94.65,
        "saikou": 4.52,
        "heikin": 2.35,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 3.978
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 94.65,
        "saikou": 4.68,
        "heikin": 2.29,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 3.807
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 94.65,
        "saikou": 4.74,
        "heikin": 2.31,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 3.829
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 94.65,
        "saikou": 4.8,
        "heikin": 2.44,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 4.19
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 93,
        "saikou": 4.77,
        "heikin": 2.42,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 3.949
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 94.65,
        "saikou": 4.9,
        "heikin": 2.85,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 3.622
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 84.016,
        "saikou": 3.35,
        "heikin": 1.95,
        "boshuAvg30d": 126.0,
        "heikinAvg30d": 3.54
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 118.65,
        "saikou": 4.75,
        "heikin": 2.46,
        "boshuAvg30d": 129.0,
        "heikinAvg30d": 3.568
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 118.65,
        "saikou": 3.88,
        "heikin": 2.04,
        "boshuAvg30d": 132.0,
        "heikinAvg30d": 3.641
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 118.65,
        "saikou": 3.35,
        "heikin": 1.9,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.823
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 118.65,
        "saikou": 3.57,
        "heikin": 2.52,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.707
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 142.65,
        "saikou": 3.95,
        "heikin": 2.51,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.918
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 120.458,
        "saikou": 4.59,
        "heikin": 2.34,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 3.726
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 120.494,
        "saikou": 3.54,
        "heikin": 2.19,
        "boshuAvg30d": 70.3,
        "heikinAvg30d": 3.825
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 120.494,
        "saikou": 3.67,
        "heikin": 2.4,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 4.018
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 84.758,
        "saikou": 5.8,
        "heikin": 3.47,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 4.095
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 76.912,
        "saikou": 6.07,
        "heikin": 3.78,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.284
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 73.392,
        "saikou": 6.18,
        "heikin": 4.18,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.485
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 64.245,
        "saikou": 6.09,
        "heikin": 4.6,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 4.881
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 62.445,
        "saikou": 6.09,
        "heikin": 4.58,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 4.713
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 74.444,
        "saikou": 4.45,
        "heikin": 3.49,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 4.465
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 79.624,
        "saikou": 3.5,
        "heikin": 2.67,
        "boshuAvg30d": 63.6,
        "heikinAvg30d": 4.473
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 76.374,
        "saikou": 3.1,
        "heikin": 2.48,
        "boshuAvg30d": 61.7,
        "heikinAvg30d": 4.451
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 118.146,
        "saikou": 4.65,
        "heikin": 2.92,
        "boshuAvg30d": 59.7,
        "heikinAvg30d": 3.93
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 130.846,
        "saikou": 3.95,
        "heikin": 2.71,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 3.485
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 120.682,
        "saikou": 3.16,
        "heikin": 1.84,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 3.454
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 118.882,
        "saikou": 3.05,
        "heikin": 1.81,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 3.145
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 87.144,
        "saikou": 5.07,
        "heikin": 1.99,
        "boshuAvg30d": 135.0,
        "heikinAvg30d": 3.171
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 81.145,
        "saikou": 3.62,
        "heikin": 2.56,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.207
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 67.54,
        "saikou": 2.29,
        "heikin": 1.69,
        "boshuAvg30d": 132.0,
        "heikinAvg30d": 2.884
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 68.857,
        "saikou": 2.89,
        "heikin": 2.19,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.131
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 68.857,
        "saikou": 2.53,
        "heikin": 2.15,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.131
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 68.857,
        "saikou": 2.88,
        "heikin": 2.09,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.075
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 70.507,
        "saikou": 2.84,
        "heikin": 2.02,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.264
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 100.895,
        "saikou": 2.89,
        "heikin": 1.81,
        "boshuAvg30d": 130.0,
        "heikinAvg30d": 3.074
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 100.895,
        "saikou": 3.19,
        "heikin": 2.13,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 3.011
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 84.947,
        "saikou": 3.02,
        "heikin": 1.78,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 2.358
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 88.895,
        "saikou": 3.04,
        "heikin": 1.83,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 3.1
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 89.02,
        "saikou": 2.5,
        "heikin": 1.59,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 2.924
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 89.02,
        "saikou": 3.85,
        "heikin": 2.35,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 3.45
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 78.35,
        "saikou": 3.35,
        "heikin": 2.66,
        "boshuAvg30d": 39.0,
        "heikinAvg30d": 3.679
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 92.85,
        "saikou": 4.08,
        "heikin": 3.21,
        "boshuAvg30d": 39.0,
        "heikinAvg30d": 4.272
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 146,
        "ouatsu": 396.104,
        "saikou": 0.87,
        "heikin": 0.56,
        "boshuAvg30d": 156.0,
        "heikinAvg30d": 0.78
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 146,
        "ouatsu": 437.694,
        "saikou": 2.49,
        "heikin": 0.81,
        "boshuAvg30d": 156.0,
        "heikinAvg30d": 0.753
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 146,
        "ouatsu": 465.814,
        "saikou": 1.63,
        "heikin": 0.68,
        "boshuAvg30d": 156.0,
        "heikinAvg30d": 0.702
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 145,
        "ouatsu": 463.304,
        "saikou": 2.31,
        "heikin": 1.12,
        "boshuAvg30d": 155.0,
        "heikinAvg30d": 0.754
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 144,
        "ouatsu": 408.287,
        "saikou": 2.32,
        "heikin": 1.04,
        "boshuAvg30d": 154.0,
        "heikinAvg30d": 0.705
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 143,
        "ouatsu": 412.096,
        "saikou": 1.58,
        "heikin": 0.64,
        "boshuAvg30d": 152.6,
        "heikinAvg30d": 0.715
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 141,
        "ouatsu": 413.228,
        "saikou": 1.93,
        "heikin": 0.82,
        "boshuAvg30d": 150.3,
        "heikinAvg30d": 0.652
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 143,
        "ouatsu": 446.723,
        "saikou": 2.12,
        "heikin": 0.91,
        "boshuAvg30d": 152.3,
        "heikinAvg30d": 0.712
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 143,
        "ouatsu": 440.487,
        "saikou": 1.77,
        "heikin": 0.74,
        "boshuAvg30d": 152.3,
        "heikinAvg30d": 0.695
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 144,
        "ouatsu": 448.015,
        "saikou": 1.59,
        "heikin": 0.66,
        "boshuAvg30d": 153.3,
        "heikinAvg30d": 0.635
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 144,
        "ouatsu": 418.215,
        "saikou": 1.56,
        "heikin": 0.63,
        "boshuAvg30d": 153.3,
        "heikinAvg30d": 0.607
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 144,
        "ouatsu": 418.219,
        "saikou": 1.52,
        "heikin": 0.58,
        "boshuAvg30d": 153.3,
        "heikinAvg30d": 0.664
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 427.596,
        "saikou": 1.58,
        "heikin": 0.78,
        "boshuAvg30d": 174.3,
        "heikinAvg30d": 0.853
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 173,
        "ouatsu": 437.162,
        "saikou": 2.74,
        "heikin": 1.05,
        "boshuAvg30d": 182.3,
        "heikinAvg30d": 1.213
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 178,
        "ouatsu": 439.159,
        "saikou": 1.53,
        "heikin": 0.88,
        "boshuAvg30d": 188.0,
        "heikinAvg30d": 1.388
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 182,
        "ouatsu": 348.846,
        "saikou": 2.98,
        "heikin": 1.02,
        "boshuAvg30d": 192.0,
        "heikinAvg30d": 1.489
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 182,
        "ouatsu": 360.547,
        "saikou": 2.4,
        "heikin": 0.81,
        "boshuAvg30d": 192.0,
        "heikinAvg30d": 1.143
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 182,
        "ouatsu": 390.054,
        "saikou": 3.3,
        "heikin": 1.01,
        "boshuAvg30d": 192.0,
        "heikinAvg30d": 1.286
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 173,
        "ouatsu": 397.858,
        "saikou": 0.54,
        "heikin": 0.45,
        "boshuAvg30d": 183.5,
        "heikinAvg30d": 1.259
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 351.622,
        "saikou": 2.29,
        "heikin": 1.23,
        "boshuAvg30d": 183.6,
        "heikinAvg30d": 1.282
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 173,
        "ouatsu": 333.98,
        "saikou": 1.74,
        "heikin": 0.91,
        "boshuAvg30d": 183.6,
        "heikinAvg30d": 1.204
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 172,
        "ouatsu": 378.489,
        "saikou": 2.36,
        "heikin": 1.17,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.22
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 168,
        "ouatsu": 413.799,
        "saikou": 3.12,
        "heikin": 1.46,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 1.276
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 169,
        "ouatsu": 354.658,
        "saikou": 6.44,
        "heikin": 1.54,
        "boshuAvg30d": 179.5,
        "heikinAvg30d": 1.32
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 169,
        "ouatsu": 336.712,
        "saikou": 1.42,
        "heikin": 0.91,
        "boshuAvg30d": 179.5,
        "heikinAvg30d": 1.055
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 169,
        "ouatsu": 319.188,
        "saikou": 1.36,
        "heikin": 0.93,
        "boshuAvg30d": 179.5,
        "heikinAvg30d": 0.998
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 169,
        "ouatsu": 351.704,
        "saikou": 1.37,
        "heikin": 0.94,
        "boshuAvg30d": 179.5,
        "heikinAvg30d": 1.197
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 168,
        "ouatsu": 423.552,
        "saikou": 1.93,
        "heikin": 1.32,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 1.359
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 168,
        "ouatsu": 410.343,
        "saikou": 2.86,
        "heikin": 1.24,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 1.162
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 168,
        "ouatsu": 476.991,
        "saikou": 2.37,
        "heikin": 0.98,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 1.244
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 167,
        "ouatsu": 475.421,
        "saikou": 0.77,
        "heikin": 0.66,
        "boshuAvg30d": 177.6,
        "heikinAvg30d": 1.097
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 167,
        "ouatsu": 425.317,
        "saikou": 3.14,
        "heikin": 1.04,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 1.103
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 167,
        "ouatsu": 439.322,
        "saikou": 2.28,
        "heikin": 0.87,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 1.113
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 430.376,
        "saikou": 2.2,
        "heikin": 1.14,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 1.436
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 500.477,
        "saikou": 2.5,
        "heikin": 0.88,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 1.424
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 167,
        "ouatsu": 500.786,
        "saikou": 1.8,
        "heikin": 0.82,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 1.259
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 167,
        "ouatsu": 594.052,
        "saikou": 1.29,
        "heikin": 0.69,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 1.138
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 167,
        "ouatsu": 552.615,
        "saikou": 1.26,
        "heikin": 0.8,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 1.103
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 167,
        "ouatsu": 523.904,
        "saikou": 3.1,
        "heikin": 1,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 1.095
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 166,
        "ouatsu": 502.081,
        "saikou": 0.83,
        "heikin": 0.61,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 0.932
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 166,
        "ouatsu": 502.751,
        "saikou": 2.89,
        "heikin": 0.86,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 0.911
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 166,
        "ouatsu": 532.047,
        "saikou": 1.93,
        "heikin": 0.62,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 0.759
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 481.878,
        "saikou": 1.06,
        "heikin": 0.55,
        "boshuAvg30d": 174.5,
        "heikinAvg30d": 0.676
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 165,
        "ouatsu": 507.289,
        "saikou": 3.54,
        "heikin": 1.02,
        "boshuAvg30d": 174.5,
        "heikinAvg30d": 1.144
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 165,
        "ouatsu": 531.051,
        "saikou": 1.63,
        "heikin": 0.82,
        "boshuAvg30d": 174.5,
        "heikinAvg30d": 1.066
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 163,
        "ouatsu": 570.077,
        "saikou": 3.1,
        "heikin": 1.24,
        "boshuAvg30d": 172.5,
        "heikinAvg30d": 0.833
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 161,
        "ouatsu": 529.088,
        "saikou": 3.49,
        "heikin": 1.04,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 0.907
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 160,
        "ouatsu": 581.379,
        "saikou": 1.69,
        "heikin": 0.68,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 0.792
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 164.038,
        "saikou": 5.15,
        "heikin": 1.4,
        "boshuAvg30d": 53.1,
        "heikinAvg30d": 1.68
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 187.872,
        "saikou": 5.15,
        "heikin": 1.47,
        "boshuAvg30d": 53.1,
        "heikinAvg30d": 1.563
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 187.935,
        "saikou": 5.15,
        "heikin": 1.55,
        "boshuAvg30d": 53.1,
        "heikinAvg30d": 1.626
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 187.778,
        "saikou": 5.15,
        "heikin": 1.54,
        "boshuAvg30d": 53.1,
        "heikinAvg30d": 1.512
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 182.124,
        "saikou": 5.15,
        "heikin": 1.7,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 1.579
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 181.712,
        "saikou": 5.15,
        "heikin": 1.34,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 1.507
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 235.268,
        "saikou": 5.15,
        "heikin": 1.31,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 1.424
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 233.701,
        "saikou": 5.15,
        "heikin": 1.29,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 1.456
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 239.203,
        "saikou": 5.15,
        "heikin": 1.18,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 1.352
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 229.277,
        "saikou": 2.69,
        "heikin": 1.16,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 1.356
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 231.267,
        "saikou": 5.15,
        "heikin": 1.1,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 1.189
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 197.545,
        "saikou": 5.15,
        "heikin": 1.45,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 1.18
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 172.604,
        "saikou": 4.83,
        "heikin": 1.41,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 1.489
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 159.529,
        "saikou": 5.04,
        "heikin": 1.38,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 1.781
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 170.997,
        "saikou": 4.82,
        "heikin": 2.15,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 2.122
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 182.414,
        "saikou": 4.9,
        "heikin": 1.43,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 1.899
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 182.406,
        "saikou": 4.87,
        "heikin": 1.33,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 1.945
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 182.406,
        "saikou": 5.15,
        "heikin": 2.01,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 2.216
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 176.49,
        "saikou": 9.47,
        "heikin": 2.34,
        "boshuAvg30d": 74.1,
        "heikinAvg30d": 2.15
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 178.526,
        "saikou": 9.47,
        "heikin": 2.41,
        "boshuAvg30d": 74.1,
        "heikinAvg30d": 2.66
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 165.095,
        "saikou": 9.47,
        "heikin": 3.1,
        "boshuAvg30d": 75.1,
        "heikinAvg30d": 2.973
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 163.105,
        "saikou": 5.15,
        "heikin": 2.44,
        "boshuAvg30d": 74.1,
        "heikinAvg30d": 3.021
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 153.308,
        "saikou": 5.15,
        "heikin": 2.72,
        "boshuAvg30d": 74.1,
        "heikinAvg30d": 2.794
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 155.207,
        "saikou": 3.26,
        "heikin": 2.44,
        "boshuAvg30d": 73.1,
        "heikinAvg30d": 2.738
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 162.715,
        "saikou": 5.15,
        "heikin": 2.34,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 2.599
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 172.558,
        "saikou": 2.94,
        "heikin": 2.09,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 2.632
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 169.071,
        "saikou": 2.29,
        "heikin": 1.77,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 2.279
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 170.466,
        "saikou": 8,
        "heikin": 1.95,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 2.37
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 162.378,
        "saikou": 5.15,
        "heikin": 1.73,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 2.403
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 188.105,
        "saikou": 5.15,
        "heikin": 1.59,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 2.446
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 132.971,
        "saikou": 5.15,
        "heikin": 2.25,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 2.475
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 208.961,
        "saikou": 5.15,
        "heikin": 2.04,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 2.439
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 265.211,
        "saikou": 8.47,
        "heikin": 2.29,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 2.569
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 265.211,
        "saikou": 8.47,
        "heikin": 2.55,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 2.839
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 273.464,
        "saikou": 8.47,
        "heikin": 2.47,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 2.732
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 271.44,
        "saikou": 5.15,
        "heikin": 2.17,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 2.432
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 245.71,
        "saikou": 5.15,
        "heikin": 1.84,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 2.652
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 245.71,
        "saikou": 5.15,
        "heikin": 1.74,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 2.643
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 236.264,
        "saikou": 5.15,
        "heikin": 1.4,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 1.96
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 314.926,
        "saikou": 5.15,
        "heikin": 1.74,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 2.005
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 316.924,
        "saikou": 5.15,
        "heikin": 1.43,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 1.895
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 320.514,
        "saikou": 5.15,
        "heikin": 1.39,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 1.781
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 346.367,
        "saikou": 5.15,
        "heikin": 1.23,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 1.588
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 348.357,
        "saikou": 5.15,
        "heikin": 1.22,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 1.657
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 356.163,
        "saikou": 5.59,
        "heikin": 1.94,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 1.785
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 375.153,
        "saikou": 3.55,
        "heikin": 1.27,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 1.629
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 344.893,
        "saikou": 3.34,
        "heikin": 1.03,
        "boshuAvg30d": 63.1,
        "heikinAvg30d": 1.686
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 349.517,
        "saikou": 4.23,
        "heikin": 1.57,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 1.625
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 6.12,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.658
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 1.998,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.842
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 6,
        "heikin": 5.78,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.445
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.32,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.8
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.35,
        "boshuAvg30d": 59.0,
        "heikinAvg30d": 3.582
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 4.034
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.35,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 4.344
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 4.991
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 4.043
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 6.47,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 3.418
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 3.556
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 3.047
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 6.1,
        "heikin": 6.1,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 3.299
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.67,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 3.73
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.47,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.157
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.502
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 6.65,
        "heikin": 3.43,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 3.333
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 19.464,
        "saikou": 6,
        "heikin": 5.87,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.83
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.22,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.604
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 20.09,
        "saikou": 9.99,
        "heikin": 5.11,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 3.747
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 6.84,
        "saikou": 9.99,
        "heikin": 6.89,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.15
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.708
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 28.996,
        "saikou": 4.01,
        "heikin": 4.01,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.076
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 28.996,
        "saikou": 4.1,
        "heikin": 4.1,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.245
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 28.996,
        "saikou": 4.24,
        "heikin": 4.24,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 2.946
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 28.996,
        "saikou": 4.27,
        "heikin": 4.27,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 3.169
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 28.996,
        "saikou": 4.79,
        "heikin": 4.79,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.22
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 28.996,
        "saikou": 5.17,
        "heikin": 5.17,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.071
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 28.996,
        "saikou": 5.75,
        "heikin": 5.75,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.726
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 28.996,
        "saikou": 6.7,
        "heikin": 6.64,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.675
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 28.996,
        "saikou": 6.67,
        "heikin": 6.67,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.236
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 28.996,
        "saikou": 6.73,
        "heikin": 6.73,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.466
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 22.396,
        "saikou": 9.99,
        "heikin": 6.16,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.05
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 28.996,
        "saikou": 9.99,
        "heikin": 6.3,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.122
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 28.996,
        "saikou": 9.99,
        "heikin": 6.84,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.151
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 28.996,
        "saikou": 7.25,
        "heikin": 7.24,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.913
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 28.996,
        "saikou": 9.99,
        "heikin": 7.32,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.076
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 28.996,
        "saikou": 9.99,
        "heikin": 7.1,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.542
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 19.254,
        "saikou": 9.99,
        "heikin": 6.83,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.645
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.996,
        "saikou": 6.65,
        "heikin": 6.65,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.825
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 4.95,
        "heikin": 4.95,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.455
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 4.545
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 6.6,
        "heikin": 6.28,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 4.317
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 5.55,
        "heikin": 5.28,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 3.775
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 6.18,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 4.328
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 3.348
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 3.25,
        "heikin": 3.25,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 3.476
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 1.803
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 159.623,
        "saikou": 6.7,
        "heikin": 1.67,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.342
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 189.171,
        "saikou": 6.7,
        "heikin": 1.61,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.533
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 189.061,
        "saikou": 6.7,
        "heikin": 1.76,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.749
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 191.001,
        "saikou": 6.7,
        "heikin": 1.93,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.61
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 176.056,
        "saikou": 6.7,
        "heikin": 2.35,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 2.794
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 174.116,
        "saikou": 6.7,
        "heikin": 2.03,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 3.368
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 189.929,
        "saikou": 4.41,
        "heikin": 1.54,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 3.259
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 189.929,
        "saikou": 6.7,
        "heikin": 1.74,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 3.342
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 189.929,
        "saikou": 4.68,
        "heikin": 1.86,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 3.073
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 189.929,
        "saikou": 3.65,
        "heikin": 1.62,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.702
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 184.36,
        "saikou": 4.68,
        "heikin": 1.71,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.423
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 186.043,
        "saikou": 4.68,
        "heikin": 1.82,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 2.424
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 189.929,
        "saikou": 6.7,
        "heikin": 2.18,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 2.573
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 189.929,
        "saikou": 6.7,
        "heikin": 2.22,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 2.941
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 189.929,
        "saikou": 6.7,
        "heikin": 2.25,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 2.929
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 180.929,
        "saikou": 6.7,
        "heikin": 2.25,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 2.856
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 189.929,
        "saikou": 6.7,
        "heikin": 2.33,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 2.987
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 189.929,
        "saikou": 6.7,
        "heikin": 3.04,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 3.67
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 189.929,
        "saikou": 7.25,
        "heikin": 3.28,
        "boshuAvg30d": 292.0,
        "heikinAvg30d": 3.305
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 189.929,
        "saikou": 9.99,
        "heikin": 3.77,
        "boshuAvg30d": 292.0,
        "heikinAvg30d": 3.5
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 202.889,
        "saikou": 9.99,
        "heikin": 3.73,
        "boshuAvg30d": 292.0,
        "heikinAvg30d": 3.825
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 200.891,
        "saikou": 7.25,
        "heikin": 1.78,
        "boshuAvg30d": 291.0,
        "heikinAvg30d": 3.617
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 200.878,
        "saikou": 7.5,
        "heikin": 1.79,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 3.739
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 180.929,
        "saikou": 7.5,
        "heikin": 1.78,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 3.25
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 157.449,
        "saikou": 7.5,
        "heikin": 1.75,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 2.997
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 204.874,
        "saikou": 7.5,
        "heikin": 1.21,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 3.207
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 204.874,
        "saikou": 7.5,
        "heikin": 1.28,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 3.904
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 204.874,
        "saikou": 7.5,
        "heikin": 1.8,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 5.021
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 204.874,
        "saikou": 7.5,
        "heikin": 2.08,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 4.838
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 204.874,
        "saikou": 7.2,
        "heikin": 2.34,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 4.702
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 204.874,
        "saikou": 6,
        "heikin": 2,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.414
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 228.819,
        "saikou": 5.74,
        "heikin": 2.01,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.353
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 135.685,
        "saikou": 9.99,
        "heikin": 4.84,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.001
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 135.685,
        "saikou": 9.99,
        "heikin": 5.1,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.192
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 9.99,
        "heikin": 4.91,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 4.371
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.23,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.448
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 135.408,
        "saikou": 9.99,
        "heikin": 5.17,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.913
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 135.408,
        "saikou": 9.99,
        "heikin": 5.2,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 5.276
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.28,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 5.303
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.19,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 5.578
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 135.383,
        "saikou": 6.7,
        "heikin": 4.01,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 5.013
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 135.383,
        "saikou": 6.7,
        "heikin": 3.97,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 3.532
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 3.43,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 3.262
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 3.48,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 3.312
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 137.368,
        "saikou": 9.99,
        "heikin": 3.98,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 3.348
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 2.53,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 2.962
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 228.819,
        "saikou": 5.58,
        "heikin": 1.8,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 2.476
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 72.945,
        "saikou": 6.7,
        "heikin": 3.16,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 2.561
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 150.226,
        "saikou": 5.18,
        "heikin": 3.08,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.775
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 150.226,
        "saikou": 6.45,
        "heikin": 4.49,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.704
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 152.026,
        "saikou": 6.45,
        "heikin": 4.49,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.578
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 154.016,
        "saikou": 6.24,
        "heikin": 4.35,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.585
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 152.216,
        "saikou": 6.21,
        "heikin": 4.33,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.601
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 152.216,
        "saikou": 6.4,
        "heikin": 4.44,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.884
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 173.858,
        "saikou": 6.48,
        "heikin": 3.43,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 1.811
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 180.122,
        "saikou": 2,
        "heikin": 1.32,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.034
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 180.122,
        "saikou": 2.48,
        "heikin": 1.33,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.007
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 180.122,
        "saikou": 6.18,
        "heikin": 2.62,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.171
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 180.122,
        "saikou": 6.21,
        "heikin": 2.62,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.321
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 180.122,
        "saikou": 6.07,
        "heikin": 2.59,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.262
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 177.252,
        "saikou": 5.62,
        "heikin": 2.48,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.261
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 177.252,
        "saikou": 6.23,
        "heikin": 2.65,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 2.28
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 177.252,
        "saikou": 7.15,
        "heikin": 3.05,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 2.626
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 177.252,
        "saikou": 7.72,
        "heikin": 3.37,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.769
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 177.252,
        "saikou": 7.48,
        "heikin": 3.21,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.871
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 177.252,
        "saikou": 7.09,
        "heikin": 2.96,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.49
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 189.742,
        "saikou": 6.4,
        "heikin": 2.98,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.186
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 176.015,
        "saikou": 5.48,
        "heikin": 2.85,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.018
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 177.69,
        "saikou": 5.27,
        "heikin": 3.11,
        "boshuAvg30d": 122.8,
        "heikinAvg30d": 1.988
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 157.712,
        "saikou": 4.95,
        "heikin": 3.11,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 1.848
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 153.716,
        "saikou": 5.18,
        "heikin": 3.24,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 1.886
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 157.712,
        "saikou": 5.28,
        "heikin": 3.26,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 1.727
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 157.712,
        "saikou": 5.42,
        "heikin": 3.32,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 1.47
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 157.712,
        "saikou": 5.44,
        "heikin": 3.35,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 1.453
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 157.712,
        "saikou": 5.97,
        "heikin": 3.59,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 1.606
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 157.712,
        "saikou": 6.36,
        "heikin": 3.62,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 1.783
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 157.712,
        "saikou": 6.94,
        "heikin": 4.01,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 1.88
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 177.69,
        "saikou": 7.9,
        "heikin": 4.44,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 1.994
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 179.59,
        "saikou": 7.87,
        "heikin": 4.17,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 2.422
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 179.59,
        "saikou": 7.93,
        "heikin": 4.57,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 2.676
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 185.844,
        "saikou": 6.88,
        "heikin": 3.15,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 2.876
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 154.374,
        "saikou": 7.48,
        "heikin": 3.72,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.249
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 157.513,
        "saikou": 9.48,
        "heikin": 3.66,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.237
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 157.513,
        "saikou": 8.45,
        "heikin": 4.05,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.311
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 158.393,
        "saikou": 9.48,
        "heikin": 4.44,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.453
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 158.393,
        "saikou": 9.48,
        "heikin": 3.73,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.269
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 158.393,
        "saikou": 7.92,
        "heikin": 3.76,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.319
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 159.383,
        "saikou": 7.67,
        "heikin": 3.22,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.123
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 181.261,
        "saikou": 7.67,
        "heikin": 3.03,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.141
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 181.261,
        "saikou": 7.51,
        "heikin": 2.88,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 2.837
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 182.261,
        "saikou": 6.9,
        "heikin": 2.46,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.509
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 180.391,
        "saikou": 6.05,
        "heikin": 2.28,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.315
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 167.664,
        "saikou": 1.99,
        "heikin": 1.47,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.283
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 180.59,
        "saikou": 5.18,
        "heikin": 3.06,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 1.96
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 180.59,
        "saikou": 2.42,
        "heikin": 1.76,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 2.022
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 180.59,
        "saikou": 3.9,
        "heikin": 1.64,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 1.742
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 225.343,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.806
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 225.343,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.711
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 225.343,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.645
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 213.326,
        "saikou": 1.6,
        "heikin": 1.51,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.656
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 205.326,
        "saikou": 1.6,
        "heikin": 1.51,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.724
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 220.326,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.799
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 205.326,
        "saikou": 1.07,
        "heikin": 0.52,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.861
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 212.783,
        "saikou": 1.07,
        "heikin": 0.53,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.889
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 224.326,
        "saikou": 1.07,
        "heikin": 0.53,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.919
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 224.326,
        "saikou": 1.07,
        "heikin": 0.53,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.923
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 221.326,
        "saikou": 1.07,
        "heikin": 0.53,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.878
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 224.326,
        "saikou": 1.07,
        "heikin": 0.53,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.92
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 213.326,
        "saikou": 1.07,
        "heikin": 0.52,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.034
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 210.326,
        "saikou": 1.07,
        "heikin": 0.54,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.04
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 210.326,
        "saikou": 1.07,
        "heikin": 0.54,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.093
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 208.326,
        "saikou": 1.07,
        "heikin": 0.55,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 1.09
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 227.326,
        "saikou": 1.07,
        "heikin": 0.55,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 1.181
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 207.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 1.101
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.19,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.157
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.24,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 1.189
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.15,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.096
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.88,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.128
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 177.343,
        "saikou": 1.7,
        "heikin": 0.87,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.12
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 177.343,
        "saikou": 1.7,
        "heikin": 0.87,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.106
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 177.343,
        "saikou": 1.7,
        "heikin": 0.87,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.101
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 177.343,
        "saikou": 1.7,
        "heikin": 0.87,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.101
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.88,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.09
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.83,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 1.08
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.83,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.134
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.83,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.126
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.83,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.226
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.3,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.186
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 193.326,
        "saikou": 1.7,
        "heikin": 1.46,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.367
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 193.326,
        "saikou": 1.6,
        "heikin": 0.67,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.554
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 193.326,
        "saikou": 1.6,
        "heikin": 0.64,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.509
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 178.343,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 1.514
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 191.343,
        "saikou": 1.07,
        "heikin": 0.6,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.673
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 191.343,
        "saikou": 1.07,
        "heikin": 0.6,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.561
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 191.343,
        "saikou": 1.07,
        "heikin": 0.6,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.391
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 191.343,
        "saikou": 1.07,
        "heikin": 0.6,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.399
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 191.343,
        "saikou": 1.07,
        "heikin": 0.6,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.345
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 191.343,
        "saikou": 1.07,
        "heikin": 0.6,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.417
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 225.343,
        "saikou": 1.07,
        "heikin": 0.49,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.095
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 225.343,
        "saikou": 1.07,
        "heikin": 0.5,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.001
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 227.326,
        "saikou": 1.07,
        "heikin": 0.5,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.919
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 204.326,
        "saikou": 1.07,
        "heikin": 0.5,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.779
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 204.326,
        "saikou": 1.07,
        "heikin": 0.5,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.821
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 204.326,
        "saikou": 1.07,
        "heikin": 0.5,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.841
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 203.431,
        "saikou": 5.85,
        "heikin": 3.74,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.271
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 208.355,
        "saikou": 5.78,
        "heikin": 3.76,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.955
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 210.421,
        "saikou": 5.77,
        "heikin": 3.77,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.877
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 212.474,
        "saikou": 5.62,
        "heikin": 3.65,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.867
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 210.437,
        "saikou": 5.51,
        "heikin": 3.55,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.987
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 210.346,
        "saikou": 5.77,
        "heikin": 3.73,
        "boshuAvg30d": 161.0,
        "heikinAvg30d": 4.099
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 241.886,
        "saikou": 6.04,
        "heikin": 3.8,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 3.918
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 238.058,
        "saikou": 5.88,
        "heikin": 3.63,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.052
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 241.886,
        "saikou": 5.88,
        "heikin": 3.64,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.076
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 239.926,
        "saikou": 5.75,
        "heikin": 3.55,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.126
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 241.886,
        "saikou": 5.78,
        "heikin": 3.57,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.259
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 250.835,
        "saikou": 5.51,
        "heikin": 3.51,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.337
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 247.835,
        "saikou": 5.23,
        "heikin": 3.28,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 4.643
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 247.835,
        "saikou": 5.44,
        "heikin": 3.35,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 4.789
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 243.971,
        "saikou": 6.14,
        "heikin": 3.83,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.062
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 305.859,
        "saikou": 6.45,
        "heikin": 4.37,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.983
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 303.776,
        "saikou": 6.53,
        "heikin": 4.46,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.951
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 303.776,
        "saikou": 6.22,
        "heikin": 4.19,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.139
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 307.772,
        "saikou": 5.68,
        "heikin": 3.81,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 4.761
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 310.772,
        "saikou": 5.1,
        "heikin": 3.34,
        "boshuAvg30d": 173.0,
        "heikinAvg30d": 4.242
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 282.93,
        "saikou": 4.79,
        "heikin": 2.85,
        "boshuAvg30d": 174.0,
        "heikinAvg30d": 4.164
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 222.966,
        "saikou": 3.81,
        "heikin": 2.49,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.804
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 211.164,
        "saikou": 3.81,
        "heikin": 2.54,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.598
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 208.174,
        "saikou": 4.56,
        "heikin": 3.06,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.451
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 185.371,
        "saikou": 4.56,
        "heikin": 3.01,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.521
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 185.371,
        "saikou": 4.56,
        "heikin": 2.97,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.461
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 193.36,
        "saikou": 4.95,
        "heikin": 3.16,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 3.808
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 186.56,
        "saikou": 5.19,
        "heikin": 3.27,
        "boshuAvg30d": 174.0,
        "heikinAvg30d": 4.275
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 232.02,
        "saikou": 5.37,
        "heikin": 3.44,
        "boshuAvg30d": 174.0,
        "heikinAvg30d": 4.219
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 239.929,
        "saikou": 5.88,
        "heikin": 3.78,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 4.452
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 253.764,
        "saikou": 6.2,
        "heikin": 4.08,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.13
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 246.114,
        "saikou": 6.53,
        "heikin": 4.23,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.502
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 253.644,
        "saikou": 6.7,
        "heikin": 4.5,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.7
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 229.802,
        "saikou": 7.55,
        "heikin": 5.01,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 6.093
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 248.253,
        "saikou": 8.04,
        "heikin": 5.41,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.833
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 222.535,
        "saikou": 8.32,
        "heikin": 5.77,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.698
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 212.896,
        "saikou": 8.03,
        "heikin": 5.77,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.765
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 239.644,
        "saikou": 7.88,
        "heikin": 5.67,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.902
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 237.76,
        "saikou": 7.54,
        "heikin": 5.35,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.887
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 230.199,
        "saikou": 7.47,
        "heikin": 5.25,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.716
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 260.965,
        "saikou": 7.47,
        "heikin": 5.09,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.596
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 220.395,
        "saikou": 6.61,
        "heikin": 4.2,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.5
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 205.058,
        "saikou": 6.94,
        "heikin": 4.59,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.513
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 215.534,
        "saikou": 6.57,
        "heikin": 4.31,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.372
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 229.061,
        "saikou": 7.09,
        "heikin": 4.59,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.289
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 228.414,
        "saikou": 6.1,
        "heikin": 4.02,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 4.772
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 217.57,
        "saikou": 6.91,
        "heikin": 4.5,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 4.786
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 217.784,
        "saikou": 5.88,
        "heikin": 3.64,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 4.093
      }
    ]
  }
};
