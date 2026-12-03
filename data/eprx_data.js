// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/04〜2026/12/03）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-04",
  "fetchedAt": "2026-12-04",
  "avgWindowLabel": "過去30日平均（2026/11/04〜2026/12/03）",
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
      "ouatsu": 1674.033,
      "saikou": 9.99,
      "heikin": 2.15,
      "boshuAvg30d": 1168.5,
      "heikinAvg30d": 2.245
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1093,
      "ouatsu": 1749.23,
      "saikou": 10,
      "heikin": 2,
      "boshuAvg30d": 1168.5,
      "heikinAvg30d": 2.232
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1093,
      "ouatsu": 1803.004,
      "saikou": 10,
      "heikin": 1.38,
      "boshuAvg30d": 1168.5,
      "heikinAvg30d": 2.201
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1092,
      "ouatsu": 1810.224,
      "saikou": 10,
      "heikin": 1.63,
      "boshuAvg30d": 1167.5,
      "heikinAvg30d": 2.14
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 1087,
      "ouatsu": 1751.713,
      "saikou": 10,
      "heikin": 2.12,
      "boshuAvg30d": 1161.6,
      "heikinAvg30d": 2.188
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 1087,
      "ouatsu": 1748.068,
      "saikou": 9.92,
      "heikin": 2.29,
      "boshuAvg30d": 1161.6,
      "heikinAvg30d": 2.304
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1083,
      "ouatsu": 1781.147,
      "saikou": 9.5,
      "heikin": 2.42,
      "boshuAvg30d": 1170.0,
      "heikinAvg30d": 2.331
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1085,
      "ouatsu": 1723.781,
      "saikou": 9.47,
      "heikin": 2.63,
      "boshuAvg30d": 1173.8,
      "heikinAvg30d": 2.494
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1086,
      "ouatsu": 1592.102,
      "saikou": 9.8,
      "heikin": 2.81,
      "boshuAvg30d": 1173.9,
      "heikinAvg30d": 2.517
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1088,
      "ouatsu": 1573.647,
      "saikou": 9.8,
      "heikin": 2.42,
      "boshuAvg30d": 1175.9,
      "heikinAvg30d": 2.459
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1088,
      "ouatsu": 1627.728,
      "saikou": 9.8,
      "heikin": 2.1,
      "boshuAvg30d": 1175.9,
      "heikinAvg30d": 2.596
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1088,
      "ouatsu": 1604.637,
      "saikou": 9.8,
      "heikin": 2.4,
      "boshuAvg30d": 1175.9,
      "heikinAvg30d": 2.642
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1149,
      "ouatsu": 1643.264,
      "saikou": 9.8,
      "heikin": 2.66,
      "boshuAvg30d": 1235.1,
      "heikinAvg30d": 2.879
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1172,
      "ouatsu": 1491.053,
      "saikou": 9.8,
      "heikin": 3.41,
      "boshuAvg30d": 1259.9,
      "heikinAvg30d": 3.109
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1192,
      "ouatsu": 1605.755,
      "saikou": 10,
      "heikin": 3.77,
      "boshuAvg30d": 1279.0,
      "heikinAvg30d": 3.149
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1206,
      "ouatsu": 1642.853,
      "saikou": 9.8,
      "heikin": 3.56,
      "boshuAvg30d": 1293.9,
      "heikinAvg30d": 3.037
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1206,
      "ouatsu": 1593.659,
      "saikou": 10,
      "heikin": 3.37,
      "boshuAvg30d": 1293.9,
      "heikinAvg30d": 2.923
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1206,
      "ouatsu": 1544.656,
      "saikou": 10,
      "heikin": 3.31,
      "boshuAvg30d": 1293.9,
      "heikinAvg30d": 2.891
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1135,
      "ouatsu": 1469.044,
      "saikou": 10,
      "heikin": 2.94,
      "boshuAvg30d": 1241.5,
      "heikinAvg30d": 2.836
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1140,
      "ouatsu": 1559.758,
      "saikou": 10,
      "heikin": 2.65,
      "boshuAvg30d": 1246.5,
      "heikinAvg30d": 2.868
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1146,
      "ouatsu": 1536.319,
      "saikou": 10,
      "heikin": 2.72,
      "boshuAvg30d": 1250.7,
      "heikinAvg30d": 2.923
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1147,
      "ouatsu": 1573.403,
      "saikou": 10,
      "heikin": 2.67,
      "boshuAvg30d": 1254.4,
      "heikinAvg30d": 2.895
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1143,
      "ouatsu": 1514.589,
      "saikou": 10,
      "heikin": 2.49,
      "boshuAvg30d": 1248.3,
      "heikinAvg30d": 2.836
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1143,
      "ouatsu": 1497.386,
      "saikou": 10,
      "heikin": 2.13,
      "boshuAvg30d": 1248.3,
      "heikinAvg30d": 2.885
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1132,
      "ouatsu": 1479.613,
      "saikou": 10,
      "heikin": 1.63,
      "boshuAvg30d": 1232.9,
      "heikinAvg30d": 2.677
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1132,
      "ouatsu": 1502.413,
      "saikou": 10,
      "heikin": 1.68,
      "boshuAvg30d": 1232.9,
      "heikinAvg30d": 2.746
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1132,
      "ouatsu": 1464.119,
      "saikou": 10,
      "heikin": 2.11,
      "boshuAvg30d": 1232.9,
      "heikinAvg30d": 2.745
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1126,
      "ouatsu": 1439.659,
      "saikou": 10,
      "heikin": 2.63,
      "boshuAvg30d": 1228.7,
      "heikinAvg30d": 2.899
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1125,
      "ouatsu": 1500.473,
      "saikou": 10,
      "heikin": 2.76,
      "boshuAvg30d": 1227.7,
      "heikinAvg30d": 2.969
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1121,
      "ouatsu": 1674.346,
      "saikou": 10,
      "heikin": 3.24,
      "boshuAvg30d": 1221.9,
      "heikinAvg30d": 3.091
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1192,
      "ouatsu": 1697.784,
      "saikou": 9.99,
      "heikin": 3.05,
      "boshuAvg30d": 1276.1,
      "heikinAvg30d": 3.119
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1193,
      "ouatsu": 1747.841,
      "saikou": 9.99,
      "heikin": 3.48,
      "boshuAvg30d": 1276.2,
      "heikinAvg30d": 3.372
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1194,
      "ouatsu": 1819.057,
      "saikou": 10,
      "heikin": 3.87,
      "boshuAvg30d": 1276.3,
      "heikinAvg30d": 3.614
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1190,
      "ouatsu": 1715.47,
      "saikou": 10,
      "heikin": 3.87,
      "boshuAvg30d": 1274.1,
      "heikinAvg30d": 3.735
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1188,
      "ouatsu": 1739.836,
      "saikou": 10,
      "heikin": 3.51,
      "boshuAvg30d": 1272.1,
      "heikinAvg30d": 3.815
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1183,
      "ouatsu": 1834.694,
      "saikou": 9.95,
      "heikin": 3.94,
      "boshuAvg30d": 1263.2,
      "heikinAvg30d": 3.738
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1179,
      "ouatsu": 1813.401,
      "saikou": 9.9,
      "heikin": 3.9,
      "boshuAvg30d": 1259.2,
      "heikinAvg30d": 3.556
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1178,
      "ouatsu": 1820.15,
      "saikou": 9.8,
      "heikin": 3.78,
      "boshuAvg30d": 1259.1,
      "heikinAvg30d": 3.398
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1179,
      "ouatsu": 1911.416,
      "saikou": 9.8,
      "heikin": 3.74,
      "boshuAvg30d": 1259.2,
      "heikinAvg30d": 3.283
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1176,
      "ouatsu": 1956.659,
      "saikou": 9.8,
      "heikin": 3.5,
      "boshuAvg30d": 1257.1,
      "heikinAvg30d": 3.202
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1173,
      "ouatsu": 1848.991,
      "saikou": 9.99,
      "heikin": 3.54,
      "boshuAvg30d": 1250.5,
      "heikinAvg30d": 3.118
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1172,
      "ouatsu": 1941.422,
      "saikou": 9.8,
      "heikin": 3.48,
      "boshuAvg30d": 1250.4,
      "heikinAvg30d": 3.143
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1082,
      "ouatsu": 1906.813,
      "saikou": 9.89,
      "heikin": 3.32,
      "boshuAvg30d": 1164.2,
      "heikinAvg30d": 3.009
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1083,
      "ouatsu": 1966.248,
      "saikou": 9.8,
      "heikin": 3.15,
      "boshuAvg30d": 1167.0,
      "heikinAvg30d": 2.977
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1083,
      "ouatsu": 1981.993,
      "saikou": 9.8,
      "heikin": 3.16,
      "boshuAvg30d": 1166.1,
      "heikinAvg30d": 3.006
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1074,
      "ouatsu": 1921.296,
      "saikou": 9.8,
      "heikin": 2.81,
      "boshuAvg30d": 1158.9,
      "heikinAvg30d": 2.915
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 1064,
      "ouatsu": 1884.954,
      "saikou": 9.8,
      "heikin": 3.02,
      "boshuAvg30d": 1150.7,
      "heikinAvg30d": 2.854
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 1056,
      "ouatsu": 2005.541,
      "saikou": 8.85,
      "heikin": 2.29,
      "boshuAvg30d": 1142.7,
      "heikinAvg30d": 2.643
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
        "ouatsu": 127.89,
        "saikou": 8.2,
        "heikin": 2.28,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 3.1
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 127.89,
        "saikou": 8.68,
        "heikin": 2.73,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 3.363
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 127.89,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 3.129
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 127.89,
        "saikou": 8.57,
        "heikin": 1.93,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 3.48
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 128.9,
        "saikou": 1.01,
        "heikin": 1.01,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 3.799
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 128.9,
        "saikou": 7,
        "heikin": 1.53,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 3.514
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 130.1,
        "saikou": 9.5,
        "heikin": 1.88,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 3.953
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 128.2,
        "saikou": 8.6,
        "heikin": 2.28,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 4.738
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 46.1,
        "saikou": 9.8,
        "heikin": 8.04,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 4.81
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 46.1,
        "saikou": 9.8,
        "heikin": 8.55,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 4.699
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 46.1,
        "saikou": 9.8,
        "heikin": 8.56,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 4.634
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 46.1,
        "saikou": 9.8,
        "heikin": 8,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 4.207
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 47.04,
        "saikou": 9.8,
        "heikin": 7.2,
        "boshuAvg30d": 49.8,
        "heikinAvg30d": 4.621
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 47.04,
        "saikou": 9.8,
        "heikin": 8.02,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 4.788
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 47.04,
        "saikou": 9.8,
        "heikin": 8.11,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 5.025
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 45.14,
        "saikou": 9.8,
        "heikin": 8.54,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 5.068
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 43.85,
        "saikou": 9,
        "heikin": 8.01,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 4.974
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 6.24,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 4.37
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 7.16,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 4.345
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 8.67,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 3.656
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 8.03,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 3.702
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 91.84,
        "saikou": 9,
        "heikin": 4.18,
        "boshuAvg30d": 53.7,
        "heikinAvg30d": 4.071
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 43.94,
        "saikou": 9.8,
        "heikin": 8.18,
        "boshuAvg30d": 53.7,
        "heikinAvg30d": 4.039
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 43.94,
        "saikou": 9.8,
        "heikin": 8.7,
        "boshuAvg30d": 53.7,
        "heikinAvg30d": 4.232
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 43.85,
        "saikou": 8.23,
        "heikin": 7.58,
        "boshuAvg30d": 52.8,
        "heikinAvg30d": 3.306
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 70.85,
        "saikou": 9,
        "heikin": 5.01,
        "boshuAvg30d": 52.8,
        "heikinAvg30d": 3.563
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 8.68,
        "boshuAvg30d": 52.8,
        "heikinAvg30d": 3.738
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 8.43,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 4.759
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 7.1,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 4.306
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 6.92,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.066
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 6.85,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.377
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 46.94,
        "saikou": 9.8,
        "heikin": 8.71,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.867
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 48.84,
        "saikou": 9.8,
        "heikin": 9.36,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.559
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 48.84,
        "saikou": 9.8,
        "heikin": 9.36,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.422
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 48.84,
        "saikou": 9.8,
        "heikin": 9.16,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.147
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 48.84,
        "saikou": 9.8,
        "heikin": 9.33,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.079
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 59,
        "saikou": 9.8,
        "heikin": 7.27,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.448
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 18,
        "saikou": 9.8,
        "heikin": 7.47,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.01
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 18,
        "saikou": 9.8,
        "heikin": 7.47,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.879
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 44.9,
        "saikou": 9.8,
        "heikin": 5.62,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.766
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 40,
        "saikou": 7,
        "heikin": 5.23,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.031
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 41.99,
        "saikou": 9.8,
        "heikin": 5.18,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.618
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 44.99,
        "saikou": 9.8,
        "heikin": 5.74,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.769
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 44.99,
        "saikou": 9.8,
        "heikin": 8.7,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 4.999
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 43,
        "saikou": 9.8,
        "heikin": 8.07,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.948
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 44.9,
        "saikou": 9.8,
        "heikin": 8.04,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 4.929
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 43,
        "saikou": 9.8,
        "heikin": 8.13,
        "boshuAvg30d": 50.8,
        "heikinAvg30d": 4.557
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 127,
        "saikou": 8.85,
        "heikin": 3.22,
        "boshuAvg30d": 51.8,
        "heikinAvg30d": 4.404
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 92.145,
        "saikou": 8.33,
        "heikin": 7.05,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 4.626
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 90.245,
        "saikou": 10,
        "heikin": 8.2,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 4.889
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 92.045,
        "saikou": 10,
        "heikin": 9.26,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 5.032
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 94.105,
        "saikou": 10,
        "heikin": 9.46,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 4.918
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 104.775,
        "saikou": 10,
        "heikin": 9.26,
        "boshuAvg30d": 112.0,
        "heikinAvg30d": 4.751
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 104.775,
        "saikou": 9.92,
        "heikin": 8.9,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 4.381
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 103.275,
        "saikou": 9.28,
        "heikin": 8.28,
        "boshuAvg30d": 122.6,
        "heikinAvg30d": 4.362
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 104.775,
        "saikou": 8.3,
        "heikin": 4.88,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 3.91
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 96.203,
        "saikou": 8.2,
        "heikin": 5.67,
        "boshuAvg30d": 122.6,
        "heikinAvg30d": 3.932
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 97.003,
        "saikou": 8.2,
        "heikin": 6.19,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 4.12
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 98.103,
        "saikou": 8.39,
        "heikin": 6.28,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 3.844
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 96.453,
        "saikou": 7.27,
        "heikin": 4.74,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 3.735
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 86.769,
        "saikou": 3.99,
        "heikin": 2.84,
        "boshuAvg30d": 130.5,
        "heikinAvg30d": 3.957
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 97.073,
        "saikou": 4.5,
        "heikin": 3.27,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 3.926
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 110.573,
        "saikou": 10,
        "heikin": 3.68,
        "boshuAvg30d": 137.4,
        "heikinAvg30d": 4.489
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 133.073,
        "saikou": 8.54,
        "heikin": 4.57,
        "boshuAvg30d": 139.4,
        "heikinAvg30d": 4.683
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 110.573,
        "saikou": 10,
        "heikin": 5.04,
        "boshuAvg30d": 139.4,
        "heikinAvg30d": 4.576
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 110.884,
        "saikou": 10,
        "heikin": 4.94,
        "boshuAvg30d": 139.4,
        "heikinAvg30d": 4.822
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 107.773,
        "saikou": 10,
        "heikin": 5.07,
        "boshuAvg30d": 75.6,
        "heikinAvg30d": 4.492
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 109.406,
        "saikou": 10,
        "heikin": 4.9,
        "boshuAvg30d": 76.6,
        "heikinAvg30d": 4.627
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 105.814,
        "saikou": 10,
        "heikin": 5.04,
        "boshuAvg30d": 78.6,
        "heikinAvg30d": 5.038
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 76.074,
        "saikou": 10,
        "heikin": 5.42,
        "boshuAvg30d": 79.6,
        "heikinAvg30d": 5.153
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 80.029,
        "saikou": 10,
        "heikin": 5.36,
        "boshuAvg30d": 79.7,
        "heikinAvg30d": 5.225
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 76.383,
        "saikou": 10,
        "heikin": 5.59,
        "boshuAvg30d": 79.7,
        "heikinAvg30d": 5.228
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 67.459,
        "saikou": 10,
        "heikin": 6.36,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 5.657
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 67.459,
        "saikou": 10,
        "heikin": 6.11,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 5.31
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 76.133,
        "saikou": 10,
        "heikin": 6.01,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 4.819
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 71.355,
        "saikou": 10,
        "heikin": 5.78,
        "boshuAvg30d": 76.7,
        "heikinAvg30d": 4.798
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 67.486,
        "saikou": 10,
        "heikin": 6.3,
        "boshuAvg30d": 76.8,
        "heikinAvg30d": 4.643
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 99.126,
        "saikou": 5.62,
        "heikin": 4.21,
        "boshuAvg30d": 75.7,
        "heikinAvg30d": 3.924
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 85.13,
        "saikou": 3.99,
        "heikin": 3.13,
        "boshuAvg30d": 138.7,
        "heikinAvg30d": 3.865
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 101.095,
        "saikou": 3.99,
        "heikin": 3.13,
        "boshuAvg30d": 138.7,
        "heikinAvg30d": 4.009
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 89.095,
        "saikou": 3.3,
        "heikin": 2.61,
        "boshuAvg30d": 138.7,
        "heikinAvg30d": 4.126
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 55.859,
        "saikou": 2.2,
        "heikin": 1.95,
        "boshuAvg30d": 138.6,
        "heikinAvg30d": 3.761
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 57.359,
        "saikou": 2.71,
        "heikin": 2.37,
        "boshuAvg30d": 137.6,
        "heikinAvg30d": 4.17
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 52.213,
        "saikou": 1.86,
        "heikin": 1.62,
        "boshuAvg30d": 135.6,
        "heikinAvg30d": 3.406
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 57.163,
        "saikou": 1.94,
        "heikin": 1.81,
        "boshuAvg30d": 135.5,
        "heikinAvg30d": 3.102
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 57.659,
        "saikou": 3.5,
        "heikin": 2.41,
        "boshuAvg30d": 135.5,
        "heikinAvg30d": 2.918
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 55.363,
        "saikou": 2.45,
        "heikin": 1.69,
        "boshuAvg30d": 135.5,
        "heikinAvg30d": 3.044
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 69.359,
        "saikou": 3.5,
        "heikin": 2.64,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 3.128
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 97.944,
        "saikou": 3.99,
        "heikin": 2.96,
        "boshuAvg30d": 134.5,
        "heikinAvg30d": 3.301
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 108.614,
        "saikou": 3.5,
        "heikin": 3.02,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 3.428
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 76.569,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 2.862
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 112.569,
        "saikou": 4.73,
        "heikin": 3.87,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 3.283
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 108.773,
        "saikou": 4.73,
        "heikin": 3.15,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 3.334
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 106.873,
        "saikou": 5.82,
        "heikin": 4.93,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 4.194
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 96.203,
        "saikou": 5.98,
        "heikin": 4.88,
        "boshuAvg30d": 46.4,
        "heikinAvg30d": 4.195
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 93.053,
        "saikou": 6.76,
        "heikin": 5.84,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 5.084
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 226,
        "ouatsu": 496.966,
        "saikou": 2.6,
        "heikin": 0.8,
        "boshuAvg30d": 215.8,
        "heikinAvg30d": 1.287
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 226,
        "ouatsu": 502.855,
        "saikou": 2.01,
        "heikin": 0.82,
        "boshuAvg30d": 215.8,
        "heikinAvg30d": 1.313
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 226,
        "ouatsu": 530.982,
        "saikou": 0.39,
        "heikin": 0.36,
        "boshuAvg30d": 215.8,
        "heikinAvg30d": 1.483
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 225,
        "ouatsu": 539.576,
        "saikou": 0.4,
        "heikin": 0.36,
        "boshuAvg30d": 215.7,
        "heikinAvg30d": 1.112
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 224,
        "ouatsu": 545.872,
        "saikou": 0.39,
        "heikin": 0.35,
        "boshuAvg30d": 213.8,
        "heikinAvg30d": 1.153
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 223,
        "ouatsu": 540.254,
        "saikou": 0.59,
        "heikin": 0.37,
        "boshuAvg30d": 213.7,
        "heikinAvg30d": 1.394
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 221,
        "ouatsu": 555.259,
        "saikou": 0.56,
        "heikin": 0.33,
        "boshuAvg30d": 211.7,
        "heikinAvg30d": 1.177
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 223,
        "ouatsu": 451.033,
        "saikou": 2.41,
        "heikin": 1.03,
        "boshuAvg30d": 213.7,
        "heikinAvg30d": 1.306
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 223,
        "ouatsu": 379.986,
        "saikou": 2.34,
        "heikin": 1.02,
        "boshuAvg30d": 213.7,
        "heikinAvg30d": 1.461
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 224,
        "ouatsu": 381.251,
        "saikou": 2.1,
        "heikin": 0.81,
        "boshuAvg30d": 214.7,
        "heikinAvg30d": 1.358
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 224,
        "ouatsu": 396.058,
        "saikou": 2,
        "heikin": 0.49,
        "boshuAvg30d": 214.7,
        "heikinAvg30d": 1.481
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 224,
        "ouatsu": 341.347,
        "saikou": 1.76,
        "heikin": 1.01,
        "boshuAvg30d": 214.7,
        "heikinAvg30d": 1.583
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 245,
        "ouatsu": 349.652,
        "saikou": 3.01,
        "heikin": 1.63,
        "boshuAvg30d": 234.8,
        "heikinAvg30d": 2.087
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 253,
        "ouatsu": 241.025,
        "saikou": 1.9,
        "heikin": 1.09,
        "boshuAvg30d": 242.8,
        "heikinAvg30d": 2.411
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 258,
        "ouatsu": 318.433,
        "saikou": 3.3,
        "heikin": 1.97,
        "boshuAvg30d": 246.9,
        "heikinAvg30d": 2.519
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 262,
        "ouatsu": 322.413,
        "saikou": 2.38,
        "heikin": 1.6,
        "boshuAvg30d": 251.8,
        "heikinAvg30d": 2.359
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 262,
        "ouatsu": 420.07,
        "saikou": 2.17,
        "heikin": 1.28,
        "boshuAvg30d": 251.8,
        "heikinAvg30d": 1.915
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 262,
        "ouatsu": 387.812,
        "saikou": 2.09,
        "heikin": 1.55,
        "boshuAvg30d": 251.8,
        "heikinAvg30d": 2.395
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 253,
        "ouatsu": 382.846,
        "saikou": 2.13,
        "heikin": 1.32,
        "boshuAvg30d": 241.9,
        "heikinAvg30d": 1.908
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 253,
        "ouatsu": 386.196,
        "saikou": 4.68,
        "heikin": 0.83,
        "boshuAvg30d": 241.9,
        "heikinAvg30d": 1.869
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 253,
        "ouatsu": 384.905,
        "saikou": 6.5,
        "heikin": 0.93,
        "boshuAvg30d": 241.9,
        "heikinAvg30d": 1.759
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 252,
        "ouatsu": 384.161,
        "saikou": 6.52,
        "heikin": 1.01,
        "boshuAvg30d": 241.8,
        "heikinAvg30d": 1.767
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 248,
        "ouatsu": 342.655,
        "saikou": 10,
        "heikin": 1.45,
        "boshuAvg30d": 238.4,
        "heikinAvg30d": 1.806
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 249,
        "ouatsu": 339.856,
        "saikou": 10,
        "heikin": 1.5,
        "boshuAvg30d": 238.5,
        "heikinAvg30d": 1.919
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 249,
        "ouatsu": 331.221,
        "saikou": 2.96,
        "heikin": 0.6,
        "boshuAvg30d": 236.7,
        "heikinAvg30d": 1.403
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 249,
        "ouatsu": 340.867,
        "saikou": 1.33,
        "heikin": 0.51,
        "boshuAvg30d": 236.7,
        "heikinAvg30d": 1.357
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 249,
        "ouatsu": 355.59,
        "saikou": 1.37,
        "heikin": 0.62,
        "boshuAvg30d": 236.7,
        "heikinAvg30d": 1.657
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 248,
        "ouatsu": 378.659,
        "saikou": 4.54,
        "heikin": 0.81,
        "boshuAvg30d": 236.6,
        "heikinAvg30d": 1.567
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 248,
        "ouatsu": 401.994,
        "saikou": 3.23,
        "heikin": 1.09,
        "boshuAvg30d": 235.7,
        "heikinAvg30d": 1.718
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 248,
        "ouatsu": 464.296,
        "saikou": 5.25,
        "heikin": 1.29,
        "boshuAvg30d": 235.7,
        "heikinAvg30d": 1.817
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 247,
        "ouatsu": 532.365,
        "saikou": 3.79,
        "heikin": 1.61,
        "boshuAvg30d": 234.1,
        "heikinAvg30d": 1.822
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 247,
        "ouatsu": 607.771,
        "saikou": 4.5,
        "heikin": 1.52,
        "boshuAvg30d": 234.1,
        "heikinAvg30d": 1.824
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 247,
        "ouatsu": 646.546,
        "saikou": 2.37,
        "heikin": 1.01,
        "boshuAvg30d": 234.1,
        "heikinAvg30d": 1.886
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 247,
        "ouatsu": 631.793,
        "saikou": 2.3,
        "heikin": 1.3,
        "boshuAvg30d": 234.1,
        "heikinAvg30d": 1.995
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 247,
        "ouatsu": 624.122,
        "saikou": 1.48,
        "heikin": 0.99,
        "boshuAvg30d": 234.1,
        "heikinAvg30d": 1.961
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 247,
        "ouatsu": 621.793,
        "saikou": 2.82,
        "heikin": 1.36,
        "boshuAvg30d": 230.3,
        "heikinAvg30d": 2.074
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 247,
        "ouatsu": 626.38,
        "saikou": 2.18,
        "heikin": 1.21,
        "boshuAvg30d": 232.1,
        "heikinAvg30d": 1.797
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 247,
        "ouatsu": 631.197,
        "saikou": 2.27,
        "heikin": 1.06,
        "boshuAvg30d": 232.1,
        "heikinAvg30d": 1.758
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 247,
        "ouatsu": 671.687,
        "saikou": 5.57,
        "heikin": 1.83,
        "boshuAvg30d": 232.1,
        "heikinAvg30d": 1.733
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 246,
        "ouatsu": 662.621,
        "saikou": 3.14,
        "heikin": 0.83,
        "boshuAvg30d": 232.0,
        "heikinAvg30d": 1.607
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 246,
        "ouatsu": 555.446,
        "saikou": 3.07,
        "heikin": 0.73,
        "boshuAvg30d": 231.1,
        "heikinAvg30d": 1.662
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 246,
        "ouatsu": 582.209,
        "saikou": 3.6,
        "heikin": 1.25,
        "boshuAvg30d": 231.1,
        "heikinAvg30d": 1.835
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 245,
        "ouatsu": 562.843,
        "saikou": 3.39,
        "heikin": 1.01,
        "boshuAvg30d": 230.1,
        "heikinAvg30d": 1.621
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 245,
        "ouatsu": 555.4,
        "saikou": 0.87,
        "heikin": 0.42,
        "boshuAvg30d": 230.1,
        "heikinAvg30d": 1.626
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 245,
        "ouatsu": 553.173,
        "saikou": 0.75,
        "heikin": 0.48,
        "boshuAvg30d": 230.1,
        "heikinAvg30d": 1.789
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 243,
        "ouatsu": 515.358,
        "saikou": 3.03,
        "heikin": 1.27,
        "boshuAvg30d": 228.1,
        "heikinAvg30d": 1.832
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 241,
        "ouatsu": 555.265,
        "saikou": 2.78,
        "heikin": 1.22,
        "boshuAvg30d": 226.1,
        "heikinAvg30d": 1.999
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 240,
        "ouatsu": 630.054,
        "saikou": 2.27,
        "heikin": 1.12,
        "boshuAvg30d": 225.1,
        "heikinAvg30d": 1.881
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 231.561,
        "saikou": 9.47,
        "heikin": 2.23,
        "boshuAvg30d": 158.7,
        "heikinAvg30d": 2.092
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 237.798,
        "saikou": 2.43,
        "heikin": 1.39,
        "boshuAvg30d": 158.7,
        "heikinAvg30d": 1.973
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 257.94,
        "saikou": 2.04,
        "heikin": 0.81,
        "boshuAvg30d": 158.7,
        "heikinAvg30d": 1.994
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 265.62,
        "saikou": 9.47,
        "heikin": 1.38,
        "boshuAvg30d": 157.8,
        "heikinAvg30d": 2.037
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 245.228,
        "saikou": 9.47,
        "heikin": 2.27,
        "boshuAvg30d": 157.7,
        "heikinAvg30d": 2.094
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 243.229,
        "saikou": 9.47,
        "heikin": 2.08,
        "boshuAvg30d": 156.8,
        "heikinAvg30d": 2.057
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 269.168,
        "saikou": 9.47,
        "heikin": 2.31,
        "boshuAvg30d": 155.7,
        "heikinAvg30d": 2.016
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 259.976,
        "saikou": 9.47,
        "heikin": 2.33,
        "boshuAvg30d": 155.7,
        "heikinAvg30d": 1.947
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 261.975,
        "saikou": 3.4,
        "heikin": 1.81,
        "boshuAvg30d": 155.7,
        "heikinAvg30d": 1.866
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 240.075,
        "saikou": 3.14,
        "heikin": 1.74,
        "boshuAvg30d": 155.7,
        "heikinAvg30d": 1.939
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 242.065,
        "saikou": 2.53,
        "heikin": 1.49,
        "boshuAvg30d": 155.7,
        "heikinAvg30d": 1.854
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 247.427,
        "saikou": 2.52,
        "heikin": 1.04,
        "boshuAvg30d": 155.7,
        "heikinAvg30d": 1.886
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 242.807,
        "saikou": 1.15,
        "heikin": 0.93,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 2.203
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 236.839,
        "saikou": 4.87,
        "heikin": 2.88,
        "boshuAvg30d": 170.6,
        "heikinAvg30d": 2.326
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 232.914,
        "saikou": 4.99,
        "heikin": 2.98,
        "boshuAvg30d": 173.6,
        "heikinAvg30d": 2.445
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 239.434,
        "saikou": 4.27,
        "heikin": 2.53,
        "boshuAvg30d": 175.6,
        "heikinAvg30d": 2.428
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 243.423,
        "saikou": 5.21,
        "heikin": 2.65,
        "boshuAvg30d": 175.6,
        "heikinAvg30d": 2.479
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 250.941,
        "saikou": 5.06,
        "heikin": 2.58,
        "boshuAvg30d": 175.6,
        "heikinAvg30d": 2.501
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 232.67,
        "saikou": 6.69,
        "heikin": 2.57,
        "boshuAvg30d": 180.6,
        "heikinAvg30d": 2.422
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 218.517,
        "saikou": 6.69,
        "heikin": 3.63,
        "boshuAvg30d": 180.6,
        "heikinAvg30d": 3.018
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 212.601,
        "saikou": 6.69,
        "heikin": 3.85,
        "boshuAvg30d": 180.7,
        "heikinAvg30d": 3.184
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 210.611,
        "saikou": 6.69,
        "heikin": 3.82,
        "boshuAvg30d": 180.6,
        "heikinAvg30d": 3.166
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 196.447,
        "saikou": 6.69,
        "heikin": 3.16,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 3.159
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 194.538,
        "saikou": 6.69,
        "heikin": 3.1,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 3.456
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 190.467,
        "saikou": 5.8,
        "heikin": 2.9,
        "boshuAvg30d": 174.7,
        "heikinAvg30d": 3.927
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 182.57,
        "saikou": 6,
        "heikin": 3.11,
        "boshuAvg30d": 174.7,
        "heikinAvg30d": 3.901
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 174.727,
        "saikou": 5.54,
        "heikin": 1.7,
        "boshuAvg30d": 174.7,
        "heikinAvg30d": 2.655
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 212.671,
        "saikou": 9.47,
        "heikin": 2.13,
        "boshuAvg30d": 174.6,
        "heikinAvg30d": 2.596
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 220.567,
        "saikou": 9.47,
        "heikin": 2.78,
        "boshuAvg30d": 174.6,
        "heikinAvg30d": 2.608
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 301.298,
        "saikou": 9.47,
        "heikin": 2.77,
        "boshuAvg30d": 174.6,
        "heikinAvg30d": 2.716
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 301.298,
        "saikou": 9.47,
        "heikin": 2.71,
        "boshuAvg30d": 172.7,
        "heikinAvg30d": 2.91
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 335.216,
        "saikou": 9.47,
        "heikin": 2.68,
        "boshuAvg30d": 172.7,
        "heikinAvg30d": 2.952
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 314.472,
        "saikou": 9.47,
        "heikin": 3.19,
        "boshuAvg30d": 172.7,
        "heikinAvg30d": 3.112
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 314.08,
        "saikou": 9.47,
        "heikin": 3.66,
        "boshuAvg30d": 171.7,
        "heikinAvg30d": 3.841
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 410.887,
        "saikou": 5.68,
        "heikin": 3.23,
        "boshuAvg30d": 171.7,
        "heikinAvg30d": 3.733
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 430.913,
        "saikou": 5.54,
        "heikin": 2.64,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 3.151
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 438.24,
        "saikou": 6.69,
        "heikin": 3.14,
        "boshuAvg30d": 168.9,
        "heikinAvg30d": 3.358
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 438.24,
        "saikou": 6.69,
        "heikin": 3.16,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 3.313
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 483.674,
        "saikou": 6.69,
        "heikin": 2.42,
        "boshuAvg30d": 168.9,
        "heikinAvg30d": 2.619
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 474.108,
        "saikou": 6.4,
        "heikin": 2.36,
        "boshuAvg30d": 168.9,
        "heikinAvg30d": 2.658
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 456.181,
        "saikou": 5.5,
        "heikin": 2.33,
        "boshuAvg30d": 168.9,
        "heikinAvg30d": 2.481
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 452.1,
        "saikou": 4.43,
        "heikin": 2.22,
        "boshuAvg30d": 168.9,
        "heikinAvg30d": 2.296
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 439.89,
        "saikou": 5.51,
        "heikin": 2.25,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 2.22
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 445.733,
        "saikou": 4.47,
        "heikin": 1.9,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 2.447
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 464.426,
        "saikou": 4.45,
        "heikin": 1.74,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 2.511
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 477.884,
        "saikou": 3.31,
        "heikin": 1.5,
        "boshuAvg30d": 168.9,
        "heikinAvg30d": 2.37
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 473.922,
        "saikou": 5.55,
        "heikin": 1.88,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 2.307
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 468.726,
        "saikou": 2.95,
        "heikin": 1.51,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 2.182
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 20.9,
        "saikou": 8.95,
        "heikin": 2.26,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.627
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 20.9,
        "saikou": 8.45,
        "heikin": 3.8,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.804
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 20.9,
        "saikou": 8.45,
        "heikin": 2.71,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.384
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 20.9,
        "saikou": 8.45,
        "heikin": 2.95,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.411
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 20.9,
        "saikou": 8.45,
        "heikin": 4.84,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 4.045
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 20.9,
        "saikou": 8.45,
        "heikin": 3.56,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.916
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 20.9,
        "saikou": 8.45,
        "heikin": 3.11,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 5.739
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 20.9,
        "saikou": 8.45,
        "heikin": 3.74,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.761
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 41.246,
        "saikou": 5.65,
        "heikin": 3.92,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.039
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 5.028
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 16.482,
        "saikou": 4.56,
        "heikin": 4.56,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.71
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 24.858,
        "saikou": 4.56,
        "heikin": 4.56,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.767
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 47.858,
        "saikou": 5.94,
        "heikin": 5.78,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 5.402
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 55.922,
        "saikou": 7.65,
        "heikin": 7.49,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 5.267
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 61.9,
        "saikou": 8.61,
        "heikin": 8.45,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.638
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 63.898,
        "saikou": 8.24,
        "heikin": 7.84,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.066
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 63.898,
        "saikou": 7.85,
        "heikin": 7.47,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 6.514
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 63.898,
        "saikou": 7.78,
        "heikin": 7.36,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.405
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.05,
        "heikin": 7.11,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.318
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.9,
        "heikin": 5.21,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.544
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 66.937,
        "saikou": 10,
        "heikin": 4.09,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.199
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 66.937,
        "saikou": 10,
        "heikin": 3.9,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.994
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 61.647,
        "saikou": 10,
        "heikin": 1.79,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.618
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 60.655,
        "saikou": 0.6,
        "heikin": 0.5,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.307
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 66.937,
        "saikou": 0.46,
        "heikin": 0.43,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 4.499
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 66.937,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.583
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 66.937,
        "saikou": 10,
        "heikin": 1.69,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.48
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 66.679,
        "saikou": 10,
        "heikin": 6.21,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.444
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 60.827,
        "saikou": 10,
        "heikin": 7.25,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.084
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 59.457,
        "saikou": 10,
        "heikin": 7.8,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.272
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 7.96,
        "boshuAvg30d": 69.8,
        "heikinAvg30d": 7.507
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 8.77,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.717
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 9.9,
        "heikin": 9.08,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.233
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 10,
        "heikin": 10,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.612
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 10,
        "heikin": 10,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.119
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 9.75,
        "heikin": 9.59,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.996
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 21.554,
        "saikou": 9.9,
        "heikin": 8.7,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.079
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 8.63,
        "heikin": 8.63,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.427
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 8.52,
        "heikin": 8.52,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.034
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 47.898,
        "saikou": 8.46,
        "heikin": 7.41,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.337
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 47.898,
        "saikou": 8.89,
        "heikin": 7.84,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.922
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 47.898,
        "saikou": 8.46,
        "heikin": 7.27,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 5.999
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 47.898,
        "saikou": 8.79,
        "heikin": 7.59,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 5.316
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 47.898,
        "saikou": 8.38,
        "heikin": 7.2,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 4.888
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 47.898,
        "saikou": 7.8,
        "heikin": 6.65,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 6.174
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 47.898,
        "saikou": 6.68,
        "heikin": 5.65,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 6.033
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 22.898,
        "saikou": 5.18,
        "heikin": 5.18,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 6.049
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 11.93,
        "saikou": 1.05,
        "heikin": 1.05,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 4.291
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 172.645,
        "saikou": 9.99,
        "heikin": 2.79,
        "boshuAvg30d": 251.2,
        "heikinAvg30d": 3.565
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 192.697,
        "saikou": 8,
        "heikin": 1.63,
        "boshuAvg30d": 251.2,
        "heikinAvg30d": 2.665
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 192.704,
        "saikou": 8.5,
        "heikin": 1.55,
        "boshuAvg30d": 251.2,
        "heikinAvg30d": 2.549
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 179.594,
        "saikou": 8.5,
        "heikin": 1.61,
        "boshuAvg30d": 251.2,
        "heikinAvg30d": 2.554
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 143.379,
        "saikou": 8.5,
        "heikin": 2.28,
        "boshuAvg30d": 250.2,
        "heikinAvg30d": 3.037
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 145.028,
        "saikou": 8.5,
        "heikin": 2.58,
        "boshuAvg30d": 250.2,
        "heikinAvg30d": 3.447
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 117.681,
        "saikou": 8.5,
        "heikin": 3.55,
        "boshuAvg30d": 250.2,
        "heikinAvg30d": 3.914
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 119.364,
        "saikou": 8.5,
        "heikin": 3.66,
        "boshuAvg30d": 250.2,
        "heikinAvg30d": 4.182
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 119.364,
        "saikou": 2.31,
        "heikin": 2.31,
        "boshuAvg30d": 251.1,
        "heikinAvg30d": 3.958
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 158.59,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 251.2,
        "heikinAvg30d": 3.505
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 178.204,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 251.2,
        "heikinAvg30d": 3.565
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 197.812,
        "saikou": 1.83,
        "heikin": 0.75,
        "boshuAvg30d": 251.2,
        "heikinAvg30d": 3.541
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 219.573,
        "saikou": 1.3,
        "heikin": 0.69,
        "boshuAvg30d": 261.2,
        "heikinAvg30d": 3.758
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 162.589,
        "saikou": 2.52,
        "heikin": 0.99,
        "boshuAvg30d": 265.2,
        "heikinAvg30d": 4.021
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 119.364,
        "saikou": 3.74,
        "heikin": 2.58,
        "boshuAvg30d": 270.1,
        "heikinAvg30d": 4.782
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 119.364,
        "saikou": 2.91,
        "heikin": 2.64,
        "boshuAvg30d": 272.2,
        "heikinAvg30d": 4.929
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 119.364,
        "saikou": 8.94,
        "heikin": 4.55,
        "boshuAvg30d": 272.2,
        "heikinAvg30d": 4.822
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 119.364,
        "saikou": 8.94,
        "heikin": 4.77,
        "boshuAvg30d": 272.2,
        "heikinAvg30d": 5.317
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 119.364,
        "saikou": 8.99,
        "heikin": 5.47,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 5.523
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 119.364,
        "saikou": 8.94,
        "heikin": 5.67,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 5.434
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 117.379,
        "saikou": 8.94,
        "heikin": 5.92,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 5.313
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 149.539,
        "saikou": 8.94,
        "heikin": 4.49,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 5.007
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 202.145,
        "saikou": 8.94,
        "heikin": 3.6,
        "boshuAvg30d": 275.6,
        "heikinAvg30d": 4.935
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 220.096,
        "saikou": 8.73,
        "heikin": 1.95,
        "boshuAvg30d": 276.5,
        "heikinAvg30d": 4.669
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 234.046,
        "saikou": 5.07,
        "heikin": 1.15,
        "boshuAvg30d": 274.6,
        "heikinAvg30d": 4.223
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 224.092,
        "saikou": 8.7,
        "heikin": 1.73,
        "boshuAvg30d": 274.6,
        "heikinAvg30d": 4.294
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 172.432,
        "saikou": 9.98,
        "heikin": 4.14,
        "boshuAvg30d": 274.6,
        "heikinAvg30d": 5.049
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 66.171,
        "saikou": 9.99,
        "heikin": 8.68,
        "boshuAvg30d": 274.6,
        "heikinAvg30d": 5.405
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 66.171,
        "saikou": 9.99,
        "heikin": 8.65,
        "boshuAvg30d": 274.6,
        "heikinAvg30d": 6.077
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 78.477,
        "saikou": 9.99,
        "heikin": 7.36,
        "boshuAvg30d": 274.6,
        "heikinAvg30d": 5.981
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 73.099,
        "saikou": 9.99,
        "heikin": 5.65,
        "boshuAvg30d": 274.5,
        "heikinAvg30d": 5.773
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 49.488,
        "saikou": 9.99,
        "heikin": 7.95,
        "boshuAvg30d": 274.5,
        "heikinAvg30d": 6.082
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 51.171,
        "saikou": 8.91,
        "heikin": 6.6,
        "boshuAvg30d": 274.5,
        "heikinAvg30d": 5.503
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 51.171,
        "saikou": 8.5,
        "heikin": 6.34,
        "boshuAvg30d": 274.5,
        "heikinAvg30d": 5.124
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 51.171,
        "saikou": 6.79,
        "heikin": 4.46,
        "boshuAvg30d": 274.4,
        "heikinAvg30d": 5.5
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 51.171,
        "saikou": 8.47,
        "heikin": 6.87,
        "boshuAvg30d": 273.4,
        "heikinAvg30d": 5.539
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 49.211,
        "saikou": 8.5,
        "heikin": 6.9,
        "boshuAvg30d": 271.6,
        "heikinAvg30d": 5.482
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 49.211,
        "saikou": 8.5,
        "heikin": 7,
        "boshuAvg30d": 271.6,
        "heikinAvg30d": 5.535
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 51.171,
        "saikou": 8.5,
        "heikin": 7.43,
        "boshuAvg30d": 271.6,
        "heikinAvg30d": 5.454
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 51.171,
        "saikou": 8.27,
        "heikin": 7.72,
        "boshuAvg30d": 270.6,
        "heikinAvg30d": 4.744
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 64.186,
        "saikou": 8.08,
        "heikin": 7.53,
        "boshuAvg30d": 269.7,
        "heikinAvg30d": 5.025
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 115.401,
        "saikou": 2.98,
        "heikin": 2.6,
        "boshuAvg30d": 270.6,
        "heikinAvg30d": 4.945
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 6.37,
        "heikin": 2.75,
        "boshuAvg30d": 270.6,
        "heikinAvg30d": 4.675
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 7.44,
        "heikin": 2.51,
        "boshuAvg30d": 270.6,
        "heikinAvg30d": 4.625
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 7.44,
        "heikin": 2.63,
        "boshuAvg30d": 270.6,
        "heikinAvg30d": 4.624
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 156.612,
        "saikou": 2.95,
        "heikin": 1.11,
        "boshuAvg30d": 268.6,
        "heikinAvg30d": 4.66
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 123.893,
        "saikou": 7.44,
        "heikin": 2.39,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 4.358
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 115.703,
        "saikou": 1.3,
        "heikin": 1.3,
        "boshuAvg30d": 265.4,
        "heikinAvg30d": 3.78
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 118,
        "ouatsu": 156.841,
        "saikou": 3.58,
        "heikin": 2.85,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 2.3
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 118,
        "ouatsu": 167.32,
        "saikou": 6.5,
        "heikin": 2.5,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 2.23
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 118,
        "ouatsu": 169.12,
        "saikou": 3.03,
        "heikin": 2.34,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 2.23
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 118,
        "ouatsu": 171.11,
        "saikou": 6.5,
        "heikin": 2.28,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 1.997
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 118,
        "ouatsu": 149.232,
        "saikou": 4.34,
        "heikin": 3.26,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 2.011
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 118,
        "ouatsu": 149.232,
        "saikou": 6.53,
        "heikin": 4.48,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 2.163
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 165.008,
        "saikou": 6.03,
        "heikin": 4.83,
        "boshuAvg30d": 112.6,
        "heikinAvg30d": 2.463
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 206.202,
        "saikou": 6.73,
        "heikin": 5.63,
        "boshuAvg30d": 113.5,
        "heikinAvg30d": 3.025
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 186.886,
        "saikou": 6.73,
        "heikin": 4.25,
        "boshuAvg30d": 113.5,
        "heikinAvg30d": 2.761
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 186.886,
        "saikou": 6.03,
        "heikin": 4.47,
        "boshuAvg30d": 113.5,
        "heikinAvg30d": 2.879
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 188.874,
        "saikou": 5.63,
        "heikin": 4.23,
        "boshuAvg30d": 113.5,
        "heikinAvg30d": 3.231
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 188.874,
        "saikou": 5.63,
        "heikin": 4.2,
        "boshuAvg30d": 113.5,
        "heikinAvg30d": 3.205
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 121,
        "ouatsu": 198.529,
        "saikou": 6.73,
        "heikin": 5.79,
        "boshuAvg30d": 115.5,
        "heikinAvg30d": 3.296
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 122,
        "ouatsu": 198.529,
        "saikou": 8.46,
        "heikin": 5.2,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 3.828
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 123,
        "ouatsu": 198.093,
        "saikou": 9.41,
        "heikin": 6.28,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 3.901
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 124,
        "ouatsu": 198.093,
        "saikou": 9.03,
        "heikin": 6.37,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.343
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 124,
        "ouatsu": 198.093,
        "saikou": 8.64,
        "heikin": 6.18,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 3.502
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 124,
        "ouatsu": 198.529,
        "saikou": 4.65,
        "heikin": 3.41,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 2.78
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 127,
        "ouatsu": 194.065,
        "saikou": 3.58,
        "heikin": 1.54,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.782
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 128,
        "ouatsu": 201.601,
        "saikou": 3.24,
        "heikin": 1.42,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 2.594
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 129,
        "ouatsu": 201.989,
        "saikou": 2.29,
        "heikin": 1.08,
        "boshuAvg30d": 122.6,
        "heikinAvg30d": 2.718
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 130,
        "ouatsu": 202.377,
        "saikou": 6.08,
        "heikin": 1.91,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.562
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 130,
        "ouatsu": 194.423,
        "saikou": 6.5,
        "heikin": 1.81,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.582
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 130,
        "ouatsu": 190.427,
        "saikou": 2.18,
        "heikin": 0.59,
        "boshuAvg30d": 123.6,
        "heikinAvg30d": 2.371
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 128,
        "ouatsu": 190.427,
        "saikou": 2.13,
        "heikin": 0.65,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.258
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 128,
        "ouatsu": 190.427,
        "saikou": 2.08,
        "heikin": 0.6,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.335
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 128,
        "ouatsu": 200.577,
        "saikou": 2.29,
        "heikin": 0.98,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.423
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 128,
        "ouatsu": 200.577,
        "saikou": 2.29,
        "heikin": 1,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.528
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 127,
        "ouatsu": 200.189,
        "saikou": 2.29,
        "heikin": 1.18,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.52
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 127,
        "ouatsu": 199.801,
        "saikou": 2.69,
        "heikin": 1.38,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 2.82
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 126,
        "ouatsu": 222.865,
        "saikou": 3.3,
        "heikin": 1.44,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.375
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 126,
        "ouatsu": 201.601,
        "saikou": 4.65,
        "heikin": 3.22,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.647
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 126,
        "ouatsu": 168.403,
        "saikou": 9.47,
        "heikin": 5.62,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.895
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 126,
        "ouatsu": 99.864,
        "saikou": 4,
        "heikin": 2.71,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 4.548
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 126,
        "ouatsu": 98.064,
        "saikou": 3.32,
        "heikin": 2.62,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 5.098
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 126,
        "ouatsu": 184.343,
        "saikou": 9.95,
        "heikin": 8.65,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 4.78
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 125,
        "ouatsu": 185.223,
        "saikou": 9.73,
        "heikin": 8.46,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.859
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 125,
        "ouatsu": 197.173,
        "saikou": 9.73,
        "heikin": 8.46,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.413
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 125,
        "ouatsu": 198.973,
        "saikou": 9.61,
        "heikin": 8.36,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.139
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 125,
        "ouatsu": 200.963,
        "saikou": 9.56,
        "heikin": 8.32,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.953
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 125,
        "ouatsu": 189.013,
        "saikou": 9.99,
        "heikin": 8.68,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 4.2
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 125,
        "ouatsu": 189.013,
        "saikou": 9.56,
        "heikin": 6.7,
        "boshuAvg30d": 118.6,
        "heikinAvg30d": 4.242
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 124,
        "ouatsu": 169.804,
        "saikou": 9.89,
        "heikin": 8.3,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 3.682
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 124,
        "ouatsu": 189.013,
        "saikou": 9.47,
        "heikin": 6.5,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 3.352
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 124,
        "ouatsu": 187.213,
        "saikou": 8.89,
        "heikin": 6.16,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 3.266
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 123,
        "ouatsu": 187.649,
        "saikou": 7.77,
        "heikin": 5.93,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 2.874
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 122,
        "ouatsu": 187.649,
        "saikou": 8.66,
        "heikin": 6.55,
        "boshuAvg30d": 115.6,
        "heikinAvg30d": 2.915
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 121,
        "ouatsu": 185.849,
        "saikou": 4.49,
        "heikin": 3.33,
        "boshuAvg30d": 115.5,
        "heikinAvg30d": 2.42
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
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.883
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.827
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.805
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.771
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.796
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.833
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.843
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.6,
        "heikin": 0.58,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.814
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.7,
        "heikin": 0.75,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.86
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.83,
        "heikin": 0.65,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.871
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.7,
        "heikin": 0.71,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.891
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.7,
        "heikin": 0.64,
        "boshuAvg30d": 40.2,
        "heikinAvg30d": 0.87
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.64,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 0.924
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.64,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 0.911
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 178.783,
        "saikou": 3.01,
        "heikin": 0.77,
        "boshuAvg30d": 44.2,
        "heikinAvg30d": 0.917
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 178.783,
        "saikou": 2.56,
        "heikin": 0.69,
        "boshuAvg30d": 45.2,
        "heikinAvg30d": 0.94
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 178.783,
        "saikou": 1.7,
        "heikin": 0.65,
        "boshuAvg30d": 45.2,
        "heikinAvg30d": 0.954
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 45.2,
        "heikinAvg30d": 0.82
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 0.867
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.83,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 0.85
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 170.8,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.831
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 166.8,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 0.881
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 166.783,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 0.927
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 164.783,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 0.922
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 163.783,
        "saikou": 1.6,
        "heikin": 0.95,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.924
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 165.783,
        "saikou": 1.6,
        "heikin": 0.92,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.93
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 168.783,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.897
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 172.783,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 0.853
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.71,
        "boshuAvg30d": 47.2,
        "heikinAvg30d": 0.837
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 178.783,
        "saikou": 1.6,
        "heikin": 0.71,
        "boshuAvg30d": 46.3,
        "heikinAvg30d": 0.856
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 144.783,
        "saikou": 1.6,
        "heikin": 0.78,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 0.944
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 0.933
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.58,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 0.962
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 156.326,
        "saikou": 3.73,
        "heikin": 0.73,
        "boshuAvg30d": 43.2,
        "heikinAvg30d": 0.89
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 156.326,
        "saikou": 3.83,
        "heikin": 0.73,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 0.943
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 42.2,
        "heikinAvg30d": 0.884
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.56,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.965
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.56,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.943
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.56,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.943
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.56,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.981
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.56,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.966
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.89,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.961
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 204.326,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.97
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 204.326,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.963
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 204.326,
        "saikou": 1.08,
        "heikin": 0.47,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.949
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 204.326,
        "saikou": 1.07,
        "heikin": 0.57,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.939
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 204.326,
        "saikou": 1.6,
        "heikin": 0.54,
        "boshuAvg30d": 41.2,
        "heikinAvg30d": 0.963
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 204.326,
        "saikou": 1.07,
        "heikin": 0.46,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.904
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 184.759,
        "saikou": 5.32,
        "heikin": 2.87,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 4.114
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 219.199,
        "saikou": 4.73,
        "heikin": 2.84,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 4.077
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 221.097,
        "saikou": 2.37,
        "heikin": 1.59,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 3.898
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 221.103,
        "saikou": 3.61,
        "heikin": 2.08,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 3.818
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 223.101,
        "saikou": 5.55,
        "heikin": 3.3,
        "boshuAvg30d": 166.5,
        "heikinAvg30d": 3.551
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 225.424,
        "saikou": 5.55,
        "heikin": 3.46,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.845
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 232.43,
        "saikou": 5.73,
        "heikin": 3.36,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 3.719
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 257.548,
        "saikou": 6.79,
        "heikin": 2.89,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 3.924
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 273.016,
        "saikou": 7.21,
        "heikin": 4.46,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 3.852
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 274.516,
        "saikou": 7.22,
        "heikin": 3.81,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 4.145
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 274.516,
        "saikou": 6.09,
        "heikin": 2.89,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 4.344
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 274.44,
        "saikou": 7.88,
        "heikin": 3.98,
        "boshuAvg30d": 167.4,
        "heikinAvg30d": 4.569
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 272.253,
        "saikou": 8.49,
        "heikin": 4.94,
        "boshuAvg30d": 170.4,
        "heikinAvg30d": 4.683
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 273.253,
        "saikou": 9.12,
        "heikin": 6.13,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 5.034
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 338.655,
        "saikou": 7.43,
        "heikin": 5.91,
        "boshuAvg30d": 172.4,
        "heikinAvg30d": 4.262
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 342.655,
        "saikou": 6.95,
        "heikin": 5.49,
        "boshuAvg30d": 173.4,
        "heikinAvg30d": 3.88
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 215.605,
        "saikou": 8.21,
        "heikin": 4.79,
        "boshuAvg30d": 173.4,
        "heikinAvg30d": 3.983
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 188.605,
        "saikou": 7.79,
        "heikin": 4.74,
        "boshuAvg30d": 173.4,
        "heikinAvg30d": 3.604
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 177.805,
        "saikou": 5.11,
        "heikin": 3.54,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 3.668
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 270.153,
        "saikou": 2.95,
        "heikin": 1.9,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 3.559
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 230.054,
        "saikou": 3.74,
        "heikin": 2.09,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 3.628
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 225.064,
        "saikou": 4.46,
        "heikin": 2.35,
        "boshuAvg30d": 179.5,
        "heikinAvg30d": 3.291
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 226.52,
        "saikou": 3.93,
        "heikin": 1.49,
        "boshuAvg30d": 179.5,
        "heikinAvg30d": 2.743
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 206.708,
        "saikou": 2.26,
        "heikin": 1.32,
        "boshuAvg30d": 179.5,
        "heikinAvg30d": 2.477
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 191.423,
        "saikou": 2.02,
        "heikin": 1.29,
        "boshuAvg30d": 178.6,
        "heikinAvg30d": 2.288
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 193.428,
        "saikou": 2.75,
        "heikin": 0.73,
        "boshuAvg30d": 178.6,
        "heikinAvg30d": 2.417
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 203.1,
        "saikou": 1.69,
        "heikin": 1.63,
        "boshuAvg30d": 178.6,
        "heikinAvg30d": 2.887
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 224.924,
        "saikou": 2.56,
        "heikin": 2.4,
        "boshuAvg30d": 177.6,
        "heikinAvg30d": 3.658
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 258.616,
        "saikou": 2.56,
        "heikin": 2.43,
        "boshuAvg30d": 177.6,
        "heikinAvg30d": 4.168
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 247.268,
        "saikou": 7.55,
        "heikin": 5.51,
        "boshuAvg30d": 175.6,
        "heikinAvg30d": 4.966
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 228.506,
        "saikou": 7.81,
        "heikin": 5.51,
        "boshuAvg30d": 172.5,
        "heikinAvg30d": 4.65
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 185.506,
        "saikou": 9.28,
        "heikin": 6.71,
        "boshuAvg30d": 172.5,
        "heikinAvg30d": 5.441
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 280.306,
        "saikou": 10,
        "heikin": 8.85,
        "boshuAvg30d": 172.5,
        "heikinAvg30d": 5.984
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 293.639,
        "saikou": 9.94,
        "heikin": 9.35,
        "boshuAvg30d": 171.5,
        "heikinAvg30d": 6.379
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 229.169,
        "saikou": 9.2,
        "heikin": 8.65,
        "boshuAvg30d": 171.5,
        "heikinAvg30d": 6.581
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 225.197,
        "saikou": 9.18,
        "heikin": 9.18,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 6.654
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 220.304,
        "saikou": 9.18,
        "heikin": 9.18,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 6.673
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 243.446,
        "saikou": 8.94,
        "heikin": 8.94,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 6.252
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 247.324,
        "saikou": 8.94,
        "heikin": 8.94,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 6.222
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 249.313,
        "saikou": 8.69,
        "heikin": 8.69,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 6.14
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 243.98,
        "saikou": 8.62,
        "heikin": 8.62,
        "boshuAvg30d": 168.6,
        "heikinAvg30d": 5.642
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 249.854,
        "saikou": 8.68,
        "heikin": 8.68,
        "boshuAvg30d": 168.6,
        "heikinAvg30d": 5.777
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 243.107,
        "saikou": 8.83,
        "heikin": 8.83,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 5.669
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 248.933,
        "saikou": 7.93,
        "heikin": 7.93,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 5.352
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 255.798,
        "saikou": 9.63,
        "heikin": 8.32,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 5.044
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 179.796,
        "saikou": 8.75,
        "heikin": 7.82,
        "boshuAvg30d": 170.4,
        "heikinAvg30d": 4.854
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 177.798,
        "saikou": 8.74,
        "heikin": 7.82,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 4.636
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 168.9,
        "saikou": 8.23,
        "heikin": 5.06,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 4.101
      }
    ]
  }
};
