// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/23〜2026/12/22）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-23",
  "fetchedAt": "2026-12-23",
  "avgWindowLabel": "過去30日平均（2026/11/23〜2026/12/22）",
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
      "ouatsu": 1665.702,
      "saikou": 9.6,
      "heikin": 2.06,
      "boshuAvg30d": 1036.8,
      "heikinAvg30d": 2.308
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1888.274,
      "saikou": 10,
      "heikin": 2.13,
      "boshuAvg30d": 1036.8,
      "heikinAvg30d": 2.359
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1824.353,
      "saikou": 10,
      "heikin": 1.93,
      "boshuAvg30d": 1036.8,
      "heikinAvg30d": 2.204
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1846.638,
      "saikou": 10,
      "heikin": 2.3,
      "boshuAvg30d": 1035.8,
      "heikinAvg30d": 2.251
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1885.241,
      "saikou": 10,
      "heikin": 2.22,
      "boshuAvg30d": 1030.5,
      "heikinAvg30d": 2.264
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 982,
      "ouatsu": 1727.935,
      "saikou": 10,
      "heikin": 1.88,
      "boshuAvg30d": 1030.2,
      "heikinAvg30d": 2.363
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1781.375,
      "saikou": 9.91,
      "heikin": 2.33,
      "boshuAvg30d": 1034.7,
      "heikinAvg30d": 2.454
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1755.135,
      "saikou": 10,
      "heikin": 2.34,
      "boshuAvg30d": 1037.2,
      "heikinAvg30d": 2.515
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1729.505,
      "saikou": 10,
      "heikin": 2.02,
      "boshuAvg30d": 1037.9,
      "heikinAvg30d": 2.48
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 1749.112,
      "saikou": 9.91,
      "heikin": 2.42,
      "boshuAvg30d": 1039.9,
      "heikinAvg30d": 2.435
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 1658.872,
      "saikou": 10,
      "heikin": 2.01,
      "boshuAvg30d": 1039.9,
      "heikinAvg30d": 2.461
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1654.317,
      "saikou": 10,
      "heikin": 2.39,
      "boshuAvg30d": 1039.9,
      "heikinAvg30d": 2.49
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1639.815,
      "saikou": 9.7,
      "heikin": 2.05,
      "boshuAvg30d": 1100.4,
      "heikinAvg30d": 2.575
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 1628.874,
      "saikou": 10,
      "heikin": 2.61,
      "boshuAvg30d": 1123.9,
      "heikinAvg30d": 2.882
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 1651.55,
      "saikou": 9.7,
      "heikin": 2.77,
      "boshuAvg30d": 1144.4,
      "heikinAvg30d": 3.033
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 1812.859,
      "saikou": 10,
      "heikin": 3.4,
      "boshuAvg30d": 1158.6,
      "heikinAvg30d": 3.003
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 1821.542,
      "saikou": 9.7,
      "heikin": 2.83,
      "boshuAvg30d": 1158.6,
      "heikinAvg30d": 2.918
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1744.368,
      "saikou": 9.91,
      "heikin": 3.22,
      "boshuAvg30d": 1158.6,
      "heikinAvg30d": 2.968
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1030,
      "ouatsu": 1715.829,
      "saikou": 9.6,
      "heikin": 2.32,
      "boshuAvg30d": 1102.5,
      "heikinAvg30d": 2.841
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1035,
      "ouatsu": 1654.434,
      "saikou": 9.7,
      "heikin": 2.17,
      "boshuAvg30d": 1107.6,
      "heikinAvg30d": 2.94
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1041,
      "ouatsu": 1705.958,
      "saikou": 9.7,
      "heikin": 2.29,
      "boshuAvg30d": 1107.4,
      "heikinAvg30d": 2.938
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1042,
      "ouatsu": 1779.275,
      "saikou": 9.6,
      "heikin": 2.14,
      "boshuAvg30d": 1109.2,
      "heikinAvg30d": 2.836
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1038,
      "ouatsu": 1815.633,
      "saikou": 9.7,
      "heikin": 2.07,
      "boshuAvg30d": 1104.5,
      "heikinAvg30d": 2.759
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1038,
      "ouatsu": 1659.3,
      "saikou": 9.1,
      "heikin": 2.07,
      "boshuAvg30d": 1104.5,
      "heikinAvg30d": 2.703
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1027,
      "ouatsu": 1894.005,
      "saikou": 6.2,
      "heikin": 1.98,
      "boshuAvg30d": 1094.2,
      "heikinAvg30d": 2.416
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1027,
      "ouatsu": 1921.627,
      "saikou": 5.88,
      "heikin": 1.89,
      "boshuAvg30d": 1094.2,
      "heikinAvg30d": 2.487
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1027,
      "ouatsu": 1746.307,
      "saikou": 8.9,
      "heikin": 1.99,
      "boshuAvg30d": 1094.2,
      "heikinAvg30d": 2.669
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1021,
      "ouatsu": 1783.533,
      "saikou": 7.04,
      "heikin": 2.01,
      "boshuAvg30d": 1088.8,
      "heikinAvg30d": 2.903
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1020,
      "ouatsu": 1721.49,
      "saikou": 7.48,
      "heikin": 2.02,
      "boshuAvg30d": 1084.9,
      "heikinAvg30d": 2.893
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1016,
      "ouatsu": 1786.664,
      "saikou": 8.4,
      "heikin": 2.15,
      "boshuAvg30d": 1080.4,
      "heikinAvg30d": 3.081
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1087,
      "ouatsu": 1764.559,
      "saikou": 9.39,
      "heikin": 2.7,
      "boshuAvg30d": 1142.8,
      "heikinAvg30d": 3.067
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1088,
      "ouatsu": 1891.141,
      "saikou": 9.7,
      "heikin": 2.24,
      "boshuAvg30d": 1143.5,
      "heikinAvg30d": 3.303
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1089,
      "ouatsu": 1718.527,
      "saikou": 9.91,
      "heikin": 2.71,
      "boshuAvg30d": 1144.2,
      "heikinAvg30d": 3.416
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1085,
      "ouatsu": 1575.091,
      "saikou": 9.91,
      "heikin": 3.07,
      "boshuAvg30d": 1140.8,
      "heikinAvg30d": 3.497
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1083,
      "ouatsu": 1475.829,
      "saikou": 9.98,
      "heikin": 3.56,
      "boshuAvg30d": 1137.8,
      "heikinAvg30d": 3.486
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1078,
      "ouatsu": 1386.998,
      "saikou": 10,
      "heikin": 3.56,
      "boshuAvg30d": 1132.8,
      "heikinAvg30d": 3.459
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1358.73,
      "saikou": 9.7,
      "heikin": 2.77,
      "boshuAvg30d": 1129.2,
      "heikinAvg30d": 3.443
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1327.727,
      "saikou": 9.8,
      "heikin": 2.58,
      "boshuAvg30d": 1128.5,
      "heikinAvg30d": 3.39
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1432.144,
      "saikou": 10,
      "heikin": 3.12,
      "boshuAvg30d": 1129.2,
      "heikinAvg30d": 3.218
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1399.504,
      "saikou": 10,
      "heikin": 2.97,
      "boshuAvg30d": 1126.5,
      "heikinAvg30d": 3.129
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1491.827,
      "saikou": 10,
      "heikin": 3.2,
      "boshuAvg30d": 1122.4,
      "heikinAvg30d": 3.088
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1067,
      "ouatsu": 1497.361,
      "saikou": 10,
      "heikin": 3.04,
      "boshuAvg30d": 1121.2,
      "heikinAvg30d": 2.972
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 977,
      "ouatsu": 1684.414,
      "saikou": 9.91,
      "heikin": 2.31,
      "boshuAvg30d": 1031.5,
      "heikinAvg30d": 2.881
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 978,
      "ouatsu": 1749.023,
      "saikou": 9.7,
      "heikin": 3.28,
      "boshuAvg30d": 1033.0,
      "heikinAvg30d": 2.995
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 978,
      "ouatsu": 1740.587,
      "saikou": 9.91,
      "heikin": 2.83,
      "boshuAvg30d": 1032.8,
      "heikinAvg30d": 2.933
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 969,
      "ouatsu": 1536.563,
      "saikou": 9.7,
      "heikin": 1.96,
      "boshuAvg30d": 1024.3,
      "heikinAvg30d": 2.657
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 959,
      "ouatsu": 1552.042,
      "saikou": 9.91,
      "heikin": 2.34,
      "boshuAvg30d": 1014.8,
      "heikinAvg30d": 2.683
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 951,
      "ouatsu": 1533.703,
      "saikou": 9.91,
      "heikin": 2.32,
      "boshuAvg30d": 1006.8,
      "heikinAvg30d": 2.447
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
        "ouatsu": 144.308,
        "saikou": 9.6,
        "heikin": 3.84,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 5.771
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 190.708,
        "saikou": 10,
        "heikin": 6.47,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 6.149
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 160.59,
        "saikou": 10,
        "heikin": 4.8,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 5.748
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 162.708,
        "saikou": 10,
        "heikin": 7.01,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 6.395
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 216.708,
        "saikou": 10,
        "heikin": 6.23,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.283
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 185.518,
        "saikou": 10,
        "heikin": 3.57,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.395
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 148.718,
        "saikou": 9.91,
        "heikin": 9.22,
        "boshuAvg30d": 46.8,
        "heikinAvg30d": 7.102
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 150.708,
        "saikou": 10,
        "heikin": 9.29,
        "boshuAvg30d": 46.8,
        "heikinAvg30d": 6.77
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 118.498,
        "saikou": 10,
        "heikin": 6.87,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.947
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 150.708,
        "saikou": 9.91,
        "heikin": 9.21,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 7.113
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 120.488,
        "saikou": 10,
        "heikin": 7.09,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 7.109
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 150.708,
        "saikou": 10,
        "heikin": 9.29,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.833
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 114.448,
        "saikou": 9.7,
        "heikin": 6.9,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 6.743
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 152.608,
        "saikou": 10,
        "heikin": 9.16,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 7.132
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 87.438,
        "saikou": 9.7,
        "heikin": 7.3,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 6.878
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 121.708,
        "saikou": 10,
        "heikin": 9.25,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 7.64
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 167.438,
        "saikou": 9.7,
        "heikin": 4.97,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 6.894
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 171.308,
        "saikou": 9.91,
        "heikin": 8.6,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 6.461
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 158.66,
        "saikou": 9.6,
        "heikin": 3.29,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 6.684
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 155.418,
        "saikou": 9.7,
        "heikin": 3.34,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 6.488
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 148.918,
        "saikou": 9.7,
        "heikin": 3.29,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 6.451
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 172.148,
        "saikou": 9.6,
        "heikin": 3.06,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 6.405
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 150.968,
        "saikou": 9.7,
        "heikin": 3.11,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 6.529
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 150.968,
        "saikou": 9.1,
        "heikin": 3,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 6.618
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 161.9,
        "saikou": 6.2,
        "heikin": 2.17,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 4.979
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 150.9,
        "saikou": 4.74,
        "heikin": 1.83,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 5.324
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 159.4,
        "saikou": 8.9,
        "heikin": 3.01,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 6.022
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 148.468,
        "saikou": 6.89,
        "heikin": 2.75,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.228
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 162.53,
        "saikou": 7.34,
        "heikin": 3.73,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.703
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 201.5,
        "saikou": 8.4,
        "heikin": 4.47,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.896
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 96.5,
        "saikou": 9,
        "heikin": 6.8,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.154
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 123.468,
        "saikou": 9.7,
        "heikin": 7.11,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 7.476
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 110.708,
        "saikou": 9.91,
        "heikin": 9.18,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.924
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 80.708,
        "saikou": 9.91,
        "heikin": 9.6,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.991
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 52.5,
        "saikou": 9.7,
        "heikin": 7.12,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.768
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 118.718,
        "saikou": 9.91,
        "heikin": 9.23,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.923
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 94.398,
        "saikou": 9.7,
        "heikin": 6.88,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.217
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 122.498,
        "saikou": 9.7,
        "heikin": 6.65,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.101
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 148.718,
        "saikou": 9.91,
        "heikin": 9.05,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.78
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 143.598,
        "saikou": 9.5,
        "heikin": 8.18,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.463
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 187.718,
        "saikou": 9.91,
        "heikin": 8.19,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.817
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 183.498,
        "saikou": 9.5,
        "heikin": 7.93,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.347
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 228.718,
        "saikou": 9.91,
        "heikin": 4.64,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.591
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 201.598,
        "saikou": 9.7,
        "heikin": 7.91,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.845
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 228.718,
        "saikou": 9.91,
        "heikin": 6.46,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.881
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 201.598,
        "saikou": 9.7,
        "heikin": 3.35,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.216
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 228.718,
        "saikou": 9.91,
        "heikin": 6.84,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 6.821
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 228.718,
        "saikou": 9.91,
        "heikin": 5.52,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.085
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 118.045,
        "saikou": 4.4,
        "heikin": 2.14,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 4.226
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 164.08,
        "saikou": 2.49,
        "heikin": 1.97,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 4.568
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 162.18,
        "saikou": 2.5,
        "heikin": 2.03,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 4.848
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 172.003,
        "saikou": 2.57,
        "heikin": 1.9,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 4.59
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 168.005,
        "saikou": 2.57,
        "heikin": 1.92,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 4.179
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 172.003,
        "saikou": 2.63,
        "heikin": 2.07,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 4.226
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 124.003,
        "saikou": 4.51,
        "heikin": 2.24,
        "boshuAvg30d": 120.1,
        "heikinAvg30d": 3.918
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 124.003,
        "saikou": 4.51,
        "heikin": 2.19,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.812
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 124.003,
        "saikou": 4.47,
        "heikin": 2.09,
        "boshuAvg30d": 120.1,
        "heikinAvg30d": 3.853
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 111.433,
        "saikou": 4.26,
        "heikin": 2.29,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 4.131
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 111.433,
        "saikou": 4.26,
        "heikin": 2.16,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.965
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 124.003,
        "saikou": 3.69,
        "heikin": 2,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.751
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 100.003,
        "saikou": 3.49,
        "heikin": 1.86,
        "boshuAvg30d": 127.3,
        "heikinAvg30d": 3.833
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 92.14,
        "saikou": 8.18,
        "heikin": 4.22,
        "boshuAvg30d": 130.3,
        "heikinAvg30d": 3.672
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 95.84,
        "saikou": 8.18,
        "heikin": 3.99,
        "boshuAvg30d": 133.6,
        "heikinAvg30d": 3.939
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 89.233,
        "saikou": 7.46,
        "heikin": 3.98,
        "boshuAvg30d": 135.6,
        "heikinAvg30d": 4.169
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 125.803,
        "saikou": 4.97,
        "heikin": 2.34,
        "boshuAvg30d": 135.6,
        "heikinAvg30d": 4.007
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 125.803,
        "saikou": 7.46,
        "heikin": 4.13,
        "boshuAvg30d": 135.6,
        "heikinAvg30d": 4.215
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 127.799,
        "saikou": 4.97,
        "heikin": 2.53,
        "boshuAvg30d": 71.2,
        "heikinAvg30d": 4.007
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 119.799,
        "saikou": 2.13,
        "heikin": 1.85,
        "boshuAvg30d": 72.2,
        "heikinAvg30d": 4.196
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 103.195,
        "saikou": 3.38,
        "heikin": 3.16,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 4.505
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 88.119,
        "saikou": 3.27,
        "heikin": 3.07,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 4.445
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 88.098,
        "saikou": 3.8,
        "heikin": 3.01,
        "boshuAvg30d": 70.2,
        "heikinAvg30d": 4.531
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 73.598,
        "saikou": 3.81,
        "heikin": 3.69,
        "boshuAvg30d": 70.2,
        "heikinAvg30d": 4.606
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 71.599,
        "saikou": 4.46,
        "heikin": 4.3,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 4.957
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 71.599,
        "saikou": 4.43,
        "heikin": 4.27,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 4.887
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 94.042,
        "saikou": 3.67,
        "heikin": 3.67,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 4.618
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 81.472,
        "saikou": 2.5,
        "heikin": 2.43,
        "boshuAvg30d": 67.8,
        "heikinAvg30d": 4.737
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 94.006,
        "saikou": 2.13,
        "heikin": 2.13,
        "boshuAvg30d": 65.7,
        "heikinAvg30d": 4.669
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 113.448,
        "saikou": 4.13,
        "heikin": 2.32,
        "boshuAvg30d": 63.9,
        "heikinAvg30d": 3.949
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 127.948,
        "saikou": 4.46,
        "heikin": 2.51,
        "boshuAvg30d": 136.8,
        "heikinAvg30d": 3.468
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 127.783,
        "saikou": 8.18,
        "heikin": 4.97,
        "boshuAvg30d": 136.8,
        "heikinAvg30d": 3.602
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 125.787,
        "saikou": 8.21,
        "heikin": 6.07,
        "boshuAvg30d": 136.8,
        "heikinAvg30d": 3.427
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 101.443,
        "saikou": 8.18,
        "heikin": 5.79,
        "boshuAvg30d": 136.1,
        "heikinAvg30d": 3.188
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 99.447,
        "saikou": 8.18,
        "heikin": 5.49,
        "boshuAvg30d": 135.1,
        "heikinAvg30d": 3.366
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 94.099,
        "saikou": 9.8,
        "heikin": 5.76,
        "boshuAvg30d": 133.1,
        "heikinAvg30d": 3.092
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 99.56,
        "saikou": 8.85,
        "heikin": 5.86,
        "boshuAvg30d": 132.3,
        "heikinAvg30d": 3.245
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 80.01,
        "saikou": 9.8,
        "heikin": 5.43,
        "boshuAvg30d": 132.3,
        "heikinAvg30d": 3.066
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 81.36,
        "saikou": 9.95,
        "heikin": 4.24,
        "boshuAvg30d": 132.3,
        "heikinAvg30d": 3.147
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 80.01,
        "saikou": 9.95,
        "heikin": 6.18,
        "boshuAvg30d": 132.1,
        "heikinAvg30d": 3.193
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 103.814,
        "saikou": 9.95,
        "heikin": 4.26,
        "boshuAvg30d": 131.3,
        "heikinAvg30d": 3.259
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 105.164,
        "saikou": 9.95,
        "heikin": 4.37,
        "boshuAvg30d": 132.1,
        "heikinAvg30d": 3.233
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 107.752,
        "saikou": 1.93,
        "heikin": 1.27,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 2.401
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 87.454,
        "saikou": 7.62,
        "heikin": 6.01,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 3.16
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 91.452,
        "saikou": 3.96,
        "heikin": 2.74,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 3.032
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 91.452,
        "saikou": 1.62,
        "heikin": 1.45,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 3.964
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 63.553,
        "saikou": 2.09,
        "heikin": 1.28,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 4.157
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 91.452,
        "saikou": 2.73,
        "heikin": 1.68,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 4.861
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 394.803,
        "saikou": 2.23,
        "heikin": 0.7,
        "boshuAvg30d": 161.9,
        "heikinAvg30d": 0.866
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 460.274,
        "saikou": 0.48,
        "heikin": 0.39,
        "boshuAvg30d": 161.9,
        "heikinAvg30d": 0.861
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 484.692,
        "saikou": 1.1,
        "heikin": 0.58,
        "boshuAvg30d": 161.9,
        "heikinAvg30d": 0.793
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 477.884,
        "saikou": 1.07,
        "heikin": 0.63,
        "boshuAvg30d": 161.1,
        "heikinAvg30d": 0.776
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 475.599,
        "saikou": 1.15,
        "heikin": 0.73,
        "boshuAvg30d": 159.9,
        "heikinAvg30d": 0.716
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 429.225,
        "saikou": 1.28,
        "heikin": 0.73,
        "boshuAvg30d": 158.8,
        "heikinAvg30d": 0.775
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 449.999,
        "saikou": 1.23,
        "heikin": 0.65,
        "boshuAvg30d": 156.4,
        "heikinAvg30d": 0.723
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 450.485,
        "saikou": 1.21,
        "heikin": 0.61,
        "boshuAvg30d": 158.4,
        "heikinAvg30d": 0.817
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 473.984,
        "saikou": 1.15,
        "heikin": 0.61,
        "boshuAvg30d": 158.4,
        "heikinAvg30d": 0.761
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 483.212,
        "saikou": 1.22,
        "heikin": 0.61,
        "boshuAvg30d": 159.4,
        "heikinAvg30d": 0.743
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 398.85,
        "saikou": 1.22,
        "heikin": 0.54,
        "boshuAvg30d": 159.4,
        "heikinAvg30d": 0.74
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 333.597,
        "saikou": 1.37,
        "heikin": 0.48,
        "boshuAvg30d": 159.4,
        "heikinAvg30d": 0.822
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 318.415,
        "saikou": 1.11,
        "heikin": 0.55,
        "boshuAvg30d": 180.1,
        "heikinAvg30d": 1.165
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 315.862,
        "saikou": 4.47,
        "heikin": 1.42,
        "boshuAvg30d": 188.1,
        "heikinAvg30d": 1.467
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 365.677,
        "saikou": 3.24,
        "heikin": 1.38,
        "boshuAvg30d": 193.6,
        "heikinAvg30d": 1.698
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 365.677,
        "saikou": 8.44,
        "heikin": 2.1,
        "boshuAvg30d": 197.8,
        "heikinAvg30d": 1.636
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 373.233,
        "saikou": 2.85,
        "heikin": 1.14,
        "boshuAvg30d": 197.8,
        "heikinAvg30d": 1.243
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 352.604,
        "saikou": 7.97,
        "heikin": 1.53,
        "boshuAvg30d": 197.8,
        "heikinAvg30d": 1.573
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 363.571,
        "saikou": 1.5,
        "heikin": 0.89,
        "boshuAvg30d": 189.1,
        "heikinAvg30d": 1.418
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 381.228,
        "saikou": 2,
        "heikin": 0.84,
        "boshuAvg30d": 189.2,
        "heikinAvg30d": 1.382
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 472.766,
        "saikou": 0.96,
        "heikin": 0.73,
        "boshuAvg30d": 189.2,
        "heikinAvg30d": 1.287
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 473.377,
        "saikou": 1.11,
        "heikin": 0.82,
        "boshuAvg30d": 188.5,
        "heikinAvg30d": 1.353
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 486.317,
        "saikou": 1.14,
        "heikin": 0.87,
        "boshuAvg30d": 184.6,
        "heikinAvg30d": 1.295
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 407.863,
        "saikou": 1.04,
        "heikin": 0.72,
        "boshuAvg30d": 185.4,
        "heikinAvg30d": 1.393
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 616.254,
        "saikou": 1.55,
        "heikin": 1.06,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 0.925
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 608.954,
        "saikou": 1.59,
        "heikin": 1.05,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 0.942
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 485.097,
        "saikou": 1.19,
        "heikin": 0.53,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.327
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 460.472,
        "saikou": 1.22,
        "heikin": 0.62,
        "boshuAvg30d": 184.1,
        "heikinAvg30d": 1.388
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 400.391,
        "saikou": 0.87,
        "heikin": 0.38,
        "boshuAvg30d": 183.8,
        "heikinAvg30d": 1.209
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 387.254,
        "saikou": 1.03,
        "heikin": 0.45,
        "boshuAvg30d": 183.8,
        "heikinAvg30d": 1.348
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 429.02,
        "saikou": 1.5,
        "heikin": 0.94,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.193
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 540.834,
        "saikou": 2.21,
        "heikin": 1.01,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.251
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 435.598,
        "saikou": 1.32,
        "heikin": 0.7,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.187
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 333.662,
        "saikou": 1.4,
        "heikin": 0.75,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.292
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 274.989,
        "saikou": 9.13,
        "heikin": 4.25,
        "boshuAvg30d": 181.6,
        "heikinAvg30d": 1.222
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 161.831,
        "saikou": 8.93,
        "heikin": 2.58,
        "boshuAvg30d": 181.6,
        "heikinAvg30d": 1.273
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 257.904,
        "saikou": 8.86,
        "heikin": 1.92,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.175
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 208.085,
        "saikou": 3.6,
        "heikin": 1.15,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.18
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 192.271,
        "saikou": 1.4,
        "heikin": 0.74,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.125
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 152.239,
        "saikou": 1.4,
        "heikin": 0.63,
        "boshuAvg30d": 181.8,
        "heikinAvg30d": 1.016
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 154.159,
        "saikou": 1.4,
        "heikin": 0.75,
        "boshuAvg30d": 181.6,
        "heikinAvg30d": 0.998
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 162.759,
        "saikou": 1.4,
        "heikin": 0.66,
        "boshuAvg30d": 181.1,
        "heikinAvg30d": 0.9
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 173.417,
        "saikou": 7.84,
        "heikin": 0.87,
        "boshuAvg30d": 180.1,
        "heikinAvg30d": 0.758
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 277.003,
        "saikou": 8.15,
        "heikin": 4.04,
        "boshuAvg30d": 180.1,
        "heikinAvg30d": 1.146
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 233.767,
        "saikou": 8.98,
        "heikin": 2.99,
        "boshuAvg30d": 180.1,
        "heikinAvg30d": 1.007
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 183.113,
        "saikou": 1.4,
        "heikin": 0.32,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 1.018
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 179.095,
        "saikou": 1.4,
        "heikin": 0.32,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 1.065
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 194.837,
        "saikou": 1.3,
        "heikin": 0.45,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 0.946
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 342.544,
        "saikou": 3.25,
        "heikin": 1.1,
        "boshuAvg30d": 72.5,
        "heikinAvg30d": 1.897
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 376.007,
        "saikou": 1.4,
        "heikin": 0.75,
        "boshuAvg30d": 72.5,
        "heikinAvg30d": 1.65
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 316.246,
        "saikou": 1.4,
        "heikin": 0.74,
        "boshuAvg30d": 72.5,
        "heikinAvg30d": 1.738
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 306.442,
        "saikou": 3.32,
        "heikin": 0.76,
        "boshuAvg30d": 72.2,
        "heikinAvg30d": 1.688
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 305.254,
        "saikou": 4.98,
        "heikin": 0.9,
        "boshuAvg30d": 71.5,
        "heikinAvg30d": 1.71
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 297.524,
        "saikou": 0.9,
        "heikin": 0.56,
        "boshuAvg30d": 71.2,
        "heikinAvg30d": 1.697
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 348.823,
        "saikou": 0.79,
        "heikin": 0.52,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 1.634
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 340.466,
        "saikou": 0.76,
        "heikin": 0.54,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 1.652
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 344.267,
        "saikou": 3.42,
        "heikin": 0.63,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 1.554
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 339.002,
        "saikou": 2.86,
        "heikin": 0.68,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 1.587
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 360.424,
        "saikou": 1.08,
        "heikin": 0.58,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 1.458
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 383.132,
        "saikou": 0.73,
        "heikin": 0.62,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 1.472
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 474.358,
        "saikou": 0.93,
        "heikin": 0.75,
        "boshuAvg30d": 79.5,
        "heikinAvg30d": 1.742
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 482.606,
        "saikou": 3.55,
        "heikin": 1.21,
        "boshuAvg30d": 83.8,
        "heikinAvg30d": 2.152
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 486.578,
        "saikou": 3.88,
        "heikin": 1.67,
        "boshuAvg30d": 86.8,
        "heikinAvg30d": 2.405
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 494.178,
        "saikou": 1.69,
        "heikin": 1.58,
        "boshuAvg30d": 88.8,
        "heikinAvg30d": 2.215
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 490.37,
        "saikou": 2,
        "heikin": 1.71,
        "boshuAvg30d": 88.8,
        "heikinAvg30d": 2.236
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 494.17,
        "saikou": 5.46,
        "heikin": 2.1,
        "boshuAvg30d": 88.8,
        "heikinAvg30d": 2.476
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 480.17,
        "saikou": 2.1,
        "heikin": 1.78,
        "boshuAvg30d": 93.8,
        "heikinAvg30d": 2.303
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 366.949,
        "saikou": 4.98,
        "heikin": 1.39,
        "boshuAvg30d": 93.8,
        "heikinAvg30d": 3.063
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 360.316,
        "saikou": 5.49,
        "heikin": 1.57,
        "boshuAvg30d": 94.5,
        "heikinAvg30d": 3.437
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 439.812,
        "saikou": 3.75,
        "heikin": 2.1,
        "boshuAvg30d": 93.8,
        "heikinAvg30d": 3.372
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 479.874,
        "saikou": 5.35,
        "heikin": 2.16,
        "boshuAvg30d": 93.5,
        "heikinAvg30d": 3.09
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 430.413,
        "saikou": 3.42,
        "heikin": 2.02,
        "boshuAvg30d": 92.5,
        "heikinAvg30d": 3.019
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 466.471,
        "saikou": 3.54,
        "heikin": 2.01,
        "boshuAvg30d": 88.5,
        "heikinAvg30d": 3.097
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 462.867,
        "saikou": 3.56,
        "heikin": 1.75,
        "boshuAvg30d": 88.5,
        "heikinAvg30d": 3.08
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 382.551,
        "saikou": 5.45,
        "heikin": 1.51,
        "boshuAvg30d": 88.5,
        "heikinAvg30d": 2.474
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 479.904,
        "saikou": 3.47,
        "heikin": 1.7,
        "boshuAvg30d": 87.8,
        "heikinAvg30d": 2.473
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 473.774,
        "saikou": 3.95,
        "heikin": 1.25,
        "boshuAvg30d": 87.8,
        "heikinAvg30d": 2.6
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 475.773,
        "saikou": 2.47,
        "heikin": 1.1,
        "boshuAvg30d": 87.8,
        "heikinAvg30d": 2.738
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 497.589,
        "saikou": 2.47,
        "heikin": 1.84,
        "boshuAvg30d": 86.5,
        "heikinAvg30d": 2.747
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 547.172,
        "saikou": 6,
        "heikin": 1.75,
        "boshuAvg30d": 86.5,
        "heikinAvg30d": 2.632
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 511.631,
        "saikou": 5.39,
        "heikin": 1.86,
        "boshuAvg30d": 86.5,
        "heikinAvg30d": 2.859
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 513.502,
        "saikou": 2.88,
        "heikin": 1.71,
        "boshuAvg30d": 85.5,
        "heikinAvg30d": 3.394
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 510.372,
        "saikou": 2.89,
        "heikin": 1.79,
        "boshuAvg30d": 85.5,
        "heikinAvg30d": 3.295
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 518.428,
        "saikou": 3.11,
        "heikin": 1.69,
        "boshuAvg30d": 85.2,
        "heikinAvg30d": 2.708
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 492.538,
        "saikou": 5.89,
        "heikin": 1.73,
        "boshuAvg30d": 84.0,
        "heikinAvg30d": 3.088
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 492.538,
        "saikou": 6.14,
        "heikin": 1.77,
        "boshuAvg30d": 83.2,
        "heikinAvg30d": 3.058
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 502.608,
        "saikou": 1.46,
        "heikin": 1.27,
        "boshuAvg30d": 84.0,
        "heikinAvg30d": 2.246
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 508.398,
        "saikou": 1.1,
        "heikin": 0.95,
        "boshuAvg30d": 84.0,
        "heikinAvg30d": 2.294
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 496.683,
        "saikou": 1.6,
        "heikin": 1.32,
        "boshuAvg30d": 84.0,
        "heikinAvg30d": 2.174
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 500.483,
        "saikou": 1.19,
        "heikin": 0.86,
        "boshuAvg30d": 84.0,
        "heikinAvg30d": 2.043
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 534.203,
        "saikou": 0.96,
        "heikin": 0.79,
        "boshuAvg30d": 85.2,
        "heikinAvg30d": 1.937
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 536.202,
        "saikou": 0.97,
        "heikin": 0.8,
        "boshuAvg30d": 85.2,
        "heikinAvg30d": 2.222
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 525.202,
        "saikou": 3.55,
        "heikin": 0.79,
        "boshuAvg30d": 85.2,
        "heikinAvg30d": 2.227
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 398.852,
        "saikou": 3.55,
        "heikin": 0.87,
        "boshuAvg30d": 84.0,
        "heikinAvg30d": 1.923
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 383.714,
        "saikou": 3.69,
        "heikin": 0.83,
        "boshuAvg30d": 82.2,
        "heikinAvg30d": 1.986
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 383.744,
        "saikou": 2.83,
        "heikin": 0.86,
        "boshuAvg30d": 79.2,
        "heikinAvg30d": 1.822
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 2.75,
        "heikin": 2.75,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.074
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.142
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 2.506
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.107
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 59.3,
        "heikinAvg30d": 3.464
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.765
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.514
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.722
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
        "heikinAvg30d": 3.929
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.52
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.683
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 4.065
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.3,
        "heikinAvg30d": 4.73
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.614
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 4.717
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 5.128
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6.35,
        "heikin": 6.35,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 4.811
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.177
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.848
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.223
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.616
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.094
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.304
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 2.479
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 2.979
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.208
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.777
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 6.423
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 6.439
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 6.505
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 6.733
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 6.095
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 5.709
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 5.929
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 5.733
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.952
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 6.95,
        "heikin": 6.95,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.687
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.305
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 6.43
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.337
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 5.416
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 4.915
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 4.069
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 4.993
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 4,
        "heikin": 4,
        "boshuAvg30d": 65.3,
        "heikinAvg30d": 4.117
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 3.5,
        "heikin": 3.5,
        "boshuAvg30d": 65.3,
        "heikinAvg30d": 3.903
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 3.25,
        "heikin": 3.25,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 2.623
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 133.846,
        "saikou": 3.25,
        "heikin": 1.92,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 2.882
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 163.311,
        "saikou": 2.44,
        "heikin": 0.84,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 2.915
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 149.329,
        "saikou": 2.92,
        "heikin": 1.33,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 2.955
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 153.351,
        "saikou": 3.88,
        "heikin": 1.58,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 2.66
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 161.285,
        "saikou": 3.32,
        "heikin": 1.33,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 2.967
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 102.449,
        "saikou": 2.92,
        "heikin": 2.32,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 3.482
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 114.362,
        "saikou": 2.44,
        "heikin": 2.29,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 3.618
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 114.362,
        "saikou": 2.44,
        "heikin": 2.27,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 3.889
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 114.362,
        "saikou": 2.92,
        "heikin": 2.29,
        "boshuAvg30d": 264.3,
        "heikinAvg30d": 3.47
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 114.362,
        "saikou": 4.11,
        "heikin": 2.44,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 3.019
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 114.362,
        "saikou": 2,
        "heikin": 1.98,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 3.039
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 114.362,
        "saikou": 2.44,
        "heikin": 2.39,
        "boshuAvg30d": 265.0,
        "heikinAvg30d": 2.776
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 110.476,
        "saikou": 2.44,
        "heikin": 2.43,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 2.966
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 114.362,
        "saikou": 2.16,
        "heikin": 2.1,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 3.506
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 112.679,
        "saikou": 2.42,
        "heikin": 2.41,
        "boshuAvg30d": 283.3,
        "heikinAvg30d": 3.671
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 112.679,
        "saikou": 3.09,
        "heikin": 2.44,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 3.593
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 112.679,
        "saikou": 2.44,
        "heikin": 2.27,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 3.79
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 112.679,
        "saikou": 6,
        "heikin": 3.19,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.25
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 112.679,
        "saikou": 2,
        "heikin": 1.99,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.032
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 112.679,
        "saikou": 7.2,
        "heikin": 3.65,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.243
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 110.694,
        "saikou": 7.78,
        "heikin": 4.43,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.227
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 110.694,
        "saikou": 3.5,
        "heikin": 2.49,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 4.073
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 112.679,
        "saikou": 6.91,
        "heikin": 2.81,
        "boshuAvg30d": 285.7,
        "heikinAvg30d": 3.978
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 112.679,
        "saikou": 3.41,
        "heikin": 2.44,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 3.508
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 63.256,
        "saikou": 3.06,
        "heikin": 3,
        "boshuAvg30d": 284.7,
        "heikinAvg30d": 3.296
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 112.679,
        "saikou": 3.5,
        "heikin": 2.5,
        "boshuAvg30d": 284.7,
        "heikinAvg30d": 3.456
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 112.679,
        "saikou": 7.22,
        "heikin": 3.3,
        "boshuAvg30d": 284.7,
        "heikinAvg30d": 3.992
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 112.679,
        "saikou": 2.44,
        "heikin": 2.36,
        "boshuAvg30d": 284.7,
        "heikinAvg30d": 5.396
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 112.679,
        "saikou": 2.44,
        "heikin": 2.42,
        "boshuAvg30d": 284.7,
        "heikinAvg30d": 5.575
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 112.679,
        "saikou": 2.44,
        "heikin": 2.42,
        "boshuAvg30d": 284.7,
        "heikinAvg30d": 5.629
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 112.679,
        "saikou": 4.93,
        "heikin": 2.53,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 5.301
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 112.679,
        "saikou": 3,
        "heikin": 2.46,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 5.447
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 112.679,
        "saikou": 5.32,
        "heikin": 2.69,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 4.602
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 112.679,
        "saikou": 3.02,
        "heikin": 2.45,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 4.592
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 112.679,
        "saikou": 2.9,
        "heikin": 2.47,
        "boshuAvg30d": 283.3,
        "heikinAvg30d": 4.82
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 112.679,
        "saikou": 3.4,
        "heikin": 2.51,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 5.136
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 112.679,
        "saikou": 7.2,
        "heikin": 3.9,
        "boshuAvg30d": 281.7,
        "heikinAvg30d": 5.216
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 112.679,
        "saikou": 7.2,
        "heikin": 3.7,
        "boshuAvg30d": 281.7,
        "heikinAvg30d": 5.618
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 112.679,
        "saikou": 4.5,
        "heikin": 2.52,
        "boshuAvg30d": 281.7,
        "heikinAvg30d": 5.793
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 112.679,
        "saikou": 2.7,
        "heikin": 2.45,
        "boshuAvg30d": 280.7,
        "heikinAvg30d": 5.822
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 110.694,
        "saikou": 2.44,
        "heikin": 2.35,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 5.643
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 110.694,
        "saikou": 2.44,
        "heikin": 2.44,
        "boshuAvg30d": 280.7,
        "heikinAvg30d": 4.026
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 171.513,
        "saikou": 2.44,
        "heikin": 1.21,
        "boshuAvg30d": 280.7,
        "heikinAvg30d": 3.825
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 171.513,
        "saikou": 2.44,
        "heikin": 1.19,
        "boshuAvg30d": 280.7,
        "heikinAvg30d": 3.804
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 171.513,
        "saikou": 3.4,
        "heikin": 1.34,
        "boshuAvg30d": 280.7,
        "heikinAvg30d": 3.888
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 167.723,
        "saikou": 7,
        "heikin": 1.88,
        "boshuAvg30d": 278.7,
        "heikinAvg30d": 3.672
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 167.723,
        "saikou": 3.4,
        "heikin": 1.38,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 3.147
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 106.891,
        "saikou": 3.3,
        "heikin": 2.34,
        "boshuAvg30d": 274.3,
        "heikinAvg30d": 3.044
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 184.669,
        "saikou": 1.72,
        "heikin": 0.85,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.113
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 184.669,
        "saikou": 1.99,
        "heikin": 0.87,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.014
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 186.289,
        "saikou": 1.99,
        "heikin": 1.01,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.895
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 188.279,
        "saikou": 1.99,
        "heikin": 0.85,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.681
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 188.279,
        "saikou": 1.99,
        "heikin": 0.84,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.718
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 188.279,
        "saikou": 2.29,
        "heikin": 1.3,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.091
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 208.121,
        "saikou": 2.29,
        "heikin": 1.33,
        "boshuAvg30d": 112.6,
        "heikinAvg30d": 2.058
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 208.121,
        "saikou": 2.29,
        "heikin": 1.33,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.492
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 169.94,
        "saikou": 2.29,
        "heikin": 1.5,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.32
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 169.94,
        "saikou": 2.29,
        "heikin": 1.58,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.67
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 169.94,
        "saikou": 2.29,
        "heikin": 1.58,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.945
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 169.94,
        "saikou": 2.4,
        "heikin": 1.55,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.901
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 169.94,
        "saikou": 2.29,
        "heikin": 1.66,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.925
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 174.887,
        "saikou": 3.4,
        "heikin": 1.64,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.138
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 174.887,
        "saikou": 2.4,
        "heikin": 1.89,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 3.583
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 174.887,
        "saikou": 2.9,
        "heikin": 2.36,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.344
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 174.887,
        "saikou": 2.29,
        "heikin": 2.03,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.885
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 174.887,
        "saikou": 2.06,
        "heikin": 1.44,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.196
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 161.643,
        "saikou": 2.15,
        "heikin": 1.53,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.721
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 176.166,
        "saikou": 2.29,
        "heikin": 1.85,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 2.583
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 178.144,
        "saikou": 2.29,
        "heikin": 1.85,
        "boshuAvg30d": 122.6,
        "heikinAvg30d": 2.527
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 160.155,
        "saikou": 1.82,
        "heikin": 1.28,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.244
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 160.155,
        "saikou": 1.81,
        "heikin": 1.26,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.331
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 160.155,
        "saikou": 1.6,
        "heikin": 1.26,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.14
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 158.236,
        "saikou": 2.29,
        "heikin": 1.34,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 1.807
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 158.236,
        "saikou": 2.29,
        "heikin": 1.34,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 1.914
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 158.236,
        "saikou": 1.56,
        "heikin": 1.15,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 2.123
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 158.236,
        "saikou": 2.29,
        "heikin": 1.5,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 2.248
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 158.236,
        "saikou": 3.9,
        "heikin": 1.76,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.304
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 180.132,
        "saikou": 2.29,
        "heikin": 1.76,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 2.577
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 176.549,
        "saikou": 2.5,
        "heikin": 1.82,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 2.999
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 223.915,
        "saikou": 2.9,
        "heikin": 1.87,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.554
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 178.427,
        "saikou": 5,
        "heikin": 2.02,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.826
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 142.242,
        "saikou": 2.29,
        "heikin": 1.6,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 4.198
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 154.969,
        "saikou": 4.04,
        "heikin": 2.04,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 4.179
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 154.969,
        "saikou": 3.88,
        "heikin": 1.93,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 4.218
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 153.871,
        "saikou": 5,
        "heikin": 2.24,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.482
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 153.871,
        "saikou": 3.84,
        "heikin": 1.85,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.321
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 153.871,
        "saikou": 4.28,
        "heikin": 2.04,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.077
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 155.861,
        "saikou": 2.37,
        "heikin": 1.68,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.956
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 177.757,
        "saikou": 2.29,
        "heikin": 1.68,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 4.029
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 177.757,
        "saikou": 2.29,
        "heikin": 1.68,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 3.882
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 177.757,
        "saikou": 1.65,
        "heikin": 1.19,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 3.428
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 175.857,
        "saikou": 1.65,
        "heikin": 1.18,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 3.027
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 174.857,
        "saikou": 1.63,
        "heikin": 1.11,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 3.092
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 176.757,
        "saikou": 1.56,
        "heikin": 1.18,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 2.738
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 208.371,
        "saikou": 1.56,
        "heikin": 0.89,
        "boshuAvg30d": 115.6,
        "heikinAvg30d": 2.704
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 209.991,
        "saikou": 3.17,
        "heikin": 1.44,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.29
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 143.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.865
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 139.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.767
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 147.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.732
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 164.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.745
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 150.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.781
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 127.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.813
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 124.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.817
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 112.783,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.818
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 124.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.872
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 124.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.898
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 124.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.911
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 119.526,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.925
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 98.326,
        "saikou": 1.6,
        "heikin": 0.7,
        "boshuAvg30d": 44.2,
        "heikinAvg30d": 1.096
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 98.326,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 45.2,
        "heikinAvg30d": 1.132
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 98.326,
        "saikou": 1.6,
        "heikin": 0.77,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 1.103
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 98.326,
        "saikou": 1.7,
        "heikin": 1.59,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 1.063
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 98.326,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 1.145
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 98.326,
        "saikou": 1.6,
        "heikin": 0.77,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 1.073
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 64.326,
        "saikou": 1.6,
        "heikin": 1.53,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 1.047
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 102.326,
        "saikou": 1.6,
        "heikin": 1.52,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 1.057
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 116.826,
        "saikou": 1.6,
        "heikin": 1.41,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 1.002
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 139.826,
        "saikou": 1.6,
        "heikin": 1.42,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 1.0
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 137.843,
        "saikou": 1.6,
        "heikin": 1.42,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 1.033
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 137.843,
        "saikou": 1.6,
        "heikin": 1.42,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 1.006
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 134.043,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 0.992
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 134.043,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 1.002
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 128.826,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 0.973
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 116.826,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 0.948
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 74.326,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 1.001
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 70.326,
        "saikou": 1.6,
        "heikin": 1.54,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 0.996
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 70.526,
        "saikou": 1.6,
        "heikin": 1.54,
        "boshuAvg30d": 45.2,
        "heikinAvg30d": 1.11
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 63.526,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 45.2,
        "heikinAvg30d": 1.106
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 73.326,
        "saikou": 3.15,
        "heikin": 1.73,
        "boshuAvg30d": 45.2,
        "heikinAvg30d": 1.252
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 74.326,
        "saikou": 2.27,
        "heikin": 1.64,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 1.352
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 61.326,
        "saikou": 3.6,
        "heikin": 1.78,
        "boshuAvg30d": 44.2,
        "heikinAvg30d": 1.391
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 50.343,
        "saikou": 3.1,
        "heikin": 1.75,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 1.361
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 5.99,
        "heikin": 2.8,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.469
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 5.99,
        "heikin": 2.72,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.424
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 3.25,
        "heikin": 1.77,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.304
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.347
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 2.15,
        "heikin": 1.66,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.271
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 2.65,
        "heikin": 1.69,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.337
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 79.543,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.13
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 93.543,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 1.046
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 95.526,
        "saikou": 1.7,
        "heikin": 1.63,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 0.959
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 95.526,
        "saikou": 1.7,
        "heikin": 0.71,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 0.896
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 0.936
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 95.526,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 0.946
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 200.246,
        "saikou": 7.42,
        "heikin": 4.94,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.734
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 205.984,
        "saikou": 7.34,
        "heikin": 4.89,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.523
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 213.786,
        "saikou": 7.17,
        "heikin": 4.75,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.503
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 217.747,
        "saikou": 7.16,
        "heikin": 4.74,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.471
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 215.887,
        "saikou": 7.35,
        "heikin": 4.87,
        "boshuAvg30d": 163.3,
        "heikinAvg30d": 3.524
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 221.713,
        "saikou": 7.25,
        "heikin": 4.57,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 3.697
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 261.123,
        "saikou": 7.25,
        "heikin": 4.48,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.523
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 250.309,
        "saikou": 7.33,
        "heikin": 4.56,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.646
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 256.227,
        "saikou": 7.29,
        "heikin": 4.55,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.722
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 252.231,
        "saikou": 7.34,
        "heikin": 4.61,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.781
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 255.151,
        "saikou": 7.44,
        "heikin": 4.62,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.932
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 255.151,
        "saikou": 7.85,
        "heikin": 4.96,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 3.99
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 249.951,
        "saikou": 8.67,
        "heikin": 5.42,
        "boshuAvg30d": 166.6,
        "heikinAvg30d": 4.27
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 194.185,
        "saikou": 8.62,
        "heikin": 4.85,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 4.462
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 226.227,
        "saikou": 8.99,
        "heikin": 5.96,
        "boshuAvg30d": 168.6,
        "heikinAvg30d": 4.605
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 352.273,
        "saikou": 9.04,
        "heikin": 6.29,
        "boshuAvg30d": 169.6,
        "heikinAvg30d": 4.52
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 274.908,
        "saikou": 9.04,
        "heikin": 6.52,
        "boshuAvg30d": 169.6,
        "heikinAvg30d": 4.471
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 210.693,
        "saikou": 9.04,
        "heikin": 5.18,
        "boshuAvg30d": 169.6,
        "heikinAvg30d": 4.589
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 243.083,
        "saikou": 9.51,
        "heikin": 5.95,
        "boshuAvg30d": 173.3,
        "heikinAvg30d": 4.349
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 235.971,
        "saikou": 7.72,
        "heikin": 4.77,
        "boshuAvg30d": 174.3,
        "heikinAvg30d": 4.389
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 208.162,
        "saikou": 6.91,
        "heikin": 4.42,
        "boshuAvg30d": 175.3,
        "heikinAvg30d": 4.598
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 188.207,
        "saikou": 6.24,
        "heikin": 3.95,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 3.946
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 192.762,
        "saikou": 5.88,
        "heikin": 3.67,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 3.579
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 178.844,
        "saikou": 6.07,
        "heikin": 4.11,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 3.269
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 215.309,
        "saikou": 5.88,
        "heikin": 3.95,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 3.214
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 215.412,
        "saikou": 5.88,
        "heikin": 3.98,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 3.19
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 218.539,
        "saikou": 6.61,
        "heikin": 4.03,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 3.623
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 218.539,
        "saikou": 7.04,
        "heikin": 4.43,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 4.265
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 238.611,
        "saikou": 7.48,
        "heikin": 4.71,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 4.247
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 238.615,
        "saikou": 7.92,
        "heikin": 5.13,
        "boshuAvg30d": 173.1,
        "heikinAvg30d": 4.936
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 246.811,
        "saikou": 9.39,
        "heikin": 6.55,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 5.216
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 144.827,
        "saikou": 8.62,
        "heikin": 2.8,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 5.684
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 163.434,
        "saikou": 8.63,
        "heikin": 3.79,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 5.667
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 209.592,
        "saikou": 9.39,
        "heikin": 6.23,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 5.989
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 205.649,
        "saikou": 9.98,
        "heikin": 6.28,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 5.991
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 172.033,
        "saikou": 10,
        "heikin": 6.3,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 5.842
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 94.539,
        "saikou": 7.44,
        "heikin": 3.12,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 6.004
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 104.805,
        "saikou": 9.33,
        "heikin": 4.03,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 5.871
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 187.396,
        "saikou": 10,
        "heikin": 6.73,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 5.886
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 193.478,
        "saikou": 10,
        "heikin": 6.6,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 5.608
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 207.761,
        "saikou": 10,
        "heikin": 6.56,
        "boshuAvg30d": 166.1,
        "heikinAvg30d": 5.432
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 203.765,
        "saikou": 10,
        "heikin": 6.54,
        "boshuAvg30d": 166.1,
        "heikinAvg30d": 5.422
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 207.613,
        "saikou": 9.35,
        "heikin": 5.94,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 5.408
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 201.955,
        "saikou": 9.21,
        "heikin": 5.82,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 5.312
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 215.654,
        "saikou": 8.24,
        "heikin": 5.53,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 5.006
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 217.644,
        "saikou": 7.69,
        "heikin": 4.79,
        "boshuAvg30d": 166.6,
        "heikinAvg30d": 4.546
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 217.644,
        "saikou": 7.78,
        "heikin": 5.34,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 4.44
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 218.646,
        "saikou": 7.31,
        "heikin": 4.55,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 3.946
      }
    ]
  }
};
