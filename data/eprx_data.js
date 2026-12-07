// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/07〜2026/12/06）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-07",
  "fetchedAt": "2026-12-07",
  "avgWindowLabel": "過去30日平均（2026/11/07〜2026/12/06）",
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
      "ouatsu": 1461.118,
      "saikou": 9.8,
      "heikin": 2.28,
      "boshuAvg30d": 1144.6,
      "heikinAvg30d": 2.238
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1093,
      "ouatsu": 1451.779,
      "saikou": 9.8,
      "heikin": 1.75,
      "boshuAvg30d": 1144.6,
      "heikinAvg30d": 2.218
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1093,
      "ouatsu": 1496.815,
      "saikou": 9.8,
      "heikin": 2.02,
      "boshuAvg30d": 1144.6,
      "heikinAvg30d": 2.18
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1092,
      "ouatsu": 1501.642,
      "saikou": 9.8,
      "heikin": 1.9,
      "boshuAvg30d": 1143.6,
      "heikinAvg30d": 2.136
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 1087,
      "ouatsu": 1527.834,
      "saikou": 9.8,
      "heikin": 1.67,
      "boshuAvg30d": 1137.8,
      "heikinAvg30d": 2.2
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 1087,
      "ouatsu": 1533.744,
      "saikou": 9.8,
      "heikin": 1.93,
      "boshuAvg30d": 1137.8,
      "heikinAvg30d": 2.346
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1083,
      "ouatsu": 1702.526,
      "saikou": 9.8,
      "heikin": 2.09,
      "boshuAvg30d": 1146.1,
      "heikinAvg30d": 2.371
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1085,
      "ouatsu": 1641.892,
      "saikou": 9.8,
      "heikin": 2.15,
      "boshuAvg30d": 1149.7,
      "heikinAvg30d": 2.508
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1086,
      "ouatsu": 1668.252,
      "saikou": 9.8,
      "heikin": 2.09,
      "boshuAvg30d": 1149.9,
      "heikinAvg30d": 2.528
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1088,
      "ouatsu": 1631.672,
      "saikou": 9.3,
      "heikin": 2.15,
      "boshuAvg30d": 1151.9,
      "heikinAvg30d": 2.474
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1088,
      "ouatsu": 1704.965,
      "saikou": 9.8,
      "heikin": 1.91,
      "boshuAvg30d": 1151.9,
      "heikinAvg30d": 2.569
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1088,
      "ouatsu": 1642.6,
      "saikou": 9.8,
      "heikin": 2.34,
      "boshuAvg30d": 1151.9,
      "heikinAvg30d": 2.614
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1149,
      "ouatsu": 1754.813,
      "saikou": 9.8,
      "heikin": 2.6,
      "boshuAvg30d": 1211.3,
      "heikinAvg30d": 2.831
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1172,
      "ouatsu": 1581.876,
      "saikou": 9,
      "heikin": 2.75,
      "boshuAvg30d": 1235.9,
      "heikinAvg30d": 3.132
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1192,
      "ouatsu": 1431.692,
      "saikou": 10,
      "heikin": 2.71,
      "boshuAvg30d": 1255.1,
      "heikinAvg30d": 3.186
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1206,
      "ouatsu": 1600.683,
      "saikou": 9.5,
      "heikin": 2.47,
      "boshuAvg30d": 1269.9,
      "heikinAvg30d": 3.07
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1206,
      "ouatsu": 1655.399,
      "saikou": 10,
      "heikin": 3.14,
      "boshuAvg30d": 1269.9,
      "heikinAvg30d": 2.985
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1206,
      "ouatsu": 1671.321,
      "saikou": 10,
      "heikin": 3.49,
      "boshuAvg30d": 1269.9,
      "heikinAvg30d": 2.947
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1135,
      "ouatsu": 1646.417,
      "saikou": 10,
      "heikin": 3.46,
      "boshuAvg30d": 1216.1,
      "heikinAvg30d": 2.84
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1140,
      "ouatsu": 1751.132,
      "saikou": 10,
      "heikin": 3.65,
      "boshuAvg30d": 1221.1,
      "heikinAvg30d": 2.9
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1146,
      "ouatsu": 1698.386,
      "saikou": 10,
      "heikin": 3.44,
      "boshuAvg30d": 1222.6,
      "heikinAvg30d": 2.99
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1147,
      "ouatsu": 1631.62,
      "saikou": 10,
      "heikin": 3.48,
      "boshuAvg30d": 1226.0,
      "heikinAvg30d": 2.941
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1143,
      "ouatsu": 1686.388,
      "saikou": 10,
      "heikin": 3.53,
      "boshuAvg30d": 1220.0,
      "heikinAvg30d": 2.893
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1143,
      "ouatsu": 1718.714,
      "saikou": 10,
      "heikin": 3.38,
      "boshuAvg30d": 1220.0,
      "heikinAvg30d": 2.919
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1132,
      "ouatsu": 1727.36,
      "saikou": 9.56,
      "heikin": 2.51,
      "boshuAvg30d": 1205.5,
      "heikinAvg30d": 2.698
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1132,
      "ouatsu": 1735.95,
      "saikou": 9.51,
      "heikin": 2.56,
      "boshuAvg30d": 1205.5,
      "heikinAvg30d": 2.769
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1132,
      "ouatsu": 1563,
      "saikou": 10,
      "heikin": 3.12,
      "boshuAvg30d": 1205.5,
      "heikinAvg30d": 2.747
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1126,
      "ouatsu": 1569.91,
      "saikou": 10,
      "heikin": 3.7,
      "boshuAvg30d": 1201.1,
      "heikinAvg30d": 2.876
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1125,
      "ouatsu": 1457.204,
      "saikou": 10,
      "heikin": 3.61,
      "boshuAvg30d": 1200.1,
      "heikinAvg30d": 2.948
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1121,
      "ouatsu": 1412.489,
      "saikou": 9.99,
      "heikin": 3.28,
      "boshuAvg30d": 1194.5,
      "heikinAvg30d": 3.064
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1192,
      "ouatsu": 1456.103,
      "saikou": 10,
      "heikin": 3.41,
      "boshuAvg30d": 1248.7,
      "heikinAvg30d": 3.107
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1193,
      "ouatsu": 1511.419,
      "saikou": 10,
      "heikin": 3.52,
      "boshuAvg30d": 1248.9,
      "heikinAvg30d": 3.369
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1194,
      "ouatsu": 1484.596,
      "saikou": 10,
      "heikin": 3.17,
      "boshuAvg30d": 1249.1,
      "heikinAvg30d": 3.561
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1190,
      "ouatsu": 1422.509,
      "saikou": 9.8,
      "heikin": 3.13,
      "boshuAvg30d": 1246.7,
      "heikinAvg30d": 3.7
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1188,
      "ouatsu": 1394.674,
      "saikou": 9.8,
      "heikin": 2.91,
      "boshuAvg30d": 1244.7,
      "heikinAvg30d": 3.759
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1183,
      "ouatsu": 1399.583,
      "saikou": 9.8,
      "heikin": 2.76,
      "boshuAvg30d": 1235.8,
      "heikinAvg30d": 3.698
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1179,
      "ouatsu": 1482.625,
      "saikou": 10,
      "heikin": 3.1,
      "boshuAvg30d": 1231.8,
      "heikinAvg30d": 3.572
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1178,
      "ouatsu": 1532.305,
      "saikou": 9.8,
      "heikin": 2.6,
      "boshuAvg30d": 1231.6,
      "heikinAvg30d": 3.401
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1179,
      "ouatsu": 1595.524,
      "saikou": 9.8,
      "heikin": 2.79,
      "boshuAvg30d": 1231.8,
      "heikinAvg30d": 3.307
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1176,
      "ouatsu": 1635.311,
      "saikou": 9.8,
      "heikin": 2.81,
      "boshuAvg30d": 1229.6,
      "heikinAvg30d": 3.203
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1173,
      "ouatsu": 1555.202,
      "saikou": 9.72,
      "heikin": 2.72,
      "boshuAvg30d": 1223.4,
      "heikinAvg30d": 3.158
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1172,
      "ouatsu": 1636.22,
      "saikou": 9.72,
      "heikin": 2.79,
      "boshuAvg30d": 1223.2,
      "heikinAvg30d": 3.153
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1082,
      "ouatsu": 1682.144,
      "saikou": 9.8,
      "heikin": 2.71,
      "boshuAvg30d": 1136.9,
      "heikinAvg30d": 3.021
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1083,
      "ouatsu": 1767.683,
      "saikou": 9.8,
      "heikin": 2.47,
      "boshuAvg30d": 1139.5,
      "heikinAvg30d": 2.978
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1083,
      "ouatsu": 1735.765,
      "saikou": 9.8,
      "heikin": 2.39,
      "boshuAvg30d": 1138.7,
      "heikinAvg30d": 2.975
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1074,
      "ouatsu": 1672.977,
      "saikou": 9.8,
      "heikin": 2.49,
      "boshuAvg30d": 1131.3,
      "heikinAvg30d": 2.89
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 1064,
      "ouatsu": 1837.531,
      "saikou": 9.8,
      "heikin": 2.29,
      "boshuAvg30d": 1122.9,
      "heikinAvg30d": 2.851
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 1056,
      "ouatsu": 1816.875,
      "saikou": 9.8,
      "heikin": 2.12,
      "boshuAvg30d": 1114.9,
      "heikinAvg30d": 2.623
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
        "ouatsu": 45.858,
        "saikou": 9.8,
        "heikin": 7.58,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 3.338
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 45.858,
        "saikou": 9.8,
        "heikin": 7.86,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 3.66
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 45.858,
        "saikou": 9.8,
        "heikin": 7.85,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 3.472
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 45.858,
        "saikou": 9.8,
        "heikin": 7.9,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 3.853
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 46.868,
        "saikou": 9.8,
        "heikin": 7.78,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 4.156
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 46.868,
        "saikou": 9.8,
        "heikin": 8.2,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 3.985
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 50.058,
        "saikou": 9.8,
        "heikin": 8.42,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 4.442
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 48.158,
        "saikou": 9.8,
        "heikin": 7.93,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 5.06
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.8,
        "heikin": 8.02,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 5.366
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 50.018,
        "saikou": 9.3,
        "heikin": 8.32,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 5.133
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.8,
        "heikin": 8.52,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 5.154
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.8,
        "heikin": 8.02,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 4.736
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 49.008,
        "saikou": 9.8,
        "heikin": 8.11,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 5.0
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 47.018,
        "saikou": 9,
        "heikin": 7.87,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 5.272
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 49.008,
        "saikou": 9.8,
        "heikin": 8.18,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 5.512
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 45.118,
        "saikou": 9.5,
        "heikin": 8.55,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 5.619
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.08,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 5.398
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.33,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 4.659
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.16,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 4.737
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.66,
        "boshuAvg30d": 52.4,
        "heikinAvg30d": 4.183
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.62,
        "boshuAvg30d": 52.4,
        "heikinAvg30d": 4.24
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.22,
        "boshuAvg30d": 53.4,
        "heikinAvg30d": 4.386
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 45.908,
        "saikou": 9.8,
        "heikin": 8.62,
        "boshuAvg30d": 53.4,
        "heikinAvg30d": 4.571
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 45.818,
        "saikou": 9.5,
        "heikin": 8.62,
        "boshuAvg30d": 53.4,
        "heikinAvg30d": 4.705
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 45.818,
        "saikou": 7.73,
        "heikin": 7.3,
        "boshuAvg30d": 52.6,
        "heikinAvg30d": 3.625
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 45.818,
        "saikou": 8.5,
        "heikin": 7.8,
        "boshuAvg30d": 52.6,
        "heikinAvg30d": 3.889
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 45.818,
        "saikou": 9.5,
        "heikin": 8.61,
        "boshuAvg30d": 52.6,
        "heikinAvg30d": 4.2
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 45.818,
        "saikou": 9.2,
        "heikin": 8.4,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 5.049
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 45.818,
        "saikou": 9,
        "heikin": 7.98,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 4.427
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 45.818,
        "saikou": 9,
        "heikin": 8.07,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 4.386
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 40,
        "saikou": 9.5,
        "heikin": 8.56,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 4.608
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 46.868,
        "saikou": 9.8,
        "heikin": 8.67,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 6.235
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 48.858,
        "saikou": 9.8,
        "heikin": 8.72,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.918
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 48.858,
        "saikou": 9.8,
        "heikin": 8.72,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.835
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.56,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.541
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.73,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.597
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 48.818,
        "saikou": 9.8,
        "heikin": 8.67,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.811
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 23.818,
        "saikou": 9.8,
        "heikin": 7.76,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.349
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 21.918,
        "saikou": 9.8,
        "heikin": 7.66,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.308
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 48.818,
        "saikou": 9.8,
        "heikin": 8.54,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.968
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 45.818,
        "saikou": 7.71,
        "heikin": 5.4,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.124
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 45.818,
        "saikou": 9.5,
        "heikin": 8.4,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.714
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 46.85,
        "saikou": 9.8,
        "heikin": 8.65,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.032
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 46.85,
        "saikou": 9.8,
        "heikin": 8.46,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 5.424
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 48.818,
        "saikou": 9.8,
        "heikin": 7.95,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 5.437
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 48.818,
        "saikou": 9.8,
        "heikin": 7.84,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 5.241
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 46.918,
        "saikou": 9.8,
        "heikin": 7.98,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 5.122
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 46.918,
        "saikou": 9.8,
        "heikin": 7.95,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 4.705
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 103.68,
        "saikou": 7.65,
        "heikin": 4.62,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 4.693
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 93.01,
        "saikou": 7.74,
        "heikin": 5.41,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 4.966
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 93.01,
        "saikou": 7.74,
        "heikin": 5.43,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 5.188
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 94.97,
        "saikou": 7.87,
        "heikin": 5.49,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 5.059
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 107.54,
        "saikou": 7.94,
        "heikin": 4.5,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 4.872
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 96.87,
        "saikou": 7.77,
        "heikin": 5.06,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 4.543
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 107.056,
        "saikou": 7.76,
        "heikin": 4.42,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 4.391
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 105.64,
        "saikou": 7.93,
        "heikin": 4.48,
        "boshuAvg30d": 123.0,
        "heikinAvg30d": 3.944
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 109.638,
        "saikou": 7.91,
        "heikin": 4.39,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 4.023
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 100.964,
        "saikou": 7.75,
        "heikin": 5.63,
        "boshuAvg30d": 123.0,
        "heikinAvg30d": 4.18
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 98.968,
        "saikou": 8.01,
        "heikin": 5.87,
        "boshuAvg30d": 123.0,
        "heikinAvg30d": 3.964
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 99.218,
        "saikou": 7.47,
        "heikin": 4.99,
        "boshuAvg30d": 123.0,
        "heikinAvg30d": 3.826
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 111.538,
        "saikou": 7.39,
        "heikin": 6.21,
        "boshuAvg30d": 130.0,
        "heikinAvg30d": 3.939
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 110.038,
        "saikou": 6.69,
        "heikin": 4.96,
        "boshuAvg30d": 133.0,
        "heikinAvg30d": 3.901
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 87.538,
        "saikou": 10,
        "heikin": 3.75,
        "boshuAvg30d": 136.8,
        "heikinAvg30d": 4.465
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 87.038,
        "saikou": 4.5,
        "heikin": 3.14,
        "boshuAvg30d": 138.8,
        "heikinAvg30d": 4.663
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 77.534,
        "saikou": 10,
        "heikin": 3.81,
        "boshuAvg30d": 138.8,
        "heikinAvg30d": 4.761
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 98.038,
        "saikou": 5.5,
        "heikin": 3.72,
        "boshuAvg30d": 138.8,
        "heikinAvg30d": 4.962
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 113.534,
        "saikou": 10,
        "heikin": 4.41,
        "boshuAvg30d": 77.8,
        "heikinAvg30d": 4.582
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 113.73,
        "saikou": 7.14,
        "heikin": 4.13,
        "boshuAvg30d": 78.8,
        "heikinAvg30d": 4.727
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 111.575,
        "saikou": 7.17,
        "heikin": 4.4,
        "boshuAvg30d": 77.9,
        "heikinAvg30d": 5.163
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 81.835,
        "saikou": 9,
        "heikin": 4.65,
        "boshuAvg30d": 78.9,
        "heikinAvg30d": 5.267
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 81.798,
        "saikou": 8.12,
        "heikin": 5.43,
        "boshuAvg30d": 79.1,
        "heikinAvg30d": 5.372
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 82.34,
        "saikou": 7.17,
        "heikin": 4.09,
        "boshuAvg30d": 79.1,
        "heikinAvg30d": 5.374
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 107.794,
        "saikou": 3.52,
        "heikin": 2.52,
        "boshuAvg30d": 77.2,
        "heikinAvg30d": 5.889
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 107.794,
        "saikou": 3.43,
        "heikin": 2.47,
        "boshuAvg30d": 77.2,
        "heikinAvg30d": 5.545
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 61.79,
        "saikou": 2.75,
        "heikin": 1.74,
        "boshuAvg30d": 77.2,
        "heikinAvg30d": 5.075
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 57.994,
        "saikou": 5.5,
        "heikin": 2.95,
        "boshuAvg30d": 76.2,
        "heikinAvg30d": 4.986
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 59.128,
        "saikou": 1.91,
        "heikin": 1.71,
        "boshuAvg30d": 76.4,
        "heikinAvg30d": 4.881
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 90.864,
        "saikou": 3.5,
        "heikin": 2.08,
        "boshuAvg30d": 75.2,
        "heikinAvg30d": 3.947
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 92.785,
        "saikou": 10,
        "heikin": 2.99,
        "boshuAvg30d": 138.4,
        "heikinAvg30d": 3.77
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 88.904,
        "saikou": 10,
        "heikin": 3.02,
        "boshuAvg30d": 138.4,
        "heikinAvg30d": 3.896
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 68.821,
        "saikou": 10,
        "heikin": 3.5,
        "boshuAvg30d": 138.4,
        "heikinAvg30d": 3.944
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 49.581,
        "saikou": 3.89,
        "heikin": 2.72,
        "boshuAvg30d": 138.2,
        "heikinAvg30d": 3.555
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 51.081,
        "saikou": 3.76,
        "heikin": 2.82,
        "boshuAvg30d": 137.2,
        "heikinAvg30d": 3.967
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 46.01,
        "saikou": 3.5,
        "heikin": 2.27,
        "boshuAvg30d": 135.2,
        "heikinAvg30d": 3.281
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 49.124,
        "saikou": 10,
        "heikin": 3.05,
        "boshuAvg30d": 135.0,
        "heikinAvg30d": 2.955
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 35.624,
        "saikou": 3.5,
        "heikin": 2.5,
        "boshuAvg30d": 135.0,
        "heikinAvg30d": 2.807
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 49.124,
        "saikou": 4.82,
        "heikin": 3.09,
        "boshuAvg30d": 135.0,
        "heikinAvg30d": 2.896
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 61.124,
        "saikou": 9,
        "heikin": 3.95,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 3.044
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 86.909,
        "saikou": 4.54,
        "heikin": 3.36,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.305
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 109.579,
        "saikou": 4.17,
        "heikin": 3.37,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 3.46
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 111.734,
        "saikou": 5.31,
        "heikin": 3.14,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 2.631
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 102.864,
        "saikou": 4.51,
        "heikin": 2.98,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 3.048
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 109.638,
        "saikou": 5.54,
        "heikin": 3.74,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 3.2
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 97.068,
        "saikou": 6.22,
        "heikin": 4.37,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 4.112
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 98.968,
        "saikou": 6.69,
        "heikin": 5.08,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 4.28
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 94.018,
        "saikou": 6.98,
        "heikin": 5.53,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 5.238
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 226,
        "ouatsu": 463.022,
        "saikou": 1.57,
        "heikin": 0.96,
        "boshuAvg30d": 207.1,
        "heikinAvg30d": 1.176
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 226,
        "ouatsu": 474.622,
        "saikou": 2,
        "heikin": 0.99,
        "boshuAvg30d": 207.1,
        "heikinAvg30d": 1.227
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 226,
        "ouatsu": 491.075,
        "saikou": 2,
        "heikin": 0.84,
        "boshuAvg30d": 207.1,
        "heikinAvg30d": 1.412
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 225,
        "ouatsu": 490.107,
        "saikou": 1.31,
        "heikin": 0.56,
        "boshuAvg30d": 206.9,
        "heikinAvg30d": 1.065
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 224,
        "ouatsu": 509.906,
        "saikou": 0.86,
        "heikin": 0.53,
        "boshuAvg30d": 205.1,
        "heikinAvg30d": 1.098
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 223,
        "ouatsu": 518.516,
        "saikou": 2.67,
        "heikin": 0.71,
        "boshuAvg30d": 204.9,
        "heikinAvg30d": 1.331
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 221,
        "ouatsu": 544.025,
        "saikou": 2,
        "heikin": 0.55,
        "boshuAvg30d": 202.9,
        "heikinAvg30d": 1.102
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 223,
        "ouatsu": 504.138,
        "saikou": 2.35,
        "heikin": 0.67,
        "boshuAvg30d": 204.9,
        "heikinAvg30d": 1.245
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 223,
        "ouatsu": 524.832,
        "saikou": 1.47,
        "heikin": 0.59,
        "boshuAvg30d": 204.9,
        "heikinAvg30d": 1.348
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 224,
        "ouatsu": 524.044,
        "saikou": 1.74,
        "heikin": 0.56,
        "boshuAvg30d": 205.9,
        "heikinAvg30d": 1.304
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 224,
        "ouatsu": 546.818,
        "saikou": 1.88,
        "heikin": 0.48,
        "boshuAvg30d": 205.9,
        "heikinAvg30d": 1.406
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 224,
        "ouatsu": 534.709,
        "saikou": 2.22,
        "heikin": 0.7,
        "boshuAvg30d": 205.9,
        "heikinAvg30d": 1.511
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 245,
        "ouatsu": 644.194,
        "saikou": 2.02,
        "heikin": 1.11,
        "boshuAvg30d": 226.1,
        "heikinAvg30d": 1.981
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 253,
        "ouatsu": 559.707,
        "saikou": 2.22,
        "heikin": 1.49,
        "boshuAvg30d": 234.1,
        "heikinAvg30d": 2.324
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 258,
        "ouatsu": 390.724,
        "saikou": 6.87,
        "heikin": 2.12,
        "boshuAvg30d": 238.3,
        "heikinAvg30d": 2.485
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 262,
        "ouatsu": 343.129,
        "saikou": 6.64,
        "heikin": 1.82,
        "boshuAvg30d": 243.1,
        "heikinAvg30d": 2.296
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 262,
        "ouatsu": 354.755,
        "saikou": 6.31,
        "heikin": 1.84,
        "boshuAvg30d": 243.1,
        "heikinAvg30d": 1.865
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 262,
        "ouatsu": 357.539,
        "saikou": 4.57,
        "heikin": 2.83,
        "boshuAvg30d": 243.1,
        "heikinAvg30d": 2.335
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 253,
        "ouatsu": 348.276,
        "saikou": 3.66,
        "heikin": 2.25,
        "boshuAvg30d": 233.3,
        "heikinAvg30d": 1.854
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 253,
        "ouatsu": 420.993,
        "saikou": 3.46,
        "heikin": 2.2,
        "boshuAvg30d": 233.3,
        "heikinAvg30d": 1.811
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 253,
        "ouatsu": 411.997,
        "saikou": 3.16,
        "heikin": 2.01,
        "boshuAvg30d": 233.3,
        "heikinAvg30d": 1.724
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 252,
        "ouatsu": 400.968,
        "saikou": 3.36,
        "heikin": 2.18,
        "boshuAvg30d": 233.1,
        "heikinAvg30d": 1.734
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 248,
        "ouatsu": 401.223,
        "saikou": 3.91,
        "heikin": 2.33,
        "boshuAvg30d": 229.6,
        "heikinAvg30d": 1.77
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 249,
        "ouatsu": 393.141,
        "saikou": 8.05,
        "heikin": 2.47,
        "boshuAvg30d": 229.8,
        "heikinAvg30d": 1.873
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 249,
        "ouatsu": 368.043,
        "saikou": 2.69,
        "heikin": 1.61,
        "boshuAvg30d": 228.2,
        "heikinAvg30d": 1.326
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 249,
        "ouatsu": 400.84,
        "saikou": 6.95,
        "heikin": 1.75,
        "boshuAvg30d": 228.2,
        "heikinAvg30d": 1.279
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 249,
        "ouatsu": 396.744,
        "saikou": 3.74,
        "heikin": 1.64,
        "boshuAvg30d": 228.2,
        "heikinAvg30d": 1.55
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 248,
        "ouatsu": 425.409,
        "saikou": 5.8,
        "heikin": 2.34,
        "boshuAvg30d": 228.0,
        "heikinAvg30d": 1.498
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 248,
        "ouatsu": 354.886,
        "saikou": 3.37,
        "heikin": 1.79,
        "boshuAvg30d": 227.2,
        "heikinAvg30d": 1.644
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 248,
        "ouatsu": 346.298,
        "saikou": 7.55,
        "heikin": 2.7,
        "boshuAvg30d": 227.2,
        "heikinAvg30d": 1.73
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 247,
        "ouatsu": 331.379,
        "saikou": 2.91,
        "heikin": 1.58,
        "boshuAvg30d": 225.7,
        "heikinAvg30d": 1.782
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 247,
        "ouatsu": 349.063,
        "saikou": 3.25,
        "heikin": 1.7,
        "boshuAvg30d": 225.7,
        "heikinAvg30d": 1.785
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 247,
        "ouatsu": 355.397,
        "saikou": 5.48,
        "heikin": 1.69,
        "boshuAvg30d": 225.7,
        "heikinAvg30d": 1.784
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 247,
        "ouatsu": 351.309,
        "saikou": 4.08,
        "heikin": 1.46,
        "boshuAvg30d": 225.7,
        "heikinAvg30d": 1.911
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 247,
        "ouatsu": 379.026,
        "saikou": 4.14,
        "heikin": 1.58,
        "boshuAvg30d": 225.7,
        "heikinAvg30d": 1.843
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 247,
        "ouatsu": 387.878,
        "saikou": 6.12,
        "heikin": 1.8,
        "boshuAvg30d": 221.9,
        "heikinAvg30d": 1.959
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 247,
        "ouatsu": 377.333,
        "saikou": 3.75,
        "heikin": 1.27,
        "boshuAvg30d": 223.5,
        "heikinAvg30d": 1.698
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 247,
        "ouatsu": 469.296,
        "saikou": 3.1,
        "heikin": 1.56,
        "boshuAvg30d": 223.5,
        "heikinAvg30d": 1.649
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 247,
        "ouatsu": 473.124,
        "saikou": 3.24,
        "heikin": 1.53,
        "boshuAvg30d": 223.5,
        "heikinAvg30d": 1.667
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 246,
        "ouatsu": 504.924,
        "saikou": 2.79,
        "heikin": 1.5,
        "boshuAvg30d": 223.3,
        "heikinAvg30d": 1.505
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 246,
        "ouatsu": 390.905,
        "saikou": 3.06,
        "heikin": 1.28,
        "boshuAvg30d": 222.5,
        "heikinAvg30d": 1.535
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 246,
        "ouatsu": 399.33,
        "saikou": 3.51,
        "heikin": 1.12,
        "boshuAvg30d": 222.5,
        "heikinAvg30d": 1.715
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 245,
        "ouatsu": 415.42,
        "saikou": 2.86,
        "heikin": 0.8,
        "boshuAvg30d": 221.5,
        "heikinAvg30d": 1.489
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 245,
        "ouatsu": 478.634,
        "saikou": 2.96,
        "heikin": 0.52,
        "boshuAvg30d": 221.5,
        "heikinAvg30d": 1.493
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 245,
        "ouatsu": 461.526,
        "saikou": 2.77,
        "heikin": 0.74,
        "boshuAvg30d": 221.5,
        "heikinAvg30d": 1.62
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 243,
        "ouatsu": 393.779,
        "saikou": 3.31,
        "heikin": 1.04,
        "boshuAvg30d": 219.5,
        "heikinAvg30d": 1.739
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 241,
        "ouatsu": 458.322,
        "saikou": 3.33,
        "heikin": 1.12,
        "boshuAvg30d": 217.5,
        "heikinAvg30d": 1.878
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 240,
        "ouatsu": 490.342,
        "saikou": 1.94,
        "heikin": 0.68,
        "boshuAvg30d": 216.5,
        "heikinAvg30d": 1.818
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 177.25,
        "saikou": 5.88,
        "heikin": 2.04,
        "boshuAvg30d": 141.3,
        "heikinAvg30d": 2.123
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 181.525,
        "saikou": 3.3,
        "heikin": 1.66,
        "boshuAvg30d": 141.3,
        "heikinAvg30d": 1.941
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 181.515,
        "saikou": 4.59,
        "heikin": 1.89,
        "boshuAvg30d": 141.3,
        "heikinAvg30d": 1.947
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 185.103,
        "saikou": 3.88,
        "heikin": 1.91,
        "boshuAvg30d": 140.5,
        "heikinAvg30d": 2.006
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 175.126,
        "saikou": 2.68,
        "heikin": 1.34,
        "boshuAvg30d": 140.3,
        "heikinAvg30d": 2.071
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 182.938,
        "saikou": 2.86,
        "heikin": 1.41,
        "boshuAvg30d": 139.5,
        "heikinAvg30d": 2.063
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 202.827,
        "saikou": 3.33,
        "heikin": 1.59,
        "boshuAvg30d": 138.3,
        "heikinAvg30d": 2.044
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 189.224,
        "saikou": 3.33,
        "heikin": 1.55,
        "boshuAvg30d": 138.3,
        "heikinAvg30d": 2.0
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 191.224,
        "saikou": 3.55,
        "heikin": 1.61,
        "boshuAvg30d": 138.3,
        "heikinAvg30d": 1.891
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 171.322,
        "saikou": 3.55,
        "heikin": 1.6,
        "boshuAvg30d": 138.3,
        "heikinAvg30d": 1.941
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 171.313,
        "saikou": 2.26,
        "heikin": 1.36,
        "boshuAvg30d": 138.3,
        "heikinAvg30d": 1.868
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 160.395,
        "saikou": 3.55,
        "heikin": 1.5,
        "boshuAvg30d": 138.3,
        "heikinAvg30d": 1.896
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 163.795,
        "saikou": 3.55,
        "heikin": 1.52,
        "boshuAvg30d": 148.3,
        "heikinAvg30d": 2.169
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 119.874,
        "saikou": 5.1,
        "heikin": 1.32,
        "boshuAvg30d": 153.1,
        "heikinAvg30d": 2.415
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 137.55,
        "saikou": 6.01,
        "heikin": 2.08,
        "boshuAvg30d": 156.1,
        "heikinAvg30d": 2.505
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 424.786,
        "saikou": 1.45,
        "heikin": 1.26,
        "boshuAvg30d": 158.1,
        "heikinAvg30d": 2.454
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 451.305,
        "saikou": 3.55,
        "heikin": 1.47,
        "boshuAvg30d": 158.1,
        "heikinAvg30d": 2.484
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 441.465,
        "saikou": 2.61,
        "heikin": 2.14,
        "boshuAvg30d": 158.1,
        "heikinAvg30d": 2.49
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 437.511,
        "saikou": 2.63,
        "heikin": 2.24,
        "boshuAvg30d": 163.1,
        "heikinAvg30d": 2.394
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 465.274,
        "saikou": 5.6,
        "heikin": 3.06,
        "boshuAvg30d": 163.1,
        "heikinAvg30d": 3.179
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 457.361,
        "saikou": 6.26,
        "heikin": 3.03,
        "boshuAvg30d": 163.3,
        "heikinAvg30d": 3.367
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 455.371,
        "saikou": 6.12,
        "heikin": 3,
        "boshuAvg30d": 163.1,
        "heikinAvg30d": 3.366
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 459.297,
        "saikou": 4.77,
        "heikin": 2.35,
        "boshuAvg30d": 162.3,
        "heikinAvg30d": 3.323
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 459.387,
        "saikou": 4.5,
        "heikin": 1.48,
        "boshuAvg30d": 161.3,
        "heikinAvg30d": 3.621
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 463.284,
        "saikou": 1.52,
        "heikin": 1.24,
        "boshuAvg30d": 157.3,
        "heikinAvg30d": 4.08
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 439.07,
        "saikou": 1.51,
        "heikin": 1.24,
        "boshuAvg30d": 157.3,
        "heikinAvg30d": 4.053
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 430.097,
        "saikou": 4.59,
        "heikin": 1.75,
        "boshuAvg30d": 157.3,
        "heikinAvg30d": 2.697
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 459.376,
        "saikou": 9.47,
        "heikin": 2.39,
        "boshuAvg30d": 157.1,
        "heikinAvg30d": 2.618
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 386.192,
        "saikou": 9.47,
        "heikin": 2.19,
        "boshuAvg30d": 157.1,
        "heikinAvg30d": 2.658
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 396.462,
        "saikou": 9.47,
        "heikin": 2.42,
        "boshuAvg30d": 157.1,
        "heikinAvg30d": 2.757
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 394.156,
        "saikou": 9.47,
        "heikin": 2.33,
        "boshuAvg30d": 155.3,
        "heikinAvg30d": 2.891
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 432.701,
        "saikou": 9.47,
        "heikin": 2.07,
        "boshuAvg30d": 155.3,
        "heikinAvg30d": 2.951
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 413.74,
        "saikou": 4.07,
        "heikin": 2.19,
        "boshuAvg30d": 155.3,
        "heikinAvg30d": 3.125
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 417.301,
        "saikou": 4.58,
        "heikin": 1.89,
        "boshuAvg30d": 154.3,
        "heikinAvg30d": 3.952
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 417.301,
        "saikou": 5.59,
        "heikin": 2.33,
        "boshuAvg30d": 154.3,
        "heikinAvg30d": 3.839
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 425.406,
        "saikou": 5.23,
        "heikin": 1.99,
        "boshuAvg30d": 153.5,
        "heikinAvg30d": 3.198
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 432.733,
        "saikou": 4.83,
        "heikin": 2.43,
        "boshuAvg30d": 151.7,
        "heikinAvg30d": 3.468
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 432.733,
        "saikou": 4.17,
        "heikin": 1.71,
        "boshuAvg30d": 151.5,
        "heikinAvg30d": 3.437
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 474.42,
        "saikou": 7.73,
        "heikin": 1.73,
        "boshuAvg30d": 151.7,
        "heikinAvg30d": 2.676
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 448.723,
        "saikou": 7.59,
        "heikin": 1.08,
        "boshuAvg30d": 151.7,
        "heikinAvg30d": 2.704
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 438.453,
        "saikou": 6.89,
        "heikin": 1.17,
        "boshuAvg30d": 151.7,
        "heikinAvg30d": 2.53
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 422.544,
        "saikou": 6.68,
        "heikin": 1.57,
        "boshuAvg30d": 151.7,
        "heikinAvg30d": 2.345
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 398.256,
        "saikou": 6.53,
        "heikin": 1.2,
        "boshuAvg30d": 153.5,
        "heikinAvg30d": 2.272
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 437.976,
        "saikou": 6.69,
        "heikin": 1.12,
        "boshuAvg30d": 153.5,
        "heikinAvg30d": 2.505
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 423.908,
        "saikou": 6.73,
        "heikin": 1.06,
        "boshuAvg30d": 153.5,
        "heikinAvg30d": 2.548
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 434.458,
        "saikou": 6.73,
        "heikin": 1.56,
        "boshuAvg30d": 151.7,
        "heikinAvg30d": 2.364
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 456.269,
        "saikou": 3.32,
        "heikin": 1.53,
        "boshuAvg30d": 150.5,
        "heikinAvg30d": 2.326
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 414.153,
        "saikou": 2.89,
        "heikin": 1.54,
        "boshuAvg30d": 147.5,
        "heikinAvg30d": 2.154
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
        "heikinAvg30d": 4.802
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 3.992
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 3.75,
        "heikin": 3.75,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 3.468
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 5.32,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.528
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 59.8,
        "heikinAvg30d": 4.266
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.223
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 6.101
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 6.85,
        "heikin": 0.59,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 5.101
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 3.45,
        "heikin": 0.49,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.253
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 40.332,
        "saikou": 4.45,
        "heikin": 0.71,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 5.102
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 59.918,
        "saikou": 1.18,
        "heikin": 0.42,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.625
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 14.048,
        "saikou": 7,
        "heikin": 2.05,
        "boshuAvg30d": 60.8,
        "heikinAvg30d": 4.793
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 5.44,
        "boshuAvg30d": 64.8,
        "heikinAvg30d": 5.664
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 4.85,
        "heikin": 4.85,
        "boshuAvg30d": 65.8,
        "heikinAvg30d": 5.522
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 63.898,
        "saikou": 6.15,
        "heikin": 0.57,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 6.041
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.8,
        "heikinAvg30d": 5.349
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 18.47,
        "saikou": 5.2,
        "heikin": 5.2,
        "boshuAvg30d": 67.8,
        "heikinAvg30d": 6.843
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 20.946,
        "saikou": 5.03,
        "heikin": 5.03,
        "boshuAvg30d": 67.8,
        "heikinAvg30d": 5.848
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 4.9,
        "heikin": 4.9,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.427
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 4.47,
        "heikin": 4.47,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.388
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 0.95,
        "heikin": 0.95,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.889
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.612
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 5.03,
        "heikin": 5.03,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.291
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 4.89,
        "heikin": 4.89,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.111
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 4.522
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 5.59
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 7.057
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 6.254
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 7.196
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 7.194
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.4,
        "heikin": 9.4,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 7.631
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 7.736
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 7.194
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 6.606
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 6.892
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 6.768
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.165
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.377
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.253
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 6.635
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.328
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.8,
        "heikinAvg30d": 6.149
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 66.8,
        "heikinAvg30d": 5.433
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.8,
        "heikinAvg30d": 4.83
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.8,
        "heikinAvg30d": 6.265
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.8,
        "heikinAvg30d": 5.977
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.8,
        "heikinAvg30d": 5.901
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 64.8,
        "heikinAvg30d": 4.147
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 101.754,
        "saikou": 8.99,
        "heikin": 3.68,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 3.789
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 149.179,
        "saikou": 3.64,
        "heikin": 1.73,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 2.809
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 147.2,
        "saikou": 8.5,
        "heikin": 3.14,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 2.728
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 145.28,
        "saikou": 8.5,
        "heikin": 2.94,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 2.722
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 149.07,
        "saikou": 2.5,
        "heikin": 1.57,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 3.203
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 145.28,
        "saikou": 2.52,
        "heikin": 1.01,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 3.724
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 157.155,
        "saikou": 8,
        "heikin": 1.86,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 4.2
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 157.155,
        "saikou": 6.9,
        "heikin": 1.75,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 4.405
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 145.945,
        "saikou": 3.91,
        "heikin": 1.95,
        "boshuAvg30d": 256.8,
        "heikinAvg30d": 4.071
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 160.945,
        "saikou": 5.61,
        "heikin": 2.42,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 3.573
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 194.289,
        "saikou": 2.39,
        "heikin": 1.06,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 3.604
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 200.173,
        "saikou": 5.57,
        "heikin": 1.98,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 3.586
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 200.173,
        "saikou": 8.5,
        "heikin": 2.43,
        "boshuAvg30d": 267.0,
        "heikinAvg30d": 3.773
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 156.614,
        "saikou": 8.5,
        "heikin": 3.76,
        "boshuAvg30d": 271.0,
        "heikinAvg30d": 4.107
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 117.386,
        "saikou": 6.19,
        "heikin": 3.67,
        "boshuAvg30d": 275.8,
        "heikinAvg30d": 4.926
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 117.386,
        "saikou": 2.9,
        "heikin": 2.4,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 5.055
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 117.386,
        "saikou": 3.68,
        "heikin": 2.47,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 5.093
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 117.386,
        "saikou": 2.9,
        "heikin": 2.4,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 5.534
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 117.386,
        "saikou": 2.98,
        "heikin": 2.42,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 5.631
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 117.386,
        "saikou": 2.9,
        "heikin": 2.41,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 5.652
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 115.401,
        "saikou": 2.9,
        "heikin": 2.41,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 5.576
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 115.401,
        "saikou": 2.9,
        "heikin": 2.41,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 5.279
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 156.612,
        "saikou": 2.9,
        "heikin": 1.51,
        "boshuAvg30d": 277.2,
        "heikinAvg30d": 5.166
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 200.356,
        "saikou": 2.9,
        "heikin": 1.14,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 4.845
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 237.71,
        "saikou": 2.39,
        "heikin": 0.81,
        "boshuAvg30d": 276.2,
        "heikinAvg30d": 4.37
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 237.71,
        "saikou": 2.39,
        "heikin": 0.81,
        "boshuAvg30d": 276.2,
        "heikinAvg30d": 4.511
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 113.596,
        "saikou": 2.9,
        "heikin": 2.41,
        "boshuAvg30d": 276.2,
        "heikinAvg30d": 5.29
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 66.171,
        "saikou": 9,
        "heikin": 8.19,
        "boshuAvg30d": 276.2,
        "heikinAvg30d": 5.719
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 66.171,
        "saikou": 9.99,
        "heikin": 9.19,
        "boshuAvg30d": 276.2,
        "heikinAvg30d": 6.298
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 66.171,
        "saikou": 9.98,
        "heikin": 8.9,
        "boshuAvg30d": 276.2,
        "heikinAvg30d": 6.165
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 66.171,
        "saikou": 9,
        "heikin": 8.5,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 5.911
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 66.171,
        "saikou": 9.1,
        "heikin": 8.56,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 6.282
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 66.171,
        "saikou": 2.9,
        "heikin": 2.9,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 5.597
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 66.171,
        "saikou": 3.52,
        "heikin": 3.43,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 5.24
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 66.171,
        "saikou": 5.5,
        "heikin": 5.09,
        "boshuAvg30d": 275.8,
        "heikinAvg30d": 5.573
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 64.173,
        "saikou": 4,
        "heikin": 3.89,
        "boshuAvg30d": 274.8,
        "heikinAvg30d": 5.647
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 64.211,
        "saikou": 2.9,
        "heikin": 2.9,
        "boshuAvg30d": 273.2,
        "heikinAvg30d": 5.726
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 64.211,
        "saikou": 2.9,
        "heikin": 2.9,
        "boshuAvg30d": 273.2,
        "heikinAvg30d": 5.829
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 66.171,
        "saikou": 8.49,
        "heikin": 7.69,
        "boshuAvg30d": 273.2,
        "heikinAvg30d": 5.811
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 64.488,
        "saikou": 8.5,
        "heikin": 8.07,
        "boshuAvg30d": 272.2,
        "heikinAvg30d": 5.107
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 64.186,
        "saikou": 8.5,
        "heikin": 7.96,
        "boshuAvg30d": 271.4,
        "heikinAvg30d": 5.36
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 115.401,
        "saikou": 5.88,
        "heikin": 3.07,
        "boshuAvg30d": 272.2,
        "heikinAvg30d": 5.036
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 4.4,
        "boshuAvg30d": 272.2,
        "heikinAvg30d": 4.779
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 115.703,
        "saikou": 7.99,
        "heikin": 3.54,
        "boshuAvg30d": 272.2,
        "heikinAvg30d": 4.723
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 3.72,
        "boshuAvg30d": 272.2,
        "heikinAvg30d": 4.635
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 117.386,
        "saikou": 8,
        "heikin": 3.44,
        "boshuAvg30d": 270.2,
        "heikinAvg30d": 4.618
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 192.972,
        "saikou": 1.95,
        "heikin": 1.03,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 4.367
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 115.703,
        "saikou": 1.95,
        "heikin": 1.76,
        "boshuAvg30d": 266.8,
        "heikinAvg30d": 3.764
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 118,
        "ouatsu": 198.828,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 110.0,
        "heikinAvg30d": 2.284
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 118,
        "ouatsu": 167.935,
        "saikou": 2.29,
        "heikin": 1.16,
        "boshuAvg30d": 110.0,
        "heikinAvg30d": 2.158
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 118,
        "ouatsu": 165.599,
        "saikou": 1.56,
        "heikin": 0.82,
        "boshuAvg30d": 110.0,
        "heikinAvg30d": 2.19
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 118,
        "ouatsu": 167.662,
        "saikou": 1.56,
        "heikin": 0.86,
        "boshuAvg30d": 110.0,
        "heikinAvg30d": 1.958
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 118,
        "ouatsu": 166.662,
        "saikou": 2.29,
        "heikin": 1.27,
        "boshuAvg30d": 110.0,
        "heikinAvg30d": 1.989
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 118,
        "ouatsu": 166.662,
        "saikou": 2.29,
        "heikin": 1.32,
        "boshuAvg30d": 110.0,
        "heikinAvg30d": 2.163
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 186.473,
        "saikou": 4,
        "heikin": 1.5,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 2.55
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 186.473,
        "saikou": 4,
        "heikin": 1.51,
        "boshuAvg30d": 111.0,
        "heikinAvg30d": 3.169
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 186.473,
        "saikou": 3,
        "heikin": 1.51,
        "boshuAvg30d": 111.0,
        "heikinAvg30d": 2.867
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 186.473,
        "saikou": 2.29,
        "heikin": 1.46,
        "boshuAvg30d": 111.0,
        "heikinAvg30d": 3.009
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 185.517,
        "saikou": 2.29,
        "heikin": 1.39,
        "boshuAvg30d": 111.0,
        "heikinAvg30d": 3.322
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 186.473,
        "saikou": 7,
        "heikin": 1.72,
        "boshuAvg30d": 111.0,
        "heikinAvg30d": 3.259
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 121,
        "ouatsu": 184.831,
        "saikou": 7,
        "heikin": 2.15,
        "boshuAvg30d": 113.0,
        "heikinAvg30d": 3.391
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 122,
        "ouatsu": 189.353,
        "saikou": 7,
        "heikin": 1.88,
        "boshuAvg30d": 114.0,
        "heikinAvg30d": 3.905
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 123,
        "ouatsu": 190.313,
        "saikou": 5.19,
        "heikin": 1.54,
        "boshuAvg30d": 114.2,
        "heikinAvg30d": 4.053
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 124,
        "ouatsu": 185.954,
        "saikou": 2.81,
        "heikin": 1.5,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.494
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 124,
        "ouatsu": 190.769,
        "saikou": 7.76,
        "heikin": 5.54,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.659
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 124,
        "ouatsu": 190.769,
        "saikou": 8.35,
        "heikin": 5.48,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 2.81
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 127,
        "ouatsu": 193.651,
        "saikou": 8.22,
        "heikin": 4.91,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 2.756
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 128,
        "ouatsu": 194.612,
        "saikou": 7.76,
        "heikin": 5.66,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.564
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 129,
        "ouatsu": 195.573,
        "saikou": 4.23,
        "heikin": 3.25,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 2.704
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 130,
        "ouatsu": 172.668,
        "saikou": 3.52,
        "heikin": 2.99,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.561
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 130,
        "ouatsu": 172.668,
        "saikou": 6.02,
        "heikin": 4.58,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.59
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 130,
        "ouatsu": 172.668,
        "saikou": 8.21,
        "heikin": 5.97,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.316
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 128,
        "ouatsu": 172.247,
        "saikou": 3.85,
        "heikin": 3.2,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 2.201
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 128,
        "ouatsu": 172.247,
        "saikou": 3.76,
        "heikin": 3.14,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 2.277
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 128,
        "ouatsu": 170.746,
        "saikou": 6.62,
        "heikin": 4.94,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 2.363
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 128,
        "ouatsu": 170.746,
        "saikou": 7.76,
        "heikin": 5.66,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 2.472
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 127,
        "ouatsu": 169.785,
        "saikou": 8.37,
        "heikin": 6.02,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 2.465
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 127,
        "ouatsu": 193.651,
        "saikou": 9.27,
        "heikin": 5.83,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 2.749
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 126,
        "ouatsu": 192.69,
        "saikou": 8.87,
        "heikin": 6.61,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.276
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 126,
        "ouatsu": 192.69,
        "saikou": 9.45,
        "heikin": 7.01,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.63
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 126,
        "ouatsu": 192.69,
        "saikou": 8.9,
        "heikin": 5.06,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.946
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 126,
        "ouatsu": 168.824,
        "saikou": 8.85,
        "heikin": 5.85,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 4.44
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 126,
        "ouatsu": 168.824,
        "saikou": 7.93,
        "heikin": 5.53,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 4.972
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 126,
        "ouatsu": 168.824,
        "saikou": 7.79,
        "heikin": 5.28,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 4.874
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 125,
        "ouatsu": 168.744,
        "saikou": 4.53,
        "heikin": 3.46,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 4.999
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 125,
        "ouatsu": 168.744,
        "saikou": 4.09,
        "heikin": 3.08,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 4.552
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 125,
        "ouatsu": 168.744,
        "saikou": 4.48,
        "heikin": 4.01,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 4.322
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 125,
        "ouatsu": 170.734,
        "saikou": 3.52,
        "heikin": 3.2,
        "boshuAvg30d": 117.0,
        "heikinAvg30d": 4.118
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 125,
        "ouatsu": 198.983,
        "saikou": 5.29,
        "heikin": 4.26,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 4.356
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 125,
        "ouatsu": 194.6,
        "saikou": 3.56,
        "heikin": 3.04,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 4.311
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 124,
        "ouatsu": 193.639,
        "saikou": 4.02,
        "heikin": 3.55,
        "boshuAvg30d": 114.4,
        "heikinAvg30d": 3.789
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 124,
        "ouatsu": 191.297,
        "saikou": 3.85,
        "heikin": 3.16,
        "boshuAvg30d": 114.4,
        "heikinAvg30d": 3.371
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 124,
        "ouatsu": 188.499,
        "saikou": 6.17,
        "heikin": 1.9,
        "boshuAvg30d": 114.4,
        "heikinAvg30d": 3.3
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 123,
        "ouatsu": 188.602,
        "saikou": 2,
        "heikin": 1.26,
        "boshuAvg30d": 114.2,
        "heikinAvg30d": 2.935
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 122,
        "ouatsu": 187.492,
        "saikou": 1.74,
        "heikin": 1.25,
        "boshuAvg30d": 113.2,
        "heikinAvg30d": 3.0
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 121,
        "ouatsu": 191.501,
        "saikou": 1.6,
        "heikin": 0.78,
        "boshuAvg30d": 113.0,
        "heikinAvg30d": 2.402
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.44,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.932
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.67,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.855
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.51,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.813
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.64,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.78
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.65,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.81
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.52,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.848
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.853
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.822
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.87
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.7,
        "heikin": 0.76,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.878
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.898
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.886
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 0.925
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.85,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 0.927
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.67,
        "boshuAvg30d": 44.4,
        "heikinAvg30d": 0.929
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.65,
        "boshuAvg30d": 45.4,
        "heikinAvg30d": 0.932
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.5,
        "boshuAvg30d": 45.4,
        "heikinAvg30d": 0.946
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.72,
        "boshuAvg30d": 45.4,
        "heikinAvg30d": 0.814
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.72,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 0.867
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 0.857
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 142.8,
        "saikou": 1.6,
        "heikin": 0.79,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 0.836
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 142.8,
        "saikou": 1.6,
        "heikin": 1.05,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 0.882
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 1.03,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 0.928
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 1.01,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 0.929
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 0.931
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.8,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 0.936
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 0.894
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 0.845
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.58,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 0.836
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.56,
        "boshuAvg30d": 46.6,
        "heikinAvg30d": 0.847
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.54,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 0.923
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.54,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 0.918
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 144.783,
        "saikou": 1.68,
        "heikin": 0.7,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 0.933
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 144.783,
        "saikou": 2.02,
        "heikin": 0.7,
        "boshuAvg30d": 43.4,
        "heikinAvg30d": 0.851
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 144.783,
        "saikou": 1.97,
        "heikin": 0.7,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 0.9
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 144.783,
        "saikou": 1.74,
        "heikin": 0.7,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 0.842
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 144.783,
        "saikou": 1.82,
        "heikin": 0.7,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.916
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 144.783,
        "saikou": 1.8,
        "heikin": 0.7,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.906
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.911
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.955
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 142.8,
        "saikou": 1.6,
        "heikin": 0.57,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.941
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 142.8,
        "saikou": 1.6,
        "heikin": 0.71,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.95
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.52,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.981
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.966
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 174.983,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.95
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 174.983,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.946
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.972
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.914
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 188.045,
        "saikou": 6.22,
        "heikin": 4.32,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.893
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 156.969,
        "saikou": 3.42,
        "heikin": 2.3,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.888
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 191.875,
        "saikou": 3.58,
        "heikin": 2.77,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.686
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 189.981,
        "saikou": 3.44,
        "heikin": 2.66,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.649
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 189.981,
        "saikou": 3.55,
        "heikin": 2.59,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.447
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 193.929,
        "saikou": 6.18,
        "heikin": 4.24,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.773
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 215.251,
        "saikou": 6.25,
        "heikin": 4.15,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.543
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 211.423,
        "saikou": 6.22,
        "heikin": 4.21,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.607
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 218.451,
        "saikou": 6.14,
        "heikin": 4.17,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.665
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 221.791,
        "saikou": 6.33,
        "heikin": 4.6,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.963
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 220.351,
        "saikou": 6.2,
        "heikin": 4.21,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 4.103
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 219.793,
        "saikou": 7.13,
        "heikin": 4.84,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 4.303
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 218.593,
        "saikou": 7.47,
        "heikin": 4.98,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 4.459
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 216.591,
        "saikou": 7.89,
        "heikin": 5.38,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 4.889
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 216.492,
        "saikou": 8.51,
        "heikin": 5.72,
        "boshuAvg30d": 171.8,
        "heikinAvg30d": 4.131
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 214.591,
        "saikou": 9.19,
        "heikin": 6.12,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 3.789
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 218.589,
        "saikou": 10,
        "heikin": 7.25,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 3.998
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 218.587,
        "saikou": 10,
        "heikin": 6.77,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 3.651
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 220.57,
        "saikou": 10,
        "heikin": 6.69,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 3.511
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 223.648,
        "saikou": 10,
        "heikin": 6.68,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 3.387
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 192.973,
        "saikou": 10,
        "heikin": 7.28,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 3.583
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 191.871,
        "saikou": 10,
        "heikin": 7.13,
        "boshuAvg30d": 179.0,
        "heikinAvg30d": 3.202
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 201.201,
        "saikou": 10,
        "heikin": 6.86,
        "boshuAvg30d": 179.0,
        "heikinAvg30d": 2.653
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 197.323,
        "saikou": 10,
        "heikin": 6.62,
        "boshuAvg30d": 179.0,
        "heikinAvg30d": 2.372
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 183.783,
        "saikou": 9.56,
        "heikin": 6.24,
        "boshuAvg30d": 178.2,
        "heikinAvg30d": 2.228
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 183.79,
        "saikou": 9.51,
        "heikin": 6.28,
        "boshuAvg30d": 178.2,
        "heikinAvg30d": 2.303
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 195.528,
        "saikou": 10,
        "heikin": 6.58,
        "boshuAvg30d": 178.2,
        "heikinAvg30d": 2.716
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 195.715,
        "saikou": 10,
        "heikin": 6.88,
        "boshuAvg30d": 177.2,
        "heikinAvg30d": 3.398
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 226.543,
        "saikou": 10,
        "heikin": 6.32,
        "boshuAvg30d": 177.2,
        "heikinAvg30d": 3.871
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 124.544,
        "saikou": 8.12,
        "heikin": 2.92,
        "boshuAvg30d": 175.2,
        "heikinAvg30d": 4.69
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 190.241,
        "saikou": 9.85,
        "heikin": 7.64,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 4.491
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 186.341,
        "saikou": 10,
        "heikin": 8.11,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 5.291
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 190.238,
        "saikou": 10,
        "heikin": 6.23,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 5.822
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 171.784,
        "saikou": 9.75,
        "heikin": 6.81,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 6.297
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 112.782,
        "saikou": 7.83,
        "heikin": 5.03,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 6.493
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 107.803,
        "saikou": 7.83,
        "heikin": 4.39,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 6.553
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 192.981,
        "saikou": 10,
        "heikin": 7.52,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 6.577
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 189.198,
        "saikou": 9.03,
        "heikin": 6.78,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 6.125
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 193.342,
        "saikou": 9.51,
        "heikin": 9.03,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 6.156
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 187.819,
        "saikou": 9.42,
        "heikin": 8.69,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 6.083
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 183.25,
        "saikou": 9.72,
        "heikin": 7.84,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 5.683
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 202.25,
        "saikou": 9.72,
        "heikin": 6.63,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 5.793
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 216.178,
        "saikou": 9.28,
        "heikin": 6.11,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 5.689
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 211.678,
        "saikou": 8.87,
        "heikin": 6,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 5.357
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 209.009,
        "saikou": 8.5,
        "heikin": 5.65,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.977
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 215.885,
        "saikou": 7.97,
        "heikin": 5.32,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 4.815
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 213.909,
        "saikou": 7.8,
        "heikin": 5.19,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 4.602
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 221.559,
        "saikou": 7.31,
        "heikin": 4.91,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 3.993
      }
    ]
  }
};
