// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/27〜2026/12/26）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-27",
  "fetchedAt": "2026-12-27",
  "avgWindowLabel": "過去30日平均（2026/11/27〜2026/12/26）",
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
      "ouatsu": 1439.988,
      "saikou": 10,
      "heikin": 2.4,
      "boshuAvg30d": 1025.1,
      "heikinAvg30d": 2.278
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 998,
      "ouatsu": 1453.61,
      "saikou": 10,
      "heikin": 2.67,
      "boshuAvg30d": 1025.1,
      "heikinAvg30d": 2.396
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 998,
      "ouatsu": 1554.554,
      "saikou": 10,
      "heikin": 2.28,
      "boshuAvg30d": 1025.1,
      "heikinAvg30d": 2.212
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 997,
      "ouatsu": 1535.233,
      "saikou": 10,
      "heikin": 2.88,
      "boshuAvg30d": 1024.1,
      "heikinAvg30d": 2.322
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 992,
      "ouatsu": 1567.8,
      "saikou": 10,
      "heikin": 2.9,
      "boshuAvg30d": 1019.0,
      "heikinAvg30d": 2.341
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 992,
      "ouatsu": 1475.162,
      "saikou": 10,
      "heikin": 2.47,
      "boshuAvg30d": 1018.6,
      "heikinAvg30d": 2.378
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 988,
      "ouatsu": 1776.026,
      "saikou": 9.91,
      "heikin": 2.94,
      "boshuAvg30d": 1023.0,
      "heikinAvg30d": 2.511
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 990,
      "ouatsu": 1777.115,
      "saikou": 10,
      "heikin": 2.29,
      "boshuAvg30d": 1025.3,
      "heikinAvg30d": 2.57
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 991,
      "ouatsu": 1818.719,
      "saikou": 10,
      "heikin": 2.66,
      "boshuAvg30d": 1026.1,
      "heikinAvg30d": 2.484
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 993,
      "ouatsu": 1896.568,
      "saikou": 9.91,
      "heikin": 2.59,
      "boshuAvg30d": 1028.1,
      "heikinAvg30d": 2.507
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 993,
      "ouatsu": 1825.299,
      "saikou": 10,
      "heikin": 2.16,
      "boshuAvg30d": 1028.1,
      "heikinAvg30d": 2.449
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 993,
      "ouatsu": 1865.127,
      "saikou": 10,
      "heikin": 2.56,
      "boshuAvg30d": 1028.1,
      "heikinAvg30d": 2.505
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1054,
      "ouatsu": 1797.796,
      "saikou": 9.8,
      "heikin": 2.07,
      "boshuAvg30d": 1088.9,
      "heikinAvg30d": 2.464
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1077,
      "ouatsu": 1739.943,
      "saikou": 10,
      "heikin": 2.56,
      "boshuAvg30d": 1112.1,
      "heikinAvg30d": 2.778
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1097,
      "ouatsu": 1598.638,
      "saikou": 10,
      "heikin": 2.86,
      "boshuAvg30d": 1132.7,
      "heikinAvg30d": 2.952
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1111,
      "ouatsu": 1661.091,
      "saikou": 9.99,
      "heikin": 2.86,
      "boshuAvg30d": 1146.8,
      "heikinAvg30d": 2.933
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1111,
      "ouatsu": 1899.715,
      "saikou": 10,
      "heikin": 2.1,
      "boshuAvg30d": 1146.8,
      "heikinAvg30d": 2.853
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1111,
      "ouatsu": 1828.587,
      "saikou": 10,
      "heikin": 2.8,
      "boshuAvg30d": 1146.8,
      "heikinAvg30d": 2.929
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1040,
      "ouatsu": 1793.191,
      "saikou": 9.99,
      "heikin": 2.39,
      "boshuAvg30d": 1090.7,
      "heikinAvg30d": 2.803
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1045,
      "ouatsu": 1781.779,
      "saikou": 10,
      "heikin": 2.73,
      "boshuAvg30d": 1095.8,
      "heikinAvg30d": 2.838
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1051,
      "ouatsu": 1594.475,
      "saikou": 10,
      "heikin": 2.83,
      "boshuAvg30d": 1095.8,
      "heikinAvg30d": 2.817
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1052,
      "ouatsu": 1557.57,
      "saikou": 10,
      "heikin": 2.64,
      "boshuAvg30d": 1097.2,
      "heikinAvg30d": 2.731
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1048,
      "ouatsu": 1713.658,
      "saikou": 10,
      "heikin": 2.61,
      "boshuAvg30d": 1092.8,
      "heikinAvg30d": 2.721
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1048,
      "ouatsu": 1753.514,
      "saikou": 9.99,
      "heikin": 2.45,
      "boshuAvg30d": 1092.8,
      "heikinAvg30d": 2.643
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1037,
      "ouatsu": 1608.253,
      "saikou": 10,
      "heikin": 2.11,
      "boshuAvg30d": 1083.6,
      "heikinAvg30d": 2.353
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1037,
      "ouatsu": 1663.56,
      "saikou": 10,
      "heikin": 2.55,
      "boshuAvg30d": 1083.6,
      "heikinAvg30d": 2.391
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1037,
      "ouatsu": 1617.836,
      "saikou": 10,
      "heikin": 2.34,
      "boshuAvg30d": 1083.6,
      "heikinAvg30d": 2.558
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1031,
      "ouatsu": 1675.024,
      "saikou": 10,
      "heikin": 2.59,
      "boshuAvg30d": 1077.9,
      "heikinAvg30d": 2.796
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1030,
      "ouatsu": 1656.551,
      "saikou": 10,
      "heikin": 2.2,
      "boshuAvg30d": 1074.0,
      "heikinAvg30d": 2.803
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1026,
      "ouatsu": 1751.273,
      "saikou": 10,
      "heikin": 2.09,
      "boshuAvg30d": 1069.8,
      "heikinAvg30d": 2.962
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1097,
      "ouatsu": 1984.312,
      "saikou": 9.91,
      "heikin": 2.76,
      "boshuAvg30d": 1132.2,
      "heikinAvg30d": 3.005
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1098,
      "ouatsu": 2187.197,
      "saikou": 10,
      "heikin": 2.41,
      "boshuAvg30d": 1133.0,
      "heikinAvg30d": 3.162
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1099,
      "ouatsu": 1892.89,
      "saikou": 10,
      "heikin": 2.58,
      "boshuAvg30d": 1133.9,
      "heikinAvg30d": 3.272
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1095,
      "ouatsu": 1870.961,
      "saikou": 10,
      "heikin": 3.45,
      "boshuAvg30d": 1130.2,
      "heikinAvg30d": 3.486
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1093,
      "ouatsu": 1734.36,
      "saikou": 10,
      "heikin": 3.29,
      "boshuAvg30d": 1127.2,
      "heikinAvg30d": 3.415
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1088,
      "ouatsu": 1799.99,
      "saikou": 9.99,
      "heikin": 3.4,
      "boshuAvg30d": 1122.2,
      "heikinAvg30d": 3.399
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1084,
      "ouatsu": 1654.625,
      "saikou": 9.99,
      "heikin": 3.21,
      "boshuAvg30d": 1118.6,
      "heikinAvg30d": 3.371
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1083,
      "ouatsu": 1707.111,
      "saikou": 10,
      "heikin": 3.1,
      "boshuAvg30d": 1117.8,
      "heikinAvg30d": 3.37
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1084,
      "ouatsu": 1738.045,
      "saikou": 9.99,
      "heikin": 3.14,
      "boshuAvg30d": 1118.6,
      "heikinAvg30d": 3.185
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1081,
      "ouatsu": 1616.373,
      "saikou": 10,
      "heikin": 2.87,
      "boshuAvg30d": 1115.8,
      "heikinAvg30d": 3.104
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1078,
      "ouatsu": 1782.741,
      "saikou": 9.99,
      "heikin": 3.12,
      "boshuAvg30d": 1112.2,
      "heikinAvg30d": 3.058
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1077,
      "ouatsu": 1797.099,
      "saikou": 10,
      "heikin": 2.78,
      "boshuAvg30d": 1110.9,
      "heikinAvg30d": 2.888
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 987,
      "ouatsu": 1859.659,
      "saikou": 10,
      "heikin": 3.13,
      "boshuAvg30d": 1021.0,
      "heikinAvg30d": 2.778
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 988,
      "ouatsu": 1900.003,
      "saikou": 9.99,
      "heikin": 2.7,
      "boshuAvg30d": 1022.3,
      "heikinAvg30d": 2.877
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 988,
      "ouatsu": 1979.606,
      "saikou": 9.99,
      "heikin": 2.57,
      "boshuAvg30d": 1022.2,
      "heikinAvg30d": 2.871
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 979,
      "ouatsu": 2016.134,
      "saikou": 9.99,
      "heikin": 2.16,
      "boshuAvg30d": 1013.4,
      "heikinAvg30d": 2.539
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 969,
      "ouatsu": 1938.888,
      "saikou": 9.99,
      "heikin": 2.55,
      "boshuAvg30d": 1003.7,
      "heikinAvg30d": 2.569
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 961,
      "ouatsu": 1887.397,
      "saikou": 9.99,
      "heikin": 2.58,
      "boshuAvg30d": 995.7,
      "heikinAvg30d": 2.337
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
        "ouatsu": 60.908,
        "saikou": 10,
        "heikin": 6.46,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 6.149
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.03,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 6.804
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 121.058,
        "saikou": 10,
        "heikin": 6.47,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 6.179
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.97,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 6.991
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.07,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.583
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 121.058,
        "saikou": 10,
        "heikin": 6.46,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.44
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 9.13,
        "boshuAvg30d": 46.4,
        "heikinAvg30d": 7.494
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 121.058,
        "saikou": 10,
        "heikin": 6.55,
        "boshuAvg30d": 46.4,
        "heikinAvg30d": 7.157
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.01,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.869
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 9.18,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 7.468
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 121.058,
        "saikou": 10,
        "heikin": 6.47,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 7.113
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.16,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 7.282
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 120.068,
        "saikou": 9.8,
        "heikin": 6.4,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 6.793
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.04,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 7.325
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 109.058,
        "saikou": 10,
        "heikin": 6.46,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 7.192
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 9.02,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 7.811
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 123.058,
        "saikou": 10,
        "heikin": 6.46,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 6.965
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.98,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 6.695
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 121.068,
        "saikou": 9.8,
        "heikin": 6.22,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 6.885
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.44,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.827
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.611
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 116.752,
        "saikou": 10,
        "heikin": 6.17,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 6.311
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 6.647
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.85,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 6.543
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 85.058,
        "saikou": 10,
        "heikin": 4.53,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 4.881
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 7.32,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 5.068
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 125.058,
        "saikou": 10,
        "heikin": 5.76,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 6.139
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.1,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.077
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 124.058,
        "saikou": 10,
        "heikin": 5.25,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.845
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 124.058,
        "saikou": 10,
        "heikin": 5.71,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.069
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.69,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.436
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.83,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 7.436
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 124.058,
        "saikou": 10,
        "heikin": 6.31,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.185
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.06,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.291
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 84.028,
        "saikou": 10,
        "heikin": 6.31,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.661
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 107.218,
        "saikou": 9.91,
        "heikin": 9.02,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.185
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 82.968,
        "saikou": 9.3,
        "heikin": 5.85,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.301
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 124.958,
        "saikou": 10,
        "heikin": 6.14,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.227
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 145.268,
        "saikou": 9.91,
        "heikin": 8.72,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.101
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 93.958,
        "saikou": 10,
        "heikin": 6.05,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.825
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 115.268,
        "saikou": 9.91,
        "heikin": 8.78,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.051
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 93.958,
        "saikou": 10,
        "heikin": 6.27,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.494
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 117.258,
        "saikou": 10,
        "heikin": 8.74,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.641
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 121.968,
        "saikou": 8.6,
        "heikin": 5.57,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.809
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 145.268,
        "saikou": 9.91,
        "heikin": 8.19,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.72
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 121.968,
        "saikou": 9.4,
        "heikin": 5.97,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.92
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 145.268,
        "saikou": 9.91,
        "heikin": 8.69,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 6.641
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 145.268,
        "saikou": 9.91,
        "heikin": 8.66,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.038
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 108.704,
        "saikou": 5.66,
        "heikin": 2.89,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 4.145
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 108.704,
        "saikou": 5.65,
        "heikin": 2.82,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 4.456
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 108.704,
        "saikou": 6.25,
        "heikin": 5,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 4.746
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 110.664,
        "saikou": 6.51,
        "heikin": 3.58,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 4.482
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 112.014,
        "saikou": 6.66,
        "heikin": 4.04,
        "boshuAvg30d": 111.1,
        "heikinAvg30d": 4.188
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 112.014,
        "saikou": 6.25,
        "heikin": 3.04,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 4.326
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 112.014,
        "saikou": 6.31,
        "heikin": 3.27,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.098
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 112.014,
        "saikou": 6.66,
        "heikin": 3.77,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.953
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 112.014,
        "saikou": 6.49,
        "heikin": 3.8,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.979
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 112.014,
        "saikou": 6.61,
        "heikin": 5.17,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 4.292
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 112.014,
        "saikou": 6.61,
        "heikin": 5.01,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 4.049
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 110.364,
        "saikou": 6.61,
        "heikin": 3.93,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.803
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 120.685,
        "saikou": 5.93,
        "heikin": 3.51,
        "boshuAvg30d": 126.7,
        "heikinAvg30d": 3.76
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 120.699,
        "saikou": 4.07,
        "heikin": 2.12,
        "boshuAvg30d": 129.7,
        "heikinAvg30d": 3.693
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 122.664,
        "saikou": 5.64,
        "heikin": 2.61,
        "boshuAvg30d": 132.8,
        "heikinAvg30d": 3.782
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 122.664,
        "saikou": 5.66,
        "heikin": 2.79,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 4.023
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 120.685,
        "saikou": 6.61,
        "heikin": 3.98,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 3.859
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 132.721,
        "saikou": 7.67,
        "heikin": 4.02,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 4.034
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 114.717,
        "saikou": 5.76,
        "heikin": 4.16,
        "boshuAvg30d": 70.3,
        "heikinAvg30d": 3.826
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 114.717,
        "saikou": 5.08,
        "heikin": 3.18,
        "boshuAvg30d": 71.3,
        "heikinAvg30d": 4.028
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 110.762,
        "saikou": 5.55,
        "heikin": 3.42,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 4.239
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 93.022,
        "saikou": 5.26,
        "heikin": 3.06,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 4.28
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 98.327,
        "saikou": 5.26,
        "heikin": 3.02,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 4.394
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 96.327,
        "saikou": 5.26,
        "heikin": 3.07,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 4.568
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 74.833,
        "saikou": 5.26,
        "heikin": 3.68,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.992
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 73.033,
        "saikou": 5.26,
        "heikin": 3.68,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.804
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 77.008,
        "saikou": 5.26,
        "heikin": 3.57,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.634
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 95.177,
        "saikou": 5.26,
        "heikin": 2.9,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 4.596
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 97.156,
        "saikou": 4.91,
        "heikin": 2.77,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 4.708
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 122.987,
        "saikou": 3.87,
        "heikin": 2.69,
        "boshuAvg30d": 63.3,
        "heikinAvg30d": 4.09
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 122.681,
        "saikou": 6.82,
        "heikin": 4.74,
        "boshuAvg30d": 136.4,
        "heikinAvg30d": 3.486
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 110.717,
        "saikou": 5.77,
        "heikin": 3.69,
        "boshuAvg30d": 136.4,
        "heikinAvg30d": 3.518
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 111.046,
        "saikou": 5.04,
        "heikin": 2.29,
        "boshuAvg30d": 136.4,
        "heikinAvg30d": 3.337
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 69.306,
        "saikou": 3.16,
        "heikin": 2.5,
        "boshuAvg30d": 135.5,
        "heikinAvg30d": 3.281
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 81.306,
        "saikou": 3.48,
        "heikin": 2.07,
        "boshuAvg30d": 134.5,
        "heikinAvg30d": 3.357
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 82.956,
        "saikou": 3.4,
        "heikin": 1.94,
        "boshuAvg30d": 132.5,
        "heikinAvg30d": 3.061
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 75.812,
        "saikou": 3.44,
        "heikin": 2.19,
        "boshuAvg30d": 131.7,
        "heikinAvg30d": 3.291
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 77.462,
        "saikou": 3.7,
        "heikin": 2.14,
        "boshuAvg30d": 131.7,
        "heikinAvg30d": 3.27
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 80.924,
        "saikou": 3.79,
        "heikin": 2.02,
        "boshuAvg30d": 131.7,
        "heikinAvg30d": 3.281
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 78.448,
        "saikou": 3.4,
        "heikin": 1.92,
        "boshuAvg30d": 131.5,
        "heikinAvg30d": 3.414
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 107.709,
        "saikou": 3.4,
        "heikin": 1.91,
        "boshuAvg30d": 130.7,
        "heikinAvg30d": 3.301
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 104.233,
        "saikou": 3.43,
        "heikin": 1.98,
        "boshuAvg30d": 131.5,
        "heikinAvg30d": 3.295
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 108.685,
        "saikou": 4.07,
        "heikin": 2.64,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 2.435
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 86.015,
        "saikou": 3.41,
        "heikin": 2.35,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 3.315
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 90.669,
        "saikou": 2.69,
        "heikin": 1.69,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 3.002
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 88.869,
        "saikou": 3.43,
        "heikin": 2.18,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 3.871
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 96.164,
        "saikou": 5.11,
        "heikin": 3.35,
        "boshuAvg30d": 39.7,
        "heikinAvg30d": 4.043
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 110.664,
        "saikou": 6.14,
        "heikin": 4.9,
        "boshuAvg30d": 39.5,
        "heikinAvg30d": 4.771
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 146,
        "ouatsu": 261.124,
        "saikou": 3.66,
        "heikin": 1.39,
        "boshuAvg30d": 157.5,
        "heikinAvg30d": 0.785
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 146,
        "ouatsu": 313.193,
        "saikou": 0.75,
        "heikin": 0.45,
        "boshuAvg30d": 157.5,
        "heikinAvg30d": 0.782
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 146,
        "ouatsu": 401.347,
        "saikou": 0.94,
        "heikin": 0.34,
        "boshuAvg30d": 157.5,
        "heikinAvg30d": 0.72
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 145,
        "ouatsu": 392.545,
        "saikou": 1.08,
        "heikin": 0.7,
        "boshuAvg30d": 156.6,
        "heikinAvg30d": 0.744
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 144,
        "ouatsu": 451.487,
        "saikou": 1.37,
        "heikin": 0.73,
        "boshuAvg30d": 155.5,
        "heikinAvg30d": 0.682
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 143,
        "ouatsu": 405.623,
        "saikou": 1.07,
        "heikin": 0.53,
        "boshuAvg30d": 154.2,
        "heikinAvg30d": 0.71
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 141,
        "ouatsu": 532.942,
        "saikou": 1.25,
        "heikin": 0.62,
        "boshuAvg30d": 151.9,
        "heikinAvg30d": 0.672
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 143,
        "ouatsu": 568.562,
        "saikou": 1.32,
        "heikin": 0.63,
        "boshuAvg30d": 153.9,
        "heikinAvg30d": 0.735
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 143,
        "ouatsu": 585.514,
        "saikou": 0.97,
        "heikin": 0.52,
        "boshuAvg30d": 153.9,
        "heikinAvg30d": 0.711
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 144,
        "ouatsu": 610.038,
        "saikou": 0.91,
        "heikin": 0.48,
        "boshuAvg30d": 154.9,
        "heikinAvg30d": 0.668
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 144,
        "ouatsu": 595.409,
        "saikou": 1,
        "heikin": 0.48,
        "boshuAvg30d": 154.9,
        "heikinAvg30d": 0.68
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 144,
        "ouatsu": 610.238,
        "saikou": 0.88,
        "heikin": 0.42,
        "boshuAvg30d": 154.9,
        "heikinAvg30d": 0.733
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 642.048,
        "saikou": 1.22,
        "heikin": 0.41,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 0.928
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 173,
        "ouatsu": 549.441,
        "saikou": 1.35,
        "heikin": 0.79,
        "boshuAvg30d": 183.7,
        "heikinAvg30d": 1.261
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 178,
        "ouatsu": 493.001,
        "saikou": 2.25,
        "heikin": 1.53,
        "boshuAvg30d": 189.3,
        "heikinAvg30d": 1.436
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 182,
        "ouatsu": 505.589,
        "saikou": 1.77,
        "heikin": 1.35,
        "boshuAvg30d": 193.4,
        "heikinAvg30d": 1.421
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 182,
        "ouatsu": 546.583,
        "saikou": 1.4,
        "heikin": 0.82,
        "boshuAvg30d": 193.4,
        "heikinAvg30d": 1.104
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 182,
        "ouatsu": 598.163,
        "saikou": 1.53,
        "heikin": 0.7,
        "boshuAvg30d": 193.4,
        "heikinAvg30d": 1.403
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 173,
        "ouatsu": 589.394,
        "saikou": 1.03,
        "heikin": 0.55,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.332
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 580.8,
        "saikou": 2.2,
        "heikin": 0.97,
        "boshuAvg30d": 185.0,
        "heikinAvg30d": 1.293
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 173,
        "ouatsu": 425.06,
        "saikou": 1.13,
        "heikin": 0.73,
        "boshuAvg30d": 185.0,
        "heikinAvg30d": 1.213
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 172,
        "ouatsu": 439.005,
        "saikou": 1.5,
        "heikin": 0.95,
        "boshuAvg30d": 184.1,
        "heikinAvg30d": 1.241
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 168,
        "ouatsu": 578.183,
        "saikou": 1.32,
        "heikin": 0.76,
        "boshuAvg30d": 180.1,
        "heikinAvg30d": 1.273
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 169,
        "ouatsu": 600.897,
        "saikou": 1.31,
        "heikin": 0.69,
        "boshuAvg30d": 181.0,
        "heikinAvg30d": 1.388
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 169,
        "ouatsu": 552.739,
        "saikou": 1.4,
        "heikin": 1,
        "boshuAvg30d": 180.7,
        "heikinAvg30d": 1.028
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 169,
        "ouatsu": 594.056,
        "saikou": 1.29,
        "heikin": 0.91,
        "boshuAvg30d": 180.7,
        "heikinAvg30d": 0.974
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 169,
        "ouatsu": 555.131,
        "saikou": 1.58,
        "heikin": 0.82,
        "boshuAvg30d": 180.7,
        "heikinAvg30d": 1.163
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 168,
        "ouatsu": 545.526,
        "saikou": 1.47,
        "heikin": 0.94,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 1.366
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 168,
        "ouatsu": 533.475,
        "saikou": 0.63,
        "heikin": 0.45,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 1.167
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 168,
        "ouatsu": 501.85,
        "saikou": 0.5,
        "heikin": 0.39,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 1.31
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 167,
        "ouatsu": 601.424,
        "saikou": 0.8,
        "heikin": 0.53,
        "boshuAvg30d": 178.6,
        "heikinAvg30d": 1.162
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 167,
        "ouatsu": 706.853,
        "saikou": 0.84,
        "heikin": 0.55,
        "boshuAvg30d": 178.6,
        "heikinAvg30d": 1.156
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 167,
        "ouatsu": 571.822,
        "saikou": 1.53,
        "heikin": 0.75,
        "boshuAvg30d": 178.6,
        "heikinAvg30d": 1.119
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 576.973,
        "saikou": 3.29,
        "heikin": 1.26,
        "boshuAvg30d": 178.6,
        "heikinAvg30d": 1.331
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 534.98,
        "saikou": 4.58,
        "heikin": 1.16,
        "boshuAvg30d": 177.6,
        "heikinAvg30d": 1.34
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 167,
        "ouatsu": 509.515,
        "saikou": 4.41,
        "heikin": 1.05,
        "boshuAvg30d": 177.6,
        "heikinAvg30d": 1.231
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 167,
        "ouatsu": 449.803,
        "saikou": 5.38,
        "heikin": 1.35,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 1.143
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 167,
        "ouatsu": 457.725,
        "saikou": 5.69,
        "heikin": 1.41,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 1.124
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 167,
        "ouatsu": 453.006,
        "saikou": 4.52,
        "heikin": 0.8,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 1.062
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 166,
        "ouatsu": 451.376,
        "saikou": 3.84,
        "heikin": 0.97,
        "boshuAvg30d": 177.4,
        "heikinAvg30d": 0.915
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 166,
        "ouatsu": 506.469,
        "saikou": 0.91,
        "heikin": 0.62,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 0.891
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 166,
        "ouatsu": 539.238,
        "saikou": 1.06,
        "heikin": 0.64,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 0.769
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 525.685,
        "saikou": 0.89,
        "heikin": 0.61,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 0.67
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 165,
        "ouatsu": 573.423,
        "saikou": 1.26,
        "heikin": 0.7,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 1.168
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 165,
        "ouatsu": 651.754,
        "saikou": 2.12,
        "heikin": 0.82,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 1.046
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 163,
        "ouatsu": 605.493,
        "saikou": 5.1,
        "heikin": 0.94,
        "boshuAvg30d": 173.8,
        "heikinAvg30d": 0.858
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 161,
        "ouatsu": 522.473,
        "saikou": 1.09,
        "heikin": 0.57,
        "boshuAvg30d": 171.8,
        "heikinAvg30d": 0.94
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 160,
        "ouatsu": 634.872,
        "saikou": 1.57,
        "heikin": 0.86,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 0.856
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 305.234,
        "saikou": 3.31,
        "heikin": 1.66,
        "boshuAvg30d": 64.8,
        "heikinAvg30d": 1.737
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 278.146,
        "saikou": 4.97,
        "heikin": 2.19,
        "boshuAvg30d": 64.8,
        "heikinAvg30d": 1.549
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 259.314,
        "saikou": 3.24,
        "heikin": 1.88,
        "boshuAvg30d": 64.8,
        "heikinAvg30d": 1.615
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 253.318,
        "saikou": 4.97,
        "heikin": 1.83,
        "boshuAvg30d": 64.7,
        "heikinAvg30d": 1.531
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 253.533,
        "saikou": 4.97,
        "heikin": 1.81,
        "boshuAvg30d": 63.8,
        "heikinAvg30d": 1.598
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 240.858,
        "saikou": 8.47,
        "heikin": 1.5,
        "boshuAvg30d": 63.7,
        "heikinAvg30d": 1.568
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 332.138,
        "saikou": 2.91,
        "heikin": 1.5,
        "boshuAvg30d": 61.8,
        "heikinAvg30d": 1.502
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 338.658,
        "saikou": 2.95,
        "heikin": 1.52,
        "boshuAvg30d": 61.8,
        "heikinAvg30d": 1.527
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 321.269,
        "saikou": 3.58,
        "heikin": 1.41,
        "boshuAvg30d": 61.8,
        "heikinAvg30d": 1.421
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 340.203,
        "saikou": 2.76,
        "heikin": 1.49,
        "boshuAvg30d": 61.8,
        "heikinAvg30d": 1.437
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 330.785,
        "saikou": 3.01,
        "heikin": 1.06,
        "boshuAvg30d": 61.8,
        "heikinAvg30d": 1.28
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 296.993,
        "saikou": 3.09,
        "heikin": 0.92,
        "boshuAvg30d": 61.8,
        "heikinAvg30d": 1.231
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 251.21,
        "saikou": 3.57,
        "heikin": 1.43,
        "boshuAvg30d": 71.8,
        "heikinAvg30d": 1.55
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 258.872,
        "saikou": 3.62,
        "heikin": 1.73,
        "boshuAvg30d": 76.0,
        "heikinAvg30d": 1.93
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 214.168,
        "saikou": 3.98,
        "heikin": 1.94,
        "boshuAvg30d": 79.0,
        "heikinAvg30d": 2.231
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 212.24,
        "saikou": 3.48,
        "heikin": 1.6,
        "boshuAvg30d": 81.0,
        "heikinAvg30d": 2.003
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 289.265,
        "saikou": 2.8,
        "heikin": 1.52,
        "boshuAvg30d": 81.0,
        "heikinAvg30d": 2.08
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 243.855,
        "saikou": 3.63,
        "heikin": 1.89,
        "boshuAvg30d": 81.0,
        "heikinAvg30d": 2.254
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 260.115,
        "saikou": 9.38,
        "heikin": 2.17,
        "boshuAvg30d": 86.0,
        "heikinAvg30d": 2.197
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 236.307,
        "saikou": 9.38,
        "heikin": 1.99,
        "boshuAvg30d": 86.0,
        "heikinAvg30d": 2.8
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 230.382,
        "saikou": 8.98,
        "heikin": 2.29,
        "boshuAvg30d": 86.8,
        "heikinAvg30d": 3.171
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 222.586,
        "saikou": 8.98,
        "heikin": 2.45,
        "boshuAvg30d": 86.0,
        "heikinAvg30d": 3.16
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 220.546,
        "saikou": 8.98,
        "heikin": 2.71,
        "boshuAvg30d": 85.8,
        "heikinAvg30d": 2.961
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 213.057,
        "saikou": 8.98,
        "heikin": 2.4,
        "boshuAvg30d": 84.8,
        "heikinAvg30d": 2.865
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 223.194,
        "saikou": 8.98,
        "heikin": 2.13,
        "boshuAvg30d": 80.8,
        "heikinAvg30d": 2.824
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 230.497,
        "saikou": 8.98,
        "heikin": 2.37,
        "boshuAvg30d": 80.8,
        "heikinAvg30d": 2.827
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 198.75,
        "saikou": 6.52,
        "heikin": 1.93,
        "boshuAvg30d": 80.8,
        "heikinAvg30d": 2.277
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 194.825,
        "saikou": 8.03,
        "heikin": 2.11,
        "boshuAvg30d": 80.0,
        "heikinAvg30d": 2.333
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 200.588,
        "saikou": 8.78,
        "heikin": 2.05,
        "boshuAvg30d": 80.0,
        "heikinAvg30d": 2.398
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 239.391,
        "saikou": 3.48,
        "heikin": 1.92,
        "boshuAvg30d": 80.0,
        "heikinAvg30d": 2.48
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 319.485,
        "saikou": 3.68,
        "heikin": 1.68,
        "boshuAvg30d": 78.8,
        "heikinAvg30d": 2.555
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 431.957,
        "saikou": 3.1,
        "heikin": 1.78,
        "boshuAvg30d": 78.8,
        "heikinAvg30d": 2.519
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 415.816,
        "saikou": 6.59,
        "heikin": 1.76,
        "boshuAvg30d": 78.8,
        "heikinAvg30d": 2.663
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 415.816,
        "saikou": 2.9,
        "heikin": 1.95,
        "boshuAvg30d": 77.8,
        "heikinAvg30d": 3.0
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 425.769,
        "saikou": 2.69,
        "heikin": 1.94,
        "boshuAvg30d": 77.8,
        "heikinAvg30d": 2.897
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 434.569,
        "saikou": 2.6,
        "heikin": 1.86,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 2.46
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 414.381,
        "saikou": 4.45,
        "heikin": 2.04,
        "boshuAvg30d": 76.6,
        "heikinAvg30d": 2.804
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 414.381,
        "saikou": 3.88,
        "heikin": 1.81,
        "boshuAvg30d": 75.7,
        "heikinAvg30d": 2.788
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 416.453,
        "saikou": 3.88,
        "heikin": 1.1,
        "boshuAvg30d": 76.6,
        "heikinAvg30d": 2.096
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 414.722,
        "saikou": 5,
        "heikin": 1.35,
        "boshuAvg30d": 76.6,
        "heikinAvg30d": 2.141
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 412.783,
        "saikou": 3.88,
        "heikin": 1.16,
        "boshuAvg30d": 76.6,
        "heikinAvg30d": 2.038
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 412.393,
        "saikou": 3.88,
        "heikin": 1.21,
        "boshuAvg30d": 76.6,
        "heikinAvg30d": 1.892
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 442.525,
        "saikou": 3.88,
        "heikin": 1.16,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 1.788
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 452.036,
        "saikou": 3.88,
        "heikin": 1.18,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 1.845
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 446.787,
        "saikou": 2.78,
        "heikin": 0.85,
        "boshuAvg30d": 77.7,
        "heikinAvg30d": 1.977
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 448.824,
        "saikou": 2.78,
        "heikin": 0.79,
        "boshuAvg30d": 76.6,
        "heikinAvg30d": 1.733
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 425.485,
        "saikou": 3.64,
        "heikin": 0.89,
        "boshuAvg30d": 74.7,
        "heikinAvg30d": 1.772
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 365.884,
        "saikou": 2.9,
        "heikin": 0.92,
        "boshuAvg30d": 71.7,
        "heikinAvg30d": 1.706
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
        "heikinAvg30d": 2.578
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 2.4,
        "heikin": 2.3,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.631
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 6.5,
        "heikin": 4.6,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.336
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 5,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.572
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 6.85,
        "boshuAvg30d": 59.1,
        "heikinAvg30d": 2.907
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 6,
        "heikin": 6,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 3.667
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 6.7,
        "heikin": 6.08,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 3.791
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.39,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 3.82
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6.44,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 3.067
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 2.95,
        "heikin": 2.95,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.907
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6.07,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.486
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6.29,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.651
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 6.1,
        "heikin": 6.05,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 3.025
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 7.35,
        "heikin": 6.66,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 3.628
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6.95,
        "heikin": 5.95,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 3.843
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.7,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 4.195
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6.75,
        "heikin": 3.44,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 4.156
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6,
        "heikin": 5.74,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 4.546
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.24,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.456
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.61,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 3.725
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.9,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.706
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.14,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.111
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.24,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.612
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 3.653
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 7.97,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 2.005
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.41,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 2.502
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.63,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 4.682
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 5.325
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 5.958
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
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 6.145
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 6.237
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 5.243
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 7.53,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 5.29
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.09,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 4.911
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.61,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 4.73
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 7.87,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.094
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.61,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.423
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 7.29,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.412
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 7.63,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 5.527
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 7.53,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.545
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.24,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 4.645
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.34,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 4.319
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 7.92,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 3.319
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6.75,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 3.859
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.51,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 3.661
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6.7,
        "boshuAvg30d": 65.1,
        "heikinAvg30d": 2.988
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6.61,
        "boshuAvg30d": 64.1,
        "heikinAvg30d": 1.596
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 182.717,
        "saikou": 2.34,
        "heikin": 1.43,
        "boshuAvg30d": 267.0,
        "heikinAvg30d": 2.557
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 122.679,
        "saikou": 6.35,
        "heikin": 1.53,
        "boshuAvg30d": 267.0,
        "heikinAvg30d": 2.665
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 161.23,
        "saikou": 6.72,
        "heikin": 2.25,
        "boshuAvg30d": 267.0,
        "heikinAvg30d": 2.759
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 123.495,
        "saikou": 6.72,
        "heikin": 3.75,
        "boshuAvg30d": 267.0,
        "heikinAvg30d": 2.552
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 123.495,
        "saikou": 6.72,
        "heikin": 3.81,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 2.72
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 123.495,
        "saikou": 6.72,
        "heikin": 3.79,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 3.345
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 137.368,
        "saikou": 6.72,
        "heikin": 3.91,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 3.307
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 137.368,
        "saikou": 2.01,
        "heikin": 1.96,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 3.534
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 137.368,
        "saikou": 2.6,
        "heikin": 2.17,
        "boshuAvg30d": 266.1,
        "heikinAvg30d": 3.205
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 176.156,
        "saikou": 2.83,
        "heikin": 1.59,
        "boshuAvg30d": 267.0,
        "heikinAvg30d": 2.786
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 153.096,
        "saikou": 2.01,
        "heikin": 1.71,
        "boshuAvg30d": 267.0,
        "heikinAvg30d": 2.579
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 180.929,
        "saikou": 2.21,
        "heikin": 1.58,
        "boshuAvg30d": 267.0,
        "heikinAvg30d": 2.555
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 135.685,
        "saikou": 2.11,
        "heikin": 2.02,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 2.708
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 137.368,
        "saikou": 2.16,
        "heikin": 2.06,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 3.243
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 5.58,
        "heikin": 2.61,
        "boshuAvg30d": 285.1,
        "heikinAvg30d": 3.252
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 156.982,
        "saikou": 5.58,
        "heikin": 1.95,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 3.173
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 228.812,
        "saikou": 2.01,
        "heikin": 1.06,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 3.228
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 137.368,
        "saikou": 7.98,
        "heikin": 4.64,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 3.933
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 137.368,
        "saikou": 7.98,
        "heikin": 4.14,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 3.491
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 137.368,
        "saikou": 7.98,
        "heikin": 4.45,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 3.709
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 178.944,
        "saikou": 7.98,
        "heikin": 3.68,
        "boshuAvg30d": 290.0,
        "heikinAvg30d": 3.853
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 202.889,
        "saikou": 7.98,
        "heikin": 3.07,
        "boshuAvg30d": 289.0,
        "heikinAvg30d": 3.766
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 189.929,
        "saikou": 7.98,
        "heikin": 3.44,
        "boshuAvg30d": 287.9,
        "heikinAvg30d": 3.749
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 202.876,
        "saikou": 7.98,
        "heikin": 3.13,
        "boshuAvg30d": 288.0,
        "heikinAvg30d": 3.256
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 189.929,
        "saikou": 7.98,
        "heikin": 3.21,
        "boshuAvg30d": 286.9,
        "heikinAvg30d": 3.035
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 180.929,
        "saikou": 7.98,
        "heikin": 3.48,
        "boshuAvg30d": 286.9,
        "heikinAvg30d": 3.239
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 180.929,
        "saikou": 7.98,
        "heikin": 3.98,
        "boshuAvg30d": 286.9,
        "heikinAvg30d": 3.848
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 204.874,
        "saikou": 7.98,
        "heikin": 3.12,
        "boshuAvg30d": 286.9,
        "heikinAvg30d": 5.016
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 180.929,
        "saikou": 7.98,
        "heikin": 3.16,
        "boshuAvg30d": 286.9,
        "heikinAvg30d": 5.015
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 228.812,
        "saikou": 7.98,
        "heikin": 2.13,
        "boshuAvg30d": 286.9,
        "heikinAvg30d": 5.071
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 222.799,
        "saikou": 6.7,
        "heikin": 1.93,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.902
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 242.413,
        "saikou": 2.99,
        "heikin": 1.17,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.907
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 156.982,
        "saikou": 6.7,
        "heikin": 3.13,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.071
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 137.368,
        "saikou": 4.3,
        "heikin": 2.59,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.321
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 6.35,
        "heikin": 3.16,
        "boshuAvg30d": 285.1,
        "heikinAvg30d": 4.463
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 137.368,
        "saikou": 3.35,
        "heikin": 2.67,
        "boshuAvg30d": 284.1,
        "heikinAvg30d": 4.721
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 135.408,
        "saikou": 5.28,
        "heikin": 3.07,
        "boshuAvg30d": 283.9,
        "heikinAvg30d": 5.1
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 135.408,
        "saikou": 4.9,
        "heikin": 2.9,
        "boshuAvg30d": 283.9,
        "heikinAvg30d": 5.426
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 137.368,
        "saikou": 3.9,
        "heikin": 2.56,
        "boshuAvg30d": 283.9,
        "heikinAvg30d": 5.413
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 137.368,
        "saikou": 5.63,
        "heikin": 3.05,
        "boshuAvg30d": 282.9,
        "heikinAvg30d": 5.541
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 135.383,
        "saikou": 2.61,
        "heikin": 2.07,
        "boshuAvg30d": 282.7,
        "heikinAvg30d": 5.22
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 135.383,
        "saikou": 4,
        "heikin": 2.61,
        "boshuAvg30d": 282.9,
        "heikinAvg30d": 3.68
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 137.368,
        "saikou": 5.08,
        "heikin": 2.89,
        "boshuAvg30d": 282.9,
        "heikinAvg30d": 3.347
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 137.368,
        "saikou": 5.08,
        "heikin": 3.07,
        "boshuAvg30d": 282.9,
        "heikinAvg30d": 3.38
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 137.368,
        "saikou": 5.08,
        "heikin": 2.52,
        "boshuAvg30d": 282.9,
        "heikinAvg30d": 3.418
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 239.763,
        "saikou": 2.01,
        "heikin": 1.02,
        "boshuAvg30d": 280.9,
        "heikinAvg30d": 3.189
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 242.277,
        "saikou": 3,
        "heikin": 1.33,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 2.629
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 118.43,
        "saikou": 2.5,
        "heikin": 2.2,
        "boshuAvg30d": 276.1,
        "heikinAvg30d": 2.514
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 157.775,
        "saikou": 2.29,
        "heikin": 0.99,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.739
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 157.775,
        "saikou": 2.29,
        "heikin": 1.15,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.69
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 159.575,
        "saikou": 1.99,
        "heikin": 0.91,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.574
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 159.695,
        "saikou": 2.29,
        "heikin": 1.1,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.596
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 157.895,
        "saikou": 2.29,
        "heikin": 1.08,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.626
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 157.895,
        "saikou": 2.29,
        "heikin": 0.93,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.92
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 172.583,
        "saikou": 2.29,
        "heikin": 1.27,
        "boshuAvg30d": 112.7,
        "heikinAvg30d": 1.851
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 171.583,
        "saikou": 6.22,
        "heikin": 1.6,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.208
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 171.583,
        "saikou": 6.4,
        "heikin": 1.62,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.096
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 171.583,
        "saikou": 2.29,
        "heikin": 1.7,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.397
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 171.583,
        "saikou": 2.29,
        "heikin": 1.49,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.512
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 171.583,
        "saikou": 2.29,
        "heikin": 1.77,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.495
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 176.368,
        "saikou": 5.89,
        "heikin": 1.75,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.502
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 176.368,
        "saikou": 2.29,
        "heikin": 1.55,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 2.678
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 176.368,
        "saikou": 7.89,
        "heikin": 2.22,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 3.04
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 176.368,
        "saikou": 3.9,
        "heikin": 1.91,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 2.824
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 176.368,
        "saikou": 2.29,
        "heikin": 1.51,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 3.14
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 176.368,
        "saikou": 4.24,
        "heikin": 1.67,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 2.792
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 189.095,
        "saikou": 3.96,
        "heikin": 1.57,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.341
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 185.941,
        "saikou": 5.37,
        "heikin": 1.91,
        "boshuAvg30d": 121.7,
        "heikinAvg30d": 2.139
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 181.304,
        "saikou": 4.71,
        "heikin": 2.62,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 2.01
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 160.316,
        "saikou": 4.71,
        "heikin": 2.75,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 1.912
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 160.316,
        "saikou": 2.29,
        "heikin": 1.48,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 1.968
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 160.316,
        "saikou": 2.29,
        "heikin": 1.44,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 1.787
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 155.638,
        "saikou": 2.29,
        "heikin": 1.38,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 1.523
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 155.638,
        "saikou": 2.29,
        "heikin": 1.33,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 1.608
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 155.638,
        "saikou": 2.29,
        "heikin": 1.32,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 1.669
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 155.638,
        "saikou": 2.29,
        "heikin": 1.63,
        "boshuAvg30d": 121.6,
        "heikinAvg30d": 1.865
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 157.438,
        "saikou": 2.29,
        "heikin": 1.45,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 1.941
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 181.304,
        "saikou": 2.29,
        "heikin": 1.54,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.104
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 181.304,
        "saikou": 7.15,
        "heikin": 3.6,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 2.49
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 179.648,
        "saikou": 4.25,
        "heikin": 2.31,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 2.96
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 181.154,
        "saikou": 7.93,
        "heikin": 2.44,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.062
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 157.288,
        "saikou": 8.08,
        "heikin": 2.67,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.481
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 157.288,
        "saikou": 8.61,
        "heikin": 3.18,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.526
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 157.288,
        "saikou": 8.98,
        "heikin": 3.33,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.583
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 153.382,
        "saikou": 8.95,
        "heikin": 3.45,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.826
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 153.382,
        "saikou": 8.85,
        "heikin": 2.97,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.665
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 153.382,
        "saikou": 8.59,
        "heikin": 3.01,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.449
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 155.372,
        "saikou": 8.59,
        "heikin": 2.65,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.285
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 179.238,
        "saikou": 8.85,
        "heikin": 2.64,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 3.337
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 179.238,
        "saikou": 8.65,
        "heikin": 2.54,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 3.106
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 179.238,
        "saikou": 8.59,
        "heikin": 2.43,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 2.699
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 179.238,
        "saikou": 8.85,
        "heikin": 2.52,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 2.331
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 179.238,
        "saikou": 2.29,
        "heikin": 1.79,
        "boshuAvg30d": 117.6,
        "heikinAvg30d": 2.507
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 179.238,
        "saikou": 2.29,
        "heikin": 1.77,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 2.169
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 179.238,
        "saikou": 2.29,
        "heikin": 1.67,
        "boshuAvg30d": 115.7,
        "heikinAvg30d": 2.079
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 182.407,
        "saikou": 2.46,
        "heikin": 1.5,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 1.76
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 144.343,
        "saikou": 1.6,
        "heikin": 1.51,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.818
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 100.8,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.705
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 112.343,
        "saikou": 1.6,
        "heikin": 1.1,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.667
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 113.326,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.688
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.57,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.723
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.757
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.781
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 70.783,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.813
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.851
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.862
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.87
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.877
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 1.54,
        "boshuAvg30d": 44.6,
        "heikinAvg30d": 1.06
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 1.22,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 1.072
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 1.52,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 1.078
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 1.52,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 1.086
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 158.326,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 1.165
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 144.326,
        "saikou": 1.6,
        "heikin": 1.15,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 1.069
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 134.826,
        "saikou": 1.7,
        "heikin": 1.41,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 1.139
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 134.826,
        "saikou": 1.7,
        "heikin": 1.11,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 1.154
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 1.074
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 135.826,
        "saikou": 1.7,
        "heikin": 1.5,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 1.083
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 125.843,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 1.087
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 125.843,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 1.073
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 123.843,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 1.039
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 113.3,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 1.053
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 116.283,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 1.028
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 116.283,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 1.02
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 116.283,
        "saikou": 1.7,
        "heikin": 1.48,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 1.089
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 108.283,
        "saikou": 1.6,
        "heikin": 1.4,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 1.082
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 142.826,
        "saikou": 1.7,
        "heikin": 1.45,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 1.197
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 119.826,
        "saikou": 1.6,
        "heikin": 1.24,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 1.167
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 83.326,
        "saikou": 1.7,
        "heikin": 1.43,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 1.339
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 83.326,
        "saikou": 1.7,
        "heikin": 1.55,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 1.509
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 52.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 44.6,
        "heikinAvg30d": 1.491
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 56.343,
        "saikou": 3.45,
        "heikin": 1.76,
        "boshuAvg30d": 43.7,
        "heikinAvg30d": 1.482
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 63.343,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.692
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.575
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.373
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.374
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 68.343,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.286
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 69.343,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.353
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 93.343,
        "saikou": 1.6,
        "heikin": 1.55,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.092
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 95.343,
        "saikou": 1.6,
        "heikin": 1.16,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 0.985
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 1.54,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 0.895
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 1.16,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 0.817
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 1.16,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 0.852
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 99.326,
        "saikou": 1.53,
        "heikin": 1.03,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 0.879
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 215.285,
        "saikou": 7.33,
        "heikin": 4.66,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 4.108
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 219.207,
        "saikou": 6.96,
        "heikin": 4.66,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 3.848
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 227.085,
        "saikou": 6.6,
        "heikin": 4.43,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 3.826
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 229.084,
        "saikou": 6.43,
        "heikin": 4.29,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 3.829
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 230.944,
        "saikou": 6.23,
        "heikin": 4.12,
        "boshuAvg30d": 162.7,
        "heikinAvg30d": 3.951
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 224.995,
        "saikou": 6.74,
        "heikin": 4.18,
        "boshuAvg30d": 161.8,
        "heikinAvg30d": 4.11
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 255.539,
        "saikou": 6.6,
        "heikin": 4.07,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 3.975
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 253.191,
        "saikou": 6.23,
        "heikin": 3.83,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 4.108
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 255.539,
        "saikou": 6.48,
        "heikin": 3.99,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 4.167
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 255.13,
        "saikou": 6.34,
        "heikin": 3.9,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 4.237
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 255.13,
        "saikou": 6.34,
        "heikin": 3.91,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 4.397
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 259.588,
        "saikou": 6.37,
        "heikin": 3.92,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 4.458
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 262.508,
        "saikou": 6.82,
        "heikin": 4.17,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 4.557
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 258.763,
        "saikou": 7.73,
        "heikin": 4.73,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 4.777
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 256.787,
        "saikou": 8.78,
        "heikin": 5.41,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.993
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 250.806,
        "saikou": 8.68,
        "heikin": 5.33,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 4.943
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 252.72,
        "saikou": 7.43,
        "heikin": 4.47,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 4.938
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 242.68,
        "saikou": 6.09,
        "heikin": 3.72,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 5.091
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 242.71,
        "saikou": 5.58,
        "heikin": 3.58,
        "boshuAvg30d": 172.7,
        "heikinAvg30d": 4.833
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 238.714,
        "saikou": 5.12,
        "heikin": 3.28,
        "boshuAvg30d": 173.7,
        "heikinAvg30d": 4.505
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 211.091,
        "saikou": 5.04,
        "heikin": 3.3,
        "boshuAvg30d": 174.7,
        "heikinAvg30d": 4.526
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 183.276,
        "saikou": 5.59,
        "heikin": 3.55,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 4.034
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 187.408,
        "saikou": 4.5,
        "heikin": 2.29,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 3.773
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 203.082,
        "saikou": 3.98,
        "heikin": 2.14,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 3.474
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 199.121,
        "saikou": 3.09,
        "heikin": 2.34,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 3.441
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 203.001,
        "saikou": 4.4,
        "heikin": 2.58,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 3.431
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 205.141,
        "saikou": 3.9,
        "heikin": 2.98,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 3.811
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 209.595,
        "saikou": 4.82,
        "heikin": 3.69,
        "boshuAvg30d": 174.5,
        "heikinAvg30d": 4.353
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 242.726,
        "saikou": 5.2,
        "heikin": 3.57,
        "boshuAvg30d": 174.5,
        "heikinAvg30d": 4.348
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 240.69,
        "saikou": 5.58,
        "heikin": 3.55,
        "boshuAvg30d": 172.5,
        "heikinAvg30d": 4.998
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 242.677,
        "saikou": 6.56,
        "heikin": 4.32,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 5.448
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 242.677,
        "saikou": 6.82,
        "heikin": 4.4,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 5.796
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 244.788,
        "saikou": 7.76,
        "heikin": 5.04,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 5.669
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 277.778,
        "saikou": 9.22,
        "heikin": 6.33,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 6.233
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 257.397,
        "saikou": 9.47,
        "heikin": 6.34,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 6.198
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 310.835,
        "saikou": 9.32,
        "heikin": 5.13,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 6.016
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 275.63,
        "saikou": 9.52,
        "heikin": 5.24,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 6.058
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 290.554,
        "saikou": 9.32,
        "heikin": 5.07,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 6.158
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 298.403,
        "saikou": 9.27,
        "heikin": 4.99,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 6.161
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 231.888,
        "saikou": 8.92,
        "heikin": 5.92,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 5.872
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 253.65,
        "saikou": 9.23,
        "heikin": 6.14,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 5.792
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 259.415,
        "saikou": 8.81,
        "heikin": 5.96,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 5.691
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 251.659,
        "saikou": 8.78,
        "heikin": 5.67,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 5.697
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 250.714,
        "saikou": 9.29,
        "heikin": 5.6,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 5.587
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 225.298,
        "saikou": 8.42,
        "heikin": 5.28,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 5.496
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 228.755,
        "saikou": 8.05,
        "heikin": 5.03,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 4.871
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 224.759,
        "saikou": 7.76,
        "heikin": 4.83,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 4.847
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 226.648,
        "saikou": 6.75,
        "heikin": 4.18,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 4.176
      }
    ]
  }
};
