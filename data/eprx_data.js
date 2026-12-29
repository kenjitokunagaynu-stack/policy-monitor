// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/03/01〜2026/03/30）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-03-31",
  "fetchedAt": "2026-12-29",
  "avgWindowLabel": "過去30日平均（2026/03/01〜2026/03/30）",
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
      "boshu": 1476,
      "ouatsu": 1426.614,
      "saikou": 15,
      "heikin": 2.27,
      "boshuAvg30d": 1314.3,
      "heikinAvg30d": 2.998
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1476,
      "ouatsu": 1336.248,
      "saikou": 15,
      "heikin": 2.17,
      "boshuAvg30d": 1360.0,
      "heikinAvg30d": 3.45
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1476,
      "ouatsu": 1331.576,
      "saikou": 15,
      "heikin": 2.39,
      "boshuAvg30d": 1543.4,
      "heikinAvg30d": 3.943
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1476,
      "ouatsu": 1378.314,
      "saikou": 15,
      "heikin": 2.38,
      "boshuAvg30d": 1539.5,
      "heikinAvg30d": 4.203
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 1472,
      "ouatsu": 1310.64,
      "saikou": 15,
      "heikin": 2.33,
      "boshuAvg30d": 1469.7,
      "heikinAvg30d": 4.064
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 1472,
      "ouatsu": 1280.283,
      "saikou": 15,
      "heikin": 2.53,
      "boshuAvg30d": 1585.8,
      "heikinAvg30d": 4.026
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1463,
      "ouatsu": 1243.616,
      "saikou": 15,
      "heikin": 3.41,
      "boshuAvg30d": 1505.8,
      "heikinAvg30d": 4.143
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1466,
      "ouatsu": 1250.206,
      "saikou": 15,
      "heikin": 3.3,
      "boshuAvg30d": 1419.9,
      "heikinAvg30d": 3.833
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1467,
      "ouatsu": 1236.742,
      "saikou": 15,
      "heikin": 3.29,
      "boshuAvg30d": 1361.5,
      "heikinAvg30d": 3.763
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1468,
      "ouatsu": 1241.836,
      "saikou": 15,
      "heikin": 3.29,
      "boshuAvg30d": 1362.2,
      "heikinAvg30d": 3.902
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1468,
      "ouatsu": 1297.078,
      "saikou": 15,
      "heikin": 3.24,
      "boshuAvg30d": 1362.2,
      "heikinAvg30d": 3.971
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1468,
      "ouatsu": 1222.332,
      "saikou": 15,
      "heikin": 3.44,
      "boshuAvg30d": 1362.2,
      "heikinAvg30d": 4.152
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1539,
      "ouatsu": 1279.492,
      "saikou": 15,
      "heikin": 3.77,
      "boshuAvg30d": 1432.9,
      "heikinAvg30d": 5.081
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1564,
      "ouatsu": 1505.606,
      "saikou": 15,
      "heikin": 3.95,
      "boshuAvg30d": 1457.9,
      "heikinAvg30d": 5.285
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1587,
      "ouatsu": 1490.145,
      "saikou": 15,
      "heikin": 3.97,
      "boshuAvg30d": 1485.9,
      "heikinAvg30d": 5.176
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1603,
      "ouatsu": 1433.67,
      "saikou": 15,
      "heikin": 4.12,
      "boshuAvg30d": 1496.9,
      "heikinAvg30d": 5.257
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1604,
      "ouatsu": 1345.832,
      "saikou": 15,
      "heikin": 4.2,
      "boshuAvg30d": 1497.6,
      "heikinAvg30d": 4.818
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1604,
      "ouatsu": 1291.413,
      "saikou": 15,
      "heikin": 4.6,
      "boshuAvg30d": 1497.6,
      "heikinAvg30d": 5.013
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1590,
      "ouatsu": 1092.649,
      "saikou": 15,
      "heikin": 5.76,
      "boshuAvg30d": 1472.5,
      "heikinAvg30d": 5.377
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1593,
      "ouatsu": 1283.945,
      "saikou": 15,
      "heikin": 5.89,
      "boshuAvg30d": 1475.8,
      "heikinAvg30d": 5.191
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1600,
      "ouatsu": 1305.683,
      "saikou": 15,
      "heikin": 5.53,
      "boshuAvg30d": 1483.8,
      "heikinAvg30d": 4.965
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1600,
      "ouatsu": 1289.672,
      "saikou": 15,
      "heikin": 5.88,
      "boshuAvg30d": 1483.8,
      "heikinAvg30d": 4.809
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1593,
      "ouatsu": 1377.879,
      "saikou": 15,
      "heikin": 5.2,
      "boshuAvg30d": 1476.8,
      "heikinAvg30d": 4.492
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1591,
      "ouatsu": 1363.886,
      "saikou": 15,
      "heikin": 4.94,
      "boshuAvg30d": 1474.8,
      "heikinAvg30d": 4.413
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1582,
      "ouatsu": 1573.163,
      "saikou": 15,
      "heikin": 3.98,
      "boshuAvg30d": 1466.1,
      "heikinAvg30d": 4.517
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1582,
      "ouatsu": 1854.938,
      "saikou": 15,
      "heikin": 3.61,
      "boshuAvg30d": 1466.1,
      "heikinAvg30d": 4.409
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1583,
      "ouatsu": 1613.618,
      "saikou": 15,
      "heikin": 4.11,
      "boshuAvg30d": 1458.8,
      "heikinAvg30d": 4.76
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1579,
      "ouatsu": 1554.433,
      "saikou": 15,
      "heikin": 4.86,
      "boshuAvg30d": 1454.8,
      "heikinAvg30d": 4.347
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1574,
      "ouatsu": 1614.508,
      "saikou": 15,
      "heikin": 4.26,
      "boshuAvg30d": 1449.8,
      "heikinAvg30d": 4.621
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1568,
      "ouatsu": 1706.565,
      "saikou": 19.12,
      "heikin": 5.41,
      "boshuAvg30d": 1443.8,
      "heikinAvg30d": 4.302
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1629,
      "ouatsu": 1549.711,
      "saikou": 19.18,
      "heikin": 4.9,
      "boshuAvg30d": 1494.1,
      "heikinAvg30d": 4.052
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1630,
      "ouatsu": 1613.361,
      "saikou": 15,
      "heikin": 4.41,
      "boshuAvg30d": 1495.1,
      "heikinAvg30d": 4.624
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1630,
      "ouatsu": 1276.415,
      "saikou": 15.36,
      "heikin": 4.97,
      "boshuAvg30d": 1494.4,
      "heikinAvg30d": 4.782
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1628,
      "ouatsu": 1145.065,
      "saikou": 19.32,
      "heikin": 5.97,
      "boshuAvg30d": 1492.4,
      "heikinAvg30d": 5.201
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1552,
      "ouatsu": 1411.505,
      "saikou": 19.34,
      "heikin": 4.97,
      "boshuAvg30d": 1486.4,
      "heikinAvg30d": 4.805
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1548,
      "ouatsu": 1367.453,
      "saikou": 18.12,
      "heikin": 4.73,
      "boshuAvg30d": 1482.4,
      "heikinAvg30d": 5.254
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1482,
      "ouatsu": 1387.516,
      "saikou": 18.12,
      "heikin": 4.26,
      "boshuAvg30d": 1460.5,
      "heikinAvg30d": 4.825
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1482,
      "ouatsu": 1477.675,
      "saikou": 17.88,
      "heikin": 4.12,
      "boshuAvg30d": 1460.8,
      "heikinAvg30d": 4.926
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1482,
      "ouatsu": 1374.587,
      "saikou": 18.24,
      "heikin": 4.72,
      "boshuAvg30d": 1461.1,
      "heikinAvg30d": 4.825
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1479,
      "ouatsu": 1395.254,
      "saikou": 17.88,
      "heikin": 4.88,
      "boshuAvg30d": 1458.4,
      "heikinAvg30d": 4.935
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1475,
      "ouatsu": 1111.401,
      "saikou": 18.17,
      "heikin": 5.33,
      "boshuAvg30d": 1454.1,
      "heikinAvg30d": 5.196
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1474,
      "ouatsu": 1361.579,
      "saikou": 18.58,
      "heikin": 4.16,
      "boshuAvg30d": 1453.4,
      "heikinAvg30d": 5.175
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1380,
      "ouatsu": 1329.135,
      "saikou": 18.33,
      "heikin": 4.28,
      "boshuAvg30d": 1359.4,
      "heikinAvg30d": 5.091
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1384,
      "ouatsu": 1206.487,
      "saikou": 18.06,
      "heikin": 4.4,
      "boshuAvg30d": 1363.7,
      "heikinAvg30d": 4.761
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1384,
      "ouatsu": 1355.659,
      "saikou": 18.11,
      "heikin": 4.11,
      "boshuAvg30d": 1363.7,
      "heikinAvg30d": 4.656
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1378,
      "ouatsu": 1427.624,
      "saikou": 15,
      "heikin": 2.94,
      "boshuAvg30d": 1357.7,
      "heikinAvg30d": 4.242
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 1369,
      "ouatsu": 1370.364,
      "saikou": 15,
      "heikin": 3.12,
      "boshuAvg30d": 1348.7,
      "heikinAvg30d": 4.38
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 1364,
      "ouatsu": 1305.512,
      "saikou": 15,
      "heikin": 2.6,
      "boshuAvg30d": 1343.7,
      "heikinAvg30d": 3.999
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
        "boshu": 9,
        "ouatsu": 214.868,
        "saikou": 14.5,
        "heikin": 9.14,
        "boshuAvg30d": 22.9,
        "heikinAvg30d": 4.398
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 9,
        "ouatsu": 187.558,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 21.6,
        "heikinAvg30d": 5.488
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 9,
        "ouatsu": 159.558,
        "saikou": 14.2,
        "heikin": 8.69,
        "boshuAvg30d": 24.5,
        "heikinAvg30d": 5.979
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 9,
        "ouatsu": 180.558,
        "saikou": 14.1,
        "heikin": 8.89,
        "boshuAvg30d": 26.9,
        "heikinAvg30d": 6.304
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 9,
        "ouatsu": 173.558,
        "saikou": 14.1,
        "heikin": 8.34,
        "boshuAvg30d": 29.1,
        "heikinAvg30d": 6.23
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 9,
        "ouatsu": 143.558,
        "saikou": 14.1,
        "heikin": 8.63,
        "boshuAvg30d": 22.3,
        "heikinAvg30d": 5.494
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 8,
        "ouatsu": 178.558,
        "saikou": 13.9,
        "heikin": 8.78,
        "boshuAvg30d": 25.6,
        "heikinAvg30d": 4.468
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 8,
        "ouatsu": 179.558,
        "saikou": 13.9,
        "heikin": 9.04,
        "boshuAvg30d": 31.0,
        "heikinAvg30d": 5.176
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 8,
        "ouatsu": 179.558,
        "saikou": 13.9,
        "heikin": 9.04,
        "boshuAvg30d": 29.9,
        "heikinAvg30d": 7.574
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 9,
        "ouatsu": 178.558,
        "saikou": 13.9,
        "heikin": 8.45,
        "boshuAvg30d": 30.6,
        "heikinAvg30d": 7.671
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 9,
        "ouatsu": 175.558,
        "saikou": 13.9,
        "heikin": 8.44,
        "boshuAvg30d": 30.6,
        "heikinAvg30d": 7.528
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 9,
        "ouatsu": 165.568,
        "saikou": 14.2,
        "heikin": 8.57,
        "boshuAvg30d": 30.6,
        "heikinAvg30d": 7.189
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 10,
        "ouatsu": 207.558,
        "saikou": 14.5,
        "heikin": 8.05,
        "boshuAvg30d": 31.3,
        "heikinAvg30d": 10.628
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 10,
        "ouatsu": 255.858,
        "saikou": 14.4,
        "heikin": 9.42,
        "boshuAvg30d": 31.3,
        "heikinAvg30d": 10.507
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 10,
        "ouatsu": 208.558,
        "saikou": 14.4,
        "heikin": 9.22,
        "boshuAvg30d": 31.0,
        "heikinAvg30d": 10.579
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 10,
        "ouatsu": 274.858,
        "saikou": 14.4,
        "heikin": 8.01,
        "boshuAvg30d": 31.3,
        "heikinAvg30d": 10.619
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 10,
        "ouatsu": 224.568,
        "saikou": 14.8,
        "heikin": 11.53,
        "boshuAvg30d": 31.0,
        "heikinAvg30d": 9.631
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 10,
        "ouatsu": 274.858,
        "saikou": 14.8,
        "heikin": 11.64,
        "boshuAvg30d": 31.0,
        "heikinAvg30d": 11.426
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 11,
        "ouatsu": 225.808,
        "saikou": 15,
        "heikin": 13.13,
        "boshuAvg30d": 31.7,
        "heikinAvg30d": 11.879
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 11,
        "ouatsu": 274.108,
        "saikou": 14.87,
        "heikin": 13.16,
        "boshuAvg30d": 32.0,
        "heikinAvg30d": 11.737
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 11,
        "ouatsu": 225.808,
        "saikou": 15,
        "heikin": 13.67,
        "boshuAvg30d": 32.3,
        "heikinAvg30d": 12.639
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 11,
        "ouatsu": 234.108,
        "saikou": 15,
        "heikin": 14.65,
        "boshuAvg30d": 32.3,
        "heikinAvg30d": 12.088
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 11,
        "ouatsu": 207.808,
        "saikou": 15,
        "heikin": 13.6,
        "boshuAvg30d": 32.3,
        "heikinAvg30d": 12.361
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 11,
        "ouatsu": 198.108,
        "saikou": 15,
        "heikin": 13.36,
        "boshuAvg30d": 32.3,
        "heikinAvg30d": 12.374
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 11,
        "ouatsu": 166.568,
        "saikou": 15,
        "heikin": 13.56,
        "boshuAvg30d": 32.6,
        "heikinAvg30d": 12.271
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 11,
        "ouatsu": 256.858,
        "saikou": 15,
        "heikin": 13.32,
        "boshuAvg30d": 32.6,
        "heikinAvg30d": 11.92
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 11,
        "ouatsu": 183.59,
        "saikou": 15,
        "heikin": 12.78,
        "boshuAvg30d": 32.6,
        "heikinAvg30d": 12.667
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 11,
        "ouatsu": 254.89,
        "saikou": 15,
        "heikin": 14.52,
        "boshuAvg30d": 32.6,
        "heikinAvg30d": 11.919
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 11,
        "ouatsu": 188.6,
        "saikou": 15,
        "heikin": 8.51,
        "boshuAvg30d": 32.6,
        "heikinAvg30d": 11.869
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 11,
        "ouatsu": 224.59,
        "saikou": 15,
        "heikin": 14.97,
        "boshuAvg30d": 32.6,
        "heikinAvg30d": 11.397
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 10,
        "ouatsu": 224.59,
        "saikou": 15,
        "heikin": 13.41,
        "boshuAvg30d": 31.0,
        "heikinAvg30d": 8.779
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 10,
        "ouatsu": 203.6,
        "saikou": 15,
        "heikin": 12.27,
        "boshuAvg30d": 31.0,
        "heikinAvg30d": 10.828
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 10,
        "ouatsu": 243.934,
        "saikou": 14,
        "heikin": 5.47,
        "boshuAvg30d": 31.0,
        "heikinAvg30d": 12.709
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 10,
        "ouatsu": 252.85,
        "saikou": 15,
        "heikin": 13.78,
        "boshuAvg30d": 31.0,
        "heikinAvg30d": 11.34
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 10,
        "ouatsu": 205.59,
        "saikou": 15,
        "heikin": 14.73,
        "boshuAvg30d": 31.0,
        "heikinAvg30d": 10.321
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 10,
        "ouatsu": 200.85,
        "saikou": 14.87,
        "heikin": 9.56,
        "boshuAvg30d": 31.0,
        "heikinAvg30d": 10.038
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 11,
        "ouatsu": 165.568,
        "saikou": 6.8,
        "heikin": 4.49,
        "boshuAvg30d": 31.7,
        "heikinAvg30d": 7.422
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 11,
        "ouatsu": 185.818,
        "saikou": 6.8,
        "heikin": 4.6,
        "boshuAvg30d": 32.0,
        "heikinAvg30d": 7.214
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 11,
        "ouatsu": 224.818,
        "saikou": 6.8,
        "heikin": 4.12,
        "boshuAvg30d": 32.3,
        "heikinAvg30d": 7.547
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 11,
        "ouatsu": 222.818,
        "saikou": 6.8,
        "heikin": 4.23,
        "boshuAvg30d": 32.6,
        "heikinAvg30d": 8.065
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 11,
        "ouatsu": 172.558,
        "saikou": 6.8,
        "heikin": 4.12,
        "boshuAvg30d": 32.3,
        "heikinAvg30d": 8.632
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 10,
        "ouatsu": 182.568,
        "saikou": 6.8,
        "heikin": 4.27,
        "boshuAvg30d": 31.6,
        "heikinAvg30d": 8.96
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 10,
        "ouatsu": 219.558,
        "saikou": 11.4,
        "heikin": 6.82,
        "boshuAvg30d": 31.6,
        "heikinAvg30d": 9.818
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 11,
        "ouatsu": 202.558,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 32.9,
        "heikinAvg30d": 9.57
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 11,
        "ouatsu": 241.558,
        "saikou": 11.4,
        "heikin": 1.5,
        "boshuAvg30d": 32.9,
        "heikinAvg30d": 9.211
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 11,
        "ouatsu": 242.558,
        "saikou": 1.57,
        "heikin": 0.69,
        "boshuAvg30d": 32.9,
        "heikinAvg30d": 8.576
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 11,
        "ouatsu": 227.558,
        "saikou": 1.55,
        "heikin": 0.68,
        "boshuAvg30d": 32.9,
        "heikinAvg30d": 8.602
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 11,
        "ouatsu": 239.558,
        "saikou": 1.57,
        "heikin": 0.72,
        "boshuAvg30d": 32.9,
        "heikinAvg30d": 8.594
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 195,
        "ouatsu": 44.57,
        "saikou": 15,
        "heikin": 4.52,
        "boshuAvg30d": 170.1,
        "heikinAvg30d": 5.252
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 195,
        "ouatsu": 44.57,
        "saikou": 15,
        "heikin": 4.57,
        "boshuAvg30d": 173.9,
        "heikinAvg30d": 6.247
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 195,
        "ouatsu": 44.57,
        "saikou": 15,
        "heikin": 4.53,
        "boshuAvg30d": 222.5,
        "heikinAvg30d": 5.769
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 195,
        "ouatsu": 44.57,
        "saikou": 15,
        "heikin": 4.63,
        "boshuAvg30d": 194.5,
        "heikinAvg30d": 5.725
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 195,
        "ouatsu": 44.57,
        "saikou": 15,
        "heikin": 4.63,
        "boshuAvg30d": 232.6,
        "heikinAvg30d": 5.953
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 195,
        "ouatsu": 44.57,
        "saikou": 15,
        "heikin": 4.45,
        "boshuAvg30d": 243.8,
        "heikinAvg30d": 5.711
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 193,
        "ouatsu": 59.07,
        "saikou": 15,
        "heikin": 6.31,
        "boshuAvg30d": 186.2,
        "heikinAvg30d": 6.555
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 194,
        "ouatsu": 59.07,
        "saikou": 15,
        "heikin": 6.29,
        "boshuAvg30d": 132.2,
        "heikinAvg30d": 6.652
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 194,
        "ouatsu": 59.07,
        "saikou": 15,
        "heikin": 6.32,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 6.72
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 194,
        "ouatsu": 59.07,
        "saikou": 15,
        "heikin": 6.25,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 6.754
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 194,
        "ouatsu": 59.07,
        "saikou": 15,
        "heikin": 6.25,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 7.161
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 194,
        "ouatsu": 59.07,
        "saikou": 15,
        "heikin": 6.3,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 7.129
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 204,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.54,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 6.845
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 208,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.58,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 6.859
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 213,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.81,
        "boshuAvg30d": 184.1,
        "heikinAvg30d": 7.464
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 216,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 6.09,
        "boshuAvg30d": 187.1,
        "heikinAvg30d": 7.653
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 216,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 6.08,
        "boshuAvg30d": 187.1,
        "heikinAvg30d": 7.734
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 216,
        "ouatsu": 47.07,
        "saikou": 15,
        "heikin": 6.96,
        "boshuAvg30d": 187.1,
        "heikinAvg30d": 7.945
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 146,
        "ouatsu": 81.07,
        "saikou": 15,
        "heikin": 5.59,
        "boshuAvg30d": 137.3,
        "heikinAvg30d": 8.308
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 148,
        "ouatsu": 81.07,
        "saikou": 15,
        "heikin": 5.68,
        "boshuAvg30d": 139.3,
        "heikinAvg30d": 8.832
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 151,
        "ouatsu": 81.07,
        "saikou": 15,
        "heikin": 5.71,
        "boshuAvg30d": 142.3,
        "heikinAvg30d": 8.949
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 152,
        "ouatsu": 81.07,
        "saikou": 15,
        "heikin": 5.71,
        "boshuAvg30d": 143.3,
        "heikinAvg30d": 9.225
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 152,
        "ouatsu": 81.07,
        "saikou": 15,
        "heikin": 5.66,
        "boshuAvg30d": 143.3,
        "heikinAvg30d": 9.269
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 152,
        "ouatsu": 81.07,
        "saikou": 15,
        "heikin": 5.69,
        "boshuAvg30d": 143.3,
        "heikinAvg30d": 9.316
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 151,
        "ouatsu": 93.07,
        "saikou": 15,
        "heikin": 6.16,
        "boshuAvg30d": 142.3,
        "heikinAvg30d": 9.972
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 151,
        "ouatsu": 93.07,
        "saikou": 15,
        "heikin": 6.34,
        "boshuAvg30d": 142.3,
        "heikinAvg30d": 9.963
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 151,
        "ouatsu": 93.07,
        "saikou": 15,
        "heikin": 5.9,
        "boshuAvg30d": 142.3,
        "heikinAvg30d": 9.728
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 149,
        "ouatsu": 81.07,
        "saikou": 15,
        "heikin": 5.64,
        "boshuAvg30d": 140.3,
        "heikinAvg30d": 9.611
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 146,
        "ouatsu": 81.07,
        "saikou": 15,
        "heikin": 5.78,
        "boshuAvg30d": 137.3,
        "heikinAvg30d": 9.331
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 143,
        "ouatsu": 69.07,
        "saikou": 15,
        "heikin": 5.64,
        "boshuAvg30d": 134.3,
        "heikinAvg30d": 9.155
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 213,
        "ouatsu": 69.07,
        "saikou": 15,
        "heikin": 5.54,
        "boshuAvg30d": 194.2,
        "heikinAvg30d": 8.63
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 213,
        "ouatsu": 69.07,
        "saikou": 15,
        "heikin": 5.39,
        "boshuAvg30d": 194.2,
        "heikinAvg30d": 8.357
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 213,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.21,
        "boshuAvg30d": 194.2,
        "heikinAvg30d": 7.085
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 211,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 4.98,
        "boshuAvg30d": 192.2,
        "heikinAvg30d": 6.166
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 209,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.78,
        "boshuAvg30d": 190.2,
        "heikinAvg30d": 5.89
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 206,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.77,
        "boshuAvg30d": 187.2,
        "heikinAvg30d": 5.86
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 205,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.78,
        "boshuAvg30d": 186.2,
        "heikinAvg30d": 5.974
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 205,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.78,
        "boshuAvg30d": 186.2,
        "heikinAvg30d": 6.04
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 205,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.78,
        "boshuAvg30d": 186.2,
        "heikinAvg30d": 6.108
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 204,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.78,
        "boshuAvg30d": 185.2,
        "heikinAvg30d": 5.945
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 204,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.78,
        "boshuAvg30d": 185.2,
        "heikinAvg30d": 6.036
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 204,
        "ouatsu": 71.07,
        "saikou": 15,
        "heikin": 5.84,
        "boshuAvg30d": 185.2,
        "heikinAvg30d": 6.27
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 115,
        "ouatsu": 59.07,
        "saikou": 15,
        "heikin": 6.25,
        "boshuAvg30d": 96.2,
        "heikinAvg30d": 6.408
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 115,
        "ouatsu": 59.07,
        "saikou": 15,
        "heikin": 6.45,
        "boshuAvg30d": 96.2,
        "heikinAvg30d": 6.4
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 115,
        "ouatsu": 59.07,
        "saikou": 15,
        "heikin": 6.44,
        "boshuAvg30d": 96.2,
        "heikinAvg30d": 6.542
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 115,
        "ouatsu": 57.17,
        "saikou": 12,
        "heikin": 6.17,
        "boshuAvg30d": 96.2,
        "heikinAvg30d": 6.392
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 113,
        "ouatsu": 57.17,
        "saikou": 12,
        "heikin": 6.16,
        "boshuAvg30d": 94.2,
        "heikinAvg30d": 6.384
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 114,
        "ouatsu": 46.5,
        "saikou": 12,
        "heikin": 6.48,
        "boshuAvg30d": 95.2,
        "heikinAvg30d": 6.297
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 548,
        "ouatsu": 317.383,
        "saikou": 15,
        "heikin": 2.05,
        "boshuAvg30d": 357.7,
        "heikinAvg30d": 5.726
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 548,
        "ouatsu": 317.383,
        "saikou": 15,
        "heikin": 2.29,
        "boshuAvg30d": 385.4,
        "heikinAvg30d": 6.14
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 548,
        "ouatsu": 322.783,
        "saikou": 15,
        "heikin": 2.52,
        "boshuAvg30d": 451.9,
        "heikinAvg30d": 7.088
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 548,
        "ouatsu": 326.714,
        "saikou": 15,
        "heikin": 2.69,
        "boshuAvg30d": 446.5,
        "heikinAvg30d": 7.708
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 546,
        "ouatsu": 322.678,
        "saikou": 15,
        "heikin": 2.44,
        "boshuAvg30d": 380.0,
        "heikinAvg30d": 7.529
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 546,
        "ouatsu": 298.129,
        "saikou": 15,
        "heikin": 2.58,
        "boshuAvg30d": 458.3,
        "heikinAvg30d": 7.186
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 544,
        "ouatsu": 281.529,
        "saikou": 15,
        "heikin": 3.16,
        "boshuAvg30d": 461.3,
        "heikinAvg30d": 6.358
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 545,
        "ouatsu": 279.609,
        "saikou": 15,
        "heikin": 3.1,
        "boshuAvg30d": 444.6,
        "heikinAvg30d": 6.518
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 546,
        "ouatsu": 277.086,
        "saikou": 15,
        "heikin": 3.09,
        "boshuAvg30d": 447.5,
        "heikinAvg30d": 3.479
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 546,
        "ouatsu": 281.33,
        "saikou": 15,
        "heikin": 3.14,
        "boshuAvg30d": 447.5,
        "heikinAvg30d": 3.455
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 546,
        "ouatsu": 283.528,
        "saikou": 15,
        "heikin": 3.25,
        "boshuAvg30d": 447.5,
        "heikinAvg30d": 3.679
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 546,
        "ouatsu": 279.819,
        "saikou": 15,
        "heikin": 3.61,
        "boshuAvg30d": 447.5,
        "heikinAvg30d": 3.805
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 567,
        "ouatsu": 298.131,
        "saikou": 15,
        "heikin": 3.72,
        "boshuAvg30d": 468.5,
        "heikinAvg30d": 4.942
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 575,
        "ouatsu": 315.321,
        "saikou": 15,
        "heikin": 4.04,
        "boshuAvg30d": 476.5,
        "heikinAvg30d": 4.212
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 580,
        "ouatsu": 350.295,
        "saikou": 15,
        "heikin": 3.89,
        "boshuAvg30d": 486.8,
        "heikinAvg30d": 4.543
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 585,
        "ouatsu": 349.667,
        "saikou": 15,
        "heikin": 4.09,
        "boshuAvg30d": 486.5,
        "heikinAvg30d": 4.951
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 585,
        "ouatsu": 354.573,
        "saikou": 15,
        "heikin": 4.02,
        "boshuAvg30d": 486.5,
        "heikinAvg30d": 4.476
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 585,
        "ouatsu": 371.748,
        "saikou": 15,
        "heikin": 4.24,
        "boshuAvg30d": 486.5,
        "heikinAvg30d": 4.818
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 630,
        "ouatsu": 341.484,
        "saikou": 15,
        "heikin": 3.88,
        "boshuAvg30d": 500.5,
        "heikinAvg30d": 4.758
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 630,
        "ouatsu": 337.44,
        "saikou": 15,
        "heikin": 5.21,
        "boshuAvg30d": 500.5,
        "heikinAvg30d": 4.5
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 630,
        "ouatsu": 354.97,
        "saikou": 15,
        "heikin": 5.13,
        "boshuAvg30d": 501.2,
        "heikinAvg30d": 4.206
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 629,
        "ouatsu": 358.26,
        "saikou": 15,
        "heikin": 3.88,
        "boshuAvg30d": 500.2,
        "heikinAvg30d": 4.109
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 626,
        "ouatsu": 460.437,
        "saikou": 15,
        "heikin": 3.7,
        "boshuAvg30d": 497.2,
        "heikinAvg30d": 3.678
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 626,
        "ouatsu": 409.111,
        "saikou": 15,
        "heikin": 3.48,
        "boshuAvg30d": 497.2,
        "heikinAvg30d": 3.625
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 624,
        "ouatsu": 491.692,
        "saikou": 15,
        "heikin": 3.49,
        "boshuAvg30d": 495.2,
        "heikinAvg30d": 3.579
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 624,
        "ouatsu": 473.249,
        "saikou": 15,
        "heikin": 3.37,
        "boshuAvg30d": 495.2,
        "heikinAvg30d": 3.564
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 624,
        "ouatsu": 442.552,
        "saikou": 15,
        "heikin": 3.39,
        "boshuAvg30d": 486.9,
        "heikinAvg30d": 3.445
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 624,
        "ouatsu": 443.313,
        "saikou": 15,
        "heikin": 3.28,
        "boshuAvg30d": 486.9,
        "heikinAvg30d": 3.335
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 624,
        "ouatsu": 456.744,
        "saikou": 15,
        "heikin": 3.3,
        "boshuAvg30d": 486.9,
        "heikinAvg30d": 3.654
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 624,
        "ouatsu": 366.377,
        "saikou": 15,
        "heikin": 3.54,
        "boshuAvg30d": 486.9,
        "heikinAvg30d": 3.36
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 622,
        "ouatsu": 366.007,
        "saikou": 15,
        "heikin": 3.44,
        "boshuAvg30d": 484.9,
        "heikinAvg30d": 3.479
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 623,
        "ouatsu": 423.456,
        "saikou": 15,
        "heikin": 3.06,
        "boshuAvg30d": 485.9,
        "heikinAvg30d": 4.737
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 623,
        "ouatsu": 418.795,
        "saikou": 15,
        "heikin": 3.27,
        "boshuAvg30d": 485.2,
        "heikinAvg30d": 4.141
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 624,
        "ouatsu": 332.609,
        "saikou": 15,
        "heikin": 3.38,
        "boshuAvg30d": 486.2,
        "heikinAvg30d": 5.108
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 624,
        "ouatsu": 466.188,
        "saikou": 15,
        "heikin": 3.02,
        "boshuAvg30d": 486.2,
        "heikinAvg30d": 4.03
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 624,
        "ouatsu": 408.661,
        "saikou": 15,
        "heikin": 3.39,
        "boshuAvg30d": 486.2,
        "heikinAvg30d": 4.495
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 568,
        "ouatsu": 437.362,
        "saikou": 15,
        "heikin": 3.22,
        "boshuAvg30d": 474.6,
        "heikinAvg30d": 3.812
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 568,
        "ouatsu": 479.362,
        "saikou": 15,
        "heikin": 3.04,
        "boshuAvg30d": 474.6,
        "heikinAvg30d": 4.167
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 568,
        "ouatsu": 457.47,
        "saikou": 15,
        "heikin": 3.56,
        "boshuAvg30d": 474.6,
        "heikinAvg30d": 4.196
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 567,
        "ouatsu": 463.82,
        "saikou": 15,
        "heikin": 3.83,
        "boshuAvg30d": 473.6,
        "heikinAvg30d": 4.155
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 566,
        "ouatsu": 349.163,
        "saikou": 15,
        "heikin": 3.31,
        "boshuAvg30d": 472.6,
        "heikinAvg30d": 4.934
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 566,
        "ouatsu": 414.995,
        "saikou": 15,
        "heikin": 2.88,
        "boshuAvg30d": 472.6,
        "heikinAvg30d": 4.493
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 565,
        "ouatsu": 382.802,
        "saikou": 15,
        "heikin": 2.79,
        "boshuAvg30d": 471.6,
        "heikinAvg30d": 5.517
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 565,
        "ouatsu": 367.802,
        "saikou": 15,
        "heikin": 2.8,
        "boshuAvg30d": 471.6,
        "heikinAvg30d": 4.725
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 565,
        "ouatsu": 387.125,
        "saikou": 15,
        "heikin": 2.81,
        "boshuAvg30d": 471.6,
        "heikinAvg30d": 5.312
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 564,
        "ouatsu": 351.354,
        "saikou": 15,
        "heikin": 3.14,
        "boshuAvg30d": 470.6,
        "heikinAvg30d": 4.883
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 562,
        "ouatsu": 349.364,
        "saikou": 15,
        "heikin": 3.07,
        "boshuAvg30d": 468.6,
        "heikinAvg30d": 4.836
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 561,
        "ouatsu": 353.839,
        "saikou": 15,
        "heikin": 2.9,
        "boshuAvg30d": 467.6,
        "heikinAvg30d": 3.654
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 56,
        "ouatsu": 272.89,
        "saikou": 14.9,
        "heikin": 1.88,
        "boshuAvg30d": 31.7,
        "heikinAvg30d": 3.192
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 56,
        "ouatsu": 290.728,
        "saikou": 14.9,
        "heikin": 2.54,
        "boshuAvg30d": 31.7,
        "heikinAvg30d": 3.871
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 56,
        "ouatsu": 284.229,
        "saikou": 14.9,
        "heikin": 2.73,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 5.81
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 56,
        "ouatsu": 311.038,
        "saikou": 14.9,
        "heikin": 2.26,
        "boshuAvg30d": 43.4,
        "heikinAvg30d": 9.624
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 56,
        "ouatsu": 253.068,
        "saikou": 14.9,
        "heikin": 2.8,
        "boshuAvg30d": 31.7,
        "heikinAvg30d": 7.552
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 55,
        "ouatsu": 308.471,
        "saikou": 14.9,
        "heikin": 2.61,
        "boshuAvg30d": 44.2,
        "heikinAvg30d": 6.377
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 54,
        "ouatsu": 314.894,
        "saikou": 14.9,
        "heikin": 2.43,
        "boshuAvg30d": 55.3,
        "heikinAvg30d": 4.303
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 54,
        "ouatsu": 314.894,
        "saikou": 14.9,
        "heikin": 2.4,
        "boshuAvg30d": 30.6,
        "heikinAvg30d": 4.137
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 54,
        "ouatsu": 306.893,
        "saikou": 14.9,
        "heikin": 2.34,
        "boshuAvg30d": 54.0,
        "heikinAvg30d": 1.724
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 54,
        "ouatsu": 306.893,
        "saikou": 14.9,
        "heikin": 2.43,
        "boshuAvg30d": 54.0,
        "heikinAvg30d": 1.952
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 54,
        "ouatsu": 316.884,
        "saikou": 14.9,
        "heikin": 2.31,
        "boshuAvg30d": 54.0,
        "heikinAvg30d": 2.174
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 54,
        "ouatsu": 301.028,
        "saikou": 14.9,
        "heikin": 2.4,
        "boshuAvg30d": 54.0,
        "heikinAvg30d": 2.434
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 66,
        "ouatsu": 326.378,
        "saikou": 14.9,
        "heikin": 2.53,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 3.338
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 70,
        "ouatsu": 295.386,
        "saikou": 14.9,
        "heikin": 2.79,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 4.057
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 73,
        "ouatsu": 284.882,
        "saikou": 14.9,
        "heikin": 2.55,
        "boshuAvg30d": 73.0,
        "heikinAvg30d": 3.705
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 76,
        "ouatsu": 255.67,
        "saikou": 14.9,
        "heikin": 2.86,
        "boshuAvg30d": 76.0,
        "heikinAvg30d": 4.034
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 76,
        "ouatsu": 99.794,
        "saikou": 15,
        "heikin": 4.3,
        "boshuAvg30d": 76.0,
        "heikinAvg30d": 4.081
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 76,
        "ouatsu": 21.718,
        "saikou": 15,
        "heikin": 14.91,
        "boshuAvg30d": 76.0,
        "heikinAvg30d": 4.852
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 79,
        "ouatsu": 42.801,
        "saikou": 15,
        "heikin": 8.71,
        "boshuAvg30d": 79.0,
        "heikinAvg30d": 5.223
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 79,
        "ouatsu": 97.083,
        "saikou": 15,
        "heikin": 5.75,
        "boshuAvg30d": 79.0,
        "heikinAvg30d": 5.388
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 79,
        "ouatsu": 161.059,
        "saikou": 15,
        "heikin": 3.86,
        "boshuAvg30d": 79.0,
        "heikinAvg30d": 5.394
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 78,
        "ouatsu": 91.702,
        "saikou": 15,
        "heikin": 6.1,
        "boshuAvg30d": 78.0,
        "heikinAvg30d": 6.324
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 77,
        "ouatsu": 74.637,
        "saikou": 15,
        "heikin": 5.39,
        "boshuAvg30d": 77.0,
        "heikinAvg30d": 5.595
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 76,
        "ouatsu": 168.498,
        "saikou": 15,
        "heikin": 2.69,
        "boshuAvg30d": 76.0,
        "heikinAvg30d": 5.375
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 73,
        "ouatsu": 231.28,
        "saikou": 15,
        "heikin": 1.93,
        "boshuAvg30d": 73.0,
        "heikinAvg30d": 6.519
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 73,
        "ouatsu": 250.197,
        "saikou": 15,
        "heikin": 1.95,
        "boshuAvg30d": 73.0,
        "heikinAvg30d": 6.069
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 73,
        "ouatsu": 303.197,
        "saikou": 15,
        "heikin": 1.51,
        "boshuAvg30d": 73.0,
        "heikinAvg30d": 6.284
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 73,
        "ouatsu": 74.637,
        "saikou": 15,
        "heikin": 5.03,
        "boshuAvg30d": 73.0,
        "heikinAvg30d": 6.449
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 72,
        "ouatsu": 128.054,
        "saikou": 15,
        "heikin": 3.06,
        "boshuAvg30d": 72.0,
        "heikinAvg30d": 6.728
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 72,
        "ouatsu": 311.891,
        "saikou": 15,
        "heikin": 2.41,
        "boshuAvg30d": 72.0,
        "heikinAvg30d": 6.278
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 70,
        "ouatsu": 276.584,
        "saikou": 15,
        "heikin": 2.56,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.968
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 70,
        "ouatsu": 251.999,
        "saikou": 15,
        "heikin": 3.69,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.028
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 70,
        "ouatsu": 23.713,
        "saikou": 15,
        "heikin": 14.88,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.348
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 70,
        "ouatsu": 41.789,
        "saikou": 15,
        "heikin": 9.15,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.367
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 70,
        "ouatsu": 83.955,
        "saikou": 15,
        "heikin": 4.99,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.274
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 70,
        "ouatsu": 103.769,
        "saikou": 15,
        "heikin": 3.52,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.388
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 164.321,
        "saikou": 15,
        "heikin": 2.4,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.741
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 183.238,
        "saikou": 15,
        "heikin": 2.32,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 4.874
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 52.094,
        "saikou": 15,
        "heikin": 6.47,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 3.758
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 70,
        "ouatsu": 60.877,
        "saikou": 15,
        "heikin": 6.09,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 4.183
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 70,
        "ouatsu": 81.96,
        "saikou": 14.98,
        "heikin": 4.52,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 4.182
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 70,
        "ouatsu": 114.719,
        "saikou": 14.98,
        "heikin": 3.6,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 3.738
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 69,
        "ouatsu": 58.887,
        "saikou": 14.9,
        "heikin": 5.8,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.058
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 69,
        "ouatsu": 35.728,
        "saikou": 15,
        "heikin": 9.22,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.106
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 69,
        "ouatsu": 113.787,
        "saikou": 14.9,
        "heikin": 4.32,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.052
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 67,
        "ouatsu": 224.648,
        "saikou": 14.9,
        "heikin": 2.57,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 3.418
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 162.331,
        "saikou": 15,
        "heikin": 3.71,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 4.011
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 63,
        "ouatsu": 179.388,
        "saikou": 14.9,
        "heikin": 3.08,
        "boshuAvg30d": 63.0,
        "heikinAvg30d": 3.077
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 59,
        "ouatsu": 79,
        "saikou": 0.38,
        "heikin": 0.37,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 1.161
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 59,
        "ouatsu": 79,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 1.252
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 59,
        "ouatsu": 112,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 75.9,
        "heikinAvg30d": 1.369
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 59,
        "ouatsu": 112,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 75.9,
        "heikinAvg30d": 1.23
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 58,
        "ouatsu": 112,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 74.5,
        "heikinAvg30d": 0.999
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 59,
        "ouatsu": 79,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 77.6,
        "heikinAvg30d": 1.398
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 58,
        "ouatsu": 19,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 78.4,
        "heikinAvg30d": 1.279
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 58,
        "ouatsu": 19,
        "saikou": 1.13,
        "heikin": 1.13,
        "boshuAvg30d": 74.5,
        "heikinAvg30d": 1.266
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 58,
        "ouatsu": 19,
        "saikou": 1.13,
        "heikin": 1.13,
        "boshuAvg30d": 58.0,
        "heikinAvg30d": 1.894
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 58,
        "ouatsu": 19,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 58.0,
        "heikinAvg30d": 1.629
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 58,
        "ouatsu": 19,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 58.0,
        "heikinAvg30d": 2.0
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 58,
        "ouatsu": 47.432,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 58.0,
        "heikinAvg30d": 1.552
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 61,
        "ouatsu": 19,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 1.896
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 62,
        "ouatsu": 19,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 62.0,
        "heikinAvg30d": 2.351
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 64,
        "ouatsu": 6.754,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 2.095
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 64,
        "ouatsu": 9.198,
        "saikou": 0.67,
        "heikin": 0.67,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 2.089
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 14.35,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 1.708
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 19,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 1.811
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 66,
        "ouatsu": 10.77,
        "saikou": 3.7,
        "heikin": 3.7,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 2.41
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 65,
        "ouatsu": 19,
        "saikou": 2.49,
        "heikin": 2.49,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 1.626
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 66,
        "ouatsu": 79,
        "saikou": 3.57,
        "heikin": 3.37,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 1.029
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 66,
        "ouatsu": 95.75,
        "saikou": 6.96,
        "heikin": 6.69,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 0.813
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 66,
        "ouatsu": 112,
        "saikou": 4.15,
        "heikin": 3.92,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 0.589
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 66,
        "ouatsu": 112,
        "saikou": 4.73,
        "heikin": 4.5,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 0.739
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 66,
        "ouatsu": 112,
        "saikou": 3.44,
        "heikin": 3.23,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 0.404
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 66,
        "ouatsu": 112,
        "saikou": 3.44,
        "heikin": 3.23,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 0.562
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 67,
        "ouatsu": 112,
        "saikou": 3.44,
        "heikin": 3.23,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 0.798
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 67,
        "ouatsu": 112,
        "saikou": 4.64,
        "heikin": 4.42,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 0.78
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 67,
        "ouatsu": 103.114,
        "saikou": 3.69,
        "heikin": 3.46,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 0.884
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 67,
        "ouatsu": 98.148,
        "saikou": 5.38,
        "heikin": 5.14,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 0.935
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 67,
        "ouatsu": 91.646,
        "saikou": 3.96,
        "heikin": 3.7,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 0.876
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 67,
        "ouatsu": 89.122,
        "saikou": 4.84,
        "heikin": 4.57,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 1.149
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 67,
        "ouatsu": 52.256,
        "saikou": 3.32,
        "heikin": 3.01,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 1.185
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 67,
        "ouatsu": 19,
        "saikou": 2.49,
        "heikin": 2.49,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 1.729
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 67,
        "ouatsu": 19,
        "saikou": 1.76,
        "heikin": 1.76,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 1.663
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 67,
        "ouatsu": 12.666,
        "saikou": 2.49,
        "heikin": 2.49,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 2.501
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 68,
        "ouatsu": 7.06,
        "saikou": 2.49,
        "heikin": 2.49,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 3.097
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 68,
        "ouatsu": 12.052,
        "saikou": 2.49,
        "heikin": 2.49,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 3.248
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 68,
        "ouatsu": 19,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 3.031
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 67,
        "ouatsu": 12.534,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 2.839
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 65,
        "ouatsu": 9.776,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 2.932
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 64,
        "ouatsu": 5.522,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 2.968
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 64,
        "ouatsu": 5.748,
        "saikou": 2.37,
        "heikin": 2.37,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 2.673
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 64,
        "ouatsu": 19,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 2.151
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 64,
        "ouatsu": 19,
        "saikou": 1.47,
        "heikin": 1.47,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 2.293
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 63,
        "ouatsu": 19,
        "saikou": 1.47,
        "heikin": 1.47,
        "boshuAvg30d": 63.0,
        "heikinAvg30d": 1.609
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 63,
        "ouatsu": 46.962,
        "saikou": 2.38,
        "heikin": 2.01,
        "boshuAvg30d": 63.0,
        "heikinAvg30d": 1.812
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 62,
        "ouatsu": 112,
        "saikou": 0.36,
        "heikin": 0.36,
        "boshuAvg30d": 62.0,
        "heikinAvg30d": 0.894
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 264,
        "ouatsu": 134.886,
        "saikou": 15,
        "heikin": 2.91,
        "boshuAvg30d": 259.3,
        "heikinAvg30d": 2.397
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 264,
        "ouatsu": 86.992,
        "saikou": 15,
        "heikin": 4.33,
        "boshuAvg30d": 271.9,
        "heikinAvg30d": 2.443
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 264,
        "ouatsu": 78.419,
        "saikou": 15,
        "heikin": 4.22,
        "boshuAvg30d": 302.2,
        "heikinAvg30d": 2.85
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 264,
        "ouatsu": 78.419,
        "saikou": 15,
        "heikin": 4.13,
        "boshuAvg30d": 311.1,
        "heikinAvg30d": 2.479
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 263,
        "ouatsu": 74.551,
        "saikou": 15,
        "heikin": 3.76,
        "boshuAvg30d": 286.7,
        "heikinAvg30d": 2.376
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 263,
        "ouatsu": 76.421,
        "saikou": 15,
        "heikin": 4,
        "boshuAvg30d": 307.0,
        "heikinAvg30d": 2.65
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 262,
        "ouatsu": 80.527,
        "saikou": 15,
        "heikin": 5.14,
        "boshuAvg30d": 302.1,
        "heikinAvg30d": 3.459
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 263,
        "ouatsu": 78.037,
        "saikou": 14.9,
        "heikin": 4.44,
        "boshuAvg30d": 287.2,
        "heikinAvg30d": 3.269
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 263,
        "ouatsu": 76.097,
        "saikou": 14.9,
        "heikin": 4.46,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 3.538
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 263,
        "ouatsu": 77.947,
        "saikou": 14.9,
        "heikin": 4.36,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 3.776
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 263,
        "ouatsu": 124,
        "saikou": 15,
        "heikin": 3.19,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 4.394
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 263,
        "ouatsu": 82.377,
        "saikou": 15,
        "heikin": 5.09,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 4.302
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 276,
        "ouatsu": 82.377,
        "saikou": 15,
        "heikin": 5.13,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 5.425
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 281,
        "ouatsu": 236.993,
        "saikou": 15,
        "heikin": 4.63,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 5.857
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 285,
        "ouatsu": 256.608,
        "saikou": 15,
        "heikin": 4.56,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 6.277
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 288,
        "ouatsu": 148.502,
        "saikou": 15,
        "heikin": 5.12,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 5.848
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 288,
        "ouatsu": 93.357,
        "saikou": 15,
        "heikin": 4.28,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.845
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 288,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.94,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 4.614
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 284,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.94,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 5.242
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 284,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.94,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 4.515
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 284,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 7.03,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 4.007
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 284,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 7.03,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 3.82
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 281,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 7.03,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 2.992
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 281,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 7.03,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 2.963
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 279,
        "ouatsu": 158.341,
        "saikou": 15,
        "heikin": 3.73,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 2.997
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 279,
        "ouatsu": 182.289,
        "saikou": 15,
        "heikin": 3.29,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 2.996
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 279,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 7.03,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 3.444
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 279,
        "ouatsu": 158.341,
        "saikou": 15,
        "heikin": 3.73,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 3.587
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 279,
        "ouatsu": 138.726,
        "saikou": 15,
        "heikin": 4.2,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 3.882
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 279,
        "ouatsu": 99.502,
        "saikou": 15,
        "heikin": 5.72,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 3.999
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 283,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 7.03,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 4.574
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 283,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 6.27,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 5.38
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 283,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.94,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 5.309
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 283,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.93,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 5.242
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 212,
        "ouatsu": 158.341,
        "saikou": 15,
        "heikin": 2.67,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 4.626
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 212,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.94,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 5.194
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 206,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.94,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 5.017
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 206,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.94,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 4.924
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 206,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.94,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 4.971
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 206,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.94,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 4.758
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 205,
        "ouatsu": 79.887,
        "saikou": 15,
        "heikin": 4.93,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 4.944
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 206,
        "ouatsu": 125.457,
        "saikou": 15,
        "heikin": 3.27,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 4.77
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 205,
        "ouatsu": 138.726,
        "saikou": 15,
        "heikin": 2.99,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 4.53
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 206,
        "ouatsu": 171.834,
        "saikou": 15,
        "heikin": 2.49,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 4.133
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 206,
        "ouatsu": 186.613,
        "saikou": 15,
        "heikin": 2.3,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 4.415
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 205,
        "ouatsu": 162.674,
        "saikou": 14.9,
        "heikin": 2.28,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 2.888
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 204,
        "ouatsu": 186.613,
        "saikou": 15,
        "heikin": 2.32,
        "boshuAvg30d": 274.0,
        "heikinAvg30d": 3.95
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 202,
        "ouatsu": 33.672,
        "saikou": 15,
        "heikin": 9.98,
        "boshuAvg30d": 272.0,
        "heikinAvg30d": 5.739
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 144,
        "ouatsu": 58.233,
        "saikou": 10.37,
        "heikin": 0.67,
        "boshuAvg30d": 170.9,
        "heikinAvg30d": 2.515
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 144,
        "ouatsu": 58.233,
        "saikou": 14.99,
        "heikin": 0.92,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 3.412
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 144,
        "ouatsu": 58.233,
        "saikou": 14.99,
        "heikin": 0.89,
        "boshuAvg30d": 171.7,
        "heikinAvg30d": 3.56
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 144,
        "ouatsu": 58.233,
        "saikou": 4.81,
        "heikin": 0.5,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 3.386
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 144,
        "ouatsu": 56.433,
        "saikou": 14.99,
        "heikin": 0.62,
        "boshuAvg30d": 172.2,
        "heikinAvg30d": 3.386
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 144,
        "ouatsu": 56.352,
        "saikou": 14.99,
        "heikin": 0.62,
        "boshuAvg30d": 170.9,
        "heikinAvg30d": 4.136
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 143,
        "ouatsu": 11.711,
        "saikou": 15,
        "heikin": 13.17,
        "boshuAvg30d": 174.6,
        "heikinAvg30d": 5.198
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 143,
        "ouatsu": 11.711,
        "saikou": 15,
        "heikin": 12.38,
        "boshuAvg30d": 176.4,
        "heikinAvg30d": 4.725
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 143,
        "ouatsu": 11.711,
        "saikou": 15,
        "heikin": 12.37,
        "boshuAvg30d": 143.0,
        "heikinAvg30d": 6.137
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 143,
        "ouatsu": 11.711,
        "saikou": 15,
        "heikin": 12.38,
        "boshuAvg30d": 143.0,
        "heikinAvg30d": 6.665
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 143,
        "ouatsu": 11.711,
        "saikou": 15,
        "heikin": 12.43,
        "boshuAvg30d": 143.0,
        "heikinAvg30d": 5.833
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 143,
        "ouatsu": 11.711,
        "saikou": 15,
        "heikin": 13.17,
        "boshuAvg30d": 143.0,
        "heikinAvg30d": 6.567
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 147,
        "ouatsu": 10.711,
        "saikou": 15,
        "heikin": 13,
        "boshuAvg30d": 147.0,
        "heikinAvg30d": 6.526
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 148,
        "ouatsu": 10.711,
        "saikou": 15,
        "heikin": 13,
        "boshuAvg30d": 148.0,
        "heikinAvg30d": 6.315
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 149,
        "ouatsu": 10.711,
        "saikou": 15,
        "heikin": 13,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 6.45
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 150,
        "ouatsu": 23.438,
        "saikou": 15,
        "heikin": 6.13,
        "boshuAvg30d": 150.0,
        "heikinAvg30d": 6.478
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 150,
        "ouatsu": 186.853,
        "saikou": 15,
        "heikin": 1.94,
        "boshuAvg30d": 150.0,
        "heikinAvg30d": 5.158
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 150,
        "ouatsu": 186.853,
        "saikou": 15,
        "heikin": 1.94,
        "boshuAvg30d": 150.0,
        "heikinAvg30d": 5.347
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 152,
        "ouatsu": 33.922,
        "saikou": 15,
        "heikin": 7.68,
        "boshuAvg30d": 152.0,
        "heikinAvg30d": 5.175
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 152,
        "ouatsu": 108.45,
        "saikou": 15,
        "heikin": 5.82,
        "boshuAvg30d": 152.0,
        "heikinAvg30d": 4.838
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 153,
        "ouatsu": 106.482,
        "saikou": 15,
        "heikin": 5.47,
        "boshuAvg30d": 153.0,
        "heikinAvg30d": 3.66
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 153,
        "ouatsu": 89.488,
        "saikou": 15,
        "heikin": 3.79,
        "boshuAvg30d": 153.0,
        "heikinAvg30d": 3.546
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 153,
        "ouatsu": 64.176,
        "saikou": 15,
        "heikin": 2.12,
        "boshuAvg30d": 153.0,
        "heikinAvg30d": 3.369
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 153,
        "ouatsu": 64.176,
        "saikou": 15,
        "heikin": 2.12,
        "boshuAvg30d": 153.0,
        "heikinAvg30d": 3.108
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 151,
        "ouatsu": 64.176,
        "saikou": 15,
        "heikin": 2.12,
        "boshuAvg30d": 151.0,
        "heikinAvg30d": 3.165
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 151,
        "ouatsu": 260.239,
        "saikou": 15,
        "heikin": 1.85,
        "boshuAvg30d": 151.0,
        "heikinAvg30d": 3.174
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 151,
        "ouatsu": 161.915,
        "saikou": 15,
        "heikin": 3.47,
        "boshuAvg30d": 151.0,
        "heikinAvg30d": 3.503
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 150,
        "ouatsu": 158.775,
        "saikou": 15,
        "heikin": 3.7,
        "boshuAvg30d": 150.0,
        "heikinAvg30d": 3.609
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 150,
        "ouatsu": 213.793,
        "saikou": 15,
        "heikin": 4.21,
        "boshuAvg30d": 150.0,
        "heikinAvg30d": 3.641
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 150,
        "ouatsu": 282.58,
        "saikou": 19.12,
        "heikin": 7.97,
        "boshuAvg30d": 150.0,
        "heikinAvg30d": 3.275
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 149,
        "ouatsu": 201.52,
        "saikou": 19.18,
        "heikin": 8.52,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 3.3
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 149,
        "ouatsu": 247.82,
        "saikou": 12.79,
        "heikin": 3.89,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 3.382
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 149,
        "ouatsu": 107.353,
        "saikou": 15.36,
        "heikin": 11.46,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 4.067
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 149,
        "ouatsu": 77.453,
        "saikou": 19.32,
        "heikin": 17.21,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 4.926
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 149,
        "ouatsu": 103.954,
        "saikou": 19.34,
        "heikin": 18.3,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 5.481
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 149,
        "ouatsu": 185.643,
        "saikou": 18.12,
        "heikin": 7.84,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 6.711
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 149,
        "ouatsu": 181.765,
        "saikou": 18.12,
        "heikin": 7.59,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 6.398
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 149,
        "ouatsu": 181.765,
        "saikou": 17.88,
        "heikin": 7.5,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 6.314
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 149,
        "ouatsu": 182.765,
        "saikou": 18.24,
        "heikin": 7.63,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 6.495
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 149,
        "ouatsu": 182.765,
        "saikou": 17.88,
        "heikin": 7.5,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 6.709
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 149,
        "ouatsu": 83.504,
        "saikou": 18.17,
        "heikin": 16.76,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 6.492
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 149,
        "ouatsu": 182.765,
        "saikou": 18.58,
        "heikin": 7.76,
        "boshuAvg30d": 149.0,
        "heikinAvg30d": 7.515
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 147,
        "ouatsu": 182.765,
        "saikou": 18.33,
        "heikin": 7.65,
        "boshuAvg30d": 147.0,
        "heikinAvg30d": 6.728
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 147,
        "ouatsu": 67.916,
        "saikou": 18.06,
        "heikin": 15.21,
        "boshuAvg30d": 147.0,
        "heikinAvg30d": 5.56
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 147,
        "ouatsu": 67.916,
        "saikou": 18.11,
        "heikin": 15.27,
        "boshuAvg30d": 147.0,
        "heikinAvg30d": 4.681
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 147,
        "ouatsu": 90.63,
        "saikou": 14.5,
        "heikin": 1.32,
        "boshuAvg30d": 147.0,
        "heikinAvg30d": 4.952
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 146,
        "ouatsu": 65.176,
        "saikou": 15,
        "heikin": 2.32,
        "boshuAvg30d": 146.0,
        "heikinAvg30d": 5.156
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 146,
        "ouatsu": 63.376,
        "saikou": 15,
        "heikin": 2.09,
        "boshuAvg30d": 146.0,
        "heikinAvg30d": 5.612
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 40,
        "ouatsu": 101.543,
        "saikou": 0.38,
        "heikin": 0.36,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.505
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 40,
        "ouatsu": 101.543,
        "saikou": 0.5,
        "heikin": 0.37,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 2.567
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 40,
        "ouatsu": 101.543,
        "saikou": 0.5,
        "heikin": 0.37,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 4.985
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 40,
        "ouatsu": 94.543,
        "saikou": 4.77,
        "heikin": 0.67,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 6.139
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 40,
        "ouatsu": 101.543,
        "saikou": 0.75,
        "heikin": 0.39,
        "boshuAvg30d": 56.9,
        "heikinAvg30d": 6.113
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 40,
        "ouatsu": 101.543,
        "saikou": 0.88,
        "heikin": 0.41,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.003
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 40,
        "ouatsu": 91.543,
        "saikou": 4.77,
        "heikin": 1.1,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 3.803
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 40,
        "ouatsu": 101.543,
        "saikou": 0.46,
        "heikin": 0.38,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 1.72
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 40,
        "ouatsu": 100.543,
        "saikou": 0.36,
        "heikin": 0.35,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 1.344
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 40,
        "ouatsu": 100.543,
        "saikou": 0.36,
        "heikin": 0.35,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 1.372
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 40,
        "ouatsu": 100.543,
        "saikou": 0.36,
        "heikin": 0.35,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 1.238
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 40,
        "ouatsu": 101.543,
        "saikou": 0.4,
        "heikin": 0.36,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 1.138
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 43,
        "ouatsu": 83.543,
        "saikou": 7.16,
        "heikin": 2.75,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 4.273
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 44,
        "ouatsu": 91.543,
        "saikou": 4.77,
        "heikin": 2.24,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 4.564
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 45,
        "ouatsu": 91.543,
        "saikou": 4.77,
        "heikin": 2.63,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 3.93
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 46,
        "ouatsu": 91.543,
        "saikou": 4.77,
        "heikin": 3.21,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 3.479
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 46,
        "ouatsu": 91.543,
        "saikou": 5,
        "heikin": 4.31,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 3.334
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 46,
        "ouatsu": 82.543,
        "saikou": 5,
        "heikin": 4.19,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 3.408
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 47,
        "ouatsu": 82.543,
        "saikou": 8.39,
        "heikin": 4.46,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 3.351
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 48,
        "ouatsu": 91.543,
        "saikou": 4.77,
        "heikin": 2.19,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 3.137
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 49,
        "ouatsu": 83.543,
        "saikou": 7.16,
        "heikin": 2.78,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 3.408
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 49,
        "ouatsu": 75.543,
        "saikou": 7.16,
        "heikin": 3.96,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 3.615
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 49,
        "ouatsu": 64,
        "saikou": 7.16,
        "heikin": 4.49,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 3.615
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 49,
        "ouatsu": 54,
        "saikou": 15,
        "heikin": 6.26,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 3.79
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 50,
        "ouatsu": 59,
        "saikou": 7.16,
        "heikin": 4.47,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 3.628
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 50,
        "ouatsu": 30,
        "saikou": 15,
        "heikin": 5.97,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 3.524
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 50,
        "ouatsu": 36.543,
        "saikou": 7.16,
        "heikin": 4.11,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 3.615
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 49,
        "ouatsu": 70.543,
        "saikou": 7.16,
        "heikin": 4.32,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 3.353
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 70.543,
        "saikou": 7.16,
        "heikin": 4.32,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 3.318
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 48,
        "ouatsu": 70.543,
        "saikou": 7.16,
        "heikin": 4.33,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 3.254
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 45,
        "ouatsu": 72.543,
        "saikou": 7.16,
        "heikin": 3.95,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 3.409
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 45,
        "ouatsu": 80.543,
        "saikou": 7.16,
        "heikin": 2.92,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 3.631
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 45,
        "ouatsu": 91.543,
        "saikou": 4.77,
        "heikin": 2,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 3.677
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 83.543,
        "saikou": 7.16,
        "heikin": 2.92,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 3.501
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 44,
        "ouatsu": 91.543,
        "saikou": 4.77,
        "heikin": 1.84,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 3.306
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 43,
        "ouatsu": 91.543,
        "saikou": 4.77,
        "heikin": 2.3,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 4.094
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 41,
        "ouatsu": 69.543,
        "saikou": 4.77,
        "heikin": 2.02,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 4.393
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 41,
        "ouatsu": 73.543,
        "saikou": 4.77,
        "heikin": 2.03,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 5.003
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 41,
        "ouatsu": 77.543,
        "saikou": 4,
        "heikin": 1.23,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 4.907
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 41,
        "ouatsu": 91.543,
        "saikou": 4.77,
        "heikin": 1.61,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 4.694
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 41,
        "ouatsu": 83.543,
        "saikou": 4.77,
        "heikin": 2.02,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 4.939
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 41,
        "ouatsu": 83.543,
        "saikou": 4.77,
        "heikin": 2.02,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 4.774
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 41,
        "ouatsu": 102.543,
        "saikou": 0.44,
        "heikin": 0.37,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 1.104
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 41,
        "ouatsu": 102.543,
        "saikou": 4,
        "heikin": 0.61,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 1.315
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 41,
        "ouatsu": 102.543,
        "saikou": 4,
        "heikin": 0.61,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 1.472
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 102.543,
        "saikou": 4,
        "heikin": 1.08,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 1.522
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 41,
        "ouatsu": 102.543,
        "saikou": 4,
        "heikin": 1.08,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 1.415
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 41,
        "ouatsu": 102.543,
        "saikou": 4,
        "heikin": 0.66,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 1.273
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 161,
        "ouatsu": 203.241,
        "saikou": 3.43,
        "heikin": 3.26,
        "boshuAvg30d": 188.7,
        "heikinAvg30d": 3.757
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 161,
        "ouatsu": 170.241,
        "saikou": 1.68,
        "heikin": 1.47,
        "boshuAvg30d": 192.2,
        "heikinAvg30d": 3.418
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 161,
        "ouatsu": 170.241,
        "saikou": 13,
        "heikin": 1.83,
        "boshuAvg30d": 203.5,
        "heikinAvg30d": 5.037
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 161,
        "ouatsu": 172.239,
        "saikou": 13,
        "heikin": 2.19,
        "boshuAvg30d": 213.0,
        "heikinAvg30d": 7.862
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 161,
        "ouatsu": 172.239,
        "saikou": 13,
        "heikin": 1.86,
        "boshuAvg30d": 206.1,
        "heikinAvg30d": 7.9
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 172.239,
        "saikou": 2.81,
        "heikin": 2.6,
        "boshuAvg30d": 210.0,
        "heikinAvg30d": 5.878
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 161,
        "ouatsu": 206.784,
        "saikou": 3.62,
        "heikin": 3.45,
        "boshuAvg30d": 176.6,
        "heikinAvg30d": 3.831
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 161,
        "ouatsu": 206.784,
        "saikou": 3.62,
        "heikin": 3.45,
        "boshuAvg30d": 195.2,
        "heikinAvg30d": 4.088
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 161,
        "ouatsu": 206.784,
        "saikou": 3.62,
        "heikin": 3.45,
        "boshuAvg30d": 161.0,
        "heikinAvg30d": 4.711
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 161,
        "ouatsu": 206.784,
        "saikou": 3.62,
        "heikin": 3.45,
        "boshuAvg30d": 161.0,
        "heikinAvg30d": 4.818
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 161,
        "ouatsu": 206.784,
        "saikou": 3.94,
        "heikin": 3.77,
        "boshuAvg30d": 161.0,
        "heikinAvg30d": 5.0
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 161,
        "ouatsu": 173.784,
        "saikou": 15,
        "heikin": 3.59,
        "boshuAvg30d": 161.0,
        "heikinAvg30d": 4.985
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 180.724,
        "saikou": 15,
        "heikin": 4.4,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 5.596
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 209.724,
        "saikou": 3.99,
        "heikin": 3.72,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.446
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 209.724,
        "saikou": 4.34,
        "heikin": 4.07,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.309
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 209.724,
        "saikou": 4.34,
        "heikin": 4.11,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 3.895
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 209.724,
        "saikou": 14.97,
        "heikin": 4.45,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.437
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 207.736,
        "saikou": 15,
        "heikin": 4.69,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.043
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 175,
        "ouatsu": 194.364,
        "saikou": 15,
        "heikin": 5.85,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 5.031
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 176,
        "ouatsu": 195.364,
        "saikou": 15,
        "heikin": 5.7,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 4.787
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 177,
        "ouatsu": 133.864,
        "saikou": 15,
        "heikin": 6.61,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 5.503
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 178,
        "ouatsu": 183.864,
        "saikou": 15,
        "heikin": 6.83,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 5.819
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 178,
        "ouatsu": 233.864,
        "saikou": 6.11,
        "heikin": 5.56,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 6.438
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 177,
        "ouatsu": 197.036,
        "saikou": 6.31,
        "heikin": 5.99,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 6.514
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 177,
        "ouatsu": 197.036,
        "saikou": 3.71,
        "heikin": 3.39,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 6.466
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 177,
        "ouatsu": 197.036,
        "saikou": 3.44,
        "heikin": 3.14,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 6.545
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 177,
        "ouatsu": 200.864,
        "saikou": 6.07,
        "heikin": 5.75,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 6.202
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 177,
        "ouatsu": 200.864,
        "saikou": 6.36,
        "heikin": 6.04,
        "boshuAvg30d": 177.0,
        "heikinAvg30d": 4.867
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 176,
        "ouatsu": 233.864,
        "saikou": 6.11,
        "heikin": 5.56,
        "boshuAvg30d": 176.0,
        "heikinAvg30d": 5.453
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 174,
        "ouatsu": 183.864,
        "saikou": 6.5,
        "heikin": 5.78,
        "boshuAvg30d": 174.0,
        "heikinAvg30d": 5.579
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 170,
        "ouatsu": 167.864,
        "saikou": 13,
        "heikin": 5.4,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.503
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 170,
        "ouatsu": 167.864,
        "saikou": 14.95,
        "heikin": 6.31,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 5.616
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 170,
        "ouatsu": 187.864,
        "saikou": 15,
        "heikin": 4.99,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.328
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 169,
        "ouatsu": 186.864,
        "saikou": 15,
        "heikin": 5.06,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 6.091
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 211.864,
        "saikou": 5.79,
        "heikin": 4.13,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.065
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 167,
        "ouatsu": 213.364,
        "saikou": 6,
        "heikin": 5.48,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 5.712
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 164,
        "ouatsu": 210.94,
        "saikou": 5.59,
        "heikin": 5.36,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 5.495
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 164,
        "ouatsu": 210.94,
        "saikou": 5.86,
        "heikin": 5.62,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 5.674
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 164,
        "ouatsu": 209.94,
        "saikou": 5.44,
        "heikin": 5.26,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 5.654
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 164,
        "ouatsu": 209.94,
        "saikou": 5.86,
        "heikin": 5.65,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 5.491
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 164,
        "ouatsu": 179.94,
        "saikou": 5.64,
        "heikin": 5.36,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 5.523
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 164,
        "ouatsu": 180.94,
        "saikou": 5.18,
        "heikin": 4.87,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 5.586
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 164,
        "ouatsu": 179.036,
        "saikou": 5.46,
        "heikin": 5.12,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 5.597
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 180.036,
        "saikou": 5.76,
        "heikin": 5.47,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.365
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 178.047,
        "saikou": 5.7,
        "heikin": 5.42,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 5.286
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 177.047,
        "saikou": 4.67,
        "heikin": 4.4,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 4.895
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 164,
        "ouatsu": 172.647,
        "saikou": 4.34,
        "heikin": 4.08,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 4.582
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 164,
        "ouatsu": 174.636,
        "saikou": 15,
        "heikin": 1.45,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.657
      }
    ]
  }
};
