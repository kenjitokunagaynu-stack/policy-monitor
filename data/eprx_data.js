// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/22〜2026/12/21）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-22",
  "fetchedAt": "2026-12-22",
  "avgWindowLabel": "過去30日平均（2026/11/22〜2026/12/21）",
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
      "ouatsu": 1395.866,
      "saikou": 10,
      "heikin": 2.95,
      "boshuAvg30d": 1037.8,
      "heikinAvg30d": 2.283
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1540.544,
      "saikou": 9.91,
      "heikin": 2.7,
      "boshuAvg30d": 1037.8,
      "heikinAvg30d": 2.331
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1525.77,
      "saikou": 9.6,
      "heikin": 2.27,
      "boshuAvg30d": 1037.8,
      "heikinAvg30d": 2.188
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1588.655,
      "saikou": 9.91,
      "heikin": 2.7,
      "boshuAvg30d": 1036.8,
      "heikinAvg30d": 2.219
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1603.467,
      "saikou": 9.91,
      "heikin": 2.63,
      "boshuAvg30d": 1031.5,
      "heikinAvg30d": 2.231
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 982,
      "ouatsu": 1658.038,
      "saikou": 9.6,
      "heikin": 3.11,
      "boshuAvg30d": 1031.1,
      "heikinAvg30d": 2.34
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1745.652,
      "saikou": 9.91,
      "heikin": 2.87,
      "boshuAvg30d": 1035.6,
      "heikinAvg30d": 2.448
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1759.69,
      "saikou": 9.91,
      "heikin": 2.94,
      "boshuAvg30d": 1038.2,
      "heikinAvg30d": 2.49
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1735.418,
      "saikou": 9.3,
      "heikin": 2.62,
      "boshuAvg30d": 1038.9,
      "heikinAvg30d": 2.465
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 1750.987,
      "saikou": 9.91,
      "heikin": 2.75,
      "boshuAvg30d": 1040.9,
      "heikinAvg30d": 2.405
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 1659.362,
      "saikou": 9.7,
      "heikin": 2.43,
      "boshuAvg30d": 1040.9,
      "heikinAvg30d": 2.452
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1700.049,
      "saikou": 9.91,
      "heikin": 2.82,
      "boshuAvg30d": 1040.9,
      "heikinAvg30d": 2.475
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1636.36,
      "saikou": 10,
      "heikin": 2.43,
      "boshuAvg30d": 1101.3,
      "heikinAvg30d": 2.59
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 1500.502,
      "saikou": 9.91,
      "heikin": 3.07,
      "boshuAvg30d": 1124.9,
      "heikinAvg30d": 2.878
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 1472.353,
      "saikou": 10,
      "heikin": 3.12,
      "boshuAvg30d": 1145.3,
      "heikinAvg30d": 3.042
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 1672.496,
      "saikou": 10,
      "heikin": 3.43,
      "boshuAvg30d": 1159.6,
      "heikinAvg30d": 2.983
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 1686.172,
      "saikou": 9.7,
      "heikin": 2.61,
      "boshuAvg30d": 1159.6,
      "heikinAvg30d": 2.923
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1470.888,
      "saikou": 10,
      "heikin": 2.9,
      "boshuAvg30d": 1159.6,
      "heikinAvg30d": 2.949
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1030,
      "ouatsu": 1510.286,
      "saikou": 9.99,
      "heikin": 2.59,
      "boshuAvg30d": 1103.5,
      "heikinAvg30d": 2.829
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1035,
      "ouatsu": 1509.927,
      "saikou": 9.7,
      "heikin": 2.21,
      "boshuAvg30d": 1108.6,
      "heikinAvg30d": 2.95
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1041,
      "ouatsu": 1664.878,
      "saikou": 10,
      "heikin": 2.33,
      "boshuAvg30d": 1108.3,
      "heikinAvg30d": 2.965
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1042,
      "ouatsu": 1436.239,
      "saikou": 10,
      "heikin": 2.09,
      "boshuAvg30d": 1110.2,
      "heikinAvg30d": 2.865
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1038,
      "ouatsu": 1487.758,
      "saikou": 10,
      "heikin": 2.34,
      "boshuAvg30d": 1105.5,
      "heikinAvg30d": 2.762
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1038,
      "ouatsu": 1524.377,
      "saikou": 10,
      "heikin": 2.03,
      "boshuAvg30d": 1105.5,
      "heikinAvg30d": 2.732
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1027,
      "ouatsu": 1906.371,
      "saikou": 6.42,
      "heikin": 1.68,
      "boshuAvg30d": 1094.9,
      "heikinAvg30d": 2.444
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1027,
      "ouatsu": 1817.461,
      "saikou": 10,
      "heikin": 1.84,
      "boshuAvg30d": 1094.9,
      "heikinAvg30d": 2.527
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1027,
      "ouatsu": 1543.977,
      "saikou": 10,
      "heikin": 2.07,
      "boshuAvg30d": 1094.9,
      "heikinAvg30d": 2.682
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1021,
      "ouatsu": 1478.599,
      "saikou": 10,
      "heikin": 1.84,
      "boshuAvg30d": 1089.5,
      "heikinAvg30d": 2.928
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1020,
      "ouatsu": 1466.29,
      "saikou": 10,
      "heikin": 2.31,
      "boshuAvg30d": 1085.7,
      "heikinAvg30d": 2.901
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1016,
      "ouatsu": 1414.295,
      "saikou": 10,
      "heikin": 2.73,
      "boshuAvg30d": 1081.1,
      "heikinAvg30d": 3.081
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1087,
      "ouatsu": 1444.931,
      "saikou": 10,
      "heikin": 2.87,
      "boshuAvg30d": 1143.5,
      "heikinAvg30d": 3.075
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1088,
      "ouatsu": 1495.99,
      "saikou": 10,
      "heikin": 4.06,
      "boshuAvg30d": 1144.2,
      "heikinAvg30d": 3.254
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1089,
      "ouatsu": 1399.852,
      "saikou": 10,
      "heikin": 4.07,
      "boshuAvg30d": 1144.9,
      "heikinAvg30d": 3.397
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1085,
      "ouatsu": 1221.846,
      "saikou": 10,
      "heikin": 4.6,
      "boshuAvg30d": 1141.5,
      "heikinAvg30d": 3.478
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1083,
      "ouatsu": 1174.112,
      "saikou": 10,
      "heikin": 4.13,
      "boshuAvg30d": 1138.5,
      "heikinAvg30d": 3.485
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1078,
      "ouatsu": 1136.653,
      "saikou": 9.91,
      "heikin": 4.07,
      "boshuAvg30d": 1133.5,
      "heikinAvg30d": 3.462
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1074.81,
      "saikou": 10,
      "heikin": 4.32,
      "boshuAvg30d": 1129.9,
      "heikinAvg30d": 3.436
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1183.676,
      "saikou": 10,
      "heikin": 4.18,
      "boshuAvg30d": 1129.2,
      "heikinAvg30d": 3.369
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1135.62,
      "saikou": 9.95,
      "heikin": 3.63,
      "boshuAvg30d": 1129.9,
      "heikinAvg30d": 3.221
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1178.17,
      "saikou": 9.95,
      "heikin": 3.51,
      "boshuAvg30d": 1127.2,
      "heikinAvg30d": 3.136
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1294.773,
      "saikou": 9.91,
      "heikin": 3.86,
      "boshuAvg30d": 1123.0,
      "heikinAvg30d": 3.071
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1067,
      "ouatsu": 1225.676,
      "saikou": 9.95,
      "heikin": 3.03,
      "boshuAvg30d": 1121.9,
      "heikinAvg30d": 2.99
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 977,
      "ouatsu": 1259.643,
      "saikou": 9.95,
      "heikin": 2.62,
      "boshuAvg30d": 1032.2,
      "heikinAvg30d": 2.903
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 978,
      "ouatsu": 1382.678,
      "saikou": 9.7,
      "heikin": 3.24,
      "boshuAvg30d": 1033.8,
      "heikinAvg30d": 2.989
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 978,
      "ouatsu": 1499.544,
      "saikou": 10,
      "heikin": 3.46,
      "boshuAvg30d": 1033.5,
      "heikinAvg30d": 2.926
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 969,
      "ouatsu": 1525.965,
      "saikou": 9.7,
      "heikin": 2.59,
      "boshuAvg30d": 1025.1,
      "heikinAvg30d": 2.663
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 959,
      "ouatsu": 1619.812,
      "saikou": 9.7,
      "heikin": 3.21,
      "boshuAvg30d": 1015.7,
      "heikinAvg30d": 2.65
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 951,
      "ouatsu": 1411.751,
      "saikou": 9.7,
      "heikin": 2.47,
      "boshuAvg30d": 1007.7,
      "heikinAvg30d": 2.442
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
        "ouatsu": 32.808,
        "saikou": 10,
        "heikin": 9.1,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 5.657
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 119.218,
        "saikou": 9.91,
        "heikin": 9.28,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 6.132
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 115.936,
        "saikou": 9.6,
        "heikin": 7.11,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 5.779
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 107.218,
        "saikou": 9.91,
        "heikin": 9.4,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 6.337
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 111.108,
        "saikou": 9.91,
        "heikin": 9.39,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 6.217
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 105.436,
        "saikou": 9.6,
        "heikin": 7.3,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 6.429
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 151.208,
        "saikou": 9.91,
        "heikin": 9.23,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 7.039
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 151.208,
        "saikou": 9.91,
        "heikin": 9.3,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 6.7
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 123.908,
        "saikou": 9.3,
        "heikin": 6.82,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 7.02
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 153.108,
        "saikou": 9.91,
        "heikin": 9.24,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 7.053
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 115.378,
        "saikou": 9.7,
        "heikin": 7.38,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 7.039
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 151.118,
        "saikou": 9.91,
        "heikin": 9.33,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 6.703
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 118.598,
        "saikou": 10,
        "heikin": 7.48,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 6.733
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 153.108,
        "saikou": 9.91,
        "heikin": 9.2,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 7.067
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 114.567,
        "saikou": 9.7,
        "heikin": 7.25,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 6.927
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 151.208,
        "saikou": 9.91,
        "heikin": 9.18,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 7.446
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 118.748,
        "saikou": 9.7,
        "heikin": 7.3,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 6.776
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 151.118,
        "saikou": 9.91,
        "heikin": 9.21,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 6.249
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 113.858,
        "saikou": 9.6,
        "heikin": 7.08,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.559
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 119.198,
        "saikou": 9.7,
        "heikin": 7.21,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.353
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 118.828,
        "saikou": 9.7,
        "heikin": 7.2,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.391
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 70.918,
        "saikou": 9.6,
        "heikin": 7.19,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 6.321
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 87.898,
        "saikou": 9.7,
        "heikin": 7.16,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 6.41
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 151,
        "saikou": 9.1,
        "heikin": 3.02,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 6.703
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 166.835,
        "saikou": 6.2,
        "heikin": 2.24,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 4.995
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 151,
        "saikou": 4.6,
        "heikin": 1.87,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 5.436
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 151,
        "saikou": 8.9,
        "heikin": 2.78,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 6.028
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 93.968,
        "saikou": 6.89,
        "heikin": 5.27,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.161
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 98.968,
        "saikou": 7.34,
        "heikin": 4.08,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 5.652
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 92,
        "saikou": 8.4,
        "heikin": 6.1,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.772
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 67,
        "saikou": 9,
        "heikin": 6.82,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.135
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 80.6,
        "saikou": 9.7,
        "heikin": 7.43,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 7.465
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 119.218,
        "saikou": 9.91,
        "heikin": 9.12,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.865
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 91.598,
        "saikou": 9.7,
        "heikin": 7.2,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.005
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 54.138,
        "saikou": 9.7,
        "heikin": 9.04,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.703
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 111.108,
        "saikou": 9.91,
        "heikin": 9.31,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.84
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 63.978,
        "saikou": 9.7,
        "heikin": 7.76,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.229
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 149.218,
        "saikou": 9.91,
        "heikin": 9.09,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.967
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 110.648,
        "saikou": 9.7,
        "heikin": 7.27,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.804
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 151.118,
        "saikou": 9.91,
        "heikin": 9.06,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.366
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 149.218,
        "saikou": 9.91,
        "heikin": 9.02,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.772
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 112.681,
        "saikou": 9.5,
        "heikin": 7.11,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.366
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 100.918,
        "saikou": 9.7,
        "heikin": 7.03,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.613
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 114.668,
        "saikou": 9.7,
        "heikin": 6.96,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.865
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 100.918,
        "saikou": 9.7,
        "heikin": 6.43,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.978
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 114.318,
        "saikou": 9.7,
        "heikin": 6.4,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.316
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 102.818,
        "saikou": 9.7,
        "heikin": 7.26,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 6.868
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 100.918,
        "saikou": 9.7,
        "heikin": 7.11,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.165
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 89.39,
        "saikou": 3.89,
        "heikin": 2.68,
        "boshuAvg30d": 112.6,
        "heikinAvg30d": 4.207
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 101.86,
        "saikou": 2.52,
        "heikin": 1.91,
        "boshuAvg30d": 112.6,
        "heikinAvg30d": 4.578
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 101.86,
        "saikou": 2.49,
        "heikin": 1.74,
        "boshuAvg30d": 112.6,
        "heikinAvg30d": 4.86
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 151.82,
        "saikou": 5.08,
        "heikin": 3.53,
        "boshuAvg30d": 112.6,
        "heikinAvg30d": 4.543
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 148.09,
        "saikou": 5.09,
        "heikin": 3.71,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 4.126
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 150.02,
        "saikou": 4.5,
        "heikin": 3.27,
        "boshuAvg30d": 112.6,
        "heikinAvg30d": 4.187
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 151.82,
        "saikou": 4.5,
        "heikin": 4.01,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 3.852
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 150.02,
        "saikou": 4.42,
        "heikin": 4.28,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 3.746
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 139.35,
        "saikou": 4.41,
        "heikin": 4.11,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 3.795
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 139.25,
        "saikou": 4.24,
        "heikin": 3.26,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 4.111
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 137.32,
        "saikou": 4.11,
        "heikin": 3.24,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 3.977
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 151.82,
        "saikou": 4.28,
        "heikin": 2.97,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 3.766
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 127.82,
        "saikou": 4.09,
        "heikin": 2.28,
        "boshuAvg30d": 127.5,
        "heikinAvg30d": 3.865
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 100.055,
        "saikou": 8.08,
        "heikin": 4.16,
        "boshuAvg30d": 130.5,
        "heikinAvg30d": 3.649
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 101.855,
        "saikou": 7.96,
        "heikin": 4.16,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 3.891
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 89.285,
        "saikou": 7.21,
        "heikin": 4.14,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 4.151
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 101.855,
        "saikou": 3.96,
        "heikin": 2.22,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 4.056
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 101.855,
        "saikou": 3.13,
        "heikin": 1.92,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 4.374
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 103.851,
        "saikou": 6.53,
        "heikin": 2.04,
        "boshuAvg30d": 71.4,
        "heikinAvg30d": 4.09
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 101.855,
        "saikou": 3.13,
        "heikin": 1.91,
        "boshuAvg30d": 72.4,
        "heikinAvg30d": 4.297
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 110.096,
        "saikou": 2.38,
        "heikin": 1.79,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 4.623
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 82.156,
        "saikou": 2.7,
        "heikin": 2.35,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 4.536
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 86.312,
        "saikou": 2.7,
        "heikin": 2.17,
        "boshuAvg30d": 70.4,
        "heikinAvg30d": 4.642
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 73.742,
        "saikou": 2.7,
        "heikin": 2.54,
        "boshuAvg30d": 70.4,
        "heikinAvg30d": 4.714
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 69.816,
        "saikou": 3.53,
        "heikin": 3.4,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.064
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 71.746,
        "saikou": 3.3,
        "heikin": 3.3,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.989
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 87.606,
        "saikou": 2.6,
        "heikin": 2.22,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.745
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 85.706,
        "saikou": 2.57,
        "heikin": 2.17,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.87
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 85.676,
        "saikou": 6.49,
        "heikin": 2.43,
        "boshuAvg30d": 65.8,
        "heikinAvg30d": 4.778
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 137.516,
        "saikou": 4.67,
        "heikin": 2.63,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 3.99
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 139.416,
        "saikou": 6.49,
        "heikin": 3.08,
        "boshuAvg30d": 136.9,
        "heikinAvg30d": 3.457
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 139.452,
        "saikou": 10,
        "heikin": 7.09,
        "boshuAvg30d": 136.9,
        "heikinAvg30d": 3.439
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 117.252,
        "saikou": 10,
        "heikin": 6.21,
        "boshuAvg30d": 136.9,
        "heikinAvg30d": 3.327
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 59.711,
        "saikou": 9.9,
        "heikin": 7.23,
        "boshuAvg30d": 136.2,
        "heikinAvg30d": 3.06
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 59.515,
        "saikou": 9.95,
        "heikin": 7.4,
        "boshuAvg30d": 135.2,
        "heikinAvg30d": 3.228
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 83.716,
        "saikou": 9.9,
        "heikin": 6.15,
        "boshuAvg30d": 133.2,
        "heikinAvg30d": 3.002
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 85.48,
        "saikou": 9.95,
        "heikin": 7.61,
        "boshuAvg30d": 132.5,
        "heikinAvg30d": 3.083
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 85.48,
        "saikou": 8.85,
        "heikin": 5.64,
        "boshuAvg30d": 132.5,
        "heikinAvg30d": 2.948
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 61.48,
        "saikou": 9.95,
        "heikin": 5.49,
        "boshuAvg30d": 132.5,
        "heikinAvg30d": 3.066
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 61.48,
        "saikou": 9.95,
        "heikin": 3.62,
        "boshuAvg30d": 132.2,
        "heikinAvg30d": 3.176
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 87.265,
        "saikou": 6.46,
        "heikin": 3.92,
        "boshuAvg30d": 131.5,
        "heikinAvg30d": 3.227
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 99.865,
        "saikou": 9.95,
        "heikin": 2.61,
        "boshuAvg30d": 132.2,
        "heikinAvg30d": 3.26
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 103.82,
        "saikou": 9.95,
        "heikin": 1.7,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 2.393
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 88.12,
        "saikou": 6.96,
        "heikin": 4.11,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 3.135
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 88.12,
        "saikou": 4.3,
        "heikin": 3.18,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 2.977
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 77.45,
        "saikou": 2.45,
        "heikin": 1.89,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 3.985
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 79.25,
        "saikou": 4.76,
        "heikin": 3.8,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 4.117
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 79.25,
        "saikou": 4.1,
        "heikin": 2.2,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 4.903
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 314.876,
        "saikou": 4.27,
        "heikin": 1.58,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 0.842
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 363.023,
        "saikou": 0.85,
        "heikin": 0.51,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 0.87
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 350.201,
        "saikou": 1.26,
        "heikin": 0.61,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 0.8
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 366.342,
        "saikou": 1.12,
        "heikin": 0.51,
        "boshuAvg30d": 161.9,
        "heikinAvg30d": 0.786
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 399.552,
        "saikou": 0.9,
        "heikin": 0.47,
        "boshuAvg30d": 160.6,
        "heikinAvg30d": 0.722
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 482.089,
        "saikou": 0.54,
        "heikin": 0.41,
        "boshuAvg30d": 159.5,
        "heikinAvg30d": 0.784
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 452.381,
        "saikou": 0.62,
        "heikin": 0.42,
        "boshuAvg30d": 157.1,
        "heikinAvg30d": 0.729
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 491.26,
        "saikou": 0.67,
        "heikin": 0.42,
        "boshuAvg30d": 159.1,
        "heikinAvg30d": 0.823
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 504.989,
        "saikou": 0.5,
        "heikin": 0.38,
        "boshuAvg30d": 159.1,
        "heikinAvg30d": 0.763
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 495.255,
        "saikou": 0.69,
        "heikin": 0.34,
        "boshuAvg30d": 160.1,
        "heikinAvg30d": 0.745
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 440.874,
        "saikou": 0.76,
        "heikin": 0.39,
        "boshuAvg30d": 160.1,
        "heikinAvg30d": 0.744
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 461.193,
        "saikou": 0.57,
        "heikin": 0.34,
        "boshuAvg30d": 160.1,
        "heikinAvg30d": 0.832
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 432.532,
        "saikou": 0.84,
        "heikin": 0.48,
        "boshuAvg30d": 180.8,
        "heikinAvg30d": 1.205
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 384.223,
        "saikou": 3,
        "heikin": 1.18,
        "boshuAvg30d": 188.8,
        "heikinAvg30d": 1.497
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 360.793,
        "saikou": 3.95,
        "heikin": 1.97,
        "boshuAvg30d": 194.2,
        "heikinAvg30d": 1.705
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 493.287,
        "saikou": 3.6,
        "heikin": 1.78,
        "boshuAvg30d": 198.5,
        "heikinAvg30d": 1.616
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 507.32,
        "saikou": 1.62,
        "heikin": 0.94,
        "boshuAvg30d": 198.5,
        "heikinAvg30d": 1.265
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 344.75,
        "saikou": 2.36,
        "heikin": 0.86,
        "boshuAvg30d": 198.5,
        "heikinAvg30d": 1.576
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 352.879,
        "saikou": 4.88,
        "heikin": 1.12,
        "boshuAvg30d": 189.8,
        "heikinAvg30d": 1.414
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 373.705,
        "saikou": 2.73,
        "heikin": 0.79,
        "boshuAvg30d": 189.9,
        "heikinAvg30d": 1.39
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 507.75,
        "saikou": 1.35,
        "heikin": 0.92,
        "boshuAvg30d": 189.9,
        "heikinAvg30d": 1.289
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 502.071,
        "saikou": 1.34,
        "heikin": 0.97,
        "boshuAvg30d": 189.2,
        "heikinAvg30d": 1.366
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 494.329,
        "saikou": 1.33,
        "heikin": 0.92,
        "boshuAvg30d": 185.4,
        "heikinAvg30d": 1.324
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 472.593,
        "saikou": 1.29,
        "heikin": 0.89,
        "boshuAvg30d": 186.1,
        "heikinAvg30d": 1.419
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 738.781,
        "saikou": 2.01,
        "heikin": 1.04,
        "boshuAvg30d": 185.5,
        "heikinAvg30d": 0.912
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 757.376,
        "saikou": 1.91,
        "heikin": 1.09,
        "boshuAvg30d": 185.5,
        "heikinAvg30d": 0.949
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 528.436,
        "saikou": 1.58,
        "heikin": 1.08,
        "boshuAvg30d": 185.5,
        "heikinAvg30d": 1.331
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 575.687,
        "saikou": 1.45,
        "heikin": 1.1,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.386
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 476.803,
        "saikou": 1.78,
        "heikin": 0.91,
        "boshuAvg30d": 184.5,
        "heikinAvg30d": 1.203
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 312.371,
        "saikou": 1,
        "heikin": 0.64,
        "boshuAvg30d": 184.5,
        "heikinAvg30d": 1.364
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 312.052,
        "saikou": 4,
        "heikin": 0.66,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.195
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 371.401,
        "saikou": 8.73,
        "heikin": 2.95,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.194
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 396.749,
        "saikou": 8.77,
        "heikin": 2.93,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.129
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 318.128,
        "saikou": 9.71,
        "heikin": 4.21,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.202
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 242.988,
        "saikou": 9.35,
        "heikin": 3.77,
        "boshuAvg30d": 182.2,
        "heikinAvg30d": 1.14
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 186.821,
        "saikou": 6.75,
        "heikin": 2.2,
        "boshuAvg30d": 182.2,
        "heikinAvg30d": 1.242
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 196.053,
        "saikou": 8.49,
        "heikin": 3.63,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.082
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 218.279,
        "saikou": 6.33,
        "heikin": 2.89,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.112
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 229.244,
        "saikou": 6.89,
        "heikin": 3.02,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.054
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 248.039,
        "saikou": 4.33,
        "heikin": 2.04,
        "boshuAvg30d": 182.5,
        "heikinAvg30d": 0.982
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 266.159,
        "saikou": 6.97,
        "heikin": 3.49,
        "boshuAvg30d": 182.2,
        "heikinAvg30d": 0.911
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 210.013,
        "saikou": 4.13,
        "heikin": 1.6,
        "boshuAvg30d": 181.8,
        "heikinAvg30d": 0.894
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 163.408,
        "saikou": 1.4,
        "heikin": 0.55,
        "boshuAvg30d": 180.8,
        "heikinAvg30d": 0.77
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 300.094,
        "saikou": 5.61,
        "heikin": 3.33,
        "boshuAvg30d": 180.8,
        "heikinAvg30d": 1.077
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 314.154,
        "saikou": 5.57,
        "heikin": 2.79,
        "boshuAvg30d": 180.8,
        "heikinAvg30d": 0.95
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 328.328,
        "saikou": 3.82,
        "heikin": 1.96,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 0.991
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 412.275,
        "saikou": 3.68,
        "heikin": 1.92,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 1.029
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 220.521,
        "saikou": 3.14,
        "heikin": 0.54,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 0.96
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 381.264,
        "saikou": 3.85,
        "heikin": 2.49,
        "boshuAvg30d": 72.9,
        "heikinAvg30d": 1.872
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 376.019,
        "saikou": 4.23,
        "heikin": 1.6,
        "boshuAvg30d": 72.9,
        "heikinAvg30d": 1.62
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 369.384,
        "saikou": 3.73,
        "heikin": 0.98,
        "boshuAvg30d": 72.9,
        "heikinAvg30d": 1.73
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 363.39,
        "saikou": 3.33,
        "heikin": 1.04,
        "boshuAvg30d": 72.6,
        "heikinAvg30d": 1.677
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 345.119,
        "saikou": 3.99,
        "heikin": 0.91,
        "boshuAvg30d": 71.9,
        "heikinAvg30d": 1.715
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 295.799,
        "saikou": 4.25,
        "heikin": 1.15,
        "boshuAvg30d": 71.6,
        "heikinAvg30d": 1.699
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 384.521,
        "saikou": 4.79,
        "heikin": 1.34,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 1.633
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 372.985,
        "saikou": 4.91,
        "heikin": 1.59,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 1.645
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 354.609,
        "saikou": 4.58,
        "heikin": 1.38,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 1.537
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 348.836,
        "saikou": 4.16,
        "heikin": 1.14,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 1.574
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 354.761,
        "saikou": 4.26,
        "heikin": 1.11,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 1.447
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 324.976,
        "saikou": 2.97,
        "heikin": 0.93,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 1.476
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 351.636,
        "saikou": 5.03,
        "heikin": 1.25,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 1.756
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 307.912,
        "saikou": 7.42,
        "heikin": 1.87,
        "boshuAvg30d": 84.2,
        "heikinAvg30d": 2.132
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 303.983,
        "saikou": 4.08,
        "heikin": 2.09,
        "boshuAvg30d": 87.2,
        "heikinAvg30d": 2.41
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 351.823,
        "saikou": 4.64,
        "heikin": 2.08,
        "boshuAvg30d": 89.2,
        "heikinAvg30d": 2.216
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 347.82,
        "saikou": 4.97,
        "heikin": 1.82,
        "boshuAvg30d": 89.2,
        "heikinAvg30d": 2.226
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 345.849,
        "saikou": 7,
        "heikin": 2.98,
        "boshuAvg30d": 89.2,
        "heikinAvg30d": 2.457
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 327.993,
        "saikou": 5.88,
        "heikin": 2.22,
        "boshuAvg30d": 94.2,
        "heikinAvg30d": 2.295
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 320.094,
        "saikou": 3.01,
        "heikin": 1.68,
        "boshuAvg30d": 94.2,
        "heikinAvg30d": 3.176
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 297.464,
        "saikou": 6.97,
        "heikin": 2.45,
        "boshuAvg30d": 94.9,
        "heikinAvg30d": 3.534
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 234.85,
        "saikou": 6.97,
        "heikin": 2.26,
        "boshuAvg30d": 94.2,
        "heikinAvg30d": 3.472
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 238.785,
        "saikou": 6.97,
        "heikin": 2.56,
        "boshuAvg30d": 93.9,
        "heikinAvg30d": 3.12
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 216.279,
        "saikou": 6.97,
        "heikin": 2.48,
        "boshuAvg30d": 92.9,
        "heikinAvg30d": 3.081
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 162.452,
        "saikou": 6.42,
        "heikin": 2.82,
        "boshuAvg30d": 88.9,
        "heikinAvg30d": 3.191
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 168.383,
        "saikou": 4.01,
        "heikin": 2.8,
        "boshuAvg30d": 88.9,
        "heikinAvg30d": 3.176
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 172.649,
        "saikou": 9.47,
        "heikin": 2.86,
        "boshuAvg30d": 88.9,
        "heikinAvg30d": 2.471
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 141.47,
        "saikou": 4.97,
        "heikin": 2.28,
        "boshuAvg30d": 88.2,
        "heikinAvg30d": 2.489
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 153.379,
        "saikou": 6.04,
        "heikin": 2.43,
        "boshuAvg30d": 88.2,
        "heikinAvg30d": 2.606
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 166.442,
        "saikou": 5.28,
        "heikin": 2.95,
        "boshuAvg30d": 88.2,
        "heikinAvg30d": 2.728
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 175.689,
        "saikou": 6.52,
        "heikin": 3.01,
        "boshuAvg30d": 86.9,
        "heikinAvg30d": 2.744
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 266.254,
        "saikou": 7.11,
        "heikin": 3.16,
        "boshuAvg30d": 86.9,
        "heikinAvg30d": 2.6
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 216.943,
        "saikou": 4,
        "heikin": 3.23,
        "boshuAvg30d": 86.9,
        "heikinAvg30d": 2.843
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 277.915,
        "saikou": 9.94,
        "heikin": 4.84,
        "boshuAvg30d": 85.9,
        "heikinAvg30d": 3.344
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 327.953,
        "saikou": 6.55,
        "heikin": 3.72,
        "boshuAvg30d": 85.9,
        "heikinAvg30d": 3.278
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 322.061,
        "saikou": 6.21,
        "heikin": 3.6,
        "boshuAvg30d": 85.6,
        "heikinAvg30d": 2.678
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 300.001,
        "saikou": 6.08,
        "heikin": 3.59,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 3.069
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 300.001,
        "saikou": 6.26,
        "heikin": 3.65,
        "boshuAvg30d": 83.6,
        "heikinAvg30d": 3.034
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 305.889,
        "saikou": 5.98,
        "heikin": 3.06,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 2.212
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 307.879,
        "saikou": 6.48,
        "heikin": 3.29,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 2.252
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 299.964,
        "saikou": 6.42,
        "heikin": 3.24,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 2.125
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 307.946,
        "saikou": 6.17,
        "heikin": 3.09,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 2.003
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 341.666,
        "saikou": 5.24,
        "heikin": 2.6,
        "boshuAvg30d": 85.6,
        "heikinAvg30d": 1.906
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 316.682,
        "saikou": 6.51,
        "heikin": 2.61,
        "boshuAvg30d": 85.6,
        "heikinAvg30d": 2.191
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 353.182,
        "saikou": 6.48,
        "heikin": 3.07,
        "boshuAvg30d": 85.6,
        "heikinAvg30d": 2.175
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 353.182,
        "saikou": 4.81,
        "heikin": 1.97,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 1.914
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 343.692,
        "saikou": 5.33,
        "heikin": 2.6,
        "boshuAvg30d": 82.6,
        "heikinAvg30d": 1.948
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 305.322,
        "saikou": 4.57,
        "heikin": 1.52,
        "boshuAvg30d": 79.6,
        "heikinAvg30d": 1.819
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
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.386
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.409
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 2.783
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.357
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 59.3,
        "heikinAvg30d": 3.744
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 8.25,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.824
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.842
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.982
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.826
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.262
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.854
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.017
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 1.9,
        "saikou": 6.1,
        "heikin": 6.1,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 4.187
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 7.05,
        "heikin": 7.05,
        "boshuAvg30d": 65.3,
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
        "heikinAvg30d": 4.774
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 7.35,
        "heikin": 7.17,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 4.478
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 5.388
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6.35,
        "heikin": 6.35,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 4.878
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.24,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.07
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.887
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.02,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.961
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 8.93,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.346
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.55,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.803
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.97,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 3.999
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 2.507
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.57,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 2.709
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 8.79,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.982
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.55,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.526
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.57,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 6.3
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.97,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 6.335
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.27,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.434
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 8.6,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 6.62
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.02,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 6.057
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 5.742
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 8.07,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 5.994
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 7.75,
        "heikin": 7.75,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 5.805
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7.45,
        "heikin": 7.45,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.037
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7.2,
        "heikin": 7.07,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.779
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7.5,
        "heikin": 7.45,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.39
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 6.95,
        "heikin": 6.95,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 6.532
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8.05,
        "heikin": 7.59,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.417
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 7.53,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 5.498
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 5.95,
        "heikin": 5.95,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 4.716
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 6.1,
        "heikin": 5.02,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 3.902
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 4.95,
        "heikin": 4.95,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 5.156
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 4.05,
        "heikin": 4.02,
        "boshuAvg30d": 65.3,
        "heikinAvg30d": 4.314
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 3.5,
        "heikin": 3.5,
        "boshuAvg30d": 65.3,
        "heikinAvg30d": 4.113
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 3.25,
        "heikin": 3.25,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 2.837
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 100.508,
        "saikou": 3.61,
        "heikin": 2.67,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 2.896
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 100.508,
        "saikou": 2.99,
        "heikin": 2.6,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 2.854
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 102.495,
        "saikou": 3.7,
        "heikin": 2.94,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 2.881
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 102.449,
        "saikou": 3.92,
        "heikin": 2.68,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 2.59
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 102.449,
        "saikou": 2.99,
        "heikin": 2.45,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 2.936
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 102.449,
        "saikou": 7.8,
        "heikin": 4.45,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 3.412
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 114.362,
        "saikou": 7,
        "heikin": 3.53,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 3.663
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 114.362,
        "saikou": 6.72,
        "heikin": 3.46,
        "boshuAvg30d": 263.5,
        "heikinAvg30d": 3.9
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 3.95,
        "boshuAvg30d": 263.8,
        "heikinAvg30d": 3.389
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 114.362,
        "saikou": 5.9,
        "heikin": 2.84,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 2.961
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 114.362,
        "saikou": 5.9,
        "heikin": 2.51,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 2.977
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 114.362,
        "saikou": 6.5,
        "heikin": 2.93,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 2.78
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 2.66,
        "boshuAvg30d": 274.5,
        "heikinAvg30d": 2.979
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 3.36,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 3.496
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 114.362,
        "saikou": 7,
        "heikin": 2.7,
        "boshuAvg30d": 282.8,
        "heikinAvg30d": 3.731
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 2.9,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 3.702
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 114.362,
        "saikou": 6.5,
        "heikin": 3.35,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 3.831
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 114.362,
        "saikou": 6.5,
        "heikin": 3.42,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 4.282
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 2.9,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 4.099
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 114.362,
        "saikou": 4,
        "heikin": 2.75,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 4.372
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 112.377,
        "saikou": 8,
        "heikin": 3.82,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 4.295
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 112.377,
        "saikou": 8,
        "heikin": 3.86,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 4.172
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 114.362,
        "saikou": 8,
        "heikin": 3.94,
        "boshuAvg30d": 285.2,
        "heikinAvg30d": 4.03
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 114.362,
        "saikou": 9.99,
        "heikin": 3.87,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 3.574
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 112.364,
        "saikou": 5.29,
        "heikin": 2.81,
        "boshuAvg30d": 284.2,
        "heikinAvg30d": 3.396
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 114.362,
        "saikou": 9.99,
        "heikin": 3.86,
        "boshuAvg30d": 284.2,
        "heikinAvg30d": 3.521
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 114.362,
        "saikou": 8,
        "heikin": 4.59,
        "boshuAvg30d": 284.2,
        "heikinAvg30d": 4.063
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 114.362,
        "saikou": 8,
        "heikin": 4.61,
        "boshuAvg30d": 284.2,
        "heikinAvg30d": 5.462
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 112.492,
        "saikou": 9.99,
        "heikin": 4.82,
        "boshuAvg30d": 284.2,
        "heikinAvg30d": 5.639
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 112.492,
        "saikou": 9.99,
        "heikin": 4.82,
        "boshuAvg30d": 284.2,
        "heikinAvg30d": 5.695
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 110.809,
        "saikou": 9.99,
        "heikin": 4.88,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 5.338
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 110.809,
        "saikou": 7.45,
        "heikin": 4.71,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 5.397
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 116.852,
        "saikou": 10,
        "heikin": 4.8,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 4.632
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 114.362,
        "saikou": 8,
        "heikin": 4.65,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 4.565
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 114.362,
        "saikou": 8,
        "heikin": 4.33,
        "boshuAvg30d": 282.8,
        "heikinAvg30d": 4.84
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 4.45,
        "boshuAvg30d": 281.8,
        "heikinAvg30d": 5.168
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 4.23,
        "boshuAvg30d": 281.2,
        "heikinAvg30d": 5.237
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 4.47,
        "boshuAvg30d": 281.2,
        "heikinAvg30d": 5.618
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 4.18,
        "boshuAvg30d": 281.2,
        "heikinAvg30d": 5.76
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 66.937,
        "saikou": 7.4,
        "heikin": 4.45,
        "boshuAvg30d": 280.2,
        "heikinAvg30d": 5.793
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 112.377,
        "saikou": 7.4,
        "heikin": 4.24,
        "boshuAvg30d": 279.9,
        "heikinAvg30d": 5.603
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 112.377,
        "saikou": 7.4,
        "heikin": 3.9,
        "boshuAvg30d": 280.2,
        "heikinAvg30d": 3.998
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 112.422,
        "saikou": 7.4,
        "heikin": 3.72,
        "boshuAvg30d": 280.2,
        "heikinAvg30d": 3.806
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 4.12,
        "boshuAvg30d": 280.2,
        "heikinAvg30d": 3.771
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 114.362,
        "saikou": 7.4,
        "heikin": 3.82,
        "boshuAvg30d": 280.2,
        "heikinAvg30d": 3.862
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 108.889,
        "saikou": 3.94,
        "heikin": 2.63,
        "boshuAvg30d": 278.2,
        "heikinAvg30d": 3.689
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 105.003,
        "saikou": 7.4,
        "heikin": 2.94,
        "boshuAvg30d": 276.5,
        "heikinAvg30d": 3.153
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 103.005,
        "saikou": 3.53,
        "heikin": 2.51,
        "boshuAvg30d": 273.8,
        "heikinAvg30d": 3.065
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 166.01,
        "saikou": 2.29,
        "heikin": 1.9,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.095
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 166.01,
        "saikou": 2.8,
        "heikin": 1.89,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.994
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 166.01,
        "saikou": 3.27,
        "heikin": 1.9,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.875
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 169.62,
        "saikou": 3.9,
        "heikin": 1.91,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.661
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 169.62,
        "saikou": 2.29,
        "heikin": 1.81,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.701
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 195.479,
        "saikou": 6.6,
        "heikin": 6.32,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.956
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 156.884,
        "saikou": 2.29,
        "heikin": 1.77,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 2.151
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 156.884,
        "saikou": 2.29,
        "heikin": 1.76,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.519
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 156.884,
        "saikou": 2.29,
        "heikin": 1.71,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.325
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 156.884,
        "saikou": 2.29,
        "heikin": 1.79,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.673
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 155.264,
        "saikou": 2.29,
        "heikin": 1.8,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.947
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 155.264,
        "saikou": 2.29,
        "heikin": 1.79,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.895
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 152.394,
        "saikou": 2.29,
        "heikin": 1.98,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.921
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 185.826,
        "saikou": 7.93,
        "heikin": 4.15,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.075
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 235.826,
        "saikou": 7.3,
        "heikin": 4.9,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 3.542
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 245.097,
        "saikou": 8.69,
        "heikin": 5.38,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.289
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 245.097,
        "saikou": 7.23,
        "heikin": 4.6,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.817
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 129.969,
        "saikou": 2.66,
        "heikin": 2.21,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.184
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 172.748,
        "saikou": 2.29,
        "heikin": 1.67,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.733
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 173.218,
        "saikou": 2.4,
        "heikin": 1.65,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 2.591
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 177.176,
        "saikou": 1.99,
        "heikin": 1.31,
        "boshuAvg30d": 122.5,
        "heikinAvg30d": 2.596
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 160.648,
        "saikou": 2.29,
        "heikin": 1.44,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 2.26
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 160.648,
        "saikou": 2.29,
        "heikin": 1.42,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 2.336
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 241.872,
        "saikou": 2.29,
        "heikin": 1.19,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 2.152
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 258.164,
        "saikou": 2.29,
        "heikin": 1,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 1.836
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 160.435,
        "saikou": 2.29,
        "heikin": 1.09,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 1.94
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 160.435,
        "saikou": 2.29,
        "heikin": 1.24,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.144
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 170.033,
        "saikou": 2.29,
        "heikin": 1.25,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.273
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 160.435,
        "saikou": 2.29,
        "heikin": 1.46,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.318
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 199.999,
        "saikou": 2.29,
        "heikin": 1.54,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 2.588
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 265.99,
        "saikou": 2.29,
        "heikin": 1.32,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.019
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 185.481,
        "saikou": 2.29,
        "heikin": 1.75,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.606
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 184.331,
        "saikou": 3,
        "heikin": 1.96,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.857
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 160.465,
        "saikou": 7.22,
        "heikin": 3.66,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.225
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 160.465,
        "saikou": 5.91,
        "heikin": 3.29,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.231
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 160.465,
        "saikou": 7.36,
        "heikin": 3.48,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.27
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 161.345,
        "saikou": 8.27,
        "heikin": 3.99,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.519
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 161.345,
        "saikou": 8.27,
        "heikin": 3.65,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.355
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 162.965,
        "saikou": 8.27,
        "heikin": 3.84,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.107
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 164.955,
        "saikou": 7.36,
        "heikin": 3.28,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.006
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 188.821,
        "saikou": 9.38,
        "heikin": 3.56,
        "boshuAvg30d": 118.5,
        "heikinAvg30d": 4.056
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 188.821,
        "saikou": 9.17,
        "heikin": 3.44,
        "boshuAvg30d": 118.5,
        "heikinAvg30d": 3.919
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 188.821,
        "saikou": 8.82,
        "heikin": 3.24,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.468
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 188.821,
        "saikou": 7.43,
        "heikin": 2.98,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.052
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 188.821,
        "saikou": 2.29,
        "heikin": 1.79,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.108
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 188.821,
        "saikou": 2.29,
        "heikin": 1.73,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 2.825
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 188.821,
        "saikou": 2.29,
        "heikin": 1.93,
        "boshuAvg30d": 115.5,
        "heikinAvg30d": 2.78
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 217.732,
        "saikou": 3.55,
        "heikin": 1.68,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.278
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 97.343,
        "saikou": 1.6,
        "heikin": 1.17,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.854
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 97.343,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.774
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 97.343,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.74
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 0.6,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.753
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 0.6,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.789
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.788
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 0.68,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.836
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 70.783,
        "saikou": 1.6,
        "heikin": 1.04,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.811
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.841
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.868
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.881
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.899
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 85.326,
        "saikou": 2.99,
        "heikin": 1.83,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 1.069
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 3.99,
        "heikin": 1.94,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 1.095
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 4.99,
        "heikin": 2.13,
        "boshuAvg30d": 45.4,
        "heikinAvg30d": 1.078
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 73.783,
        "saikou": 2.6,
        "heikin": 1.68,
        "boshuAvg30d": 46.4,
        "heikinAvg30d": 1.053
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 85.326,
        "saikou": 4.99,
        "heikin": 2.12,
        "boshuAvg30d": 46.4,
        "heikinAvg30d": 1.117
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 99.326,
        "saikou": 2.99,
        "heikin": 1.76,
        "boshuAvg30d": 46.4,
        "heikinAvg30d": 1.031
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 78.326,
        "saikou": 2.85,
        "heikin": 1.67,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 1.013
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.5,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 1.028
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 116.826,
        "saikou": 1.6,
        "heikin": 1.41,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 0.976
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 116.826,
        "saikou": 1.6,
        "heikin": 1.41,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 0.992
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 114.843,
        "saikou": 1.6,
        "heikin": 1.5,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 1.021
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 114.843,
        "saikou": 1.6,
        "heikin": 1.5,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 0.993
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 171.843,
        "saikou": 1.6,
        "heikin": 0.84,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 1.006
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 171.843,
        "saikou": 1.6,
        "heikin": 0.84,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 1.016
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 173.826,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 0.989
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 173.826,
        "saikou": 1.6,
        "heikin": 0.77,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.962
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 139.826,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 0.974
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 139.826,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.97
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 116.326,
        "saikou": 1.6,
        "heikin": 1.46,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 1.085
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 101.326,
        "saikou": 1.6,
        "heikin": 1.46,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 1.088
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 53.326,
        "saikou": 6,
        "heikin": 2.07,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 1.218
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 3.55,
        "heikin": 2.06,
        "boshuAvg30d": 44.4,
        "heikinAvg30d": 1.327
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 65.326,
        "saikou": 3.85,
        "heikin": 1.99,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 1.351
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 49.343,
        "saikou": 3.49,
        "heikin": 2.16,
        "boshuAvg30d": 43.4,
        "heikinAvg30d": 1.314
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 10,
        "heikin": 3.74,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 1.372
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 10,
        "heikin": 3.73,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 1.324
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 1.287
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 1.332
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 1.243
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 63.343,
        "saikou": 1.6,
        "heikin": 1.55,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 1.306
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 110.343,
        "saikou": 1.7,
        "heikin": 1.64,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 1.103
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 110.343,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 1.052
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 140.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 0.968
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 164.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 0.919
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 164.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 0.96
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 164.326,
        "saikou": 1.6,
        "heikin": 0.6,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 0.963
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 209.769,
        "saikou": 7.96,
        "heikin": 5.38,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.707
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 212.665,
        "saikou": 7.78,
        "heikin": 5.04,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.482
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 218.643,
        "saikou": 7.76,
        "heikin": 5.33,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.455
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 224.592,
        "saikou": 7.73,
        "heikin": 5.29,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.424
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 224.305,
        "saikou": 7.79,
        "heikin": 5.34,
        "boshuAvg30d": 163.5,
        "heikinAvg30d": 3.419
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 223.542,
        "saikou": 8.23,
        "heikin": 5.62,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 3.651
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 248.252,
        "saikou": 8.69,
        "heikin": 5.89,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.459
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 248.29,
        "saikou": 8.72,
        "heikin": 5.51,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.594
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 255.092,
        "saikou": 8.69,
        "heikin": 5.48,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.668
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 257.068,
        "saikou": 8.44,
        "heikin": 5.37,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.736
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 255.179,
        "saikou": 8.69,
        "heikin": 5.55,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.896
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 255.092,
        "saikou": 9.05,
        "heikin": 5.76,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.951
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 251.792,
        "saikou": 9.38,
        "heikin": 5.92,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 4.229
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 165.792,
        "saikou": 9.3,
        "heikin": 3.47,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.508
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 151.743,
        "saikou": 10,
        "heikin": 2.94,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 4.645
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 149.753,
        "saikou": 10,
        "heikin": 2.93,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 4.583
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 161.746,
        "saikou": 9.44,
        "heikin": 3.36,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 4.511
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 179.761,
        "saikou": 10,
        "heikin": 4.45,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 4.506
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 242.371,
        "saikou": 9.23,
        "heikin": 5.84,
        "boshuAvg30d": 173.5,
        "heikinAvg30d": 4.188
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 238.271,
        "saikou": 7.59,
        "heikin": 4.74,
        "boshuAvg30d": 174.5,
        "heikinAvg30d": 4.261
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 217.424,
        "saikou": 6.64,
        "heikin": 4.25,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 4.51
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 149.456,
        "saikou": 6.36,
        "heikin": 2.88,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 3.903
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 183.644,
        "saikou": 7.14,
        "heikin": 3.95,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 3.461
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 132.749,
        "saikou": 6.12,
        "heikin": 3.33,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 3.173
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 219.179,
        "saikou": 5.88,
        "heikin": 2.48,
        "boshuAvg30d": 176.2,
        "heikinAvg30d": 3.145
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 215.379,
        "saikou": 5.88,
        "heikin": 2.46,
        "boshuAvg30d": 176.2,
        "heikinAvg30d": 3.121
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 148.726,
        "saikou": 6.76,
        "heikin": 3.17,
        "boshuAvg30d": 176.2,
        "heikinAvg30d": 3.532
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 116.61,
        "saikou": 5.23,
        "heikin": 1.21,
        "boshuAvg30d": 175.2,
        "heikinAvg30d": 4.265
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 231.774,
        "saikou": 6.72,
        "heikin": 4.14,
        "boshuAvg30d": 175.2,
        "heikinAvg30d": 4.156
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 246.712,
        "saikou": 7.4,
        "heikin": 4.7,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 4.879
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 250.712,
        "saikou": 8.42,
        "heikin": 5.51,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 5.151
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 233.73,
        "saikou": 10,
        "heikin": 6.54,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 5.598
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 188.244,
        "saikou": 10,
        "heikin": 5.74,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 5.685
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 141.404,
        "saikou": 10,
        "heikin": 4.74,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 6.084
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 145.467,
        "saikou": 10,
        "heikin": 4.03,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 6.125
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 104.879,
        "saikou": 9.69,
        "heikin": 3.83,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 5.989
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 100.35,
        "saikou": 9.5,
        "heikin": 3.77,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 6.153
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 101.75,
        "saikou": 7.65,
        "heikin": 3.4,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 6.019
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 97.791,
        "saikou": 7.66,
        "heikin": 3.3,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 6.043
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 124.521,
        "saikou": 7.9,
        "heikin": 3.06,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 5.775
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 137.728,
        "saikou": 7.44,
        "heikin": 2.93,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 5.588
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 126.732,
        "saikou": 6.87,
        "heikin": 2.27,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 5.594
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 134.347,
        "saikou": 6.81,
        "heikin": 2.18,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 5.583
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 145.69,
        "saikou": 7.6,
        "heikin": 2.87,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 5.452
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 195.763,
        "saikou": 10,
        "heikin": 5.82,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 5.034
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 186.753,
        "saikou": 8.82,
        "heikin": 4.94,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 4.482
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 219.729,
        "saikou": 9.22,
        "heikin": 5.84,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 4.341
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 216.779,
        "saikou": 7.9,
        "heikin": 5.04,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 3.861
      }
    ]
  }
};
