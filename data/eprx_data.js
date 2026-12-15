// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/16〜2026/12/15）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-16",
  "fetchedAt": "2026-12-16",
  "avgWindowLabel": "過去30日平均（2026/11/16〜2026/12/15）",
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
      "ouatsu": 1565.48,
      "saikou": 10,
      "heikin": 1.89,
      "boshuAvg30d": 1058.8,
      "heikinAvg30d": 2.249
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1346.155,
      "saikou": 10,
      "heikin": 2.62,
      "boshuAvg30d": 1058.8,
      "heikinAvg30d": 2.256
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1567.154,
      "saikou": 9.8,
      "heikin": 2.01,
      "boshuAvg30d": 1058.8,
      "heikinAvg30d": 2.166
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1723.922,
      "saikou": 9.91,
      "heikin": 2.27,
      "boshuAvg30d": 1057.8,
      "heikinAvg30d": 2.198
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1690.152,
      "saikou": 9.8,
      "heikin": 2.4,
      "boshuAvg30d": 1052.3,
      "heikinAvg30d": 2.175
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 982,
      "ouatsu": 1678.47,
      "saikou": 9.8,
      "heikin": 2.25,
      "boshuAvg30d": 1052.3,
      "heikinAvg30d": 2.341
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1815.117,
      "saikou": 9.91,
      "heikin": 2.67,
      "boshuAvg30d": 1065.6,
      "heikinAvg30d": 2.443
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1597.179,
      "saikou": 10,
      "heikin": 2.54,
      "boshuAvg30d": 1068.6,
      "heikinAvg30d": 2.493
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1782.723,
      "saikou": 10,
      "heikin": 2.62,
      "boshuAvg30d": 1069.1,
      "heikinAvg30d": 2.508
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 1795.579,
      "saikou": 10,
      "heikin": 2.07,
      "boshuAvg30d": 1071.1,
      "heikinAvg30d": 2.456
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 1653.286,
      "saikou": 9.91,
      "heikin": 2.36,
      "boshuAvg30d": 1071.1,
      "heikinAvg30d": 2.564
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1650.704,
      "saikou": 9.91,
      "heikin": 2.41,
      "boshuAvg30d": 1071.1,
      "heikinAvg30d": 2.576
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1675.931,
      "saikou": 9.8,
      "heikin": 2.09,
      "boshuAvg30d": 1131.1,
      "heikinAvg30d": 2.72
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 1731.557,
      "saikou": 9.91,
      "heikin": 2.58,
      "boshuAvg30d": 1155.1,
      "heikinAvg30d": 3.024
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 1724.431,
      "saikou": 10,
      "heikin": 2.46,
      "boshuAvg30d": 1175.3,
      "heikinAvg30d": 3.188
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 1678.32,
      "saikou": 9.91,
      "heikin": 2.68,
      "boshuAvg30d": 1189.8,
      "heikinAvg30d": 3.062
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 1623.543,
      "saikou": 10,
      "heikin": 2.38,
      "boshuAvg30d": 1189.8,
      "heikinAvg30d": 3.012
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1611.258,
      "saikou": 10,
      "heikin": 2.86,
      "boshuAvg30d": 1189.8,
      "heikinAvg30d": 2.993
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1030,
      "ouatsu": 1508.414,
      "saikou": 9.8,
      "heikin": 2.34,
      "boshuAvg30d": 1144.6,
      "heikinAvg30d": 2.906
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1035,
      "ouatsu": 1629.41,
      "saikou": 10,
      "heikin": 2.23,
      "boshuAvg30d": 1149.6,
      "heikinAvg30d": 2.977
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1041,
      "ouatsu": 1580.052,
      "saikou": 9.8,
      "heikin": 2.53,
      "boshuAvg30d": 1148.9,
      "heikinAvg30d": 3.009
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1042,
      "ouatsu": 1525.575,
      "saikou": 9.8,
      "heikin": 2.89,
      "boshuAvg30d": 1151.4,
      "heikinAvg30d": 2.955
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1038,
      "ouatsu": 1663.091,
      "saikou": 9.8,
      "heikin": 2.66,
      "boshuAvg30d": 1146.0,
      "heikinAvg30d": 2.889
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1038,
      "ouatsu": 1673.361,
      "saikou": 9.7,
      "heikin": 2.71,
      "boshuAvg30d": 1146.0,
      "heikinAvg30d": 2.882
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1027,
      "ouatsu": 1713.997,
      "saikou": 9.01,
      "heikin": 2.92,
      "boshuAvg30d": 1133.9,
      "heikinAvg30d": 2.62
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1027,
      "ouatsu": 1778.87,
      "saikou": 9.5,
      "heikin": 2.83,
      "boshuAvg30d": 1133.9,
      "heikinAvg30d": 2.676
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1027,
      "ouatsu": 1773.837,
      "saikou": 9.5,
      "heikin": 2.82,
      "boshuAvg30d": 1133.9,
      "heikinAvg30d": 2.841
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1021,
      "ouatsu": 1683.046,
      "saikou": 9.5,
      "heikin": 2.68,
      "boshuAvg30d": 1128.9,
      "heikinAvg30d": 3.041
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1020,
      "ouatsu": 1614.876,
      "saikou": 9.5,
      "heikin": 2.68,
      "boshuAvg30d": 1127.9,
      "heikinAvg30d": 3.006
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1016,
      "ouatsu": 1567.94,
      "saikou": 9.5,
      "heikin": 2.65,
      "boshuAvg30d": 1122.9,
      "heikinAvg30d": 3.154
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1087,
      "ouatsu": 1496.758,
      "saikou": 9.5,
      "heikin": 3.19,
      "boshuAvg30d": 1171.3,
      "heikinAvg30d": 3.147
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1088,
      "ouatsu": 1518.715,
      "saikou": 10,
      "heikin": 3.63,
      "boshuAvg30d": 1171.8,
      "heikinAvg30d": 3.347
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1089,
      "ouatsu": 1403.609,
      "saikou": 10,
      "heikin": 3.51,
      "boshuAvg30d": 1172.3,
      "heikinAvg30d": 3.49
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1085,
      "ouatsu": 1312.288,
      "saikou": 10,
      "heikin": 3.48,
      "boshuAvg30d": 1169.3,
      "heikinAvg30d": 3.561
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1083,
      "ouatsu": 1305.919,
      "saikou": 9.8,
      "heikin": 2.87,
      "boshuAvg30d": 1167.3,
      "heikinAvg30d": 3.627
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1078,
      "ouatsu": 1275.526,
      "saikou": 10,
      "heikin": 2.84,
      "boshuAvg30d": 1158.4,
      "heikinAvg30d": 3.565
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1249.059,
      "saikou": 9.5,
      "heikin": 2.84,
      "boshuAvg30d": 1154.4,
      "heikinAvg30d": 3.471
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1263.305,
      "saikou": 9.6,
      "heikin": 2.87,
      "boshuAvg30d": 1153.9,
      "heikinAvg30d": 3.38
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1340.25,
      "saikou": 9.91,
      "heikin": 2.81,
      "boshuAvg30d": 1154.4,
      "heikinAvg30d": 3.252
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1292.945,
      "saikou": 9.6,
      "heikin": 2.53,
      "boshuAvg30d": 1151.9,
      "heikinAvg30d": 3.148
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1402.314,
      "saikou": 10,
      "heikin": 2.93,
      "boshuAvg30d": 1146.9,
      "heikinAvg30d": 3.084
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1067,
      "ouatsu": 1429.625,
      "saikou": 10,
      "heikin": 2.46,
      "boshuAvg30d": 1146.4,
      "heikinAvg30d": 3.046
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 977,
      "ouatsu": 1659.132,
      "saikou": 10,
      "heikin": 3.01,
      "boshuAvg30d": 1059.8,
      "heikinAvg30d": 2.945
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 978,
      "ouatsu": 1628.684,
      "saikou": 9.5,
      "heikin": 3.16,
      "boshuAvg30d": 1061.8,
      "heikinAvg30d": 2.978
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 978,
      "ouatsu": 1698.648,
      "saikou": 10,
      "heikin": 3.05,
      "boshuAvg30d": 1061.3,
      "heikinAvg30d": 2.912
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 969,
      "ouatsu": 1746.865,
      "saikou": 10,
      "heikin": 2.28,
      "boshuAvg30d": 1053.3,
      "heikinAvg30d": 2.762
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 959,
      "ouatsu": 1717.819,
      "saikou": 10,
      "heikin": 2.53,
      "boshuAvg30d": 1044.3,
      "heikinAvg30d": 2.709
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 951,
      "ouatsu": 1632.525,
      "saikou": 10,
      "heikin": 2.54,
      "boshuAvg30d": 1036.3,
      "heikinAvg30d": 2.494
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
        "ouatsu": 36.808,
        "saikou": 10,
        "heikin": 8.27,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 4.932
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 84.548,
        "saikou": 10,
        "heikin": 9.34,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 5.374
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 97.958,
        "saikou": 9.8,
        "heikin": 8.66,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 5.105
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 126.548,
        "saikou": 9.91,
        "heikin": 9.23,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 5.598
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 100.808,
        "saikou": 9.8,
        "heikin": 8.11,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 5.542
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 100.958,
        "saikou": 9.8,
        "heikin": 8.78,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 5.774
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 129.548,
        "saikou": 9.91,
        "heikin": 9.5,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.119
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 98.048,
        "saikou": 10,
        "heikin": 8.25,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.036
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 131.538,
        "saikou": 10,
        "heikin": 9.46,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 6.746
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 100.948,
        "saikou": 10,
        "heikin": 8.4,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 6.511
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 131.538,
        "saikou": 9.91,
        "heikin": 9.47,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 6.776
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 131.538,
        "saikou": 9.91,
        "heikin": 9.43,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 6.337
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 98.598,
        "saikou": 9.8,
        "heikin": 8.56,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 6.428
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 128.538,
        "saikou": 9.91,
        "heikin": 9.28,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 6.613
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 100.458,
        "saikou": 10,
        "heikin": 8.35,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.691
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 124.638,
        "saikou": 9.91,
        "heikin": 9.4,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.901
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 97.158,
        "saikou": 10,
        "heikin": 8.27,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.513
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 122.548,
        "saikou": 10,
        "heikin": 9.57,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.823
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 96.068,
        "saikou": 9.8,
        "heikin": 8.67,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.007
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 98.978,
        "saikou": 10,
        "heikin": 8.19,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 5.751
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 70.918,
        "saikou": 9.8,
        "heikin": 8.63,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 5.825
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 96.018,
        "saikou": 9.8,
        "heikin": 8.32,
        "boshuAvg30d": 52.5,
        "heikinAvg30d": 5.908
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 70.918,
        "saikou": 9.8,
        "heikin": 8.77,
        "boshuAvg30d": 52.5,
        "heikinAvg30d": 6.073
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 84.693,
        "saikou": 9.7,
        "heikin": 8.59,
        "boshuAvg30d": 52.5,
        "heikinAvg30d": 6.176
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 67,
        "saikou": 7.96,
        "heikin": 7.65,
        "boshuAvg30d": 52.0,
        "heikinAvg30d": 4.499
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 155.5,
        "saikou": 9.5,
        "heikin": 3.54,
        "boshuAvg30d": 52.0,
        "heikinAvg30d": 4.908
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 96.5,
        "saikou": 9.5,
        "heikin": 8.5,
        "boshuAvg30d": 52.0,
        "heikinAvg30d": 5.629
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 76.468,
        "saikou": 9.5,
        "heikin": 8.57,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.176
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 99.418,
        "saikou": 9.5,
        "heikin": 8.23,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.291
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 78.44,
        "saikou": 9.5,
        "heikin": 8.45,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.399
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 100.44,
        "saikou": 9.5,
        "heikin": 8.4,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.872
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 83.408,
        "saikou": 9.8,
        "heikin": 8.74,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 7.257
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 107.548,
        "saikou": 9.8,
        "heikin": 8.11,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.821
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 103.708,
        "saikou": 9.8,
        "heikin": 8.47,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.822
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 107.068,
        "saikou": 9.8,
        "heikin": 8.68,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.581
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 103.418,
        "saikou": 10,
        "heikin": 8.86,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.809
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 101.548,
        "saikou": 9.5,
        "heikin": 8.83,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.036
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 103.418,
        "saikou": 9.6,
        "heikin": 8.76,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.816
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 129.718,
        "saikou": 9.91,
        "heikin": 9.6,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.709
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 103.418,
        "saikou": 9.6,
        "heikin": 8.7,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.301
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 126.718,
        "saikou": 9.91,
        "heikin": 8.67,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.812
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 99.418,
        "saikou": 9.7,
        "heikin": 8.82,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.992
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 129.718,
        "saikou": 9.91,
        "heikin": 9.5,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.151
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 104.968,
        "saikou": 9.5,
        "heikin": 8.66,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.601
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 133.168,
        "saikou": 10,
        "heikin": 9.5,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.491
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 106.868,
        "saikou": 9.5,
        "heikin": 8.47,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.158
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 133.168,
        "saikou": 10,
        "heikin": 9.54,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.514
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 133.168,
        "saikou": 10,
        "heikin": 9.28,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.025
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 101.31,
        "saikou": 2.4,
        "heikin": 1.87,
        "boshuAvg30d": 104.8,
        "heikinAvg30d": 4.57
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 94.536,
        "saikou": 2.38,
        "heikin": 2.04,
        "boshuAvg30d": 104.8,
        "heikinAvg30d": 4.868
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 92.636,
        "saikou": 2.32,
        "heikin": 2.24,
        "boshuAvg30d": 104.8,
        "heikinAvg30d": 5.161
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 94.596,
        "saikou": 2.37,
        "heikin": 2.13,
        "boshuAvg30d": 104.8,
        "heikinAvg30d": 5.007
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 92.6,
        "saikou": 2.53,
        "heikin": 2.22,
        "boshuAvg30d": 104.3,
        "heikinAvg30d": 4.572
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 92.6,
        "saikou": 2.43,
        "heikin": 2.16,
        "boshuAvg30d": 104.8,
        "heikinAvg30d": 4.595
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 93.096,
        "saikou": 3.95,
        "heikin": 2.14,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 4.069
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 92.6,
        "saikou": 2.48,
        "heikin": 2.4,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 3.792
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 96.694,
        "saikou": 2.4,
        "heikin": 2.16,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 4.005
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 94.948,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 4.227
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 97.598,
        "saikou": 3.99,
        "heikin": 2.52,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 3.973
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 98.222,
        "saikou": 2.15,
        "heikin": 1.9,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 3.826
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 136.494,
        "saikou": 2.56,
        "heikin": 2.25,
        "boshuAvg30d": 128.5,
        "heikinAvg30d": 3.887
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 134.994,
        "saikou": 3.92,
        "heikin": 3.16,
        "boshuAvg30d": 131.5,
        "heikinAvg30d": 3.817
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 148.964,
        "saikou": 4.61,
        "heikin": 3.36,
        "boshuAvg30d": 135.0,
        "heikinAvg30d": 4.217
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 143.668,
        "saikou": 4.62,
        "heikin": 3.41,
        "boshuAvg30d": 137.0,
        "heikinAvg30d": 4.295
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 145.168,
        "saikou": 4.63,
        "heikin": 3.38,
        "boshuAvg30d": 137.0,
        "heikinAvg30d": 4.316
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 143.668,
        "saikou": 3.08,
        "heikin": 2.73,
        "boshuAvg30d": 137.0,
        "heikinAvg30d": 4.54
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 125.16,
        "saikou": 2.84,
        "heikin": 2.18,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 4.395
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 125.16,
        "saikou": 2.98,
        "heikin": 2.34,
        "boshuAvg30d": 85.3,
        "heikinAvg30d": 4.48
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 121.205,
        "saikou": 7.46,
        "heikin": 4.25,
        "boshuAvg30d": 81.6,
        "heikinAvg30d": 4.941
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 87.885,
        "saikou": 8.58,
        "heikin": 4.87,
        "boshuAvg30d": 82.6,
        "heikinAvg30d": 4.892
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 91.53,
        "saikou": 8.89,
        "heikin": 5.09,
        "boshuAvg30d": 83.1,
        "heikinAvg30d": 5.078
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 89.88,
        "saikou": 8.89,
        "heikin": 5.19,
        "boshuAvg30d": 83.1,
        "heikinAvg30d": 5.118
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 77.214,
        "saikou": 9.01,
        "heikin": 6.28,
        "boshuAvg30d": 81.4,
        "heikinAvg30d": 5.366
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 77.214,
        "saikou": 8.95,
        "heikin": 6.06,
        "boshuAvg30d": 81.4,
        "heikinAvg30d": 5.243
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 79.21,
        "saikou": 7.99,
        "heikin": 5.61,
        "boshuAvg30d": 81.4,
        "heikinAvg30d": 4.882
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 82.82,
        "saikou": 4.31,
        "heikin": 3.02,
        "boshuAvg30d": 80.4,
        "heikinAvg30d": 4.98
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 84.62,
        "saikou": 5.36,
        "heikin": 3.08,
        "boshuAvg30d": 80.9,
        "heikinAvg30d": 4.83
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 124.56,
        "saikou": 4.18,
        "heikin": 2.33,
        "boshuAvg30d": 79.4,
        "heikinAvg30d": 3.915
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 126.36,
        "saikou": 3.66,
        "heikin": 2.85,
        "boshuAvg30d": 137.5,
        "heikinAvg30d": 3.62
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 126.396,
        "saikou": 8.77,
        "heikin": 7.3,
        "boshuAvg30d": 137.5,
        "heikinAvg30d": 3.467
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 124.596,
        "saikou": 9.54,
        "heikin": 6.73,
        "boshuAvg30d": 137.5,
        "heikinAvg30d": 3.466
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 85.463,
        "saikou": 9.54,
        "heikin": 6.46,
        "boshuAvg30d": 137.0,
        "heikinAvg30d": 3.116
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 91.009,
        "saikou": 9.54,
        "heikin": 6.61,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 3.353
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 87.263,
        "saikou": 9.54,
        "heikin": 6.56,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.065
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 94.624,
        "saikou": 7.62,
        "heikin": 4.88,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 3.089
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 92.128,
        "saikou": 8.9,
        "heikin": 4.32,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 2.971
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 94.444,
        "saikou": 5.61,
        "heikin": 3.13,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 3.071
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 94.624,
        "saikou": 5.65,
        "heikin": 3.11,
        "boshuAvg30d": 133.0,
        "heikinAvg30d": 3.136
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 118.413,
        "saikou": 5.62,
        "heikin": 3.36,
        "boshuAvg30d": 132.5,
        "heikinAvg30d": 3.219
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 132.829,
        "saikou": 5.08,
        "heikin": 2.59,
        "boshuAvg30d": 133.0,
        "heikinAvg30d": 3.36
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 136.964,
        "saikou": 4.61,
        "heikin": 2.67,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 2.627
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 110.968,
        "saikou": 9.37,
        "heikin": 7.27,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 3.033
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 110.968,
        "saikou": 5.62,
        "heikin": 4.39,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 3.162
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 109.068,
        "saikou": 2.84,
        "heikin": 2.31,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 4.031
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 103.718,
        "saikou": 2.76,
        "heikin": 2.19,
        "boshuAvg30d": 44.4,
        "heikinAvg30d": 4.323
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 105.768,
        "saikou": 2.09,
        "heikin": 1.72,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 5.203
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 341.761,
        "saikou": 1.25,
        "heikin": 0.63,
        "boshuAvg30d": 178.4,
        "heikinAvg30d": 0.997
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 292.928,
        "saikou": 1.24,
        "heikin": 0.75,
        "boshuAvg30d": 178.4,
        "heikinAvg30d": 0.999
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 407.656,
        "saikou": 1.26,
        "heikin": 0.4,
        "boshuAvg30d": 178.4,
        "heikinAvg30d": 0.94
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 490.933,
        "saikou": 1.55,
        "heikin": 0.84,
        "boshuAvg30d": 177.9,
        "heikinAvg30d": 0.876
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 603.204,
        "saikou": 1.48,
        "heikin": 0.82,
        "boshuAvg30d": 176.4,
        "heikinAvg30d": 0.81
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 569.791,
        "saikou": 1.48,
        "heikin": 0.84,
        "boshuAvg30d": 175.9,
        "heikinAvg30d": 0.949
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 581.962,
        "saikou": 1.39,
        "heikin": 0.78,
        "boshuAvg30d": 173.5,
        "heikinAvg30d": 0.921
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 462.406,
        "saikou": 1.74,
        "heikin": 1.16,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 1.027
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 566.906,
        "saikou": 1.4,
        "heikin": 0.81,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 0.927
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 588.794,
        "saikou": 1.55,
        "heikin": 0.54,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 1.031
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 385.031,
        "saikou": 1.17,
        "heikin": 0.57,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 1.043
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 412.122,
        "saikou": 1.25,
        "heikin": 0.6,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 1.054
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 395.155,
        "saikou": 0.54,
        "heikin": 0.38,
        "boshuAvg30d": 197.0,
        "heikinAvg30d": 1.48
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 372.742,
        "saikou": 1.09,
        "heikin": 0.63,
        "boshuAvg30d": 205.0,
        "heikinAvg30d": 1.924
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 339.829,
        "saikou": 1.47,
        "heikin": 0.9,
        "boshuAvg30d": 210.2,
        "heikinAvg30d": 2.079
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 321.39,
        "saikou": 1.21,
        "heikin": 0.86,
        "boshuAvg30d": 214.7,
        "heikinAvg30d": 1.978
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 348.662,
        "saikou": 1.21,
        "heikin": 0.73,
        "boshuAvg30d": 214.7,
        "heikinAvg30d": 1.57
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 381.747,
        "saikou": 1.2,
        "heikin": 0.77,
        "boshuAvg30d": 214.7,
        "heikinAvg30d": 1.979
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 365.464,
        "saikou": 1.69,
        "heikin": 0.76,
        "boshuAvg30d": 205.2,
        "heikinAvg30d": 1.608
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 389.02,
        "saikou": 1.96,
        "heikin": 1.07,
        "boshuAvg30d": 205.2,
        "heikinAvg30d": 1.451
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 407.889,
        "saikou": 2.27,
        "heikin": 1.21,
        "boshuAvg30d": 205.2,
        "heikinAvg30d": 1.315
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 386.373,
        "saikou": 2.21,
        "heikin": 0.94,
        "boshuAvg30d": 204.7,
        "heikinAvg30d": 1.406
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 450.072,
        "saikou": 1.27,
        "heikin": 0.71,
        "boshuAvg30d": 200.8,
        "heikinAvg30d": 1.452
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 434.858,
        "saikou": 2.47,
        "heikin": 0.86,
        "boshuAvg30d": 201.3,
        "heikinAvg30d": 1.575
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 614.726,
        "saikou": 1.65,
        "heikin": 1.16,
        "boshuAvg30d": 200.3,
        "heikinAvg30d": 1.047
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 607.939,
        "saikou": 1.65,
        "heikin": 1.16,
        "boshuAvg30d": 200.3,
        "heikinAvg30d": 1.003
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 633.766,
        "saikou": 1.49,
        "heikin": 1.01,
        "boshuAvg30d": 200.3,
        "heikinAvg30d": 1.491
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 504.646,
        "saikou": 1.41,
        "heikin": 0.97,
        "boshuAvg30d": 199.8,
        "heikinAvg30d": 1.426
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 454.266,
        "saikou": 1.09,
        "heikin": 0.76,
        "boshuAvg30d": 199.3,
        "heikinAvg30d": 1.267
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 456.555,
        "saikou": 1.01,
        "heikin": 0.78,
        "boshuAvg30d": 199.3,
        "heikinAvg30d": 1.501
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 468.102,
        "saikou": 0.66,
        "heikin": 0.37,
        "boshuAvg30d": 198.2,
        "heikinAvg30d": 1.371
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 453.729,
        "saikou": 1.81,
        "heikin": 0.94,
        "boshuAvg30d": 198.2,
        "heikinAvg30d": 1.384
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 425.508,
        "saikou": 2.59,
        "heikin": 0.77,
        "boshuAvg30d": 198.2,
        "heikinAvg30d": 1.395
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 406.637,
        "saikou": 9.23,
        "heikin": 1.47,
        "boshuAvg30d": 198.2,
        "heikinAvg30d": 1.472
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 322.016,
        "saikou": 2.58,
        "heikin": 1.52,
        "boshuAvg30d": 198.2,
        "heikinAvg30d": 1.443
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 324.138,
        "saikou": 2.59,
        "heikin": 1.12,
        "boshuAvg30d": 194.3,
        "heikinAvg30d": 1.427
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 351.812,
        "saikou": 2.04,
        "heikin": 0.89,
        "boshuAvg30d": 195.3,
        "heikinAvg30d": 1.189
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 361.433,
        "saikou": 1.82,
        "heikin": 0.78,
        "boshuAvg30d": 195.3,
        "heikinAvg30d": 1.214
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 371.301,
        "saikou": 1.37,
        "heikin": 0.71,
        "boshuAvg30d": 195.3,
        "heikinAvg30d": 1.178
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 352.063,
        "saikou": 1.51,
        "heikin": 0.75,
        "boshuAvg30d": 194.8,
        "heikinAvg30d": 1.055
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 321.896,
        "saikou": 1.11,
        "heikin": 0.59,
        "boshuAvg30d": 194.3,
        "heikinAvg30d": 1.072
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 329.516,
        "saikou": 1.13,
        "heikin": 0.55,
        "boshuAvg30d": 194.3,
        "heikinAvg30d": 1.111
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 327.412,
        "saikou": 0.73,
        "heikin": 0.51,
        "boshuAvg30d": 193.3,
        "heikinAvg30d": 0.958
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 343.15,
        "saikou": 1.65,
        "heikin": 0.96,
        "boshuAvg30d": 193.3,
        "heikinAvg30d": 1.105
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 342.97,
        "saikou": 1.02,
        "heikin": 0.49,
        "boshuAvg30d": 193.3,
        "heikinAvg30d": 1.09
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 425.741,
        "saikou": 0.79,
        "heikin": 0.42,
        "boshuAvg30d": 191.3,
        "heikinAvg30d": 1.186
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 385.416,
        "saikou": 2.9,
        "heikin": 0.78,
        "boshuAvg30d": 189.3,
        "heikinAvg30d": 1.302
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 316.96,
        "saikou": 1.96,
        "heikin": 0.85,
        "boshuAvg30d": 188.3,
        "heikinAvg30d": 1.254
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 433.057,
        "saikou": 3.01,
        "heikin": 1.17,
        "boshuAvg30d": 87.3,
        "heikinAvg30d": 1.902
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 326.56,
        "saikou": 4.33,
        "heikin": 0.93,
        "boshuAvg30d": 87.3,
        "heikinAvg30d": 1.663
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 403.615,
        "saikou": 5.58,
        "heikin": 0.9,
        "boshuAvg30d": 87.3,
        "heikinAvg30d": 1.718
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 401.222,
        "saikou": 2.22,
        "heikin": 0.65,
        "boshuAvg30d": 86.8,
        "heikinAvg30d": 1.736
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 304.819,
        "saikou": 4.33,
        "heikin": 1.13,
        "boshuAvg30d": 86.3,
        "heikinAvg30d": 1.767
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 326.26,
        "saikou": 4.33,
        "heikin": 1.06,
        "boshuAvg30d": 85.8,
        "heikinAvg30d": 1.784
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 361.718,
        "saikou": 4.33,
        "heikin": 1.08,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 1.761
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 322.793,
        "saikou": 5.1,
        "heikin": 1.16,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 1.753
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 341.9,
        "saikou": 4.58,
        "heikin": 0.97,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 1.689
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 314.134,
        "saikou": 4.33,
        "heikin": 0.96,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 1.691
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 390.361,
        "saikou": 2.05,
        "heikin": 0.6,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 1.614
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 348.79,
        "saikou": 1.98,
        "heikin": 0.73,
        "boshuAvg30d": 84.3,
        "heikinAvg30d": 1.653
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 411.052,
        "saikou": 3.4,
        "heikin": 1,
        "boshuAvg30d": 94.3,
        "heikinAvg30d": 1.885
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 443.442,
        "saikou": 1.98,
        "heikin": 1.35,
        "boshuAvg30d": 98.8,
        "heikinAvg30d": 2.191
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 440.468,
        "saikou": 2.43,
        "heikin": 1.7,
        "boshuAvg30d": 101.8,
        "heikinAvg30d": 2.345
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 439.178,
        "saikou": 2.15,
        "heikin": 1.63,
        "boshuAvg30d": 103.8,
        "heikinAvg30d": 2.251
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 423.176,
        "saikou": 1.86,
        "heikin": 1.59,
        "boshuAvg30d": 103.8,
        "heikinAvg30d": 2.267
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 427.155,
        "saikou": 5.11,
        "heikin": 1.75,
        "boshuAvg30d": 103.8,
        "heikinAvg30d": 2.368
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 390.365,
        "saikou": 3.33,
        "heikin": 1.46,
        "boshuAvg30d": 108.8,
        "heikinAvg30d": 2.218
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 418.353,
        "saikou": 3.1,
        "heikin": 1.2,
        "boshuAvg30d": 108.8,
        "heikinAvg30d": 3.233
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 360.196,
        "saikou": 5.2,
        "heikin": 2.03,
        "boshuAvg30d": 109.3,
        "heikinAvg30d": 3.531
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 333.5,
        "saikou": 6.48,
        "heikin": 2.33,
        "boshuAvg30d": 108.8,
        "heikinAvg30d": 3.46
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 391.094,
        "saikou": 3.2,
        "heikin": 1.84,
        "boshuAvg30d": 108.3,
        "heikinAvg30d": 3.176
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 402.278,
        "saikou": 3.27,
        "heikin": 1.84,
        "boshuAvg30d": 107.3,
        "heikinAvg30d": 3.354
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 296.976,
        "saikou": 3.89,
        "heikin": 2.54,
        "boshuAvg30d": 103.3,
        "heikinAvg30d": 3.585
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 307.35,
        "saikou": 3.79,
        "heikin": 2.38,
        "boshuAvg30d": 103.3,
        "heikinAvg30d": 3.556
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 275.823,
        "saikou": 3.8,
        "heikin": 1.84,
        "boshuAvg30d": 103.3,
        "heikinAvg30d": 2.603
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 331.954,
        "saikou": 5.48,
        "heikin": 2.15,
        "boshuAvg30d": 102.8,
        "heikinAvg30d": 2.606
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 349.455,
        "saikou": 3.56,
        "heikin": 2.12,
        "boshuAvg30d": 102.8,
        "heikinAvg30d": 2.743
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 347.496,
        "saikou": 7.59,
        "heikin": 1.85,
        "boshuAvg30d": 102.8,
        "heikinAvg30d": 2.84
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 317.451,
        "saikou": 5.48,
        "heikin": 1.89,
        "boshuAvg30d": 101.3,
        "heikinAvg30d": 2.906
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 374.977,
        "saikou": 6.09,
        "heikin": 1.77,
        "boshuAvg30d": 101.3,
        "heikinAvg30d": 2.796
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 335.127,
        "saikou": 5.48,
        "heikin": 1.97,
        "boshuAvg30d": 101.3,
        "heikinAvg30d": 2.935
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 334.468,
        "saikou": 5.48,
        "heikin": 1.99,
        "boshuAvg30d": 100.3,
        "heikinAvg30d": 3.507
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 342.068,
        "saikou": 5.48,
        "heikin": 2,
        "boshuAvg30d": 100.3,
        "heikinAvg30d": 3.465
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 332.677,
        "saikou": 5.48,
        "heikin": 1.76,
        "boshuAvg30d": 99.8,
        "heikinAvg30d": 2.87
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 347.978,
        "saikou": 5,
        "heikin": 1.91,
        "boshuAvg30d": 98.3,
        "heikinAvg30d": 3.193
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 351.959,
        "saikou": 5.37,
        "heikin": 1.93,
        "boshuAvg30d": 97.8,
        "heikinAvg30d": 3.147
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 393.654,
        "saikou": 4.98,
        "heikin": 1.44,
        "boshuAvg30d": 98.3,
        "heikinAvg30d": 2.362
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 387.698,
        "saikou": 5.04,
        "heikin": 1.56,
        "boshuAvg30d": 98.3,
        "heikinAvg30d": 2.369
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 381.746,
        "saikou": 5.01,
        "heikin": 1.54,
        "boshuAvg30d": 98.3,
        "heikinAvg30d": 2.26
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 383.646,
        "saikou": 4.98,
        "heikin": 1.48,
        "boshuAvg30d": 98.3,
        "heikinAvg30d": 2.149
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 389.944,
        "saikou": 4.98,
        "heikin": 1.44,
        "boshuAvg30d": 99.8,
        "heikinAvg30d": 2.066
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 345.703,
        "saikou": 4.98,
        "heikin": 1.41,
        "boshuAvg30d": 99.8,
        "heikinAvg30d": 2.333
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 358.9,
        "saikou": 4.98,
        "heikin": 1.5,
        "boshuAvg30d": 99.8,
        "heikinAvg30d": 2.307
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 374.991,
        "saikou": 3.66,
        "heikin": 1.57,
        "boshuAvg30d": 98.3,
        "heikinAvg30d": 2.087
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 408.143,
        "saikou": 2.3,
        "heikin": 0.95,
        "boshuAvg30d": 96.8,
        "heikinAvg30d": 2.078
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 408.796,
        "saikou": 3.33,
        "heikin": 1.06,
        "boshuAvg30d": 93.8,
        "heikinAvg30d": 1.893
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 34.9,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.218
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 8.25,
        "heikin": 8.25,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 3.456
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 3.141
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.013
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 8.25,
        "boshuAvg30d": 59.5,
        "heikinAvg30d": 3.817
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.261
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 5.897
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.53,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 5.585
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 3.3,
        "heikin": 3.3,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.37
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.755
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.328
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.563
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.5,
        "heikinAvg30d": 5.205
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.5,
        "heikinAvg30d": 5.016
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.618
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 4.763
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 6.125
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 5.3
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.753
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.821
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.83
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.357
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.784
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.047
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 3.867
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 4.359
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.957
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 6.67
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 7.129
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 7.221
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.4,
        "heikin": 8.84,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 7.131
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 8.85,
        "heikin": 8.24,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 7.16
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 6.674,
        "saikou": 9.9,
        "heikin": 8.77,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.581
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 9.44,
        "saikou": 9.45,
        "heikin": 8.81,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 5.814
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 8.2,
        "heikin": 8.05,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.198
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 7.75,
        "heikin": 7.75,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.162
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7.45,
        "heikin": 7.45,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.697
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 5.36,
        "saikou": 7.29,
        "heikin": 6.95,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.757
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7.4,
        "heikin": 7.4,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.298
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 7.25,
        "heikin": 7.1,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.647
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8.05,
        "heikin": 7.59,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.08
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 6.65,
        "heikin": 5.63,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 5.339
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 5.148
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 36.898,
        "saikou": 7.92,
        "heikin": 7.92,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 4.199
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 36.898,
        "saikou": 7.29,
        "heikin": 7.16,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 5.715
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.5,
        "heikinAvg30d": 5.536
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.5,
        "heikinAvg30d": 5.524
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 36.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 64.5,
        "heikinAvg30d": 3.681
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 204.218,
        "saikou": 2.93,
        "heikin": 1.15,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 3.185
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 135.309,
        "saikou": 8.39,
        "heikin": 3.47,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 2.798
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 149.18,
        "saikou": 3.73,
        "heikin": 1.51,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 3.021
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 180.972,
        "saikou": 3.55,
        "heikin": 1.36,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 2.796
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 159.14,
        "saikou": 8.39,
        "heikin": 3.59,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 3.28
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 161.01,
        "saikou": 8.3,
        "heikin": 2.88,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 3.856
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 188.943,
        "saikou": 7.7,
        "heikin": 2.92,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 4.151
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 174.883,
        "saikou": 8.3,
        "heikin": 3.48,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 4.211
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 174.883,
        "saikou": 7.9,
        "heikin": 2.93,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 3.897
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 207.803,
        "saikou": 6.28,
        "heikin": 1.57,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 3.441
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 192.627,
        "saikou": 2.4,
        "heikin": 1.22,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 3.312
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 212.241,
        "saikou": 2.94,
        "heikin": 1.39,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 3.33
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 214.111,
        "saikou": 3,
        "heikin": 1.3,
        "boshuAvg30d": 271.5,
        "heikinAvg30d": 3.763
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 233.719,
        "saikou": 2.5,
        "heikin": 1.21,
        "boshuAvg30d": 275.5,
        "heikinAvg30d": 4.007
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 190.16,
        "saikou": 2.5,
        "heikin": 1.45,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 4.596
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 131.324,
        "saikou": 2.5,
        "heikin": 2.42,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 4.474
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 116.324,
        "saikou": 2.88,
        "heikin": 2.43,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 4.704
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 129.346,
        "saikou": 4.26,
        "heikin": 2.79,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 5.102
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 129.346,
        "saikou": 2.74,
        "heikin": 2.24,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 4.991
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 164.634,
        "saikou": 3.1,
        "heikin": 1.85,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 5.104
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 184.199,
        "saikou": 3.68,
        "heikin": 1.55,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 5.028
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 227.756,
        "saikou": 6.23,
        "heikin": 3.74,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 4.803
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 277.624,
        "saikou": 4.07,
        "heikin": 3.49,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 4.642
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 277.624,
        "saikou": 4.19,
        "heikin": 3.55,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 4.244
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 268.245,
        "saikou": 6.71,
        "heikin": 5.07,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 3.729
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 270.243,
        "saikou": 6.66,
        "heikin": 5.01,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 3.924
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 275.684,
        "saikou": 4.07,
        "heikin": 3.64,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 4.697
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 228.349,
        "saikou": 3.73,
        "heikin": 3.7,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 5.954
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 224.726,
        "saikou": 3.64,
        "heikin": 3.62,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 6.359
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 143.062,
        "saikou": 7.5,
        "heikin": 4.91,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 6.35
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 76.133,
        "saikou": 8.5,
        "heikin": 7.42,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 5.897
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 76.133,
        "saikou": 8.5,
        "heikin": 7.13,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 5.989
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 76.133,
        "saikou": 8.5,
        "heikin": 6.17,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 4.912
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 76.133,
        "saikou": 8.5,
        "heikin": 5.88,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 4.653
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 76.133,
        "saikou": 8.5,
        "heikin": 6.08,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 5.193
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 76.133,
        "saikou": 8.5,
        "heikin": 6.54,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 5.277
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 74.173,
        "saikou": 8.5,
        "heikin": 6.64,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 5.518
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 74.173,
        "saikou": 8.5,
        "heikin": 6.81,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 5.815
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 76.133,
        "saikou": 8.5,
        "heikin": 6.17,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 6.057
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 76.133,
        "saikou": 8.5,
        "heikin": 6.73,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 5.68
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 74.148,
        "saikou": 8.5,
        "heikin": 6.73,
        "boshuAvg30d": 276.5,
        "heikinAvg30d": 5.876
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 125.363,
        "saikou": 4.99,
        "heikin": 3.33,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 4.573
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 146.96,
        "saikou": 5.98,
        "heikin": 2.95,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 4.493
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 186.182,
        "saikou": 5.98,
        "heikin": 2.27,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 4.572
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 229.741,
        "saikou": 4.99,
        "heikin": 1.7,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 4.722
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 232.231,
        "saikou": 10,
        "heikin": 1.34,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 4.594
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 229.741,
        "saikou": 2.95,
        "heikin": 1.2,
        "boshuAvg30d": 273.5,
        "heikinAvg30d": 4.102
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 121.56,
        "saikou": 2.04,
        "heikin": 1.98,
        "boshuAvg30d": 271.0,
        "heikinAvg30d": 3.534
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 101.729,
        "saikou": 2.29,
        "heikin": 1.47,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.29
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 101.729,
        "saikou": 3.9,
        "heikin": 2.19,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.161
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 101.729,
        "saikou": 3.9,
        "heikin": 2.03,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.119
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 105.339,
        "saikou": 3.9,
        "heikin": 1.73,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.906
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 103.439,
        "saikou": 2.46,
        "heikin": 0.7,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.963
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 103.439,
        "saikou": 1.55,
        "heikin": 0.71,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.289
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 100.727,
        "saikou": 2.29,
        "heikin": 1.73,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 2.631
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 100.727,
        "saikou": 2.29,
        "heikin": 1.89,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.109
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 115.572,
        "saikou": 1.34,
        "heikin": 0.98,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.912
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 129.835,
        "saikou": 1.28,
        "heikin": 0.5,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.213
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 98.827,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.505
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 100.724,
        "saikou": 2.29,
        "heikin": 1.86,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.523
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 99.754,
        "saikou": 2.69,
        "heikin": 1.93,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.561
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 99.754,
        "saikou": 2.69,
        "heikin": 1.84,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.8
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 99.754,
        "saikou": 2.29,
        "heikin": 2.29,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 4.215
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 99.754,
        "saikou": 2.29,
        "heikin": 2.29,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 3.841
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 99.754,
        "saikou": 2.29,
        "heikin": 2.29,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 4.134
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 97.857,
        "saikou": 3.9,
        "heikin": 2.34,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 3.43
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 93.964,
        "saikou": 3.9,
        "heikin": 2.16,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.191
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 144.872,
        "saikou": 2.32,
        "heikin": 1.24,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 2.905
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 93.964,
        "saikou": 2.29,
        "heikin": 2.15,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 2.913
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 47.294,
        "saikou": 2.29,
        "heikin": 1.9,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 2.644
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 50.89,
        "saikou": 2.29,
        "heikin": 2.18,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 2.705
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 72.957,
        "saikou": 2.29,
        "heikin": 1.71,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 2.536
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 83.602,
        "saikou": 2.29,
        "heikin": 1.49,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.28
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 53.506,
        "saikou": 2.29,
        "heikin": 2.29,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.244
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 68.095,
        "saikou": 2.29,
        "heikin": 1.98,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.51
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 106.276,
        "saikou": 2.29,
        "heikin": 1.21,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.657
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 97.02,
        "saikou": 2.29,
        "heikin": 1.31,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 2.708
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 124.556,
        "saikou": 3.9,
        "heikin": 1.41,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.016
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 95.957,
        "saikou": 3.9,
        "heikin": 2.21,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 3.621
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 97.857,
        "saikou": 3.9,
        "heikin": 2.82,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.141
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 97.857,
        "saikou": 5.4,
        "heikin": 3.04,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.384
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 73.991,
        "saikou": 5.5,
        "heikin": 3.3,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.731
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 89.858,
        "saikou": 4.8,
        "heikin": 2.74,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.952
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 103.825,
        "saikou": 3.5,
        "heikin": 2.29,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.796
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 106.605,
        "saikou": 5.3,
        "heikin": 2.51,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 5.061
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 106.605,
        "saikou": 5.9,
        "heikin": 2.25,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.779
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 106.605,
        "saikou": 4.28,
        "heikin": 2.54,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.583
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 108.595,
        "saikou": 4.28,
        "heikin": 2.56,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.315
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 143.477,
        "saikou": 3.9,
        "heikin": 2.29,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 4.562
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 132.461,
        "saikou": 3.9,
        "heikin": 2.63,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 4.476
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 194.196,
        "saikou": 1.54,
        "heikin": 0.7,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 3.944
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 178.329,
        "saikou": 1.33,
        "heikin": 0.66,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 3.415
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 151.635,
        "saikou": 1.5,
        "heikin": 0.62,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 3.504
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 124.248,
        "saikou": 1.3,
        "heikin": 0.7,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 3.147
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 85.913,
        "saikou": 2.29,
        "heikin": 1.89,
        "boshuAvg30d": 115.3,
        "heikinAvg30d": 3.145
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 124.281,
        "saikou": 3.28,
        "heikin": 1.84,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.461
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 115.343,
        "saikou": 1.7,
        "heikin": 0.9,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.878
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 110.343,
        "saikou": 1.08,
        "heikin": 0.52,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.802
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 110.343,
        "saikou": 1.08,
        "heikin": 0.52,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.794
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 112.326,
        "saikou": 1.08,
        "heikin": 0.52,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.787
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 1.17,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.819
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 1.17,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.811
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 109.326,
        "saikou": 1.7,
        "heikin": 0.99,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.817
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 97.783,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.772
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 109.326,
        "saikou": 1.7,
        "heikin": 1.16,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.823
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 109.326,
        "saikou": 1.7,
        "heikin": 1.2,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.839
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 109.326,
        "saikou": 1.7,
        "heikin": 0.92,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.856
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 95.326,
        "saikou": 1.7,
        "heikin": 1.17,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.863
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 72.326,
        "saikou": 1.73,
        "heikin": 1.57,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 0.966
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 72.326,
        "saikou": 2.55,
        "heikin": 1.77,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 0.992
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 78.326,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 0.981
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 78.326,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 0.956
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 64.326,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 0.993
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 64.326,
        "saikou": 2.95,
        "heikin": 1.93,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 0.918
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 64.326,
        "saikou": 2.04,
        "heikin": 1.61,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 0.914
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 68.326,
        "saikou": 2.15,
        "heikin": 1.55,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 0.894
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 117.826,
        "saikou": 1.9,
        "heikin": 1.09,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 0.845
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 130.826,
        "saikou": 1.75,
        "heikin": 1.32,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 0.896
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.22,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 0.906
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.19,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 0.883
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.14,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 0.906
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.08,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 0.924
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 0.97,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 0.89
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 0.97,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 0.844
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 82.326,
        "saikou": 1.7,
        "heikin": 1.41,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 0.868
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 65.326,
        "saikou": 2.35,
        "heikin": 1.5,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 0.906
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 62.426,
        "saikou": 2.5,
        "heikin": 1.81,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 1.028
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 62.426,
        "saikou": 2.19,
        "heikin": 1.73,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 1.014
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 62.426,
        "saikou": 3.5,
        "heikin": 2.04,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 1.12
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 62.426,
        "saikou": 3.69,
        "heikin": 2.09,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 1.121
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 62.426,
        "saikou": 4.93,
        "heikin": 2.14,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 1.181
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 60.443,
        "saikou": 4.88,
        "heikin": 2.15,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.136
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 62.343,
        "saikou": 4.48,
        "heikin": 2.26,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 1.148
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 76.343,
        "saikou": 4.03,
        "heikin": 2.06,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 1.125
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 76.343,
        "saikou": 5.04,
        "heikin": 2.21,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 1.08
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 76.343,
        "saikou": 4.48,
        "heikin": 2.1,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 1.118
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 76.343,
        "saikou": 3.1,
        "heikin": 1.83,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 1.065
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 76.343,
        "saikou": 4.47,
        "heikin": 1.89,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 1.131
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 110.343,
        "saikou": 1.55,
        "heikin": 0.62,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 1.077
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 110.343,
        "saikou": 1.08,
        "heikin": 0.58,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 1.042
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 0.94,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.994
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 141.326,
        "saikou": 1.7,
        "heikin": 0.8,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.973
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 141.326,
        "saikou": 1.7,
        "heikin": 0.79,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 1.006
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 164.826,
        "saikou": 1.7,
        "heikin": 0.93,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.966
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 196.354,
        "saikou": 6.67,
        "heikin": 4.32,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.539
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 198.302,
        "saikou": 6.76,
        "heikin": 4.38,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.578
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 202.137,
        "saikou": 6.76,
        "heikin": 4.39,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.577
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 208.088,
        "saikou": 6.75,
        "heikin": 4.37,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.526
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 209.918,
        "saikou": 6.62,
        "heikin": 4.25,
        "boshuAvg30d": 164.5,
        "heikinAvg30d": 3.268
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 208.188,
        "saikou": 6.88,
        "heikin": 4.36,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.517
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 245.899,
        "saikou": 7.04,
        "heikin": 4.49,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.253
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 244.041,
        "saikou": 6.88,
        "heikin": 4.38,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.277
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 242.006,
        "saikou": 7.13,
        "heikin": 4.55,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.32
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 245.893,
        "saikou": 7.14,
        "heikin": 4.56,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.608
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 244.08,
        "saikou": 7.48,
        "heikin": 4.78,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.785
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 247.843,
        "saikou": 7.8,
        "heikin": 5.01,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 4.011
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 244.543,
        "saikou": 8.23,
        "heikin": 5.23,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.274
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 242.144,
        "saikou": 9.19,
        "heikin": 5.81,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 4.603
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 322.574,
        "saikou": 9.74,
        "heikin": 4.18,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.493
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 336.144,
        "saikou": 9.15,
        "heikin": 3.89,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 4.323
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 325.077,
        "saikou": 9.15,
        "heikin": 3.91,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 4.422
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 240.713,
        "saikou": 9.37,
        "heikin": 5.86,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 4.298
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 239.823,
        "saikou": 8.24,
        "heikin": 5.17,
        "boshuAvg30d": 174.5,
        "heikinAvg30d": 4.185
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 216.169,
        "saikou": 7.69,
        "heikin": 4.86,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 4.159
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 219.957,
        "saikou": 7.33,
        "heikin": 4.82,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 4.419
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 212.025,
        "saikou": 7,
        "heikin": 4.67,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 3.987
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 198.222,
        "saikou": 6.68,
        "heikin": 4.45,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 3.606
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 178.33,
        "saikou": 6.28,
        "heikin": 4.23,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 3.187
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 173.493,
        "saikou": 5.33,
        "heikin": 3.69,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 3.147
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 174.377,
        "saikou": 5.75,
        "heikin": 3.78,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 3.223
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 210.035,
        "saikou": 6.75,
        "heikin": 4.22,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 3.785
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 217.809,
        "saikou": 7.16,
        "heikin": 6.53,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 4.24
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 219.147,
        "saikou": 7.54,
        "heikin": 4.8,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 4.328
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 224.047,
        "saikou": 8.12,
        "heikin": 5.16,
        "boshuAvg30d": 174.0,
        "heikinAvg30d": 4.874
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 245.991,
        "saikou": 9.31,
        "heikin": 6.42,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 4.881
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 239.891,
        "saikou": 10,
        "heikin": 6.44,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 5.453
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 167.74,
        "saikou": 10,
        "heikin": 5.63,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 5.607
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 160.022,
        "saikou": 10,
        "heikin": 5.39,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 6.157
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 211.443,
        "saikou": 8.83,
        "heikin": 1.84,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 6.422
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 183.731,
        "saikou": 10,
        "heikin": 1.81,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 6.283
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 106.078,
        "saikou": 7.7,
        "heikin": 2.8,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 6.471
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 91.886,
        "saikou": 7.43,
        "heikin": 3.42,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 6.212
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 88.154,
        "saikou": 7.44,
        "heikin": 3.29,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 6.309
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 90.173,
        "saikou": 7.37,
        "heikin": 2.59,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 6.166
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 155.675,
        "saikou": 10,
        "heikin": 4.7,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.745
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 146.151,
        "saikou": 10,
        "heikin": 4.69,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.809
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 219.697,
        "saikou": 10,
        "heikin": 6.45,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 5.662
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 212.143,
        "saikou": 9.49,
        "heikin": 6.11,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 5.342
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 222.042,
        "saikou": 8.65,
        "heikin": 5.48,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 4.838
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 228.494,
        "saikou": 7.92,
        "heikin": 5.02,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.364
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 226.496,
        "saikou": 7.85,
        "heikin": 4.97,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 4.022
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 220.268,
        "saikou": 7.38,
        "heikin": 4.73,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 3.649
      }
    ]
  }
};
