// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/20〜2026/12/19）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-20",
  "fetchedAt": "2026-12-20",
  "avgWindowLabel": "過去30日平均（2026/11/20〜2026/12/19）",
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
      "ouatsu": 1486.704,
      "saikou": 9.49,
      "heikin": 2.82,
      "boshuAvg30d": 1038.1,
      "heikinAvg30d": 2.251
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1540.43,
      "saikou": 9.99,
      "heikin": 2.62,
      "boshuAvg30d": 1038.1,
      "heikinAvg30d": 2.293
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1558.452,
      "saikou": 9.99,
      "heikin": 2.36,
      "boshuAvg30d": 1038.1,
      "heikinAvg30d": 2.161
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1500.663,
      "saikou": 9.99,
      "heikin": 2.33,
      "boshuAvg30d": 1037.1,
      "heikinAvg30d": 2.191
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1502.661,
      "saikou": 9.99,
      "heikin": 2.32,
      "boshuAvg30d": 1031.7,
      "heikinAvg30d": 2.192
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 982,
      "ouatsu": 1574.59,
      "saikou": 9.49,
      "heikin": 2.37,
      "boshuAvg30d": 1031.7,
      "heikinAvg30d": 2.321
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1726.334,
      "saikou": 9.5,
      "heikin": 1.56,
      "boshuAvg30d": 1042.1,
      "heikinAvg30d": 2.44
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1658.339,
      "saikou": 9.4,
      "heikin": 1.96,
      "boshuAvg30d": 1044.8,
      "heikinAvg30d": 2.48
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1785.426,
      "saikou": 9.4,
      "heikin": 1.92,
      "boshuAvg30d": 1045.4,
      "heikinAvg30d": 2.462
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 1710.034,
      "saikou": 10,
      "heikin": 1.89,
      "boshuAvg30d": 1047.4,
      "heikinAvg30d": 2.396
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 1764.47,
      "saikou": 9.4,
      "heikin": 1.87,
      "boshuAvg30d": 1047.4,
      "heikinAvg30d": 2.458
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1827.487,
      "saikou": 10,
      "heikin": 1.53,
      "boshuAvg30d": 1047.4,
      "heikinAvg30d": 2.504
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1785.206,
      "saikou": 9.91,
      "heikin": 1.85,
      "boshuAvg30d": 1107.7,
      "heikinAvg30d": 2.601
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 1768.247,
      "saikou": 10,
      "heikin": 2.26,
      "boshuAvg30d": 1131.4,
      "heikinAvg30d": 2.909
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 1846.677,
      "saikou": 10,
      "heikin": 1.98,
      "boshuAvg30d": 1151.8,
      "heikinAvg30d": 3.064
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 1874.008,
      "saikou": 10,
      "heikin": 2.38,
      "boshuAvg30d": 1166.1,
      "heikinAvg30d": 2.99
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 1803.136,
      "saikou": 10,
      "heikin": 2.2,
      "boshuAvg30d": 1166.1,
      "heikinAvg30d": 2.9
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1827.441,
      "saikou": 9.49,
      "heikin": 2.41,
      "boshuAvg30d": 1166.1,
      "heikinAvg30d": 2.933
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1030,
      "ouatsu": 1747.377,
      "saikou": 9.5,
      "heikin": 2.36,
      "boshuAvg30d": 1114.7,
      "heikinAvg30d": 2.812
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1035,
      "ouatsu": 1873.894,
      "saikou": 9.99,
      "heikin": 2.61,
      "boshuAvg30d": 1119.9,
      "heikinAvg30d": 2.947
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1041,
      "ouatsu": 1895.497,
      "saikou": 9.5,
      "heikin": 3.07,
      "boshuAvg30d": 1119.4,
      "heikinAvg30d": 2.96
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1042,
      "ouatsu": 1782.38,
      "saikou": 9.49,
      "heikin": 2.96,
      "boshuAvg30d": 1121.5,
      "heikinAvg30d": 2.887
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1038,
      "ouatsu": 1736.998,
      "saikou": 9.9,
      "heikin": 3.15,
      "boshuAvg30d": 1116.6,
      "heikinAvg30d": 2.783
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1038,
      "ouatsu": 1809.225,
      "saikou": 9.99,
      "heikin": 3.07,
      "boshuAvg30d": 1116.6,
      "heikinAvg30d": 2.768
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1027,
      "ouatsu": 1814.152,
      "saikou": 9.99,
      "heikin": 2.74,
      "boshuAvg30d": 1105.6,
      "heikinAvg30d": 2.496
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1027,
      "ouatsu": 1794.458,
      "saikou": 9.99,
      "heikin": 3.09,
      "boshuAvg30d": 1105.6,
      "heikinAvg30d": 2.538
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1027,
      "ouatsu": 1732.444,
      "saikou": 9.94,
      "heikin": 3.14,
      "boshuAvg30d": 1105.6,
      "heikinAvg30d": 2.726
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1021,
      "ouatsu": 1716.164,
      "saikou": 9.94,
      "heikin": 3.33,
      "boshuAvg30d": 1100.3,
      "heikinAvg30d": 2.936
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1020,
      "ouatsu": 1818.07,
      "saikou": 9.99,
      "heikin": 2.86,
      "boshuAvg30d": 1096.4,
      "heikinAvg30d": 2.932
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1016,
      "ouatsu": 1684.469,
      "saikou": 9.99,
      "heikin": 3.04,
      "boshuAvg30d": 1091.7,
      "heikinAvg30d": 3.091
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1087,
      "ouatsu": 1704.371,
      "saikou": 9.99,
      "heikin": 2.84,
      "boshuAvg30d": 1148.4,
      "heikinAvg30d": 3.091
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1088,
      "ouatsu": 1629.482,
      "saikou": 9.91,
      "heikin": 3.12,
      "boshuAvg30d": 1149.0,
      "heikinAvg30d": 3.303
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1089,
      "ouatsu": 1674.343,
      "saikou": 9.7,
      "heikin": 2.65,
      "boshuAvg30d": 1149.6,
      "heikinAvg30d": 3.457
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1085,
      "ouatsu": 1558.293,
      "saikou": 10,
      "heikin": 3.5,
      "boshuAvg30d": 1146.4,
      "heikinAvg30d": 3.534
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1083,
      "ouatsu": 1559.33,
      "saikou": 10,
      "heikin": 3.17,
      "boshuAvg30d": 1144.4,
      "heikinAvg30d": 3.577
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1078,
      "ouatsu": 1565.176,
      "saikou": 10,
      "heikin": 3.11,
      "boshuAvg30d": 1139.4,
      "heikinAvg30d": 3.512
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1502.833,
      "saikou": 9.91,
      "heikin": 3.85,
      "boshuAvg30d": 1135.8,
      "heikinAvg30d": 3.447
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1552.684,
      "saikou": 9.91,
      "heikin": 3.73,
      "boshuAvg30d": 1135.2,
      "heikinAvg30d": 3.367
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1557.058,
      "saikou": 10,
      "heikin": 3.64,
      "boshuAvg30d": 1135.8,
      "heikinAvg30d": 3.234
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1598.238,
      "saikou": 9.1,
      "heikin": 3.83,
      "boshuAvg30d": 1133.2,
      "heikinAvg30d": 3.124
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1696.059,
      "saikou": 9.55,
      "heikin": 3.64,
      "boshuAvg30d": 1128.7,
      "heikinAvg30d": 3.102
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1053,
      "ouatsu": 1743.572,
      "saikou": 9.4,
      "heikin": 3.49,
      "boshuAvg30d": 1128.1,
      "heikinAvg30d": 2.997
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 963,
      "ouatsu": 1493.635,
      "saikou": 9.91,
      "heikin": 3.36,
      "boshuAvg30d": 1038.5,
      "heikinAvg30d": 2.903
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 964,
      "ouatsu": 1489.263,
      "saikou": 10,
      "heikin": 3.64,
      "boshuAvg30d": 1040.2,
      "heikinAvg30d": 2.948
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 964,
      "ouatsu": 1515.567,
      "saikou": 9.91,
      "heikin": 3.4,
      "boshuAvg30d": 1039.8,
      "heikinAvg30d": 2.92
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 955,
      "ouatsu": 1464.396,
      "saikou": 10,
      "heikin": 2.54,
      "boshuAvg30d": 1031.6,
      "heikinAvg30d": 2.703
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 945,
      "ouatsu": 1492.609,
      "saikou": 9.91,
      "heikin": 3.05,
      "boshuAvg30d": 1022.3,
      "heikinAvg30d": 2.655
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 937,
      "ouatsu": 1445.539,
      "saikou": 9.7,
      "heikin": 2.42,
      "boshuAvg30d": 1014.3,
      "heikinAvg30d": 2.457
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
        "ouatsu": 66.968,
        "saikou": 9.4,
        "heikin": 6.08,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.335
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 182.968,
        "saikou": 9.61,
        "heikin": 3.03,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.863
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 178.968,
        "saikou": 9.4,
        "heikin": 3.03,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.523
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 109.968,
        "saikou": 9.4,
        "heikin": 5.88,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.932
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 110.968,
        "saikou": 9.5,
        "heikin": 5.85,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 5.808
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 125.118,
        "saikou": 9.4,
        "heikin": 5.28,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.084
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 98.968,
        "saikou": 9.5,
        "heikin": 7.28,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 6.588
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 116.958,
        "saikou": 9.4,
        "heikin": 5.46,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 6.349
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 186.118,
        "saikou": 9.4,
        "heikin": 3.08,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 7.017
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 100.958,
        "saikou": 10,
        "heikin": 7.25,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.742
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 106.118,
        "saikou": 9.4,
        "heikin": 6.85,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.898
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 136.108,
        "saikou": 10,
        "heikin": 5.01,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.547
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 176.218,
        "saikou": 9.91,
        "heikin": 7.24,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 6.492
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 163.208,
        "saikou": 10,
        "heikin": 8.21,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 6.835
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 154.108,
        "saikou": 10,
        "heikin": 4.17,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 6.745
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 233.258,
        "saikou": 10,
        "heikin": 5.09,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 7.167
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 193.108,
        "saikou": 10,
        "heikin": 3.3,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 6.568
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 233.258,
        "saikou": 1.27,
        "heikin": 1.27,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 6.187
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 182.968,
        "saikou": 9.5,
        "heikin": 1.99,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.365
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 169.118,
        "saikou": 9.5,
        "heikin": 2.56,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 6.237
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 201.968,
        "saikou": 9.5,
        "heikin": 2.95,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 6.207
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 199.14,
        "saikou": 9.4,
        "heikin": 2.72,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 6.208
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 162.968,
        "saikou": 9.5,
        "heikin": 3.39,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 6.288
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 208.15,
        "saikou": 9.3,
        "heikin": 2.91,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 6.559
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 158,
        "saikou": 7.29,
        "heikin": 1.67,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 4.948
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 151,
        "saikou": 7.6,
        "heikin": 2.07,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.24
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 162,
        "saikou": 8.6,
        "heikin": 2.15,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.982
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 162,
        "saikou": 8.3,
        "heikin": 2.89,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.092
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 148.968,
        "saikou": 8.1,
        "heikin": 3.22,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.418
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 68.968,
        "saikou": 8.4,
        "heikin": 6.34,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 5.534
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 87.968,
        "saikou": 8.8,
        "heikin": 5.02,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 5.952
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 117.268,
        "saikou": 9.91,
        "heikin": 8.97,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 7.362
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 157.068,
        "saikou": 9.7,
        "heikin": 3.99,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.915
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 121.208,
        "saikou": 10,
        "heikin": 9.29,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.955
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 100.968,
        "saikou": 10,
        "heikin": 5.33,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.805
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 115.968,
        "saikou": 10,
        "heikin": 4.64,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.812
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 155.268,
        "saikou": 9.91,
        "heikin": 8.31,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.143
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 199.258,
        "saikou": 9.91,
        "heikin": 7.98,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.815
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 157.108,
        "saikou": 10,
        "heikin": 7.51,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.736
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 150.958,
        "saikou": 9.1,
        "heikin": 7.43,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.197
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 158.068,
        "saikou": 9.4,
        "heikin": 7.42,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.677
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 148.968,
        "saikou": 9.4,
        "heikin": 7.47,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.155
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 203.108,
        "saikou": 9.91,
        "heikin": 6.52,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.47
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 166.808,
        "saikou": 10,
        "heikin": 7.34,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.65
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 203.108,
        "saikou": 9.91,
        "heikin": 7.34,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.701
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 166.808,
        "saikou": 10,
        "heikin": 3.81,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.22
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 201.208,
        "saikou": 9.91,
        "heikin": 7.06,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 6.522
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 150.918,
        "saikou": 9.7,
        "heikin": 4.01,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.973
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 81.858,
        "saikou": 4.58,
        "heikin": 2.47,
        "boshuAvg30d": 107.1,
        "heikinAvg30d": 4.475
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 81.858,
        "saikou": 5.72,
        "heikin": 3.08,
        "boshuAvg30d": 107.1,
        "heikinAvg30d": 4.835
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 80.058,
        "saikou": 5.43,
        "heikin": 3.08,
        "boshuAvg30d": 107.1,
        "heikinAvg30d": 5.175
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 83.818,
        "saikou": 5.72,
        "heikin": 3.03,
        "boshuAvg30d": 107.1,
        "heikinAvg30d": 4.858
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 83.818,
        "saikou": 4.56,
        "heikin": 2.54,
        "boshuAvg30d": 106.5,
        "heikinAvg30d": 4.322
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 107.733,
        "saikou": 4.4,
        "heikin": 2.67,
        "boshuAvg30d": 107.1,
        "heikinAvg30d": 4.359
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 109.814,
        "saikou": 4.25,
        "heikin": 3.32,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 3.995
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 109.814,
        "saikou": 4.25,
        "heikin": 3.32,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 3.808
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 109.814,
        "saikou": 4.03,
        "heikin": 2.47,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 3.904
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 108.014,
        "saikou": 4.32,
        "heikin": 2.67,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 4.194
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 107.914,
        "saikou": 4.21,
        "heikin": 2.66,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 4.012
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 109.814,
        "saikou": 4.31,
        "heikin": 3.37,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 3.777
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 109.814,
        "saikou": 4.39,
        "heikin": 2.76,
        "boshuAvg30d": 127.8,
        "heikinAvg30d": 3.919
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 108.014,
        "saikou": 4.17,
        "heikin": 2.55,
        "boshuAvg30d": 130.8,
        "heikinAvg30d": 3.747
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 109.814,
        "saikou": 3.78,
        "heikin": 2.4,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 3.97
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 97.244,
        "saikou": 3.46,
        "heikin": 2.29,
        "boshuAvg30d": 136.2,
        "heikinAvg30d": 4.193
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 109.814,
        "saikou": 3.23,
        "heikin": 2.01,
        "boshuAvg30d": 136.2,
        "heikinAvg30d": 4.09
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 107.018,
        "saikou": 3.43,
        "heikin": 2.52,
        "boshuAvg30d": 136.2,
        "heikinAvg30d": 4.425
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 87.81,
        "saikou": 3.3,
        "heikin": 2.48,
        "boshuAvg30d": 77.6,
        "heikinAvg30d": 4.187
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 111.81,
        "saikou": 6.27,
        "heikin": 4.29,
        "boshuAvg30d": 78.6,
        "heikinAvg30d": 4.364
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 107.855,
        "saikou": 6.33,
        "heikin": 3.23,
        "boshuAvg30d": 74.9,
        "heikinAvg30d": 4.76
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 76.315,
        "saikou": 6.96,
        "heikin": 4.14,
        "boshuAvg30d": 75.9,
        "heikinAvg30d": 4.696
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 76.107,
        "saikou": 6.96,
        "heikin": 4.03,
        "boshuAvg30d": 76.5,
        "heikinAvg30d": 4.824
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 67.501,
        "saikou": 6.42,
        "heikin": 4.03,
        "boshuAvg30d": 76.5,
        "heikinAvg30d": 4.872
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 65.704,
        "saikou": 5.72,
        "heikin": 3.74,
        "boshuAvg30d": 75.0,
        "heikinAvg30d": 5.218
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 65.704,
        "saikou": 5.72,
        "heikin": 3.74,
        "boshuAvg30d": 75.0,
        "heikinAvg30d": 5.127
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 67.601,
        "saikou": 5.72,
        "heikin": 4.02,
        "boshuAvg30d": 75.0,
        "heikinAvg30d": 4.864
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 67.7,
        "saikou": 5.03,
        "heikin": 3.12,
        "boshuAvg30d": 74.0,
        "heikinAvg30d": 4.93
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 128.27,
        "saikou": 3.61,
        "heikin": 2.1,
        "boshuAvg30d": 71.8,
        "heikinAvg30d": 4.826
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 121.44,
        "saikou": 2.57,
        "heikin": 1.99,
        "boshuAvg30d": 70.2,
        "heikinAvg30d": 4.002
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 98.01,
        "saikou": 3.26,
        "heikin": 2.06,
        "boshuAvg30d": 137.1,
        "heikinAvg30d": 3.485
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 86.01,
        "saikou": 1.9,
        "heikin": 1.7,
        "boshuAvg30d": 137.1,
        "heikinAvg30d": 3.518
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 86.01,
        "saikou": 2.1,
        "heikin": 1.62,
        "boshuAvg30d": 137.1,
        "heikinAvg30d": 3.432
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 42.274,
        "saikou": 9.9,
        "heikin": 2.28,
        "boshuAvg30d": 136.5,
        "heikinAvg30d": 3.083
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 68.074,
        "saikou": 2.96,
        "heikin": 1.67,
        "boshuAvg30d": 135.5,
        "heikinAvg30d": 3.25
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 44.074,
        "saikou": 1.71,
        "heikin": 1.31,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 3.075
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 42.109,
        "saikou": 5.15,
        "heikin": 3.56,
        "boshuAvg30d": 132.8,
        "heikinAvg30d": 3.025
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 40.309,
        "saikou": 4.74,
        "heikin": 2.69,
        "boshuAvg30d": 132.8,
        "heikinAvg30d": 2.932
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 36.115,
        "saikou": 5.15,
        "heikin": 2.96,
        "boshuAvg30d": 132.8,
        "heikinAvg30d": 3.034
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 54.078,
        "saikou": 5.15,
        "heikin": 3.84,
        "boshuAvg30d": 132.5,
        "heikinAvg30d": 3.098
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 79.863,
        "saikou": 5.15,
        "heikin": 3.28,
        "boshuAvg30d": 131.8,
        "heikinAvg30d": 3.231
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 77.861,
        "saikou": 5.15,
        "heikin": 3.29,
        "boshuAvg30d": 132.5,
        "heikinAvg30d": 3.249
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 84.824,
        "saikou": 2.47,
        "heikin": 1.36,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 2.489
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 83.248,
        "saikou": 6.85,
        "heikin": 3.8,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 3.138
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 69.448,
        "saikou": 2.1,
        "heikin": 1.49,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 3.092
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 69.448,
        "saikou": 3.26,
        "heikin": 2.32,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 4.093
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 59.248,
        "saikou": 2.5,
        "heikin": 1.85,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 4.38
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 93.318,
        "saikou": 2.58,
        "heikin": 1.82,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 5.218
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 462.925,
        "saikou": 1.13,
        "heikin": 0.58,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 0.87
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 460.778,
        "saikou": 1.13,
        "heikin": 0.58,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 0.891
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 449.86,
        "saikou": 0.99,
        "heikin": 0.5,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 0.802
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 439.32,
        "saikou": 1.02,
        "heikin": 0.52,
        "boshuAvg30d": 163.3,
        "heikinAvg30d": 0.786
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 447.118,
        "saikou": 0.76,
        "heikin": 0.42,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 0.719
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 473.546,
        "saikou": 0.56,
        "heikin": 0.38,
        "boshuAvg30d": 161.3,
        "heikinAvg30d": 0.789
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 469.366,
        "saikou": 0.61,
        "heikin": 0.39,
        "boshuAvg30d": 159.0,
        "heikinAvg30d": 0.746
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 466.982,
        "saikou": 0.52,
        "heikin": 0.36,
        "boshuAvg30d": 161.0,
        "heikinAvg30d": 0.846
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 529.493,
        "saikou": 0.39,
        "heikin": 0.34,
        "boshuAvg30d": 161.0,
        "heikinAvg30d": 0.786
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 548.918,
        "saikou": 0.39,
        "heikin": 0.33,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 0.824
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 580.024,
        "saikou": 0.39,
        "heikin": 0.32,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 0.813
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 586.238,
        "saikou": 0.39,
        "heikin": 0.33,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 0.898
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 542.077,
        "saikou": 0.65,
        "heikin": 0.37,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.281
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 568.52,
        "saikou": 1.85,
        "heikin": 0.99,
        "boshuAvg30d": 190.6,
        "heikinAvg30d": 1.616
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 602.649,
        "saikou": 2.17,
        "heikin": 1.22,
        "boshuAvg30d": 195.9,
        "heikinAvg30d": 1.818
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 624.524,
        "saikou": 2.44,
        "heikin": 1.14,
        "boshuAvg30d": 200.3,
        "heikinAvg30d": 1.715
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 601.751,
        "saikou": 1.69,
        "heikin": 0.95,
        "boshuAvg30d": 200.3,
        "heikinAvg30d": 1.315
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 601.429,
        "saikou": 1.15,
        "heikin": 0.7,
        "boshuAvg30d": 200.3,
        "heikinAvg30d": 1.676
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 623.816,
        "saikou": 2.91,
        "heikin": 1.1,
        "boshuAvg30d": 190.5,
        "heikinAvg30d": 1.445
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 729.583,
        "saikou": 1.78,
        "heikin": 0.99,
        "boshuAvg30d": 190.6,
        "heikinAvg30d": 1.397
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 705.349,
        "saikou": 2.69,
        "heikin": 1.28,
        "boshuAvg30d": 190.6,
        "heikinAvg30d": 1.301
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 661.432,
        "saikou": 2.36,
        "heikin": 1.54,
        "boshuAvg30d": 190.0,
        "heikinAvg30d": 1.298
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 660.412,
        "saikou": 3.23,
        "heikin": 2.05,
        "boshuAvg30d": 186.2,
        "heikinAvg30d": 1.268
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 699,
        "saikou": 3.3,
        "heikin": 1.99,
        "boshuAvg30d": 186.8,
        "heikinAvg30d": 1.381
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 792.113,
        "saikou": 2.48,
        "heikin": 1.37,
        "boshuAvg30d": 186.1,
        "heikinAvg30d": 0.882
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 763.701,
        "saikou": 4.34,
        "heikin": 2.3,
        "boshuAvg30d": 186.1,
        "heikinAvg30d": 0.854
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 735.473,
        "saikou": 4.85,
        "heikin": 2.74,
        "boshuAvg30d": 186.1,
        "heikinAvg30d": 1.24
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 715.3,
        "saikou": 5.37,
        "heikin": 3.06,
        "boshuAvg30d": 185.5,
        "heikinAvg30d": 1.27
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 737.976,
        "saikou": 3.31,
        "heikin": 1.86,
        "boshuAvg30d": 185.1,
        "heikinAvg30d": 1.175
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 679.965,
        "saikou": 2.8,
        "heikin": 1.76,
        "boshuAvg30d": 185.1,
        "heikinAvg30d": 1.315
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 666.714,
        "saikou": 2.28,
        "heikin": 1.32,
        "boshuAvg30d": 183.8,
        "heikinAvg30d": 1.131
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 533.855,
        "saikou": 1.41,
        "heikin": 0.69,
        "boshuAvg30d": 183.7,
        "heikinAvg30d": 1.178
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 497.824,
        "saikou": 1.99,
        "heikin": 1,
        "boshuAvg30d": 183.7,
        "heikinAvg30d": 1.18
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 480.945,
        "saikou": 1.92,
        "heikin": 1.01,
        "boshuAvg30d": 183.7,
        "heikinAvg30d": 1.295
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 461.444,
        "saikou": 1.73,
        "heikin": 0.61,
        "boshuAvg30d": 183.7,
        "heikinAvg30d": 1.242
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 463.159,
        "saikou": 3.33,
        "heikin": 0.77,
        "boshuAvg30d": 183.7,
        "heikinAvg30d": 1.23
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 433.901,
        "saikou": 7,
        "heikin": 1.03,
        "boshuAvg30d": 184.9,
        "heikinAvg30d": 1.04
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 435.194,
        "saikou": 6.53,
        "heikin": 1.41,
        "boshuAvg30d": 184.9,
        "heikinAvg30d": 1.049
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 458.91,
        "saikou": 7.17,
        "heikin": 1.57,
        "boshuAvg30d": 184.9,
        "heikinAvg30d": 0.971
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 484.36,
        "saikou": 2.58,
        "heikin": 1.1,
        "boshuAvg30d": 184.3,
        "heikinAvg30d": 0.934
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 515.629,
        "saikou": 1.71,
        "heikin": 0.86,
        "boshuAvg30d": 183.9,
        "heikinAvg30d": 0.965
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 142,
        "ouatsu": 565.636,
        "saikou": 1.65,
        "heikin": 0.91,
        "boshuAvg30d": 183.9,
        "heikinAvg30d": 0.943
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 141,
        "ouatsu": 169.53,
        "saikou": 0.39,
        "heikin": 0.32,
        "boshuAvg30d": 182.9,
        "heikinAvg30d": 0.795
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 141,
        "ouatsu": 185.25,
        "saikou": 0.39,
        "heikin": 0.33,
        "boshuAvg30d": 182.9,
        "heikinAvg30d": 0.992
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 141,
        "ouatsu": 179.132,
        "saikou": 0.39,
        "heikin": 0.31,
        "boshuAvg30d": 182.9,
        "heikinAvg30d": 0.956
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 139,
        "ouatsu": 177.201,
        "saikou": 0.39,
        "heikin": 0.3,
        "boshuAvg30d": 180.9,
        "heikinAvg30d": 0.995
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 137,
        "ouatsu": 186.74,
        "saikou": 0.42,
        "heikin": 0.31,
        "boshuAvg30d": 178.9,
        "heikinAvg30d": 1.069
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 136,
        "ouatsu": 177.326,
        "saikou": 0.42,
        "heikin": 0.3,
        "boshuAvg30d": 177.9,
        "heikinAvg30d": 1.039
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 227.933,
        "saikou": 9.49,
        "heikin": 3.01,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 1.868
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 239.015,
        "saikou": 9.49,
        "heikin": 3.82,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 1.566
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 221.523,
        "saikou": 9.49,
        "heikin": 3.97,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 1.646
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 219.621,
        "saikou": 9.49,
        "heikin": 3,
        "boshuAvg30d": 77.4,
        "heikinAvg30d": 1.655
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 215.887,
        "saikou": 9.49,
        "heikin": 3.19,
        "boshuAvg30d": 76.7,
        "heikinAvg30d": 1.687
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 219.477,
        "saikou": 9.49,
        "heikin": 3.23,
        "boshuAvg30d": 76.4,
        "heikinAvg30d": 1.682
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 278.583,
        "saikou": 2.43,
        "heikin": 1.12,
        "boshuAvg30d": 74.7,
        "heikinAvg30d": 1.686
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 276.889,
        "saikou": 6.02,
        "heikin": 1.66,
        "boshuAvg30d": 74.7,
        "heikinAvg30d": 1.696
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 270.734,
        "saikou": 5.78,
        "heikin": 1.55,
        "boshuAvg30d": 74.7,
        "heikinAvg30d": 1.592
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 257.243,
        "saikou": 6.02,
        "heikin": 1.43,
        "boshuAvg30d": 74.7,
        "heikinAvg30d": 1.619
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 274.645,
        "saikou": 5.2,
        "heikin": 1.37,
        "boshuAvg30d": 74.7,
        "heikinAvg30d": 1.492
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 240.863,
        "saikou": 2.21,
        "heikin": 1.01,
        "boshuAvg30d": 74.7,
        "heikinAvg30d": 1.522
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 242.763,
        "saikou": 5.64,
        "heikin": 1.53,
        "boshuAvg30d": 84.7,
        "heikinAvg30d": 1.801
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 233.177,
        "saikou": 5.87,
        "heikin": 1.92,
        "boshuAvg30d": 89.1,
        "heikinAvg30d": 2.19
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 245.367,
        "saikou": 4.5,
        "heikin": 2.93,
        "boshuAvg30d": 92.1,
        "heikinAvg30d": 2.405
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 224.549,
        "saikou": 5.25,
        "heikin": 2.16,
        "boshuAvg30d": 94.1,
        "heikinAvg30d": 2.233
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 230.046,
        "saikou": 5.54,
        "heikin": 2.33,
        "boshuAvg30d": 94.1,
        "heikinAvg30d": 2.239
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 230.046,
        "saikou": 9.49,
        "heikin": 3.27,
        "boshuAvg30d": 94.1,
        "heikinAvg30d": 2.405
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 228.44,
        "saikou": 9.49,
        "heikin": 2.86,
        "boshuAvg30d": 99.1,
        "heikinAvg30d": 2.251
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 236.04,
        "saikou": 9.49,
        "heikin": 3.26,
        "boshuAvg30d": 99.1,
        "heikinAvg30d": 3.25
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 230.193,
        "saikou": 9.49,
        "heikin": 3.61,
        "boshuAvg30d": 99.7,
        "heikinAvg30d": 3.61
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 230.193,
        "saikou": 9.49,
        "heikin": 3.71,
        "boshuAvg30d": 99.1,
        "heikinAvg30d": 3.564
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 232.122,
        "saikou": 9.49,
        "heikin": 3.48,
        "boshuAvg30d": 98.7,
        "heikinAvg30d": 3.189
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 228.169,
        "saikou": 9.49,
        "heikin": 3.39,
        "boshuAvg30d": 97.7,
        "heikinAvg30d": 3.206
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 197.782,
        "saikou": 9.49,
        "heikin": 3.27,
        "boshuAvg30d": 93.7,
        "heikinAvg30d": 3.371
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 207.623,
        "saikou": 9.49,
        "heikin": 3.28,
        "boshuAvg30d": 93.7,
        "heikinAvg30d": 3.346
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 169.901,
        "saikou": 9.49,
        "heikin": 3.1,
        "boshuAvg30d": 93.7,
        "heikinAvg30d": 2.548
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 168.006,
        "saikou": 9.49,
        "heikin": 2.89,
        "boshuAvg30d": 93.1,
        "heikinAvg30d": 2.55
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 175.858,
        "saikou": 9.49,
        "heikin": 2.95,
        "boshuAvg30d": 93.1,
        "heikinAvg30d": 2.673
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 175.858,
        "saikou": 9.49,
        "heikin": 2.92,
        "boshuAvg30d": 93.1,
        "heikinAvg30d": 2.786
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 227.212,
        "saikou": 9.49,
        "heikin": 2.56,
        "boshuAvg30d": 91.7,
        "heikinAvg30d": 2.849
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 272.866,
        "saikou": 9.49,
        "heikin": 2.05,
        "boshuAvg30d": 91.7,
        "heikinAvg30d": 2.735
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 336.299,
        "saikou": 6.42,
        "heikin": 2.13,
        "boshuAvg30d": 91.7,
        "heikinAvg30d": 2.969
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 336.509,
        "saikou": 6.87,
        "heikin": 2.47,
        "boshuAvg30d": 90.7,
        "heikinAvg30d": 3.505
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 340.487,
        "saikou": 6.32,
        "heikin": 2.33,
        "boshuAvg30d": 90.7,
        "heikinAvg30d": 3.442
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 347.975,
        "saikou": 6.02,
        "heikin": 2.32,
        "boshuAvg30d": 90.4,
        "heikinAvg30d": 2.849
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 290.945,
        "saikou": 6.24,
        "heikin": 2.05,
        "boshuAvg30d": 89.0,
        "heikinAvg30d": 3.167
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 292.845,
        "saikou": 5.88,
        "heikin": 2.05,
        "boshuAvg30d": 88.4,
        "heikinAvg30d": 3.137
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 296.735,
        "saikou": 6.29,
        "heikin": 1.54,
        "boshuAvg30d": 89.0,
        "heikinAvg30d": 2.315
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 298.733,
        "saikou": 6.36,
        "heikin": 1.54,
        "boshuAvg30d": 89.0,
        "heikinAvg30d": 2.326
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 290.818,
        "saikou": 6.03,
        "heikin": 1.52,
        "boshuAvg30d": 89.0,
        "heikinAvg30d": 2.242
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 298.8,
        "saikou": 5.67,
        "heikin": 1.43,
        "boshuAvg30d": 89.0,
        "heikinAvg30d": 2.115
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 363.937,
        "saikou": 5.63,
        "heikin": 1.34,
        "boshuAvg30d": 90.4,
        "heikinAvg30d": 1.971
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 365.936,
        "saikou": 5.95,
        "heikin": 1.37,
        "boshuAvg30d": 90.4,
        "heikinAvg30d": 2.275
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 356.736,
        "saikou": 3,
        "heikin": 1.21,
        "boshuAvg30d": 90.4,
        "heikinAvg30d": 2.286
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 395.909,
        "saikou": 3.2,
        "heikin": 1.52,
        "boshuAvg30d": 89.0,
        "heikinAvg30d": 1.997
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 386.419,
        "saikou": 3.08,
        "heikin": 1.43,
        "boshuAvg30d": 87.4,
        "heikinAvg30d": 2.022
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 384.451,
        "saikou": 3.5,
        "heikin": 1.55,
        "boshuAvg30d": 84.4,
        "heikinAvg30d": 1.846
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 8.25,
        "heikin": 5.29,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.764
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 33.192,
        "saikou": 8.25,
        "heikin": 3.2,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.513
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 54.316,
        "saikou": 7.35,
        "heikin": 0.89,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.074
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.56,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.626
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 28.898,
        "saikou": 8.25,
        "heikin": 1.45,
        "boshuAvg30d": 59.4,
        "heikinAvg30d": 4.237
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 8.25,
        "heikin": 1.45,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.294
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 95.486,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 5.416
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 7.45,
        "heikin": 0.73,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 5.15
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 13.114,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.991
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 13.868,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.461
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.006
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.179
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 26.9,
        "saikou": 6.1,
        "heikin": 0.65,
        "boshuAvg30d": 64.4,
        "heikinAvg30d": 4.324
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 7.05,
        "heikin": 7.05,
        "boshuAvg30d": 65.4,
        "heikinAvg30d": 4.75
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.943
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 7.35,
        "heikin": 7.17,
        "boshuAvg30d": 67.4,
        "heikinAvg30d": 4.446
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.4,
        "heikinAvg30d": 5.44
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 7.95,
        "heikin": 7.17,
        "boshuAvg30d": 67.4,
        "heikinAvg30d": 4.612
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 4.763
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.05,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 4.814
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 8.25,
        "heikin": 6.59,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.212
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 8.25,
        "heikin": 6.57,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 4.777
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.9,
        "heikin": 6.72,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.23
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 6.96,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 4.418
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 6.9,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 2.927
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 6.9,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 3.129
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.84,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.371
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 9.19,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.868
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.24,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 6.642
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 6.654
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.5,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.8
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 7.6,
        "heikin": 7.5,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 7.017
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 6.587
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 5.807
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 7.9,
        "heikin": 7.9,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 6.036
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 7.75,
        "heikin": 7.75,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 5.763
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7.45,
        "heikin": 7.45,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.908
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7.2,
        "heikin": 7.07,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.942
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 8.74,
        "heikin": 8.57,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.193
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 8.73,
        "heikin": 8.49,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 6.615
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 33.522,
        "saikou": 9.03,
        "heikin": 8.64,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.225
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 33.148,
        "saikou": 8.98,
        "heikin": 8.58,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 5.269
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 58.59,
        "saikou": 8.99,
        "heikin": 8.65,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 4.471
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 8.49,
        "heikin": 8.02,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 4.079
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 62.53,
        "saikou": 8.06,
        "heikin": 7.75,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 5.401
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 14.202,
        "saikou": 4.05,
        "heikin": 2.98,
        "boshuAvg30d": 65.4,
        "heikinAvg30d": 4.79
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 28.898,
        "saikou": 8.45,
        "heikin": 6.65,
        "boshuAvg30d": 65.4,
        "heikinAvg30d": 4.431
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 3.25,
        "heikin": 3.25,
        "boshuAvg30d": 64.4,
        "heikinAvg30d": 2.979
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 135.115,
        "saikou": 7.4,
        "heikin": 3.88,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 2.94
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 87.69,
        "saikou": 9.99,
        "heikin": 5.74,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 2.756
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 85.73,
        "saikou": 9.99,
        "heikin": 5.63,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 2.77
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 131.129,
        "saikou": 9.99,
        "heikin": 4.29,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 2.54
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 131.129,
        "saikou": 9.99,
        "heikin": 4.5,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 3.022
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 111.515,
        "saikou": 8.2,
        "heikin": 5.17,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 3.483
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 125.388,
        "saikou": 4.02,
        "heikin": 2.5,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 3.807
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 125.388,
        "saikou": 7.5,
        "heikin": 4.7,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 4.014
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 125.388,
        "saikou": 6.67,
        "heikin": 4.36,
        "boshuAvg30d": 262.9,
        "heikinAvg30d": 3.481
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 125.388,
        "saikou": 6.28,
        "heikin": 3.73,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 3.082
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 125.388,
        "saikou": 6.28,
        "heikin": 3.13,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 2.911
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 184.224,
        "saikou": 2.68,
        "heikin": 1.35,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 2.751
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 125.388,
        "saikou": 3.8,
        "heikin": 2.61,
        "boshuAvg30d": 273.5,
        "heikinAvg30d": 2.973
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 125.388,
        "saikou": 7.4,
        "heikin": 3.73,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 3.274
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 164.61,
        "saikou": 3.54,
        "heikin": 1.62,
        "boshuAvg30d": 281.9,
        "heikinAvg30d": 3.863
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 125.388,
        "saikou": 7.4,
        "heikin": 4.13,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 3.82
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 125.388,
        "saikou": 6.78,
        "heikin": 3.51,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 4.02
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 125.388,
        "saikou": 8.18,
        "heikin": 4.91,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 4.409
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 125.388,
        "saikou": 8.48,
        "heikin": 4.72,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 4.269
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 125.388,
        "saikou": 8.48,
        "heikin": 4.96,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 4.42
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 143.017,
        "saikou": 8.78,
        "heikin": 4.84,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 4.437
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 143.017,
        "saikou": 8.48,
        "heikin": 4.89,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 4.311
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 145.002,
        "saikou": 8.48,
        "heikin": 4.89,
        "boshuAvg30d": 284.1,
        "heikinAvg30d": 4.154
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 145.002,
        "saikou": 9.99,
        "heikin": 4.86,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 3.695
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 143.004,
        "saikou": 8.48,
        "heikin": 4.73,
        "boshuAvg30d": 283.1,
        "heikinAvg30d": 3.441
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 145.002,
        "saikou": 9.99,
        "heikin": 4.92,
        "boshuAvg30d": 283.1,
        "heikinAvg30d": 3.561
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 145.002,
        "saikou": 9.94,
        "heikin": 4.99,
        "boshuAvg30d": 283.1,
        "heikinAvg30d": 4.179
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 145.002,
        "saikou": 9.94,
        "heikin": 5.01,
        "boshuAvg30d": 283.1,
        "heikinAvg30d": 5.536
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 145.002,
        "saikou": 9.99,
        "heikin": 5.08,
        "boshuAvg30d": 283.1,
        "heikinAvg30d": 5.912
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 145.002,
        "saikou": 9.99,
        "heikin": 5.08,
        "boshuAvg30d": 283.1,
        "heikinAvg30d": 5.966
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 149.253,
        "saikou": 8.94,
        "heikin": 4.85,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 5.504
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 149.253,
        "saikou": 8.88,
        "heikin": 4.98,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 5.592
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 129.639,
        "saikou": 7.4,
        "heikin": 3.09,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 4.888
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 131.322,
        "saikou": 7.4,
        "heikin": 4.12,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 4.723
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 131.322,
        "saikou": 8.2,
        "heikin": 5.17,
        "boshuAvg30d": 281.9,
        "heikinAvg30d": 4.974
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 131.322,
        "saikou": 8.48,
        "heikin": 4.98,
        "boshuAvg30d": 280.9,
        "heikinAvg30d": 5.335
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 129.362,
        "saikou": 7.48,
        "heikin": 5.03,
        "boshuAvg30d": 280.1,
        "heikinAvg30d": 5.385
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 129.362,
        "saikou": 8.9,
        "heikin": 5.69,
        "boshuAvg30d": 280.1,
        "heikinAvg30d": 5.737
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 131.322,
        "saikou": 8.48,
        "heikin": 5.54,
        "boshuAvg30d": 280.1,
        "heikinAvg30d": 5.903
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 131.322,
        "saikou": 8.48,
        "heikin": 5.6,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 5.901
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 129.337,
        "saikou": 8.2,
        "heikin": 5.28,
        "boshuAvg30d": 278.8,
        "heikinAvg30d": 5.742
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 129.337,
        "saikou": 8.48,
        "heikin": 4.45,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 4.115
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 131.322,
        "saikou": 7.4,
        "heikin": 4.19,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 3.905
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 131.322,
        "saikou": 7.78,
        "heikin": 4.46,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 3.91
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 129.382,
        "saikou": 8.48,
        "heikin": 3.85,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 4.036
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 127.532,
        "saikou": 8.48,
        "heikin": 4.38,
        "boshuAvg30d": 277.1,
        "heikinAvg30d": 3.891
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 123.646,
        "saikou": 7.4,
        "heikin": 3.96,
        "boshuAvg30d": 275.5,
        "heikinAvg30d": 3.36
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 126.262,
        "saikou": 7.4,
        "heikin": 3.54,
        "boshuAvg30d": 272.9,
        "heikinAvg30d": 3.25
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 152.877,
        "saikou": 6.26,
        "heikin": 3.14,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.119
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 152.877,
        "saikou": 3.9,
        "heikin": 2.5,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.983
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 152.877,
        "saikou": 3.9,
        "heikin": 1.74,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.91
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 154.867,
        "saikou": 3.9,
        "heikin": 1.75,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.699
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 153.867,
        "saikou": 2.29,
        "heikin": 1.71,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.765
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 155.487,
        "saikou": 2.29,
        "heikin": 1.53,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.033
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 176.329,
        "saikou": 2.29,
        "heikin": 1.46,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 2.258
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 176.329,
        "saikou": 2.29,
        "heikin": 1.49,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.681
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 176.329,
        "saikou": 2.29,
        "heikin": 1.48,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.459
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 176.329,
        "saikou": 2.29,
        "heikin": 1.5,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.82
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 189.056,
        "saikou": 2.29,
        "heikin": 1.42,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.109
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 188.915,
        "saikou": 2.29,
        "heikin": 1.28,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.049
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 188.915,
        "saikou": 2.29,
        "heikin": 1.39,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.068
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 188.915,
        "saikou": 2.9,
        "heikin": 1.32,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.224
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 189.056,
        "saikou": 2.6,
        "heikin": 1.67,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 3.711
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 189.056,
        "saikou": 3.22,
        "heikin": 1.76,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.535
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 189.056,
        "saikou": 3.03,
        "heikin": 1.68,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 4.003
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 176.329,
        "saikou": 3.01,
        "heikin": 1.87,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.292
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 185.921,
        "saikou": 3.2,
        "heikin": 1.87,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.855
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 185.921,
        "saikou": 3.9,
        "heikin": 1.92,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 2.694
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 185.921,
        "saikou": 7.52,
        "heikin": 3.74,
        "boshuAvg30d": 122.5,
        "heikinAvg30d": 2.631
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 162.055,
        "saikou": 2.69,
        "heikin": 1.91,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 2.354
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 162.055,
        "saikou": 2.69,
        "heikin": 1.97,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 2.419
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 162.055,
        "saikou": 2.46,
        "heikin": 1.94,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 2.281
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 162.055,
        "saikou": 2.46,
        "heikin": 2.05,
        "boshuAvg30d": 121.1,
        "heikinAvg30d": 1.921
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 162.055,
        "saikou": 2.46,
        "heikin": 2.02,
        "boshuAvg30d": 121.1,
        "heikinAvg30d": 1.946
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 162.055,
        "saikou": 2.29,
        "heikin": 1.62,
        "boshuAvg30d": 121.1,
        "heikinAvg30d": 2.293
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 162.055,
        "saikou": 2.36,
        "heikin": 1.98,
        "boshuAvg30d": 121.1,
        "heikinAvg30d": 2.367
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 162.055,
        "saikou": 3.9,
        "heikin": 1.92,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.41
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 185.921,
        "saikou": 3.9,
        "heikin": 2.36,
        "boshuAvg30d": 120.1,
        "heikinAvg30d": 2.758
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 185.921,
        "saikou": 2.29,
        "heikin": 1.71,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.25
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 185.921,
        "saikou": 3,
        "heikin": 1.86,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.898
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 185.921,
        "saikou": 3.67,
        "heikin": 1.85,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.176
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 162.055,
        "saikou": 4.61,
        "heikin": 3.06,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.481
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 162.055,
        "saikou": 4.4,
        "heikin": 2.36,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.518
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 162.055,
        "saikou": 3.3,
        "heikin": 1.98,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.611
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 162.935,
        "saikou": 5,
        "heikin": 2.52,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.873
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 162.935,
        "saikou": 2.92,
        "heikin": 2.04,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.701
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 162.935,
        "saikou": 3.3,
        "heikin": 2,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.471
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 164.925,
        "saikou": 7.29,
        "heikin": 4.56,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.264
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 188.791,
        "saikou": 2.9,
        "heikin": 1.92,
        "boshuAvg30d": 118.5,
        "heikinAvg30d": 4.418
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 188.791,
        "saikou": 2.36,
        "heikin": 1.91,
        "boshuAvg30d": 118.5,
        "heikinAvg30d": 4.312
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 187.791,
        "saikou": 2.29,
        "heikin": 1.71,
        "boshuAvg30d": 117.1,
        "heikinAvg30d": 3.787
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 187.791,
        "saikou": 2.29,
        "heikin": 1.84,
        "boshuAvg30d": 117.1,
        "heikinAvg30d": 3.352
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 181.338,
        "saikou": 2.29,
        "heikin": 1.59,
        "boshuAvg30d": 117.1,
        "heikinAvg30d": 3.41
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 181.338,
        "saikou": 2.69,
        "heikin": 1.4,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 3.066
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 179.468,
        "saikou": 3.9,
        "heikin": 1.46,
        "boshuAvg30d": 115.5,
        "heikinAvg30d": 2.986
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 179.468,
        "saikou": 1.99,
        "heikin": 1.26,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.418
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 138.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.872
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 139.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.795
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 139.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.771
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 141.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.772
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 141.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.815
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 141.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.805
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.03,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.83
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 126.783,
        "saikou": 1.7,
        "heikin": 1.05,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.801
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.842
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.866
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.11,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.885
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.11,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.898
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 141.326,
        "saikou": 2.1,
        "heikin": 1.11,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 1.056
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 141.326,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 44.9,
        "heikinAvg30d": 1.086
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 141.326,
        "saikou": 2.6,
        "heikin": 1.13,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 1.068
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 140.326,
        "saikou": 2.6,
        "heikin": 1.13,
        "boshuAvg30d": 46.3,
        "heikinAvg30d": 1.05
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 112.326,
        "saikou": 2.7,
        "heikin": 1.31,
        "boshuAvg30d": 46.3,
        "heikinAvg30d": 1.086
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 112.326,
        "saikou": 3.05,
        "heikin": 1.45,
        "boshuAvg30d": 46.3,
        "heikinAvg30d": 1.013
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 78.326,
        "saikou": 2.85,
        "heikin": 1.67,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.99
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 78.326,
        "saikou": 2.15,
        "heikin": 1.71,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.976
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 78.326,
        "saikou": 4.99,
        "heikin": 2.11,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 0.91
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 78.326,
        "saikou": 1.75,
        "heikin": 1.61,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 0.939
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 76.343,
        "saikou": 1.75,
        "heikin": 1.62,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 0.961
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 76.343,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 0.942
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 76.343,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 0.962
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 76.343,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 0.978
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 78.326,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 0.942
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 78.326,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 0.919
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 78.326,
        "saikou": 1.85,
        "heikin": 1.61,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.943
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 78.326,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 0.96
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 1.6,
        "heikin": 1.42,
        "boshuAvg30d": 44.9,
        "heikinAvg30d": 1.087
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 1.71,
        "heikin": 1.59,
        "boshuAvg30d": 44.9,
        "heikinAvg30d": 1.093
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 3.15,
        "heikin": 2.06,
        "boshuAvg30d": 44.9,
        "heikinAvg30d": 1.194
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 3.67,
        "heikin": 2.22,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 1.272
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 4.7,
        "heikin": 2.47,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 1.282
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 49.343,
        "saikou": 3.99,
        "heikin": 2.08,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 1.257
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 3.99,
        "heikin": 2.34,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.282
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 3.49,
        "heikin": 1.92,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.246
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 3.49,
        "heikin": 1.86,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.21
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 3.49,
        "heikin": 2,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.246
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.98,
        "heikin": 2.51,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.176
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.98,
        "heikin": 2.51,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.237
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 83.343,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.081
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 83.343,
        "saikou": 1.6,
        "heikin": 1.54,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.031
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 113.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.003
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 0.964
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.01
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.998
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 191.787,
        "saikou": 5.35,
        "heikin": 3.5,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.528
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 162.709,
        "saikou": 3.56,
        "heikin": 2.11,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.48
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 195.777,
        "saikou": 3,
        "heikin": 2.02,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.482
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 191.716,
        "saikou": 3,
        "heikin": 2,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.426
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 189.65,
        "saikou": 3,
        "heikin": 1.97,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.286
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 211.49,
        "saikou": 3,
        "heikin": 1.97,
        "boshuAvg30d": 163.2,
        "heikinAvg30d": 3.553
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 234.074,
        "saikou": 3.1,
        "heikin": 2,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.33
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 230.298,
        "saikou": 3.36,
        "heikin": 2.17,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.462
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 236.11,
        "saikou": 4.07,
        "heikin": 2.62,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.484
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 240.99,
        "saikou": 3.23,
        "heikin": 2.08,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.57
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 239.101,
        "saikou": 4.07,
        "heikin": 2.63,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.769
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 239.101,
        "saikou": 3.23,
        "heikin": 2.09,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.931
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 231.805,
        "saikou": 2.03,
        "heikin": 1.34,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 4.254
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 235.801,
        "saikou": 3.36,
        "heikin": 2.16,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 4.499
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 235.849,
        "saikou": 5.42,
        "heikin": 3.42,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 4.509
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 235.765,
        "saikou": 6.03,
        "heikin": 3.79,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 4.351
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 237.749,
        "saikou": 6.56,
        "heikin": 4.11,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 4.342
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 237.749,
        "saikou": 7.05,
        "heikin": 4.42,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 4.32
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 230.81,
        "saikou": 7.22,
        "heikin": 4.6,
        "boshuAvg30d": 173.8,
        "heikinAvg30d": 4.123
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 233.81,
        "saikou": 7.07,
        "heikin": 4.47,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 4.122
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 213.97,
        "saikou": 7.31,
        "heikin": 4.65,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 4.416
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 203.004,
        "saikou": 7.23,
        "heikin": 4.65,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 3.829
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 193.091,
        "saikou": 7.23,
        "heikin": 4.59,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 3.402
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 194.107,
        "saikou": 7.23,
        "heikin": 4.68,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 3.117
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 190.253,
        "saikou": 7.48,
        "heikin": 4.67,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 3.083
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 194.132,
        "saikou": 7.66,
        "heikin": 4.8,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 3.057
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 208.188,
        "saikou": 7.79,
        "heikin": 4.86,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 3.598
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 213.877,
        "saikou": 8.02,
        "heikin": 4.99,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 4.304
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 237.717,
        "saikou": 8.03,
        "heikin": 4.98,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 4.206
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 225.091,
        "saikou": 8,
        "heikin": 5.06,
        "boshuAvg30d": 173.5,
        "heikinAvg30d": 4.775
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 234.069,
        "saikou": 8.07,
        "heikin": 5.29,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 4.949
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 229.085,
        "saikou": 8.57,
        "heikin": 5.53,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 5.383
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 226.358,
        "saikou": 9.05,
        "heikin": 5.92,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 5.525
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 228.756,
        "saikou": 9.72,
        "heikin": 6.32,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 5.945
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 239.756,
        "saikou": 8.39,
        "heikin": 6.52,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 6.03
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 247.382,
        "saikou": 8.4,
        "heikin": 6.21,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 5.886
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 235.072,
        "saikou": 9.3,
        "heikin": 7.47,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 6.009
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 239.54,
        "saikou": 8.38,
        "heikin": 6.1,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 5.922
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 235.692,
        "saikou": 8.52,
        "heikin": 6.22,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 5.959
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 235.621,
        "saikou": 8.45,
        "heikin": 6.56,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 5.686
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 250.688,
        "saikou": 9.55,
        "heikin": 7.28,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 5.477
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 251.688,
        "saikou": 9.3,
        "heikin": 7.19,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 5.425
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 211.19,
        "saikou": 8.52,
        "heikin": 5.79,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 5.419
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 256.667,
        "saikou": 9.78,
        "heikin": 7.16,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 5.198
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 220.567,
        "saikou": 9.23,
        "heikin": 6.15,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.843
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 217.632,
        "saikou": 7.59,
        "heikin": 4.92,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 4.307
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 212.656,
        "saikou": 7.85,
        "heikin": 5.04,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 4.142
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 215.572,
        "saikou": 7.51,
        "heikin": 4.74,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.698
      }
    ]
  }
};
