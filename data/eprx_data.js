// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/06〜2026/12/05）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-06",
  "fetchedAt": "2026-12-06",
  "avgWindowLabel": "過去30日平均（2026/11/06〜2026/12/05）",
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
      "boshu": 1093,
      "ouatsu": 1560.967,
      "saikou": 9.8,
      "heikin": 2.24,
      "boshuAvg30d": 1153.7,
      "heikinAvg30d": 2.226
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1093,
      "ouatsu": 1548.315,
      "saikou": 9.8,
      "heikin": 2.05,
      "boshuAvg30d": 1153.7,
      "heikinAvg30d": 2.223
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1093,
      "ouatsu": 1551.919,
      "saikou": 9.8,
      "heikin": 2,
      "boshuAvg30d": 1153.7,
      "heikinAvg30d": 2.175
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1092,
      "ouatsu": 1559.032,
      "saikou": 8.57,
      "heikin": 1.97,
      "boshuAvg30d": 1152.7,
      "heikinAvg30d": 2.137
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 1087,
      "ouatsu": 1587.987,
      "saikou": 9.8,
      "heikin": 1.92,
      "boshuAvg30d": 1146.9,
      "heikinAvg30d": 2.203
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 1087,
      "ouatsu": 1492.927,
      "saikou": 9.8,
      "heikin": 2.47,
      "boshuAvg30d": 1146.9,
      "heikinAvg30d": 2.336
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1083,
      "ouatsu": 1633.217,
      "saikou": 9.8,
      "heikin": 2.49,
      "boshuAvg30d": 1155.2,
      "heikinAvg30d": 2.356
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1085,
      "ouatsu": 1598.874,
      "saikou": 9.8,
      "heikin": 2.57,
      "boshuAvg30d": 1158.8,
      "heikinAvg30d": 2.515
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1086,
      "ouatsu": 1574.123,
      "saikou": 9.3,
      "heikin": 2.6,
      "boshuAvg30d": 1159.0,
      "heikinAvg30d": 2.543
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1088,
      "ouatsu": 1601.653,
      "saikou": 9.8,
      "heikin": 2.54,
      "boshuAvg30d": 1161.0,
      "heikinAvg30d": 2.475
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1088,
      "ouatsu": 1564.383,
      "saikou": 9.8,
      "heikin": 2.48,
      "boshuAvg30d": 1161.0,
      "heikinAvg30d": 2.579
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1088,
      "ouatsu": 1604.651,
      "saikou": 9.8,
      "heikin": 2.49,
      "boshuAvg30d": 1161.0,
      "heikinAvg30d": 2.63
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1149,
      "ouatsu": 1642.491,
      "saikou": 9.8,
      "heikin": 2.39,
      "boshuAvg30d": 1220.3,
      "heikinAvg30d": 2.856
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1172,
      "ouatsu": 1592.836,
      "saikou": 9,
      "heikin": 2.43,
      "boshuAvg30d": 1245.0,
      "heikinAvg30d": 3.161
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1192,
      "ouatsu": 1584.216,
      "saikou": 9.99,
      "heikin": 2.66,
      "boshuAvg30d": 1264.2,
      "heikinAvg30d": 3.199
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1206,
      "ouatsu": 1512.284,
      "saikou": 9.99,
      "heikin": 2.64,
      "boshuAvg30d": 1279.0,
      "heikinAvg30d": 3.062
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1206,
      "ouatsu": 1534.998,
      "saikou": 10,
      "heikin": 2.84,
      "boshuAvg30d": 1279.0,
      "heikinAvg30d": 2.966
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1206,
      "ouatsu": 1446.085,
      "saikou": 9.99,
      "heikin": 3.15,
      "boshuAvg30d": 1279.0,
      "heikinAvg30d": 2.924
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1221,
      "ouatsu": 1704.244,
      "saikou": 9.8,
      "heikin": 2.37,
      "boshuAvg30d": 1222.3,
      "heikinAvg30d": 2.828
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1226,
      "ouatsu": 1409.802,
      "saikou": 10,
      "heikin": 3.15,
      "boshuAvg30d": 1227.3,
      "heikinAvg30d": 2.864
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1146,
      "ouatsu": 1499.735,
      "saikou": 10,
      "heikin": 3.26,
      "boshuAvg30d": 1231.7,
      "heikinAvg30d": 2.943
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1147,
      "ouatsu": 1381.982,
      "saikou": 10,
      "heikin": 3.22,
      "boshuAvg30d": 1235.2,
      "heikinAvg30d": 2.9
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1143,
      "ouatsu": 1460.567,
      "saikou": 10,
      "heikin": 3.44,
      "boshuAvg30d": 1229.1,
      "heikinAvg30d": 2.833
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1143,
      "ouatsu": 1466.357,
      "saikou": 9.99,
      "heikin": 3.42,
      "boshuAvg30d": 1229.1,
      "heikinAvg30d": 2.866
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1132,
      "ouatsu": 1422.434,
      "saikou": 9.99,
      "heikin": 3.17,
      "boshuAvg30d": 1214.3,
      "heikinAvg30d": 2.646
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1132,
      "ouatsu": 1420.739,
      "saikou": 9.99,
      "heikin": 3.2,
      "boshuAvg30d": 1214.3,
      "heikinAvg30d": 2.712
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1132,
      "ouatsu": 1465.003,
      "saikou": 9.99,
      "heikin": 3.17,
      "boshuAvg30d": 1214.3,
      "heikinAvg30d": 2.701
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1126,
      "ouatsu": 1421.928,
      "saikou": 9.99,
      "heikin": 3.06,
      "boshuAvg30d": 1210.0,
      "heikinAvg30d": 2.844
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1125,
      "ouatsu": 1486.14,
      "saikou": 9.99,
      "heikin": 2.91,
      "boshuAvg30d": 1209.0,
      "heikinAvg30d": 2.923
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1121,
      "ouatsu": 1502.767,
      "saikou": 9.99,
      "heikin": 2.96,
      "boshuAvg30d": 1203.3,
      "heikinAvg30d": 3.052
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1192,
      "ouatsu": 1574.498,
      "saikou": 9.9,
      "heikin": 2.94,
      "boshuAvg30d": 1257.5,
      "heikinAvg30d": 3.098
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1193,
      "ouatsu": 1697.951,
      "saikou": 9.9,
      "heikin": 2.95,
      "boshuAvg30d": 1257.7,
      "heikinAvg30d": 3.359
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1194,
      "ouatsu": 1704.597,
      "saikou": 9.8,
      "heikin": 2.92,
      "boshuAvg30d": 1257.8,
      "heikinAvg30d": 3.583
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1190,
      "ouatsu": 1691.544,
      "saikou": 9.8,
      "heikin": 2.92,
      "boshuAvg30d": 1255.5,
      "heikinAvg30d": 3.74
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1188,
      "ouatsu": 1651.734,
      "saikou": 9.8,
      "heikin": 2.87,
      "boshuAvg30d": 1253.5,
      "heikinAvg30d": 3.805
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1183,
      "ouatsu": 1708.484,
      "saikou": 9.8,
      "heikin": 2.77,
      "boshuAvg30d": 1244.6,
      "heikinAvg30d": 3.741
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1179,
      "ouatsu": 1760.969,
      "saikou": 9.8,
      "heikin": 3.52,
      "boshuAvg30d": 1240.6,
      "heikinAvg30d": 3.566
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1178,
      "ouatsu": 1713.322,
      "saikou": 9.8,
      "heikin": 3.24,
      "boshuAvg30d": 1240.5,
      "heikinAvg30d": 3.402
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1179,
      "ouatsu": 1801.367,
      "saikou": 10,
      "heikin": 3.24,
      "boshuAvg30d": 1240.6,
      "heikinAvg30d": 3.302
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1176,
      "ouatsu": 1753.357,
      "saikou": 10,
      "heikin": 3.17,
      "boshuAvg30d": 1238.5,
      "heikinAvg30d": 3.197
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1173,
      "ouatsu": 1803.825,
      "saikou": 9.8,
      "heikin": 3.07,
      "boshuAvg30d": 1232.1,
      "heikinAvg30d": 3.166
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1172,
      "ouatsu": 1813.014,
      "saikou": 9.8,
      "heikin": 2.84,
      "boshuAvg30d": 1232.0,
      "heikinAvg30d": 3.162
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1082,
      "ouatsu": 1815.244,
      "saikou": 9.8,
      "heikin": 2.91,
      "boshuAvg30d": 1145.7,
      "heikinAvg30d": 3.022
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1083,
      "ouatsu": 1766.221,
      "saikou": 9.99,
      "heikin": 2.92,
      "boshuAvg30d": 1148.3,
      "heikinAvg30d": 2.981
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1083,
      "ouatsu": 1688.478,
      "saikou": 9.8,
      "heikin": 2.81,
      "boshuAvg30d": 1147.5,
      "heikinAvg30d": 2.992
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1074,
      "ouatsu": 1741.61,
      "saikou": 9.8,
      "heikin": 2.53,
      "boshuAvg30d": 1140.2,
      "heikinAvg30d": 2.891
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 1064,
      "ouatsu": 1636.022,
      "saikou": 9.8,
      "heikin": 2.54,
      "boshuAvg30d": 1131.8,
      "heikinAvg30d": 2.858
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 1056,
      "ouatsu": 1760.805,
      "saikou": 8.85,
      "heikin": 1.72,
      "boshuAvg30d": 1123.8,
      "heikinAvg30d": 2.641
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
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 7.63,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 3.132
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 7.91,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 3.443
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 7.48,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 3.257
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 45.818,
        "saikou": 8.57,
        "heikin": 7.87,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 3.729
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 7.58,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 3.937
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 7.99,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 3.757
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 52.008,
        "saikou": 9.8,
        "heikin": 8.28,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 4.22
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 50.108,
        "saikou": 9.8,
        "heikin": 7.88,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 4.947
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 50.018,
        "saikou": 9.3,
        "heikin": 7.81,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 5.182
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.8,
        "heikin": 8.31,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 4.997
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.8,
        "heikin": 8.34,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 5.034
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.8,
        "heikin": 7.85,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 4.599
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 49.008,
        "saikou": 9.8,
        "heikin": 7.06,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 4.861
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 47.018,
        "saikou": 9,
        "heikin": 7.75,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.095
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 49.008,
        "saikou": 9.8,
        "heikin": 7.9,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.345
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 47.108,
        "saikou": 9.8,
        "heikin": 8.3,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.423
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.08,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.229
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 6.25,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 4.609
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 7.2,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 4.602
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.67,
        "boshuAvg30d": 52.5,
        "heikinAvg30d": 4.055
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.06,
        "boshuAvg30d": 52.5,
        "heikinAvg30d": 4.056
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.25,
        "boshuAvg30d": 53.5,
        "heikinAvg30d": 4.258
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 45.908,
        "saikou": 9.8,
        "heikin": 8.21,
        "boshuAvg30d": 53.5,
        "heikinAvg30d": 4.389
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.73,
        "boshuAvg30d": 53.5,
        "heikinAvg30d": 4.562
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 45.818,
        "saikou": 7.84,
        "heikin": 7.45,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 3.49
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 45.818,
        "saikou": 8.5,
        "heikin": 7.69,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 3.727
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.67,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 4.009
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.4,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 4.859
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 7.09,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 4.307
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 6.98,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 4.23
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 45.908,
        "saikou": 9.8,
        "heikin": 6.8,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 4.473
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.7,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 6.045
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.71,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.715
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.71,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.633
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.54,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.353
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.71,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.369
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.26,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.605
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 25.808,
        "saikou": 9.8,
        "heikin": 7.93,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.163
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 23.908,
        "saikou": 9.8,
        "heikin": 7.85,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.08
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 6,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.801
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 5.64,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.969
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 5.44,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.566
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 46.85,
        "saikou": 9.8,
        "heikin": 5.81,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.872
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.6,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.207
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 65.808,
        "saikou": 9.8,
        "heikin": 6.81,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 5.26
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 134.808,
        "saikou": 9.8,
        "heikin": 3.5,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.185
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 48.908,
        "saikou": 9.8,
        "heikin": 8.2,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 4.897
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 92.908,
        "saikou": 8.85,
        "heikin": 4.36,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 4.618
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 76.71,
        "saikou": 7.88,
        "heikin": 5.86,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 4.739
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 78.51,
        "saikou": 7.93,
        "heikin": 5.77,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 5.003
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 78.51,
        "saikou": 7.91,
        "heikin": 5.75,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 5.192
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 80.47,
        "saikou": 7.91,
        "heikin": 5.52,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 5.106
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 91.14,
        "saikou": 7.83,
        "heikin": 4.53,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 4.915
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 93.04,
        "saikou": 7.67,
        "heikin": 6.77,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 4.51
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 106.04,
        "saikou": 7.67,
        "heikin": 4.24,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 4.48
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 107.54,
        "saikou": 7.56,
        "heikin": 4.18,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 3.985
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 98.968,
        "saikou": 7.47,
        "heikin": 6.58,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 4.034
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 98.968,
        "saikou": 7.56,
        "heikin": 4.72,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 4.251
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 98.968,
        "saikou": 7.43,
        "heikin": 6.54,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 3.948
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 99.218,
        "saikou": 7.43,
        "heikin": 6.54,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 3.794
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 111.538,
        "saikou": 7.43,
        "heikin": 4.74,
        "boshuAvg30d": 130.2,
        "heikinAvg30d": 3.949
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 112.034,
        "saikou": 7.2,
        "heikin": 5.24,
        "boshuAvg30d": 133.2,
        "heikinAvg30d": 3.888
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 113.534,
        "saikou": 6.78,
        "heikin": 4.4,
        "boshuAvg30d": 137.0,
        "heikinAvg30d": 4.495
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 111.956,
        "saikou": 6.64,
        "heikin": 4.16,
        "boshuAvg30d": 139.0,
        "heikinAvg30d": 4.727
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 113.534,
        "saikou": 10,
        "heikin": 4.16,
        "boshuAvg30d": 139.0,
        "heikinAvg30d": 4.787
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 110.038,
        "saikou": 5.77,
        "heikin": 3.83,
        "boshuAvg30d": 139.0,
        "heikinAvg30d": 4.979
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 141,
        "ouatsu": 123.538,
        "saikou": 6.31,
        "heikin": 3.03,
        "boshuAvg30d": 75.2,
        "heikinAvg30d": 4.565
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 142,
        "ouatsu": 121.738,
        "saikou": 10,
        "heikin": 3.58,
        "boshuAvg30d": 76.2,
        "heikinAvg30d": 4.707
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 121.579,
        "saikou": 10,
        "heikin": 3.62,
        "boshuAvg30d": 78.2,
        "heikinAvg30d": 5.147
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 91.839,
        "saikou": 10,
        "heikin": 3.65,
        "boshuAvg30d": 79.2,
        "heikinAvg30d": 5.27
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 97.79,
        "saikou": 10,
        "heikin": 3.84,
        "boshuAvg30d": 79.3,
        "heikinAvg30d": 5.367
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 83.67,
        "saikou": 6.66,
        "heikin": 3.53,
        "boshuAvg30d": 79.3,
        "heikinAvg30d": 5.381
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 95.794,
        "saikou": 6.38,
        "heikin": 3.14,
        "boshuAvg30d": 77.4,
        "heikinAvg30d": 5.918
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 95.794,
        "saikou": 6.66,
        "heikin": 3.24,
        "boshuAvg30d": 77.4,
        "heikinAvg30d": 5.558
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 97.79,
        "saikou": 6.66,
        "heikin": 3.18,
        "boshuAvg30d": 77.4,
        "heikinAvg30d": 5.085
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 95.99,
        "saikou": 6.66,
        "heikin": 3.19,
        "boshuAvg30d": 76.4,
        "heikinAvg30d": 5.01
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 97.79,
        "saikou": 6.66,
        "heikin": 3.57,
        "boshuAvg30d": 76.5,
        "heikinAvg30d": 4.902
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 115.53,
        "saikou": 4.05,
        "heikin": 3.16,
        "boshuAvg30d": 75.4,
        "heikinAvg30d": 3.906
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 115.53,
        "saikou": 4.05,
        "heikin": 2.9,
        "boshuAvg30d": 138.5,
        "heikinAvg30d": 3.835
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 115.566,
        "saikou": 3.99,
        "heikin": 2.78,
        "boshuAvg30d": 138.5,
        "heikinAvg30d": 3.974
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 139.566,
        "saikou": 4.36,
        "heikin": 3.23,
        "boshuAvg30d": 138.5,
        "heikinAvg30d": 4.006
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 84.326,
        "saikou": 3.57,
        "heikin": 2.56,
        "boshuAvg30d": 138.3,
        "heikinAvg30d": 3.65
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 85.826,
        "saikou": 3.5,
        "heikin": 2.54,
        "boshuAvg30d": 137.3,
        "heikinAvg30d": 4.057
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 80.68,
        "saikou": 3.5,
        "heikin": 2.46,
        "boshuAvg30d": 135.3,
        "heikinAvg30d": 3.353
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 83.794,
        "saikou": 3.6,
        "heikin": 2.33,
        "boshuAvg30d": 135.2,
        "heikinAvg30d": 3.075
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 44.298,
        "saikou": 3.5,
        "heikin": 2.38,
        "boshuAvg30d": 135.2,
        "heikinAvg30d": 2.911
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 83.794,
        "saikou": 10,
        "heikin": 2.57,
        "boshuAvg30d": 135.2,
        "heikinAvg30d": 3.002
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 83.794,
        "saikou": 10,
        "heikin": 3.22,
        "boshuAvg30d": 134.3,
        "heikinAvg30d": 3.14
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 107.583,
        "saikou": 3.99,
        "heikin": 2.82,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 3.35
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 109.579,
        "saikou": 4.63,
        "heikin": 3.47,
        "boshuAvg30d": 134.3,
        "heikinAvg30d": 3.479
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 109.738,
        "saikou": 4.63,
        "heikin": 2.89,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 2.729
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 75.538,
        "saikou": 3.99,
        "heikin": 1.33,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 3.251
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 111.538,
        "saikou": 6.86,
        "heikin": 5.22,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 3.315
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 98.968,
        "saikou": 6.93,
        "heikin": 5.28,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 4.245
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 98.968,
        "saikou": 7,
        "heikin": 5.34,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 4.244
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 94.018,
        "saikou": 7.38,
        "heikin": 5.88,
        "boshuAvg30d": 45.2,
        "heikinAvg30d": 5.206
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 226,
        "ouatsu": 519.179,
        "saikou": 3.36,
        "heikin": 1,
        "boshuAvg30d": 209.0,
        "heikinAvg30d": 1.176
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 226,
        "ouatsu": 527.954,
        "saikou": 3.74,
        "heikin": 0.98,
        "boshuAvg30d": 209.0,
        "heikinAvg30d": 1.243
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 226,
        "ouatsu": 544.242,
        "saikou": 3.85,
        "heikin": 0.91,
        "boshuAvg30d": 209.0,
        "heikinAvg30d": 1.412
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 225,
        "ouatsu": 545.815,
        "saikou": 3.82,
        "heikin": 0.88,
        "boshuAvg30d": 208.9,
        "heikinAvg30d": 1.058
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 224,
        "ouatsu": 567.227,
        "saikou": 2.63,
        "heikin": 0.64,
        "boshuAvg30d": 207.0,
        "heikinAvg30d": 1.097
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 223,
        "ouatsu": 517.094,
        "saikou": 2.09,
        "heikin": 0.91,
        "boshuAvg30d": 206.9,
        "heikinAvg30d": 1.323
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 221,
        "ouatsu": 569.764,
        "saikou": 2.17,
        "heikin": 0.53,
        "boshuAvg30d": 204.9,
        "heikinAvg30d": 1.107
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 223,
        "ouatsu": 575.173,
        "saikou": 4.55,
        "heikin": 1.13,
        "boshuAvg30d": 206.9,
        "heikinAvg30d": 1.232
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 223,
        "ouatsu": 509.634,
        "saikou": 5.96,
        "heikin": 1.68,
        "boshuAvg30d": 206.9,
        "heikinAvg30d": 1.387
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 224,
        "ouatsu": 561.807,
        "saikou": 6.7,
        "heikin": 1.5,
        "boshuAvg30d": 207.9,
        "heikinAvg30d": 1.275
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 224,
        "ouatsu": 528.432,
        "saikou": 4.91,
        "heikin": 1.72,
        "boshuAvg30d": 207.9,
        "heikinAvg30d": 1.386
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 224,
        "ouatsu": 522.406,
        "saikou": 4.96,
        "heikin": 1.69,
        "boshuAvg30d": 207.9,
        "heikinAvg30d": 1.495
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 245,
        "ouatsu": 546.048,
        "saikou": 4.72,
        "heikin": 1.62,
        "boshuAvg30d": 228.0,
        "heikinAvg30d": 1.973
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 253,
        "ouatsu": 485.815,
        "saikou": 3.42,
        "heikin": 1.53,
        "boshuAvg30d": 236.0,
        "heikinAvg30d": 2.347
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 258,
        "ouatsu": 481.94,
        "saikou": 2.72,
        "heikin": 1.38,
        "boshuAvg30d": 240.2,
        "heikinAvg30d": 2.482
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 262,
        "ouatsu": 460.147,
        "saikou": 2.69,
        "heikin": 1.4,
        "boshuAvg30d": 245.0,
        "heikinAvg30d": 2.284
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 262,
        "ouatsu": 426.602,
        "saikou": 2.28,
        "heikin": 1.29,
        "boshuAvg30d": 245.0,
        "heikinAvg30d": 1.866
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 262,
        "ouatsu": 352.771,
        "saikou": 2.75,
        "heikin": 1.61,
        "boshuAvg30d": 245.0,
        "heikinAvg30d": 2.324
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 253,
        "ouatsu": 479.705,
        "saikou": 3.56,
        "heikin": 2.1,
        "boshuAvg30d": 235.2,
        "heikinAvg30d": 1.822
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 253,
        "ouatsu": 331.976,
        "saikou": 4.02,
        "heikin": 1.26,
        "boshuAvg30d": 235.2,
        "heikinAvg30d": 1.789
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 253,
        "ouatsu": 391.25,
        "saikou": 6.79,
        "heikin": 1.69,
        "boshuAvg30d": 235.2,
        "heikinAvg30d": 1.701
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 252,
        "ouatsu": 400.146,
        "saikou": 7.65,
        "heikin": 1.77,
        "boshuAvg30d": 235.0,
        "heikinAvg30d": 1.701
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 248,
        "ouatsu": 433.525,
        "saikou": 3.07,
        "heikin": 1.99,
        "boshuAvg30d": 231.5,
        "heikinAvg30d": 1.73
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 249,
        "ouatsu": 465.652,
        "saikou": 3.18,
        "heikin": 2.05,
        "boshuAvg30d": 231.7,
        "heikinAvg30d": 1.842
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 249,
        "ouatsu": 447.403,
        "saikou": 2.66,
        "heikin": 1.59,
        "boshuAvg30d": 230.0,
        "heikinAvg30d": 1.318
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 249,
        "ouatsu": 466.942,
        "saikou": 2.53,
        "heikin": 1.62,
        "boshuAvg30d": 230.0,
        "heikinAvg30d": 1.26
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 249,
        "ouatsu": 456.078,
        "saikou": 2.49,
        "heikin": 1.68,
        "boshuAvg30d": 230.0,
        "heikinAvg30d": 1.531
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 248,
        "ouatsu": 430.687,
        "saikou": 2.69,
        "heikin": 1.7,
        "boshuAvg30d": 229.8,
        "heikinAvg30d": 1.481
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 248,
        "ouatsu": 467.03,
        "saikou": 3.1,
        "heikin": 1.69,
        "boshuAvg30d": 229.0,
        "heikinAvg30d": 1.628
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 248,
        "ouatsu": 417.051,
        "saikou": 2.68,
        "heikin": 1.83,
        "boshuAvg30d": 229.0,
        "heikinAvg30d": 1.728
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 247,
        "ouatsu": 512.588,
        "saikou": 3,
        "heikin": 1.77,
        "boshuAvg30d": 227.5,
        "heikinAvg30d": 1.771
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 247,
        "ouatsu": 550.664,
        "saikou": 3.07,
        "heikin": 1.77,
        "boshuAvg30d": 227.5,
        "heikinAvg30d": 1.773
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 247,
        "ouatsu": 422.354,
        "saikou": 5.5,
        "heikin": 2.27,
        "boshuAvg30d": 227.5,
        "heikinAvg30d": 1.8
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 247,
        "ouatsu": 534.321,
        "saikou": 4.98,
        "heikin": 1.8,
        "boshuAvg30d": 227.5,
        "heikinAvg30d": 1.908
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 247,
        "ouatsu": 517.909,
        "saikou": 4.2,
        "heikin": 1.14,
        "boshuAvg30d": 227.5,
        "heikinAvg30d": 1.872
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 247,
        "ouatsu": 516.084,
        "saikou": 3.74,
        "heikin": 1.05,
        "boshuAvg30d": 223.7,
        "heikinAvg30d": 1.988
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 247,
        "ouatsu": 562.083,
        "saikou": 3.36,
        "heikin": 1.27,
        "boshuAvg30d": 225.3,
        "heikinAvg30d": 1.708
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 247,
        "ouatsu": 561.142,
        "saikou": 3.6,
        "heikin": 1.04,
        "boshuAvg30d": 225.3,
        "heikinAvg30d": 1.666
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 247,
        "ouatsu": 583.402,
        "saikou": 3.63,
        "heikin": 1.39,
        "boshuAvg30d": 225.3,
        "heikinAvg30d": 1.67
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 246,
        "ouatsu": 583.402,
        "saikou": 4.27,
        "heikin": 1.63,
        "boshuAvg30d": 225.2,
        "heikinAvg30d": 1.492
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 246,
        "ouatsu": 583.338,
        "saikou": 3.38,
        "heikin": 1.32,
        "boshuAvg30d": 224.3,
        "heikinAvg30d": 1.584
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 246,
        "ouatsu": 571.303,
        "saikou": 2.08,
        "heikin": 1,
        "boshuAvg30d": 224.3,
        "heikinAvg30d": 1.735
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 245,
        "ouatsu": 513.738,
        "saikou": 4.07,
        "heikin": 1.79,
        "boshuAvg30d": 223.3,
        "heikinAvg30d": 1.472
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 245,
        "ouatsu": 484.251,
        "saikou": 4.92,
        "heikin": 1.9,
        "boshuAvg30d": 223.3,
        "heikinAvg30d": 1.475
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 245,
        "ouatsu": 387.309,
        "saikou": 5.19,
        "heikin": 1.78,
        "boshuAvg30d": 223.3,
        "heikinAvg30d": 1.657
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 243,
        "ouatsu": 366.82,
        "saikou": 5.55,
        "heikin": 1.88,
        "boshuAvg30d": 221.3,
        "heikinAvg30d": 1.722
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 241,
        "ouatsu": 344.526,
        "saikou": 5.48,
        "heikin": 1.9,
        "boshuAvg30d": 219.3,
        "heikinAvg30d": 1.901
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 240,
        "ouatsu": 557.242,
        "saikou": 7.66,
        "heikin": 1.57,
        "boshuAvg30d": 218.3,
        "heikinAvg30d": 1.825
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 245.712,
        "saikou": 5.38,
        "heikin": 1.96,
        "boshuAvg30d": 147.8,
        "heikinAvg30d": 2.114
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 239.778,
        "saikou": 6.2,
        "heikin": 1.86,
        "boshuAvg30d": 147.8,
        "heikinAvg30d": 1.939
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 231.42,
        "saikou": 6.33,
        "heikin": 1.89,
        "boshuAvg30d": 147.8,
        "heikinAvg30d": 1.945
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 233.026,
        "saikou": 6.81,
        "heikin": 2.08,
        "boshuAvg30d": 147.0,
        "heikinAvg30d": 2.003
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 224.909,
        "saikou": 6.5,
        "heikin": 1.95,
        "boshuAvg30d": 146.8,
        "heikinAvg30d": 2.088
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 224.908,
        "saikou": 6.75,
        "heikin": 2.03,
        "boshuAvg30d": 146.0,
        "heikinAvg30d": 2.076
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 248.897,
        "saikou": 6.72,
        "heikin": 2.01,
        "boshuAvg30d": 144.8,
        "heikinAvg30d": 2.053
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 221.371,
        "saikou": 6.15,
        "heikin": 2.16,
        "boshuAvg30d": 144.8,
        "heikinAvg30d": 1.997
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 223.37,
        "saikou": 3.5,
        "heikin": 1.91,
        "boshuAvg30d": 144.8,
        "heikinAvg30d": 1.897
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 180.387,
        "saikou": 3.33,
        "heikin": 1.57,
        "boshuAvg30d": 144.8,
        "heikinAvg30d": 1.964
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 178.388,
        "saikou": 3.72,
        "heikin": 1.78,
        "boshuAvg30d": 144.8,
        "heikinAvg30d": 1.879
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 176.987,
        "saikou": 3.85,
        "heikin": 1.84,
        "boshuAvg30d": 144.8,
        "heikinAvg30d": 1.904
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 180.387,
        "saikou": 4.74,
        "heikin": 1.79,
        "boshuAvg30d": 154.8,
        "heikinAvg30d": 2.201
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 186.539,
        "saikou": 6.3,
        "heikin": 2.08,
        "boshuAvg30d": 159.6,
        "heikinAvg30d": 2.437
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 182.615,
        "saikou": 5.38,
        "heikin": 2.3,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 2.549
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 177.126,
        "saikou": 6.3,
        "heikin": 2.24,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 2.505
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 183.105,
        "saikou": 6.66,
        "heikin": 2.34,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 2.525
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 183.105,
        "saikou": 6,
        "heikin": 2.37,
        "boshuAvg30d": 164.6,
        "heikinAvg30d": 2.54
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 181.204,
        "saikou": 2.67,
        "heikin": 1.82,
        "boshuAvg30d": 169.6,
        "heikinAvg30d": 2.415
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 166.961,
        "saikou": 9.47,
        "heikin": 4,
        "boshuAvg30d": 169.6,
        "heikinAvg30d": 3.133
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 179.187,
        "saikou": 9.47,
        "heikin": 4.48,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 3.308
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 163.403,
        "saikou": 9.47,
        "heikin": 4.7,
        "boshuAvg30d": 169.6,
        "heikinAvg30d": 3.294
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 183.113,
        "saikou": 9.47,
        "heikin": 4.19,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 3.248
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 179.223,
        "saikou": 9.47,
        "heikin": 4.3,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 3.544
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 183.113,
        "saikou": 9.47,
        "heikin": 4.57,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 4.001
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 181.114,
        "saikou": 9.47,
        "heikin": 4.47,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.977
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 177.174,
        "saikou": 9.47,
        "heikin": 3.22,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 2.658
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 162.963,
        "saikou": 9.47,
        "heikin": 3.24,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 2.589
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 168.951,
        "saikou": 9.47,
        "heikin": 3,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 2.629
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 168.951,
        "saikou": 9.47,
        "heikin": 3.28,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 2.719
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 168.951,
        "saikou": 9.47,
        "heikin": 3.24,
        "boshuAvg30d": 161.8,
        "heikinAvg30d": 2.881
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 253.729,
        "saikou": 9.47,
        "heikin": 2.53,
        "boshuAvg30d": 161.8,
        "heikinAvg30d": 2.937
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 338.926,
        "saikou": 4.59,
        "heikin": 2.24,
        "boshuAvg30d": 161.8,
        "heikinAvg30d": 3.121
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 351.942,
        "saikou": 6.66,
        "heikin": 3.57,
        "boshuAvg30d": 160.8,
        "heikinAvg30d": 3.918
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 351.942,
        "saikou": 4.9,
        "heikin": 3.2,
        "boshuAvg30d": 160.8,
        "heikinAvg30d": 3.811
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 354.147,
        "saikou": 4.58,
        "heikin": 2.68,
        "boshuAvg30d": 160.0,
        "heikinAvg30d": 3.18
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 365.446,
        "saikou": 6.84,
        "heikin": 3.17,
        "boshuAvg30d": 158.1,
        "heikinAvg30d": 3.438
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 365.446,
        "saikou": 8.11,
        "heikin": 3.15,
        "boshuAvg30d": 158.0,
        "heikinAvg30d": 3.403
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 407.133,
        "saikou": 9.47,
        "heikin": 2.53,
        "boshuAvg30d": 158.1,
        "heikinAvg30d": 2.663
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 389.644,
        "saikou": 9.47,
        "heikin": 2.47,
        "boshuAvg30d": 158.1,
        "heikinAvg30d": 2.698
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 381.729,
        "saikou": 9.47,
        "heikin": 2.52,
        "boshuAvg30d": 158.1,
        "heikinAvg30d": 2.528
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 381.729,
        "saikou": 5.67,
        "heikin": 2.27,
        "boshuAvg30d": 158.1,
        "heikinAvg30d": 2.341
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 397.534,
        "saikou": 5.78,
        "heikin": 2.18,
        "boshuAvg30d": 160.0,
        "heikinAvg30d": 2.268
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 405.233,
        "saikou": 9.47,
        "heikin": 2.39,
        "boshuAvg30d": 160.0,
        "heikinAvg30d": 2.491
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 398.032,
        "saikou": 3.88,
        "heikin": 2.01,
        "boshuAvg30d": 160.0,
        "heikinAvg30d": 2.547
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 369.478,
        "saikou": 3.94,
        "heikin": 1.97,
        "boshuAvg30d": 158.1,
        "heikinAvg30d": 2.373
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 371.477,
        "saikou": 3.77,
        "heikin": 2.02,
        "boshuAvg30d": 157.0,
        "heikinAvg30d": 2.332
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 303.946,
        "saikou": 3.47,
        "heikin": 1.59,
        "boshuAvg30d": 154.0,
        "heikinAvg30d": 2.188
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.95,
        "heikin": 7.95,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.622
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 6.13,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 3.856
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 3.75,
        "heikin": 3.75,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 3.408
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 5.32,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.429
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 6.75,
        "heikin": 5.16,
        "boshuAvg30d": 59.8,
        "heikinAvg30d": 4.149
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 7.71,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.015
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 5.87
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 7.67,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.91
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 4.45,
        "heikin": 3.94,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.194
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 4.45,
        "heikin": 3.42,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 5.077
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 4.65,
        "heikin": 2.87,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.598
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 6.37,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.686
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 5.44,
        "boshuAvg30d": 64.8,
        "heikinAvg30d": 5.561
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 4.85,
        "heikin": 4.85,
        "boshuAvg30d": 65.8,
        "heikinAvg30d": 5.452
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 6.59,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.918
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 7.4,
        "heikin": 7.19,
        "boshuAvg30d": 67.8,
        "heikinAvg30d": 5.218
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.46,
        "boshuAvg30d": 67.8,
        "heikinAvg30d": 6.651
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.73,
        "boshuAvg30d": 67.8,
        "heikinAvg30d": 5.635
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 0.5,
        "heikin": 0.45,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.52
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 1.04,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.476
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 1,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 7.04
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 1,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.788
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.68,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.397
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 6.6,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.053
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.65,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 4.49
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.65,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 5.557
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.68,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 7.197
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.68,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.289
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 7.031
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.68,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 7.281
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 9.66,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 7.519
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 7.648
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 7.331
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 6.732
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 7.032
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 14.392,
        "saikou": 1.05,
        "heikin": 1.05,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 6.873
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 22.266,
        "saikou": 7.45,
        "heikin": 4.41,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.106
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 7.7,
        "heikin": 3.31,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.398
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 16.258,
        "saikou": 8.45,
        "heikin": 6.02,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.139
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 6.353
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 19.05,
        "saikou": 8.45,
        "heikin": 7.28,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.169
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 8.45,
        "heikin": 5.16,
        "boshuAvg30d": 66.8,
        "heikinAvg30d": 6.081
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 8.45,
        "heikin": 2.9,
        "boshuAvg30d": 66.8,
        "heikinAvg30d": 5.459
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 1.54,
        "boshuAvg30d": 66.8,
        "heikinAvg30d": 4.892
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 8.95,
        "heikin": 6.98,
        "boshuAvg30d": 66.8,
        "heikinAvg30d": 6.129
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 2.95,
        "heikin": 2.95,
        "boshuAvg30d": 65.8,
        "heikinAvg30d": 5.975
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.8,
        "heikinAvg30d": 5.986
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.8,
        "heikinAvg30d": 4.232
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 126.834,
        "saikou": 8.99,
        "heikin": 3.45,
        "boshuAvg30d": 256.5,
        "heikinAvg30d": 3.715
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 109.487,
        "saikou": 8.5,
        "heikin": 3.53,
        "boshuAvg30d": 256.5,
        "heikinAvg30d": 2.728
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 103.641,
        "saikou": 8.5,
        "heikin": 3.55,
        "boshuAvg30d": 256.5,
        "heikinAvg30d": 2.63
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 105.511,
        "saikou": 8.5,
        "heikin": 3.31,
        "boshuAvg30d": 256.5,
        "heikinAvg30d": 2.635
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 103.513,
        "saikou": 8.5,
        "heikin": 3.64,
        "boshuAvg30d": 255.5,
        "heikinAvg30d": 3.119
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 56.146,
        "saikou": 8.5,
        "heikin": 5.4,
        "boshuAvg30d": 255.5,
        "heikinAvg30d": 3.577
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 69.961,
        "saikou": 8.5,
        "heikin": 5.54,
        "boshuAvg30d": 255.5,
        "heikinAvg30d": 4.063
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 69.961,
        "saikou": 8.5,
        "heikin": 5.12,
        "boshuAvg30d": 255.5,
        "heikinAvg30d": 4.287
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 102.386,
        "saikou": 8.5,
        "heikin": 3.17,
        "boshuAvg30d": 256.3,
        "heikinAvg30d": 4.018
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 3.38,
        "boshuAvg30d": 256.5,
        "heikinAvg30d": 3.512
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 113.5,
        "saikou": 8.5,
        "heikin": 2.89,
        "boshuAvg30d": 256.5,
        "heikinAvg30d": 3.56
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 160.945,
        "saikou": 8.5,
        "heikin": 2.56,
        "boshuAvg30d": 256.5,
        "heikinAvg30d": 3.55
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 156.949,
        "saikou": 8.5,
        "heikin": 2.46,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 3.74
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 160.945,
        "saikou": 8.5,
        "heikin": 2.86,
        "boshuAvg30d": 270.5,
        "heikinAvg30d": 4.075
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 154.734,
        "saikou": 8.5,
        "heikin": 3.36,
        "boshuAvg30d": 275.3,
        "heikinAvg30d": 4.891
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 3.99,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 5.001
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 117.386,
        "saikou": 7.49,
        "heikin": 4.35,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 5.027
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 117.386,
        "saikou": 9.99,
        "heikin": 5.55,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 5.456
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 117.386,
        "saikou": 2.98,
        "heikin": 2.44,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 5.668
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 117.386,
        "saikou": 9.99,
        "heikin": 6.04,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 5.546
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 158.96,
        "saikou": 9.99,
        "heikin": 4.53,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 5.501
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 135.015,
        "saikou": 9.99,
        "heikin": 5.07,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 5.175
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 141.696,
        "saikou": 9.99,
        "heikin": 4.95,
        "boshuAvg30d": 276.7,
        "heikinAvg30d": 5.065
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 160.945,
        "saikou": 9.99,
        "heikin": 4.22,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 4.762
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 158.947,
        "saikou": 9.99,
        "heikin": 4.06,
        "boshuAvg30d": 275.7,
        "heikinAvg30d": 4.29
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 141.696,
        "saikou": 9.99,
        "heikin": 4.92,
        "boshuAvg30d": 275.7,
        "heikinAvg30d": 4.402
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 160.945,
        "saikou": 9.99,
        "heikin": 4.73,
        "boshuAvg30d": 275.7,
        "heikinAvg30d": 5.191
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 141.696,
        "saikou": 9.99,
        "heikin": 5.32,
        "boshuAvg30d": 275.7,
        "heikinAvg30d": 5.648
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 160.945,
        "saikou": 9.99,
        "heikin": 4.73,
        "boshuAvg30d": 275.7,
        "heikinAvg30d": 6.25
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 160.945,
        "saikou": 9.99,
        "heikin": 4.73,
        "boshuAvg30d": 275.7,
        "heikinAvg30d": 6.132
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 159.262,
        "saikou": 9.67,
        "heikin": 4.52,
        "boshuAvg30d": 275.5,
        "heikinAvg30d": 5.885
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 154.925,
        "saikou": 9.17,
        "heikin": 4.59,
        "boshuAvg30d": 275.5,
        "heikinAvg30d": 6.254
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 117.386,
        "saikou": 8.91,
        "heikin": 4.61,
        "boshuAvg30d": 275.5,
        "heikinAvg30d": 5.569
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 117.386,
        "saikou": 6.79,
        "heikin": 3.11,
        "boshuAvg30d": 275.5,
        "heikinAvg30d": 5.247
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 117.386,
        "saikou": 5.62,
        "heikin": 3.05,
        "boshuAvg30d": 275.3,
        "heikinAvg30d": 5.584
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 117.386,
        "saikou": 4.24,
        "heikin": 2.57,
        "boshuAvg30d": 274.3,
        "heikinAvg30d": 5.674
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 115.426,
        "saikou": 8.5,
        "heikin": 5.02,
        "boshuAvg30d": 272.7,
        "heikinAvg30d": 5.66
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 115.426,
        "saikou": 8.5,
        "heikin": 5.21,
        "boshuAvg30d": 272.7,
        "heikinAvg30d": 5.752
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 5.47,
        "boshuAvg30d": 272.7,
        "heikinAvg30d": 5.777
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 5.18,
        "boshuAvg30d": 271.7,
        "heikinAvg30d": 5.068
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 115.401,
        "saikou": 8.5,
        "heikin": 5.42,
        "boshuAvg30d": 270.8,
        "heikinAvg30d": 5.304
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 115.401,
        "saikou": 8.5,
        "heikin": 4.57,
        "boshuAvg30d": 271.7,
        "heikinAvg30d": 5.016
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 4.64,
        "boshuAvg30d": 271.7,
        "heikinAvg30d": 4.735
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 9.99,
        "heikin": 4.48,
        "boshuAvg30d": 271.7,
        "heikinAvg30d": 4.679
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 8.98,
        "heikin": 3.62,
        "boshuAvg30d": 271.7,
        "heikinAvg30d": 4.62
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 159.262,
        "saikou": 8.5,
        "heikin": 2.43,
        "boshuAvg30d": 269.7,
        "heikinAvg30d": 4.591
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 169.495,
        "saikou": 6.73,
        "heikin": 1.58,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 4.371
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 111.913,
        "saikou": 1.95,
        "heikin": 1.6,
        "boshuAvg30d": 266.3,
        "heikinAvg30d": 3.756
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 118,
        "ouatsu": 160.441,
        "saikou": 2.29,
        "heikin": 1.34,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 2.326
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 118,
        "ouatsu": 158.571,
        "saikou": 2.29,
        "heikin": 1.34,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 2.24
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 118,
        "ouatsu": 160.191,
        "saikou": 2.29,
        "heikin": 1.32,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 2.232
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 118,
        "ouatsu": 162.181,
        "saikou": 2.29,
        "heikin": 1.27,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 2.001
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 118,
        "ouatsu": 162.181,
        "saikou": 5.05,
        "heikin": 1.25,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 2.041
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 118,
        "ouatsu": 162.181,
        "saikou": 2.29,
        "heikin": 1.26,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 2.246
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 180.033,
        "saikou": 4,
        "heikin": 1.3,
        "boshuAvg30d": 111.0,
        "heikinAvg30d": 2.587
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 183.578,
        "saikou": 4,
        "heikin": 1.29,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 3.21
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 180.033,
        "saikou": 4,
        "heikin": 1.35,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.906
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 180.033,
        "saikou": 4,
        "heikin": 1.39,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 3.058
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 180.033,
        "saikou": 4,
        "heikin": 1.3,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 3.37
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 180.033,
        "saikou": 7,
        "heikin": 1.32,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 3.309
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 121,
        "ouatsu": 189.631,
        "saikou": 7,
        "heikin": 1.26,
        "boshuAvg30d": 113.8,
        "heikinAvg30d": 3.444
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 122,
        "ouatsu": 189.631,
        "saikou": 7,
        "heikin": 1.27,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.958
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 123,
        "ouatsu": 189.631,
        "saikou": 9.99,
        "heikin": 1.6,
        "boshuAvg30d": 115.0,
        "heikinAvg30d": 4.081
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 124,
        "ouatsu": 189.631,
        "saikou": 9.99,
        "heikin": 1.59,
        "boshuAvg30d": 116.0,
        "heikinAvg30d": 3.5
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 124,
        "ouatsu": 187.633,
        "saikou": 7,
        "heikin": 1.25,
        "boshuAvg30d": 116.0,
        "heikinAvg30d": 3.678
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 124,
        "ouatsu": 189.631,
        "saikou": 8,
        "heikin": 1.3,
        "boshuAvg30d": 116.0,
        "heikinAvg30d": 2.814
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 127,
        "ouatsu": 312.751,
        "saikou": 2.37,
        "heikin": 1.37,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 2.759
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 128,
        "ouatsu": 189.631,
        "saikou": 7,
        "heikin": 1.61,
        "boshuAvg30d": 120.0,
        "heikinAvg30d": 2.548
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 129,
        "ouatsu": 189.631,
        "saikou": 7,
        "heikin": 1.86,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 2.671
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 130,
        "ouatsu": 170.565,
        "saikou": 7,
        "heikin": 1.9,
        "boshuAvg30d": 122.0,
        "heikinAvg30d": 2.524
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 130,
        "ouatsu": 170.565,
        "saikou": 7,
        "heikin": 1.88,
        "boshuAvg30d": 122.0,
        "heikinAvg30d": 2.554
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 130,
        "ouatsu": 170.565,
        "saikou": 2.29,
        "heikin": 1.55,
        "boshuAvg30d": 122.0,
        "heikinAvg30d": 2.29
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 128,
        "ouatsu": 165.765,
        "saikou": 2.29,
        "heikin": 1.39,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.18
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 128,
        "ouatsu": 165.765,
        "saikou": 2.29,
        "heikin": 1.4,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.257
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 128,
        "ouatsu": 165.765,
        "saikou": 2.29,
        "heikin": 1.46,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.349
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 128,
        "ouatsu": 165.765,
        "saikou": 2.29,
        "heikin": 1.46,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.46
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 127,
        "ouatsu": 165.765,
        "saikou": 7,
        "heikin": 1.49,
        "boshuAvg30d": 119.0,
        "heikinAvg30d": 2.452
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 127,
        "ouatsu": 189.631,
        "saikou": 7,
        "heikin": 1.37,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 2.753
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 126,
        "ouatsu": 189.631,
        "saikou": 7,
        "heikin": 1.51,
        "boshuAvg30d": 118.0,
        "heikinAvg30d": 3.302
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 126,
        "ouatsu": 189.631,
        "saikou": 7,
        "heikin": 1.53,
        "boshuAvg30d": 118.0,
        "heikinAvg30d": 3.655
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 126,
        "ouatsu": 189.631,
        "saikou": 7,
        "heikin": 1.44,
        "boshuAvg30d": 118.0,
        "heikinAvg30d": 4.002
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 126,
        "ouatsu": 165.765,
        "saikou": 4.35,
        "heikin": 1.82,
        "boshuAvg30d": 118.0,
        "heikinAvg30d": 4.545
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 126,
        "ouatsu": 165.765,
        "saikou": 4.96,
        "heikin": 1.83,
        "boshuAvg30d": 118.0,
        "heikinAvg30d": 5.072
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 126,
        "ouatsu": 165.765,
        "saikou": 4.35,
        "heikin": 1.95,
        "boshuAvg30d": 118.0,
        "heikinAvg30d": 4.968
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 125,
        "ouatsu": 166.645,
        "saikou": 5.15,
        "heikin": 3.58,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 5.046
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 125,
        "ouatsu": 166.645,
        "saikou": 4.02,
        "heikin": 2.91,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 4.613
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 125,
        "ouatsu": 166.645,
        "saikou": 7,
        "heikin": 3.13,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 4.378
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 125,
        "ouatsu": 168.635,
        "saikou": 3.52,
        "heikin": 2.65,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 4.176
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 125,
        "ouatsu": 192.501,
        "saikou": 5.43,
        "heikin": 2.22,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 4.431
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 125,
        "ouatsu": 192.501,
        "saikou": 3.3,
        "heikin": 1.77,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 4.377
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 124,
        "ouatsu": 192.501,
        "saikou": 2.37,
        "heikin": 1.72,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.888
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 124,
        "ouatsu": 192.501,
        "saikou": 1.6,
        "heikin": 1.02,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.483
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 124,
        "ouatsu": 192.501,
        "saikou": 7,
        "heikin": 1.44,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.394
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 123,
        "ouatsu": 192.501,
        "saikou": 7,
        "heikin": 1.42,
        "boshuAvg30d": 115.0,
        "heikinAvg30d": 2.99
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 122,
        "ouatsu": 192.501,
        "saikou": 2.37,
        "heikin": 1.37,
        "boshuAvg30d": 114.0,
        "heikinAvg30d": 3.052
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 121,
        "ouatsu": 190.631,
        "saikou": 2.29,
        "heikin": 1.22,
        "boshuAvg30d": 113.8,
        "heikinAvg30d": 2.451
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.922
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.846
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.811
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.777
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.807
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.845
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.852
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.82
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.868
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.7,
        "heikin": 0.92,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.868
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.7,
        "heikin": 0.77,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.892
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.62,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.886
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 0.923
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 0.925
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.68,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 0.918
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 0.929
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.56,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 0.953
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 0.817
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 0.86
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.8,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.848
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 165.343,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 0.831
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 162.343,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.886
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 162.326,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.933
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 134.826,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.934
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 0.936
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 0.941
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 129.826,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 0.898
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 0.851
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 0.828
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 0.84
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 0.931
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 0.926
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.64,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 0.945
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.68,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 0.857
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 0.908
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 156.326,
        "saikou": 3.35,
        "heikin": 0.92,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 0.846
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.922
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.912
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.917
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.961
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.947
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.79,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.973
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.57,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.979
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.964
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.948
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.944
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.962
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.913
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 190.059,
        "saikou": 3.73,
        "heikin": 2.69,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 3.955
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 191.983,
        "saikou": 1.8,
        "heikin": 1.46,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 4.003
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 193.881,
        "saikou": 1.82,
        "heikin": 1.48,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 3.773
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 191.987,
        "saikou": 1.42,
        "heikin": 1.25,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 3.743
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 193.985,
        "saikou": 1.65,
        "heikin": 1.35,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.525
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 194.526,
        "saikou": 5.58,
        "heikin": 3.82,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.789
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 215.29,
        "saikou": 5.58,
        "heikin": 3.69,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 3.58
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 211.462,
        "saikou": 5.58,
        "heikin": 3.77,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 3.678
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 218.49,
        "saikou": 6.13,
        "heikin": 4.13,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 3.731
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 219.84,
        "saikou": 5.58,
        "heikin": 3.81,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 4.03
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 221.83,
        "saikou": 6.13,
        "heikin": 4.16,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 4.169
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 221.83,
        "saikou": 5.58,
        "heikin": 3.83,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 4.387
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 214.706,
        "saikou": 5.58,
        "heikin": 3.85,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.555
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 216.63,
        "saikou": 5.58,
        "heikin": 3.86,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 4.983
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 218.53,
        "saikou": 6.71,
        "heikin": 4.59,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 4.177
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 214.706,
        "saikou": 6.13,
        "heikin": 4.22,
        "boshuAvg30d": 173.0,
        "heikinAvg30d": 3.756
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 264.706,
        "saikou": 8.4,
        "heikin": 5.6,
        "boshuAvg30d": 173.0,
        "heikinAvg30d": 3.87
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 251.122,
        "saikou": 8.65,
        "heikin": 5.74,
        "boshuAvg30d": 173.0,
        "heikinAvg30d": 3.502
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 221.628,
        "saikou": 7.27,
        "heikin": 4.75,
        "boshuAvg30d": 176.2,
        "heikinAvg30d": 3.435
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 214.078,
        "saikou": 7.47,
        "heikin": 4.9,
        "boshuAvg30d": 177.2,
        "heikinAvg30d": 3.29
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 182.079,
        "saikou": 7.64,
        "heikin": 5.71,
        "boshuAvg30d": 178.2,
        "heikinAvg30d": 3.474
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 146.965,
        "saikou": 7.43,
        "heikin": 5.01,
        "boshuAvg30d": 179.2,
        "heikinAvg30d": 3.098
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 196.746,
        "saikou": 8.7,
        "heikin": 5.68,
        "boshuAvg30d": 179.2,
        "heikinAvg30d": 2.52
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 194.77,
        "saikou": 8.42,
        "heikin": 5.35,
        "boshuAvg30d": 179.2,
        "heikinAvg30d": 2.234
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 192.87,
        "saikou": 8.68,
        "heikin": 6.33,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 2.031
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 190.886,
        "saikou": 8.51,
        "heikin": 5.47,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 2.135
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 200.719,
        "saikou": 8.42,
        "heikin": 5.42,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 2.624
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 191.795,
        "saikou": 6.93,
        "heikin": 4.73,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 3.365
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 217.627,
        "saikou": 6.13,
        "heikin": 4,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 3.849
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 217.627,
        "saikou": 7.05,
        "heikin": 4.64,
        "boshuAvg30d": 175.3,
        "heikinAvg30d": 4.749
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 222.404,
        "saikou": 7.22,
        "heikin": 4.85,
        "boshuAvg30d": 172.2,
        "heikinAvg30d": 4.526
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 222.404,
        "saikou": 7.5,
        "heikin": 5.06,
        "boshuAvg30d": 172.2,
        "heikinAvg30d": 5.337
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 225.702,
        "saikou": 7.5,
        "heikin": 5.13,
        "boshuAvg30d": 172.2,
        "heikinAvg30d": 5.917
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 201.772,
        "saikou": 8.01,
        "heikin": 6.16,
        "boshuAvg30d": 171.2,
        "heikinAvg30d": 6.389
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 201.874,
        "saikou": 8.32,
        "heikin": 6.51,
        "boshuAvg30d": 171.2,
        "heikinAvg30d": 6.577
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 252.896,
        "saikou": 8.54,
        "heikin": 6.3,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 6.636
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 238.175,
        "saikou": 8.5,
        "heikin": 6.42,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 6.65
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 249.333,
        "saikou": 8.56,
        "heikin": 6.34,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 6.201
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 246.515,
        "saikou": 8.38,
        "heikin": 5.88,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 6.208
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 199.464,
        "saikou": 8.29,
        "heikin": 5.87,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 6.103
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 202.072,
        "saikou": 8.38,
        "heikin": 5.69,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 5.739
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 213.42,
        "saikou": 8.23,
        "heikin": 5.51,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 5.819
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 218.273,
        "saikou": 8.01,
        "heikin": 5.28,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 5.722
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 221.28,
        "saikou": 7.51,
        "heikin": 4.98,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 5.386
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 221.68,
        "saikou": 7.27,
        "heikin": 4.83,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 5.028
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 225.549,
        "saikou": 6.9,
        "heikin": 4.6,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.856
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 215.923,
        "saikou": 6.82,
        "heikin": 4.55,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 4.647
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 215.923,
        "saikou": 2.31,
        "heikin": 1.5,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 4.056
      }
    ]
  }
};
