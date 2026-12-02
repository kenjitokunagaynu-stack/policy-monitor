// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/03〜2026/12/02）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-03",
  "fetchedAt": "2026-12-03",
  "avgWindowLabel": "過去30日平均（2026/11/03〜2026/12/02）",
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
      "boshu": 1003,
      "ouatsu": 1723.103,
      "saikou": 8.99,
      "heikin": 2.03,
      "boshuAvg30d": 1174.3,
      "heikinAvg30d": 2.248
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1003,
      "ouatsu": 1694.906,
      "saikou": 8.68,
      "heikin": 2.26,
      "boshuAvg30d": 1174.3,
      "heikinAvg30d": 2.236
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1003,
      "ouatsu": 1675.151,
      "saikou": 8.59,
      "heikin": 2.45,
      "boshuAvg30d": 1174.3,
      "heikinAvg30d": 2.191
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1002,
      "ouatsu": 1693.72,
      "saikou": 8.59,
      "heikin": 2.4,
      "boshuAvg30d": 1173.3,
      "heikinAvg30d": 2.116
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 997,
      "ouatsu": 1630.172,
      "saikou": 8.5,
      "heikin": 2.38,
      "boshuAvg30d": 1167.3,
      "heikinAvg30d": 2.167
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 997,
      "ouatsu": 1695.99,
      "saikou": 9.8,
      "heikin": 2.33,
      "boshuAvg30d": 1167.3,
      "heikinAvg30d": 2.303
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 993,
      "ouatsu": 1722.407,
      "saikou": 9.99,
      "heikin": 1.92,
      "boshuAvg30d": 1175.7,
      "heikinAvg30d": 2.341
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 995,
      "ouatsu": 1682.117,
      "saikou": 9.9,
      "heikin": 2.41,
      "boshuAvg30d": 1179.6,
      "heikinAvg30d": 2.501
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 996,
      "ouatsu": 1810.249,
      "saikou": 8.7,
      "heikin": 2.06,
      "boshuAvg30d": 1179.7,
      "heikinAvg30d": 2.538
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 998,
      "ouatsu": 1770.082,
      "saikou": 9.8,
      "heikin": 1.82,
      "boshuAvg30d": 1181.7,
      "heikinAvg30d": 2.481
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 998,
      "ouatsu": 1740.945,
      "saikou": 9.8,
      "heikin": 2.39,
      "boshuAvg30d": 1181.7,
      "heikinAvg30d": 2.604
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 998,
      "ouatsu": 1537.19,
      "saikou": 8.6,
      "heikin": 2.13,
      "boshuAvg30d": 1181.7,
      "heikinAvg30d": 2.661
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1059,
      "ouatsu": 1745.351,
      "saikou": 9,
      "heikin": 1.85,
      "boshuAvg30d": 1240.8,
      "heikinAvg30d": 2.91
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1082,
      "ouatsu": 1729.66,
      "saikou": 8.55,
      "heikin": 1.85,
      "boshuAvg30d": 1265.7,
      "heikinAvg30d": 3.156
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1102,
      "ouatsu": 1787.054,
      "saikou": 9.8,
      "heikin": 2.03,
      "boshuAvg30d": 1284.7,
      "heikinAvg30d": 3.205
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1116,
      "ouatsu": 1856.806,
      "saikou": 9.8,
      "heikin": 2,
      "boshuAvg30d": 1299.7,
      "heikinAvg30d": 3.074
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1116,
      "ouatsu": 1912.879,
      "saikou": 9.8,
      "heikin": 1.96,
      "boshuAvg30d": 1299.7,
      "heikinAvg30d": 2.938
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1116,
      "ouatsu": 1888.02,
      "saikou": 8.3,
      "heikin": 2.14,
      "boshuAvg30d": 1299.7,
      "heikinAvg30d": 2.924
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1045,
      "ouatsu": 1861.366,
      "saikou": 9.8,
      "heikin": 2.18,
      "boshuAvg30d": 1247.3,
      "heikinAvg30d": 2.826
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1050,
      "ouatsu": 1817.879,
      "saikou": 9.8,
      "heikin": 2.58,
      "boshuAvg30d": 1252.3,
      "heikinAvg30d": 2.849
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1056,
      "ouatsu": 1852.669,
      "saikou": 10,
      "heikin": 2.78,
      "boshuAvg30d": 1256.4,
      "heikinAvg30d": 2.905
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1057,
      "ouatsu": 1881.666,
      "saikou": 10,
      "heikin": 2.82,
      "boshuAvg30d": 1260.2,
      "heikinAvg30d": 2.856
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1053,
      "ouatsu": 1779.741,
      "saikou": 10,
      "heikin": 2.79,
      "boshuAvg30d": 1254.0,
      "heikinAvg30d": 2.795
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1053,
      "ouatsu": 1747.584,
      "saikou": 10,
      "heikin": 2.41,
      "boshuAvg30d": 1254.0,
      "heikinAvg30d": 2.876
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1042,
      "ouatsu": 1665.641,
      "saikou": 10,
      "heikin": 2.22,
      "boshuAvg30d": 1238.4,
      "heikinAvg30d": 2.663
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1042,
      "ouatsu": 1710.985,
      "saikou": 10,
      "heikin": 2.23,
      "boshuAvg30d": 1238.4,
      "heikinAvg30d": 2.733
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1042,
      "ouatsu": 1669.89,
      "saikou": 10,
      "heikin": 2.58,
      "boshuAvg30d": 1238.4,
      "heikinAvg30d": 2.738
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1036,
      "ouatsu": 1732.399,
      "saikou": 10,
      "heikin": 3.01,
      "boshuAvg30d": 1234.3,
      "heikinAvg30d": 2.868
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1035,
      "ouatsu": 1590.626,
      "saikou": 10,
      "heikin": 2.88,
      "boshuAvg30d": 1233.3,
      "heikinAvg30d": 2.968
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1031,
      "ouatsu": 1523.115,
      "saikou": 10,
      "heikin": 3.01,
      "boshuAvg30d": 1227.4,
      "heikinAvg30d": 3.091
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1102,
      "ouatsu": 1622.856,
      "saikou": 9.99,
      "heikin": 2.67,
      "boshuAvg30d": 1281.6,
      "heikinAvg30d": 3.15
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1103,
      "ouatsu": 1558.021,
      "saikou": 9.99,
      "heikin": 3.21,
      "boshuAvg30d": 1281.6,
      "heikinAvg30d": 3.364
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1104,
      "ouatsu": 1604.696,
      "saikou": 9.8,
      "heikin": 2.89,
      "boshuAvg30d": 1281.7,
      "heikinAvg30d": 3.619
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1100,
      "ouatsu": 1569.031,
      "saikou": 9.8,
      "heikin": 3.14,
      "boshuAvg30d": 1279.6,
      "heikinAvg30d": 3.738
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1098,
      "ouatsu": 1597.531,
      "saikou": 9.8,
      "heikin": 3.03,
      "boshuAvg30d": 1277.6,
      "heikinAvg30d": 3.826
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1093,
      "ouatsu": 1489.506,
      "saikou": 9.8,
      "heikin": 2.91,
      "boshuAvg30d": 1268.7,
      "heikinAvg30d": 3.753
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1089,
      "ouatsu": 1368.422,
      "saikou": 9.8,
      "heikin": 2.84,
      "boshuAvg30d": 1264.7,
      "heikinAvg30d": 3.569
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1088,
      "ouatsu": 1451.426,
      "saikou": 9.8,
      "heikin": 2.96,
      "boshuAvg30d": 1264.6,
      "heikinAvg30d": 3.404
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1089,
      "ouatsu": 1500.042,
      "saikou": 9.8,
      "heikin": 2.57,
      "boshuAvg30d": 1264.7,
      "heikinAvg30d": 3.292
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1086,
      "ouatsu": 1589.625,
      "saikou": 9.8,
      "heikin": 3.01,
      "boshuAvg30d": 1262.6,
      "heikinAvg30d": 3.208
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1083,
      "ouatsu": 1818.539,
      "saikou": 8.94,
      "heikin": 2.58,
      "boshuAvg30d": 1255.9,
      "heikinAvg30d": 3.137
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1082,
      "ouatsu": 1917.644,
      "saikou": 5.42,
      "heikin": 1.73,
      "boshuAvg30d": 1255.8,
      "heikinAvg30d": 3.191
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 992,
      "ouatsu": 1876.416,
      "saikou": 9.8,
      "heikin": 1.68,
      "boshuAvg30d": 1169.6,
      "heikinAvg30d": 3.049
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 993,
      "ouatsu": 1840.506,
      "saikou": 9.8,
      "heikin": 1.99,
      "boshuAvg30d": 1172.5,
      "heikinAvg30d": 3.012
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 993,
      "ouatsu": 1914.804,
      "saikou": 8.5,
      "heikin": 2.05,
      "boshuAvg30d": 1171.6,
      "heikinAvg30d": 3.038
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 984,
      "ouatsu": 1936.011,
      "saikou": 8.65,
      "heikin": 2.2,
      "boshuAvg30d": 1164.4,
      "heikinAvg30d": 2.947
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 974,
      "ouatsu": 1854.555,
      "saikou": 8.6,
      "heikin": 2,
      "boshuAvg30d": 1156.3,
      "heikinAvg30d": 2.877
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 966,
      "ouatsu": 1762.218,
      "saikou": 10,
      "heikin": 2.09,
      "boshuAvg30d": 1148.3,
      "heikinAvg30d": 2.628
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
        "ouatsu": 73.808,
        "saikou": 8.2,
        "heikin": 4.66,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 3.026
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 47.808,
        "saikou": 8.68,
        "heikin": 7.08,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 3.211
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 47.808,
        "saikou": 8.59,
        "heikin": 6.91,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 2.933
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 47.808,
        "saikou": 8.59,
        "heikin": 7.06,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 3.278
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 50.808,
        "saikou": 8.4,
        "heikin": 6.52,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 3.615
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 6.82,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 3.325
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 50.018,
        "saikou": 9.8,
        "heikin": 7.06,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 3.796
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 48.118,
        "saikou": 9.8,
        "heikin": 6.86,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 4.609
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 8.7,
        "heikin": 6.3,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.704
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.8,
        "heikin": 7.69,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.544
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.8,
        "heikin": 7.71,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.478
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 50.018,
        "saikou": 8.6,
        "heikin": 6.38,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.098
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 49.008,
        "saikou": 9,
        "heikin": 6.26,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 4.528
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 49.008,
        "saikou": 8.55,
        "heikin": 6.85,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 4.705
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 49.008,
        "saikou": 9.8,
        "heikin": 7.26,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.904
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 47.108,
        "saikou": 9.8,
        "heikin": 7.66,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.969
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 7.2,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.84
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 30.818,
        "saikou": 5.7,
        "heikin": 5.58,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.336
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 7.19,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 4.195
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 9.12,
        "boshuAvg30d": 52.8,
        "heikinAvg30d": 3.518
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 8.44,
        "boshuAvg30d": 52.8,
        "heikinAvg30d": 3.516
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 8.7,
        "boshuAvg30d": 53.8,
        "heikinAvg30d": 3.942
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 30.908,
        "saikou": 9.8,
        "heikin": 8.84,
        "boshuAvg30d": 53.8,
        "heikinAvg30d": 3.846
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 30.908,
        "saikou": 9.8,
        "heikin": 9.54,
        "boshuAvg30d": 53.8,
        "heikinAvg30d": 4.012
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 30.818,
        "saikou": 9,
        "heikin": 7.47,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.235
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 8.2,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.445
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 9.31,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.54
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 9.02,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.554
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 6.74,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.201
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 6.31,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 3.945
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 45.818,
        "saikou": 6.7,
        "heikin": 5.44,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.334
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 46.94,
        "saikou": 9.8,
        "heikin": 8.07,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.662
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 35.808,
        "saikou": 9.8,
        "heikin": 9.15,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.417
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 35.808,
        "saikou": 9.8,
        "heikin": 9.13,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.324
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 10.808,
        "saikou": 9.8,
        "heikin": 7.69,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.067
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 10.808,
        "saikou": 9.8,
        "heikin": 7.98,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.991
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 19.968,
        "saikou": 9.8,
        "heikin": 5.32,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.447
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 44.968,
        "saikou": 9.8,
        "heikin": 5.35,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.953
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 44.968,
        "saikou": 9.8,
        "heikin": 4.68,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.845
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 46.868,
        "saikou": 9.8,
        "heikin": 4.72,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.731
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 41.968,
        "saikou": 4.99,
        "heikin": 4.39,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.006
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 41.968,
        "saikou": 4.99,
        "heikin": 4.13,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.602
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 44.968,
        "saikou": 9.8,
        "heikin": 4.76,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.692
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 46.868,
        "saikou": 9.8,
        "heikin": 7.61,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.891
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 115.868,
        "saikou": 8.5,
        "heikin": 2.56,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.94
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 115.868,
        "saikou": 8.65,
        "heikin": 2.41,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.955
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 112,
        "saikou": 8.6,
        "heikin": 1.61,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.592
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 113.968,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.404
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 79.61,
        "saikou": 7.93,
        "heikin": 6.68,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.56
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 91.63,
        "saikou": 7.98,
        "heikin": 4.65,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.888
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 93.43,
        "saikou": 7.84,
        "heikin": 4.46,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 5.051
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 81.57,
        "saikou": 7.87,
        "heikin": 5.34,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.917
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 79.586,
        "saikou": 7.92,
        "heikin": 5.21,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 4.746
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 90.256,
        "saikou": 7.86,
        "heikin": 4.41,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.402
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 105.24,
        "saikou": 7.82,
        "heikin": 4.43,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 4.424
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 106.74,
        "saikou": 7.79,
        "heikin": 4.33,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 3.94
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 112.088,
        "saikou": 7.83,
        "heikin": 4.52,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 3.941
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 100.418,
        "saikou": 7.7,
        "heikin": 5.2,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 4.106
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 124.068,
        "saikou": 7.42,
        "heikin": 5.24,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 3.858
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 124.218,
        "saikou": 7.16,
        "heikin": 4.37,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 3.758
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 112.088,
        "saikou": 6.9,
        "heikin": 4.65,
        "boshuAvg30d": 130.7,
        "heikinAvg30d": 3.95
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 110.588,
        "saikou": 5.96,
        "heikin": 4.04,
        "boshuAvg30d": 133.7,
        "heikinAvg30d": 3.953
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 112.088,
        "saikou": 6.15,
        "heikin": 4.9,
        "boshuAvg30d": 137.6,
        "heikinAvg30d": 4.535
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 110.588,
        "saikou": 6.48,
        "heikin": 4.35,
        "boshuAvg30d": 139.6,
        "heikinAvg30d": 4.753
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 134.738,
        "saikou": 7.18,
        "heikin": 3.98,
        "boshuAvg30d": 139.6,
        "heikinAvg30d": 4.603
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 134.588,
        "saikou": 7.23,
        "heikin": 3.92,
        "boshuAvg30d": 139.6,
        "heikinAvg30d": 4.877
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 124.068,
        "saikou": 9.01,
        "heikin": 4.73,
        "boshuAvg30d": 75.9,
        "heikinAvg30d": 4.477
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 103.254,
        "saikou": 8.72,
        "heikin": 5.6,
        "boshuAvg30d": 76.9,
        "heikinAvg30d": 4.6
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 94.249,
        "saikou": 10,
        "heikin": 7.85,
        "boshuAvg30d": 78.9,
        "heikinAvg30d": 4.938
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 67.843,
        "saikou": 10,
        "heikin": 6.23,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 5.122
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 70.448,
        "saikou": 10,
        "heikin": 6.14,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 5.189
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 72.144,
        "saikou": 10,
        "heikin": 6.2,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 5.212
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 67.447,
        "saikou": 10,
        "heikin": 8.27,
        "boshuAvg30d": 77.9,
        "heikinAvg30d": 5.615
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 67.447,
        "saikou": 10,
        "heikin": 7.97,
        "boshuAvg30d": 77.9,
        "heikinAvg30d": 5.278
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 72.794,
        "saikou": 10,
        "heikin": 7.5,
        "boshuAvg30d": 77.9,
        "heikinAvg30d": 4.744
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 88.554,
        "saikou": 9.27,
        "heikin": 5.69,
        "boshuAvg30d": 76.9,
        "heikinAvg30d": 4.792
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 74.754,
        "saikou": 4.87,
        "heikin": 3.73,
        "boshuAvg30d": 76.9,
        "heikinAvg30d": 4.693
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 103.06,
        "saikou": 4.7,
        "heikin": 3.85,
        "boshuAvg30d": 75.9,
        "heikinAvg30d": 3.948
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 103.06,
        "saikou": 3.74,
        "heikin": 2.63,
        "boshuAvg30d": 138.8,
        "heikinAvg30d": 3.864
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 110.453,
        "saikou": 3.99,
        "heikin": 3.14,
        "boshuAvg30d": 138.8,
        "heikinAvg30d": 4.055
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 100.449,
        "saikou": 3.99,
        "heikin": 2.95,
        "boshuAvg30d": 138.8,
        "heikinAvg30d": 4.144
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 71.844,
        "saikou": 3.63,
        "heikin": 2.89,
        "boshuAvg30d": 138.7,
        "heikinAvg30d": 3.749
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 98.694,
        "saikou": 4.48,
        "heikin": 3.14,
        "boshuAvg30d": 137.7,
        "heikinAvg30d": 4.175
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 95.544,
        "saikou": 4.77,
        "heikin": 3.27,
        "boshuAvg30d": 135.7,
        "heikinAvg30d": 3.383
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 91.357,
        "saikou": 4.7,
        "heikin": 3.37,
        "boshuAvg30d": 135.7,
        "heikinAvg30d": 3.071
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 89.857,
        "saikou": 4.82,
        "heikin": 3.48,
        "boshuAvg30d": 135.7,
        "heikinAvg30d": 2.879
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 91.357,
        "saikou": 4.9,
        "heikin": 3.5,
        "boshuAvg30d": 135.7,
        "heikinAvg30d": 3.007
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 92.707,
        "saikou": 5.13,
        "heikin": 4.06,
        "boshuAvg30d": 134.7,
        "heikinAvg30d": 3.072
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 122.109,
        "saikou": 5.29,
        "heikin": 4.2,
        "boshuAvg30d": 134.7,
        "heikinAvg30d": 3.246
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 120.779,
        "saikou": 5.42,
        "heikin": 4.04,
        "boshuAvg30d": 134.7,
        "heikinAvg30d": 3.377
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 114.534,
        "saikou": 4.47,
        "heikin": 3.68,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 2.8
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 98.834,
        "saikou": 8.71,
        "heikin": 7.25,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 3.177
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 110.738,
        "saikou": 7.11,
        "heikin": 6.18,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 3.29
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 98.168,
        "saikou": 7.43,
        "heikin": 6.49,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 4.163
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 98.168,
        "saikou": 8.54,
        "heikin": 7.25,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 4.16
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 107.074,
        "saikou": 10,
        "heikin": 9.35,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 5.01
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 569.276,
        "saikou": 1.56,
        "heikin": 0.54,
        "boshuAvg30d": 220.7,
        "heikinAvg30d": 1.317
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 568.622,
        "saikou": 1.8,
        "heikin": 0.79,
        "boshuAvg30d": 220.7,
        "heikinAvg30d": 1.387
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 566.624,
        "saikou": 1.64,
        "heikin": 0.75,
        "boshuAvg30d": 220.7,
        "heikinAvg30d": 1.539
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 581.564,
        "saikou": 1.31,
        "heikin": 0.61,
        "boshuAvg30d": 220.7,
        "heikinAvg30d": 1.146
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 580.212,
        "saikou": 1.38,
        "heikin": 0.61,
        "boshuAvg30d": 218.7,
        "heikinAvg30d": 1.196
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 575.012,
        "saikou": 1.41,
        "heikin": 0.62,
        "boshuAvg30d": 218.7,
        "heikinAvg30d": 1.442
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 583.22,
        "saikou": 1.29,
        "heikin": 0.58,
        "boshuAvg30d": 216.7,
        "heikinAvg30d": 1.2
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 584.557,
        "saikou": 1.58,
        "heikin": 0.71,
        "boshuAvg30d": 218.7,
        "heikinAvg30d": 1.336
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 567.91,
        "saikou": 1.39,
        "heikin": 0.66,
        "boshuAvg30d": 218.7,
        "heikinAvg30d": 1.494
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 565.478,
        "saikou": 1.34,
        "heikin": 0.66,
        "boshuAvg30d": 219.7,
        "heikinAvg30d": 1.369
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 550.239,
        "saikou": 1.29,
        "heikin": 0.52,
        "boshuAvg30d": 219.7,
        "heikinAvg30d": 1.511
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 399.058,
        "saikou": 1.8,
        "heikin": 0.78,
        "boshuAvg30d": 219.7,
        "heikinAvg30d": 1.612
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 506.491,
        "saikou": 2.82,
        "heikin": 1.26,
        "boshuAvg30d": 239.7,
        "heikinAvg30d": 2.112
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 457.525,
        "saikou": 3.81,
        "heikin": 1.66,
        "boshuAvg30d": 247.7,
        "heikinAvg30d": 2.458
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 478.558,
        "saikou": 2.77,
        "heikin": 1.78,
        "boshuAvg30d": 251.8,
        "heikinAvg30d": 2.631
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 502.432,
        "saikou": 2.08,
        "heikin": 1.37,
        "boshuAvg30d": 256.7,
        "heikinAvg30d": 2.401
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 557.555,
        "saikou": 1.67,
        "heikin": 0.98,
        "boshuAvg30d": 256.7,
        "heikinAvg30d": 1.948
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 549.837,
        "saikou": 2,
        "heikin": 1.38,
        "boshuAvg30d": 256.7,
        "heikinAvg30d": 2.475
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 556.046,
        "saikou": 2,
        "heikin": 1.08,
        "boshuAvg30d": 246.8,
        "heikinAvg30d": 1.919
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 524.401,
        "saikou": 1.77,
        "heikin": 1.27,
        "boshuAvg30d": 246.8,
        "heikinAvg30d": 1.877
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 692.591,
        "saikou": 1,
        "heikin": 0.43,
        "boshuAvg30d": 246.8,
        "heikinAvg30d": 1.833
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 716.792,
        "saikou": 2.04,
        "heikin": 1.16,
        "boshuAvg30d": 246.7,
        "heikinAvg30d": 1.754
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 674.77,
        "saikou": 2.11,
        "heikin": 1.27,
        "boshuAvg30d": 243.3,
        "heikinAvg30d": 1.807
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 595.94,
        "saikou": 1.28,
        "heikin": 0.82,
        "boshuAvg30d": 243.4,
        "heikinAvg30d": 1.994
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 501.537,
        "saikou": 1.06,
        "heikin": 0.52,
        "boshuAvg30d": 241.5,
        "heikinAvg30d": 1.409
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 557.801,
        "saikou": 0.7,
        "heikin": 0.43,
        "boshuAvg30d": 241.5,
        "heikinAvg30d": 1.384
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 598.27,
        "saikou": 3.15,
        "heikin": 1.2,
        "boshuAvg30d": 241.5,
        "heikinAvg30d": 1.715
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 652.673,
        "saikou": 2.38,
        "heikin": 1.35,
        "boshuAvg30d": 241.4,
        "heikinAvg30d": 1.564
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 565.523,
        "saikou": 2.12,
        "heikin": 0.87,
        "boshuAvg30d": 240.5,
        "heikinAvg30d": 1.797
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 463.045,
        "saikou": 1.55,
        "heikin": 0.96,
        "boshuAvg30d": 240.5,
        "heikinAvg30d": 1.903
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 560.302,
        "saikou": 2.17,
        "heikin": 0.83,
        "boshuAvg30d": 238.9,
        "heikinAvg30d": 1.87
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 482.894,
        "saikou": 4.42,
        "heikin": 1.39,
        "boshuAvg30d": 238.9,
        "heikinAvg30d": 1.872
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 496.231,
        "saikou": 3.49,
        "heikin": 1.54,
        "boshuAvg30d": 238.9,
        "heikinAvg30d": 1.925
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 491.387,
        "saikou": 3.74,
        "heikin": 1.72,
        "boshuAvg30d": 238.9,
        "heikinAvg30d": 2.0
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 520.304,
        "saikou": 2.68,
        "heikin": 1.41,
        "boshuAvg30d": 238.9,
        "heikinAvg30d": 1.995
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 467.177,
        "saikou": 2.39,
        "heikin": 1.3,
        "boshuAvg30d": 235.1,
        "heikinAvg30d": 2.112
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 409.392,
        "saikou": 2.5,
        "heikin": 0.7,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 1.855
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 459.667,
        "saikou": 1.28,
        "heikin": 0.73,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 1.814
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 452.411,
        "saikou": 1.31,
        "heikin": 0.74,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 1.76
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 446.665,
        "saikou": 1.35,
        "heikin": 0.76,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 1.664
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 513.203,
        "saikou": 1.36,
        "heikin": 0.76,
        "boshuAvg30d": 235.9,
        "heikinAvg30d": 1.716
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 493.393,
        "saikou": 1.31,
        "heikin": 0.76,
        "boshuAvg30d": 235.9,
        "heikinAvg30d": 1.888
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 434.839,
        "saikou": 0.89,
        "heikin": 0.49,
        "boshuAvg30d": 234.9,
        "heikinAvg30d": 1.685
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 522.3,
        "saikou": 1,
        "heikin": 0.49,
        "boshuAvg30d": 234.9,
        "heikinAvg30d": 1.688
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 446.522,
        "saikou": 1.72,
        "heikin": 0.85,
        "boshuAvg30d": 234.9,
        "heikinAvg30d": 1.846
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 479.818,
        "saikou": 1.39,
        "heikin": 0.71,
        "boshuAvg30d": 232.9,
        "heikinAvg30d": 1.905
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 506.669,
        "saikou": 1.49,
        "heikin": 0.61,
        "boshuAvg30d": 230.9,
        "heikinAvg30d": 2.052
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 572.197,
        "saikou": 0.64,
        "heikin": 0.36,
        "boshuAvg30d": 229.9,
        "heikinAvg30d": 1.903
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 235.535,
        "saikou": 5.1,
        "heikin": 1.66,
        "boshuAvg30d": 163.1,
        "heikinAvg30d": 2.086
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 253.626,
        "saikou": 3.39,
        "heikin": 1.69,
        "boshuAvg30d": 163.1,
        "heikinAvg30d": 1.98
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 253.755,
        "saikou": 3.48,
        "heikin": 1.81,
        "boshuAvg30d": 163.1,
        "heikinAvg30d": 2.002
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 259.504,
        "saikou": 3.69,
        "heikin": 1.85,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 2.042
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 243.543,
        "saikou": 6.27,
        "heikin": 2.33,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 2.075
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 245.403,
        "saikou": 3.11,
        "heikin": 1.81,
        "boshuAvg30d": 161.1,
        "heikinAvg30d": 2.063
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 271.342,
        "saikou": 3.17,
        "heikin": 1.67,
        "boshuAvg30d": 160.1,
        "heikinAvg30d": 2.015
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 247.808,
        "saikou": 3.32,
        "heikin": 1.72,
        "boshuAvg30d": 160.1,
        "heikinAvg30d": 1.955
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 265.402,
        "saikou": 3.47,
        "heikin": 1.78,
        "boshuAvg30d": 160.1,
        "heikinAvg30d": 1.854
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 268.051,
        "saikou": 3.47,
        "heikin": 1.64,
        "boshuAvg30d": 160.1,
        "heikinAvg30d": 1.948
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 274.643,
        "saikou": 2.65,
        "heikin": 1.46,
        "boshuAvg30d": 160.1,
        "heikinAvg30d": 1.869
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 284.762,
        "saikou": 3.47,
        "heikin": 1.23,
        "boshuAvg30d": 160.1,
        "heikinAvg30d": 1.888
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 368.75,
        "saikou": 4.32,
        "heikin": 1.59,
        "boshuAvg30d": 170.1,
        "heikinAvg30d": 2.213
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 400.909,
        "saikou": 4.43,
        "heikin": 1.59,
        "boshuAvg30d": 175.0,
        "heikinAvg30d": 2.338
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 392.987,
        "saikou": 4.55,
        "heikin": 1.85,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 2.486
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 391.487,
        "saikou": 4.44,
        "heikin": 1.82,
        "boshuAvg30d": 180.0,
        "heikinAvg30d": 2.48
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 393.498,
        "saikou": 4.68,
        "heikin": 1.41,
        "boshuAvg30d": 180.0,
        "heikinAvg30d": 2.504
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 393.498,
        "saikou": 1.84,
        "heikin": 1.32,
        "boshuAvg30d": 180.0,
        "heikinAvg30d": 2.532
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 393.497,
        "saikou": 2.23,
        "heikin": 1.48,
        "boshuAvg30d": 185.0,
        "heikinAvg30d": 2.438
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 397.495,
        "saikou": 6.69,
        "heikin": 2.8,
        "boshuAvg30d": 185.0,
        "heikinAvg30d": 2.99
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 389.58,
        "saikou": 7.8,
        "heikin": 2.9,
        "boshuAvg30d": 185.1,
        "heikinAvg30d": 3.156
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 385.592,
        "saikou": 7.18,
        "heikin": 3.18,
        "boshuAvg30d": 185.0,
        "heikinAvg30d": 3.128
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 284.837,
        "saikou": 8.03,
        "heikin": 2.93,
        "boshuAvg30d": 184.1,
        "heikinAvg30d": 3.128
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 303.206,
        "saikou": 6.69,
        "heikin": 2.89,
        "boshuAvg30d": 183.1,
        "heikinAvg30d": 3.426
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 302.163,
        "saikou": 6,
        "heikin": 2.84,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 3.915
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 294.682,
        "saikou": 5.88,
        "heikin": 2.83,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 3.873
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 280.995,
        "saikou": 7.8,
        "heikin": 1.72,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 2.663
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 311.823,
        "saikou": 9.47,
        "heikin": 2.72,
        "boshuAvg30d": 179.0,
        "heikinAvg30d": 2.565
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 307.866,
        "saikou": 9.47,
        "heikin": 2.75,
        "boshuAvg30d": 179.0,
        "heikinAvg30d": 2.583
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 292.234,
        "saikou": 9.47,
        "heikin": 2.73,
        "boshuAvg30d": 179.0,
        "heikinAvg30d": 2.704
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 272.408,
        "saikou": 9.47,
        "heikin": 2.83,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 2.909
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 315.844,
        "saikou": 9.47,
        "heikin": 2.68,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 2.97
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 268.42,
        "saikou": 3.03,
        "heikin": 2.4,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 3.116
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 289.048,
        "saikou": 5.1,
        "heikin": 2.99,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 3.835
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 291.046,
        "saikou": 5.1,
        "heikin": 3.09,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 3.707
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 305.269,
        "saikou": 9.47,
        "heikin": 2.74,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 3.132
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 304.857,
        "saikou": 7.8,
        "heikin": 2.9,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 3.327
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 306.825,
        "saikou": 6.69,
        "heikin": 3.03,
        "boshuAvg30d": 173.1,
        "heikinAvg30d": 3.28
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 352.259,
        "saikou": 6.69,
        "heikin": 1.45,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 2.634
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 350.359,
        "saikou": 6.07,
        "heikin": 1.83,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 2.661
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 352.248,
        "saikou": 6.08,
        "heikin": 1.31,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 2.499
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 350.067,
        "saikou": 1.4,
        "heikin": 0.85,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 2.327
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 335.86,
        "saikou": 3.4,
        "heikin": 0.95,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 2.249
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 338.835,
        "saikou": 3.11,
        "heikin": 1.57,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 2.46
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 344.818,
        "saikou": 2.97,
        "heikin": 1.65,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 2.53
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 344.917,
        "saikou": 5.87,
        "heikin": 1.98,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 2.385
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 335.4,
        "saikou": 6.13,
        "heikin": 2.27,
        "boshuAvg30d": 172.1,
        "heikinAvg30d": 2.305
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 235.634,
        "saikou": 4.88,
        "heikin": 2.21,
        "boshuAvg30d": 169.1,
        "heikinAvg30d": 2.168
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 22.898,
        "saikou": 7,
        "heikin": 1.23,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.603
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 2.95,
        "heikin": 2.95,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.722
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 2.95,
        "heikin": 2.9,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.302
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 4.95,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.261
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 3.65,
        "heikin": 3.65,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 3.938
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 5.17,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.793
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6.56,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 5.581
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 6.32,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.614
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 3.45,
        "heikin": 3.45,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.924
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 2.95,
        "heikin": 2.95,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 5.013
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.779
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 2.85,
        "heikin": 2.85,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.672
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 5.402
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 5.267
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.729
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 1.9,
        "saikou": 2.95,
        "heikin": 2.95,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.062
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 20.9,
        "saikou": 7.37,
        "heikin": 7.37,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 6.287
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 20.9,
        "saikou": 8.3,
        "heikin": 8.3,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.147
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 20.9,
        "saikou": 8.31,
        "heikin": 8.31,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.058
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 20.9,
        "saikou": 7.99,
        "heikin": 7.99,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.296
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.243
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.032
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.638
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.326
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 4.52
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.602
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 10,
        "heikin": 9.96,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.188
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 23.939,
        "saikou": 10,
        "heikin": 9.99,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.26
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 23.939,
        "saikou": 10,
        "heikin": 8.26,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.99
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 23.939,
        "saikou": 10,
        "heikin": 7.9,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.172
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 1.9,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.488
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.582
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.367
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.722
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.226
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.107
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.158
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.552
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 9.45,
        "heikin": 9.37,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.795
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.4,
        "heikin": 9.4,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.138
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.999
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 6.103
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 5.423
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 4.982
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 6.261
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 6.119
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 6.126
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 20.9,
        "saikou": 4.75,
        "heikin": 0.79,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 4.345
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 149.782,
        "saikou": 8.99,
        "heikin": 2.34,
        "boshuAvg30d": 246.4,
        "heikinAvg30d": 3.528
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 197.764,
        "saikou": 8.5,
        "heikin": 1.44,
        "boshuAvg30d": 246.4,
        "heikinAvg30d": 2.648
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 171.866,
        "saikou": 8.5,
        "heikin": 1.69,
        "boshuAvg30d": 246.4,
        "heikinAvg30d": 2.515
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 173.736,
        "saikou": 8.5,
        "heikin": 1.71,
        "boshuAvg30d": 246.4,
        "heikinAvg30d": 2.524
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 148.399,
        "saikou": 8.5,
        "heikin": 1.23,
        "boshuAvg30d": 245.4,
        "heikinAvg30d": 3.025
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 157.819,
        "saikou": 8.5,
        "heikin": 1.84,
        "boshuAvg30d": 245.4,
        "heikinAvg30d": 3.422
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 98.499,
        "saikou": 8.5,
        "heikin": 3.43,
        "boshuAvg30d": 245.4,
        "heikinAvg30d": 3.833
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 98.499,
        "saikou": 8.5,
        "heikin": 3.6,
        "boshuAvg30d": 245.4,
        "heikinAvg30d": 4.112
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 157.335,
        "saikou": 7.16,
        "heikin": 4.67,
        "boshuAvg30d": 246.3,
        "heikinAvg30d": 3.857
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 121.639,
        "saikou": 2.81,
        "heikin": 1.95,
        "boshuAvg30d": 246.4,
        "heikinAvg30d": 3.496
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 98.499,
        "saikou": 2.45,
        "heikin": 2.43,
        "boshuAvg30d": 246.4,
        "heikinAvg30d": 3.539
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 94.966,
        "saikou": 3.89,
        "heikin": 1.64,
        "boshuAvg30d": 246.4,
        "heikinAvg30d": 3.535
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 96.816,
        "saikou": 2.84,
        "heikin": 1.75,
        "boshuAvg30d": 256.4,
        "heikinAvg30d": 3.746
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 112.64,
        "saikou": 1.58,
        "heikin": 1.28,
        "boshuAvg30d": 260.4,
        "heikinAvg30d": 4.026
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 141.724,
        "saikou": 5.08,
        "heikin": 1.9,
        "boshuAvg30d": 265.3,
        "heikinAvg30d": 4.775
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 122.11,
        "saikou": 2.95,
        "heikin": 1.95,
        "boshuAvg30d": 267.4,
        "heikinAvg30d": 4.925
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 100.369,
        "saikou": 2.95,
        "heikin": 2.47,
        "boshuAvg30d": 267.4,
        "heikinAvg30d": 4.801
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 102.366,
        "saikou": 2.95,
        "heikin": 2.47,
        "boshuAvg30d": 267.4,
        "heikinAvg30d": 5.329
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 102.366,
        "saikou": 2.95,
        "heikin": 2.47,
        "boshuAvg30d": 273.7,
        "heikinAvg30d": 5.524
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 102.366,
        "saikou": 8.48,
        "heikin": 2.69,
        "boshuAvg30d": 273.7,
        "heikinAvg30d": 5.415
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 100.381,
        "saikou": 8.84,
        "heikin": 4.67,
        "boshuAvg30d": 273.7,
        "heikinAvg30d": 5.224
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 163.218,
        "saikou": 8.44,
        "heikin": 1.42,
        "boshuAvg30d": 272.7,
        "heikinAvg30d": 5.026
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 199.817,
        "saikou": 8.94,
        "heikin": 2.76,
        "boshuAvg30d": 270.8,
        "heikinAvg30d": 4.914
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 219.425,
        "saikou": 2.95,
        "heikin": 1.06,
        "boshuAvg30d": 271.7,
        "heikinAvg30d": 4.695
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 251.945,
        "saikou": 2.95,
        "heikin": 0.95,
        "boshuAvg30d": 269.8,
        "heikinAvg30d": 4.241
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 246.519,
        "saikou": 2.95,
        "heikin": 0.95,
        "boshuAvg30d": 269.8,
        "heikinAvg30d": 4.31
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 135.504,
        "saikou": 9.99,
        "heikin": 5.31,
        "boshuAvg30d": 269.8,
        "heikinAvg30d": 4.94
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 66.408,
        "saikou": 9.99,
        "heikin": 9.23,
        "boshuAvg30d": 269.8,
        "heikinAvg30d": 5.151
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 66.151,
        "saikou": 9.99,
        "heikin": 9.06,
        "boshuAvg30d": 269.8,
        "heikinAvg30d": 5.84
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 66.151,
        "saikou": 9.99,
        "heikin": 9.06,
        "boshuAvg30d": 269.8,
        "heikinAvg30d": 5.736
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 89.762,
        "saikou": 9.99,
        "heikin": 6.51,
        "boshuAvg30d": 269.7,
        "heikinAvg30d": 5.658
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 66.151,
        "saikou": 9.99,
        "heikin": 8.51,
        "boshuAvg30d": 269.7,
        "heikinAvg30d": 5.892
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 66.151,
        "saikou": 2.95,
        "heikin": 2.95,
        "boshuAvg30d": 269.7,
        "heikinAvg30d": 5.5
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 66.151,
        "saikou": 2.95,
        "heikin": 2.95,
        "boshuAvg30d": 269.7,
        "heikinAvg30d": 5.095
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 66.151,
        "saikou": 6.79,
        "heikin": 4.87,
        "boshuAvg30d": 269.6,
        "heikinAvg30d": 5.412
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 66.151,
        "saikou": 8.98,
        "heikin": 8.44,
        "boshuAvg30d": 268.6,
        "heikinAvg30d": 5.332
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 62.206,
        "saikou": 8.2,
        "heikin": 7.14,
        "boshuAvg30d": 266.8,
        "heikinAvg30d": 5.301
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 62.206,
        "saikou": 8.5,
        "heikin": 7.61,
        "boshuAvg30d": 266.8,
        "heikinAvg30d": 5.338
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 64.166,
        "saikou": 8.94,
        "heikin": 8.11,
        "boshuAvg30d": 266.8,
        "heikinAvg30d": 5.238
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 64.166,
        "saikou": 8.94,
        "heikin": 8.17,
        "boshuAvg30d": 265.8,
        "heikinAvg30d": 4.53
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 152.78,
        "saikou": 8.94,
        "heikin": 6.19,
        "boshuAvg30d": 264.8,
        "heikinAvg30d": 4.876
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 285.271,
        "saikou": 4.1,
        "heikin": 3.73,
        "boshuAvg30d": 265.8,
        "heikinAvg30d": 4.877
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 287.256,
        "saikou": 3.67,
        "heikin": 3.41,
        "boshuAvg30d": 265.8,
        "heikinAvg30d": 4.614
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 287.256,
        "saikou": 3.73,
        "heikin": 3.45,
        "boshuAvg30d": 265.8,
        "heikinAvg30d": 4.555
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 287.256,
        "saikou": 3.73,
        "heikin": 3.45,
        "boshuAvg30d": 265.8,
        "heikinAvg30d": 4.567
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 287.256,
        "saikou": 3.88,
        "heikin": 3.56,
        "boshuAvg30d": 263.8,
        "heikinAvg30d": 4.595
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 195.814,
        "saikou": 8.5,
        "heikin": 1.99,
        "boshuAvg30d": 262.7,
        "heikinAvg30d": 4.335
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 117.366,
        "saikou": 9.57,
        "heikin": 4.85,
        "boshuAvg30d": 260.6,
        "heikinAvg30d": 3.672
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 118,
        "ouatsu": 168.758,
        "saikou": 3.57,
        "heikin": 2.35,
        "boshuAvg30d": 113.3,
        "heikinAvg30d": 2.275
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 118,
        "ouatsu": 168.758,
        "saikou": 3.57,
        "heikin": 2.35,
        "boshuAvg30d": 113.3,
        "heikinAvg30d": 2.205
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 118,
        "ouatsu": 158.806,
        "saikou": 3.57,
        "heikin": 2.37,
        "boshuAvg30d": 113.3,
        "heikinAvg30d": 2.204
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 118,
        "ouatsu": 162.794,
        "saikou": 3.57,
        "heikin": 2.33,
        "boshuAvg30d": 113.3,
        "heikinAvg30d": 1.972
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 118,
        "ouatsu": 138.928,
        "saikou": 3.57,
        "heikin": 2.34,
        "boshuAvg30d": 113.3,
        "heikinAvg30d": 1.987
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 118,
        "ouatsu": 175.82,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 113.3,
        "heikinAvg30d": 2.158
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 196.472,
        "saikou": 2.29,
        "heikin": 1.69,
        "boshuAvg30d": 113.4,
        "heikinAvg30d": 2.459
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 191.4,
        "saikou": 1.56,
        "heikin": 1.23,
        "boshuAvg30d": 114.3,
        "heikinAvg30d": 3.036
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 191.4,
        "saikou": 2.29,
        "heikin": 1.77,
        "boshuAvg30d": 114.3,
        "heikinAvg30d": 2.759
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 191.4,
        "saikou": 3.3,
        "heikin": 2.26,
        "boshuAvg30d": 114.3,
        "heikinAvg30d": 2.856
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 191.4,
        "saikou": 2.38,
        "heikin": 1.92,
        "boshuAvg30d": 114.3,
        "heikinAvg30d": 3.219
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 191.158,
        "saikou": 3.3,
        "heikin": 2.02,
        "boshuAvg30d": 114.3,
        "heikinAvg30d": 3.194
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 121,
        "ouatsu": 186.488,
        "saikou": 4.22,
        "heikin": 2.33,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 3.275
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 122,
        "ouatsu": 215.28,
        "saikou": 2.29,
        "heikin": 1.71,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 3.83
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 123,
        "ouatsu": 215.28,
        "saikou": 4.94,
        "heikin": 1.76,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 3.898
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 124,
        "ouatsu": 215.28,
        "saikou": 5.01,
        "heikin": 2.35,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 3.318
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 124,
        "ouatsu": 186.608,
        "saikou": 4.21,
        "heikin": 2.53,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 3.471
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 124,
        "ouatsu": 186.608,
        "saikou": 4.95,
        "heikin": 2.58,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 2.731
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 127,
        "ouatsu": 188.408,
        "saikou": 3.36,
        "heikin": 2.55,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 2.737
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 128,
        "ouatsu": 188.408,
        "saikou": 3.65,
        "heikin": 2.48,
        "boshuAvg30d": 122.4,
        "heikinAvg30d": 2.548
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 129,
        "ouatsu": 193.408,
        "saikou": 6.5,
        "heikin": 3.23,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.648
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 130,
        "ouatsu": 196.763,
        "saikou": 6.5,
        "heikin": 3.32,
        "boshuAvg30d": 124.4,
        "heikinAvg30d": 2.489
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 130,
        "ouatsu": 196.763,
        "saikou": 8.48,
        "heikin": 3.78,
        "boshuAvg30d": 124.4,
        "heikinAvg30d": 2.494
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 130,
        "ouatsu": 196.763,
        "saikou": 6.5,
        "heikin": 2.93,
        "boshuAvg30d": 124.4,
        "heikinAvg30d": 2.309
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 128,
        "ouatsu": 194.963,
        "saikou": 5.33,
        "heikin": 3.09,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 2.188
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 128,
        "ouatsu": 194.963,
        "saikou": 4.53,
        "heikin": 2.94,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 2.271
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 128,
        "ouatsu": 194.963,
        "saikou": 2.29,
        "heikin": 1.68,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 2.403
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 128,
        "ouatsu": 194.963,
        "saikou": 2.29,
        "heikin": 1.68,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 2.509
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 127,
        "ouatsu": 194.672,
        "saikou": 2.7,
        "heikin": 1.69,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 2.502
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 127,
        "ouatsu": 194.381,
        "saikou": 4.78,
        "heikin": 1.84,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.811
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 126,
        "ouatsu": 216.171,
        "saikou": 6.5,
        "heikin": 3.21,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 3.323
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 126,
        "ouatsu": 219.99,
        "saikou": 2.7,
        "heikin": 1.56,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 3.649
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 126,
        "ouatsu": 195.73,
        "saikou": 6.5,
        "heikin": 2.48,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 3.87
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 126,
        "ouatsu": 195.73,
        "saikou": 6.5,
        "heikin": 2.64,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 4.529
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 126,
        "ouatsu": 193.93,
        "saikou": 6.95,
        "heikin": 2.57,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 5.106
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 126,
        "ouatsu": 195.92,
        "saikou": 6.5,
        "heikin": 1.5,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 4.845
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 125,
        "ouatsu": 187.227,
        "saikou": 8.43,
        "heikin": 3.24,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 4.845
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 125,
        "ouatsu": 187.227,
        "saikou": 8.16,
        "heikin": 3.4,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 4.394
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 125,
        "ouatsu": 187.227,
        "saikou": 6.82,
        "heikin": 2.72,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 4.137
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 125,
        "ouatsu": 189.217,
        "saikou": 6.52,
        "heikin": 2.99,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.937
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 125,
        "ouatsu": 191.017,
        "saikou": 5.68,
        "heikin": 1.73,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.229
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 125,
        "ouatsu": 191.017,
        "saikou": 2.29,
        "heikin": 1.27,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.297
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 124,
        "ouatsu": 191.066,
        "saikou": 2.29,
        "heikin": 1.26,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.697
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 124,
        "ouatsu": 191.066,
        "saikou": 2.29,
        "heikin": 1.28,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.367
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 124,
        "ouatsu": 189.266,
        "saikou": 2.29,
        "heikin": 1.37,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.278
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 123,
        "ouatsu": 189.266,
        "saikou": 4.37,
        "heikin": 1.57,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 2.886
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 122,
        "ouatsu": 188.266,
        "saikou": 4.37,
        "heikin": 1.57,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 2.914
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 121,
        "ouatsu": 179.731,
        "saikou": 1.65,
        "heikin": 1.04,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 2.427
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
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.867
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.824
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.803
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.768
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.793
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.47,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.83
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.61,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.833
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.6,
        "heikin": 0.46,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.81
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 2.89,
        "heikin": 0.78,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.845
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.63,
        "heikin": 0.64,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.861
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.64,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.881
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 2.89,
        "heikin": 0.79,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.855
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 190.326,
        "saikou": 2.96,
        "heikin": 0.79,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 0.92
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 190.326,
        "saikou": 3.31,
        "heikin": 0.79,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 0.9
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 190.326,
        "saikou": 3.99,
        "heikin": 0.86,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 0.901
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 190.326,
        "saikou": 3.99,
        "heikin": 0.89,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 0.923
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 190.326,
        "saikou": 3.99,
        "heikin": 1.09,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 0.93
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 190.326,
        "saikou": 2.62,
        "heikin": 0.89,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 0.802
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 156.326,
        "saikou": 1.72,
        "heikin": 0.7,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 0.88
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 156.326,
        "saikou": 1.95,
        "heikin": 0.7,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.85
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 1.02,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 0.821
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 1.04,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.87
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 1.04,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.916
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 1.09,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.91
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.94,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 0.92
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.91,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 0.927
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.7,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 0.897
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.71,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 0.853
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 103.826,
        "saikou": 1.99,
        "heikin": 1.01,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 0.826
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 103.826,
        "saikou": 1.99,
        "heikin": 1.01,
        "boshuAvg30d": 46.2,
        "heikinAvg30d": 0.844
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 103.826,
        "saikou": 2.99,
        "heikin": 1.04,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 0.929
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 103.826,
        "saikou": 2.78,
        "heikin": 0.99,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 0.92
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 156.326,
        "saikou": 4.99,
        "heikin": 1.04,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 0.947
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 156.326,
        "saikou": 4.99,
        "heikin": 1.05,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.89
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 156.326,
        "saikou": 6.6,
        "heikin": 1.19,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 0.937
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 156.326,
        "saikou": 4.99,
        "heikin": 1.04,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 0.879
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 7.95,
        "heikin": 1.19,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.949
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 7.55,
        "heikin": 1.18,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.931
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.956
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 1.003
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 168.343,
        "saikou": 1.07,
        "heikin": 0.61,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.995
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.987
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.962
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.47,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.965
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.57,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.948
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.57,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.934
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.956
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.895
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 233.11,
        "saikou": 6.59,
        "heikin": 2.61,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 4.216
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 174.472,
        "saikou": 6.82,
        "heikin": 4.01,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 4.103
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 188.638,
        "saikou": 7.18,
        "heikin": 4.83,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 3.871
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 192.52,
        "saikou": 7.08,
        "heikin": 4.59,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 3.769
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 194.472,
        "saikou": 6.82,
        "heikin": 4.31,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 3.516
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 206.648,
        "saikou": 7.18,
        "heikin": 4.5,
        "boshuAvg30d": 166.6,
        "heikinAvg30d": 3.87
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 226.392,
        "saikou": 5.15,
        "heikin": 1.57,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 3.894
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 225.314,
        "saikou": 7.46,
        "heikin": 4.83,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 4.031
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 272.882,
        "saikou": 5.67,
        "heikin": 1.17,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 4.071
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 279.864,
        "saikou": 4.12,
        "heikin": 1.25,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 4.372
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 258.864,
        "saikou": 7.52,
        "heikin": 4.81,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 4.492
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 201.786,
        "saikou": 7.65,
        "heikin": 4.63,
        "boshuAvg30d": 167.6,
        "heikinAvg30d": 4.651
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 231.486,
        "saikou": 4.76,
        "heikin": 1.84,
        "boshuAvg30d": 170.6,
        "heikinAvg30d": 4.856
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 189.486,
        "saikou": 2.4,
        "heikin": 1.67,
        "boshuAvg30d": 171.6,
        "heikinAvg30d": 5.204
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 203.185,
        "saikou": 6.99,
        "heikin": 2.11,
        "boshuAvg30d": 172.6,
        "heikinAvg30d": 4.351
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 275.575,
        "saikou": 6.99,
        "heikin": 1.84,
        "boshuAvg30d": 173.6,
        "heikinAvg30d": 3.959
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 281.077,
        "saikou": 7.42,
        "heikin": 2.01,
        "boshuAvg30d": 173.6,
        "heikinAvg30d": 4.065
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 279.079,
        "saikou": 7.48,
        "heikin": 3.74,
        "boshuAvg30d": 173.6,
        "heikinAvg30d": 3.604
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 286.947,
        "saikou": 6.99,
        "heikin": 3.62,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 3.634
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 291.921,
        "saikou": 6.56,
        "heikin": 3.17,
        "boshuAvg30d": 177.7,
        "heikinAvg30d": 3.511
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 190.37,
        "saikou": 6.09,
        "heikin": 4.21,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 3.559
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 159.368,
        "saikou": 5.91,
        "heikin": 4.65,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 3.152
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 160.933,
        "saikou": 5.54,
        "heikin": 3.81,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 2.63
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 167.933,
        "saikou": 5.33,
        "heikin": 3.66,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 2.37
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 155.503,
        "saikou": 5.5,
        "heikin": 3.43,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 2.188
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 155.5,
        "saikou": 5.85,
        "heikin": 3.73,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 2.307
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 193.291,
        "saikou": 7.65,
        "heikin": 4.49,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 2.815
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 204.905,
        "saikou": 8.12,
        "heikin": 3.62,
        "boshuAvg30d": 177.7,
        "heikinAvg30d": 3.639
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 221.087,
        "saikou": 8.12,
        "heikin": 4.3,
        "boshuAvg30d": 177.7,
        "heikinAvg30d": 4.132
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 228.671,
        "saikou": 8.42,
        "heikin": 4.28,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 4.962
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 229.609,
        "saikou": 5.3,
        "heikin": 3.01,
        "boshuAvg30d": 172.7,
        "heikinAvg30d": 4.804
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 210.023,
        "saikou": 7.73,
        "heikin": 4.96,
        "boshuAvg30d": 172.7,
        "heikinAvg30d": 5.464
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 283.681,
        "saikou": 7.81,
        "heikin": 5.65,
        "boshuAvg30d": 172.7,
        "heikinAvg30d": 5.999
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 260.837,
        "saikou": 7.8,
        "heikin": 5.78,
        "boshuAvg30d": 171.7,
        "heikinAvg30d": 6.442
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 258.372,
        "saikou": 7.4,
        "heikin": 5.79,
        "boshuAvg30d": 171.7,
        "heikinAvg30d": 6.654
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 190.411,
        "saikou": 7.19,
        "heikin": 5.3,
        "boshuAvg30d": 170.7,
        "heikinAvg30d": 6.808
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 137.172,
        "saikou": 8.51,
        "heikin": 5.52,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 6.82
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 142.435,
        "saikou": 8.38,
        "heikin": 4.94,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 6.369
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 149.413,
        "saikou": 8.13,
        "heikin": 4.49,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 6.34
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 241.402,
        "saikou": 8.04,
        "heikin": 5.3,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 6.222
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 272.973,
        "saikou": 6.77,
        "heikin": 4.2,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 5.756
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 276.908,
        "saikou": 2.99,
        "heikin": 1.42,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 5.993
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 273.669,
        "saikou": 1.49,
        "heikin": 1.14,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 5.885
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 161.123,
        "saikou": 2.14,
        "heikin": 1.09,
        "boshuAvg30d": 170.7,
        "heikinAvg30d": 5.566
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 226.112,
        "saikou": 4.58,
        "heikin": 1.69,
        "boshuAvg30d": 170.7,
        "heikinAvg30d": 5.232
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 228.492,
        "saikou": 7.41,
        "heikin": 2.27,
        "boshuAvg30d": 170.6,
        "heikinAvg30d": 5.006
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 226.012,
        "saikou": 7.1,
        "heikin": 3.05,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 4.786
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 225.022,
        "saikou": 3.84,
        "heikin": 2.28,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 4.158
      }
    ]
  }
};
