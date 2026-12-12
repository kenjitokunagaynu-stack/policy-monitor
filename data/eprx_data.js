// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/13〜2026/12/12）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-13",
  "fetchedAt": "2026-12-12",
  "avgWindowLabel": "過去30日平均（2026/11/13〜2026/12/12）",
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
      "ouatsu": 1401.442,
      "saikou": 10,
      "heikin": 2.72,
      "boshuAvg30d": 1083.2,
      "heikinAvg30d": 2.263
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1451.006,
      "saikou": 10,
      "heikin": 3.01,
      "boshuAvg30d": 1083.2,
      "heikinAvg30d": 2.265
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1397.128,
      "saikou": 10,
      "heikin": 2.88,
      "boshuAvg30d": 1083.2,
      "heikinAvg30d": 2.17
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1449.94,
      "saikou": 9.91,
      "heikin": 3.08,
      "boshuAvg30d": 1082.2,
      "heikinAvg30d": 2.202
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1401.73,
      "saikou": 10,
      "heikin": 2.77,
      "boshuAvg30d": 1076.6,
      "heikinAvg30d": 2.193
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 982,
      "ouatsu": 1387.583,
      "saikou": 10,
      "heikin": 3.04,
      "boshuAvg30d": 1076.6,
      "heikinAvg30d": 2.342
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1632.228,
      "saikou": 10,
      "heikin": 3.4,
      "boshuAvg30d": 1090.4,
      "heikinAvg30d": 2.426
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1596.65,
      "saikou": 9.7,
      "heikin": 3.25,
      "boshuAvg30d": 1093.6,
      "heikinAvg30d": 2.473
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1633.506,
      "saikou": 10,
      "heikin": 3.27,
      "boshuAvg30d": 1094.0,
      "heikinAvg30d": 2.496
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 1576.741,
      "saikou": 10,
      "heikin": 3.08,
      "boshuAvg30d": 1096.0,
      "heikinAvg30d": 2.47
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 1645.233,
      "saikou": 9.91,
      "heikin": 3.41,
      "boshuAvg30d": 1096.0,
      "heikinAvg30d": 2.584
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1625.68,
      "saikou": 10,
      "heikin": 3.27,
      "boshuAvg30d": 1096.0,
      "heikinAvg30d": 2.571
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1469.182,
      "saikou": 10,
      "heikin": 3.21,
      "boshuAvg30d": 1155.8,
      "heikinAvg30d": 2.751
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 1521.653,
      "saikou": 9.91,
      "heikin": 3.44,
      "boshuAvg30d": 1180.0,
      "heikinAvg30d": 3.088
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 1610.308,
      "saikou": 10,
      "heikin": 3.45,
      "boshuAvg30d": 1199.4,
      "heikinAvg30d": 3.21
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 1560.583,
      "saikou": 9.91,
      "heikin": 3.31,
      "boshuAvg30d": 1214.0,
      "heikinAvg30d": 3.109
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 1471.076,
      "saikou": 10,
      "heikin": 2.97,
      "boshuAvg30d": 1214.0,
      "heikinAvg30d": 3.05
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1600.51,
      "saikou": 10,
      "heikin": 2.64,
      "boshuAvg30d": 1214.0,
      "heikinAvg30d": 3.037
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1116,
      "ouatsu": 1571.06,
      "saikou": 10,
      "heikin": 2.55,
      "boshuAvg30d": 1165.9,
      "heikinAvg30d": 2.94
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1121,
      "ouatsu": 1595.5,
      "saikou": 9.99,
      "heikin": 2.72,
      "boshuAvg30d": 1170.9,
      "heikinAvg30d": 3.044
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1041,
      "ouatsu": 1559.964,
      "saikou": 10,
      "heikin": 2.58,
      "boshuAvg30d": 1172.8,
      "heikinAvg30d": 3.095
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1042,
      "ouatsu": 1576.854,
      "saikou": 10,
      "heikin": 2.28,
      "boshuAvg30d": 1175.6,
      "heikinAvg30d": 3.034
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1038,
      "ouatsu": 1553.093,
      "saikou": 10,
      "heikin": 2.38,
      "boshuAvg30d": 1170.1,
      "heikinAvg30d": 2.984
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1038,
      "ouatsu": 1597.086,
      "saikou": 9.99,
      "heikin": 2.38,
      "boshuAvg30d": 1170.1,
      "heikinAvg30d": 2.99
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1027,
      "ouatsu": 1516.333,
      "saikou": 9.99,
      "heikin": 2.74,
      "boshuAvg30d": 1157.1,
      "heikinAvg30d": 2.69
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1027,
      "ouatsu": 1579.978,
      "saikou": 10,
      "heikin": 2.56,
      "boshuAvg30d": 1157.1,
      "heikinAvg30d": 2.763
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1027,
      "ouatsu": 1741.779,
      "saikou": 9.99,
      "heikin": 2.82,
      "boshuAvg30d": 1157.1,
      "heikinAvg30d": 2.857
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1021,
      "ouatsu": 1844.761,
      "saikou": 9.99,
      "heikin": 3.09,
      "boshuAvg30d": 1152.3,
      "heikinAvg30d": 3.0
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1020,
      "ouatsu": 1770.991,
      "saikou": 9.99,
      "heikin": 3.3,
      "boshuAvg30d": 1151.3,
      "heikinAvg30d": 3.015
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1016,
      "ouatsu": 1856.861,
      "saikou": 9.99,
      "heikin": 3.44,
      "boshuAvg30d": 1146.1,
      "heikinAvg30d": 3.167
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1087,
      "ouatsu": 1895.069,
      "saikou": 9.99,
      "heikin": 3.24,
      "boshuAvg30d": 1194.6,
      "heikinAvg30d": 3.201
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1088,
      "ouatsu": 1996.914,
      "saikou": 9.99,
      "heikin": 3.14,
      "boshuAvg30d": 1195.0,
      "heikinAvg30d": 3.419
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1089,
      "ouatsu": 2006.915,
      "saikou": 9.91,
      "heikin": 3.26,
      "boshuAvg30d": 1195.4,
      "heikinAvg30d": 3.574
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1085,
      "ouatsu": 2013.345,
      "saikou": 10,
      "heikin": 2.85,
      "boshuAvg30d": 1192.6,
      "heikinAvg30d": 3.671
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1083,
      "ouatsu": 2045.264,
      "saikou": 9.8,
      "heikin": 2.82,
      "boshuAvg30d": 1190.6,
      "heikinAvg30d": 3.749
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1078,
      "ouatsu": 1778.295,
      "saikou": 10,
      "heikin": 3.18,
      "boshuAvg30d": 1181.7,
      "heikinAvg30d": 3.671
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1780.814,
      "saikou": 9.5,
      "heikin": 2.82,
      "boshuAvg30d": 1177.7,
      "heikinAvg30d": 3.576
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1711.637,
      "saikou": 9.7,
      "heikin": 3.26,
      "boshuAvg30d": 1177.3,
      "heikinAvg30d": 3.428
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1861.826,
      "saikou": 9.8,
      "heikin": 2.77,
      "boshuAvg30d": 1177.7,
      "heikinAvg30d": 3.33
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1722.069,
      "saikou": 10,
      "heikin": 3.29,
      "boshuAvg30d": 1175.3,
      "heikinAvg30d": 3.192
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1850.345,
      "saikou": 9.8,
      "heikin": 2.86,
      "boshuAvg30d": 1169.9,
      "heikinAvg30d": 3.161
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1067,
      "ouatsu": 1698.043,
      "saikou": 9.8,
      "heikin": 2.99,
      "boshuAvg30d": 1169.5,
      "heikinAvg30d": 3.122
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 977,
      "ouatsu": 1915.658,
      "saikou": 9.5,
      "heikin": 2.64,
      "boshuAvg30d": 1083.0,
      "heikinAvg30d": 3.035
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 978,
      "ouatsu": 1766.649,
      "saikou": 9.2,
      "heikin": 2.97,
      "boshuAvg30d": 1085.2,
      "heikinAvg30d": 3.008
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 978,
      "ouatsu": 1802.625,
      "saikou": 9.99,
      "heikin": 3.08,
      "boshuAvg30d": 1084.6,
      "heikinAvg30d": 2.942
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 969,
      "ouatsu": 1657.01,
      "saikou": 9,
      "heikin": 2.51,
      "boshuAvg30d": 1076.8,
      "heikinAvg30d": 2.836
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 959,
      "ouatsu": 1624.262,
      "saikou": 9.5,
      "heikin": 2.23,
      "boshuAvg30d": 1068.0,
      "heikinAvg30d": 2.8
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 951,
      "ouatsu": 1551.243,
      "saikou": 9.91,
      "heikin": 2.53,
      "boshuAvg30d": 1060.0,
      "heikinAvg30d": 2.554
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
        "ouatsu": 62.808,
        "saikou": 10,
        "heikin": 8.22,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 4.393
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 105.247,
        "saikou": 10,
        "heikin": 9.26,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 4.683
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 62.808,
        "saikou": 10,
        "heikin": 8.9,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 4.444
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 103.259,
        "saikou": 9.91,
        "heikin": 9.22,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 4.905
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 107.808,
        "saikou": 10,
        "heikin": 8.21,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 4.951
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 107.808,
        "saikou": 10,
        "heikin": 8.94,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 5.101
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 152.247,
        "saikou": 10,
        "heikin": 9.49,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 5.513
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 105.908,
        "saikou": 9.7,
        "heikin": 8.24,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 5.65
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 152.247,
        "saikou": 10,
        "heikin": 9.42,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 6.298
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 109.798,
        "saikou": 10,
        "heikin": 8.57,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 5.946
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 152.247,
        "saikou": 9.91,
        "heikin": 9.49,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 6.252
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 152.247,
        "saikou": 10,
        "heikin": 9.45,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 5.649
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 104.808,
        "saikou": 9.7,
        "heikin": 8.97,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 5.929
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 149.247,
        "saikou": 9.91,
        "heikin": 9.3,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 6.186
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 106.798,
        "saikou": 10,
        "heikin": 8.66,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.143
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 147.347,
        "saikou": 9.91,
        "heikin": 9.47,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.353
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 104.808,
        "saikou": 10,
        "heikin": 8.43,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 5.977
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 188.808,
        "saikou": 10,
        "heikin": 3.54,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 5.404
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 188.808,
        "saikou": 10,
        "heikin": 3.67,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 5.501
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 186.818,
        "saikou": 9.8,
        "heikin": 3.58,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 5.405
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 188.808,
        "saikou": 10,
        "heikin": 3.51,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 5.464
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 188.808,
        "saikou": 10,
        "heikin": 3.36,
        "boshuAvg30d": 52.8,
        "heikinAvg30d": 5.453
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 186.908,
        "saikou": 10,
        "heikin": 3.51,
        "boshuAvg30d": 52.8,
        "heikinAvg30d": 5.764
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 184.85,
        "saikou": 9.8,
        "heikin": 3.36,
        "boshuAvg30d": 52.8,
        "heikinAvg30d": 5.857
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 139,
        "saikou": 8.5,
        "heikin": 2.72,
        "boshuAvg30d": 52.2,
        "heikinAvg30d": 4.318
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 184.958,
        "saikou": 10,
        "heikin": 2.92,
        "boshuAvg30d": 52.2,
        "heikinAvg30d": 4.719
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 182.968,
        "saikou": 9.2,
        "heikin": 2.95,
        "boshuAvg30d": 52.2,
        "heikinAvg30d": 5.334
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 182.968,
        "saikou": 8.9,
        "heikin": 3.28,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 5.753
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 98.968,
        "saikou": 8.7,
        "heikin": 8.46,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 4.789
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 100.958,
        "saikou": 8.7,
        "heikin": 8.2,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 4.919
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 102.908,
        "saikou": 9.7,
        "heikin": 8.61,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 5.343
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 105.908,
        "saikou": 9.7,
        "heikin": 8.78,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.901
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 147.714,
        "saikou": 9.91,
        "heikin": 9.47,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.612
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 149.614,
        "saikou": 10,
        "heikin": 9.56,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.531
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 107.808,
        "saikou": 9.8,
        "heikin": 8.89,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.274
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 152.008,
        "saikou": 10,
        "heikin": 9.63,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.482
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 105.818,
        "saikou": 9.5,
        "heikin": 8.7,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.652
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 105.818,
        "saikou": 9.7,
        "heikin": 8.71,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.291
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 105.818,
        "saikou": 9.8,
        "heikin": 8.99,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.199
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 103.918,
        "saikou": 9.7,
        "heikin": 8.92,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.76
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 102.818,
        "saikou": 9.8,
        "heikin": 7.34,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.534
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 60.818,
        "saikou": 9.8,
        "heikin": 8.88,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.582
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 105.818,
        "saikou": 9.5,
        "heikin": 8.78,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.913
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 101.9,
        "saikou": 9.2,
        "heikin": 8.85,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 6.382
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 101.968,
        "saikou": 9.4,
        "heikin": 8.64,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.043
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 101.968,
        "saikou": 9,
        "heikin": 8.47,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 5.835
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 100,
        "saikou": 9.5,
        "heikin": 8.97,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.133
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 152.218,
        "saikou": 9.91,
        "heikin": 9.3,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 5.535
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 70.376,
        "saikou": 6.33,
        "heikin": 4.07,
        "boshuAvg30d": 105.2,
        "heikinAvg30d": 4.694
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 77.245,
        "saikou": 6.47,
        "heikin": 3.71,
        "boshuAvg30d": 105.2,
        "heikinAvg30d": 5.028
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 64.545,
        "saikou": 6.4,
        "heikin": 4.78,
        "boshuAvg30d": 105.2,
        "heikinAvg30d": 5.372
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 70.335,
        "saikou": 6.4,
        "heikin": 4.32,
        "boshuAvg30d": 105.2,
        "heikinAvg30d": 5.177
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 70.436,
        "saikou": 6.4,
        "heikin": 4.52,
        "boshuAvg30d": 104.8,
        "heikinAvg30d": 4.805
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 94.632,
        "saikou": 8.02,
        "heikin": 5.23,
        "boshuAvg30d": 105.2,
        "heikinAvg30d": 4.712
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 70.896,
        "saikou": 7.83,
        "heikin": 4.87,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 4.218
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 72.299,
        "saikou": 7.32,
        "heikin": 4.75,
        "boshuAvg30d": 122.0,
        "heikinAvg30d": 3.897
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 76.394,
        "saikou": 7.83,
        "heikin": 5.69,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 4.01
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 76.394,
        "saikou": 7.82,
        "heikin": 6.01,
        "boshuAvg30d": 122.0,
        "heikinAvg30d": 4.202
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 86.594,
        "saikou": 7.21,
        "heikin": 5.49,
        "boshuAvg30d": 122.0,
        "heikinAvg30d": 3.977
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 86.679,
        "saikou": 7.3,
        "heikin": 5.34,
        "boshuAvg30d": 122.0,
        "heikinAvg30d": 3.868
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 124.329,
        "saikou": 10,
        "heikin": 4.03,
        "boshuAvg30d": 129.0,
        "heikinAvg30d": 3.964
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 133.468,
        "saikou": 6.64,
        "heikin": 3.61,
        "boshuAvg30d": 132.0,
        "heikinAvg30d": 3.902
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 136.964,
        "saikou": 7.83,
        "heikin": 4.59,
        "boshuAvg30d": 135.6,
        "heikinAvg30d": 4.381
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 134.468,
        "saikou": 7.7,
        "heikin": 4.66,
        "boshuAvg30d": 137.6,
        "heikinAvg30d": 4.526
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 135.164,
        "saikou": 7.88,
        "heikin": 4.31,
        "boshuAvg30d": 137.6,
        "heikinAvg30d": 4.464
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 135.464,
        "saikou": 7.92,
        "heikin": 4.77,
        "boshuAvg30d": 137.6,
        "heikinAvg30d": 4.668
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 141,
        "ouatsu": 111.004,
        "saikou": 6.4,
        "heikin": 3.54,
        "boshuAvg30d": 82.1,
        "heikinAvg30d": 4.403
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 142,
        "ouatsu": 112.723,
        "saikou": 6.4,
        "heikin": 3.56,
        "boshuAvg30d": 83.1,
        "heikinAvg30d": 4.528
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 107.145,
        "saikou": 6.47,
        "heikin": 3.87,
        "boshuAvg30d": 82.3,
        "heikinAvg30d": 4.952
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 77.655,
        "saikou": 6.51,
        "heikin": 3.86,
        "boshuAvg30d": 83.3,
        "heikinAvg30d": 4.998
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 81.706,
        "saikou": 6.51,
        "heikin": 3.77,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 5.213
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 79.906,
        "saikou": 6.51,
        "heikin": 4.11,
        "boshuAvg30d": 83.7,
        "heikinAvg30d": 5.178
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 75.914,
        "saikou": 6.51,
        "heikin": 4.11,
        "boshuAvg30d": 81.9,
        "heikinAvg30d": 5.44
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 79.56,
        "saikou": 6.51,
        "heikin": 4.01,
        "boshuAvg30d": 81.9,
        "heikinAvg30d": 5.324
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 81.46,
        "saikou": 6.47,
        "heikin": 3.87,
        "boshuAvg30d": 81.9,
        "heikinAvg30d": 4.831
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 83.456,
        "saikou": 6.47,
        "heikin": 3.96,
        "boshuAvg30d": 80.9,
        "heikinAvg30d": 4.932
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 83.456,
        "saikou": 6.4,
        "heikin": 3.88,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 4.796
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 109.204,
        "saikou": 6.44,
        "heikin": 3.83,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 3.848
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 137.16,
        "saikou": 7.31,
        "heikin": 5.03,
        "boshuAvg30d": 137.8,
        "heikinAvg30d": 3.551
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 137.196,
        "saikou": 5.72,
        "heikin": 3.32,
        "boshuAvg30d": 137.8,
        "heikinAvg30d": 3.61
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 111.2,
        "saikou": 4.11,
        "heikin": 2.11,
        "boshuAvg30d": 137.8,
        "heikinAvg30d": 3.587
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 79.96,
        "saikou": 3.99,
        "heikin": 2,
        "boshuAvg30d": 137.4,
        "heikinAvg30d": 3.241
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 83.26,
        "saikou": 3.93,
        "heikin": 1.96,
        "boshuAvg30d": 136.4,
        "heikinAvg30d": 3.594
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 79.764,
        "saikou": 2.79,
        "heikin": 1.7,
        "boshuAvg30d": 134.4,
        "heikinAvg30d": 3.174
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 81.574,
        "saikou": 4.11,
        "heikin": 2.29,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.093
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 76.309,
        "saikou": 3.95,
        "heikin": 2.08,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 2.981
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 79.263,
        "saikou": 2.79,
        "heikin": 1.7,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.097
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 81.228,
        "saikou": 10,
        "heikin": 1.98,
        "boshuAvg30d": 133.4,
        "heikinAvg30d": 3.163
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 109.009,
        "saikou": 2.79,
        "heikin": 1.85,
        "boshuAvg30d": 133.0,
        "heikinAvg30d": 3.346
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 109.009,
        "saikou": 3.93,
        "heikin": 2.1,
        "boshuAvg30d": 133.4,
        "heikinAvg30d": 3.385
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 112.964,
        "saikou": 3.95,
        "heikin": 2.06,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 2.711
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 112.964,
        "saikou": 3.93,
        "heikin": 1.98,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 3.185
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 122.498,
        "saikou": 4.07,
        "heikin": 2.95,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 3.276
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 122.498,
        "saikou": 4.11,
        "heikin": 2.68,
        "boshuAvg30d": 46.3,
        "heikinAvg30d": 4.234
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 100.298,
        "saikou": 4.22,
        "heikin": 2.84,
        "boshuAvg30d": 44.9,
        "heikinAvg30d": 4.516
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 98.798,
        "saikou": 4.34,
        "heikin": 3.07,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 5.379
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 386.051,
        "saikou": 2.53,
        "heikin": 1.29,
        "boshuAvg30d": 185.7,
        "heikinAvg30d": 1.065
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 402.556,
        "saikou": 2.5,
        "heikin": 1.24,
        "boshuAvg30d": 185.7,
        "heikinAvg30d": 1.059
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 404.475,
        "saikou": 2.33,
        "heikin": 1.2,
        "boshuAvg30d": 185.7,
        "heikinAvg30d": 1.003
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 411.096,
        "saikou": 2.38,
        "heikin": 1.2,
        "boshuAvg30d": 185.3,
        "heikinAvg30d": 0.932
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 404.195,
        "saikou": 2.11,
        "heikin": 1.07,
        "boshuAvg30d": 183.7,
        "heikinAvg30d": 0.88
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 351.437,
        "saikou": 1.89,
        "heikin": 0.95,
        "boshuAvg30d": 183.3,
        "heikinAvg30d": 1.008
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 435.539,
        "saikou": 1.82,
        "heikin": 0.78,
        "boshuAvg30d": 181.3,
        "heikinAvg30d": 0.988
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 442.483,
        "saikou": 1.1,
        "heikin": 0.6,
        "boshuAvg30d": 183.3,
        "heikinAvg30d": 1.093
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 416.874,
        "saikou": 0.53,
        "heikin": 0.35,
        "boshuAvg30d": 183.3,
        "heikinAvg30d": 1.005
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 420.988,
        "saikou": 0.4,
        "heikin": 0.34,
        "boshuAvg30d": 184.3,
        "heikinAvg30d": 1.176
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 426.821,
        "saikou": 0.65,
        "heikin": 0.37,
        "boshuAvg30d": 184.3,
        "heikinAvg30d": 1.193
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 410.583,
        "saikou": 0.68,
        "heikin": 0.36,
        "boshuAvg30d": 184.3,
        "heikinAvg30d": 1.223
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 272.452,
        "saikou": 1.14,
        "heikin": 0.65,
        "boshuAvg30d": 204.7,
        "heikinAvg30d": 1.683
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 274.449,
        "saikou": 1,
        "heikin": 0.56,
        "boshuAvg30d": 212.7,
        "heikinAvg30d": 2.131
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 411.42,
        "saikou": 1.99,
        "heikin": 1.03,
        "boshuAvg30d": 217.1,
        "heikinAvg30d": 2.297
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 411.908,
        "saikou": 1.27,
        "heikin": 0.89,
        "boshuAvg30d": 221.7,
        "heikinAvg30d": 2.114
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 430.614,
        "saikou": 1.4,
        "heikin": 0.64,
        "boshuAvg30d": 221.7,
        "heikinAvg30d": 1.729
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 397.272,
        "saikou": 1.61,
        "heikin": 0.89,
        "boshuAvg30d": 221.7,
        "heikinAvg30d": 2.225
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 451.197,
        "saikou": 2.08,
        "heikin": 0.92,
        "boshuAvg30d": 212.1,
        "heikinAvg30d": 1.867
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 436.767,
        "saikou": 3.15,
        "heikin": 1.28,
        "boshuAvg30d": 212.1,
        "heikinAvg30d": 1.68
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 457.893,
        "saikou": 0.95,
        "heikin": 0.59,
        "boshuAvg30d": 212.1,
        "heikinAvg30d": 1.567
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 469.711,
        "saikou": 1.33,
        "heikin": 0.9,
        "boshuAvg30d": 211.7,
        "heikinAvg30d": 1.633
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 467.177,
        "saikou": 1.1,
        "heikin": 0.7,
        "boshuAvg30d": 208.0,
        "heikinAvg30d": 1.689
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 516.793,
        "saikou": 1.78,
        "heikin": 0.61,
        "boshuAvg30d": 208.4,
        "heikinAvg30d": 1.739
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 515.985,
        "saikou": 1.35,
        "heikin": 0.79,
        "boshuAvg30d": 207.2,
        "heikinAvg30d": 1.193
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 559.187,
        "saikou": 1.38,
        "heikin": 0.88,
        "boshuAvg30d": 207.2,
        "heikinAvg30d": 1.171
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 648.677,
        "saikou": 0.91,
        "heikin": 0.56,
        "boshuAvg30d": 207.2,
        "heikinAvg30d": 1.555
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 737.713,
        "saikou": 2.24,
        "heikin": 0.49,
        "boshuAvg30d": 206.8,
        "heikinAvg30d": 1.444
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 760.956,
        "saikou": 0.86,
        "heikin": 0.46,
        "boshuAvg30d": 206.2,
        "heikinAvg30d": 1.385
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 792.579,
        "saikou": 0.42,
        "heikin": 0.36,
        "boshuAvg30d": 206.2,
        "heikinAvg30d": 1.651
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 826.731,
        "saikou": 0.54,
        "heikin": 0.38,
        "boshuAvg30d": 204.9,
        "heikinAvg30d": 1.666
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 826.243,
        "saikou": 1.58,
        "heikin": 0.48,
        "boshuAvg30d": 204.9,
        "heikinAvg30d": 1.602
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 790.621,
        "saikou": 1.67,
        "heikin": 0.76,
        "boshuAvg30d": 204.9,
        "heikinAvg30d": 1.578
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 727.349,
        "saikou": 2.15,
        "heikin": 0.99,
        "boshuAvg30d": 204.9,
        "heikinAvg30d": 1.659
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 703.035,
        "saikou": 2.17,
        "heikin": 0.88,
        "boshuAvg30d": 204.9,
        "heikinAvg30d": 1.67
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 580.647,
        "saikou": 1.93,
        "heikin": 0.6,
        "boshuAvg30d": 201.1,
        "heikinAvg30d": 1.67
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 515.918,
        "saikou": 1.26,
        "heikin": 0.66,
        "boshuAvg30d": 202.3,
        "heikinAvg30d": 1.348
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 521.663,
        "saikou": 1.25,
        "heikin": 0.67,
        "boshuAvg30d": 202.3,
        "heikinAvg30d": 1.334
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 535.005,
        "saikou": 2.14,
        "heikin": 0.9,
        "boshuAvg30d": 202.3,
        "heikinAvg30d": 1.302
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 534.977,
        "saikou": 1.74,
        "heikin": 0.78,
        "boshuAvg30d": 201.9,
        "heikinAvg30d": 1.201
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 542.744,
        "saikou": 1.95,
        "heikin": 0.78,
        "boshuAvg30d": 201.3,
        "heikinAvg30d": 1.244
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 546.718,
        "saikou": 1.1,
        "heikin": 0.6,
        "boshuAvg30d": 201.3,
        "heikinAvg30d": 1.365
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 574.575,
        "saikou": 1.31,
        "heikin": 0.64,
        "boshuAvg30d": 200.3,
        "heikinAvg30d": 1.174
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 473.198,
        "saikou": 1.65,
        "heikin": 0.62,
        "boshuAvg30d": 200.3,
        "heikinAvg30d": 1.211
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 527.425,
        "saikou": 0.98,
        "heikin": 0.53,
        "boshuAvg30d": 200.3,
        "heikinAvg30d": 1.224
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 388.768,
        "saikou": 2.2,
        "heikin": 0.61,
        "boshuAvg30d": 198.3,
        "heikinAvg30d": 1.401
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 375.637,
        "saikou": 2.27,
        "heikin": 0.45,
        "boshuAvg30d": 196.3,
        "heikinAvg30d": 1.513
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 301.322,
        "saikou": 2.26,
        "heikin": 1.23,
        "boshuAvg30d": 195.3,
        "heikinAvg30d": 1.412
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 211.335,
        "saikou": 7.47,
        "heikin": 2.18,
        "boshuAvg30d": 104.6,
        "heikinAvg30d": 1.992
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 188.481,
        "saikou": 7.47,
        "heikin": 2.53,
        "boshuAvg30d": 104.6,
        "heikinAvg30d": 1.793
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 202.022,
        "saikou": 7.47,
        "heikin": 2.67,
        "boshuAvg30d": 104.6,
        "heikinAvg30d": 1.828
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 196.028,
        "saikou": 7.47,
        "heikin": 2.68,
        "boshuAvg30d": 104.0,
        "heikinAvg30d": 1.875
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 177.995,
        "saikou": 7.47,
        "heikin": 2.4,
        "boshuAvg30d": 103.6,
        "heikinAvg30d": 1.886
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 193.882,
        "saikou": 8.47,
        "heikin": 2.34,
        "boshuAvg30d": 103.0,
        "heikinAvg30d": 1.908
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 212.131,
        "saikou": 8.47,
        "heikin": 2.33,
        "boshuAvg30d": 101.6,
        "heikinAvg30d": 1.878
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 186.357,
        "saikou": 8.47,
        "heikin": 2.34,
        "boshuAvg30d": 101.6,
        "heikinAvg30d": 1.86
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 184.457,
        "saikou": 8.47,
        "heikin": 2.62,
        "boshuAvg30d": 101.6,
        "heikinAvg30d": 1.775
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 164.587,
        "saikou": 8.47,
        "heikin": 2.64,
        "boshuAvg30d": 101.6,
        "heikinAvg30d": 1.787
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 176.037,
        "saikou": 8.47,
        "heikin": 2.32,
        "boshuAvg30d": 101.6,
        "heikinAvg30d": 1.729
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 174.537,
        "saikou": 8.47,
        "heikin": 2.34,
        "boshuAvg30d": 101.6,
        "heikinAvg30d": 1.763
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 164.589,
        "saikou": 8.47,
        "heikin": 2.32,
        "boshuAvg30d": 111.6,
        "heikinAvg30d": 2.023
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 160.485,
        "saikou": 8.47,
        "heikin": 2.57,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 2.3
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 156.556,
        "saikou": 8.47,
        "heikin": 3.32,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.425
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 155.056,
        "saikou": 9.47,
        "heikin": 2.85,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.385
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 159.045,
        "saikou": 9.47,
        "heikin": 2.6,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.377
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 159.045,
        "saikou": 9.47,
        "heikin": 3.19,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.452
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 157.046,
        "saikou": 9.47,
        "heikin": 3.25,
        "boshuAvg30d": 126.2,
        "heikinAvg30d": 2.303
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 159.044,
        "saikou": 9.47,
        "heikin": 4.84,
        "boshuAvg30d": 126.2,
        "heikinAvg30d": 3.271
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 139.505,
        "saikou": 9.47,
        "heikin": 5.3,
        "boshuAvg30d": 126.6,
        "heikinAvg30d": 3.517
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 141.405,
        "saikou": 9.47,
        "heikin": 4.59,
        "boshuAvg30d": 126.2,
        "heikinAvg30d": 3.464
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 130.154,
        "saikou": 9.47,
        "heikin": 4.39,
        "boshuAvg30d": 125.6,
        "heikinAvg30d": 3.283
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 125.464,
        "saikou": 7.17,
        "heikin": 4.12,
        "boshuAvg30d": 124.6,
        "heikinAvg30d": 3.507
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 126.062,
        "saikou": 4.88,
        "heikin": 3.72,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 3.83
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 139.881,
        "saikou": 5.44,
        "heikin": 3.69,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 3.809
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 117.431,
        "saikou": 6.51,
        "heikin": 3.45,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.688
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 125.258,
        "saikou": 6.92,
        "heikin": 3.52,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 2.664
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 131.222,
        "saikou": 9.79,
        "heikin": 3.65,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 2.77
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 151.302,
        "saikou": 8.41,
        "heikin": 3.49,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 2.909
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 158.902,
        "saikou": 6.95,
        "heikin": 3.16,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 2.973
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 258.221,
        "saikou": 6.46,
        "heikin": 2.01,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 2.902
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 312.618,
        "saikou": 6.74,
        "heikin": 2.49,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 3.037
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 493.879,
        "saikou": 5,
        "heikin": 1.3,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.74
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 499.962,
        "saikou": 4.65,
        "heikin": 1.37,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.677
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 339.535,
        "saikou": 5.2,
        "heikin": 1.99,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 3.055
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 475.653,
        "saikou": 4.58,
        "heikin": 1.47,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 3.387
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 392.768,
        "saikou": 6.15,
        "heikin": 2.03,
        "boshuAvg30d": 115.0,
        "heikinAvg30d": 3.333
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 522.795,
        "saikou": 4.58,
        "heikin": 1.09,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 2.543
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 390.469,
        "saikou": 5.82,
        "heikin": 1.79,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 2.529
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 437.137,
        "saikou": 5.82,
        "heikin": 1.48,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 2.4
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 377.952,
        "saikou": 4.58,
        "heikin": 1.73,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 2.247
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 446.049,
        "saikou": 4.58,
        "heikin": 1.3,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 2.168
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 395.47,
        "saikou": 4.58,
        "heikin": 1.56,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 2.419
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 376.753,
        "saikou": 9.47,
        "heikin": 2.02,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 2.43
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 359.243,
        "saikou": 3.3,
        "heikin": 1.47,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 2.233
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 359.243,
        "saikou": 3.2,
        "heikin": 1.49,
        "boshuAvg30d": 114.0,
        "heikinAvg30d": 2.187
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 352.325,
        "saikou": 3.79,
        "heikin": 1.53,
        "boshuAvg30d": 111.0,
        "heikinAvg30d": 2.034
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 8.95,
        "heikin": 0.92,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.736
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.015
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 61.9,
        "saikou": 8.35,
        "heikin": 0.63,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 3.695
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 8.45,
        "heikin": 0.84,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.534
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 63.898,
        "saikou": 8.25,
        "heikin": 0.81,
        "boshuAvg30d": 59.6,
        "heikinAvg30d": 4.151
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 60.538,
        "saikou": 8.45,
        "heikin": 0.97,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.563
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 7.95,
        "heikin": 2.19,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 6.24
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 8.25,
        "heikin": 6.58,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 5.447
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 8.45,
        "heikin": 5.96,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.214
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 8.45,
        "heikin": 6.01,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 5.086
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 8.45,
        "heikin": 6.6,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.797
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 6.95,
        "heikin": 4.81,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.984
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 63.898,
        "saikou": 8.25,
        "heikin": 3.89,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 5.983
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 63.898,
        "saikou": 7.05,
        "heikin": 6.16,
        "boshuAvg30d": 65.6,
        "heikinAvg30d": 5.523
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 55.664,
        "saikou": 6.15,
        "heikin": 5.96,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 6.125
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 28.898,
        "saikou": 7,
        "heikin": 6.03,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 5.068
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 6.55
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.55,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 5.736
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.22,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.307
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.357
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.07,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.27
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 7.95,
        "heikin": 7.95,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 5.774
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 38.834,
        "saikou": 9.99,
        "heikin": 1.92,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.053
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 41.848,
        "saikou": 9.99,
        "heikin": 2.31,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 5.851
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 2.61,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.34
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 1.38,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 5.155
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 4.43,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.409
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 6.31,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.499
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.9,
        "heikin": 6.22,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 7.293
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 6.92,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 7.388
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 4.27,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 7.409
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 7.44,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 7.291
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 22.584,
        "saikou": 6.7,
        "heikin": 6.7,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 7.039
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 5.396,
        "saikou": 2.81,
        "heikin": 2.81,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 6.138
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 33.996,
        "saikou": 4.9,
        "heikin": 4.66,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 6.425
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 37.696,
        "saikou": 7.75,
        "heikin": 7.23,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 6.311
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 8.23,
        "heikin": 8.23,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.005
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 8.21,
        "heikin": 8.12,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.171
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 8.22,
        "heikin": 8.22,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.654
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 8.21,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 7.155
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 8.05,
        "heikin": 8.05,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.478
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 7.91,
        "heikin": 7.82,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 5.958
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 63.898,
        "saikou": 8.22,
        "heikin": 8.06,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 5.578
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 63.898,
        "saikou": 8.04,
        "heikin": 7.89,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 4.603
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 47.006,
        "saikou": 9.99,
        "heikin": 7.08,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 6.261
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 49.626,
        "saikou": 6.9,
        "heikin": 0.89,
        "boshuAvg30d": 65.6,
        "heikinAvg30d": 5.981
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 28.898,
        "saikou": 8.45,
        "heikin": 0.96,
        "boshuAvg30d": 65.6,
        "heikinAvg30d": 6.039
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 63.898,
        "saikou": 3.45,
        "heikin": 0.49,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 4.085
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 135.401,
        "saikou": 8.5,
        "heikin": 4.5,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 3.222
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 137.084,
        "saikou": 8.3,
        "heikin": 4.49,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 2.867
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 117.497,
        "saikou": 8.5,
        "heikin": 5.5,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 3.096
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 113.473,
        "saikou": 8.5,
        "heikin": 5.37,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 2.972
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 115.471,
        "saikou": 8.5,
        "heikin": 5.39,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 3.318
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 115.471,
        "saikou": 8.5,
        "heikin": 5.47,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 4.018
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 129.344,
        "saikou": 8.5,
        "heikin": 5.7,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 4.336
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 4.33,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 4.387
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.63,
        "boshuAvg30d": 259.6,
        "heikinAvg30d": 4.077
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.73,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 3.708
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.69,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 3.701
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.68,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 3.588
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 4.28,
        "boshuAvg30d": 270.0,
        "heikinAvg30d": 3.942
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.99,
        "boshuAvg30d": 274.0,
        "heikinAvg30d": 4.255
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 172.903,
        "saikou": 9.99,
        "heikin": 4.37,
        "boshuAvg30d": 278.6,
        "heikinAvg30d": 4.872
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 4.02,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 4.795
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 129.344,
        "saikou": 9.99,
        "heikin": 5.57,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 4.953
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 129.344,
        "saikou": 9.99,
        "heikin": 5.7,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 5.353
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 129.344,
        "saikou": 9.99,
        "heikin": 5.07,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 5.298
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 129.344,
        "saikou": 9.99,
        "heikin": 5.59,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 5.366
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 121.623,
        "saikou": 9.99,
        "heikin": 5.55,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 5.291
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 143.183,
        "saikou": 8.5,
        "heikin": 4.68,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 5.03
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 145.168,
        "saikou": 9.99,
        "heikin": 4.91,
        "boshuAvg30d": 280.4,
        "heikinAvg30d": 4.777
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 145.168,
        "saikou": 9.99,
        "heikin": 4.92,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 4.498
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 94.062,
        "saikou": 9.99,
        "heikin": 6.46,
        "boshuAvg30d": 279.4,
        "heikinAvg30d": 3.943
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 92.174,
        "saikou": 9.99,
        "heikin": 6.51,
        "boshuAvg30d": 279.4,
        "heikinAvg30d": 4.065
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 170.963,
        "saikou": 9.98,
        "heikin": 4.39,
        "boshuAvg30d": 279.4,
        "heikinAvg30d": 4.938
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 171.22,
        "saikou": 9.99,
        "heikin": 4.77,
        "boshuAvg30d": 279.4,
        "heikinAvg30d": 6.053
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 172.903,
        "saikou": 9.99,
        "heikin": 4.75,
        "boshuAvg30d": 279.4,
        "heikinAvg30d": 6.523
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 172.903,
        "saikou": 9.99,
        "heikin": 4.76,
        "boshuAvg30d": 279.4,
        "heikinAvg30d": 6.601
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 171.033,
        "saikou": 9.99,
        "heikin": 4.4,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 6.093
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 169.035,
        "saikou": 8.93,
        "heikin": 4.32,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 6.235
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 145.11,
        "saikou": 8.5,
        "heikin": 4.07,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 5.169
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 125.496,
        "saikou": 3.55,
        "heikin": 2.64,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 4.938
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 127.346,
        "saikou": 5.4,
        "heikin": 2.56,
        "boshuAvg30d": 278.6,
        "heikinAvg30d": 5.446
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 127.346,
        "saikou": 8.5,
        "heikin": 4.6,
        "boshuAvg30d": 277.6,
        "heikinAvg30d": 5.434
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 125.386,
        "saikou": 4.1,
        "heikin": 2.5,
        "boshuAvg30d": 276.4,
        "heikinAvg30d": 5.721
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 125.386,
        "saikou": 7.49,
        "heikin": 4.66,
        "boshuAvg30d": 276.4,
        "heikinAvg30d": 5.928
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 127.346,
        "saikou": 2.88,
        "heikin": 2.38,
        "boshuAvg30d": 276.4,
        "heikinAvg30d": 6.334
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 127.346,
        "saikou": 9.99,
        "heikin": 5.34,
        "boshuAvg30d": 275.4,
        "heikinAvg30d": 5.644
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 125.361,
        "saikou": 7.11,
        "heikin": 4.05,
        "boshuAvg30d": 274.8,
        "heikinAvg30d": 5.968
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 125.361,
        "saikou": 8.5,
        "heikin": 4.79,
        "boshuAvg30d": 275.4,
        "heikinAvg30d": 4.857
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 127.346,
        "saikou": 6.58,
        "heikin": 2.8,
        "boshuAvg30d": 275.4,
        "heikinAvg30d": 4.743
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 127.346,
        "saikou": 7.84,
        "heikin": 4.4,
        "boshuAvg30d": 275.4,
        "heikinAvg30d": 4.652
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 127.346,
        "saikou": 8.5,
        "heikin": 5.17,
        "boshuAvg30d": 275.4,
        "heikinAvg30d": 4.782
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 127.346,
        "saikou": 8.5,
        "heikin": 5.02,
        "boshuAvg30d": 273.4,
        "heikinAvg30d": 4.72
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 188.573,
        "saikou": 8.5,
        "heikin": 3.25,
        "boshuAvg30d": 272.0,
        "heikinAvg30d": 4.276
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 121.873,
        "saikou": 4.81,
        "heikin": 2.92,
        "boshuAvg30d": 269.6,
        "heikinAvg30d": 3.778
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 159.101,
        "saikou": 1.15,
        "heikin": 0.96,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.375
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 159.101,
        "saikou": 3.9,
        "heikin": 1.8,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.232
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 160.721,
        "saikou": 3.9,
        "heikin": 1.68,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.186
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 162.711,
        "saikou": 3.9,
        "heikin": 1.49,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.954
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 162.711,
        "saikou": 1.3,
        "heikin": 0.64,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.047
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 162.711,
        "saikou": 1.27,
        "heikin": 0.98,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.328
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 183.553,
        "saikou": 2.29,
        "heikin": 1.39,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 2.622
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 183.553,
        "saikou": 2,
        "heikin": 0.71,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.204
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 183.553,
        "saikou": 1.2,
        "heikin": 0.75,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.043
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 183.553,
        "saikou": 1.2,
        "heikin": 0.75,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.304
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 183.553,
        "saikou": 1.23,
        "heikin": 0.79,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.664
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 183.553,
        "saikou": 1.23,
        "heikin": 0.79,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.577
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 178.883,
        "saikou": 1.23,
        "heikin": 0.83,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.656
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 178.883,
        "saikou": 1.59,
        "heikin": 1.07,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 4.031
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 180.683,
        "saikou": 2.29,
        "heikin": 1.57,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 4.301
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 180.683,
        "saikou": 3.9,
        "heikin": 2.01,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.871
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 178.883,
        "saikou": 2.9,
        "heikin": 2.01,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 4.175
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 180.683,
        "saikou": 2.29,
        "heikin": 1.44,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.431
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 178.883,
        "saikou": 1.63,
        "heikin": 1.25,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 3.204
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 178.883,
        "saikou": 2.5,
        "heikin": 1.42,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.967
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 178.883,
        "saikou": 3.9,
        "heikin": 1.57,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 2.969
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 155.017,
        "saikou": 2.29,
        "heikin": 1.33,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 2.746
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 156.817,
        "saikou": 3,
        "heikin": 0.96,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 2.805
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 156.817,
        "saikou": 2.45,
        "heikin": 1.85,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 2.616
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 155.197,
        "saikou": 2.99,
        "heikin": 2.02,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.375
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 155.197,
        "saikou": 3,
        "heikin": 1.56,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.38
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 153.397,
        "saikou": 2.29,
        "heikin": 1.49,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.605
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 155.197,
        "saikou": 2.29,
        "heikin": 1.48,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.796
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 155.197,
        "saikou": 2.29,
        "heikin": 1.42,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 2.837
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 177.263,
        "saikou": 1.66,
        "heikin": 1.21,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.136
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 180.683,
        "saikou": 3.9,
        "heikin": 1.69,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 3.717
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 180.683,
        "saikou": 4,
        "heikin": 1.99,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 4.175
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 180.683,
        "saikou": 3.9,
        "heikin": 2.11,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 4.383
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 156.817,
        "saikou": 4.01,
        "heikin": 2.82,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 4.78
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 156.817,
        "saikou": 3.5,
        "heikin": 1.57,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 5.161
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 156.817,
        "saikou": 2.29,
        "heikin": 1.47,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 5.032
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 155.897,
        "saikou": 3.8,
        "heikin": 2,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 5.218
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 155.897,
        "saikou": 2.82,
        "heikin": 1.82,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.766
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 157.697,
        "saikou": 3,
        "heikin": 1.87,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.581
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 159.687,
        "saikou": 2.29,
        "heikin": 1.47,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.288
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 183.553,
        "saikou": 3,
        "heikin": 1.9,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 4.53
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 183.553,
        "saikou": 3.9,
        "heikin": 2.07,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 4.464
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 181.753,
        "saikou": 1.99,
        "heikin": 1.13,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 4.025
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 181.753,
        "saikou": 1.31,
        "heikin": 0.92,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 3.482
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 183.553,
        "saikou": 2.29,
        "heikin": 1.49,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 3.516
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 183.553,
        "saikou": 1.52,
        "heikin": 1.2,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 3.127
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 183.553,
        "saikou": 1.68,
        "heikin": 1.09,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.228
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 183.553,
        "saikou": 3.9,
        "heikin": 1.9,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.494
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 111.343,
        "saikou": 1.6,
        "heikin": 0.82,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.883
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 112.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.815
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 112.343,
        "saikou": 1.6,
        "heikin": 0.61,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.805
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.795
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 86.326,
        "saikou": 1.7,
        "heikin": 1.06,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.816
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 85.326,
        "saikou": 1.69,
        "heikin": 0.85,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.817
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.807
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 70.783,
        "saikou": 1.7,
        "heikin": 1.08,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.762
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.7,
        "heikin": 0.93,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.823
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.7,
        "heikin": 0.95,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.838
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.7,
        "heikin": 0.94,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.846
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.7,
        "heikin": 0.94,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.849
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.05,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 0.908
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.07,
        "boshuAvg30d": 44.2,
        "heikinAvg30d": 0.941
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 0.89,
        "boshuAvg30d": 44.8,
        "heikinAvg30d": 0.934
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 0.84,
        "boshuAvg30d": 45.8,
        "heikinAvg30d": 0.904
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 0.77,
        "boshuAvg30d": 45.8,
        "heikinAvg30d": 0.923
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 137.826,
        "saikou": 1.7,
        "heikin": 0.82,
        "boshuAvg30d": 45.8,
        "heikinAvg30d": 0.856
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 0.858
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 0.833
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 103.826,
        "saikou": 3.39,
        "heikin": 1.33,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 0.812
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 103.826,
        "saikou": 3.39,
        "heikin": 1.33,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 0.869
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 101.843,
        "saikou": 1.8,
        "heikin": 1.3,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 0.88
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 101.843,
        "saikou": 1.6,
        "heikin": 0.97,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 0.869
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 101.843,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 0.885
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 101.843,
        "saikou": 1.6,
        "heikin": 1.28,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 0.89
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 0.86,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 0.864
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 0.827
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 59.326,
        "saikou": 1.6,
        "heikin": 1.26,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 0.812
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 51.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 0.837
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 2.5,
        "heikin": 1.47,
        "boshuAvg30d": 44.2,
        "heikinAvg30d": 0.94
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 44.2,
        "heikinAvg30d": 0.953
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 3.5,
        "heikin": 1.79,
        "boshuAvg30d": 44.2,
        "heikinAvg30d": 0.996
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 3.7,
        "heikin": 2.03,
        "boshuAvg30d": 43.8,
        "heikinAvg30d": 0.982
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 4.94,
        "heikin": 2.29,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 1.021
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 49.343,
        "saikou": 4.89,
        "heikin": 2.23,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 0.969
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.49,
        "heikin": 2.17,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 1.026
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.04,
        "heikin": 2.29,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.944
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.49,
        "heikin": 2.33,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.943
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.49,
        "heikin": 2.06,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.976
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.49,
        "heikin": 2.08,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.975
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.49,
        "heikin": 2.05,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 1.017
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 83.343,
        "saikou": 1.98,
        "heikin": 1.43,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 1.029
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 83.343,
        "saikou": 1.7,
        "heikin": 1.12,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 1.01
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.11,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 1.0
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.984
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.04,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 1.01
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 85.326,
        "saikou": 3.5,
        "heikin": 1.23,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.964
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 201.129,
        "saikou": 6.42,
        "heikin": 4.26,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 3.659
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 205.051,
        "saikou": 6.17,
        "heikin": 4.02,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 3.674
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 210.817,
        "saikou": 5.99,
        "heikin": 3.91,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 3.594
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 214.814,
        "saikou": 6.25,
        "heikin": 4.09,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 3.488
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 212.89,
        "saikou": 6.25,
        "heikin": 4.05,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.269
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 215.778,
        "saikou": 6.67,
        "heikin": 4.34,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.491
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 302.294,
        "saikou": 6.75,
        "heikin": 4.43,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 3.183
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 298.466,
        "saikou": 6.8,
        "heikin": 4.26,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 3.176
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 300.854,
        "saikou": 6.44,
        "heikin": 4.02,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 3.223
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 302.294,
        "saikou": 6.51,
        "heikin": 4.1,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 3.5
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 300.854,
        "saikou": 7.12,
        "heikin": 4.47,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 3.681
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 298.954,
        "saikou": 6.8,
        "heikin": 4.27,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 3.835
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 301.994,
        "saikou": 7.23,
        "heikin": 4.84,
        "boshuAvg30d": 168.6,
        "heikinAvg30d": 4.076
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 302.994,
        "saikou": 7.23,
        "heikin": 4.85,
        "boshuAvg30d": 169.6,
        "heikinAvg30d": 4.57
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 303.994,
        "saikou": 6.33,
        "heikin": 4.19,
        "boshuAvg30d": 170.6,
        "heikinAvg30d": 4.283
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 243.994,
        "saikou": 6.33,
        "heikin": 4.01,
        "boshuAvg30d": 171.6,
        "heikinAvg30d": 4.202
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 243.994,
        "saikou": 5.73,
        "heikin": 3.62,
        "boshuAvg30d": 171.6,
        "heikinAvg30d": 4.379
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 243.17,
        "saikou": 4.73,
        "heikin": 2.97,
        "boshuAvg30d": 171.6,
        "heikinAvg30d": 4.111
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 247.054,
        "saikou": 3.56,
        "heikin": 2.32,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 4.036
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 284.197,
        "saikou": 3.2,
        "heikin": 1.72,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 4.098
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 258.383,
        "saikou": 3.65,
        "heikin": 2.33,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 4.333
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 293.351,
        "saikou": 3.23,
        "heikin": 2.27,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 3.949
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 244.486,
        "saikou": 3.57,
        "heikin": 2.26,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 3.394
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 244.397,
        "saikou": 3.28,
        "heikin": 2.61,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 3.071
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 244.372,
        "saikou": 5.73,
        "heikin": 3.8,
        "boshuAvg30d": 177.4,
        "heikinAvg30d": 2.852
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 203.28,
        "saikou": 5.74,
        "heikin": 3.74,
        "boshuAvg30d": 177.4,
        "heikinAvg30d": 2.937
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 219.159,
        "saikou": 6.07,
        "heikin": 3.89,
        "boshuAvg30d": 177.4,
        "heikinAvg30d": 3.492
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 221.225,
        "saikou": 6.32,
        "heikin": 4.09,
        "boshuAvg30d": 176.4,
        "heikinAvg30d": 3.977
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 245.065,
        "saikou": 6.32,
        "heikin": 4.01,
        "boshuAvg30d": 176.4,
        "heikinAvg30d": 4.324
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 237.428,
        "saikou": 6.8,
        "heikin": 4.48,
        "boshuAvg30d": 174.4,
        "heikinAvg30d": 4.883
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 237.428,
        "saikou": 7.39,
        "heikin": 4.81,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 4.936
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 239.404,
        "saikou": 7.84,
        "heikin": 5.1,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 5.512
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 245.059,
        "saikou": 8.44,
        "heikin": 5.54,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 5.823
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 223.508,
        "saikou": 8.55,
        "heikin": 5.66,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 6.361
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 281.714,
        "saikou": 8.89,
        "heikin": 5.88,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 6.585
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 255.139,
        "saikou": 9.1,
        "heikin": 4.45,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 6.577
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 242.327,
        "saikou": 8.95,
        "heikin": 6.09,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 6.784
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 255.555,
        "saikou": 8.95,
        "heikin": 6.4,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 6.37
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 255.661,
        "saikou": 9.22,
        "heikin": 6.42,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 6.5
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 246.203,
        "saikou": 9.23,
        "heikin": 5.58,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 6.377
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 271.482,
        "saikou": 8.89,
        "heikin": 5.95,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 5.948
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 216.391,
        "saikou": 8.71,
        "heikin": 5.66,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 5.91
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 219.912,
        "saikou": 8.43,
        "heikin": 5.4,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.728
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 226.777,
        "saikou": 7.76,
        "heikin": 4.98,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 5.34
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 230.75,
        "saikou": 7.17,
        "heikin": 4.59,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 4.95
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 238.682,
        "saikou": 6.59,
        "heikin": 4.18,
        "boshuAvg30d": 168.6,
        "heikinAvg30d": 4.521
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 202.734,
        "saikou": 6.33,
        "heikin": 3.52,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.175
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 191.93,
        "saikou": 5.74,
        "heikin": 3.31,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 3.708
      }
    ]
  }
};
