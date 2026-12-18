// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/18〜2026/12/17）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-18",
  "fetchedAt": "2026-12-18",
  "avgWindowLabel": "過去30日平均（2026/11/18〜2026/12/17）",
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
      "ouatsu": 1515.841,
      "saikou": 10,
      "heikin": 2.34,
      "boshuAvg30d": 1041.0,
      "heikinAvg30d": 2.228
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1624.707,
      "saikou": 10,
      "heikin": 2.63,
      "boshuAvg30d": 1041.0,
      "heikinAvg30d": 2.279
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1661.249,
      "saikou": 10,
      "heikin": 2.52,
      "boshuAvg30d": 1041.0,
      "heikinAvg30d": 2.166
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1698.323,
      "saikou": 10,
      "heikin": 2.47,
      "boshuAvg30d": 1040.0,
      "heikinAvg30d": 2.199
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1641.831,
      "saikou": 10,
      "heikin": 3.06,
      "boshuAvg30d": 1034.6,
      "heikinAvg30d": 2.179
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 982,
      "ouatsu": 1631.444,
      "saikou": 10,
      "heikin": 2.56,
      "boshuAvg30d": 1034.6,
      "heikinAvg30d": 2.354
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1823.379,
      "saikou": 10,
      "heikin": 3.05,
      "boshuAvg30d": 1047.9,
      "heikinAvg30d": 2.463
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1688.415,
      "saikou": 10,
      "heikin": 3.25,
      "boshuAvg30d": 1050.7,
      "heikinAvg30d": 2.486
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1609.773,
      "saikou": 10,
      "heikin": 2.89,
      "boshuAvg30d": 1051.3,
      "heikinAvg30d": 2.494
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 1691.533,
      "saikou": 10,
      "heikin": 3.14,
      "boshuAvg30d": 1053.3,
      "heikinAvg30d": 2.406
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 1743.268,
      "saikou": 10,
      "heikin": 2.72,
      "boshuAvg30d": 1053.3,
      "heikinAvg30d": 2.503
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1724.475,
      "saikou": 10,
      "heikin": 2.89,
      "boshuAvg30d": 1053.3,
      "heikinAvg30d": 2.539
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1851.393,
      "saikou": 9.96,
      "heikin": 2.66,
      "boshuAvg30d": 1113.4,
      "heikinAvg30d": 2.651
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 1824.538,
      "saikou": 9.95,
      "heikin": 3.18,
      "boshuAvg30d": 1137.3,
      "heikinAvg30d": 2.96
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 1792.749,
      "saikou": 9.96,
      "heikin": 2.95,
      "boshuAvg30d": 1157.6,
      "heikinAvg30d": 3.122
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 1799.43,
      "saikou": 10,
      "heikin": 3.18,
      "boshuAvg30d": 1172.0,
      "heikinAvg30d": 3.01
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 1722.283,
      "saikou": 10,
      "heikin": 2.85,
      "boshuAvg30d": 1172.0,
      "heikinAvg30d": 2.958
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1667.693,
      "saikou": 10,
      "heikin": 2.95,
      "boshuAvg30d": 1172.0,
      "heikinAvg30d": 2.971
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1030,
      "ouatsu": 1771.164,
      "saikou": 10,
      "heikin": 2.95,
      "boshuAvg30d": 1126.8,
      "heikinAvg30d": 2.899
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1035,
      "ouatsu": 1833.023,
      "saikou": 9.99,
      "heikin": 2.93,
      "boshuAvg30d": 1131.8,
      "heikinAvg30d": 2.999
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1041,
      "ouatsu": 1669.013,
      "saikou": 10,
      "heikin": 2.53,
      "boshuAvg30d": 1131.2,
      "heikinAvg30d": 3.022
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1042,
      "ouatsu": 1627.223,
      "saikou": 10,
      "heikin": 2.28,
      "boshuAvg30d": 1133.5,
      "heikinAvg30d": 2.969
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1038,
      "ouatsu": 1613.477,
      "saikou": 10,
      "heikin": 2.61,
      "boshuAvg30d": 1128.3,
      "heikinAvg30d": 2.872
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1038,
      "ouatsu": 1716.523,
      "saikou": 10,
      "heikin": 2.66,
      "boshuAvg30d": 1128.3,
      "heikinAvg30d": 2.851
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1027,
      "ouatsu": 1587.842,
      "saikou": 10,
      "heikin": 2.03,
      "boshuAvg30d": 1116.7,
      "heikinAvg30d": 2.567
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1027,
      "ouatsu": 1550.359,
      "saikou": 10,
      "heikin": 2.03,
      "boshuAvg30d": 1116.7,
      "heikinAvg30d": 2.615
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1027,
      "ouatsu": 1616.464,
      "saikou": 10,
      "heikin": 2.43,
      "boshuAvg30d": 1116.7,
      "heikinAvg30d": 2.817
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1021,
      "ouatsu": 1667.122,
      "saikou": 10,
      "heikin": 2.69,
      "boshuAvg30d": 1111.5,
      "heikinAvg30d": 3.011
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1020,
      "ouatsu": 1581.688,
      "saikou": 10,
      "heikin": 2.84,
      "boshuAvg30d": 1107.7,
      "heikinAvg30d": 2.981
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1016,
      "ouatsu": 1589.914,
      "saikou": 10,
      "heikin": 2.8,
      "boshuAvg30d": 1102.8,
      "heikinAvg30d": 3.142
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1087,
      "ouatsu": 1606.204,
      "saikou": 10,
      "heikin": 2.89,
      "boshuAvg30d": 1154.1,
      "heikinAvg30d": 3.126
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1088,
      "ouatsu": 1548.794,
      "saikou": 10,
      "heikin": 3.3,
      "boshuAvg30d": 1154.7,
      "heikinAvg30d": 3.335
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1089,
      "ouatsu": 1528.497,
      "saikou": 10,
      "heikin": 3.49,
      "boshuAvg30d": 1155.2,
      "heikinAvg30d": 3.478
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1085,
      "ouatsu": 1409.02,
      "saikou": 10,
      "heikin": 4.03,
      "boshuAvg30d": 1152.1,
      "heikinAvg30d": 3.524
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1083,
      "ouatsu": 1592.437,
      "saikou": 10,
      "heikin": 3.61,
      "boshuAvg30d": 1150.1,
      "heikinAvg30d": 3.586
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1078,
      "ouatsu": 1584.695,
      "saikou": 9.91,
      "heikin": 3.94,
      "boshuAvg30d": 1141.2,
      "heikinAvg30d": 3.514
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1458.483,
      "saikou": 10,
      "heikin": 3.49,
      "boshuAvg30d": 1137.2,
      "heikinAvg30d": 3.448
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1508.709,
      "saikou": 10,
      "heikin": 3.71,
      "boshuAvg30d": 1136.7,
      "heikinAvg30d": 3.361
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1557.44,
      "saikou": 9.99,
      "heikin": 3.35,
      "boshuAvg30d": 1137.2,
      "heikinAvg30d": 3.237
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1524.377,
      "saikou": 9.99,
      "heikin": 3.13,
      "boshuAvg30d": 1134.7,
      "heikinAvg30d": 3.129
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1574.526,
      "saikou": 9.8,
      "heikin": 2.98,
      "boshuAvg30d": 1129.9,
      "heikinAvg30d": 3.091
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1067,
      "ouatsu": 1635.435,
      "saikou": 9.91,
      "heikin": 2.73,
      "boshuAvg30d": 1129.4,
      "heikinAvg30d": 3.009
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 977,
      "ouatsu": 1578.954,
      "saikou": 9.8,
      "heikin": 2.56,
      "boshuAvg30d": 1042.7,
      "heikinAvg30d": 2.884
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 978,
      "ouatsu": 1642.725,
      "saikou": 9.1,
      "heikin": 2.53,
      "boshuAvg30d": 1044.5,
      "heikinAvg30d": 2.952
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 978,
      "ouatsu": 1623.276,
      "saikou": 9.8,
      "heikin": 2.81,
      "boshuAvg30d": 1044.1,
      "heikinAvg30d": 2.925
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 969,
      "ouatsu": 1561.237,
      "saikou": 9.8,
      "heikin": 2.9,
      "boshuAvg30d": 1036.0,
      "heikinAvg30d": 2.719
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 959,
      "ouatsu": 1551.268,
      "saikou": 9.8,
      "heikin": 2.55,
      "boshuAvg30d": 1026.8,
      "heikinAvg30d": 2.68
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 951,
      "ouatsu": 1469.587,
      "saikou": 9.8,
      "heikin": 2.32,
      "boshuAvg30d": 1018.8,
      "heikinAvg30d": 2.461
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
        "saikou": 9.7,
        "heikin": 7.87,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 5.375
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 111.108,
        "saikou": 9.91,
        "heikin": 9.56,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 5.856
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 122.708,
        "saikou": 9.7,
        "heikin": 7.83,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 5.576
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 122.978,
        "saikou": 9.7,
        "heikin": 8.39,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 6.013
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 156.108,
        "saikou": 9.91,
        "heikin": 9.48,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 5.884
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 145.028,
        "saikou": 9.7,
        "heikin": 5.75,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 6.207
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 154.208,
        "saikou": 9.91,
        "heikin": 9.55,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.539
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 154.208,
        "saikou": 9.91,
        "heikin": 9.44,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.305
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 127.708,
        "saikou": 9.7,
        "heikin": 8.3,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 7.011
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 195.108,
        "saikou": 9.91,
        "heikin": 6.76,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 6.766
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 196.988,
        "saikou": 9.7,
        "heikin": 3.54,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 7.081
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 236.108,
        "saikou": 10,
        "heikin": 4.8,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 6.677
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 186.208,
        "saikou": 9.8,
        "heikin": 3.83,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 6.637
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 217.108,
        "saikou": 9.91,
        "heikin": 5.81,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 6.908
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 207.988,
        "saikou": 9.8,
        "heikin": 3.44,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.913
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 227.208,
        "saikou": 9.91,
        "heikin": 5.45,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 7.165
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 198.888,
        "saikou": 9.8,
        "heikin": 3.67,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.743
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 127.858,
        "saikou": 9.8,
        "heikin": 8.05,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.109
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 153.108,
        "saikou": 10,
        "heikin": 9.38,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.337
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 212.108,
        "saikou": 9.91,
        "heikin": 6.01,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 6.09
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 208.908,
        "saikou": 10,
        "heikin": 3.51,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 6.156
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 209.908,
        "saikou": 9.8,
        "heikin": 3.39,
        "boshuAvg30d": 52.3,
        "heikinAvg30d": 6.288
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 231.208,
        "saikou": 10,
        "heikin": 5.38,
        "boshuAvg30d": 52.3,
        "heikinAvg30d": 6.4
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 233.108,
        "saikou": 9.91,
        "heikin": 5.31,
        "boshuAvg30d": 52.3,
        "heikinAvg30d": 6.493
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 128.818,
        "saikou": 7.59,
        "heikin": 6.88,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.786
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 97,
        "saikou": 7.9,
        "heikin": 7.14,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 5.097
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 123,
        "saikou": 8.9,
        "heikin": 7.61,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 5.934
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 177,
        "saikou": 8.6,
        "heikin": 3.2,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.299
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 202.218,
        "saikou": 8.4,
        "heikin": 2.77,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.528
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 203.95,
        "saikou": 9.8,
        "heikin": 2.9,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 5.721
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 178.95,
        "saikou": 9.1,
        "heikin": 3.18,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.095
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 123.96,
        "saikou": 9.8,
        "heikin": 8,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 7.457
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 197.208,
        "saikou": 9.91,
        "heikin": 4.71,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.042
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 124.208,
        "saikou": 9.91,
        "heikin": 9.39,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.846
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 173.808,
        "saikou": 9.8,
        "heikin": 3.24,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.833
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 204.118,
        "saikou": 9.91,
        "heikin": 4.49,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.082
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 139.918,
        "saikou": 9.8,
        "heikin": 6.84,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.367
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 152.928,
        "saikou": 9.8,
        "heikin": 5.3,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.07
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 178.928,
        "saikou": 9.8,
        "heikin": 4.09,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.014
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 172.918,
        "saikou": 9.5,
        "heikin": 3.59,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.528
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 180.918,
        "saikou": 9.8,
        "heikin": 2.92,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.008
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 229.218,
        "saikou": 9.91,
        "heikin": 4.43,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.201
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 129.818,
        "saikou": 9.8,
        "heikin": 7.88,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.278
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 185.818,
        "saikou": 9.1,
        "heikin": 2.99,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.741
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 150.818,
        "saikou": 9.8,
        "heikin": 5.89,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.737
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 105.818,
        "saikou": 9.8,
        "heikin": 7.62,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.311
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 151.418,
        "saikou": 9.8,
        "heikin": 5.67,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.719
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 187.918,
        "saikou": 9.8,
        "heikin": 2.93,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.237
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 95.02,
        "saikou": 10,
        "heikin": 7.17,
        "boshuAvg30d": 104.5,
        "heikinAvg30d": 4.431
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 109.39,
        "saikou": 10,
        "heikin": 6.93,
        "boshuAvg30d": 104.5,
        "heikinAvg30d": 4.708
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 94.824,
        "saikou": 10,
        "heikin": 8.1,
        "boshuAvg30d": 104.5,
        "heikinAvg30d": 5.02
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 107.554,
        "saikou": 10,
        "heikin": 7.21,
        "boshuAvg30d": 104.5,
        "heikinAvg30d": 4.874
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 109.42,
        "saikou": 10,
        "heikin": 7.38,
        "boshuAvg30d": 104.0,
        "heikinAvg30d": 4.419
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 109.55,
        "saikou": 10,
        "heikin": 6.83,
        "boshuAvg30d": 104.5,
        "heikinAvg30d": 4.428
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 107.854,
        "saikou": 10,
        "heikin": 7.2,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 3.932
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 109.354,
        "saikou": 10,
        "heikin": 7.17,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 3.749
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 109.354,
        "saikou": 10,
        "heikin": 6.42,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 3.892
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 98.78,
        "saikou": 10,
        "heikin": 6.68,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 4.164
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 96.85,
        "saikou": 10,
        "heikin": 7.59,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 3.933
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 111.35,
        "saikou": 10,
        "heikin": 6,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 3.728
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 124.68,
        "saikou": 9.96,
        "heikin": 6.75,
        "boshuAvg30d": 128.2,
        "heikinAvg30d": 3.851
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 130.15,
        "saikou": 9.95,
        "heikin": 5.91,
        "boshuAvg30d": 131.2,
        "heikinAvg30d": 3.709
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 111.35,
        "saikou": 9.96,
        "heikin": 6.6,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 4.059
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 97.28,
        "saikou": 10,
        "heikin": 8.69,
        "boshuAvg30d": 136.6,
        "heikinAvg30d": 4.221
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 111.35,
        "saikou": 10,
        "heikin": 6.26,
        "boshuAvg30d": 136.6,
        "heikinAvg30d": 4.132
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 109.85,
        "saikou": 10,
        "heikin": 8.46,
        "boshuAvg30d": 136.6,
        "heikinAvg30d": 4.402
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 85.354,
        "saikou": 5.7,
        "heikin": 5.3,
        "boshuAvg30d": 83.8,
        "heikinAvg30d": 4.291
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 87.35,
        "saikou": 6.31,
        "heikin": 4.38,
        "boshuAvg30d": 84.8,
        "heikinAvg30d": 4.401
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 77.401,
        "saikou": 6.66,
        "heikin": 4.14,
        "boshuAvg30d": 81.1,
        "heikinAvg30d": 4.831
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 49.657,
        "saikou": 6.36,
        "heikin": 4.71,
        "boshuAvg30d": 82.1,
        "heikinAvg30d": 4.742
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 55.614,
        "saikou": 6.03,
        "heikin": 3.88,
        "boshuAvg30d": 82.7,
        "heikinAvg30d": 4.899
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 45.04,
        "saikou": 6.03,
        "heikin": 5.27,
        "boshuAvg30d": 82.7,
        "heikinAvg30d": 4.956
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 43.044,
        "saikou": 6.03,
        "heikin": 5.6,
        "boshuAvg30d": 81.1,
        "heikinAvg30d": 5.284
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 37.116,
        "saikou": 6.19,
        "heikin": 6.19,
        "boshuAvg30d": 81.1,
        "heikinAvg30d": 5.148
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 46.94,
        "saikou": 5.78,
        "heikin": 5.78,
        "boshuAvg30d": 81.1,
        "heikinAvg30d": 4.811
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 103.71,
        "saikou": 8.6,
        "heikin": 6.97,
        "boshuAvg30d": 80.1,
        "heikinAvg30d": 4.909
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 69.01,
        "saikou": 10,
        "heikin": 9.38,
        "boshuAvg30d": 77.8,
        "heikinAvg30d": 4.748
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 93.052,
        "saikou": 8.12,
        "heikin": 6.61,
        "boshuAvg30d": 76.2,
        "heikinAvg30d": 3.924
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 94.952,
        "saikou": 4.98,
        "heikin": 3.94,
        "boshuAvg30d": 137.3,
        "heikinAvg30d": 3.594
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 94.952,
        "saikou": 3.75,
        "heikin": 3.14,
        "boshuAvg30d": 137.3,
        "heikinAvg30d": 3.555
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 96.95,
        "saikou": 3.69,
        "heikin": 2.99,
        "boshuAvg30d": 137.3,
        "heikinAvg30d": 3.539
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 61.511,
        "saikou": 4.9,
        "heikin": 2.86,
        "boshuAvg30d": 136.7,
        "heikinAvg30d": 3.156
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 69.01,
        "saikou": 4.42,
        "heikin": 3.56,
        "boshuAvg30d": 135.7,
        "heikinAvg30d": 3.336
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 65.61,
        "saikou": 4.43,
        "heikin": 3.49,
        "boshuAvg30d": 133.7,
        "heikinAvg30d": 3.122
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 67.009,
        "saikou": 3.53,
        "heikin": 2.3,
        "boshuAvg30d": 133.2,
        "heikinAvg30d": 3.107
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 67.474,
        "saikou": 3.69,
        "heikin": 2.88,
        "boshuAvg30d": 133.2,
        "heikinAvg30d": 2.952
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 68.974,
        "saikou": 4.43,
        "heikin": 3.53,
        "boshuAvg30d": 133.2,
        "heikinAvg30d": 3.049
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 68.974,
        "saikou": 4.82,
        "heikin": 3.83,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 3.106
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 92.763,
        "saikou": 4.82,
        "heikin": 4.16,
        "boshuAvg30d": 132.2,
        "heikinAvg30d": 3.254
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 105.363,
        "saikou": 4.43,
        "heikin": 3.08,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 3.3
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 81.32,
        "saikou": 2.52,
        "heikin": 1.52,
        "boshuAvg30d": 46.6,
        "heikinAvg30d": 2.651
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 85.318,
        "saikou": 3.3,
        "heikin": 1.96,
        "boshuAvg30d": 46.6,
        "heikinAvg30d": 3.243
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 83.418,
        "saikou": 3.17,
        "heikin": 2.55,
        "boshuAvg30d": 46.6,
        "heikinAvg30d": 3.241
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 72.784,
        "saikou": 6.53,
        "heikin": 5.25,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 4.01
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 70.984,
        "saikou": 6.56,
        "heikin": 6.02,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 4.359
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 71.284,
        "saikou": 7.54,
        "heikin": 6.17,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 5.202
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 300.744,
        "saikou": 1,
        "heikin": 0.56,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 0.904
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 361.545,
        "saikou": 1.01,
        "heikin": 0.49,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 0.923
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 395.731,
        "saikou": 1.04,
        "heikin": 0.61,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 0.833
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 418.116,
        "saikou": 1.2,
        "heikin": 0.73,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 0.779
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 347.713,
        "saikou": 1.18,
        "heikin": 0.71,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 0.721
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 348.467,
        "saikou": 1.09,
        "heikin": 0.62,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 0.921
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 471.508,
        "saikou": 1.37,
        "heikin": 0.73,
        "boshuAvg30d": 164.3,
        "heikinAvg30d": 0.835
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 443.553,
        "saikou": 1.14,
        "heikin": 0.65,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 0.929
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 404.229,
        "saikou": 1.12,
        "heikin": 0.61,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 0.847
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 408.613,
        "saikou": 1.37,
        "heikin": 0.64,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 0.934
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 478.386,
        "saikou": 0.85,
        "heikin": 0.38,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 0.922
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 411.388,
        "saikou": 1.41,
        "heikin": 0.61,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 0.957
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 589.071,
        "saikou": 1.2,
        "heikin": 0.58,
        "boshuAvg30d": 187.9,
        "heikinAvg30d": 1.359
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 516.027,
        "saikou": 1.32,
        "heikin": 0.81,
        "boshuAvg30d": 195.9,
        "heikinAvg30d": 1.778
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 518.256,
        "saikou": 1.42,
        "heikin": 0.89,
        "boshuAvg30d": 201.1,
        "heikinAvg30d": 1.966
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 555.78,
        "saikou": 1.51,
        "heikin": 0.89,
        "boshuAvg30d": 205.6,
        "heikinAvg30d": 1.833
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 521.968,
        "saikou": 1.51,
        "heikin": 0.75,
        "boshuAvg30d": 205.6,
        "heikinAvg30d": 1.442
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 480.112,
        "saikou": 1.51,
        "heikin": 0.79,
        "boshuAvg30d": 205.6,
        "heikinAvg30d": 1.836
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 544.843,
        "saikou": 1.23,
        "heikin": 0.73,
        "boshuAvg30d": 196.1,
        "heikinAvg30d": 1.576
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 635.588,
        "saikou": 1.93,
        "heikin": 0.89,
        "boshuAvg30d": 196.1,
        "heikinAvg30d": 1.435
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 547.516,
        "saikou": 1.78,
        "heikin": 1.12,
        "boshuAvg30d": 196.1,
        "heikinAvg30d": 1.354
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 659.178,
        "saikou": 2.06,
        "heikin": 0.85,
        "boshuAvg30d": 195.6,
        "heikinAvg30d": 1.342
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 628.127,
        "saikou": 2.25,
        "heikin": 1.1,
        "boshuAvg30d": 191.6,
        "heikinAvg30d": 1.364
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 664.9,
        "saikou": 2.28,
        "heikin": 1.16,
        "boshuAvg30d": 192.2,
        "heikinAvg30d": 1.485
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 610.093,
        "saikou": 1.49,
        "heikin": 0.77,
        "boshuAvg30d": 191.3,
        "heikinAvg30d": 0.936
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 602.808,
        "saikou": 1.48,
        "heikin": 0.77,
        "boshuAvg30d": 191.3,
        "heikinAvg30d": 0.897
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 615.651,
        "saikou": 2.29,
        "heikin": 1.36,
        "boshuAvg30d": 191.3,
        "heikinAvg30d": 1.364
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 615.898,
        "saikou": 3.7,
        "heikin": 1.52,
        "boshuAvg30d": 190.8,
        "heikinAvg30d": 1.341
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 537.437,
        "saikou": 3.29,
        "heikin": 1.61,
        "boshuAvg30d": 190.3,
        "heikinAvg30d": 1.217
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 504.904,
        "saikou": 1.94,
        "heikin": 0.89,
        "boshuAvg30d": 190.3,
        "heikinAvg30d": 1.454
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 493.247,
        "saikou": 1.62,
        "heikin": 0.83,
        "boshuAvg30d": 189.3,
        "heikinAvg30d": 1.23
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 477.02,
        "saikou": 3.63,
        "heikin": 1.14,
        "boshuAvg30d": 189.3,
        "heikinAvg30d": 1.22
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 457.702,
        "saikou": 3.63,
        "heikin": 1.68,
        "boshuAvg30d": 189.3,
        "heikinAvg30d": 1.236
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 437.71,
        "saikou": 3.56,
        "heikin": 2.15,
        "boshuAvg30d": 189.3,
        "heikinAvg30d": 1.337
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 464.285,
        "saikou": 3.15,
        "heikin": 1.64,
        "boshuAvg30d": 189.3,
        "heikinAvg30d": 1.296
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 432.298,
        "saikou": 2.73,
        "heikin": 1.23,
        "boshuAvg30d": 185.4,
        "heikinAvg30d": 1.268
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 416.572,
        "saikou": 4.53,
        "heikin": 0.92,
        "boshuAvg30d": 186.3,
        "heikinAvg30d": 1.049
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 430.47,
        "saikou": 2.01,
        "heikin": 0.95,
        "boshuAvg30d": 186.3,
        "heikinAvg30d": 1.077
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 441.983,
        "saikou": 1.52,
        "heikin": 0.73,
        "boshuAvg30d": 186.3,
        "heikinAvg30d": 1.015
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 445.963,
        "saikou": 1.52,
        "heikin": 0.66,
        "boshuAvg30d": 185.7,
        "heikinAvg30d": 0.973
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 445.963,
        "saikou": 4.17,
        "heikin": 1,
        "boshuAvg30d": 185.3,
        "heikinAvg30d": 0.972
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 455.362,
        "saikou": 3.23,
        "heikin": 0.79,
        "boshuAvg30d": 185.3,
        "heikinAvg30d": 1.023
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 476.065,
        "saikou": 1.05,
        "heikin": 0.44,
        "boshuAvg30d": 184.3,
        "heikinAvg30d": 0.832
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 503.014,
        "saikou": 0.73,
        "heikin": 0.49,
        "boshuAvg30d": 184.3,
        "heikinAvg30d": 1.004
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 480.029,
        "saikou": 0.96,
        "heikin": 0.5,
        "boshuAvg30d": 184.3,
        "heikinAvg30d": 1.031
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 484.926,
        "saikou": 0.84,
        "heikin": 0.45,
        "boshuAvg30d": 182.3,
        "heikinAvg30d": 1.052
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 494.871,
        "saikou": 0.98,
        "heikin": 0.58,
        "boshuAvg30d": 180.3,
        "heikinAvg30d": 1.149
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 363.683,
        "saikou": 1.67,
        "heikin": 0.97,
        "boshuAvg30d": 179.3,
        "heikinAvg30d": 1.07
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 347.837,
        "saikou": 3.31,
        "heikin": 1.61,
        "boshuAvg30d": 78.5,
        "heikinAvg30d": 1.878
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 320.984,
        "saikou": 5.88,
        "heikin": 1.3,
        "boshuAvg30d": 78.5,
        "heikinAvg30d": 1.602
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 342.426,
        "saikou": 6.97,
        "heikin": 1.47,
        "boshuAvg30d": 78.5,
        "heikinAvg30d": 1.659
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 334.444,
        "saikou": 6.97,
        "heikin": 1.58,
        "boshuAvg30d": 78.0,
        "heikinAvg30d": 1.659
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 330.595,
        "saikou": 6.97,
        "heikin": 1.53,
        "boshuAvg30d": 77.5,
        "heikinAvg30d": 1.705
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 334.193,
        "saikou": 6.97,
        "heikin": 1.46,
        "boshuAvg30d": 77.0,
        "heikinAvg30d": 1.71
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 357.001,
        "saikou": 6.97,
        "heikin": 1.27,
        "boshuAvg30d": 75.5,
        "heikinAvg30d": 1.689
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 334.229,
        "saikou": 6.97,
        "heikin": 1.21,
        "boshuAvg30d": 75.5,
        "heikinAvg30d": 1.694
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 339.95,
        "saikou": 6.14,
        "heikin": 1.01,
        "boshuAvg30d": 75.5,
        "heikinAvg30d": 1.624
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 328.116,
        "saikou": 6.29,
        "heikin": 1.05,
        "boshuAvg30d": 75.5,
        "heikinAvg30d": 1.626
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 331.994,
        "saikou": 5.24,
        "heikin": 1.17,
        "boshuAvg30d": 75.5,
        "heikinAvg30d": 1.525
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 328.504,
        "saikou": 4.58,
        "heikin": 1.14,
        "boshuAvg30d": 75.5,
        "heikinAvg30d": 1.591
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 352.554,
        "saikou": 4.61,
        "heikin": 2.01,
        "boshuAvg30d": 85.5,
        "heikinAvg30d": 1.837
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 330.168,
        "saikou": 6.77,
        "heikin": 2.7,
        "boshuAvg30d": 89.9,
        "heikinAvg30d": 2.187
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 320.184,
        "saikou": 6.88,
        "heikin": 3.33,
        "boshuAvg30d": 92.9,
        "heikinAvg30d": 2.353
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 313.284,
        "saikou": 6.58,
        "heikin": 2.82,
        "boshuAvg30d": 94.9,
        "heikinAvg30d": 2.235
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 302.088,
        "saikou": 6.63,
        "heikin": 2.71,
        "boshuAvg30d": 94.9,
        "heikinAvg30d": 2.228
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 298.544,
        "saikou": 7.8,
        "heikin": 2.55,
        "boshuAvg30d": 94.9,
        "heikinAvg30d": 2.36
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 336.317,
        "saikou": 6.97,
        "heikin": 2.71,
        "boshuAvg30d": 99.9,
        "heikinAvg30d": 2.215
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 235.552,
        "saikou": 6.97,
        "heikin": 2.87,
        "boshuAvg30d": 99.9,
        "heikinAvg30d": 3.239
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 209.429,
        "saikou": 6.97,
        "heikin": 3.27,
        "boshuAvg30d": 100.5,
        "heikinAvg30d": 3.566
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 176.859,
        "saikou": 6.97,
        "heikin": 3.91,
        "boshuAvg30d": 99.9,
        "heikinAvg30d": 3.502
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 176.804,
        "saikou": 6.97,
        "heikin": 3.51,
        "boshuAvg30d": 99.5,
        "heikinAvg30d": 3.169
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 174.806,
        "saikou": 6.97,
        "heikin": 3.41,
        "boshuAvg30d": 98.5,
        "heikinAvg30d": 3.23
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 142.958,
        "saikou": 6.97,
        "heikin": 3.27,
        "boshuAvg30d": 94.5,
        "heikinAvg30d": 3.46
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 146.946,
        "saikou": 6.97,
        "heikin": 3.31,
        "boshuAvg30d": 94.5,
        "heikinAvg30d": 3.445
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 171.194,
        "saikou": 6.97,
        "heikin": 3.23,
        "boshuAvg30d": 94.5,
        "heikinAvg30d": 2.549
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 161.677,
        "saikou": 9.84,
        "heikin": 3.15,
        "boshuAvg30d": 93.9,
        "heikinAvg30d": 2.544
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 153.62,
        "saikou": 6.97,
        "heikin": 2.92,
        "boshuAvg30d": 93.9,
        "heikinAvg30d": 2.685
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 155.618,
        "saikou": 9.47,
        "heikin": 3.11,
        "boshuAvg30d": 93.9,
        "heikinAvg30d": 2.791
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 217.123,
        "saikou": 9.47,
        "heikin": 3.09,
        "boshuAvg30d": 92.5,
        "heikinAvg30d": 2.859
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 232.983,
        "saikou": 9.47,
        "heikin": 3.29,
        "boshuAvg30d": 92.5,
        "heikinAvg30d": 2.739
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 208.193,
        "saikou": 9.47,
        "heikin": 4.48,
        "boshuAvg30d": 92.5,
        "heikinAvg30d": 2.862
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 262.953,
        "saikou": 9.67,
        "heikin": 4.55,
        "boshuAvg30d": 91.5,
        "heikinAvg30d": 3.423
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 268.831,
        "saikou": 9.67,
        "heikin": 4.52,
        "boshuAvg30d": 91.5,
        "heikinAvg30d": 3.374
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 269.047,
        "saikou": 9.47,
        "heikin": 3.7,
        "boshuAvg30d": 91.0,
        "heikinAvg30d": 2.794
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 250.479,
        "saikou": 9.47,
        "heikin": 3.04,
        "boshuAvg30d": 89.6,
        "heikinAvg30d": 3.134
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 252.56,
        "saikou": 9.47,
        "heikin": 3.03,
        "boshuAvg30d": 89.0,
        "heikinAvg30d": 3.09
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 258.35,
        "saikou": 9.47,
        "heikin": 2.12,
        "boshuAvg30d": 89.6,
        "heikinAvg30d": 2.306
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 260.339,
        "saikou": 9.47,
        "heikin": 2.42,
        "boshuAvg30d": 89.6,
        "heikinAvg30d": 2.312
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 252.433,
        "saikou": 9.47,
        "heikin": 2.37,
        "boshuAvg30d": 89.6,
        "heikinAvg30d": 2.228
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 256.616,
        "saikou": 9.47,
        "heikin": 2.05,
        "boshuAvg30d": 89.6,
        "heikinAvg30d": 2.119
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 256.3,
        "saikou": 3.47,
        "heikin": 1.39,
        "boshuAvg30d": 91.0,
        "heikinAvg30d": 2.004
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 237.836,
        "saikou": 4.27,
        "heikin": 1.76,
        "boshuAvg30d": 91.0,
        "heikinAvg30d": 2.319
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 243.057,
        "saikou": 4.37,
        "heikin": 1.81,
        "boshuAvg30d": 91.0,
        "heikinAvg30d": 2.317
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 246.057,
        "saikou": 3.41,
        "heikin": 1.5,
        "boshuAvg30d": 89.6,
        "heikinAvg30d": 2.057
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 235.967,
        "saikou": 3.72,
        "heikin": 1.53,
        "boshuAvg30d": 88.0,
        "heikinAvg30d": 2.044
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 244.869,
        "saikou": 2.94,
        "heikin": 1.56,
        "boshuAvg30d": 85.0,
        "heikinAvg30d": 1.836
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 26.9,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.713
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 6.5,
        "heikin": 0.84,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.481
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 6.5,
        "heikin": 0.84,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.214
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 3.783
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.35,
        "boshuAvg30d": 59.4,
        "heikinAvg30d": 3.924
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.35,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.067
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7.65,
        "heikin": 7.06,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 5.511
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.35,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 5.563
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.95,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.343
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.24,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.473
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.36,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.03
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7.35,
        "heikin": 6.91,
        "boshuAvg30d": 60.4,
        "heikinAvg30d": 4.259
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 6.1,
        "heikin": 6.1,
        "boshuAvg30d": 64.4,
        "heikinAvg30d": 4.56
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 7.6,
        "heikin": 5.96,
        "boshuAvg30d": 65.4,
        "heikinAvg30d": 4.623
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 5.1,
        "heikin": 5.1,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.245
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 7,
        "boshuAvg30d": 67.4,
        "heikinAvg30d": 4.283
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 8.9,
        "heikin": 7.93,
        "boshuAvg30d": 67.4,
        "heikinAvg30d": 5.46
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 8.1,
        "boshuAvg30d": 67.4,
        "heikinAvg30d": 4.635
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.24,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.088
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.24,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.157
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.02,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.441
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 8.93,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 4.958
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.94,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.453
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.97,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 4.716
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 66.937,
        "saikou": 10,
        "heikin": 1.34,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 3.203
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 66.937,
        "saikou": 10,
        "heikin": 1.34,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 3.695
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 8.79,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 5.57
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.55,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 6.007
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.55,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 6.764
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.97,
        "boshuAvg30d": 68.4,
        "heikinAvg30d": 6.89
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.1,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.763
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 8.65,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 7.025
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.02,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 6.485
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 8.83,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 5.718
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 8.25,
        "heikin": 7.13,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 6.078
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 7.75,
        "heikin": 6.91,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 5.757
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 63.898,
        "saikou": 9.35,
        "heikin": 9.11,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.574
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 63.898,
        "saikou": 8.76,
        "heikin": 8.52,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.609
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 8.64,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.173
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 7.64,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 6.504
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8.05,
        "heikin": 7.59,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.955
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 7.53,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 5.005
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 5.95,
        "heikin": 4.95,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 4.588
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 7.56,
        "heikin": 7.14,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 4.12
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 7.82,
        "heikin": 7.37,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 5.437
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 43.872,
        "saikou": 7.82,
        "heikin": 7.34,
        "boshuAvg30d": 65.4,
        "heikinAvg30d": 5.128
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 4,
        "heikin": 3.76,
        "boshuAvg30d": 65.4,
        "heikinAvg30d": 4.861
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 3.45,
        "heikin": 3.35,
        "boshuAvg30d": 64.4,
        "heikinAvg30d": 3.043
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 155.158,
        "saikou": 3.43,
        "heikin": 0.66,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 2.944
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 161.485,
        "saikou": 7.4,
        "heikin": 1.72,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 2.676
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 137.871,
        "saikou": 7.4,
        "heikin": 3,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 2.835
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 137.528,
        "saikou": 8.2,
        "heikin": 2.22,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 2.608
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 137.528,
        "saikou": 8.39,
        "heikin": 3.94,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 3.12
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 137.528,
        "saikou": 8.3,
        "heikin": 3.33,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 3.67
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 151.401,
        "saikou": 8.39,
        "heikin": 3.82,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 4.017
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 83.897,
        "saikou": 8.39,
        "heikin": 7.61,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 4.027
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 83.897,
        "saikou": 8.49,
        "heikin": 6.8,
        "boshuAvg30d": 261.9,
        "heikinAvg30d": 3.681
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 83.897,
        "saikou": 8.49,
        "heikin": 6.49,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 3.139
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 81.957,
        "saikou": 8.49,
        "heikin": 6.38,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 2.871
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 83.897,
        "saikou": 8.49,
        "heikin": 5.24,
        "boshuAvg30d": 262.5,
        "heikinAvg30d": 2.957
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 83.897,
        "saikou": 6.14,
        "heikin": 3.25,
        "boshuAvg30d": 272.5,
        "heikinAvg30d": 3.392
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 81.9,
        "saikou": 7.4,
        "heikin": 4.35,
        "boshuAvg30d": 276.5,
        "heikinAvg30d": 3.573
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 83.897,
        "saikou": 7.4,
        "heikin": 4.46,
        "boshuAvg30d": 280.9,
        "heikinAvg30d": 4.189
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 88.897,
        "saikou": 10,
        "heikin": 4.68,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 4.122
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 73.897,
        "saikou": 10,
        "heikin": 5.54,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 4.335
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 83.897,
        "saikou": 7.4,
        "heikin": 4.71,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 4.744
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 83.897,
        "saikou": 8.3,
        "heikin": 5.78,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 4.633
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 83.897,
        "saikou": 8.3,
        "heikin": 5.92,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 4.771
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 84.402,
        "saikou": 10,
        "heikin": 6.36,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 4.699
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 81.912,
        "saikou": 8.3,
        "heikin": 6.26,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 4.565
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 83.897,
        "saikou": 8.2,
        "heikin": 6.31,
        "boshuAvg30d": 283.1,
        "heikinAvg30d": 4.408
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 142.733,
        "saikou": 9.99,
        "heikin": 3.97,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 4.017
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 138.885,
        "saikou": 8.2,
        "heikin": 3.7,
        "boshuAvg30d": 282.1,
        "heikinAvg30d": 3.476
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 151.208,
        "saikou": 8.3,
        "heikin": 3.47,
        "boshuAvg30d": 282.1,
        "heikinAvg30d": 3.631
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 141.05,
        "saikou": 8.79,
        "heikin": 4.48,
        "boshuAvg30d": 282.1,
        "heikinAvg30d": 4.485
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 78.424,
        "saikou": 8.79,
        "heikin": 7.54,
        "boshuAvg30d": 282.1,
        "heikinAvg30d": 5.742
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 80.107,
        "saikou": 8.79,
        "heikin": 7.41,
        "boshuAvg30d": 282.1,
        "heikinAvg30d": 6.116
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 80.107,
        "saikou": 8.79,
        "heikin": 7.57,
        "boshuAvg30d": 282.1,
        "heikinAvg30d": 6.151
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 80.107,
        "saikou": 8.79,
        "heikin": 7.44,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 5.665
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 80.107,
        "saikou": 8.79,
        "heikin": 7.58,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 5.822
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 80.107,
        "saikou": 8.2,
        "heikin": 6.49,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 4.77
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 80.107,
        "saikou": 8.2,
        "heikin": 6.51,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 4.504
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 80.107,
        "saikou": 8.2,
        "heikin": 6.16,
        "boshuAvg30d": 280.9,
        "heikinAvg30d": 5.075
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 80.107,
        "saikou": 7.7,
        "heikin": 6.55,
        "boshuAvg30d": 279.9,
        "heikinAvg30d": 5.112
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 78.147,
        "saikou": 8.17,
        "heikin": 6.62,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 5.437
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 78.147,
        "saikou": 9.99,
        "heikin": 7.19,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 5.74
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 80.107,
        "saikou": 8.2,
        "heikin": 7.16,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 5.941
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 80.107,
        "saikou": 8.2,
        "heikin": 7.24,
        "boshuAvg30d": 278.1,
        "heikinAvg30d": 5.602
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 78.122,
        "saikou": 8.2,
        "heikin": 7.21,
        "boshuAvg30d": 277.6,
        "heikinAvg30d": 5.796
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 81.912,
        "saikou": 7.4,
        "heikin": 4.7,
        "boshuAvg30d": 278.1,
        "heikinAvg30d": 4.252
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 83.897,
        "saikou": 7.4,
        "heikin": 4.61,
        "boshuAvg30d": 278.1,
        "heikinAvg30d": 4.092
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 83.897,
        "saikou": 7.4,
        "heikin": 4.88,
        "boshuAvg30d": 278.1,
        "heikinAvg30d": 4.159
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 83.897,
        "saikou": 7.4,
        "heikin": 4.6,
        "boshuAvg30d": 278.1,
        "heikinAvg30d": 4.311
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 78.328,
        "saikou": 7.4,
        "heikin": 4.44,
        "boshuAvg30d": 276.1,
        "heikinAvg30d": 4.149
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 78.328,
        "saikou": 7.4,
        "heikin": 4.18,
        "boshuAvg30d": 274.5,
        "heikinAvg30d": 3.648
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 76.369,
        "saikou": 7.4,
        "heikin": 3.68,
        "boshuAvg30d": 271.9,
        "heikinAvg30d": 3.16
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 158.569,
        "saikou": 1.2,
        "heikin": 1.04,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.215
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 158.569,
        "saikou": 1.2,
        "heikin": 1.04,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.12
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 160.189,
        "saikou": 1.2,
        "heikin": 1.04,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.092
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 162.179,
        "saikou": 1.2,
        "heikin": 1.04,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.878
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 162.179,
        "saikou": 1.2,
        "heikin": 1.04,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.898
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 162.179,
        "saikou": 1.23,
        "heikin": 0.88,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.199
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 183.021,
        "saikou": 1.2,
        "heikin": 0.91,
        "boshuAvg30d": 112.4,
        "heikinAvg30d": 2.553
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 183.021,
        "saikou": 1.5,
        "heikin": 0.93,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.042
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 183.021,
        "saikou": 1.2,
        "heikin": 1.03,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.794
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 208.475,
        "saikou": 1.3,
        "heikin": 0.76,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.017
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 184.689,
        "saikou": 1.56,
        "heikin": 1.22,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.373
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 184.689,
        "saikou": 1.56,
        "heikin": 1.25,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.401
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 182.792,
        "saikou": 3.8,
        "heikin": 2.01,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.442
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 182.792,
        "saikou": 1.56,
        "heikin": 1.24,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.627
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 182.792,
        "saikou": 3.8,
        "heikin": 2.07,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 4.074
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 182.792,
        "saikou": 3.8,
        "heikin": 2.12,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 3.782
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 182.792,
        "saikou": 1.66,
        "heikin": 1.64,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 4.19
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 182.792,
        "saikou": 1.28,
        "heikin": 1.28,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 3.49
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 195.519,
        "saikou": 0.98,
        "heikin": 0.89,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 3.178
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 193.529,
        "saikou": 2.51,
        "heikin": 1.05,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 2.949
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 191.629,
        "saikou": 1.56,
        "heikin": 1,
        "boshuAvg30d": 122.4,
        "heikinAvg30d": 2.873
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 167.763,
        "saikou": 1.74,
        "heikin": 1.14,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.6
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 167.763,
        "saikou": 2.29,
        "heikin": 1.18,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.659
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 167.763,
        "saikou": 2.29,
        "heikin": 1.15,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.507
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 168.043,
        "saikou": 1.56,
        "heikin": 0.7,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 2.16
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 168.043,
        "saikou": 2.29,
        "heikin": 0.97,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 2.187
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 169.663,
        "saikou": 2.29,
        "heikin": 1.33,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 2.474
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 169.663,
        "saikou": 2.29,
        "heikin": 1.29,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 2.621
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 158.926,
        "saikou": 2.29,
        "heikin": 1.4,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 2.613
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 182.792,
        "saikou": 2.29,
        "heikin": 1.47,
        "boshuAvg30d": 120.0,
        "heikinAvg30d": 2.89
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 182.792,
        "saikou": 2,
        "heikin": 1.4,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 3.472
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 180.892,
        "saikou": 2.29,
        "heikin": 1.68,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.073
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 182.792,
        "saikou": 3.18,
        "heikin": 1.97,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.322
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 158.926,
        "saikou": 5,
        "heikin": 2.52,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.645
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 160.398,
        "saikou": 2.31,
        "heikin": 2.3,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.736
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 160.398,
        "saikou": 2.69,
        "heikin": 1.95,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.683
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 161.278,
        "saikou": 2.29,
        "heikin": 1.94,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.967
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 161.278,
        "saikou": 2.29,
        "heikin": 1.84,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.696
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 161.278,
        "saikou": 1.56,
        "heikin": 1.54,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.525
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 163.268,
        "saikou": 1.56,
        "heikin": 1.56,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.292
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 187.134,
        "saikou": 2.15,
        "heikin": 1.72,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 4.504
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 187.134,
        "saikou": 2.29,
        "heikin": 1.94,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 4.492
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 187.134,
        "saikou": 1.56,
        "heikin": 1.53,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 3.899
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 187.134,
        "saikou": 1.66,
        "heikin": 1.51,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 3.442
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 214.256,
        "saikou": 1.56,
        "heikin": 1.29,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 3.527
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 185.662,
        "saikou": 1.3,
        "heikin": 1.28,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 3.135
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 185.662,
        "saikou": 2.29,
        "heikin": 1.44,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 3.16
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 185.662,
        "saikou": 2.29,
        "heikin": 1.54,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.481
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 159.043,
        "saikou": 1.6,
        "heikin": 0.46,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.885
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 159.043,
        "saikou": 1.6,
        "heikin": 0.46,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.795
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 159.043,
        "saikou": 1.6,
        "heikin": 0.46,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.784
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 161.026,
        "saikou": 1.6,
        "heikin": 0.46,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.785
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 161.026,
        "saikou": 1.6,
        "heikin": 0.46,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.841
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 161.026,
        "saikou": 1.6,
        "heikin": 0.52,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.82
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 134.526,
        "saikou": 1.6,
        "heikin": 0.67,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.833
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 121.983,
        "saikou": 1.7,
        "heikin": 0.71,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.794
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 105.526,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.845
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 105.526,
        "saikou": 1.6,
        "heikin": 0.89,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.864
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 105.526,
        "saikou": 1.7,
        "heikin": 1.14,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.872
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 105.526,
        "saikou": 1.7,
        "heikin": 1.14,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.887
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 74.526,
        "saikou": 1.7,
        "heikin": 1.62,
        "boshuAvg30d": 43.7,
        "heikinAvg30d": 1.025
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 74.526,
        "saikou": 1.7,
        "heikin": 1.62,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 1.054
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 74.526,
        "saikou": 1.7,
        "heikin": 1.62,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 1.036
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 74.526,
        "saikou": 1.7,
        "heikin": 1.63,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 1.017
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 75.526,
        "saikou": 1.69,
        "heikin": 1.6,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 1.052
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 0.93,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 0.997
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 0.95,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.975
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 130.826,
        "saikou": 2.15,
        "heikin": 1.43,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.953
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 130.826,
        "saikou": 1.89,
        "heikin": 1.37,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 0.877
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 1.27,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 0.932
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.31,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 0.939
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.35,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 0.924
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 125.043,
        "saikou": 1.6,
        "heikin": 1.35,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 0.947
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 125.043,
        "saikou": 1.6,
        "heikin": 1.35,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 0.967
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 1.38,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 0.921
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 130.826,
        "saikou": 1.7,
        "heikin": 1.37,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 0.882
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 130.826,
        "saikou": 1.7,
        "heikin": 1.37,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.924
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 130.826,
        "saikou": 1.7,
        "heikin": 1.31,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 0.964
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 107.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 1.074
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 106.326,
        "saikou": 1.71,
        "heikin": 1.26,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 1.08
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 78.326,
        "saikou": 1.91,
        "heikin": 1.63,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 1.183
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 78.326,
        "saikou": 4,
        "heikin": 2.06,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 1.198
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 78.326,
        "saikou": 2.42,
        "heikin": 1.65,
        "boshuAvg30d": 43.7,
        "heikinAvg30d": 1.242
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 76.343,
        "saikou": 3.4,
        "heikin": 1.66,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 1.214
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 63.343,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.239
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 63.343,
        "saikou": 3.05,
        "heikin": 1.67,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.202
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 63.343,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.161
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 63.343,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.198
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 63.343,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.139
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 63.343,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.209
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 106.543,
        "saikou": 1.7,
        "heikin": 1.23,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.071
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 110.343,
        "saikou": 1.6,
        "heikin": 0.71,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.046
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 0.92,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.002
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 112.326,
        "saikou": 1.6,
        "heikin": 0.7,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 0.97
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 1.18,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 0.994
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 1.22,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.994
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 209.762,
        "saikou": 6.82,
        "heikin": 4.91,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.454
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 213.685,
        "saikou": 6.46,
        "heikin": 4.7,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.541
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 219.559,
        "saikou": 6.52,
        "heikin": 4.71,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.536
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 225.6,
        "saikou": 6.46,
        "heikin": 4.68,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.487
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 233.364,
        "saikou": 6.55,
        "heikin": 4.71,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.273
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 229.575,
        "saikou": 6.67,
        "heikin": 4.22,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.582
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 259.962,
        "saikou": 6.79,
        "heikin": 4.26,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.365
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 254.272,
        "saikou": 6.77,
        "heikin": 4.24,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.355
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 252.19,
        "saikou": 7.03,
        "heikin": 4.41,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.406
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 259.12,
        "saikou": 7.27,
        "heikin": 4.57,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.528
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 262.98,
        "saikou": 7.38,
        "heikin": 4.65,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.694
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 259.115,
        "saikou": 7.28,
        "heikin": 4.58,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 3.924
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 253.767,
        "saikou": 7.67,
        "heikin": 4.79,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 4.219
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 287.969,
        "saikou": 8.54,
        "heikin": 4.03,
        "boshuAvg30d": 168.6,
        "heikinAvg30d": 4.551
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 289.858,
        "saikou": 8.24,
        "heikin": 3.91,
        "boshuAvg30d": 169.6,
        "heikinAvg30d": 4.405
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 255.765,
        "saikou": 7.91,
        "heikin": 4.9,
        "boshuAvg30d": 170.6,
        "heikinAvg30d": 4.21
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 251.876,
        "saikou": 7.45,
        "heikin": 4.23,
        "boshuAvg30d": 170.6,
        "heikinAvg30d": 4.377
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 249.916,
        "saikou": 7.48,
        "heikin": 5.06,
        "boshuAvg30d": 170.6,
        "heikinAvg30d": 4.33
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 237.402,
        "saikou": 6.81,
        "heikin": 4.3,
        "boshuAvg30d": 174.2,
        "heikinAvg30d": 4.25
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 250.275,
        "saikou": 5.93,
        "heikin": 3.76,
        "boshuAvg30d": 175.2,
        "heikinAvg30d": 4.246
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 211.965,
        "saikou": 4.02,
        "heikin": 2.87,
        "boshuAvg30d": 176.2,
        "heikinAvg30d": 4.575
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 144.183,
        "saikou": 2.98,
        "heikin": 2.12,
        "boshuAvg30d": 177.2,
        "heikinAvg30d": 4.031
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 134.284,
        "saikou": 2.46,
        "heikin": 1.85,
        "boshuAvg30d": 177.2,
        "heikinAvg30d": 3.618
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 152.393,
        "saikou": 2.46,
        "heikin": 1.97,
        "boshuAvg30d": 177.2,
        "heikinAvg30d": 3.27
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 164.021,
        "saikou": 2.16,
        "heikin": 1.7,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 3.167
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 155.258,
        "saikou": 2.16,
        "heikin": 1.75,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 3.149
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 211.203,
        "saikou": 2.35,
        "heikin": 1.63,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 3.824
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 222.987,
        "saikou": 4.35,
        "heikin": 3.5,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 4.415
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 242.607,
        "saikou": 6.08,
        "heikin": 4.01,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 4.326
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 231.728,
        "saikou": 6.61,
        "heikin": 4.29,
        "boshuAvg30d": 173.7,
        "heikinAvg30d": 4.826
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 244.77,
        "saikou": 7.55,
        "heikin": 5.13,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 4.897
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 245.617,
        "saikou": 8.93,
        "heikin": 5.76,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 5.436
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 220.282,
        "saikou": 9.69,
        "heikin": 5.61,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 5.518
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 198.342,
        "saikou": 10,
        "heikin": 6.02,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 6.096
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 233.774,
        "saikou": 10,
        "heikin": 4.4,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 6.243
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 232.876,
        "saikou": 9.74,
        "heikin": 6.52,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 6.043
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 217.839,
        "saikou": 10,
        "heikin": 4.37,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 6.248
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 238.611,
        "saikou": 10,
        "heikin": 5.99,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 6.099
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 240.579,
        "saikou": 9.37,
        "heikin": 5.06,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 6.174
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 240.567,
        "saikou": 9.24,
        "heikin": 4.52,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 5.901
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 269.952,
        "saikou": 8.95,
        "heikin": 4.34,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 5.571
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 252.589,
        "saikou": 8.85,
        "heikin": 3.9,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 5.539
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 253.979,
        "saikou": 8.85,
        "heikin": 3.95,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 5.468
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 220.467,
        "saikou": 8.64,
        "heikin": 4.95,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 5.159
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 226.577,
        "saikou": 8.12,
        "heikin": 5.08,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 4.712
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 231.464,
        "saikou": 7.69,
        "heikin": 4.79,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 4.339
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 217.814,
        "saikou": 7.45,
        "heikin": 4.66,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 4.015
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 223.578,
        "saikou": 6.38,
        "heikin": 3.99,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 3.682
      }
    ]
  }
};
