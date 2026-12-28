// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/28〜2026/12/27）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-28",
  "fetchedAt": "2026-12-28",
  "avgWindowLabel": "過去30日平均（2026/11/28〜2026/12/27）",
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
      "ouatsu": 1416.883,
      "saikou": 10,
      "heikin": 1.92,
      "boshuAvg30d": 1022.4,
      "heikinAvg30d": 2.291
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 998,
      "ouatsu": 1492.015,
      "saikou": 10,
      "heikin": 2.23,
      "boshuAvg30d": 1022.4,
      "heikinAvg30d": 2.414
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 998,
      "ouatsu": 1665.647,
      "saikou": 10,
      "heikin": 2.15,
      "boshuAvg30d": 1022.4,
      "heikinAvg30d": 2.227
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 997,
      "ouatsu": 1719.512,
      "saikou": 10,
      "heikin": 2.43,
      "boshuAvg30d": 1021.4,
      "heikinAvg30d": 2.354
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 992,
      "ouatsu": 1607.241,
      "saikou": 10,
      "heikin": 2.1,
      "boshuAvg30d": 1016.3,
      "heikinAvg30d": 2.38
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 992,
      "ouatsu": 1651.249,
      "saikou": 10,
      "heikin": 2.38,
      "boshuAvg30d": 1016.0,
      "heikinAvg30d": 2.395
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 988,
      "ouatsu": 1714.114,
      "saikou": 9.91,
      "heikin": 2.47,
      "boshuAvg30d": 1020.3,
      "heikinAvg30d": 2.53
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 990,
      "ouatsu": 1657.918,
      "saikou": 10,
      "heikin": 2.1,
      "boshuAvg30d": 1022.5,
      "heikinAvg30d": 2.58
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 991,
      "ouatsu": 1681.275,
      "saikou": 10,
      "heikin": 2.53,
      "boshuAvg30d": 1023.4,
      "heikinAvg30d": 2.5
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 993,
      "ouatsu": 1721.302,
      "saikou": 9.91,
      "heikin": 2.42,
      "boshuAvg30d": 1025.4,
      "heikinAvg30d": 2.528
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 993,
      "ouatsu": 1617.823,
      "saikou": 10,
      "heikin": 2.03,
      "boshuAvg30d": 1025.4,
      "heikinAvg30d": 2.441
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 993,
      "ouatsu": 1633.19,
      "saikou": 10,
      "heikin": 2.43,
      "boshuAvg30d": 1025.4,
      "heikinAvg30d": 2.507
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1054,
      "ouatsu": 1548.572,
      "saikou": 9.8,
      "heikin": 2.55,
      "boshuAvg30d": 1086.2,
      "heikinAvg30d": 2.427
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1077,
      "ouatsu": 1491.588,
      "saikou": 10,
      "heikin": 2.95,
      "boshuAvg30d": 1109.4,
      "heikinAvg30d": 2.735
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1097,
      "ouatsu": 1484.866,
      "saikou": 10,
      "heikin": 3.73,
      "boshuAvg30d": 1130.0,
      "heikinAvg30d": 2.923
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1111,
      "ouatsu": 1515.825,
      "saikou": 9.99,
      "heikin": 3.23,
      "boshuAvg30d": 1144.1,
      "heikinAvg30d": 2.9
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1111,
      "ouatsu": 1634.95,
      "saikou": 10,
      "heikin": 3.29,
      "boshuAvg30d": 1144.1,
      "heikinAvg30d": 2.801
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1111,
      "ouatsu": 1516.666,
      "saikou": 10,
      "heikin": 2.58,
      "boshuAvg30d": 1144.1,
      "heikinAvg30d": 2.922
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1040,
      "ouatsu": 1470.015,
      "saikou": 9.91,
      "heikin": 2.81,
      "boshuAvg30d": 1088.0,
      "heikinAvg30d": 2.808
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1045,
      "ouatsu": 1462.316,
      "saikou": 10,
      "heikin": 2.66,
      "boshuAvg30d": 1093.1,
      "heikinAvg30d": 2.848
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1051,
      "ouatsu": 1540.128,
      "saikou": 10,
      "heikin": 2.93,
      "boshuAvg30d": 1093.2,
      "heikinAvg30d": 2.83
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1052,
      "ouatsu": 1434.353,
      "saikou": 9.8,
      "heikin": 2.42,
      "boshuAvg30d": 1094.5,
      "heikinAvg30d": 2.739
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1048,
      "ouatsu": 1396.643,
      "saikou": 10,
      "heikin": 2.71,
      "boshuAvg30d": 1090.1,
      "heikinAvg30d": 2.731
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1048,
      "ouatsu": 1372.399,
      "saikou": 10,
      "heikin": 2.47,
      "boshuAvg30d": 1090.1,
      "heikinAvg30d": 2.654
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1037,
      "ouatsu": 1262.3,
      "saikou": 9.87,
      "heikin": 2.17,
      "boshuAvg30d": 1081.2,
      "heikinAvg30d": 2.355
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1037,
      "ouatsu": 1270.504,
      "saikou": 9.99,
      "heikin": 2.45,
      "boshuAvg30d": 1081.2,
      "heikinAvg30d": 2.399
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1037,
      "ouatsu": 1327.995,
      "saikou": 9.99,
      "heikin": 2.47,
      "boshuAvg30d": 1081.2,
      "heikinAvg30d": 2.571
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1031,
      "ouatsu": 1389.104,
      "saikou": 9.99,
      "heikin": 2.8,
      "boshuAvg30d": 1075.4,
      "heikinAvg30d": 2.818
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1030,
      "ouatsu": 1323.24,
      "saikou": 9.99,
      "heikin": 2.57,
      "boshuAvg30d": 1071.5,
      "heikinAvg30d": 2.808
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1026,
      "ouatsu": 1495.229,
      "saikou": 10,
      "heikin": 2.53,
      "boshuAvg30d": 1067.3,
      "heikinAvg30d": 2.941
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1097,
      "ouatsu": 1431.407,
      "saikou": 9.8,
      "heikin": 2.84,
      "boshuAvg30d": 1129.8,
      "heikinAvg30d": 2.991
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1098,
      "ouatsu": 1542.236,
      "saikou": 9.91,
      "heikin": 2.9,
      "boshuAvg30d": 1130.6,
      "heikinAvg30d": 3.135
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1099,
      "ouatsu": 1295.162,
      "saikou": 10,
      "heikin": 3.49,
      "boshuAvg30d": 1131.5,
      "heikinAvg30d": 3.237
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1095,
      "ouatsu": 1348.263,
      "saikou": 10,
      "heikin": 3.97,
      "boshuAvg30d": 1127.7,
      "heikinAvg30d": 3.478
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1093,
      "ouatsu": 1169.247,
      "saikou": 10,
      "heikin": 3.52,
      "boshuAvg30d": 1124.7,
      "heikinAvg30d": 3.403
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1088,
      "ouatsu": 1145.587,
      "saikou": 9.99,
      "heikin": 3.71,
      "boshuAvg30d": 1119.7,
      "heikinAvg30d": 3.386
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1084,
      "ouatsu": 1187.059,
      "saikou": 10,
      "heikin": 3.6,
      "boshuAvg30d": 1116.2,
      "heikinAvg30d": 3.355
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1083,
      "ouatsu": 1225.192,
      "saikou": 9.91,
      "heikin": 3.68,
      "boshuAvg30d": 1115.3,
      "heikinAvg30d": 3.353
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1084,
      "ouatsu": 1258.972,
      "saikou": 10,
      "heikin": 3.25,
      "boshuAvg30d": 1116.2,
      "heikinAvg30d": 3.175
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1081,
      "ouatsu": 1270.382,
      "saikou": 9.95,
      "heikin": 3.41,
      "boshuAvg30d": 1113.3,
      "heikinAvg30d": 3.092
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1078,
      "ouatsu": 1297.512,
      "saikou": 10,
      "heikin": 2.83,
      "boshuAvg30d": 1109.9,
      "heikinAvg30d": 3.048
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1077,
      "ouatsu": 1314.692,
      "saikou": 9.91,
      "heikin": 2.93,
      "boshuAvg30d": 1108.5,
      "heikinAvg30d": 2.864
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 987,
      "ouatsu": 1408.45,
      "saikou": 10,
      "heikin": 2.09,
      "boshuAvg30d": 1018.6,
      "heikinAvg30d": 2.78
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 988,
      "ouatsu": 1529.314,
      "saikou": 9.91,
      "heikin": 2.82,
      "boshuAvg30d": 1019.8,
      "heikinAvg30d": 2.869
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 988,
      "ouatsu": 1594.737,
      "saikou": 9.91,
      "heikin": 2.68,
      "boshuAvg30d": 1019.7,
      "heikinAvg30d": 2.859
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 979,
      "ouatsu": 1553.608,
      "saikou": 10,
      "heikin": 2,
      "boshuAvg30d": 1010.9,
      "heikinAvg30d": 2.531
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 969,
      "ouatsu": 1555.647,
      "saikou": 9.91,
      "heikin": 2.45,
      "boshuAvg30d": 1001.1,
      "heikinAvg30d": 2.563
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 961,
      "ouatsu": 1507.159,
      "saikou": 9.91,
      "heikin": 2.44,
      "boshuAvg30d": 993.1,
      "heikinAvg30d": 2.347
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
        "ouatsu": 70.098,
        "saikou": 10,
        "heikin": 6.62,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.124
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.06,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.804
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 116.058,
        "saikou": 10,
        "heikin": 6.48,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.144
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 8.97,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.989
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 81.058,
        "saikou": 10,
        "heikin": 6.67,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 6.638
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.05,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 6.408
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 142.218,
        "saikou": 9.91,
        "heikin": 9.14,
        "boshuAvg30d": 46.3,
        "heikinAvg30d": 7.5
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 111.915,
        "saikou": 10,
        "heikin": 6.63,
        "boshuAvg30d": 46.3,
        "heikinAvg30d": 7.125
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.03,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 6.87
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 142.218,
        "saikou": 9.91,
        "heikin": 9.2,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 7.527
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 116.058,
        "saikou": 10,
        "heikin": 6.57,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 7.033
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.19,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 7.29
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 115.068,
        "saikou": 9.8,
        "heikin": 6.53,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 6.765
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 117.058,
        "saikou": 10,
        "heikin": 6.73,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 7.428
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.06,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 7.155
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 103.068,
        "saikou": 9.7,
        "heikin": 6.56,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 7.804
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.01,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 6.942
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 105.058,
        "saikou": 10,
        "heikin": 6.5,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 6.721
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 142.218,
        "saikou": 9.91,
        "heikin": 8.68,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 6.983
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 112.058,
        "saikou": 10,
        "heikin": 6.41,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.918
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.03,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.811
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 118.068,
        "saikou": 9.8,
        "heikin": 6.05,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 6.416
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.02,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 6.787
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 8.88,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 6.691
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 81.118,
        "saikou": 5.9,
        "heikin": 4.37,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 4.944
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 105.268,
        "saikou": 9.91,
        "heikin": 7.28,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 5.222
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 114.15,
        "saikou": 8.3,
        "heikin": 5.49,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 6.19
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 138.3,
        "saikou": 9.91,
        "heikin": 7.98,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.264
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 113.15,
        "saikou": 7.04,
        "heikin": 4.92,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 5.891
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 142.258,
        "saikou": 10,
        "heikin": 8.49,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.035
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 115.118,
        "saikou": 8.5,
        "heikin": 5.65,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.49
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 140.268,
        "saikou": 9.91,
        "heikin": 8.67,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 7.444
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 119.058,
        "saikou": 10,
        "heikin": 6.32,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.099
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 8.95,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.296
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 54.028,
        "saikou": 10,
        "heikin": 6.62,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.556
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 77.218,
        "saikou": 9.91,
        "heikin": 9.63,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.199
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 88.863,
        "saikou": 10,
        "heikin": 6.41,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.257
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 112.218,
        "saikou": 9.91,
        "heikin": 8.87,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.209
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 90.908,
        "saikou": 10,
        "heikin": 6.57,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.249
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 112.218,
        "saikou": 9.91,
        "heikin": 8.74,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.809
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 90.908,
        "saikou": 10,
        "heikin": 6.28,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.139
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 112.218,
        "saikou": 9.91,
        "heikin": 8.82,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.497
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 90.908,
        "saikou": 10,
        "heikin": 6.25,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.719
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 110.25,
        "saikou": 9.91,
        "heikin": 8.64,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.743
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 112.218,
        "saikou": 9.91,
        "heikin": 8.37,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.709
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 81.752,
        "saikou": 10,
        "heikin": 6.51,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 5.832
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 112.218,
        "saikou": 9.91,
        "heikin": 8.85,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 6.631
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 112.218,
        "saikou": 9.91,
        "heikin": 8.81,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.034
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 158.702,
        "saikou": 6.04,
        "heikin": 2.64,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 4.146
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 158.702,
        "saikou": 2.13,
        "heikin": 1.64,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 4.411
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 158.702,
        "saikou": 2.27,
        "heikin": 1.7,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 4.778
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 160.047,
        "saikou": 2.33,
        "heikin": 1.89,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 4.515
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 160.047,
        "saikou": 2.33,
        "heikin": 1.81,
        "boshuAvg30d": 110.9,
        "heikinAvg30d": 4.239
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 162.012,
        "saikou": 2.19,
        "heikin": 1.63,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 4.347
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 162.012,
        "saikou": 6.4,
        "heikin": 2.88,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.12
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 162.012,
        "saikou": 6.41,
        "heikin": 2.83,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.994
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 162.012,
        "saikou": 6.29,
        "heikin": 2.76,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.025
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 160.033,
        "saikou": 5.74,
        "heikin": 2.59,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.376
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 138.012,
        "saikou": 5.64,
        "heikin": 2.61,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.123
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 136.362,
        "saikou": 5.06,
        "heikin": 2.23,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.823
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 135.165,
        "saikou": 4.32,
        "heikin": 2.03,
        "boshuAvg30d": 126.5,
        "heikinAvg30d": 3.677
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 133.2,
        "saikou": 7.29,
        "heikin": 3.81,
        "boshuAvg30d": 129.5,
        "heikinAvg30d": 3.58
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 129.202,
        "saikou": 8.65,
        "heikin": 4.46,
        "boshuAvg30d": 132.6,
        "heikinAvg30d": 3.708
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 131.167,
        "saikou": 4.32,
        "heikin": 2.24,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 4.0
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 131.167,
        "saikou": 3.96,
        "heikin": 2.15,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 3.869
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 130.685,
        "saikou": 8,
        "heikin": 2.42,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 4.056
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 134.68,
        "saikou": 5.65,
        "heikin": 2.86,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 3.846
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 112.72,
        "saikou": 8,
        "heikin": 2.53,
        "boshuAvg30d": 71.0,
        "heikinAvg30d": 4.047
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 122.761,
        "saikou": 4.96,
        "heikin": 2.53,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 4.219
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 89.024,
        "saikou": 5.26,
        "heikin": 3.05,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.272
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 87.533,
        "saikou": 6.27,
        "heikin": 3.55,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 4.383
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 76.863,
        "saikou": 6.27,
        "heikin": 4.15,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 4.544
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 75.534,
        "saikou": 6.91,
        "heikin": 4.86,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.991
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 75.534,
        "saikou": 6.91,
        "heikin": 5.01,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.8
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 80.611,
        "saikou": 5.48,
        "heikin": 3.81,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.637
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 95.177,
        "saikou": 3.84,
        "heikin": 2.13,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.628
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 68.677,
        "saikou": 3.39,
        "heikin": 2.86,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 4.662
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 106.224,
        "saikou": 3.11,
        "heikin": 2.62,
        "boshuAvg30d": 63.1,
        "heikinAvg30d": 4.022
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 162.658,
        "saikou": 9.8,
        "heikin": 2.81,
        "boshuAvg30d": 136.3,
        "heikinAvg30d": 3.541
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 162.694,
        "saikou": 5.1,
        "heikin": 2.47,
        "boshuAvg30d": 136.3,
        "heikinAvg30d": 3.552
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 136.715,
        "saikou": 9.8,
        "heikin": 2.34,
        "boshuAvg30d": 136.3,
        "heikinAvg30d": 3.227
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 100.979,
        "saikou": 9.8,
        "heikin": 2.9,
        "boshuAvg30d": 135.4,
        "heikinAvg30d": 3.202
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 104.677,
        "saikou": 9.95,
        "heikin": 2.94,
        "boshuAvg30d": 134.4,
        "heikinAvg30d": 3.262
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 103.16,
        "saikou": 9.8,
        "heikin": 3.05,
        "boshuAvg30d": 132.4,
        "heikinAvg30d": 2.978
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 99.163,
        "saikou": 9.8,
        "heikin": 3.29,
        "boshuAvg30d": 131.5,
        "heikinAvg30d": 3.229
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 102.824,
        "saikou": 9.8,
        "heikin": 2.72,
        "boshuAvg30d": 131.5,
        "heikinAvg30d": 3.201
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 106.274,
        "saikou": 9.95,
        "heikin": 2.69,
        "boshuAvg30d": 131.5,
        "heikinAvg30d": 3.202
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 94.274,
        "saikou": 9.95,
        "heikin": 2.67,
        "boshuAvg30d": 131.4,
        "heikinAvg30d": 3.344
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 120.707,
        "saikou": 4.82,
        "heikin": 2.31,
        "boshuAvg30d": 130.5,
        "heikinAvg30d": 3.22
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 100.707,
        "saikou": 9.8,
        "heikin": 1.74,
        "boshuAvg30d": 131.4,
        "heikinAvg30d": 3.222
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 126.862,
        "saikou": 3.22,
        "heikin": 2.02,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 2.454
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 128.662,
        "saikou": 4.09,
        "heikin": 2.63,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 3.263
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 114.595,
        "saikou": 3.35,
        "heikin": 2.15,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 2.951
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 112.665,
        "saikou": 3.74,
        "heikin": 1.99,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 3.868
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 112.665,
        "saikou": 3.84,
        "heikin": 1.97,
        "boshuAvg30d": 39.5,
        "heikinAvg30d": 4.069
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 127.165,
        "saikou": 5.06,
        "heikin": 2.3,
        "boshuAvg30d": 39.4,
        "heikinAvg30d": 4.827
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 146,
        "ouatsu": 130.504,
        "saikou": 0.75,
        "heikin": 0.47,
        "boshuAvg30d": 157.1,
        "heikinAvg30d": 0.782
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 146,
        "ouatsu": 212.679,
        "saikou": 2.76,
        "heikin": 1.29,
        "boshuAvg30d": 157.1,
        "heikinAvg30d": 0.749
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 146,
        "ouatsu": 309.229,
        "saikou": 2.57,
        "heikin": 1.32,
        "boshuAvg30d": 157.1,
        "heikinAvg30d": 0.692
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 145,
        "ouatsu": 306.798,
        "saikou": 2.18,
        "heikin": 1.2,
        "boshuAvg30d": 156.2,
        "heikinAvg30d": 0.732
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 144,
        "ouatsu": 288.197,
        "saikou": 2.28,
        "heikin": 1.17,
        "boshuAvg30d": 155.1,
        "heikinAvg30d": 0.674
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 143,
        "ouatsu": 232.176,
        "saikou": 2.36,
        "heikin": 1.23,
        "boshuAvg30d": 153.8,
        "heikinAvg30d": 0.694
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 141,
        "ouatsu": 188.794,
        "saikou": 2.14,
        "heikin": 0.64,
        "boshuAvg30d": 151.5,
        "heikinAvg30d": 0.657
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 143,
        "ouatsu": 202.614,
        "saikou": 2.41,
        "heikin": 0.71,
        "boshuAvg30d": 153.5,
        "heikinAvg30d": 0.718
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 143,
        "ouatsu": 196.707,
        "saikou": 2.49,
        "heikin": 0.72,
        "boshuAvg30d": 153.5,
        "heikinAvg30d": 0.693
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 144,
        "ouatsu": 174.641,
        "saikou": 0.39,
        "heikin": 0.28,
        "boshuAvg30d": 154.5,
        "heikinAvg30d": 0.649
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 144,
        "ouatsu": 174.079,
        "saikou": 1,
        "heikin": 0.28,
        "boshuAvg30d": 154.5,
        "heikinAvg30d": 0.653
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 144,
        "ouatsu": 177.925,
        "saikou": 1,
        "heikin": 0.28,
        "boshuAvg30d": 154.5,
        "heikinAvg30d": 0.7
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 183.572,
        "saikou": 0.4,
        "heikin": 0.29,
        "boshuAvg30d": 175.4,
        "heikinAvg30d": 0.899
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 173,
        "ouatsu": 170.374,
        "saikou": 9.93,
        "heikin": 1.16,
        "boshuAvg30d": 183.4,
        "heikinAvg30d": 1.202
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 178,
        "ouatsu": 150.37,
        "saikou": 3.04,
        "heikin": 1.22,
        "boshuAvg30d": 189.0,
        "heikinAvg30d": 1.404
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 182,
        "ouatsu": 223.059,
        "saikou": 7.09,
        "heikin": 3.09,
        "boshuAvg30d": 193.1,
        "heikinAvg30d": 1.378
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 182,
        "ouatsu": 243.478,
        "saikou": 7.1,
        "heikin": 2.88,
        "boshuAvg30d": 193.1,
        "heikinAvg30d": 1.032
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 182,
        "ouatsu": 161.913,
        "saikou": 0.75,
        "heikin": 0.45,
        "boshuAvg30d": 193.1,
        "heikinAvg30d": 1.318
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 173,
        "ouatsu": 160.041,
        "saikou": 0.5,
        "heikin": 0.33,
        "boshuAvg30d": 184.5,
        "heikinAvg30d": 1.294
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 182.51,
        "saikou": 2.63,
        "heikin": 1.14,
        "boshuAvg30d": 184.6,
        "heikinAvg30d": 1.266
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 173,
        "ouatsu": 260.883,
        "saikou": 2.22,
        "heikin": 1.25,
        "boshuAvg30d": 184.6,
        "heikinAvg30d": 1.205
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 172,
        "ouatsu": 334.258,
        "saikou": 2.63,
        "heikin": 1.66,
        "boshuAvg30d": 183.7,
        "heikinAvg30d": 1.223
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 168,
        "ouatsu": 314.755,
        "saikou": 2.6,
        "heikin": 1.58,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 1.268
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 169,
        "ouatsu": 315.162,
        "saikou": 0.84,
        "heikin": 0.45,
        "boshuAvg30d": 180.6,
        "heikinAvg30d": 1.386
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 169,
        "ouatsu": 316.552,
        "saikou": 0.65,
        "heikin": 0.43,
        "boshuAvg30d": 180.4,
        "heikinAvg30d": 1.042
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 169,
        "ouatsu": 310.257,
        "saikou": 1.08,
        "heikin": 0.64,
        "boshuAvg30d": 180.4,
        "heikinAvg30d": 0.982
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 169,
        "ouatsu": 344.444,
        "saikou": 1.85,
        "heikin": 1.1,
        "boshuAvg30d": 180.4,
        "heikinAvg30d": 1.164
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 168,
        "ouatsu": 358.964,
        "saikou": 1.97,
        "heikin": 1.25,
        "boshuAvg30d": 179.5,
        "heikinAvg30d": 1.35
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 168,
        "ouatsu": 309.78,
        "saikou": 2.19,
        "heikin": 1.3,
        "boshuAvg30d": 179.4,
        "heikinAvg30d": 1.142
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 168,
        "ouatsu": 298.136,
        "saikou": 2.14,
        "heikin": 1.27,
        "boshuAvg30d": 179.4,
        "heikinAvg30d": 1.274
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 167,
        "ouatsu": 171.883,
        "saikou": 1,
        "heikin": 0.63,
        "boshuAvg30d": 178.4,
        "heikinAvg30d": 1.134
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 167,
        "ouatsu": 218.25,
        "saikou": 2.58,
        "heikin": 1.13,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 1.134
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 167,
        "ouatsu": 175.765,
        "saikou": 1.3,
        "heikin": 0.68,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 1.11
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 228.9,
        "saikou": 6.31,
        "heikin": 2.72,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 1.333
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 210.568,
        "saikou": 6.37,
        "heikin": 2.73,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 1.342
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 167,
        "ouatsu": 148.618,
        "saikou": 6.6,
        "heikin": 1.78,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 1.232
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 167,
        "ouatsu": 146.901,
        "saikou": 2.84,
        "heikin": 0.96,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 1.15
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 167,
        "ouatsu": 160.516,
        "saikou": 1.3,
        "heikin": 0.91,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 1.134
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 167,
        "ouatsu": 202.06,
        "saikou": 5.61,
        "heikin": 1.55,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 1.053
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 166,
        "ouatsu": 192.096,
        "saikou": 4.49,
        "heikin": 1.21,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 0.912
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 166,
        "ouatsu": 237.424,
        "saikou": 3.37,
        "heikin": 1.48,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 0.875
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 166,
        "ouatsu": 233.35,
        "saikou": 3.23,
        "heikin": 1.37,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 0.76
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 163.897,
        "saikou": 1,
        "heikin": 0.38,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 0.664
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 165,
        "ouatsu": 189.314,
        "saikou": 1,
        "heikin": 0.41,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 1.155
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 165,
        "ouatsu": 174.149,
        "saikou": 1,
        "heikin": 0.42,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 1.045
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 163,
        "ouatsu": 179.763,
        "saikou": 1,
        "heikin": 0.39,
        "boshuAvg30d": 173.5,
        "heikinAvg30d": 0.856
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 161,
        "ouatsu": 181.69,
        "saikou": 1,
        "heikin": 0.42,
        "boshuAvg30d": 171.5,
        "heikinAvg30d": 0.914
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 160,
        "ouatsu": 170.402,
        "saikou": 1,
        "heikin": 0.41,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 0.87
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 335.398,
        "saikou": 2.5,
        "heikin": 0.86,
        "boshuAvg30d": 62.4,
        "heikinAvg30d": 1.725
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 341.286,
        "saikou": 2.97,
        "heikin": 1.23,
        "boshuAvg30d": 62.4,
        "heikinAvg30d": 1.565
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 344.683,
        "saikou": 2.83,
        "heikin": 1.38,
        "boshuAvg30d": 62.4,
        "heikinAvg30d": 1.61
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 341.829,
        "saikou": 3.01,
        "heikin": 0.85,
        "boshuAvg30d": 62.3,
        "heikinAvg30d": 1.535
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 320.023,
        "saikou": 2.5,
        "heikin": 1.1,
        "boshuAvg30d": 61.4,
        "heikinAvg30d": 1.592
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 348.044,
        "saikou": 2.45,
        "heikin": 0.62,
        "boshuAvg30d": 61.3,
        "heikinAvg30d": 1.547
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 394.392,
        "saikou": 0.87,
        "heikin": 0.49,
        "boshuAvg30d": 59.4,
        "heikinAvg30d": 1.474
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 368.11,
        "saikou": 1.13,
        "heikin": 0.52,
        "boshuAvg30d": 59.4,
        "heikinAvg30d": 1.522
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 349.71,
        "saikou": 0.6,
        "heikin": 0.51,
        "boshuAvg30d": 59.4,
        "heikinAvg30d": 1.416
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 416.33,
        "saikou": 2.5,
        "heikin": 0.66,
        "boshuAvg30d": 59.4,
        "heikinAvg30d": 1.429
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 367.962,
        "saikou": 2.5,
        "heikin": 0.71,
        "boshuAvg30d": 59.4,
        "heikinAvg30d": 1.254
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 414.194,
        "saikou": 2.5,
        "heikin": 0.88,
        "boshuAvg30d": 59.4,
        "heikinAvg30d": 1.204
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 404.694,
        "saikou": 1.65,
        "heikin": 1.23,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 1.517
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 397.341,
        "saikou": 2.05,
        "heikin": 1.5,
        "boshuAvg30d": 73.5,
        "heikinAvg30d": 1.877
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 406.11,
        "saikou": 3.48,
        "heikin": 2.36,
        "boshuAvg30d": 76.5,
        "heikinAvg30d": 2.182
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 406.11,
        "saikou": 2.74,
        "heikin": 2.08,
        "boshuAvg30d": 78.5,
        "heikinAvg30d": 1.949
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 411.988,
        "saikou": 2.19,
        "heikin": 1.77,
        "boshuAvg30d": 78.5,
        "heikinAvg30d": 2.016
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 411.988,
        "saikou": 2.56,
        "heikin": 1.64,
        "boshuAvg30d": 78.5,
        "heikinAvg30d": 2.263
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 406.085,
        "saikou": 1.8,
        "heikin": 1.38,
        "boshuAvg30d": 83.5,
        "heikinAvg30d": 2.184
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 386.307,
        "saikou": 2.12,
        "heikin": 1.35,
        "boshuAvg30d": 83.5,
        "heikinAvg30d": 2.783
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 396.593,
        "saikou": 2.77,
        "heikin": 1.4,
        "boshuAvg30d": 84.4,
        "heikinAvg30d": 3.147
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 291.847,
        "saikou": 4.1,
        "heikin": 2.1,
        "boshuAvg30d": 83.5,
        "heikinAvg30d": 3.161
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 265.422,
        "saikou": 3.43,
        "heikin": 2.21,
        "boshuAvg30d": 83.4,
        "heikinAvg30d": 2.965
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 263.431,
        "saikou": 9.87,
        "heikin": 2.58,
        "boshuAvg30d": 82.4,
        "heikinAvg30d": 2.878
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 240.635,
        "saikou": 9.87,
        "heikin": 3,
        "boshuAvg30d": 78.4,
        "heikinAvg30d": 2.796
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 222.854,
        "saikou": 9.87,
        "heikin": 2.4,
        "boshuAvg30d": 78.4,
        "heikinAvg30d": 2.82
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 230.286,
        "saikou": 9.26,
        "heikin": 2.51,
        "boshuAvg30d": 78.4,
        "heikinAvg30d": 2.276
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 240.189,
        "saikou": 9.11,
        "heikin": 2.48,
        "boshuAvg30d": 77.5,
        "heikinAvg30d": 2.344
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 204.753,
        "saikou": 9.24,
        "heikin": 2.28,
        "boshuAvg30d": 77.5,
        "heikinAvg30d": 2.403
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 255.933,
        "saikou": 3.98,
        "heikin": 1.77,
        "boshuAvg30d": 77.5,
        "heikinAvg30d": 2.47
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 239.842,
        "saikou": 4.28,
        "heikin": 2.28,
        "boshuAvg30d": 76.4,
        "heikinAvg30d": 2.511
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 314.772,
        "saikou": 9.87,
        "heikin": 2.04,
        "boshuAvg30d": 76.4,
        "heikinAvg30d": 2.498
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 273.012,
        "saikou": 6.78,
        "heikin": 2.53,
        "boshuAvg30d": 76.4,
        "heikinAvg30d": 2.623
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 283.878,
        "saikou": 4.11,
        "heikin": 2.47,
        "boshuAvg30d": 75.4,
        "heikinAvg30d": 2.946
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 293.831,
        "saikou": 6.78,
        "heikin": 2.53,
        "boshuAvg30d": 75.4,
        "heikinAvg30d": 2.843
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 299.529,
        "saikou": 6.82,
        "heikin": 2.05,
        "boshuAvg30d": 75.3,
        "heikinAvg30d": 2.418
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 293.072,
        "saikou": 7.02,
        "heikin": 2.13,
        "boshuAvg30d": 74.2,
        "heikinAvg30d": 2.753
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 294.972,
        "saikou": 9.87,
        "heikin": 1.68,
        "boshuAvg30d": 73.3,
        "heikinAvg30d": 2.733
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 295.259,
        "saikou": 2.5,
        "heikin": 1.2,
        "boshuAvg30d": 74.2,
        "heikinAvg30d": 2.049
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 303.344,
        "saikou": 9.87,
        "heikin": 1.36,
        "boshuAvg30d": 74.2,
        "heikinAvg30d": 2.087
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 301.016,
        "saikou": 3.5,
        "heikin": 1.26,
        "boshuAvg30d": 74.2,
        "heikinAvg30d": 1.982
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 303.015,
        "saikou": 3.5,
        "heikin": 1.26,
        "boshuAvg30d": 74.2,
        "heikinAvg30d": 1.839
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 312.471,
        "saikou": 3.97,
        "heikin": 1.17,
        "boshuAvg30d": 75.3,
        "heikinAvg30d": 1.736
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 314.47,
        "saikou": 3.56,
        "heikin": 1.1,
        "boshuAvg30d": 75.3,
        "heikinAvg30d": 1.808
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 354.825,
        "saikou": 4.02,
        "heikin": 2.15,
        "boshuAvg30d": 75.3,
        "heikinAvg30d": 1.928
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 356.815,
        "saikou": 3.33,
        "heikin": 2.04,
        "boshuAvg30d": 74.2,
        "heikinAvg30d": 1.693
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 333.457,
        "saikou": 3.71,
        "heikin": 1.9,
        "boshuAvg30d": 72.3,
        "heikinAvg30d": 1.731
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 354.904,
        "saikou": 2.82,
        "heikin": 1.47,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 1.677
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 2.5,
        "heikin": 2.38,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.658
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 2.4,
        "heikin": 2.3,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.609
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 6.5,
        "heikin": 4.6,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.391
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 5,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.739
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 6.85,
        "boshuAvg30d": 59.1,
        "heikinAvg30d": 3.135
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 6,
        "heikin": 6,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 3.867
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 6.7,
        "heikin": 6.08,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 3.993
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.39,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 4.1
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6.44,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 3.282
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 2.95,
        "heikin": 2.95,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 3.006
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6.07,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.689
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6.29,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.861
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 6.1,
        "heikin": 6.05,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 2.895
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 7.35,
        "heikin": 6.66,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 3.519
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6.95,
        "heikin": 5.95,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 3.711
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.7,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 4.155
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0.29,
        "heikin": 0.29,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 3.941
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 4.737
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.764
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.012
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.9,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 5.003
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.416
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.92
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 3.984
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 5.85,
        "heikin": 5.85,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 2.271
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.41,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 2.783
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.16,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.97
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.94,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 5.657
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 6.29
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 5.989
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 5.814
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 5.95,
        "heikin": 5.95,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 5.905
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.7,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 4.911
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 5.209
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.09,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 4.882
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.21,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 4.686
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 5.65,
        "heikin": 5.65,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.024
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7.15,
        "heikin": 7.15,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.379
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 4.45,
        "heikin": 4.45,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.323
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 5.15,
        "heikin": 5.15,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 5.45
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 4.95,
        "heikin": 4.95,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.466
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 4.623
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 4.597
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 3.583
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 3.35,
        "heikin": 3.35,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 4.084
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 3.944
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 3.25,
        "heikin": 3.25,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 3.212
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 1.816
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 196.829,
        "saikou": 2.42,
        "heikin": 1.33,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 2.51
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 139.64,
        "saikou": 2.53,
        "heikin": 0.95,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 2.668
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 204.783,
        "saikou": 5.57,
        "heikin": 4.01,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 2.796
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 258.49,
        "saikou": 4.31,
        "heikin": 3.6,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 2.637
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 258.49,
        "saikou": 4.31,
        "heikin": 3.56,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 2.833
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 258.49,
        "saikou": 4.18,
        "heikin": 3.45,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 3.434
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 270.513,
        "saikou": 4.13,
        "heikin": 3.43,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 3.343
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 272.363,
        "saikou": 4.13,
        "heikin": 3.26,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 3.467
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 272.363,
        "saikou": 4.07,
        "heikin": 3.33,
        "boshuAvg30d": 266.6,
        "heikinAvg30d": 3.176
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 272.363,
        "saikou": 3.83,
        "heikin": 3.43,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 2.736
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 268.477,
        "saikou": 3.79,
        "heikin": 3.02,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 2.517
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 204.293,
        "saikou": 4.84,
        "heikin": 3.19,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 2.491
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 135.685,
        "saikou": 2.03,
        "heikin": 1.98,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 2.595
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 137.368,
        "saikou": 2.16,
        "heikin": 2.07,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 3.138
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 2.82,
        "heikin": 2.09,
        "boshuAvg30d": 285.6,
        "heikinAvg30d": 3.13
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 137.368,
        "saikou": 2.03,
        "heikin": 1.99,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 3.031
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 137.368,
        "saikou": 3.44,
        "heikin": 1.94,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 3.06
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 137.368,
        "saikou": 2.3,
        "heikin": 2.3,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 3.887
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 3.12,
        "boshuAvg30d": 290.5,
        "heikinAvg30d": 3.53
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 137.368,
        "saikou": 5.85,
        "heikin": 3.34,
        "boshuAvg30d": 290.5,
        "heikinAvg30d": 3.7
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 107.572,
        "saikou": 7.98,
        "heikin": 5.47,
        "boshuAvg30d": 290.5,
        "heikinAvg30d": 3.815
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 120.048,
        "saikou": 5.8,
        "heikin": 2.29,
        "boshuAvg30d": 289.5,
        "heikinAvg30d": 3.726
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 109.557,
        "saikou": 7.5,
        "heikin": 4.49,
        "boshuAvg30d": 288.4,
        "heikinAvg30d": 3.741
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 107.559,
        "saikou": 7.98,
        "heikin": 5.09,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 3.238
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 107.617,
        "saikou": 7.98,
        "heikin": 4.88,
        "boshuAvg30d": 287.4,
        "heikinAvg30d": 2.984
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 107.617,
        "saikou": 7.98,
        "heikin": 5.06,
        "boshuAvg30d": 287.4,
        "heikinAvg30d": 3.179
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 109.557,
        "saikou": 7.98,
        "heikin": 5.69,
        "boshuAvg30d": 287.4,
        "heikinAvg30d": 3.87
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 107.617,
        "saikou": 7.98,
        "heikin": 5.07,
        "boshuAvg30d": 287.4,
        "heikinAvg30d": 5.013
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 131.564,
        "saikou": 7.98,
        "heikin": 4.08,
        "boshuAvg30d": 287.4,
        "heikinAvg30d": 4.985
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 179.452,
        "saikou": 4.11,
        "heikin": 0.99,
        "boshuAvg30d": 287.4,
        "heikinAvg30d": 4.997
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 199.064,
        "saikou": 6.5,
        "heikin": 1.64,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 4.752
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 193.052,
        "saikou": 6.7,
        "heikin": 1.91,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 4.732
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 88.003,
        "saikou": 6.7,
        "heikin": 5.64,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 3.956
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 156.611,
        "saikou": 4.93,
        "heikin": 4.52,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 4.199
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 88.003,
        "saikou": 6.7,
        "heikin": 5.3,
        "boshuAvg30d": 285.6,
        "heikinAvg30d": 4.361
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 88.003,
        "saikou": 6.7,
        "heikin": 4.29,
        "boshuAvg30d": 284.6,
        "heikinAvg30d": 4.595
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 89.351,
        "saikou": 6.7,
        "heikin": 5.25,
        "boshuAvg30d": 284.4,
        "heikinAvg30d": 4.997
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 86.043,
        "saikou": 6.7,
        "heikin": 5.22,
        "boshuAvg30d": 284.4,
        "heikinAvg30d": 5.316
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 88.003,
        "saikou": 6.7,
        "heikin": 4.4,
        "boshuAvg30d": 284.4,
        "heikinAvg30d": 5.284
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 88.003,
        "saikou": 6.7,
        "heikin": 5.38,
        "boshuAvg30d": 283.4,
        "heikinAvg30d": 5.45
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 87.958,
        "saikou": 6.7,
        "heikin": 3.4,
        "boshuAvg30d": 283.3,
        "heikinAvg30d": 5.094
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 135.383,
        "saikou": 5.58,
        "heikin": 3.3,
        "boshuAvg30d": 283.4,
        "heikinAvg30d": 3.563
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 267.564,
        "saikou": 5.08,
        "heikin": 1.66,
        "boshuAvg30d": 283.4,
        "heikinAvg30d": 3.341
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 266.161,
        "saikou": 5.58,
        "heikin": 1.83,
        "boshuAvg30d": 283.4,
        "heikinAvg30d": 3.332
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 268.041,
        "saikou": 4.8,
        "heikin": 1.26,
        "boshuAvg30d": 283.4,
        "heikinAvg30d": 3.403
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 291.979,
        "saikou": 2.9,
        "heikin": 1.05,
        "boshuAvg30d": 281.4,
        "heikinAvg30d": 3.129
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 291.979,
        "saikou": 3,
        "heikin": 1.24,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 2.58
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 179.206,
        "saikou": 2.5,
        "heikin": 1.62,
        "boshuAvg30d": 276.6,
        "heikinAvg30d": 2.493
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 168.291,
        "saikou": 2.29,
        "heikin": 1.92,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.727
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 168.291,
        "saikou": 2.29,
        "heikin": 1.95,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.687
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 170.091,
        "saikou": 2.29,
        "heikin": 1.95,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.563
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 172.081,
        "saikou": 2.57,
        "heikin": 1.97,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.59
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 172.081,
        "saikou": 2.29,
        "heikin": 1.94,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.621
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 172.081,
        "saikou": 2.29,
        "heikin": 1.9,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.884
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 192.923,
        "saikou": 2.29,
        "heikin": 1.9,
        "boshuAvg30d": 112.7,
        "heikinAvg30d": 1.817
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 191.053,
        "saikou": 2,
        "heikin": 1.8,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.13
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 191.053,
        "saikou": 2.29,
        "heikin": 1.94,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.049
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 191.053,
        "saikou": 2.29,
        "heikin": 1.99,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.353
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 191.053,
        "saikou": 2.2,
        "heikin": 1.92,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.453
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 191.053,
        "saikou": 2.44,
        "heikin": 2.16,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.427
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 190.053,
        "saikou": 2.29,
        "heikin": 2.09,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.294
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 174.186,
        "saikou": 2.29,
        "heikin": 2.1,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 2.464
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 127.783,
        "saikou": 2.41,
        "heikin": 2.17,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 2.837
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 127.783,
        "saikou": 5.26,
        "heikin": 2.71,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 2.666
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 175.663,
        "saikou": 3.97,
        "heikin": 2.37,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 2.952
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 175.663,
        "saikou": 2.94,
        "heikin": 2.23,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 2.689
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 175.663,
        "saikou": 2.29,
        "heikin": 2.07,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.348
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 180.458,
        "saikou": 6.73,
        "heikin": 3.36,
        "boshuAvg30d": 121.7,
        "heikinAvg30d": 2.163
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 182.436,
        "saikou": 5.91,
        "heikin": 3.07,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 2.016
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 160.558,
        "saikou": 5.41,
        "heikin": 3.04,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 1.962
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 160.558,
        "saikou": 5.11,
        "heikin": 2.93,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 1.976
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 150.568,
        "saikou": 2.81,
        "heikin": 2.17,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 1.793
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 142.013,
        "saikou": 2.29,
        "heikin": 1.89,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 1.529
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 153.963,
        "saikou": 2.81,
        "heikin": 2.08,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 1.591
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 153.963,
        "saikou": 5.11,
        "heikin": 2.69,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 1.673
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 153.963,
        "saikou": 5.21,
        "heikin": 2.77,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 1.879
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 155.763,
        "saikou": 5.58,
        "heikin": 2.99,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 1.949
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 177.641,
        "saikou": 5.89,
        "heikin": 2.99,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.11
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 184.306,
        "saikou": 6.88,
        "heikin": 4.32,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 2.45
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 184.306,
        "saikou": 3.9,
        "heikin": 2.13,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 2.82
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 177.641,
        "saikou": 8.55,
        "heikin": 4.07,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 2.9
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 155.763,
        "saikou": 7.77,
        "heikin": 4.18,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.284
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 155.763,
        "saikou": 7.7,
        "heikin": 4.25,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.346
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 155.763,
        "saikou": 7.88,
        "heikin": 4.26,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.408
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 154.665,
        "saikou": 7.67,
        "heikin": 4.54,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.649
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 154.665,
        "saikou": 7.92,
        "heikin": 4.2,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.477
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 154.665,
        "saikou": 7.93,
        "heikin": 4.39,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.263
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 156.655,
        "saikou": 7.71,
        "heikin": 3.89,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.087
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 178.533,
        "saikou": 8.16,
        "heikin": 3.82,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 3.199
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 178.533,
        "saikou": 8.03,
        "heikin": 3.75,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 2.95
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 178.533,
        "saikou": 2.33,
        "heikin": 2.1,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 2.56
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 207.325,
        "saikou": 4.45,
        "heikin": 2.59,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 2.237
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 207.325,
        "saikou": 2.29,
        "heikin": 2.02,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 2.37
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 175.591,
        "saikou": 2.29,
        "heikin": 2.01,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 2.122
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 175.591,
        "saikou": 2.29,
        "heikin": 2.05,
        "boshuAvg30d": 115.7,
        "heikinAvg30d": 2.059
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 175.591,
        "saikou": 2.46,
        "heikin": 1.92,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 1.765
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 143.343,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.837
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 144.343,
        "saikou": 1.6,
        "heikin": 1.1,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.703
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 144.343,
        "saikou": 1.6,
        "heikin": 1.1,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.672
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.689
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.744
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 1.51,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.777
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 111.326,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.802
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 99.783,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.834
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 111.326,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.869
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 111.326,
        "saikou": 1.6,
        "heikin": 1.12,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.883
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 111.326,
        "saikou": 1.6,
        "heikin": 1.12,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.888
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 110.326,
        "saikou": 1.6,
        "heikin": 1.12,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 0.895
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 1.061
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 1.07,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 1.061
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 87.326,
        "saikou": 1.6,
        "heikin": 1.52,
        "boshuAvg30d": 45.8,
        "heikinAvg30d": 1.095
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 89.326,
        "saikou": 1.6,
        "heikin": 1.52,
        "boshuAvg30d": 46.8,
        "heikinAvg30d": 1.086
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 1.52,
        "boshuAvg30d": 46.8,
        "heikinAvg30d": 1.162
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 1.52,
        "boshuAvg30d": 46.8,
        "heikinAvg30d": 1.074
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 51.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 1.158
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 97.326,
        "saikou": 1.7,
        "heikin": 1.38,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 1.165
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 103.826,
        "saikou": 1.92,
        "heikin": 0.99,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 1.079
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 104.826,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 1.11
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 101.843,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 1.113
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 101.843,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 1.099
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 101.843,
        "saikou": 1.6,
        "heikin": 1.28,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 1.067
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 101.843,
        "saikou": 1.92,
        "heikin": 0.96,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 1.079
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 0.97,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 1.054
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 0.97,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 1.044
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 111.826,
        "saikou": 1.69,
        "heikin": 1.03,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 1.111
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 111.826,
        "saikou": 1.69,
        "heikin": 0.96,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 1.104
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 126.826,
        "saikou": 1.6,
        "heikin": 1.37,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 1.198
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 75.326,
        "saikou": 1.7,
        "heikin": 1.52,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 1.157
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 66.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 1.334
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 77.326,
        "saikou": 1.7,
        "heikin": 1.57,
        "boshuAvg30d": 44.8,
        "heikinAvg30d": 1.531
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 62.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 1.509
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 61.343,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 43.8,
        "heikinAvg30d": 1.512
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 77.343,
        "saikou": 1.6,
        "heikin": 0.8,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 1.693
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 78.343,
        "saikou": 1.6,
        "heikin": 0.8,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 1.573
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 78.343,
        "saikou": 1.6,
        "heikin": 0.8,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 1.376
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 78.343,
        "saikou": 1.6,
        "heikin": 0.83,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 1.373
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 50.343,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 1.308
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 50.343,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 1.375
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 84.343,
        "saikou": 1.6,
        "heikin": 1.55,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 1.107
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 98.343,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 0.987
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 128.326,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 0.91
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 129.326,
        "saikou": 1.53,
        "heikin": 0.97,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 0.821
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 129.326,
        "saikou": 1.53,
        "heikin": 0.98,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 0.86
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 160.326,
        "saikou": 1.07,
        "heikin": 0.59,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 0.882
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 209.82,
        "saikou": 6.06,
        "heikin": 3.04,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 4.17
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 178.968,
        "saikou": 5.95,
        "heikin": 2.95,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 3.913
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 213.86,
        "saikou": 3.69,
        "heikin": 1.08,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 3.888
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 217.835,
        "saikou": 3.61,
        "heikin": 0.99,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 3.885
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 209.121,
        "saikou": 3.61,
        "heikin": 0.99,
        "boshuAvg30d": 162.5,
        "heikinAvg30d": 4.005
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 216.014,
        "saikou": 3.97,
        "heikin": 1.08,
        "boshuAvg30d": 161.6,
        "heikinAvg30d": 4.171
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 248.038,
        "saikou": 4.1,
        "heikin": 1.03,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 4.036
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 246.17,
        "saikou": 4.01,
        "heikin": 1.01,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 4.199
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 249.998,
        "saikou": 4.1,
        "heikin": 1.03,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 4.216
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 251.438,
        "saikou": 4.6,
        "heikin": 1.17,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 4.28
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 246.958,
        "saikou": 3.53,
        "heikin": 1.07,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 4.43
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 250.931,
        "saikou": 7.37,
        "heikin": 1.57,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 4.488
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 295.111,
        "saikou": 9.45,
        "heikin": 5.72,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 4.658
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 272.837,
        "saikou": 8.28,
        "heikin": 5.8,
        "boshuAvg30d": 166.6,
        "heikinAvg30d": 4.801
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 298.601,
        "saikou": 8.77,
        "heikin": 6.27,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 5.037
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 294.046,
        "saikou": 8.28,
        "heikin": 5.79,
        "boshuAvg30d": 168.6,
        "heikinAvg30d": 4.988
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 301.854,
        "saikou": 8.2,
        "heikin": 5.86,
        "boshuAvg30d": 168.6,
        "heikinAvg30d": 4.961
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 304.767,
        "saikou": 8.78,
        "heikin": 5.25,
        "boshuAvg30d": 168.6,
        "heikinAvg30d": 5.121
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 258.736,
        "saikou": 7.54,
        "heikin": 4.73,
        "boshuAvg30d": 172.5,
        "heikinAvg30d": 4.816
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 249.671,
        "saikou": 6.56,
        "heikin": 4.12,
        "boshuAvg30d": 173.5,
        "heikinAvg30d": 4.503
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 217.951,
        "saikou": 5.53,
        "heikin": 3.52,
        "boshuAvg30d": 174.5,
        "heikinAvg30d": 4.463
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 211.826,
        "saikou": 4.99,
        "heikin": 3.32,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 3.97
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 208.869,
        "saikou": 2.63,
        "heikin": 1.92,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 3.759
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 208.867,
        "saikou": 3.03,
        "heikin": 1.8,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 3.462
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 193.09,
        "saikou": 3.5,
        "heikin": 1.49,
        "boshuAvg30d": 175.4,
        "heikinAvg30d": 3.506
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 189.27,
        "saikou": 4.05,
        "heikin": 1.76,
        "boshuAvg30d": 175.4,
        "heikinAvg30d": 3.429
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 187.26,
        "saikou": 2.63,
        "heikin": 1.87,
        "boshuAvg30d": 175.4,
        "heikinAvg30d": 3.852
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 187.17,
        "saikou": 4.72,
        "heikin": 3.01,
        "boshuAvg30d": 174.4,
        "heikinAvg30d": 4.341
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 223.829,
        "saikou": 5.24,
        "heikin": 3.47,
        "boshuAvg30d": 174.4,
        "heikinAvg30d": 4.357
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 219.861,
        "saikou": 5.54,
        "heikin": 3.45,
        "boshuAvg30d": 172.4,
        "heikinAvg30d": 4.868
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 227.812,
        "saikou": 6.7,
        "heikin": 4.25,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 5.445
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 249.67,
        "saikou": 8.05,
        "heikin": 5.18,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 5.758
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 254.744,
        "saikou": 8.48,
        "heikin": 5.46,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 5.723
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 231.7,
        "saikou": 8.68,
        "heikin": 5.67,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 6.201
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 196.153,
        "saikou": 5.89,
        "heikin": 4.07,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 6.179
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 208.055,
        "saikou": 6.68,
        "heikin": 4.99,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 5.926
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 233.803,
        "saikou": 6.69,
        "heikin": 5.21,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 5.999
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 231.713,
        "saikou": 6.71,
        "heikin": 5.24,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 6.099
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 239.562,
        "saikou": 6.7,
        "heikin": 5.15,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 6.075
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 241.551,
        "saikou": 5.95,
        "heikin": 4.51,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 5.878
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 226.725,
        "saikou": 6.2,
        "heikin": 4.5,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 5.765
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 197.245,
        "saikou": 6.04,
        "heikin": 4.04,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 5.658
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 179.974,
        "saikou": 5.89,
        "heikin": 3.85,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 5.664
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 210.891,
        "saikou": 7.88,
        "heikin": 4.91,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 5.551
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 231.36,
        "saikou": 7.55,
        "heikin": 4.66,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 5.456
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 221.819,
        "saikou": 6.64,
        "heikin": 3.65,
        "boshuAvg30d": 165.6,
        "heikinAvg30d": 4.861
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 214.823,
        "saikou": 6.77,
        "heikin": 3.92,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 4.818
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 223.449,
        "saikou": 5.61,
        "heikin": 3.42,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 4.146
      }
    ]
  }
};
