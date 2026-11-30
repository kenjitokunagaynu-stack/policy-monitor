// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/10/31〜2026/11/29）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-11-30",
  "fetchedAt": "2026-11-30",
  "avgWindowLabel": "過去30日平均（2026/10/31〜2026/11/29）",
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
      "boshu": 1200,
      "ouatsu": 1655.413,
      "saikou": 9.5,
      "heikin": 2.28,
      "boshuAvg30d": 1161.6,
      "heikinAvg30d": 2.283
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1200,
      "ouatsu": 1823.316,
      "saikou": 10,
      "heikin": 2.12,
      "boshuAvg30d": 1161.6,
      "heikinAvg30d": 2.236
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1200,
      "ouatsu": 1795.324,
      "saikou": 9.3,
      "heikin": 2.05,
      "boshuAvg30d": 1161.6,
      "heikinAvg30d": 2.209
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1199,
      "ouatsu": 1816.146,
      "saikou": 9.3,
      "heikin": 1.97,
      "boshuAvg30d": 1160.6,
      "heikinAvg30d": 2.126
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 1193,
      "ouatsu": 1916.337,
      "saikou": 8.28,
      "heikin": 1.95,
      "boshuAvg30d": 1154.7,
      "heikinAvg30d": 2.163
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 1193,
      "ouatsu": 2054.261,
      "saikou": 9.3,
      "heikin": 2.11,
      "boshuAvg30d": 1154.7,
      "heikinAvg30d": 2.307
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1190,
      "ouatsu": 2133.896,
      "saikou": 9.3,
      "heikin": 2.03,
      "boshuAvg30d": 1163.1,
      "heikinAvg30d": 2.382
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1194,
      "ouatsu": 2228.776,
      "saikou": 7.4,
      "heikin": 2.38,
      "boshuAvg30d": 1167.1,
      "heikinAvg30d": 2.545
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1194,
      "ouatsu": 2175.446,
      "saikou": 7.34,
      "heikin": 2.35,
      "boshuAvg30d": 1167.1,
      "heikinAvg30d": 2.585
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1196,
      "ouatsu": 2068.433,
      "saikou": 7.53,
      "heikin": 2.39,
      "boshuAvg30d": 1169.1,
      "heikinAvg30d": 2.541
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1196,
      "ouatsu": 2091.606,
      "saikou": 8.08,
      "heikin": 2.52,
      "boshuAvg30d": 1169.1,
      "heikinAvg30d": 2.655
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1196,
      "ouatsu": 1902.506,
      "saikou": 8.81,
      "heikin": 2.68,
      "boshuAvg30d": 1169.1,
      "heikinAvg30d": 2.709
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1255,
      "ouatsu": 1917.885,
      "saikou": 10,
      "heikin": 2.78,
      "boshuAvg30d": 1228.1,
      "heikinAvg30d": 2.975
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1280,
      "ouatsu": 1837.832,
      "saikou": 10,
      "heikin": 3.45,
      "boshuAvg30d": 1253.1,
      "heikinAvg30d": 3.137
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1299,
      "ouatsu": 1823.133,
      "saikou": 10,
      "heikin": 3.67,
      "boshuAvg30d": 1272.1,
      "heikinAvg30d": 3.174
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1314,
      "ouatsu": 1774.812,
      "saikou": 10,
      "heikin": 3.71,
      "boshuAvg30d": 1287.2,
      "heikinAvg30d": 2.989
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1314,
      "ouatsu": 1761.647,
      "saikou": 10,
      "heikin": 3.19,
      "boshuAvg30d": 1287.2,
      "heikinAvg30d": 2.845
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1314,
      "ouatsu": 1819.212,
      "saikou": 10,
      "heikin": 2.73,
      "boshuAvg30d": 1291.1,
      "heikinAvg30d": 2.896
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1243,
      "ouatsu": 1862.769,
      "saikou": 9.91,
      "heikin": 2.64,
      "boshuAvg30d": 1243.1,
      "heikinAvg30d": 2.788
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1248,
      "ouatsu": 1766.7,
      "saikou": 9.97,
      "heikin": 3.01,
      "boshuAvg30d": 1248.0,
      "heikinAvg30d": 2.772
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1252,
      "ouatsu": 1973.236,
      "saikou": 9.99,
      "heikin": 3.24,
      "boshuAvg30d": 1252.1,
      "heikinAvg30d": 2.834
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1256,
      "ouatsu": 2058.659,
      "saikou": 9.91,
      "heikin": 2.96,
      "boshuAvg30d": 1255.9,
      "heikinAvg30d": 2.799
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1250,
      "ouatsu": 2015.718,
      "saikou": 9.8,
      "heikin": 2.51,
      "boshuAvg30d": 1249.7,
      "heikinAvg30d": 2.761
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1250,
      "ouatsu": 1963.921,
      "saikou": 9.91,
      "heikin": 2.47,
      "boshuAvg30d": 1249.6,
      "heikinAvg30d": 2.863
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1317,
      "ouatsu": 1954.866,
      "saikou": 10,
      "heikin": 2.72,
      "boshuAvg30d": 1230.6,
      "heikinAvg30d": 2.644
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1317,
      "ouatsu": 1889.515,
      "saikou": 10,
      "heikin": 2.87,
      "boshuAvg30d": 1230.6,
      "heikinAvg30d": 2.701
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1317,
      "ouatsu": 1930.475,
      "saikou": 10,
      "heikin": 2.51,
      "boshuAvg30d": 1230.6,
      "heikinAvg30d": 2.748
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1313,
      "ouatsu": 1948.001,
      "saikou": 9.99,
      "heikin": 2.59,
      "boshuAvg30d": 1226.7,
      "heikinAvg30d": 2.832
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1312,
      "ouatsu": 1998.913,
      "saikou": 10,
      "heikin": 3.29,
      "boshuAvg30d": 1225.6,
      "heikinAvg30d": 2.899
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1306,
      "ouatsu": 2080.905,
      "saikou": 9.99,
      "heikin": 3.17,
      "boshuAvg30d": 1219.6,
      "heikinAvg30d": 2.991
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1291,
      "ouatsu": 1981.109,
      "saikou": 9.97,
      "heikin": 2.57,
      "boshuAvg30d": 1276.5,
      "heikinAvg30d": 3.152
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1291,
      "ouatsu": 1854.228,
      "saikou": 10,
      "heikin": 3.92,
      "boshuAvg30d": 1276.5,
      "heikinAvg30d": 3.273
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1291,
      "ouatsu": 1569.752,
      "saikou": 10,
      "heikin": 4.01,
      "boshuAvg30d": 1276.5,
      "heikinAvg30d": 3.544
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1289,
      "ouatsu": 1619.088,
      "saikou": 10,
      "heikin": 4.74,
      "boshuAvg30d": 1274.5,
      "heikinAvg30d": 3.631
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1287,
      "ouatsu": 1562.247,
      "saikou": 10,
      "heikin": 4.46,
      "boshuAvg30d": 1268.2,
      "heikinAvg30d": 3.723
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1282,
      "ouatsu": 1499.453,
      "saikou": 10,
      "heikin": 4.55,
      "boshuAvg30d": 1259.4,
      "heikinAvg30d": 3.626
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1278,
      "ouatsu": 1573.703,
      "saikou": 10,
      "heikin": 4.83,
      "boshuAvg30d": 1255.3,
      "heikinAvg30d": 3.449
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1278,
      "ouatsu": 1644.35,
      "saikou": 10,
      "heikin": 4.63,
      "boshuAvg30d": 1255.3,
      "heikinAvg30d": 3.293
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1278,
      "ouatsu": 1752.149,
      "saikou": 10,
      "heikin": 4.3,
      "boshuAvg30d": 1255.3,
      "heikinAvg30d": 3.209
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1276,
      "ouatsu": 1845.797,
      "saikou": 10,
      "heikin": 4.06,
      "boshuAvg30d": 1253.4,
      "heikinAvg30d": 3.152
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1269,
      "ouatsu": 1794.494,
      "saikou": 10,
      "heikin": 4.06,
      "boshuAvg30d": 1246.3,
      "heikinAvg30d": 3.089
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1269,
      "ouatsu": 1829.302,
      "saikou": 9.9,
      "heikin": 3.71,
      "boshuAvg30d": 1246.3,
      "heikinAvg30d": 3.141
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1180,
      "ouatsu": 1701.145,
      "saikou": 9.5,
      "heikin": 3.27,
      "boshuAvg30d": 1160.2,
      "heikinAvg30d": 3.035
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1183,
      "ouatsu": 1917.231,
      "saikou": 9.98,
      "heikin": 3.34,
      "boshuAvg30d": 1163.2,
      "heikinAvg30d": 2.976
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1182,
      "ouatsu": 1650.016,
      "saikou": 10,
      "heikin": 4.13,
      "boshuAvg30d": 1162.2,
      "heikinAvg30d": 2.958
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1175,
      "ouatsu": 1832.527,
      "saikou": 10,
      "heikin": 3.14,
      "boshuAvg30d": 1155.3,
      "heikinAvg30d": 2.93
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 1167,
      "ouatsu": 1740.322,
      "saikou": 10,
      "heikin": 2.98,
      "boshuAvg30d": 1147.3,
      "heikinAvg30d": 2.87
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 1159,
      "ouatsu": 1705.581,
      "saikou": 9.5,
      "heikin": 2.95,
      "boshuAvg30d": 1139.3,
      "heikinAvg30d": 2.605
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
        "boshu": 50,
        "ouatsu": 112.918,
        "saikou": 8.88,
        "heikin": 1.92,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 3.096
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 50,
        "ouatsu": 159.968,
        "saikou": 9,
        "heikin": 1.77,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 3.283
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 50,
        "ouatsu": 120.968,
        "saikou": 6.13,
        "heikin": 2.06,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 2.974
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 50,
        "ouatsu": 122.918,
        "saikou": 9,
        "heikin": 1.82,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 3.291
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 49,
        "ouatsu": 164.918,
        "saikou": 4.02,
        "heikin": 1.45,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 3.621
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 49,
        "ouatsu": 164.918,
        "saikou": 9,
        "heikin": 1.16,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 3.237
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 49,
        "ouatsu": 188.108,
        "saikou": 4.02,
        "heikin": 1.42,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 3.657
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 49,
        "ouatsu": 177.108,
        "saikou": 4.02,
        "heikin": 2.94,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 4.556
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 49,
        "ouatsu": 223.418,
        "saikou": 4.02,
        "heikin": 2.94,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 4.673
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 49,
        "ouatsu": 177.118,
        "saikou": 4.02,
        "heikin": 2.91,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 4.499
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 49,
        "ouatsu": 221.418,
        "saikou": 4.02,
        "heikin": 2.97,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 4.421
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 49,
        "ouatsu": 220.418,
        "saikou": 4.02,
        "heikin": 2.99,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 4.126
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 50,
        "ouatsu": 194.108,
        "saikou": 4.02,
        "heikin": 2.67,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.571
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 51,
        "ouatsu": 233.408,
        "saikou": 4.33,
        "heikin": 3.97,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.569
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 51,
        "ouatsu": 196.008,
        "saikou": 4.02,
        "heikin": 3.34,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.884
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 51,
        "ouatsu": 244.308,
        "saikou": 7.22,
        "heikin": 6.71,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.838
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 51,
        "ouatsu": 190.918,
        "saikou": 4.03,
        "heikin": 2.77,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.784
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 51,
        "ouatsu": 90.908,
        "saikou": 9.8,
        "heikin": 2.92,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.433
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 52,
        "ouatsu": 155.963,
        "saikou": 9.91,
        "heikin": 4.4,
        "boshuAvg30d": 52.0,
        "heikinAvg30d": 4.219
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 53,
        "ouatsu": 114.908,
        "saikou": 9.8,
        "heikin": 2.62,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.609
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 53,
        "ouatsu": 163.908,
        "saikou": 9.8,
        "heikin": 2.89,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.589
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 54,
        "ouatsu": 153.995,
        "saikou": 9.91,
        "heikin": 5.31,
        "boshuAvg30d": 53.9,
        "heikinAvg30d": 3.79
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 54,
        "ouatsu": 114.908,
        "saikou": 9.8,
        "heikin": 3.6,
        "boshuAvg30d": 53.9,
        "heikinAvg30d": 3.899
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 54,
        "ouatsu": 122.94,
        "saikou": 9.91,
        "heikin": 3.45,
        "boshuAvg30d": 53.9,
        "heikinAvg30d": 4.064
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 53,
        "ouatsu": 201.023,
        "saikou": 9.91,
        "heikin": 3.61,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.217
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 53,
        "ouatsu": 193.013,
        "saikou": 9.91,
        "heikin": 4.49,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.335
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 53,
        "ouatsu": 114.908,
        "saikou": 9.8,
        "heikin": 2.96,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.59
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 52,
        "ouatsu": 170.963,
        "saikou": 9.91,
        "heikin": 4.23,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.575
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 52,
        "ouatsu": 129.908,
        "saikou": 9.8,
        "heikin": 2.41,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.344
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 51,
        "ouatsu": 129.908,
        "saikou": 9.8,
        "heikin": 1.49,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.163
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 51,
        "ouatsu": 127.918,
        "saikou": 1.14,
        "heikin": 1.14,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.61
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 51,
        "ouatsu": 173.963,
        "saikou": 9.8,
        "heikin": 3.67,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.453
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 117.908,
        "saikou": 9.8,
        "heikin": 5.95,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.043
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 92.908,
        "saikou": 9.8,
        "heikin": 5.75,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.032
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 131.973,
        "saikou": 4.14,
        "heikin": 4.11,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.768
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 117.908,
        "saikou": 5.91,
        "heikin": 5.82,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.607
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 171.973,
        "saikou": 6.03,
        "heikin": 5.88,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.14
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 132.908,
        "saikou": 3.51,
        "heikin": 3.49,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.9
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 208.918,
        "saikou": 3.57,
        "heikin": 3.54,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.821
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 208.918,
        "saikou": 1.02,
        "heikin": 1.02,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.89
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 205.918,
        "saikou": 1.06,
        "heikin": 1.06,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 5.068
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 190.918,
        "saikou": 4.02,
        "heikin": 2.32,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 4.547
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 115.918,
        "saikou": 4.48,
        "heikin": 1.76,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 4.78
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 52,
        "ouatsu": 127.908,
        "saikou": 9.8,
        "heikin": 2.23,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.894
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 51,
        "ouatsu": 117.908,
        "saikou": 9.8,
        "heikin": 2.44,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.922
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 52,
        "ouatsu": 166.908,
        "saikou": 9.8,
        "heikin": 2.02,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 5.021
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 51,
        "ouatsu": 113.95,
        "saikou": 1.62,
        "heikin": 1.62,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.638
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 52,
        "ouatsu": 125.918,
        "saikou": 9.45,
        "heikin": 2.7,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.306
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 124,
        "ouatsu": 105.61,
        "saikou": 7.63,
        "heikin": 4.38,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.598
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 124,
        "ouatsu": 105.646,
        "saikou": 10,
        "heikin": 6.44,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.944
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 124,
        "ouatsu": 105.61,
        "saikou": 8.64,
        "heikin": 5.1,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 5.085
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 124,
        "ouatsu": 107.57,
        "saikou": 7.28,
        "heikin": 4.13,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 5.155
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 124,
        "ouatsu": 105.586,
        "saikou": 7.56,
        "heikin": 4.3,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 5.001
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 124,
        "ouatsu": 103.656,
        "saikou": 7.54,
        "heikin": 4.55,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 4.516
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 123,
        "ouatsu": 104.27,
        "saikou": 7.46,
        "heikin": 4.36,
        "boshuAvg30d": 122.8,
        "heikinAvg30d": 4.527
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 124,
        "ouatsu": 105.77,
        "saikou": 7.15,
        "heikin": 4.28,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 4.108
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 123,
        "ouatsu": 109.768,
        "saikou": 7.01,
        "heikin": 4.06,
        "boshuAvg30d": 122.8,
        "heikinAvg30d": 4.128
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 124,
        "ouatsu": 109.768,
        "saikou": 6.58,
        "heikin": 3.54,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 4.251
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 124,
        "ouatsu": 111.568,
        "saikou": 5.92,
        "heikin": 3.46,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 4.197
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 124,
        "ouatsu": 109.918,
        "saikou": 5.13,
        "heikin": 3.26,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 4.084
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 131,
        "ouatsu": 111.568,
        "saikou": 4.5,
        "heikin": 3.08,
        "boshuAvg30d": 130.8,
        "heikinAvg30d": 4.2
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 134,
        "ouatsu": 110.068,
        "saikou": 4.72,
        "heikin": 3.49,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 4.166
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 138,
        "ouatsu": 109.768,
        "saikou": 4.73,
        "heikin": 3.13,
        "boshuAvg30d": 137.8,
        "heikinAvg30d": 4.756
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 140,
        "ouatsu": 110.068,
        "saikou": 4.5,
        "heikin": 3.38,
        "boshuAvg30d": 139.8,
        "heikinAvg30d": 4.869
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 140,
        "ouatsu": 111.568,
        "saikou": 3.99,
        "heikin": 2.18,
        "boshuAvg30d": 139.8,
        "heikinAvg30d": 4.71
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 140,
        "ouatsu": 134.099,
        "saikou": 5.37,
        "heikin": 3.11,
        "boshuAvg30d": 139.8,
        "heikinAvg30d": 5.027
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 62,
        "ouatsu": 123.194,
        "saikou": 4.01,
        "heikin": 3.6,
        "boshuAvg30d": 76.2,
        "heikinAvg30d": 4.539
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 63,
        "ouatsu": 124.677,
        "saikou": 5.6,
        "heikin": 5.15,
        "boshuAvg30d": 77.2,
        "heikinAvg30d": 4.603
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 65,
        "ouatsu": 143.145,
        "saikou": 6.77,
        "heikin": 4.74,
        "boshuAvg30d": 79.2,
        "heikinAvg30d": 4.886
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 66,
        "ouatsu": 117.319,
        "saikou": 7.18,
        "heikin": 5.24,
        "boshuAvg30d": 80.1,
        "heikinAvg30d": 5.068
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 66,
        "ouatsu": 119.278,
        "saikou": 7.18,
        "heikin": 5.09,
        "boshuAvg30d": 80.2,
        "heikinAvg30d": 5.088
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 66,
        "ouatsu": 115.698,
        "saikou": 7.18,
        "heikin": 5.01,
        "boshuAvg30d": 80.2,
        "heikinAvg30d": 5.161
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 147,
        "ouatsu": 119.344,
        "saikou": 10,
        "heikin": 6.48,
        "boshuAvg30d": 75.2,
        "heikinAvg30d": 5.37
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 147,
        "ouatsu": 119.344,
        "saikou": 10,
        "heikin": 6.17,
        "boshuAvg30d": 75.2,
        "heikinAvg30d": 5.282
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 147,
        "ouatsu": 132.11,
        "saikou": 10,
        "heikin": 5.2,
        "boshuAvg30d": 75.2,
        "heikinAvg30d": 4.601
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 146,
        "ouatsu": 119.54,
        "saikou": 6.37,
        "heikin": 4.51,
        "boshuAvg30d": 74.2,
        "heikinAvg30d": 4.776
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 146,
        "ouatsu": 73.34,
        "saikou": 10,
        "heikin": 5.9,
        "boshuAvg30d": 74.2,
        "heikinAvg30d": 4.633
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 145,
        "ouatsu": 115.56,
        "saikou": 4.47,
        "heikin": 2.97,
        "boshuAvg30d": 73.2,
        "heikinAvg30d": 4.032
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 139,
        "ouatsu": 115.56,
        "saikou": 3.82,
        "heikin": 2.72,
        "boshuAvg30d": 138.8,
        "heikinAvg30d": 4.074
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 139,
        "ouatsu": 79.596,
        "saikou": 3.5,
        "heikin": 2.79,
        "boshuAvg30d": 138.8,
        "heikinAvg30d": 4.401
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 139,
        "ouatsu": 87.8,
        "saikou": 3.59,
        "heikin": 2.75,
        "boshuAvg30d": 138.8,
        "heikinAvg30d": 4.437
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 139,
        "ouatsu": 104.548,
        "saikou": 5.73,
        "heikin": 3,
        "boshuAvg30d": 138.8,
        "heikinAvg30d": 4.12
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 138,
        "ouatsu": 109.844,
        "saikou": 4.2,
        "heikin": 2.94,
        "boshuAvg30d": 137.8,
        "heikinAvg30d": 4.5
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 136,
        "ouatsu": 104.698,
        "saikou": 5.75,
        "heikin": 2.94,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 3.739
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 136,
        "ouatsu": 107.812,
        "saikou": 5.75,
        "heikin": 3.02,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 3.359
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 136,
        "ouatsu": 108.308,
        "saikou": 3.5,
        "heikin": 2.93,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 3.06
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 136,
        "ouatsu": 109.808,
        "saikou": 3.53,
        "heikin": 2.92,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 3.092
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 135,
        "ouatsu": 109.808,
        "saikou": 3.99,
        "heikin": 2.76,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 3.126
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 135,
        "ouatsu": 131.809,
        "saikou": 3.53,
        "heikin": 3.01,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 3.321
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 135,
        "ouatsu": 107.809,
        "saikou": 4.5,
        "heikin": 3.56,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 3.412
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 46,
        "ouatsu": 111.764,
        "saikou": 5.27,
        "heikin": 3.12,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 2.899
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 46,
        "ouatsu": 111.764,
        "saikou": 5.37,
        "heikin": 4.2,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 3.438
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 46,
        "ouatsu": 61.068,
        "saikou": 1.22,
        "heikin": 0.86,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 3.489
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 45,
        "ouatsu": 73.068,
        "saikou": 4.47,
        "heikin": 2.72,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 4.253
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 44,
        "ouatsu": 73.068,
        "saikou": 6.38,
        "heikin": 3.57,
        "boshuAvg30d": 46.6,
        "heikinAvg30d": 4.135
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 81.918,
        "saikou": 6.57,
        "heikin": 6.39,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 5.027
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 157,
        "ouatsu": 500.073,
        "saikou": 2.31,
        "heikin": 1.11,
        "boshuAvg30d": 223.7,
        "heikinAvg30d": 1.495
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 157,
        "ouatsu": 522.605,
        "saikou": 2.05,
        "heikin": 1.09,
        "boshuAvg30d": 223.7,
        "heikinAvg30d": 1.44
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 157,
        "ouatsu": 537.545,
        "saikou": 1.91,
        "heikin": 1.03,
        "boshuAvg30d": 223.7,
        "heikinAvg30d": 1.63
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 157,
        "ouatsu": 584.518,
        "saikou": 1.47,
        "heikin": 0.79,
        "boshuAvg30d": 223.7,
        "heikinAvg30d": 1.229
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 155,
        "ouatsu": 539.559,
        "saikou": 1.54,
        "heikin": 0.77,
        "boshuAvg30d": 221.7,
        "heikinAvg30d": 1.247
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 155,
        "ouatsu": 541.336,
        "saikou": 1.55,
        "heikin": 0.79,
        "boshuAvg30d": 221.7,
        "heikinAvg30d": 1.507
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 153,
        "ouatsu": 587.49,
        "saikou": 1.67,
        "heikin": 0.8,
        "boshuAvg30d": 219.7,
        "heikinAvg30d": 1.33
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 155,
        "ouatsu": 625.933,
        "saikou": 1.75,
        "heikin": 0.98,
        "boshuAvg30d": 221.7,
        "heikinAvg30d": 1.459
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 155,
        "ouatsu": 625.386,
        "saikou": 1.69,
        "heikin": 0.93,
        "boshuAvg30d": 221.7,
        "heikinAvg30d": 1.622
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 156,
        "ouatsu": 589.62,
        "saikou": 2.12,
        "heikin": 0.95,
        "boshuAvg30d": 222.7,
        "heikinAvg30d": 1.487
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 156,
        "ouatsu": 601.07,
        "saikou": 2.67,
        "heikin": 1.06,
        "boshuAvg30d": 222.7,
        "heikinAvg30d": 1.603
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 156,
        "ouatsu": 435.802,
        "saikou": 5.01,
        "heikin": 1.45,
        "boshuAvg30d": 222.7,
        "heikinAvg30d": 1.731
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 176,
        "ouatsu": 441.584,
        "saikou": 6.31,
        "heikin": 2.06,
        "boshuAvg30d": 242.7,
        "heikinAvg30d": 2.264
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 184,
        "ouatsu": 311.706,
        "saikou": 4.34,
        "heikin": 2.28,
        "boshuAvg30d": 250.7,
        "heikinAvg30d": 2.458
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 188,
        "ouatsu": 322.509,
        "saikou": 3.07,
        "heikin": 2.16,
        "boshuAvg30d": 254.7,
        "heikinAvg30d": 2.624
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 193,
        "ouatsu": 268.529,
        "saikou": 2.9,
        "heikin": 2.07,
        "boshuAvg30d": 259.7,
        "heikinAvg30d": 2.364
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 193,
        "ouatsu": 349.559,
        "saikou": 2.21,
        "heikin": 1.47,
        "boshuAvg30d": 259.7,
        "heikinAvg30d": 1.929
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 193,
        "ouatsu": 569.524,
        "saikou": 2,
        "heikin": 1.16,
        "boshuAvg30d": 263.6,
        "heikinAvg30d": 2.496
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 183,
        "ouatsu": 578.351,
        "saikou": 2.24,
        "heikin": 1.22,
        "boshuAvg30d": 253.6,
        "heikinAvg30d": 1.918
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 183,
        "ouatsu": 584.653,
        "saikou": 3.36,
        "heikin": 1.47,
        "boshuAvg30d": 253.6,
        "heikinAvg30d": 1.832
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 183,
        "ouatsu": 564.796,
        "saikou": 1.47,
        "heikin": 1.04,
        "boshuAvg30d": 253.6,
        "heikinAvg30d": 1.783
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 183,
        "ouatsu": 542.183,
        "saikou": 1.64,
        "heikin": 1.05,
        "boshuAvg30d": 253.6,
        "heikinAvg30d": 1.757
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 180,
        "ouatsu": 536.511,
        "saikou": 1.53,
        "heikin": 0.93,
        "boshuAvg30d": 250.3,
        "heikinAvg30d": 1.808
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 180,
        "ouatsu": 523.161,
        "saikou": 1.5,
        "heikin": 0.77,
        "boshuAvg30d": 250.3,
        "heikinAvg30d": 2.051
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 178,
        "ouatsu": 517.227,
        "saikou": 1.47,
        "heikin": 0.61,
        "boshuAvg30d": 248.2,
        "heikinAvg30d": 1.495
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 178,
        "ouatsu": 517.131,
        "saikou": 1.47,
        "heikin": 0.6,
        "boshuAvg30d": 248.2,
        "heikinAvg30d": 1.479
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 178,
        "ouatsu": 555.495,
        "saikou": 1.58,
        "heikin": 0.64,
        "boshuAvg30d": 248.2,
        "heikinAvg30d": 1.811
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 178,
        "ouatsu": 616.059,
        "saikou": 4.2,
        "heikin": 1.04,
        "boshuAvg30d": 248.2,
        "heikinAvg30d": 1.579
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 177,
        "ouatsu": 662.827,
        "saikou": 2.55,
        "heikin": 1.19,
        "boshuAvg30d": 247.2,
        "heikinAvg30d": 1.823
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 177,
        "ouatsu": 767.426,
        "saikou": 3.61,
        "heikin": 1.87,
        "boshuAvg30d": 247.2,
        "heikinAvg30d": 1.869
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 175,
        "ouatsu": 854.262,
        "saikou": 2.54,
        "heikin": 1.36,
        "boshuAvg30d": 245.6,
        "heikinAvg30d": 1.959
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 175,
        "ouatsu": 618.724,
        "saikou": 3.82,
        "heikin": 1.61,
        "boshuAvg30d": 245.6,
        "heikinAvg30d": 1.97
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 175,
        "ouatsu": 589.568,
        "saikou": 3.2,
        "heikin": 1.69,
        "boshuAvg30d": 245.6,
        "heikinAvg30d": 2.053
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 175,
        "ouatsu": 590.333,
        "saikou": 2.84,
        "heikin": 1.46,
        "boshuAvg30d": 245.6,
        "heikinAvg30d": 2.059
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 175,
        "ouatsu": 588.013,
        "saikou": 3.53,
        "heikin": 1.37,
        "boshuAvg30d": 245.6,
        "heikinAvg30d": 2.003
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 175,
        "ouatsu": 554.833,
        "saikou": 3.24,
        "heikin": 1.59,
        "boshuAvg30d": 241.7,
        "heikinAvg30d": 2.15
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 177,
        "ouatsu": 473.869,
        "saikou": 7.18,
        "heikin": 1.58,
        "boshuAvg30d": 243.7,
        "heikinAvg30d": 1.942
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 177,
        "ouatsu": 578.77,
        "saikou": 6.63,
        "heikin": 1.96,
        "boshuAvg30d": 243.7,
        "heikinAvg30d": 1.86
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 177,
        "ouatsu": 559.207,
        "saikou": 3,
        "heikin": 1.03,
        "boshuAvg30d": 243.7,
        "heikinAvg30d": 1.87
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 177,
        "ouatsu": 635.712,
        "saikou": 5.98,
        "heikin": 1.27,
        "boshuAvg30d": 243.7,
        "heikinAvg30d": 1.767
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 176,
        "ouatsu": 576.404,
        "saikou": 6.23,
        "heikin": 1.46,
        "boshuAvg30d": 242.7,
        "heikinAvg30d": 1.835
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 176,
        "ouatsu": 635.149,
        "saikou": 2.98,
        "heikin": 1.32,
        "boshuAvg30d": 242.7,
        "heikinAvg30d": 1.998
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 175,
        "ouatsu": 558.65,
        "saikou": 4.6,
        "heikin": 1.05,
        "boshuAvg30d": 241.7,
        "heikinAvg30d": 1.801
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 175,
        "ouatsu": 586.218,
        "saikou": 3.25,
        "heikin": 1.2,
        "boshuAvg30d": 241.7,
        "heikinAvg30d": 1.799
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 175,
        "ouatsu": 472.682,
        "saikou": 2.82,
        "heikin": 1.13,
        "boshuAvg30d": 241.7,
        "heikinAvg30d": 1.929
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 173,
        "ouatsu": 663.817,
        "saikou": 2.79,
        "heikin": 0.94,
        "boshuAvg30d": 239.7,
        "heikinAvg30d": 2.032
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 171,
        "ouatsu": 625.562,
        "saikou": 2.93,
        "heikin": 0.83,
        "boshuAvg30d": 237.7,
        "heikinAvg30d": 2.218
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 170,
        "ouatsu": 461.487,
        "saikou": 5.06,
        "heikin": 2.08,
        "boshuAvg30d": 236.7,
        "heikinAvg30d": 1.998
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 243,
        "ouatsu": 314.747,
        "saikou": 9.3,
        "heikin": 1.64,
        "boshuAvg30d": 153.5,
        "heikinAvg30d": 2.071
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 243,
        "ouatsu": 340.726,
        "saikou": 2.3,
        "heikin": 1.58,
        "boshuAvg30d": 153.5,
        "heikinAvg30d": 1.974
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 243,
        "ouatsu": 334.884,
        "saikou": 9.3,
        "heikin": 1.53,
        "boshuAvg30d": 153.5,
        "heikinAvg30d": 2.007
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 242,
        "ouatsu": 313.857,
        "saikou": 9.3,
        "heikin": 1.54,
        "boshuAvg30d": 152.6,
        "heikinAvg30d": 2.052
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 242,
        "ouatsu": 415.719,
        "saikou": 1.99,
        "heikin": 1.5,
        "boshuAvg30d": 152.5,
        "heikinAvg30d": 2.094
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 241,
        "ouatsu": 417.797,
        "saikou": 9.3,
        "heikin": 1.35,
        "boshuAvg30d": 151.6,
        "heikinAvg30d": 2.071
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 240,
        "ouatsu": 426.917,
        "saikou": 9.3,
        "heikin": 1.02,
        "boshuAvg30d": 150.6,
        "heikinAvg30d": 2.034
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 240,
        "ouatsu": 413.477,
        "saikou": 1.75,
        "heikin": 0.89,
        "boshuAvg30d": 150.6,
        "heikinAvg30d": 1.996
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 240,
        "ouatsu": 406.716,
        "saikou": 2.89,
        "heikin": 1.2,
        "boshuAvg30d": 150.6,
        "heikinAvg30d": 1.887
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 240,
        "ouatsu": 410.023,
        "saikou": 3.05,
        "heikin": 1.68,
        "boshuAvg30d": 150.6,
        "heikinAvg30d": 1.953
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 240,
        "ouatsu": 412.065,
        "saikou": 3.31,
        "heikin": 1.63,
        "boshuAvg30d": 150.6,
        "heikinAvg30d": 1.886
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 240,
        "ouatsu": 404.413,
        "saikou": 1.4,
        "heikin": 0.94,
        "boshuAvg30d": 150.6,
        "heikinAvg30d": 1.92
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 250,
        "ouatsu": 428.63,
        "saikou": 1.79,
        "heikin": 1.57,
        "boshuAvg30d": 160.6,
        "heikinAvg30d": 2.16
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 255,
        "ouatsu": 424.656,
        "saikou": 3.39,
        "heikin": 2.7,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 2.208
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 258,
        "ouatsu": 433.856,
        "saikou": 5,
        "heikin": 3.8,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 2.348
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 260,
        "ouatsu": 432.356,
        "saikou": 5,
        "heikin": 2.72,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 2.378
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 260,
        "ouatsu": 434.346,
        "saikou": 5,
        "heikin": 3.02,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 2.374
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 260,
        "ouatsu": 430.426,
        "saikou": 9.37,
        "heikin": 1.82,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 2.498
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 265,
        "ouatsu": 430.441,
        "saikou": 9.37,
        "heikin": 1.67,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 2.442
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 265,
        "ouatsu": 333.172,
        "saikou": 9.37,
        "heikin": 2.93,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 2.884
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 265,
        "ouatsu": 351.961,
        "saikou": 9.37,
        "heikin": 3.07,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 3.011
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 265,
        "ouatsu": 411.747,
        "saikou": 6.62,
        "heikin": 2.91,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 2.985
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 264,
        "ouatsu": 416.735,
        "saikou": 6.02,
        "heikin": 2.82,
        "boshuAvg30d": 174.5,
        "heikinAvg30d": 2.991
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 263,
        "ouatsu": 415.746,
        "saikou": 6.68,
        "heikin": 2.75,
        "boshuAvg30d": 173.5,
        "heikinAvg30d": 3.291
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 259,
        "ouatsu": 386.55,
        "saikou": 9.37,
        "heikin": 3.3,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 3.764
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 259,
        "ouatsu": 348.434,
        "saikou": 9.37,
        "heikin": 3.41,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 3.682
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 259,
        "ouatsu": 357.877,
        "saikou": 9.37,
        "heikin": 2.01,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 2.649
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 259,
        "ouatsu": 364.387,
        "saikou": 9.47,
        "heikin": 1.35,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 2.609
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 259,
        "ouatsu": 382.152,
        "saikou": 9.47,
        "heikin": 1.85,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 2.604
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 259,
        "ouatsu": 378.085,
        "saikou": 9.47,
        "heikin": 1.92,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 2.704
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 257,
        "ouatsu": 297.949,
        "saikou": 9.47,
        "heikin": 1.5,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 2.915
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 257,
        "ouatsu": 345.119,
        "saikou": 9.47,
        "heikin": 3.62,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 2.813
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 257,
        "ouatsu": 260.353,
        "saikou": 9.47,
        "heikin": 4.88,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 2.897
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 256,
        "ouatsu": 190.969,
        "saikou": 9.47,
        "heikin": 5.34,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 3.534
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 256,
        "ouatsu": 137.124,
        "saikou": 9.47,
        "heikin": 5.06,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 3.43
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 255,
        "ouatsu": 108.184,
        "saikou": 9.47,
        "heikin": 3.23,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 2.96
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 253,
        "ouatsu": 210.889,
        "saikou": 9.47,
        "heikin": 6.07,
        "boshuAvg30d": 163.5,
        "heikinAvg30d": 2.973
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 253,
        "ouatsu": 212.852,
        "saikou": 9.47,
        "heikin": 5.89,
        "boshuAvg30d": 163.5,
        "heikinAvg30d": 2.935
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 253,
        "ouatsu": 261.276,
        "saikou": 9.47,
        "heikin": 5.11,
        "boshuAvg30d": 163.5,
        "heikinAvg30d": 2.352
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 253,
        "ouatsu": 275.097,
        "saikou": 9.47,
        "heikin": 4.88,
        "boshuAvg30d": 163.5,
        "heikinAvg30d": 2.441
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 253,
        "ouatsu": 251.233,
        "saikou": 9.47,
        "heikin": 4.82,
        "boshuAvg30d": 163.5,
        "heikinAvg30d": 2.277
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 253,
        "ouatsu": 263.318,
        "saikou": 9.47,
        "heikin": 3.12,
        "boshuAvg30d": 163.5,
        "heikinAvg30d": 2.178
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 255,
        "ouatsu": 241.321,
        "saikou": 9.47,
        "heikin": 3.14,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 2.057
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 255,
        "ouatsu": 425.672,
        "saikou": 6.15,
        "heikin": 3.78,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 2.272
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 255,
        "ouatsu": 334.589,
        "saikou": 9.47,
        "heikin": 6.13,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 2.261
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 253,
        "ouatsu": 286.364,
        "saikou": 9.47,
        "heikin": 3.81,
        "boshuAvg30d": 163.6,
        "heikinAvg30d": 2.214
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 252,
        "ouatsu": 268.356,
        "saikou": 9.47,
        "heikin": 3.4,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 2.127
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 249,
        "ouatsu": 331.988,
        "saikou": 5,
        "heikin": 2.85,
        "boshuAvg30d": 159.6,
        "heikinAvg30d": 2.058
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 61,
        "ouatsu": 1.998,
        "saikou": 7,
        "heikin": 7,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.29
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 61,
        "ouatsu": 0,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.716
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 61,
        "ouatsu": 0,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.244
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 61,
        "ouatsu": 1.998,
        "saikou": 7,
        "heikin": 7,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.802
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 60,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 3.749
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 61,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.594
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 61,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 5.489
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 61,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.481
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 61,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.797
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 61,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.938
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 61,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.914
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 61,
        "ouatsu": 1.998,
        "saikou": 7,
        "heikin": 7,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.542
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 65,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 5.418
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 66,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.8,
        "heikinAvg30d": 5.282
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 5.924
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 68,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 4.971
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 68,
        "ouatsu": 1.998,
        "saikou": 7,
        "heikin": 7,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.754
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 68,
        "ouatsu": 1.998,
        "saikou": 7,
        "heikin": 7,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 4.712
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 9.05,
        "heikin": 9.05,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.472
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.708
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.63
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.8
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.543
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.996
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 4.454
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.159
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.604
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.696
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.441
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 69,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.51
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 70,
        "ouatsu": 1.998,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.982
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 70,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.091
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 70,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.745
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 70,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.109
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 70,
        "ouatsu": 1.998,
        "saikou": 9.19,
        "heikin": 9.19,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.567
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 70,
        "ouatsu": 1.998,
        "saikou": 8.95,
        "heikin": 8.95,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.465
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 5.728
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 1.998,
        "saikou": 9.99,
        "heikin": 9.99,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.128
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 1.998,
        "saikou": 9.3,
        "heikin": 9.3,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 5.312
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 70,
        "ouatsu": 1.998,
        "saikou": 9.85,
        "heikin": 9.85,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 5.703
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 1.998,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.35
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 67,
        "ouatsu": 1.998,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 5.512
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 67,
        "ouatsu": 1.998,
        "saikou": 8.4,
        "heikin": 8.4,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 4.885
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 67,
        "ouatsu": 1.998,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 4.946
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 67,
        "ouatsu": 1.998,
        "saikou": 8.95,
        "heikin": 8.95,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 5.594
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 66,
        "ouatsu": 1.998,
        "saikou": 8.95,
        "heikin": 8.95,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 5.309
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 66,
        "ouatsu": 20.998,
        "saikou": 8.77,
        "heikin": 8.14,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 5.39
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 65,
        "ouatsu": 20.998,
        "saikou": 9.45,
        "heikin": 7.01,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 4.199
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 254,
        "ouatsu": 191.721,
        "saikou": 8.99,
        "heikin": 4.11,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 3.353
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 254,
        "ouatsu": 287.843,
        "saikou": 6.8,
        "heikin": 3.67,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 2.494
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 254,
        "ouatsu": 285.993,
        "saikou": 4.29,
        "heikin": 3.61,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 2.364
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 254,
        "ouatsu": 270.975,
        "saikou": 4.12,
        "heikin": 3.64,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 2.364
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 253,
        "ouatsu": 289.861,
        "saikou": 6.8,
        "heikin": 3.56,
        "boshuAvg30d": 235.9,
        "heikinAvg30d": 2.878
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 253,
        "ouatsu": 289.861,
        "saikou": 3.88,
        "heikin": 3.84,
        "boshuAvg30d": 235.9,
        "heikinAvg30d": 3.262
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 253,
        "ouatsu": 301.736,
        "saikou": 3.68,
        "heikin": 3.68,
        "boshuAvg30d": 235.9,
        "heikinAvg30d": 3.671
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 253,
        "ouatsu": 300.736,
        "saikou": 3.57,
        "heikin": 3.48,
        "boshuAvg30d": 235.9,
        "heikinAvg30d": 4.006
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 254,
        "ouatsu": 187.736,
        "saikou": 5.05,
        "heikin": 3.97,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 3.701
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 254,
        "ouatsu": 164.387,
        "saikou": 4.8,
        "heikin": 2.29,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 3.453
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 254,
        "ouatsu": 164.387,
        "saikou": 5,
        "heikin": 2.38,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 3.505
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 254,
        "ouatsu": 119.124,
        "saikou": 7.44,
        "heikin": 3.47,
        "boshuAvg30d": 236.9,
        "heikinAvg30d": 3.48
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 264,
        "ouatsu": 119.124,
        "saikou": 1.58,
        "heikin": 1.58,
        "boshuAvg30d": 246.9,
        "heikinAvg30d": 3.58
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 268,
        "ouatsu": 119.124,
        "saikou": 6.84,
        "heikin": 3.02,
        "boshuAvg30d": 250.9,
        "heikinAvg30d": 3.799
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 273,
        "ouatsu": 119.124,
        "saikou": 6.48,
        "heikin": 3.8,
        "boshuAvg30d": 255.9,
        "heikinAvg30d": 4.557
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 275,
        "ouatsu": 119.124,
        "saikou": 6.48,
        "heikin": 3.31,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 4.725
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 275,
        "ouatsu": 119.124,
        "saikou": 6.79,
        "heikin": 3.52,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 4.538
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 275,
        "ouatsu": 119.124,
        "saikou": 8.99,
        "heikin": 5.99,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 5.031
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 277,
        "ouatsu": 119.124,
        "saikou": 9.53,
        "heikin": 6.22,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 5.155
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 277,
        "ouatsu": 119.124,
        "saikou": 9.97,
        "heikin": 6.24,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 5.12
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 277,
        "ouatsu": 205.751,
        "saikou": 9.98,
        "heikin": 5.83,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 4.928
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 276,
        "ouatsu": 247.801,
        "saikou": 8.99,
        "heikin": 5.07,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 4.806
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 274,
        "ouatsu": 249.786,
        "saikou": 8.98,
        "heikin": 4.69,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 4.728
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 275,
        "ouatsu": 249.786,
        "saikou": 8.98,
        "heikin": 4.76,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 4.514
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 273,
        "ouatsu": 249.786,
        "saikou": 9.99,
        "heikin": 5.1,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 4.051
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 273,
        "ouatsu": 248.343,
        "saikou": 9.99,
        "heikin": 5.32,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 4.093
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 273,
        "ouatsu": 248.343,
        "saikou": 9.99,
        "heikin": 5.29,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 4.771
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 273,
        "ouatsu": 249.786,
        "saikou": 9.99,
        "heikin": 5.03,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 4.837
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 273,
        "ouatsu": 185.738,
        "saikou": 9.99,
        "heikin": 6.12,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 5.318
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 273,
        "ouatsu": 117.681,
        "saikou": 9.99,
        "heikin": 6.55,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 5.25
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 273,
        "ouatsu": 119.124,
        "saikou": 9.97,
        "heikin": 6.26,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 5.177
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 273,
        "ouatsu": 119.124,
        "saikou": 9.47,
        "heikin": 6.07,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 5.376
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 273,
        "ouatsu": 119.124,
        "saikou": 9.97,
        "heikin": 5.47,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 5.042
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 273,
        "ouatsu": 119.124,
        "saikou": 8.99,
        "heikin": 4.56,
        "boshuAvg30d": 264.5,
        "heikinAvg30d": 4.64
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 273,
        "ouatsu": 119.124,
        "saikou": 8.99,
        "heikin": 5.44,
        "boshuAvg30d": 260.2,
        "heikinAvg30d": 4.936
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 272,
        "ouatsu": 119.124,
        "saikou": 8.99,
        "heikin": 5.56,
        "boshuAvg30d": 259.2,
        "heikinAvg30d": 4.814
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 270,
        "ouatsu": 102.164,
        "saikou": 8.99,
        "heikin": 5.16,
        "boshuAvg30d": 257.2,
        "heikinAvg30d": 4.803
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 270,
        "ouatsu": 102.164,
        "saikou": 8.99,
        "heikin": 5.28,
        "boshuAvg30d": 257.2,
        "heikinAvg30d": 4.811
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 270,
        "ouatsu": 104.124,
        "saikou": 8.99,
        "heikin": 4.95,
        "boshuAvg30d": 257.2,
        "heikinAvg30d": 4.698
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 269,
        "ouatsu": 104.124,
        "saikou": 8.99,
        "heikin": 4.88,
        "boshuAvg30d": 256.2,
        "heikinAvg30d": 3.999
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 268,
        "ouatsu": 102.139,
        "saikou": 9.4,
        "heikin": 4.91,
        "boshuAvg30d": 255.2,
        "heikinAvg30d": 4.545
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 269,
        "ouatsu": 102.139,
        "saikou": 9.19,
        "heikin": 4.92,
        "boshuAvg30d": 256.2,
        "heikinAvg30d": 4.582
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 269,
        "ouatsu": 104.124,
        "saikou": 8.99,
        "heikin": 3.87,
        "boshuAvg30d": 256.2,
        "heikinAvg30d": 4.288
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 269,
        "ouatsu": 100.257,
        "saikou": 8.2,
        "heikin": 4.13,
        "boshuAvg30d": 256.2,
        "heikinAvg30d": 4.248
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 269,
        "ouatsu": 100.257,
        "saikou": 8.99,
        "heikin": 4.85,
        "boshuAvg30d": 256.2,
        "heikinAvg30d": 4.192
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 267,
        "ouatsu": 100.257,
        "saikou": 9.13,
        "heikin": 4.92,
        "boshuAvg30d": 254.2,
        "heikinAvg30d": 4.249
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 266,
        "ouatsu": 100.257,
        "saikou": 8.99,
        "heikin": 4.85,
        "boshuAvg30d": 253.2,
        "heikinAvg30d": 4.036
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 264,
        "ouatsu": 145.52,
        "saikou": 8.99,
        "heikin": 3.36,
        "boshuAvg30d": 251.2,
        "heikinAvg30d": 3.541
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 135.48,
        "saikou": 9.5,
        "heikin": 3.79,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 2.219
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 111.738,
        "saikou": 2.29,
        "heikin": 1.54,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 2.226
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 115.536,
        "saikou": 2.29,
        "heikin": 1.52,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 2.203
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 117.526,
        "saikou": 2.29,
        "heikin": 1.6,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 1.994
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 93.66,
        "saikou": 6.48,
        "heikin": 2.07,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 1.997
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 93.66,
        "saikou": 1.99,
        "heikin": 1.12,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 2.169
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 103,
        "ouatsu": 112.512,
        "saikou": 2.29,
        "heikin": 1.66,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 2.479
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 136.378,
        "saikou": 2,
        "heikin": 0.98,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 2.948
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 136.378,
        "saikou": 3.33,
        "heikin": 1.88,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 2.773
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 136.378,
        "saikou": 4.39,
        "heikin": 2.13,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 2.891
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 95.057,
        "saikou": 5.46,
        "heikin": 3.21,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.116
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 126.791,
        "saikou": 7.3,
        "heikin": 3.74,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.002
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 123.921,
        "saikou": 5.76,
        "heikin": 2.81,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 3.179
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 123.921,
        "saikou": 2.87,
        "heikin": 2.39,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 3.686
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 107,
        "ouatsu": 123.921,
        "saikou": 6.22,
        "heikin": 4.41,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.665
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 108,
        "ouatsu": 123.921,
        "saikou": 3.1,
        "heikin": 2.29,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 3.218
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 108,
        "ouatsu": 92.187,
        "saikou": 3.54,
        "heikin": 2.95,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 3.254
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 108,
        "ouatsu": 92.187,
        "saikou": 9.5,
        "heikin": 4.95,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 2.665
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 111,
        "ouatsu": 94.147,
        "saikou": 2.29,
        "heikin": 2.27,
        "boshuAvg30d": 124.3,
        "heikinAvg30d": 2.76
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 112,
        "ouatsu": 122.741,
        "saikou": 6.66,
        "heikin": 2.35,
        "boshuAvg30d": 125.3,
        "heikinAvg30d": 2.561
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 113,
        "ouatsu": 122.741,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 126.3,
        "heikinAvg30d": 2.642
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 114,
        "ouatsu": 122.741,
        "saikou": 3.69,
        "heikin": 1.79,
        "boshuAvg30d": 127.3,
        "heikinAvg30d": 2.445
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 114,
        "ouatsu": 122.741,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 127.3,
        "heikinAvg30d": 2.404
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 114,
        "ouatsu": 122.741,
        "saikou": 1.8,
        "heikin": 1.08,
        "boshuAvg30d": 127.3,
        "heikinAvg30d": 2.327
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 111,
        "ouatsu": 120.747,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 124.3,
        "heikinAvg30d": 2.198
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 111,
        "ouatsu": 108.797,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 124.3,
        "heikinAvg30d": 2.264
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 111,
        "ouatsu": 108.797,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 124.3,
        "heikinAvg30d": 2.42
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 111,
        "ouatsu": 110.757,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 124.3,
        "heikinAvg30d": 2.51
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 111,
        "ouatsu": 116.747,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 124.3,
        "heikinAvg30d": 2.461
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 110,
        "ouatsu": 122.741,
        "saikou": 2.69,
        "heikin": 1.75,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 2.78
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 110,
        "ouatsu": 122.741,
        "saikou": 6.48,
        "heikin": 2.58,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 3.181
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 110,
        "ouatsu": 94.147,
        "saikou": 3.5,
        "heikin": 3.48,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 3.542
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 110,
        "ouatsu": 86.193,
        "saikou": 9.5,
        "heikin": 6.06,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 3.694
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 110,
        "ouatsu": 86.193,
        "saikou": 9.5,
        "heikin": 6.3,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 4.285
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 110,
        "ouatsu": 86.193,
        "saikou": 9.5,
        "heikin": 6.5,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 4.877
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 110,
        "ouatsu": 86.193,
        "saikou": 9.5,
        "heikin": 6.04,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 4.663
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 95.027,
        "saikou": 9.5,
        "heikin": 5.89,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 4.728
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 95.027,
        "saikou": 9.5,
        "heikin": 5.94,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 4.256
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 95.027,
        "saikou": 9.5,
        "heikin": 5.32,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 4.023
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 97.017,
        "saikou": 9.5,
        "heikin": 5.09,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 3.817
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 109,
        "ouatsu": 97.017,
        "saikou": 9.5,
        "heikin": 4.91,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 4.077
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 109,
        "ouatsu": 97.017,
        "saikou": 9.5,
        "heikin": 5.68,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 4.156
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 107,
        "ouatsu": 97.017,
        "saikou": 9.5,
        "heikin": 4.27,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.712
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 107,
        "ouatsu": 97.017,
        "saikou": 7.45,
        "heikin": 2.57,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.357
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 107,
        "ouatsu": 97.017,
        "saikou": 9.5,
        "heikin": 4.33,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.132
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 107,
        "ouatsu": 144.618,
        "saikou": 9.5,
        "heikin": 4.52,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 2.823
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 106,
        "ouatsu": 144.618,
        "saikou": 9.5,
        "heikin": 3.76,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 2.881
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 170.072,
        "saikou": 9.5,
        "heikin": 2.72,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 2.361
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 40,
        "ouatsu": 201.343,
        "saikou": 7.55,
        "heikin": 1.1,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.823
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 40,
        "ouatsu": 201.343,
        "saikou": 1.99,
        "heikin": 0.98,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.79
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 40,
        "ouatsu": 201.343,
        "saikou": 5.65,
        "heikin": 1.02,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.765
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 40,
        "ouatsu": 201.343,
        "saikou": 5.65,
        "heikin": 1.07,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.72
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 40,
        "ouatsu": 201.343,
        "saikou": 2.99,
        "heikin": 1.04,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.741
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 40,
        "ouatsu": 201.343,
        "saikou": 1.6,
        "heikin": 0.92,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.784
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 40,
        "ouatsu": 198.343,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.811
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 40,
        "ouatsu": 186.8,
        "saikou": 1.6,
        "heikin": 0.77,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.785
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 40,
        "ouatsu": 198.343,
        "saikou": 4.99,
        "heikin": 0.82,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.826
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 40,
        "ouatsu": 198.343,
        "saikou": 1.6,
        "heikin": 0.77,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.846
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 40,
        "ouatsu": 198.343,
        "saikou": 4.99,
        "heikin": 1.04,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.868
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 40,
        "ouatsu": 198.343,
        "saikou": 4.99,
        "heikin": 1.17,
        "boshuAvg30d": 40.0,
        "heikinAvg30d": 0.832
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 42,
        "ouatsu": 215.343,
        "saikou": 1.7,
        "heikin": 0.94,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 0.911
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 43,
        "ouatsu": 188.343,
        "saikou": 6.99,
        "heikin": 1.13,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.849
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 44,
        "ouatsu": 191.343,
        "saikou": 1.6,
        "heikin": 0.88,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 0.863
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 45,
        "ouatsu": 189.343,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 0.877
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 45,
        "ouatsu": 188.343,
        "saikou": 6.99,
        "heikin": 1.27,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 0.873
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 45,
        "ouatsu": 201.343,
        "saikou": 8.5,
        "heikin": 1.41,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 0.766
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 47,
        "ouatsu": 181.343,
        "saikou": 1.6,
        "heikin": 0.84,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 0.889
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 48,
        "ouatsu": 168.343,
        "saikou": 7.55,
        "heikin": 0.82,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 0.848
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 48,
        "ouatsu": 172.343,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 0.835
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 49,
        "ouatsu": 168.343,
        "saikou": 1.6,
        "heikin": 0.72,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 0.875
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 49,
        "ouatsu": 153.8,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 0.914
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 49,
        "ouatsu": 153.8,
        "saikou": 1.6,
        "heikin": 0.68,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 0.904
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 48,
        "ouatsu": 152.8,
        "saikou": 1.6,
        "heikin": 0.7,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 0.92
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 48,
        "ouatsu": 152.8,
        "saikou": 1.6,
        "heikin": 0.71,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 0.922
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 48,
        "ouatsu": 172.343,
        "saikou": 1.6,
        "heikin": 0.78,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 0.896
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 47,
        "ouatsu": 176.343,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 0.873
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 47,
        "ouatsu": 142.8,
        "saikou": 1.6,
        "heikin": 0.72,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 0.849
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 46,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 0.861
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 43,
        "ouatsu": 168.343,
        "saikou": 1.6,
        "heikin": 0.78,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.93
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.915
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 43,
        "ouatsu": 142.8,
        "saikou": 7.95,
        "heikin": 0.88,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.94
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 43,
        "ouatsu": 142.8,
        "saikou": 7.95,
        "heikin": 0.88,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.884
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 42,
        "ouatsu": 145.8,
        "saikou": 6.6,
        "heikin": 0.86,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 0.961
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 42,
        "ouatsu": 145.8,
        "saikou": 4.95,
        "heikin": 0.82,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.926
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 41,
        "ouatsu": 161.343,
        "saikou": 9.19,
        "heikin": 1.51,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.988
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 41,
        "ouatsu": 164.343,
        "saikou": 9.19,
        "heikin": 1.44,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.966
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 41,
        "ouatsu": 158.343,
        "saikou": 9.19,
        "heikin": 1.47,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 1.0
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 41,
        "ouatsu": 159.343,
        "saikou": 7.99,
        "heikin": 1.35,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 1.054
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 41,
        "ouatsu": 156.343,
        "saikou": 7.99,
        "heikin": 1.4,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 1.023
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 41,
        "ouatsu": 157.343,
        "saikou": 7.99,
        "heikin": 1.41,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 1.006
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 41,
        "ouatsu": 201.343,
        "saikou": 7.99,
        "heikin": 1.45,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.926
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 41,
        "ouatsu": 201.343,
        "saikou": 6.6,
        "heikin": 1.27,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.934
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 41,
        "ouatsu": 201.343,
        "saikou": 6.6,
        "heikin": 1.27,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.918
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 215.343,
        "saikou": 5.65,
        "heikin": 1.24,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.891
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 41,
        "ouatsu": 215.343,
        "saikou": 7.55,
        "heikin": 1.28,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.942
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 40,
        "ouatsu": 188.343,
        "saikou": 5.65,
        "heikin": 1.21,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.873
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 168,
        "ouatsu": 91.523,
        "saikou": 8.89,
        "heikin": 2.33,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.235
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 168,
        "ouatsu": 93.447,
        "saikou": 8.32,
        "heikin": 2.23,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.064
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 168,
        "ouatsu": 93.445,
        "saikou": 8.36,
        "heikin": 2.25,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 3.866
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 168,
        "ouatsu": 95.441,
        "saikou": 8.38,
        "heikin": 2.13,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 3.737
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 167,
        "ouatsu": 103.693,
        "saikou": 8.28,
        "heikin": 2.32,
        "boshuAvg30d": 167.1,
        "heikinAvg30d": 3.419
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 167,
        "ouatsu": 239.692,
        "saikou": 8.53,
        "heikin": 3.96,
        "boshuAvg30d": 167.1,
        "heikinAvg30d": 3.74
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 168,
        "ouatsu": 212.522,
        "saikou": 6.8,
        "heikin": 4.62,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 3.921
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 168,
        "ouatsu": 280.576,
        "saikou": 7.4,
        "heikin": 5.29,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.105
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 168,
        "ouatsu": 285.703,
        "saikou": 7.34,
        "heikin": 5.09,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.173
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 168,
        "ouatsu": 280.798,
        "saikou": 7.53,
        "heikin": 5.74,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.471
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 168,
        "ouatsu": 285.7,
        "saikou": 8.08,
        "heikin": 5.74,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.638
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 168,
        "ouatsu": 285.699,
        "saikou": 8.81,
        "heikin": 6.63,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.724
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 171,
        "ouatsu": 281.609,
        "saikou": 10,
        "heikin": 7.56,
        "boshuAvg30d": 171.1,
        "heikinAvg30d": 4.866
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 172,
        "ouatsu": 324.608,
        "saikou": 10,
        "heikin": 7.74,
        "boshuAvg30d": 172.1,
        "heikinAvg30d": 5.172
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 173,
        "ouatsu": 324.606,
        "saikou": 10,
        "heikin": 7.54,
        "boshuAvg30d": 173.1,
        "heikinAvg30d": 4.223
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 174,
        "ouatsu": 285.165,
        "saikou": 10,
        "heikin": 7.7,
        "boshuAvg30d": 174.1,
        "heikinAvg30d": 3.754
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 174,
        "ouatsu": 273.604,
        "saikou": 10,
        "heikin": 7.59,
        "boshuAvg30d": 174.1,
        "heikinAvg30d": 3.838
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 174,
        "ouatsu": 179.603,
        "saikou": 10,
        "heikin": 5.89,
        "boshuAvg30d": 174.1,
        "heikinAvg30d": 3.498
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 177,
        "ouatsu": 178.208,
        "saikou": 9.5,
        "heikin": 5.73,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 3.38
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 178,
        "ouatsu": 197.084,
        "saikou": 9.36,
        "heikin": 6.27,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 3.197
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 179,
        "ouatsu": 246.593,
        "saikou": 8.37,
        "heikin": 7.2,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 3.416
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 180,
        "ouatsu": 292.532,
        "saikou": 4.02,
        "heikin": 3.61,
        "boshuAvg30d": 180.1,
        "heikinAvg30d": 3.161
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 180,
        "ouatsu": 299.961,
        "saikou": 3.19,
        "heikin": 2.63,
        "boshuAvg30d": 180.1,
        "heikinAvg30d": 2.672
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 180,
        "ouatsu": 258.051,
        "saikou": 2.82,
        "heikin": 2.53,
        "boshuAvg30d": 180.1,
        "heikinAvg30d": 2.472
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 179,
        "ouatsu": 205.391,
        "saikou": 2.06,
        "heikin": 2.06,
        "boshuAvg30d": 179.0,
        "heikinAvg30d": 2.317
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 179,
        "ouatsu": 199.655,
        "saikou": 1.79,
        "heikin": 1.79,
        "boshuAvg30d": 179.0,
        "heikinAvg30d": 2.446
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 179,
        "ouatsu": 238.604,
        "saikou": 3.19,
        "heikin": 2.99,
        "boshuAvg30d": 179.0,
        "heikinAvg30d": 2.845
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 178,
        "ouatsu": 138.168,
        "saikou": 7.24,
        "heikin": 5,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 3.505
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 178,
        "ouatsu": 303.403,
        "saikou": 8.68,
        "heikin": 7.76,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 3.86
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 176,
        "ouatsu": 293.163,
        "saikou": 9.54,
        "heikin": 9.2,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 4.577
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 173,
        "ouatsu": 173.214,
        "saikou": 9.54,
        "heikin": 6.67,
        "boshuAvg30d": 173.0,
        "heikinAvg30d": 4.653
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 173,
        "ouatsu": 267.214,
        "saikou": 10,
        "heikin": 8.69,
        "boshuAvg30d": 173.0,
        "heikinAvg30d": 5.172
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 173,
        "ouatsu": 164.008,
        "saikou": 10,
        "heikin": 6.87,
        "boshuAvg30d": 173.0,
        "heikinAvg30d": 5.876
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 172,
        "ouatsu": 290.215,
        "saikou": 10,
        "heikin": 8.73,
        "boshuAvg30d": 172.1,
        "heikinAvg30d": 6.328
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 172,
        "ouatsu": 242.178,
        "saikou": 10,
        "heikin": 8.73,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 6.548
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 171,
        "ouatsu": 260.715,
        "saikou": 10,
        "heikin": 8.84,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 6.646
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 170,
        "ouatsu": 248.628,
        "saikou": 10,
        "heikin": 8.96,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 6.633
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 170,
        "ouatsu": 247.98,
        "saikou": 10,
        "heikin": 8.64,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 6.238
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 170,
        "ouatsu": 253.448,
        "saikou": 10,
        "heikin": 8.66,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 6.218
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 170,
        "ouatsu": 253.78,
        "saikou": 10,
        "heikin": 8.37,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 6.119
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 169,
        "ouatsu": 271.633,
        "saikou": 10,
        "heikin": 8.21,
        "boshuAvg30d": 169.1,
        "heikinAvg30d": 5.733
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 169,
        "ouatsu": 273.611,
        "saikou": 8.74,
        "heikin": 7.37,
        "boshuAvg30d": 169.1,
        "heikinAvg30d": 5.922
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 170,
        "ouatsu": 269.01,
        "saikou": 8.44,
        "heikin": 6.86,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 5.778
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 171,
        "ouatsu": 265.054,
        "saikou": 9.98,
        "heikin": 6.77,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 5.478
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 171,
        "ouatsu": 263.154,
        "saikou": 10,
        "heikin": 7.83,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 5.118
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 171,
        "ouatsu": 180.154,
        "saikou": 10,
        "heikin": 6.43,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 5.014
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 170,
        "ouatsu": 178.17,
        "saikou": 10,
        "heikin": 6,
        "boshuAvg30d": 170.1,
        "heikinAvg30d": 4.799
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 170,
        "ouatsu": 179.337,
        "saikou": 9.49,
        "heikin": 5.73,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.091
      }
    ]
  }
};
