// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/02〜2026/12/01）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-02",
  "fetchedAt": "2026-12-01",
  "avgWindowLabel": "過去30日平均（2026/11/02〜2026/12/01）",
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
      "boshu": 1065,
      "ouatsu": 1860.125,
      "saikou": 8.5,
      "heikin": 1.84,
      "boshuAvg30d": 1170.0,
      "heikinAvg30d": 2.264
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1065,
      "ouatsu": 1974.73,
      "saikou": 10,
      "heikin": 1.8,
      "boshuAvg30d": 1170.0,
      "heikinAvg30d": 2.227
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1065,
      "ouatsu": 2013.705,
      "saikou": 10,
      "heikin": 1.67,
      "boshuAvg30d": 1170.0,
      "heikinAvg30d": 2.179
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1064,
      "ouatsu": 2031.764,
      "saikou": 8.87,
      "heikin": 1.56,
      "boshuAvg30d": 1169.0,
      "heikinAvg30d": 2.112
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 1059,
      "ouatsu": 1943.649,
      "saikou": 8.54,
      "heikin": 1.86,
      "boshuAvg30d": 1163.1,
      "heikinAvg30d": 2.146
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 1059,
      "ouatsu": 1911.85,
      "saikou": 7.93,
      "heikin": 1.83,
      "boshuAvg30d": 1163.1,
      "heikinAvg30d": 2.284
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1055,
      "ouatsu": 1999.864,
      "saikou": 7.6,
      "heikin": 1.86,
      "boshuAvg30d": 1171.5,
      "heikinAvg30d": 2.341
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1057,
      "ouatsu": 1973.952,
      "saikou": 9.04,
      "heikin": 2.39,
      "boshuAvg30d": 1175.4,
      "heikinAvg30d": 2.501
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1058,
      "ouatsu": 2011.337,
      "saikou": 8.09,
      "heikin": 1.99,
      "boshuAvg30d": 1175.5,
      "heikinAvg30d": 2.555
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1060,
      "ouatsu": 2018.046,
      "saikou": 9.8,
      "heikin": 2.14,
      "boshuAvg30d": 1177.5,
      "heikinAvg30d": 2.499
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1060,
      "ouatsu": 1942.984,
      "saikou": 9.8,
      "heikin": 1.78,
      "boshuAvg30d": 1177.5,
      "heikinAvg30d": 2.631
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1060,
      "ouatsu": 1786.271,
      "saikou": 8.1,
      "heikin": 1.7,
      "boshuAvg30d": 1177.5,
      "heikinAvg30d": 2.701
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1121,
      "ouatsu": 1813.421,
      "saikou": 9.18,
      "heikin": 2.3,
      "boshuAvg30d": 1236.5,
      "heikinAvg30d": 2.937
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1144,
      "ouatsu": 1700.774,
      "saikou": 10,
      "heikin": 2.77,
      "boshuAvg30d": 1261.5,
      "heikinAvg30d": 3.167
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1164,
      "ouatsu": 1722.376,
      "saikou": 9.91,
      "heikin": 2.82,
      "boshuAvg30d": 1280.5,
      "heikinAvg30d": 3.212
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1178,
      "ouatsu": 1835.744,
      "saikou": 9.8,
      "heikin": 2.55,
      "boshuAvg30d": 1295.5,
      "heikinAvg30d": 3.09
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1178,
      "ouatsu": 1726.278,
      "saikou": 9.99,
      "heikin": 3.28,
      "boshuAvg30d": 1295.5,
      "heikinAvg30d": 2.952
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1178,
      "ouatsu": 1714.068,
      "saikou": 10,
      "heikin": 2.5,
      "boshuAvg30d": 1299.3,
      "heikinAvg30d": 2.96
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1107,
      "ouatsu": 1784.079,
      "saikou": 10,
      "heikin": 2.69,
      "boshuAvg30d": 1251.3,
      "heikinAvg30d": 2.864
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1112,
      "ouatsu": 1852.969,
      "saikou": 10,
      "heikin": 3.66,
      "boshuAvg30d": 1256.3,
      "heikinAvg30d": 2.854
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1118,
      "ouatsu": 1634.846,
      "saikou": 10,
      "heikin": 3.16,
      "boshuAvg30d": 1260.3,
      "heikinAvg30d": 2.915
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1119,
      "ouatsu": 1590.668,
      "saikou": 10,
      "heikin": 3.13,
      "boshuAvg30d": 1264.2,
      "heikinAvg30d": 2.858
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1115,
      "ouatsu": 1717.845,
      "saikou": 10,
      "heikin": 2.55,
      "boshuAvg30d": 1257.9,
      "heikinAvg30d": 2.809
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1115,
      "ouatsu": 1689.952,
      "saikou": 10,
      "heikin": 2.39,
      "boshuAvg30d": 1257.9,
      "heikinAvg30d": 2.908
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1104,
      "ouatsu": 1609.27,
      "saikou": 10,
      "heikin": 1.97,
      "boshuAvg30d": 1242.1,
      "heikinAvg30d": 2.69
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1104,
      "ouatsu": 1615.349,
      "saikou": 10,
      "heikin": 2.19,
      "boshuAvg30d": 1242.1,
      "heikinAvg30d": 2.756
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1104,
      "ouatsu": 1690.15,
      "saikou": 10,
      "heikin": 2.22,
      "boshuAvg30d": 1242.1,
      "heikinAvg30d": 2.783
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1098,
      "ouatsu": 1657.526,
      "saikou": 10,
      "heikin": 2.96,
      "boshuAvg30d": 1238.0,
      "heikinAvg30d": 2.905
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1097,
      "ouatsu": 1532.972,
      "saikou": 10,
      "heikin": 3.26,
      "boshuAvg30d": 1237.0,
      "heikinAvg30d": 2.992
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1093,
      "ouatsu": 1542.441,
      "saikou": 10,
      "heikin": 3.84,
      "boshuAvg30d": 1231.1,
      "heikinAvg30d": 3.083
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1164,
      "ouatsu": 1531.708,
      "saikou": 9.99,
      "heikin": 3.26,
      "boshuAvg30d": 1285.2,
      "heikinAvg30d": 3.158
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1165,
      "ouatsu": 1495.388,
      "saikou": 9.99,
      "heikin": 4.13,
      "boshuAvg30d": 1285.3,
      "heikinAvg30d": 3.358
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1166,
      "ouatsu": 1476.131,
      "saikou": 10,
      "heikin": 4.42,
      "boshuAvg30d": 1285.3,
      "heikinAvg30d": 3.592
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1162,
      "ouatsu": 1349.719,
      "saikou": 10,
      "heikin": 4.46,
      "boshuAvg30d": 1283.2,
      "heikinAvg30d": 3.702
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1160,
      "ouatsu": 1448.541,
      "saikou": 10,
      "heikin": 4.37,
      "boshuAvg30d": 1276.9,
      "heikinAvg30d": 3.799
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1155,
      "ouatsu": 1536.16,
      "saikou": 10,
      "heikin": 4.56,
      "boshuAvg30d": 1268.1,
      "heikinAvg30d": 3.714
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1151,
      "ouatsu": 1675.481,
      "saikou": 9.9,
      "heikin": 4.29,
      "boshuAvg30d": 1264.1,
      "heikinAvg30d": 3.551
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1150,
      "ouatsu": 1678.04,
      "saikou": 9.95,
      "heikin": 4.25,
      "boshuAvg30d": 1264.0,
      "heikinAvg30d": 3.384
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1151,
      "ouatsu": 1721.49,
      "saikou": 9.73,
      "heikin": 4,
      "boshuAvg30d": 1264.1,
      "heikinAvg30d": 3.291
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1148,
      "ouatsu": 1747.035,
      "saikou": 9.66,
      "heikin": 3.53,
      "boshuAvg30d": 1262.0,
      "heikinAvg30d": 3.222
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1145,
      "ouatsu": 1805.848,
      "saikou": 10,
      "heikin": 3.51,
      "boshuAvg30d": 1255.2,
      "heikinAvg30d": 3.151
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1144,
      "ouatsu": 1860.524,
      "saikou": 9.75,
      "heikin": 3.25,
      "boshuAvg30d": 1255.1,
      "heikinAvg30d": 3.199
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1054,
      "ouatsu": 1885.776,
      "saikou": 9.99,
      "heikin": 2.83,
      "boshuAvg30d": 1169.0,
      "heikinAvg30d": 3.076
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1055,
      "ouatsu": 1904.937,
      "saikou": 9.8,
      "heikin": 2.87,
      "boshuAvg30d": 1171.9,
      "heikinAvg30d": 3.03
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1055,
      "ouatsu": 1819.652,
      "saikou": 9.99,
      "heikin": 2.69,
      "boshuAvg30d": 1170.9,
      "heikinAvg30d": 3.054
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1046,
      "ouatsu": 1829.009,
      "saikou": 9.99,
      "heikin": 2.46,
      "boshuAvg30d": 1163.9,
      "heikinAvg30d": 2.974
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 1036,
      "ouatsu": 1852.522,
      "saikou": 9.99,
      "heikin": 2.31,
      "boshuAvg30d": 1155.8,
      "heikinAvg30d": 2.912
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 1028,
      "ouatsu": 1844.818,
      "saikou": 9.15,
      "heikin": 2.5,
      "boshuAvg30d": 1147.8,
      "heikinAvg30d": 2.666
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
        "ouatsu": 135.95,
        "saikou": 8.5,
        "heikin": 2.29,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 2.987
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 125.95,
        "saikou": 8.98,
        "heikin": 2.45,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 3.195
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 128.818,
        "saikou": 8.6,
        "heikin": 1.97,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 2.91
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 128.818,
        "saikou": 8.87,
        "heikin": 2,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 3.303
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 131.818,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 3.615
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 131.818,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 3.334
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 131.14,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 3.825
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 133.108,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.683
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 131.05,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.794
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 135.008,
        "saikou": 9.8,
        "heikin": 2.47,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.702
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 135.008,
        "saikou": 9.8,
        "heikin": 1.88,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.54
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 133.018,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.178
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 130.018,
        "saikou": 9,
        "heikin": 2.26,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 4.616
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 105.018,
        "saikou": 8.85,
        "heikin": 4.64,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.701
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 130.108,
        "saikou": 9.8,
        "heikin": 3.32,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.955
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 128.118,
        "saikou": 9.8,
        "heikin": 3.25,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.006
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 128.818,
        "saikou": 8.8,
        "heikin": 6.77,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.829
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 129.818,
        "saikou": 6,
        "heikin": 2.68,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.433
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 139.818,
        "saikou": 9,
        "heikin": 3.08,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.356
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 129.818,
        "saikou": 9.8,
        "heikin": 3.88,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.622
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 114.858,
        "saikou": 9.8,
        "heikin": 3.41,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.613
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 153.858,
        "saikou": 9.8,
        "heikin": 3.11,
        "boshuAvg30d": 53.9,
        "heikinAvg30d": 3.914
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 150.908,
        "saikou": 9.8,
        "heikin": 3.07,
        "boshuAvg30d": 53.9,
        "heikinAvg30d": 3.963
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 145.918,
        "saikou": 9.91,
        "heikin": 3.26,
        "boshuAvg30d": 53.9,
        "heikinAvg30d": 4.128
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 153.818,
        "saikou": 9,
        "heikin": 2.85,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.237
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 151.808,
        "saikou": 9.8,
        "heikin": 3.1,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.435
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 155.808,
        "saikou": 9.8,
        "heikin": 3,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 3.648
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 163.818,
        "saikou": 9.5,
        "heikin": 4.99,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.715
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 129.818,
        "saikou": 9,
        "heikin": 2.5,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.441
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 90.918,
        "saikou": 9.5,
        "heikin": 3.31,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.143
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 127.918,
        "saikou": 1.35,
        "heikin": 1.34,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.57
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 93.918,
        "saikou": 9.8,
        "heikin": 6.85,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.722
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 101.808,
        "saikou": 9.8,
        "heikin": 7.24,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.439
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 58.808,
        "saikou": 9.8,
        "heikin": 6.18,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.382
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 58.808,
        "saikou": 9.47,
        "heikin": 6.02,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.123
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 101.808,
        "saikou": 9.8,
        "heikin": 7.16,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.009
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 134.808,
        "saikou": 9.8,
        "heikin": 6.05,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.491
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 132.818,
        "saikou": 5.68,
        "heikin": 5.49,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.082
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 130.918,
        "saikou": 5.61,
        "heikin": 5.29,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.954
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 130.918,
        "saikou": 4.99,
        "heikin": 2.76,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.931
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 129.818,
        "saikou": 4.87,
        "heikin": 3.03,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.164
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 129.818,
        "saikou": 4.99,
        "heikin": 2.76,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.628
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 134.808,
        "saikou": 4.48,
        "heikin": 2.74,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.741
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 132.818,
        "saikou": 9.8,
        "heikin": 3.93,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.914
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 95.818,
        "saikou": 8.8,
        "heikin": 4.28,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.954
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 95.818,
        "saikou": 8.95,
        "heikin": 3.67,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 5.001
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 93.918,
        "saikou": 8.9,
        "heikin": 3.79,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.601
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 93.918,
        "saikou": 9.15,
        "heikin": 3.9,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.337
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 92.59,
        "saikou": 7.34,
        "heikin": 6.18,
        "boshuAvg30d": 112.4,
        "heikinAvg30d": 4.577
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 103.296,
        "saikou": 10,
        "heikin": 7,
        "boshuAvg30d": 112.4,
        "heikinAvg30d": 4.873
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 92.626,
        "saikou": 10,
        "heikin": 8.43,
        "boshuAvg30d": 112.4,
        "heikinAvg30d": 5.103
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 94.55,
        "saikou": 8.54,
        "heikin": 6.21,
        "boshuAvg30d": 112.4,
        "heikinAvg30d": 5.027
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 103.236,
        "saikou": 8.54,
        "heikin": 5.09,
        "boshuAvg30d": 112.4,
        "heikinAvg30d": 4.896
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 92.566,
        "saikou": 7.43,
        "heikin": 5.37,
        "boshuAvg30d": 112.4,
        "heikinAvg30d": 4.46
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 93.05,
        "saikou": 7.45,
        "heikin": 5.35,
        "boshuAvg30d": 122.9,
        "heikinAvg30d": 4.429
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 105.22,
        "saikou": 7.43,
        "heikin": 4.43,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 3.971
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 109.218,
        "saikou": 7.34,
        "heikin": 4.24,
        "boshuAvg30d": 122.9,
        "heikinAvg30d": 3.975
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 96.618,
        "saikou": 7.27,
        "heikin": 5.66,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 4.092
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 62.548,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 4.035
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 60.898,
        "saikou": 1.59,
        "heikin": 1.47,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 3.884
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 73.218,
        "saikou": 4.5,
        "heikin": 3.54,
        "boshuAvg30d": 130.8,
        "heikinAvg30d": 4.014
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 69.753,
        "saikou": 4.5,
        "heikin": 3.63,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 4.003
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 73.218,
        "saikou": 4.5,
        "heikin": 3.62,
        "boshuAvg30d": 137.8,
        "heikinAvg30d": 4.607
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 85.518,
        "saikou": 5.37,
        "heikin": 3.56,
        "boshuAvg30d": 139.8,
        "heikinAvg30d": 4.806
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 109.254,
        "saikou": 8.72,
        "heikin": 4.61,
        "boshuAvg30d": 139.8,
        "heikinAvg30d": 4.607
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 107.754,
        "saikou": 10,
        "heikin": 5.51,
        "boshuAvg30d": 139.8,
        "heikinAvg30d": 4.867
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 109.254,
        "saikou": 10,
        "heikin": 6.71,
        "boshuAvg30d": 76.1,
        "heikinAvg30d": 4.398
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 100.58,
        "saikou": 10,
        "heikin": 5.33,
        "boshuAvg30d": 77.1,
        "heikinAvg30d": 4.577
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 96.625,
        "saikou": 10,
        "heikin": 7.41,
        "boshuAvg30d": 79.1,
        "heikinAvg30d": 4.844
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 68.869,
        "saikou": 10,
        "heikin": 7.45,
        "boshuAvg30d": 80.1,
        "heikinAvg30d": 5.041
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 70.828,
        "saikou": 10,
        "heikin": 7.9,
        "boshuAvg30d": 80.1,
        "heikinAvg30d": 5.066
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 69.178,
        "saikou": 10,
        "heikin": 6.74,
        "boshuAvg30d": 80.1,
        "heikinAvg30d": 5.135
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 68.898,
        "saikou": 10,
        "heikin": 8.27,
        "boshuAvg30d": 78.0,
        "heikinAvg30d": 5.442
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 81.498,
        "saikou": 10,
        "heikin": 6.09,
        "boshuAvg30d": 78.0,
        "heikinAvg30d": 5.235
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 72.824,
        "saikou": 10,
        "heikin": 7.44,
        "boshuAvg30d": 78.0,
        "heikinAvg30d": 4.598
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 74.82,
        "saikou": 10,
        "heikin": 7.01,
        "boshuAvg30d": 77.0,
        "heikinAvg30d": 4.794
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 71.504,
        "saikou": 6.17,
        "heikin": 4.56,
        "boshuAvg30d": 77.1,
        "heikinAvg30d": 4.792
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 100.61,
        "saikou": 4.05,
        "heikin": 3.24,
        "boshuAvg30d": 76.0,
        "heikinAvg30d": 4.062
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 76.61,
        "saikou": 3.53,
        "heikin": 2.81,
        "boshuAvg30d": 138.9,
        "heikinAvg30d": 3.94
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 62.65,
        "saikou": 3.99,
        "heikin": 2.1,
        "boshuAvg30d": 138.9,
        "heikinAvg30d": 4.168
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 60.654,
        "saikou": 3.99,
        "heikin": 3.19,
        "boshuAvg30d": 138.9,
        "heikinAvg30d": 4.184
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 43.393,
        "saikou": 3.99,
        "heikin": 2.28,
        "boshuAvg30d": 138.9,
        "heikinAvg30d": 3.843
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 54.897,
        "saikou": 3.99,
        "heikin": 2.15,
        "boshuAvg30d": 137.9,
        "heikinAvg30d": 4.26
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 53.748,
        "saikou": 2.59,
        "heikin": 1.48,
        "boshuAvg30d": 135.9,
        "heikinAvg30d": 3.542
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 56.862,
        "saikou": 1.91,
        "heikin": 1.32,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 3.18
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 59.158,
        "saikou": 2.11,
        "heikin": 1.42,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 2.912
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 58.858,
        "saikou": 1.9,
        "heikin": 1.3,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 3.055
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 70.858,
        "saikou": 3.66,
        "heikin": 2.72,
        "boshuAvg30d": 134.9,
        "heikinAvg30d": 3.06
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 107.259,
        "saikou": 3.4,
        "heikin": 2.78,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 3.265
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 131.259,
        "saikou": 3.65,
        "heikin": 3.09,
        "boshuAvg30d": 134.9,
        "heikinAvg30d": 3.386
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 157.864,
        "saikou": 2.65,
        "heikin": 2.53,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 2.839
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 111.214,
        "saikou": 2.59,
        "heikin": 2.47,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 3.211
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 133.218,
        "saikou": 2.6,
        "heikin": 2.56,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 3.283
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 122.548,
        "saikou": 3.53,
        "heikin": 3.03,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 4.15
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 131.868,
        "saikou": 3.94,
        "heikin": 3.18,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 4.162
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 95.398,
        "saikou": 6.41,
        "heikin": 5.5,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 5.02
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 596.423,
        "saikou": 1.53,
        "heikin": 0.48,
        "boshuAvg30d": 221.8,
        "heikinAvg30d": 1.4
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 611.625,
        "saikou": 1.57,
        "heikin": 0.83,
        "boshuAvg30d": 221.8,
        "heikinAvg30d": 1.396
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 640.436,
        "saikou": 1.54,
        "heikin": 0.85,
        "boshuAvg30d": 221.8,
        "heikinAvg30d": 1.547
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 651.515,
        "saikou": 1.27,
        "heikin": 0.71,
        "boshuAvg30d": 221.7,
        "heikinAvg30d": 1.148
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 656.585,
        "saikou": 1.57,
        "heikin": 0.79,
        "boshuAvg30d": 219.8,
        "heikinAvg30d": 1.195
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 630.298,
        "saikou": 1.6,
        "heikin": 0.83,
        "boshuAvg30d": 219.7,
        "heikinAvg30d": 1.443
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 629.389,
        "saikou": 1.59,
        "heikin": 0.81,
        "boshuAvg30d": 217.7,
        "heikinAvg30d": 1.253
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 635.826,
        "saikou": 1.83,
        "heikin": 0.9,
        "boshuAvg30d": 219.7,
        "heikinAvg30d": 1.392
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 650.396,
        "saikou": 1.5,
        "heikin": 0.78,
        "boshuAvg30d": 219.7,
        "heikinAvg30d": 1.555
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 653.772,
        "saikou": 1.35,
        "heikin": 0.73,
        "boshuAvg30d": 220.7,
        "heikinAvg30d": 1.415
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 653.772,
        "saikou": 1.13,
        "heikin": 0.46,
        "boshuAvg30d": 220.7,
        "heikinAvg30d": 1.539
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 497.699,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 220.7,
        "heikinAvg30d": 1.68
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 407.445,
        "saikou": 4.83,
        "heikin": 0.94,
        "boshuAvg30d": 240.8,
        "heikinAvg30d": 2.153
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 350.033,
        "saikou": 5.15,
        "heikin": 2.16,
        "boshuAvg30d": 248.8,
        "heikinAvg30d": 2.458
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 370.522,
        "saikou": 5.02,
        "heikin": 2.13,
        "boshuAvg30d": 252.8,
        "heikinAvg30d": 2.628
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 500.113,
        "saikou": 2.59,
        "heikin": 1.74,
        "boshuAvg30d": 257.8,
        "heikinAvg30d": 2.402
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 438.29,
        "saikou": 2.01,
        "heikin": 1.25,
        "boshuAvg30d": 257.8,
        "heikinAvg30d": 1.952
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 406.376,
        "saikou": 1.87,
        "heikin": 1.5,
        "boshuAvg30d": 261.6,
        "heikinAvg30d": 2.515
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 546.156,
        "saikou": 2.43,
        "heikin": 1.03,
        "boshuAvg30d": 251.7,
        "heikinAvg30d": 1.951
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 577.268,
        "saikou": 6.81,
        "heikin": 2.37,
        "boshuAvg30d": 251.7,
        "heikinAvg30d": 1.87
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 561.167,
        "saikou": 5.32,
        "heikin": 2.18,
        "boshuAvg30d": 251.7,
        "heikinAvg30d": 1.806
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 555.192,
        "saikou": 5.87,
        "heikin": 2.23,
        "boshuAvg30d": 251.6,
        "heikinAvg30d": 1.75
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 539.895,
        "saikou": 6.13,
        "heikin": 2.17,
        "boshuAvg30d": 248.2,
        "heikinAvg30d": 1.79
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 545.988,
        "saikou": 2.43,
        "heikin": 1.33,
        "boshuAvg30d": 248.3,
        "heikinAvg30d": 2.031
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 511.193,
        "saikou": 1.19,
        "heikin": 0.54,
        "boshuAvg30d": 246.3,
        "heikinAvg30d": 1.463
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 534.815,
        "saikou": 1.44,
        "heikin": 0.6,
        "boshuAvg30d": 246.3,
        "heikinAvg30d": 1.44
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 570.806,
        "saikou": 6.81,
        "heikin": 1.25,
        "boshuAvg30d": 246.3,
        "heikinAvg30d": 1.778
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 538.481,
        "saikou": 6.64,
        "heikin": 1.6,
        "boshuAvg30d": 246.3,
        "heikinAvg30d": 1.592
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 523.025,
        "saikou": 2.21,
        "heikin": 1.04,
        "boshuAvg30d": 245.3,
        "heikinAvg30d": 1.841
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 492.186,
        "saikou": 5.73,
        "heikin": 2.72,
        "boshuAvg30d": 245.3,
        "heikinAvg30d": 1.888
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 500.736,
        "saikou": 3.73,
        "heikin": 1.83,
        "boshuAvg30d": 243.7,
        "heikinAvg30d": 1.864
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 525.865,
        "saikou": 3.04,
        "heikin": 1.27,
        "boshuAvg30d": 243.7,
        "heikinAvg30d": 1.882
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 544.291,
        "saikou": 2.25,
        "heikin": 1.16,
        "boshuAvg30d": 243.7,
        "heikinAvg30d": 1.952
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 548.381,
        "saikou": 2.34,
        "heikin": 1.25,
        "boshuAvg30d": 243.7,
        "heikinAvg30d": 2.007
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 592.95,
        "saikou": 7.04,
        "heikin": 1.72,
        "boshuAvg30d": 243.7,
        "heikinAvg30d": 1.976
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 562.447,
        "saikou": 2.12,
        "heikin": 1.33,
        "boshuAvg30d": 239.9,
        "heikinAvg30d": 2.13
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 570.08,
        "saikou": 2.12,
        "heikin": 1.11,
        "boshuAvg30d": 241.8,
        "heikinAvg30d": 1.904
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 580.183,
        "saikou": 1.72,
        "heikin": 0.98,
        "boshuAvg30d": 241.8,
        "heikinAvg30d": 1.85
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 557.291,
        "saikou": 1.71,
        "heikin": 0.98,
        "boshuAvg30d": 241.8,
        "heikinAvg30d": 1.817
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 598.995,
        "saikou": 2.8,
        "heikin": 0.74,
        "boshuAvg30d": 241.8,
        "heikinAvg30d": 1.725
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 583.679,
        "saikou": 1.54,
        "heikin": 0.65,
        "boshuAvg30d": 240.8,
        "heikinAvg30d": 1.794
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 605.598,
        "saikou": 1.22,
        "heikin": 0.65,
        "boshuAvg30d": 240.8,
        "heikinAvg30d": 1.967
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 570.752,
        "saikou": 1.56,
        "heikin": 0.73,
        "boshuAvg30d": 239.8,
        "heikinAvg30d": 1.767
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 622.987,
        "saikou": 1.29,
        "heikin": 0.68,
        "boshuAvg30d": 239.8,
        "heikinAvg30d": 1.746
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 538.462,
        "saikou": 0.85,
        "heikin": 0.5,
        "boshuAvg30d": 239.8,
        "heikinAvg30d": 1.879
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 560.943,
        "saikou": 1.9,
        "heikin": 0.89,
        "boshuAvg30d": 237.8,
        "heikinAvg30d": 1.976
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 561.295,
        "saikou": 1.71,
        "heikin": 0.96,
        "boshuAvg30d": 235.8,
        "heikinAvg30d": 2.136
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 645.652,
        "saikou": 1.98,
        "heikin": 0.84,
        "boshuAvg30d": 234.8,
        "heikinAvg30d": 2.032
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 111,
        "ouatsu": 348.869,
        "saikou": 3.12,
        "heikin": 1.4,
        "boshuAvg30d": 161.4,
        "heikinAvg30d": 2.08
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 111,
        "ouatsu": 365.013,
        "saikou": 2.86,
        "heikin": 1.62,
        "boshuAvg30d": 161.4,
        "heikinAvg30d": 1.949
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 111,
        "ouatsu": 371.039,
        "saikou": 2.82,
        "heikin": 1.63,
        "boshuAvg30d": 161.4,
        "heikinAvg30d": 1.971
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 111,
        "ouatsu": 364.345,
        "saikou": 2.89,
        "heikin": 1.47,
        "boshuAvg30d": 160.4,
        "heikinAvg30d": 2.019
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 110,
        "ouatsu": 348.744,
        "saikou": 2.48,
        "heikin": 1.58,
        "boshuAvg30d": 160.4,
        "heikinAvg30d": 2.054
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 110,
        "ouatsu": 350.604,
        "saikou": 2.46,
        "heikin": 1.56,
        "boshuAvg30d": 159.4,
        "heikinAvg30d": 2.046
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 108,
        "ouatsu": 394.227,
        "saikou": 2.56,
        "heikin": 1.46,
        "boshuAvg30d": 158.4,
        "heikinAvg30d": 2.006
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 108,
        "ouatsu": 340.933,
        "saikou": 2.58,
        "heikin": 1.24,
        "boshuAvg30d": 158.4,
        "heikinAvg30d": 1.958
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 108,
        "ouatsu": 322.015,
        "saikou": 3.63,
        "heikin": 1.15,
        "boshuAvg30d": 158.4,
        "heikinAvg30d": 1.865
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 108,
        "ouatsu": 300.115,
        "saikou": 3.63,
        "heikin": 1.15,
        "boshuAvg30d": 158.4,
        "heikinAvg30d": 1.952
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 108,
        "ouatsu": 302.105,
        "saikou": 3.63,
        "heikin": 0.93,
        "boshuAvg30d": 158.4,
        "heikinAvg30d": 1.885
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 108,
        "ouatsu": 308.931,
        "saikou": 3.63,
        "heikin": 0.95,
        "boshuAvg30d": 158.4,
        "heikinAvg30d": 1.901
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 118,
        "ouatsu": 413.466,
        "saikou": 3.72,
        "heikin": 1.63,
        "boshuAvg30d": 168.4,
        "heikinAvg30d": 2.218
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 122,
        "ouatsu": 411.495,
        "saikou": 1.79,
        "heikin": 1.45,
        "boshuAvg30d": 173.3,
        "heikinAvg30d": 2.343
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 125,
        "ouatsu": 396.372,
        "saikou": 1.87,
        "heikin": 1.49,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 2.497
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 127,
        "ouatsu": 404.072,
        "saikou": 5.31,
        "heikin": 1.53,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 2.498
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 127,
        "ouatsu": 408.061,
        "saikou": 6.86,
        "heikin": 2.25,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 2.511
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 127,
        "ouatsu": 406.062,
        "saikou": 9.47,
        "heikin": 2.25,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 2.524
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 132,
        "ouatsu": 371.945,
        "saikou": 9.47,
        "heikin": 2.66,
        "boshuAvg30d": 183.3,
        "heikinAvg30d": 2.441
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 132,
        "ouatsu": 320.629,
        "saikou": 9.47,
        "heikin": 3.91,
        "boshuAvg30d": 183.3,
        "heikinAvg30d": 2.953
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 133,
        "ouatsu": 191.325,
        "saikou": 9.47,
        "heikin": 4.97,
        "boshuAvg30d": 183.4,
        "heikinAvg30d": 3.091
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 132,
        "ouatsu": 171.193,
        "saikou": 9.47,
        "heikin": 5.1,
        "boshuAvg30d": 183.3,
        "heikinAvg30d": 3.059
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 132,
        "ouatsu": 171.165,
        "saikou": 9.47,
        "heikin": 4.5,
        "boshuAvg30d": 182.4,
        "heikinAvg30d": 3.074
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 131,
        "ouatsu": 169.355,
        "saikou": 9.47,
        "heikin": 4.55,
        "boshuAvg30d": 181.4,
        "heikinAvg30d": 3.371
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 127,
        "ouatsu": 140.419,
        "saikou": 9.99,
        "heikin": 4.76,
        "boshuAvg30d": 177.4,
        "heikinAvg30d": 3.85
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 127,
        "ouatsu": 131.3,
        "saikou": 9.47,
        "heikin": 5.31,
        "boshuAvg30d": 177.4,
        "heikinAvg30d": 3.788
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 127,
        "ouatsu": 173.207,
        "saikou": 9.47,
        "heikin": 2.78,
        "boshuAvg30d": 177.4,
        "heikinAvg30d": 2.663
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 126,
        "ouatsu": 179.181,
        "saikou": 9.47,
        "heikin": 2.74,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 2.602
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 126,
        "ouatsu": 185.927,
        "saikou": 9.47,
        "heikin": 3.02,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 2.609
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 126,
        "ouatsu": 195.444,
        "saikou": 9.47,
        "heikin": 3.34,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 2.734
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 125,
        "ouatsu": 177.907,
        "saikou": 9.47,
        "heikin": 3.49,
        "boshuAvg30d": 175.4,
        "heikinAvg30d": 2.951
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 125,
        "ouatsu": 237.434,
        "saikou": 9.47,
        "heikin": 5.06,
        "boshuAvg30d": 175.4,
        "heikinAvg30d": 2.966
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 125,
        "ouatsu": 198.81,
        "saikou": 9.47,
        "heikin": 5.11,
        "boshuAvg30d": 175.4,
        "heikinAvg30d": 3.017
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 124,
        "ouatsu": 170.904,
        "saikou": 9.47,
        "heikin": 5.13,
        "boshuAvg30d": 174.4,
        "heikinAvg30d": 3.731
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 124,
        "ouatsu": 169.906,
        "saikou": 9.47,
        "heikin": 5.28,
        "boshuAvg30d": 174.4,
        "heikinAvg30d": 3.595
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 124,
        "ouatsu": 189.01,
        "saikou": 9.47,
        "heikin": 4.49,
        "boshuAvg30d": 173.4,
        "heikinAvg30d": 3.042
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 123,
        "ouatsu": 270.795,
        "saikou": 7.5,
        "heikin": 5.51,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 3.189
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 122,
        "ouatsu": 270.795,
        "saikou": 7.5,
        "heikin": 5.47,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 3.146
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 123,
        "ouatsu": 316.229,
        "saikou": 7.41,
        "heikin": 4.6,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 2.521
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 123,
        "ouatsu": 298.603,
        "saikou": 6.37,
        "heikin": 3.3,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 2.591
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 123,
        "ouatsu": 276.735,
        "saikou": 6.86,
        "heikin": 3.39,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 2.425
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 123,
        "ouatsu": 274.653,
        "saikou": 6.27,
        "heikin": 3.19,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 2.268
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 124,
        "ouatsu": 280.585,
        "saikou": 9.47,
        "heikin": 3.47,
        "boshuAvg30d": 173.4,
        "heikinAvg30d": 2.182
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 124,
        "ouatsu": 288.185,
        "saikou": 9.47,
        "heikin": 3.46,
        "boshuAvg30d": 173.4,
        "heikinAvg30d": 2.387
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 124,
        "ouatsu": 306.219,
        "saikou": 9.47,
        "heikin": 3.56,
        "boshuAvg30d": 173.4,
        "heikinAvg30d": 2.445
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 123,
        "ouatsu": 308.539,
        "saikou": 9.47,
        "heikin": 3.23,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 2.314
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 121,
        "ouatsu": 308.539,
        "saikou": 9.47,
        "heikin": 3.3,
        "boshuAvg30d": 170.4,
        "heikinAvg30d": 2.234
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 118,
        "ouatsu": 299.282,
        "saikou": 5,
        "heikin": 2.92,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 2.121
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 22.898,
        "saikou": 5.46,
        "heikin": 5.46,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 4.434
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 22.898,
        "saikou": 5.42,
        "heikin": 5.42,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 3.554
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 20.9,
        "saikou": 5.26,
        "heikin": 5.26,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 3.14
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 20.9,
        "saikou": 5.16,
        "heikin": 5.16,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 4.102
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 22.898,
        "saikou": 5.42,
        "heikin": 5.26,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 3.777
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 22.898,
        "saikou": 5.42,
        "heikin": 5.22,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 3.634
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 22.898,
        "saikou": 5.46,
        "heikin": 5.22,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 5.421
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 22.898,
        "saikou": 5.56,
        "heikin": 5.56,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 4.445
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 12.632,
        "saikou": 5.67,
        "heikin": 5.67,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 3.755
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 22.898,
        "saikou": 5.99,
        "heikin": 5.67,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 4.841
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 4.795
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 4.688
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 5.402
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.0,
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
        "heikinAvg30d": 5.821
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.156
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 22.898,
        "saikou": 6.65,
        "heikin": 6.65,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.187
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 22.898,
        "saikou": 8.95,
        "heikin": 6.42,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.04
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 17.79,
        "saikou": 9.99,
        "heikin": 6.29,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.952
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 9.99,
        "heikin": 5.78,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 6.226
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.97,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 7.091
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.97,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 6.904
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.95,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 6.697
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.97,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 6.151
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.95,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.593
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.95,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.654
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.97,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 7.051
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.95,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 6.253
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.95,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 7.046
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 6.42,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 7.098
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 9.99,
        "heikin": 5.86,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.498
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.46,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 7.503
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.46,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 7.187
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.46,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.539
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.46,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.911
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.48,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.791
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.237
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
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.86
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.253
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 6.59,
        "heikin": 6.59,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.85
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 12.458,
        "saikou": 6.33,
        "heikin": 6.33,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.987
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 8.772,
        "saikou": 9.99,
        "heikin": 7.84,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.255
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 9.65,
        "heikin": 9.29,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.767
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.82,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.934
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.56,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 5.8
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.46,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 5.888
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 22.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 4.413
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 164.165,
        "saikou": 3.58,
        "heikin": 1.66,
        "boshuAvg30d": 241.6,
        "heikinAvg30d": 3.513
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 210.427,
        "saikou": 2.97,
        "heikin": 1.22,
        "boshuAvg30d": 241.6,
        "heikinAvg30d": 2.629
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 224.53,
        "saikou": 2.9,
        "heikin": 1.2,
        "boshuAvg30d": 241.6,
        "heikinAvg30d": 2.5
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 232.286,
        "saikou": 2.82,
        "heikin": 1.21,
        "boshuAvg30d": 241.6,
        "heikinAvg30d": 2.502
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 162.921,
        "saikou": 3.49,
        "heikin": 0.82,
        "boshuAvg30d": 240.6,
        "heikinAvg30d": 3.022
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 162.456,
        "saikou": 2.9,
        "heikin": 1.31,
        "boshuAvg30d": 240.6,
        "heikinAvg30d": 3.411
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 115.497,
        "saikou": 2.9,
        "heikin": 2.27,
        "boshuAvg30d": 240.6,
        "heikinAvg30d": 3.804
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 115.497,
        "saikou": 2.39,
        "heikin": 2.25,
        "boshuAvg30d": 240.6,
        "heikinAvg30d": 4.093
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 115.497,
        "saikou": 3.49,
        "heikin": 2.33,
        "boshuAvg30d": 241.6,
        "heikinAvg30d": 3.835
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 139.108,
        "saikou": 2.99,
        "heikin": 1.92,
        "boshuAvg30d": 241.6,
        "heikinAvg30d": 3.485
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 115.497,
        "saikou": 3.49,
        "heikin": 2.61,
        "boshuAvg30d": 241.6,
        "heikinAvg30d": 3.503
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 111.964,
        "saikou": 1.58,
        "heikin": 1.58,
        "boshuAvg30d": 241.6,
        "heikinAvg30d": 3.531
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 113.814,
        "saikou": 4.5,
        "heikin": 1.66,
        "boshuAvg30d": 251.6,
        "heikinAvg30d": 3.737
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 113.814,
        "saikou": 4.99,
        "heikin": 1.79,
        "boshuAvg30d": 255.6,
        "heikinAvg30d": 4.013
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 100.497,
        "saikou": 6.19,
        "heikin": 2.76,
        "boshuAvg30d": 260.6,
        "heikinAvg30d": 4.73
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 100.497,
        "saikou": 2.9,
        "heikin": 2.41,
        "boshuAvg30d": 262.6,
        "heikinAvg30d": 4.884
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 100.497,
        "saikou": 6.86,
        "heikin": 4.26,
        "boshuAvg30d": 262.6,
        "heikinAvg30d": 4.706
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 104.364,
        "saikou": 8.98,
        "heikin": 5.22,
        "boshuAvg30d": 262.6,
        "heikinAvg30d": 5.25
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 104.364,
        "saikou": 9.99,
        "heikin": 5.86,
        "boshuAvg30d": 273.2,
        "heikinAvg30d": 5.411
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 143.584,
        "saikou": 9.99,
        "heikin": 4.35,
        "boshuAvg30d": 273.2,
        "heikinAvg30d": 5.365
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 102.379,
        "saikou": 9.99,
        "heikin": 5.85,
        "boshuAvg30d": 273.2,
        "heikinAvg30d": 5.127
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 161.213,
        "saikou": 9.99,
        "heikin": 3.86,
        "boshuAvg30d": 272.2,
        "heikinAvg30d": 4.994
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 211.088,
        "saikou": 9.99,
        "heikin": 3.1,
        "boshuAvg30d": 270.2,
        "heikinAvg30d": 4.906
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 235.026,
        "saikou": 9.99,
        "heikin": 2.81,
        "boshuAvg30d": 271.2,
        "heikinAvg30d": 4.681
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 219.192,
        "saikou": 9.99,
        "heikin": 2.37,
        "boshuAvg30d": 269.2,
        "heikinAvg30d": 4.231
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 231.178,
        "saikou": 9.99,
        "heikin": 2.71,
        "boshuAvg30d": 269.2,
        "heikinAvg30d": 4.285
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 233.086,
        "saikou": 9.99,
        "heikin": 2.78,
        "boshuAvg30d": 269.2,
        "heikinAvg30d": 4.939
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 92.369,
        "saikou": 9.99,
        "heikin": 5.2,
        "boshuAvg30d": 269.2,
        "heikinAvg30d": 5.048
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 53.149,
        "saikou": 9.99,
        "heikin": 8.78,
        "boshuAvg30d": 269.2,
        "heikinAvg30d": 5.624
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 53.149,
        "saikou": 9.99,
        "heikin": 8.79,
        "boshuAvg30d": 269.2,
        "heikinAvg30d": 5.517
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 49.488,
        "saikou": 9.99,
        "heikin": 8.68,
        "boshuAvg30d": 269.2,
        "heikinAvg30d": 5.457
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 49.488,
        "saikou": 9.99,
        "heikin": 8.47,
        "boshuAvg30d": 269.2,
        "heikinAvg30d": 5.697
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 51.171,
        "saikou": 9.99,
        "heikin": 8.24,
        "boshuAvg30d": 269.2,
        "heikinAvg30d": 5.314
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 51.171,
        "saikou": 9.99,
        "heikin": 7.56,
        "boshuAvg30d": 269.2,
        "heikinAvg30d": 4.911
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 53.149,
        "saikou": 9.99,
        "heikin": 7.69,
        "boshuAvg30d": 264.9,
        "heikinAvg30d": 5.227
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 53.149,
        "saikou": 9.99,
        "heikin": 8.41,
        "boshuAvg30d": 263.9,
        "heikinAvg30d": 5.128
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 51.189,
        "saikou": 8.2,
        "heikin": 7.1,
        "boshuAvg30d": 261.9,
        "heikinAvg30d": 5.122
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 51.189,
        "saikou": 8.5,
        "heikin": 7.57,
        "boshuAvg30d": 261.9,
        "heikinAvg30d": 5.141
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 53.149,
        "saikou": 8.5,
        "heikin": 7.67,
        "boshuAvg30d": 261.9,
        "heikinAvg30d": 5.036
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 53.149,
        "saikou": 8.5,
        "heikin": 7.96,
        "boshuAvg30d": 260.9,
        "heikinAvg30d": 4.321
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 102.379,
        "saikou": 8.2,
        "heikin": 4.01,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 4.797
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 102.379,
        "saikou": 8.1,
        "heikin": 3.89,
        "boshuAvg30d": 260.9,
        "heikinAvg30d": 4.803
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 104.364,
        "saikou": 9.99,
        "heikin": 5.56,
        "boshuAvg30d": 260.9,
        "heikinAvg30d": 4.48
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 104.364,
        "saikou": 8.5,
        "heikin": 5.36,
        "boshuAvg30d": 260.9,
        "heikinAvg30d": 4.435
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 104.364,
        "saikou": 8.98,
        "heikin": 5.57,
        "boshuAvg30d": 260.9,
        "heikinAvg30d": 4.439
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 143.59,
        "saikou": 9.99,
        "heikin": 4.25,
        "boshuAvg30d": 258.9,
        "heikinAvg30d": 4.508
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 159.331,
        "saikou": 9.99,
        "heikin": 3.65,
        "boshuAvg30d": 257.9,
        "heikinAvg30d": 4.267
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 100.497,
        "saikou": 2.9,
        "heikin": 2.41,
        "boshuAvg30d": 255.9,
        "heikinAvg30d": 3.648
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 118,
        "ouatsu": 134.391,
        "saikou": 2.29,
        "heikin": 1.51,
        "boshuAvg30d": 114.2,
        "heikinAvg30d": 2.275
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 118,
        "ouatsu": 168.758,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 114.2,
        "heikinAvg30d": 2.192
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 118,
        "ouatsu": 170.558,
        "saikou": 2.29,
        "heikin": 1.65,
        "boshuAvg30d": 114.2,
        "heikinAvg30d": 2.192
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 118,
        "ouatsu": 172.548,
        "saikou": 2.29,
        "heikin": 1.66,
        "boshuAvg30d": 114.2,
        "heikinAvg30d": 1.965
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 118,
        "ouatsu": 148.682,
        "saikou": 2.29,
        "heikin": 1.67,
        "boshuAvg30d": 114.2,
        "heikinAvg30d": 1.981
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 118,
        "ouatsu": 148.682,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 114.2,
        "heikinAvg30d": 2.144
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 164.448,
        "saikou": 2.29,
        "heikin": 1.85,
        "boshuAvg30d": 114.2,
        "heikinAvg30d": 2.44
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 167.652,
        "saikou": 9.04,
        "heikin": 5.07,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 2.921
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 201.041,
        "saikou": 2.29,
        "heikin": 1.77,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 2.757
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 201.041,
        "saikou": 3.3,
        "heikin": 1.73,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 2.858
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 199.171,
        "saikou": 2.29,
        "heikin": 1.73,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.221
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 198.88,
        "saikou": 2.86,
        "heikin": 2.02,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.186
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 121,
        "ouatsu": 197.88,
        "saikou": 4.22,
        "heikin": 2.08,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.266
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 122,
        "ouatsu": 185.398,
        "saikou": 2.32,
        "heikin": 2.18,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 3.819
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 123,
        "ouatsu": 185.398,
        "saikou": 6.48,
        "heikin": 3.14,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 3.854
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 124,
        "ouatsu": 140.408,
        "saikou": 5.16,
        "heikin": 2.73,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 3.317
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 124,
        "ouatsu": 179.842,
        "saikou": 9.99,
        "heikin": 5.64,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 3.402
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 124,
        "ouatsu": 198.171,
        "saikou": 2.29,
        "heikin": 1.76,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.778
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 127,
        "ouatsu": 198.171,
        "saikou": 2.29,
        "heikin": 1.81,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 2.773
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 128,
        "ouatsu": 159.636,
        "saikou": 6.5,
        "heikin": 2.1,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 2.573
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 129,
        "ouatsu": 208.496,
        "saikou": 9.5,
        "heikin": 2.52,
        "boshuAvg30d": 124.2,
        "heikinAvg30d": 2.639
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 130,
        "ouatsu": 169.554,
        "saikou": 9.5,
        "heikin": 3.2,
        "boshuAvg30d": 125.2,
        "heikinAvg30d": 2.442
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 130,
        "ouatsu": 230.778,
        "saikou": 8.48,
        "heikin": 1.58,
        "boshuAvg30d": 125.2,
        "heikinAvg30d": 2.499
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 130,
        "ouatsu": 206.058,
        "saikou": 2.7,
        "heikin": 1.08,
        "boshuAvg30d": 125.2,
        "heikinAvg30d": 2.324
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 128,
        "ouatsu": 190.799,
        "saikou": 2.29,
        "heikin": 1.13,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 2.203
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 128,
        "ouatsu": 190.799,
        "saikou": 5.43,
        "heikin": 1.4,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 2.276
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 128,
        "ouatsu": 190.799,
        "saikou": 2.29,
        "heikin": 1.2,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 2.417
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 128,
        "ouatsu": 198.753,
        "saikou": 2.51,
        "heikin": 1.62,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 2.507
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 127,
        "ouatsu": 154.736,
        "saikou": 5.34,
        "heikin": 2.09,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 2.484
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 127,
        "ouatsu": 154.736,
        "saikou": 5.03,
        "heikin": 2.26,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.79
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 126,
        "ouatsu": 204.741,
        "saikou": 7.36,
        "heikin": 2.63,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 3.292
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 126,
        "ouatsu": 192.31,
        "saikou": 9.5,
        "heikin": 3.54,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 3.593
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 126,
        "ouatsu": 197.88,
        "saikou": 10,
        "heikin": 4.65,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 3.81
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 126,
        "ouatsu": 189.926,
        "saikou": 9.89,
        "heikin": 5.52,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 4.475
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 126,
        "ouatsu": 188.126,
        "saikou": 9.89,
        "heikin": 5.94,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 5.072
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 126,
        "ouatsu": 188.126,
        "saikou": 9.56,
        "heikin": 5.88,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 4.814
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 125,
        "ouatsu": 189.006,
        "saikou": 9.03,
        "heikin": 5.02,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 4.83
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 125,
        "ouatsu": 179.826,
        "saikou": 8.93,
        "heikin": 5.45,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 4.363
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 125,
        "ouatsu": 196.96,
        "saikou": 9.03,
        "heikin": 5.21,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 4.103
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 125,
        "ouatsu": 198.95,
        "saikou": 9.03,
        "heikin": 5.19,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 3.913
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 125,
        "ouatsu": 178.301,
        "saikou": 9.93,
        "heikin": 6.54,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 4.147
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 125,
        "ouatsu": 192.796,
        "saikou": 9.67,
        "heikin": 5.17,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 4.25
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 124,
        "ouatsu": 193.087,
        "saikou": 2.29,
        "heikin": 1.7,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 3.764
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 124,
        "ouatsu": 189.372,
        "saikou": 1.56,
        "heikin": 0.96,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 3.46
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 124,
        "ouatsu": 187.572,
        "saikou": 2.29,
        "heikin": 1.35,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 3.358
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 123,
        "ouatsu": 187.572,
        "saikou": 2.29,
        "heikin": 1.3,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 2.909
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 122,
        "ouatsu": 187.572,
        "saikou": 2.29,
        "heikin": 1.27,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 2.941
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 121,
        "ouatsu": 187.572,
        "saikou": 2.29,
        "heikin": 1.3,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 2.441
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.853
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.88,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.81
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.789
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.88,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.754
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 2.99,
        "heikin": 1,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.775
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 2.99,
        "heikin": 1,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.812
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 2.99,
        "heikin": 0.78,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.82
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.802
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.99,
        "heikin": 0.72,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.833
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.99,
        "heikin": 0.72,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.848
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.99,
        "heikin": 0.72,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.868
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.99,
        "heikin": 0.72,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.842
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 190.326,
        "saikou": 1.99,
        "heikin": 0.91,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 0.918
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 190.326,
        "saikou": 1.99,
        "heikin": 0.94,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.881
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 0.893
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 190.326,
        "saikou": 2.99,
        "heikin": 1,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 0.91
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 137.826,
        "saikou": 5.65,
        "heikin": 1.33,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 0.907
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 137.826,
        "saikou": 1.6,
        "heikin": 0.8,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 0.798
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 0.94,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 0.881
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 1.21,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.837
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 129.843,
        "saikou": 1.6,
        "heikin": 0.89,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.819
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 114.3,
        "saikou": 1.6,
        "heikin": 1,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.866
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 114.283,
        "saikou": 1.6,
        "heikin": 1.02,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.905
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 112.283,
        "saikou": 1.6,
        "heikin": 1.04,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.899
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 111.283,
        "saikou": 1.6,
        "heikin": 1.06,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.906
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 113.283,
        "saikou": 1.6,
        "heikin": 1.03,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.917
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 116.283,
        "saikou": 1.6,
        "heikin": 1.01,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.888
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 120.283,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 0.845
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 137.826,
        "saikou": 1.6,
        "heikin": 0.93,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 0.819
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 137.826,
        "saikou": 1.6,
        "heikin": 0.93,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 0.836
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 137.826,
        "saikou": 1.6,
        "heikin": 0.94,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.917
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 1.02,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.905
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 103.826,
        "saikou": 1.99,
        "heikin": 0.99,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.933
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 92.283,
        "saikou": 7.95,
        "heikin": 1.15,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.872
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 144.783,
        "saikou": 6.6,
        "heikin": 0.84,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 0.929
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 156.326,
        "saikou": 7.55,
        "heikin": 0.91,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 0.866
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 7.95,
        "heikin": 0.92,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.953
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 7.55,
        "heikin": 0.91,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.928
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 6.6,
        "heikin": 0.89,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.967
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 7.55,
        "heikin": 0.91,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 1.013
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 156.8,
        "saikou": 7.55,
        "heikin": 0.89,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.992
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 7.7,
        "heikin": 0.92,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.983
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.95
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.86,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.954
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.91,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.935
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.88,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.922
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.68,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.952
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 2.99,
        "heikin": 0.77,
        "boshuAvg30d": 40.1,
        "heikinAvg30d": 0.887
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 174.513,
        "saikou": 8.1,
        "heikin": 4.55,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.19
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 176.437,
        "saikou": 7.73,
        "heikin": 2.89,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.076
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 174.472,
        "saikou": 4.53,
        "heikin": 2.03,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 3.85
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 176.476,
        "saikou": 7.55,
        "heikin": 2.37,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 3.731
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 178.439,
        "saikou": 7.93,
        "heikin": 4.68,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.393
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 182.202,
        "saikou": 7.93,
        "heikin": 4.38,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 3.759
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 261.889,
        "saikou": 7.6,
        "heikin": 4.01,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 3.82
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 277.035,
        "saikou": 7.68,
        "heikin": 4.76,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 3.998
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 282.162,
        "saikou": 8.09,
        "heikin": 4.91,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.042
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 282.16,
        "saikou": 8.32,
        "heikin": 5.1,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.359
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 283.659,
        "saikou": 8.44,
        "heikin": 5.21,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.533
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 283.657,
        "saikou": 8.1,
        "heikin": 4.97,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.712
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 283.356,
        "saikou": 9.18,
        "heikin": 5.95,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 4.886
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 271.039,
        "saikou": 10,
        "heikin": 6.61,
        "boshuAvg30d": 171.8,
        "heikinAvg30d": 5.215
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 272.037,
        "saikou": 9.91,
        "heikin": 6.56,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 4.364
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 282.794,
        "saikou": 9.18,
        "heikin": 6,
        "boshuAvg30d": 173.8,
        "heikinAvg30d": 3.993
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 200.792,
        "saikou": 8.32,
        "heikin": 5.08,
        "boshuAvg30d": 173.8,
        "heikinAvg30d": 4.159
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 200.799,
        "saikou": 7.52,
        "heikin": 3.67,
        "boshuAvg30d": 173.8,
        "heikinAvg30d": 3.81
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 192.755,
        "saikou": 7.41,
        "heikin": 4.73,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 3.735
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 294.73,
        "saikou": 7,
        "heikin": 5.46,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 3.586
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 223.216,
        "saikou": 4.39,
        "heikin": 2.56,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 3.733
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 189.552,
        "saikou": 3.66,
        "heikin": 2.38,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 3.332
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 202.963,
        "saikou": 3.07,
        "heikin": 1.22,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 2.788
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 199.209,
        "saikou": 2.65,
        "heikin": 1.53,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 2.584
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 187.731,
        "saikou": 1.72,
        "heikin": 0.55,
        "boshuAvg30d": 178.9,
        "heikinAvg30d": 2.405
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 154.731,
        "saikou": 3.07,
        "heikin": 1.17,
        "boshuAvg30d": 178.9,
        "heikinAvg30d": 2.513
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 170.4,
        "saikou": 2.13,
        "heikin": 1.85,
        "boshuAvg30d": 178.9,
        "heikinAvg30d": 2.979
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 263.884,
        "saikou": 4,
        "heikin": 3.39,
        "boshuAvg30d": 177.9,
        "heikinAvg30d": 3.764
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 251.05,
        "saikou": 7.76,
        "heikin": 5.74,
        "boshuAvg30d": 177.9,
        "heikinAvg30d": 4.172
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 291.635,
        "saikou": 8.68,
        "heikin": 6.53,
        "boshuAvg30d": 175.9,
        "heikinAvg30d": 4.93
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 233.584,
        "saikou": 8.33,
        "heikin": 6.24,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 4.794
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 225.999,
        "saikou": 9.45,
        "heikin": 6.93,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 5.492
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 213.793,
        "saikou": 10,
        "heikin": 7.59,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 6.004
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 190.955,
        "saikou": 10,
        "heikin": 7.93,
        "boshuAvg30d": 171.8,
        "heikinAvg30d": 6.424
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 182.024,
        "saikou": 10,
        "heikin": 7.41,
        "boshuAvg30d": 171.8,
        "heikinAvg30d": 6.674
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 227.648,
        "saikou": 10,
        "heikin": 8.01,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 6.814
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 242.517,
        "saikou": 9.9,
        "heikin": 7.68,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 6.833
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 243.847,
        "saikou": 9.95,
        "heikin": 7.49,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 6.388
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 247.861,
        "saikou": 9.73,
        "heikin": 7.45,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 6.359
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 235.338,
        "saikou": 9.66,
        "heikin": 7.17,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 6.249
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 247.979,
        "saikou": 10,
        "heikin": 7.11,
        "boshuAvg30d": 168.9,
        "heikinAvg30d": 5.787
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 257.22,
        "saikou": 9.75,
        "heikin": 6.85,
        "boshuAvg30d": 168.9,
        "heikinAvg30d": 6.024
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 256.761,
        "saikou": 9.59,
        "heikin": 7.83,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 5.883
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 261.773,
        "saikou": 9,
        "heikin": 7.02,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 5.6
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 259.775,
        "saikou": 8.85,
        "heikin": 6.35,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 5.287
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 215.775,
        "saikou": 8.27,
        "heikin": 3.99,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 5.122
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 215.775,
        "saikou": 7.97,
        "heikin": 2.94,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 4.939
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 209.275,
        "saikou": 7.98,
        "heikin": 5.47,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 4.221
      }
    ]
  }
};
