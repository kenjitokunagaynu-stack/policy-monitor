// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/26〜2026/12/25）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-26",
  "fetchedAt": "2026-12-26",
  "avgWindowLabel": "過去30日平均（2026/11/26〜2026/12/25）",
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
      "ouatsu": 1784.441,
      "saikou": 10,
      "heikin": 1.97,
      "boshuAvg30d": 1029.8,
      "heikinAvg30d": 2.301
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 998,
      "ouatsu": 1806.075,
      "saikou": 10,
      "heikin": 2.1,
      "boshuAvg30d": 1029.8,
      "heikinAvg30d": 2.393
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 998,
      "ouatsu": 1886.714,
      "saikou": 9.8,
      "heikin": 1.8,
      "boshuAvg30d": 1029.8,
      "heikinAvg30d": 2.217
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 997,
      "ouatsu": 1878.247,
      "saikou": 10,
      "heikin": 2.26,
      "boshuAvg30d": 1028.8,
      "heikinAvg30d": 2.309
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 992,
      "ouatsu": 1925.279,
      "saikou": 10,
      "heikin": 2.44,
      "boshuAvg30d": 1023.6,
      "heikinAvg30d": 2.319
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 992,
      "ouatsu": 1737.316,
      "saikou": 10,
      "heikin": 2.14,
      "boshuAvg30d": 1023.2,
      "heikinAvg30d": 2.377
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 988,
      "ouatsu": 1919.913,
      "saikou": 10,
      "heikin": 2.72,
      "boshuAvg30d": 1027.6,
      "heikinAvg30d": 2.505
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 990,
      "ouatsu": 1815.823,
      "saikou": 10,
      "heikin": 2.67,
      "boshuAvg30d": 1030.0,
      "heikinAvg30d": 2.571
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 991,
      "ouatsu": 1857.688,
      "saikou": 10,
      "heikin": 2.18,
      "boshuAvg30d": 1030.8,
      "heikinAvg30d": 2.493
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 993,
      "ouatsu": 1951.991,
      "saikou": 10,
      "heikin": 2.62,
      "boshuAvg30d": 1032.8,
      "heikinAvg30d": 2.504
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 993,
      "ouatsu": 1912.553,
      "saikou": 9.8,
      "heikin": 2.13,
      "boshuAvg30d": 1032.8,
      "heikinAvg30d": 2.458
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 993,
      "ouatsu": 1987.747,
      "saikou": 10,
      "heikin": 2.39,
      "boshuAvg30d": 1032.8,
      "heikinAvg30d": 2.516
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1054,
      "ouatsu": 2064.275,
      "saikou": 10,
      "heikin": 2.21,
      "boshuAvg30d": 1093.5,
      "heikinAvg30d": 2.547
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1077,
      "ouatsu": 2090.429,
      "saikou": 9.8,
      "heikin": 2.03,
      "boshuAvg30d": 1116.8,
      "heikinAvg30d": 2.863
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1097,
      "ouatsu": 1967.208,
      "saikou": 9.91,
      "heikin": 2.65,
      "boshuAvg30d": 1137.3,
      "heikinAvg30d": 3.021
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1111,
      "ouatsu": 1947.994,
      "saikou": 9.91,
      "heikin": 2.64,
      "boshuAvg30d": 1151.5,
      "heikinAvg30d": 3.007
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1111,
      "ouatsu": 1975.861,
      "saikou": 9.8,
      "heikin": 2.12,
      "boshuAvg30d": 1151.5,
      "heikinAvg30d": 2.909
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1111,
      "ouatsu": 2147.978,
      "saikou": 9.91,
      "heikin": 2.5,
      "boshuAvg30d": 1151.5,
      "heikinAvg30d": 2.953
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1040,
      "ouatsu": 2037.662,
      "saikou": 10,
      "heikin": 2.14,
      "boshuAvg30d": 1095.4,
      "heikinAvg30d": 2.833
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1045,
      "ouatsu": 2116.232,
      "saikou": 9.91,
      "heikin": 2.51,
      "boshuAvg30d": 1100.5,
      "heikinAvg30d": 2.859
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1051,
      "ouatsu": 2077.967,
      "saikou": 10,
      "heikin": 2.38,
      "boshuAvg30d": 1100.4,
      "heikinAvg30d": 2.828
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1052,
      "ouatsu": 2078.867,
      "saikou": 10,
      "heikin": 2.72,
      "boshuAvg30d": 1101.9,
      "heikinAvg30d": 2.745
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1048,
      "ouatsu": 2017.892,
      "saikou": 10,
      "heikin": 2.78,
      "boshuAvg30d": 1097.5,
      "heikinAvg30d": 2.722
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1048,
      "ouatsu": 2043.781,
      "saikou": 10,
      "heikin": 2.78,
      "boshuAvg30d": 1097.5,
      "heikinAvg30d": 2.642
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1037,
      "ouatsu": 1979.6,
      "saikou": 10,
      "heikin": 2.29,
      "boshuAvg30d": 1088.0,
      "heikinAvg30d": 2.346
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1037,
      "ouatsu": 2039.07,
      "saikou": 10,
      "heikin": 2.19,
      "boshuAvg30d": 1088.0,
      "heikinAvg30d": 2.382
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1037,
      "ouatsu": 2044.256,
      "saikou": 10,
      "heikin": 2.62,
      "boshuAvg30d": 1088.0,
      "heikinAvg30d": 2.566
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1031,
      "ouatsu": 2003.029,
      "saikou": 10,
      "heikin": 2.47,
      "boshuAvg30d": 1082.3,
      "heikinAvg30d": 2.811
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1030,
      "ouatsu": 2128.785,
      "saikou": 9.91,
      "heikin": 2.64,
      "boshuAvg30d": 1078.5,
      "heikinAvg30d": 2.816
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1026,
      "ouatsu": 2238.919,
      "saikou": 10,
      "heikin": 2.14,
      "boshuAvg30d": 1074.1,
      "heikinAvg30d": 2.992
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1097,
      "ouatsu": 2153.468,
      "saikou": 10,
      "heikin": 2.62,
      "boshuAvg30d": 1136.6,
      "heikinAvg30d": 3.013
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1098,
      "ouatsu": 2084.856,
      "saikou": 10,
      "heikin": 2.11,
      "boshuAvg30d": 1137.4,
      "heikinAvg30d": 3.226
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1099,
      "ouatsu": 1901.66,
      "saikou": 9.91,
      "heikin": 2.7,
      "boshuAvg30d": 1138.2,
      "heikinAvg30d": 3.326
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1095,
      "ouatsu": 1786.359,
      "saikou": 9.91,
      "heikin": 3.05,
      "boshuAvg30d": 1134.5,
      "heikinAvg30d": 3.526
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1093,
      "ouatsu": 1751.823,
      "saikou": 10,
      "heikin": 2.8,
      "boshuAvg30d": 1131.5,
      "heikinAvg30d": 3.479
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1088,
      "ouatsu": 1735.556,
      "saikou": 9.91,
      "heikin": 3.13,
      "boshuAvg30d": 1126.5,
      "heikinAvg30d": 3.458
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1084,
      "ouatsu": 1629.672,
      "saikou": 9.3,
      "heikin": 2.56,
      "boshuAvg30d": 1123.0,
      "heikinAvg30d": 3.431
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1083,
      "ouatsu": 1692.969,
      "saikou": 9.3,
      "heikin": 2.39,
      "boshuAvg30d": 1122.2,
      "heikinAvg30d": 3.416
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1084,
      "ouatsu": 1744.243,
      "saikou": 9.8,
      "heikin": 2.35,
      "boshuAvg30d": 1123.0,
      "heikinAvg30d": 3.224
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1081,
      "ouatsu": 1661.785,
      "saikou": 9.8,
      "heikin": 2.56,
      "boshuAvg30d": 1120.2,
      "heikinAvg30d": 3.136
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1078,
      "ouatsu": 1674.206,
      "saikou": 9.1,
      "heikin": 2.54,
      "boshuAvg30d": 1116.5,
      "heikinAvg30d": 3.093
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1077,
      "ouatsu": 1805.596,
      "saikou": 9.1,
      "heikin": 2.62,
      "boshuAvg30d": 1115.2,
      "heikinAvg30d": 2.934
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 987,
      "ouatsu": 1805.946,
      "saikou": 9.22,
      "heikin": 2.45,
      "boshuAvg30d": 1025.4,
      "heikinAvg30d": 2.843
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 988,
      "ouatsu": 1779.361,
      "saikou": 9.24,
      "heikin": 2.53,
      "boshuAvg30d": 1026.7,
      "heikinAvg30d": 2.946
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 988,
      "ouatsu": 1914.503,
      "saikou": 8.42,
      "heikin": 2.44,
      "boshuAvg30d": 1026.5,
      "heikinAvg30d": 2.884
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 979,
      "ouatsu": 2063.359,
      "saikou": 9.4,
      "heikin": 2.54,
      "boshuAvg30d": 1017.9,
      "heikinAvg30d": 2.547
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 969,
      "ouatsu": 1885.792,
      "saikou": 9.3,
      "heikin": 2.02,
      "boshuAvg30d": 1008.2,
      "heikinAvg30d": 2.609
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 961,
      "ouatsu": 1965.367,
      "saikou": 9.2,
      "heikin": 2.16,
      "boshuAvg30d": 1000.2,
      "heikinAvg30d": 2.365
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
        "heikin": 8.13,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.115
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.07,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.746
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 112.928,
        "saikou": 9.8,
        "heikin": 6.49,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.217
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 9.01,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 6.937
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.11,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.525
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 106.29,
        "saikou": 10,
        "heikin": 6.63,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.474
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 142.218,
        "saikou": 9.91,
        "heikin": 9.16,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 7.437
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.08,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 7.102
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 114.918,
        "saikou": 10,
        "heikin": 6.58,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 6.896
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 144.208,
        "saikou": 9.91,
        "heikin": 9.21,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 7.411
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 109.578,
        "saikou": 9.8,
        "heikin": 6.49,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 7.135
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.2,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 7.167
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 115.928,
        "saikou": 10,
        "heikin": 6.71,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 6.809
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 115.238,
        "saikou": 9.8,
        "heikin": 6.68,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 7.311
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 142.218,
        "saikou": 9.91,
        "heikin": 9.07,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 7.138
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 144.208,
        "saikou": 9.91,
        "heikin": 9.06,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 7.816
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 110.328,
        "saikou": 9.8,
        "heikin": 6.5,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 6.986
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 144.208,
        "saikou": 9.91,
        "heikin": 9,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 6.675
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 107.388,
        "saikou": 10,
        "heikin": 6.54,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 6.894
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 144.118,
        "saikou": 9.91,
        "heikin": 8.48,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.693
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 146.108,
        "saikou": 10,
        "heikin": 9.04,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.41
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 115.214,
        "saikou": 10,
        "heikin": 6.36,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 6.261
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 9.04,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 6.446
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 142.218,
        "saikou": 9.91,
        "heikin": 8.89,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 6.408
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 86.908,
        "saikou": 10,
        "heikin": 4.71,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 4.826
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 88.808,
        "saikou": 10,
        "heikin": 3.79,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 5.044
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 146.108,
        "saikou": 10,
        "heikin": 8.68,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 5.991
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 122.808,
        "saikou": 10,
        "heikin": 5.1,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.058
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 144.118,
        "saikou": 9.91,
        "heikin": 8.3,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.649
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 122.808,
        "saikou": 10,
        "heikin": 5.89,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 5.923
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 144.208,
        "saikou": 10,
        "heikin": 8.76,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.371
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 119.338,
        "saikou": 10,
        "heikin": 6.32,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 7.514
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 146.108,
        "saikou": 9.91,
        "heikin": 9.13,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.186
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 116.108,
        "saikou": 9.91,
        "heikin": 9.13,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.296
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 90.928,
        "saikou": 10,
        "heikin": 6.5,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.762
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 112.218,
        "saikou": 9.91,
        "heikin": 9.27,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.169
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 71.128,
        "saikou": 9.3,
        "heikin": 6.83,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.307
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 91.968,
        "saikou": 9.3,
        "heikin": 6.06,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.241
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 109.148,
        "saikou": 9.8,
        "heikin": 6.36,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.102
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 93.918,
        "saikou": 9.8,
        "heikin": 6.07,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.836
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 107.278,
        "saikou": 9.1,
        "heikin": 6.02,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.056
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 91.968,
        "saikou": 9.1,
        "heikin": 6.02,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.498
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 91.968,
        "saikou": 8.9,
        "heikin": 5.92,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.613
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 115.968,
        "saikou": 8.6,
        "heikin": 5.77,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.874
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 91.968,
        "saikou": 7.59,
        "heikin": 5.27,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 6.829
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 116.968,
        "saikou": 9.4,
        "heikin": 6.17,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.003
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 91.968,
        "saikou": 9.3,
        "heikin": 6.18,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 6.735
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 91.968,
        "saikou": 9.2,
        "heikin": 6.07,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.143
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 114.787,
        "saikou": 5.76,
        "heikin": 3.53,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 4.119
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 116.687,
        "saikou": 5.85,
        "heikin": 3.84,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 4.397
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 104.018,
        "saikou": 5.85,
        "heikin": 3.14,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 4.709
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 119.997,
        "saikou": 5.79,
        "heikin": 3.21,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 4.449
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 118.647,
        "saikou": 7.62,
        "heikin": 4.58,
        "boshuAvg30d": 111.2,
        "heikinAvg30d": 4.101
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 105.98,
        "saikou": 7.62,
        "heikin": 4.53,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 4.237
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 116.747,
        "saikou": 10,
        "heikin": 7.4,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.922
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 114.649,
        "saikou": 10,
        "heikin": 5.23,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.856
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 114.649,
        "saikou": 10,
        "heikin": 5.18,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.881
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 114.669,
        "saikou": 10,
        "heikin": 6.2,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 4.165
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 116.997,
        "saikou": 8.77,
        "heikin": 4.46,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.978
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 118.647,
        "saikou": 8.35,
        "heikin": 4.43,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.726
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 131.977,
        "saikou": 6.7,
        "heikin": 3.5,
        "boshuAvg30d": 126.8,
        "heikinAvg30d": 3.752
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 140.747,
        "saikou": 5.76,
        "heikin": 4.07,
        "boshuAvg30d": 129.8,
        "heikinAvg30d": 3.668
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 142.647,
        "saikou": 5.76,
        "heikin": 3.55,
        "boshuAvg30d": 133.0,
        "heikinAvg30d": 3.8
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 141.15,
        "saikou": 5.76,
        "heikin": 3.99,
        "boshuAvg30d": 135.0,
        "heikinAvg30d": 4.024
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 142.647,
        "saikou": 5.76,
        "heikin": 3.95,
        "boshuAvg30d": 135.0,
        "heikinAvg30d": 3.848
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 142.647,
        "saikou": 5.76,
        "heikin": 4.07,
        "boshuAvg30d": 135.0,
        "heikinAvg30d": 4.018
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 133.993,
        "saikou": 5.76,
        "heikin": 3.77,
        "boshuAvg30d": 70.5,
        "heikinAvg30d": 3.862
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 119.977,
        "saikou": 6.01,
        "heikin": 3.83,
        "boshuAvg30d": 71.5,
        "heikinAvg30d": 4.088
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 117.372,
        "saikou": 7.31,
        "heikin": 4.61,
        "boshuAvg30d": 67.8,
        "heikinAvg30d": 4.256
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 87.63,
        "saikou": 6.61,
        "heikin": 4.15,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 4.304
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 89.935,
        "saikou": 7.31,
        "heikin": 4.75,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 4.398
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 86.007,
        "saikou": 7.41,
        "heikin": 4.91,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 4.56
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 89.031,
        "saikou": 5.25,
        "heikin": 4.18,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.006
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 89.031,
        "saikou": 5.25,
        "heikin": 4.18,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.844
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 92.608,
        "saikou": 5.25,
        "heikin": 4.34,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.614
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 101.685,
        "saikou": 5.14,
        "heikin": 3.97,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 4.698
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 112.905,
        "saikou": 4.01,
        "heikin": 3.41,
        "boshuAvg30d": 65.3,
        "heikinAvg30d": 4.746
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 144.643,
        "saikou": 3.76,
        "heikin": 3.23,
        "boshuAvg30d": 63.4,
        "heikinAvg30d": 4.089
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 144.643,
        "saikou": 5.76,
        "heikin": 4.07,
        "boshuAvg30d": 136.5,
        "heikinAvg30d": 3.453
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 120.643,
        "saikou": 3.76,
        "heikin": 3.23,
        "boshuAvg30d": 136.5,
        "heikinAvg30d": 3.505
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 120.643,
        "saikou": 3.12,
        "heikin": 2.75,
        "boshuAvg30d": 136.5,
        "heikinAvg30d": 3.352
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 88.905,
        "saikou": 3.76,
        "heikin": 2.89,
        "boshuAvg30d": 135.7,
        "heikinAvg30d": 3.294
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 79.585,
        "saikou": 5.76,
        "heikin": 4.05,
        "boshuAvg30d": 134.7,
        "heikinAvg30d": 3.321
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 54.235,
        "saikou": 2.77,
        "heikin": 2.32,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 3.07
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 52.239,
        "saikou": 2.77,
        "heikin": 2.5,
        "boshuAvg30d": 131.8,
        "heikinAvg30d": 3.301
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 46.589,
        "saikou": 7.7,
        "heikin": 6.66,
        "boshuAvg30d": 131.8,
        "heikinAvg30d": 3.138
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 55.762,
        "saikou": 7.67,
        "heikin": 5.63,
        "boshuAvg30d": 131.8,
        "heikinAvg30d": 3.176
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 56.93,
        "saikou": 7.67,
        "heikin": 5.16,
        "boshuAvg30d": 131.7,
        "heikinAvg30d": 3.332
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 86.692,
        "saikou": 7.67,
        "heikin": 3.41,
        "boshuAvg30d": 130.8,
        "heikinAvg30d": 3.242
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 110.692,
        "saikou": 7.67,
        "heikin": 4.83,
        "boshuAvg30d": 131.7,
        "heikinAvg30d": 3.23
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 128.698,
        "saikou": 3.76,
        "heikin": 2.58,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 2.44
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 104.747,
        "saikou": 3.76,
        "heikin": 2.2,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 3.372
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 112.651,
        "saikou": 3.76,
        "heikin": 2.58,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 2.993
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 112.651,
        "saikou": 3.76,
        "heikin": 2.56,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 3.863
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 114.65,
        "saikou": 3.76,
        "heikin": 2.54,
        "boshuAvg30d": 39.8,
        "heikinAvg30d": 4.028
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 116.13,
        "saikou": 3.76,
        "heikin": 2.97,
        "boshuAvg30d": 39.7,
        "heikinAvg30d": 4.759
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 146,
        "ouatsu": 480.664,
        "saikou": 0.75,
        "heikin": 0.47,
        "boshuAvg30d": 159.8,
        "heikinAvg30d": 0.811
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 146,
        "ouatsu": 492.169,
        "saikou": 0.41,
        "heikin": 0.24,
        "boshuAvg30d": 159.8,
        "heikinAvg30d": 0.824
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 146,
        "ouatsu": 556.449,
        "saikou": 1.95,
        "heikin": 0.7,
        "boshuAvg30d": 159.8,
        "heikinAvg30d": 0.746
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 145,
        "ouatsu": 553.613,
        "saikou": 2.04,
        "heikin": 0.89,
        "boshuAvg30d": 158.9,
        "heikinAvg30d": 0.755
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 144,
        "ouatsu": 606.689,
        "saikou": 1.81,
        "heikin": 0.8,
        "boshuAvg30d": 157.8,
        "heikinAvg30d": 0.698
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 143,
        "ouatsu": 544.206,
        "saikou": 1.89,
        "heikin": 0.89,
        "boshuAvg30d": 156.6,
        "heikinAvg30d": 0.722
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 141,
        "ouatsu": 563.091,
        "saikou": 1.71,
        "heikin": 0.84,
        "boshuAvg30d": 154.2,
        "heikinAvg30d": 0.687
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 143,
        "ouatsu": 559.676,
        "saikou": 1.68,
        "heikin": 0.86,
        "boshuAvg30d": 156.2,
        "heikinAvg30d": 0.784
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 143,
        "ouatsu": 552.525,
        "saikou": 1.28,
        "heikin": 0.66,
        "boshuAvg30d": 156.2,
        "heikinAvg30d": 0.731
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 144,
        "ouatsu": 645.598,
        "saikou": 1.2,
        "heikin": 0.66,
        "boshuAvg30d": 157.2,
        "heikinAvg30d": 0.704
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 144,
        "ouatsu": 640.304,
        "saikou": 1.17,
        "heikin": 0.61,
        "boshuAvg30d": 157.2,
        "heikinAvg30d": 0.705
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 144,
        "ouatsu": 654.851,
        "saikou": 1.09,
        "heikin": 0.58,
        "boshuAvg30d": 157.2,
        "heikinAvg30d": 0.784
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 712.014,
        "saikou": 1.61,
        "heikin": 0.83,
        "boshuAvg30d": 178.0,
        "heikinAvg30d": 1.049
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 173,
        "ouatsu": 715.705,
        "saikou": 2.42,
        "heikin": 0.48,
        "boshuAvg30d": 186.0,
        "heikinAvg30d": 1.375
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 178,
        "ouatsu": 609.605,
        "saikou": 1.3,
        "heikin": 0.7,
        "boshuAvg30d": 191.6,
        "heikinAvg30d": 1.555
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 182,
        "ouatsu": 582.1,
        "saikou": 1,
        "heikin": 0.65,
        "boshuAvg30d": 195.7,
        "heikinAvg30d": 1.523
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 182,
        "ouatsu": 581.4,
        "saikou": 1.24,
        "heikin": 0.77,
        "boshuAvg30d": 195.7,
        "heikinAvg30d": 1.164
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 182,
        "ouatsu": 749.183,
        "saikou": 2.19,
        "heikin": 0.37,
        "boshuAvg30d": 195.7,
        "heikinAvg30d": 1.488
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 173,
        "ouatsu": 754.609,
        "saikou": 1.01,
        "heikin": 0.57,
        "boshuAvg30d": 187.1,
        "heikinAvg30d": 1.387
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 752.98,
        "saikou": 0.9,
        "heikin": 0.64,
        "boshuAvg30d": 187.2,
        "heikinAvg30d": 1.33
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 173,
        "ouatsu": 684.88,
        "saikou": 1.05,
        "heikin": 0.69,
        "boshuAvg30d": 187.2,
        "heikinAvg30d": 1.228
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 172,
        "ouatsu": 711.652,
        "saikou": 1.56,
        "heikin": 0.9,
        "boshuAvg30d": 186.4,
        "heikinAvg30d": 1.269
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 168,
        "ouatsu": 651.582,
        "saikou": 0.78,
        "heikin": 0.6,
        "boshuAvg30d": 182.4,
        "heikinAvg30d": 1.311
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 169,
        "ouatsu": 682.37,
        "saikou": 0.58,
        "heikin": 0.45,
        "boshuAvg30d": 183.3,
        "heikinAvg30d": 1.429
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 169,
        "ouatsu": 692.02,
        "saikou": 1.08,
        "heikin": 0.79,
        "boshuAvg30d": 182.9,
        "heikinAvg30d": 1.031
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 169,
        "ouatsu": 755.175,
        "saikou": 0.75,
        "heikin": 0.55,
        "boshuAvg30d": 182.9,
        "heikinAvg30d": 0.975
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 169,
        "ouatsu": 764.241,
        "saikou": 0.74,
        "heikin": 0.47,
        "boshuAvg30d": 182.9,
        "heikinAvg30d": 1.203
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 168,
        "ouatsu": 753.416,
        "saikou": 0.74,
        "heikin": 0.47,
        "boshuAvg30d": 182.1,
        "heikinAvg30d": 1.394
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 168,
        "ouatsu": 741.745,
        "saikou": 1.42,
        "heikin": 0.58,
        "boshuAvg30d": 181.9,
        "heikinAvg30d": 1.208
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 168,
        "ouatsu": 797.468,
        "saikou": 1.7,
        "heikin": 0.97,
        "boshuAvg30d": 181.9,
        "heikinAvg30d": 1.338
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 167,
        "ouatsu": 752.235,
        "saikou": 1,
        "heikin": 0.81,
        "boshuAvg30d": 180.8,
        "heikinAvg30d": 1.195
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 167,
        "ouatsu": 663.18,
        "saikou": 1.09,
        "heikin": 0.66,
        "boshuAvg30d": 180.8,
        "heikinAvg30d": 1.172
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 167,
        "ouatsu": 612.042,
        "saikou": 0.98,
        "heikin": 0.67,
        "boshuAvg30d": 180.8,
        "heikinAvg30d": 1.14
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 562.476,
        "saikou": 1.23,
        "heikin": 0.88,
        "boshuAvg30d": 180.8,
        "heikinAvg30d": 1.357
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 559.426,
        "saikou": 1.5,
        "heikin": 0.81,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 1.377
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 167,
        "ouatsu": 552.801,
        "saikou": 1.59,
        "heikin": 1.03,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 1.302
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 167,
        "ouatsu": 554.892,
        "saikou": 1.59,
        "heikin": 0.76,
        "boshuAvg30d": 180.6,
        "heikinAvg30d": 1.191
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 167,
        "ouatsu": 566.402,
        "saikou": 1.59,
        "heikin": 0.7,
        "boshuAvg30d": 180.6,
        "heikinAvg30d": 1.16
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 167,
        "ouatsu": 550.834,
        "saikou": 1.05,
        "heikin": 0.67,
        "boshuAvg30d": 180.6,
        "heikinAvg30d": 1.086
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 166,
        "ouatsu": 526.401,
        "saikou": 0.79,
        "heikin": 0.52,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 0.941
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 166,
        "ouatsu": 482.818,
        "saikou": 1.37,
        "heikin": 0.79,
        "boshuAvg30d": 179.6,
        "heikinAvg30d": 0.923
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 166,
        "ouatsu": 587.416,
        "saikou": 1.04,
        "heikin": 0.68,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 0.794
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 513.189,
        "saikou": 0.82,
        "heikin": 0.51,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 0.716
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 165,
        "ouatsu": 458.237,
        "saikou": 1.71,
        "heikin": 0.77,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 1.233
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 165,
        "ouatsu": 473.039,
        "saikou": 0.91,
        "heikin": 0.56,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 1.083
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 163,
        "ouatsu": 510.516,
        "saikou": 1.11,
        "heikin": 0.59,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 0.922
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 161,
        "ouatsu": 421.593,
        "saikou": 0.97,
        "heikin": 0.57,
        "boshuAvg30d": 174.1,
        "heikinAvg30d": 1.016
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 160,
        "ouatsu": 612.097,
        "saikou": 1.33,
        "heikin": 0.75,
        "boshuAvg30d": 173.1,
        "heikinAvg30d": 0.908
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 407.716,
        "saikou": 2.42,
        "heikin": 1.54,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 1.797
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 330.785,
        "saikou": 4.97,
        "heikin": 0.95,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 1.595
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 323.842,
        "saikou": 3.08,
        "heikin": 0.94,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 1.663
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 315.055,
        "saikou": 4.97,
        "heikin": 0.91,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 1.583
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 307.015,
        "saikou": 4.97,
        "heikin": 1.05,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 1.634
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 318.837,
        "saikou": 5.78,
        "heikin": 1.05,
        "boshuAvg30d": 66.1,
        "heikinAvg30d": 1.621
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 376.094,
        "saikou": 5.78,
        "heikin": 0.94,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 1.56
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 341.393,
        "saikou": 5.78,
        "heikin": 0.99,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 1.573
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 352.384,
        "saikou": 3.7,
        "heikin": 0.65,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 1.484
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 348.402,
        "saikou": 3.7,
        "heikin": 0.65,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 1.516
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 362.254,
        "saikou": 3.7,
        "heikin": 0.68,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 1.344
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 332.33,
        "saikou": 2.12,
        "heikin": 0.55,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 1.319
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 377.432,
        "saikou": 3.51,
        "heikin": 1.48,
        "boshuAvg30d": 74.3,
        "heikinAvg30d": 1.593
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 371.737,
        "saikou": 3.55,
        "heikin": 1.62,
        "boshuAvg30d": 78.4,
        "heikinAvg30d": 1.967
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 346.018,
        "saikou": 4.48,
        "heikin": 2.06,
        "boshuAvg30d": 81.4,
        "heikinAvg30d": 2.253
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 361.93,
        "saikou": 3.76,
        "heikin": 1.55,
        "boshuAvg30d": 83.4,
        "heikinAvg30d": 2.043
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 347.322,
        "saikou": 3.23,
        "heikin": 1.29,
        "boshuAvg30d": 83.4,
        "heikinAvg30d": 2.131
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 375.337,
        "saikou": 3.66,
        "heikin": 1.8,
        "boshuAvg30d": 83.4,
        "heikinAvg30d": 2.292
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 355.189,
        "saikou": 3.8,
        "heikin": 1.8,
        "boshuAvg30d": 88.4,
        "heikinAvg30d": 2.256
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 358.344,
        "saikou": 9.38,
        "heikin": 2.2,
        "boshuAvg30d": 88.4,
        "heikinAvg30d": 2.815
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 354.484,
        "saikou": 3.63,
        "heikin": 1.95,
        "boshuAvg30d": 89.3,
        "heikinAvg30d": 3.202
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 371.617,
        "saikou": 9.38,
        "heikin": 2.16,
        "boshuAvg30d": 88.4,
        "heikinAvg30d": 3.185
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 369.587,
        "saikou": 5.15,
        "heikin": 1.79,
        "boshuAvg30d": 88.3,
        "heikinAvg30d": 2.989
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 369.579,
        "saikou": 9.47,
        "heikin": 1.89,
        "boshuAvg30d": 87.3,
        "heikinAvg30d": 2.891
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 354.432,
        "saikou": 5.15,
        "heikin": 1.68,
        "boshuAvg30d": 83.3,
        "heikinAvg30d": 2.858
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 354.431,
        "saikou": 2.84,
        "heikin": 1.49,
        "boshuAvg30d": 83.3,
        "heikinAvg30d": 2.861
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 280.926,
        "saikou": 5.15,
        "heikin": 1.72,
        "boshuAvg30d": 83.3,
        "heikinAvg30d": 2.296
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 278.959,
        "saikou": 9.47,
        "heikin": 1.96,
        "boshuAvg30d": 82.4,
        "heikinAvg30d": 2.33
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 304.778,
        "saikou": 2.83,
        "heikin": 1.7,
        "boshuAvg30d": 82.4,
        "heikinAvg30d": 2.437
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 371.25,
        "saikou": 2,
        "heikin": 1.2,
        "boshuAvg30d": 82.4,
        "heikinAvg30d": 2.553
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 371.439,
        "saikou": 2.03,
        "heikin": 1.35,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 2.626
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 400.941,
        "saikou": 1.78,
        "heikin": 1.16,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 2.575
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 377.754,
        "saikou": 3.84,
        "heikin": 1.51,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 2.725
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 377.754,
        "saikou": 6.14,
        "heikin": 1.84,
        "boshuAvg30d": 80.3,
        "heikinAvg30d": 3.108
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 383.618,
        "saikou": 6.14,
        "heikin": 1.89,
        "boshuAvg30d": 80.3,
        "heikinAvg30d": 3.004
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 393.612,
        "saikou": 4.32,
        "heikin": 1.73,
        "boshuAvg30d": 80.1,
        "heikinAvg30d": 2.532
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 367.538,
        "saikou": 5.15,
        "heikin": 1.38,
        "boshuAvg30d": 78.9,
        "heikinAvg30d": 2.92
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 367.538,
        "saikou": 2.24,
        "heikin": 1.16,
        "boshuAvg30d": 78.1,
        "heikinAvg30d": 2.909
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 385.189,
        "saikou": 0.95,
        "heikin": 0.84,
        "boshuAvg30d": 78.9,
        "heikinAvg30d": 2.162
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 373.748,
        "saikou": 5.15,
        "heikin": 1.2,
        "boshuAvg30d": 78.9,
        "heikinAvg30d": 2.193
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 363.932,
        "saikou": 3.43,
        "heikin": 1.23,
        "boshuAvg30d": 78.9,
        "heikinAvg30d": 2.094
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 365.832,
        "saikou": 4.68,
        "heikin": 1.41,
        "boshuAvg30d": 78.9,
        "heikinAvg30d": 1.937
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 395.356,
        "saikou": 4.68,
        "heikin": 1.25,
        "boshuAvg30d": 80.1,
        "heikinAvg30d": 1.832
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 409.186,
        "saikou": 4.14,
        "heikin": 1.29,
        "boshuAvg30d": 80.1,
        "heikinAvg30d": 1.89
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 418.97,
        "saikou": 2.81,
        "heikin": 0.97,
        "boshuAvg30d": 80.1,
        "heikinAvg30d": 2.03
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 405.07,
        "saikou": 0.94,
        "heikin": 0.74,
        "boshuAvg30d": 78.9,
        "heikinAvg30d": 1.799
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 405.72,
        "saikou": 0.92,
        "heikin": 0.75,
        "boshuAvg30d": 77.1,
        "heikinAvg30d": 1.833
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 405.957,
        "saikou": 3.2,
        "heikin": 0.92,
        "boshuAvg30d": 74.1,
        "heikinAvg30d": 1.749
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.83
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.551
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.336
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.572
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 59.2,
        "heikinAvg30d": 2.907
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 7,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.434
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 6.45,
        "heikin": 6.22,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.915
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 6.85,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.886
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 2.7,
        "heikin": 2.7,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.302
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 2.95,
        "heikin": 1.59,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 3.141
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 1.95,
        "heikin": 1.1,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.746
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 2.4,
        "heikin": 1.32,
        "boshuAvg30d": 60.2,
        "heikinAvg30d": 2.896
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.2,
        "heikinAvg30d": 3.312
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.2,
        "heikinAvg30d": 3.918
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6.95,
        "heikin": 5.95,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 3.975
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 7.35,
        "heikin": 6.66,
        "boshuAvg30d": 67.2,
        "heikinAvg30d": 4.301
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0.29,
        "heikin": 0.29,
        "boshuAvg30d": 67.2,
        "heikinAvg30d": 4.478
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6,
        "heikin": 6,
        "boshuAvg30d": 67.2,
        "heikinAvg30d": 4.677
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.22,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.514
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8,
        "heikin": 6.03,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 3.854
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 7.75,
        "heikin": 7.62,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.784
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.87,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.18
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.22,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.67
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 8.93,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 3.355
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8,
        "heikin": 6.95,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 1.774
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 8,
        "heikin": 7.39,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 2.256
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 7.5,
        "heikin": 7.35,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 4.769
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 8.93,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 5.359
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 8.93,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 5.992
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 8.93,
        "boshuAvg30d": 68.2,
        "heikinAvg30d": 6.023
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 8.93,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 6.179
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 6,
        "heikin": 5.98,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 6.369
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 8,
        "heikin": 6.15,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.369
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 8,
        "heikin": 6.51,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.405
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 8.15,
        "heikin": 7.56,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 4.99
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 7.15,
        "heikin": 7.07,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 4.826
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 6.5,
        "heikin": 6.09,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.222
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7.15,
        "heikin": 6.82,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.528
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 5.76,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.542
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 6,
        "heikin": 5.59,
        "boshuAvg30d": 69.2,
        "heikinAvg30d": 5.671
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 6,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.677
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.22,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 4.703
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 6.6,
        "heikin": 5.78,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 4.451
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 5.75,
        "heikin": 4.6,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 3.485
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 4.5,
        "heikin": 3.89,
        "boshuAvg30d": 66.2,
        "heikinAvg30d": 4.052
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 6.95,
        "heikin": 5.18,
        "boshuAvg30d": 65.2,
        "heikinAvg30d": 3.488
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 3.25,
        "heikin": 3.12,
        "boshuAvg30d": 65.2,
        "heikinAvg30d": 3.212
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 3.05,
        "heikin": 3.02,
        "boshuAvg30d": 64.2,
        "heikinAvg30d": 1.823
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 138.871,
        "saikou": 2.35,
        "heikin": 0.51,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 2.669
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 148.916,
        "saikou": 6.7,
        "heikin": 1.18,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 2.711
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 196.321,
        "saikou": 2.4,
        "heikin": 1.11,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 2.807
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 186.086,
        "saikou": 6.7,
        "heikin": 1.66,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 2.581
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 176.001,
        "saikou": 6.72,
        "heikin": 2.33,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 2.723
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 108.495,
        "saikou": 6.7,
        "heikin": 3.23,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 3.32
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 120.428,
        "saikou": 6.72,
        "heikin": 3.95,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 3.366
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 73.003,
        "saikou": 6.7,
        "heikin": 3.23,
        "boshuAvg30d": 265.5,
        "heikinAvg30d": 3.621
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 116.542,
        "saikou": 2.71,
        "heikin": 2.26,
        "boshuAvg30d": 265.7,
        "heikinAvg30d": 3.322
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 122.368,
        "saikou": 2.99,
        "heikin": 2.44,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 2.878
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 116.542,
        "saikou": 2.01,
        "heikin": 1.97,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 2.686
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 163.989,
        "saikou": 2.21,
        "heikin": 1.49,
        "boshuAvg30d": 266.5,
        "heikinAvg30d": 2.679
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 120.518,
        "saikou": 2.11,
        "heikin": 2.04,
        "boshuAvg30d": 276.5,
        "heikinAvg30d": 2.835
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 122.368,
        "saikou": 2.16,
        "heikin": 2.09,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 3.368
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 120.518,
        "saikou": 4.45,
        "heikin": 2.13,
        "boshuAvg30d": 284.7,
        "heikinAvg30d": 3.389
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 122.368,
        "saikou": 2.01,
        "heikin": 1.95,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 3.317
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 165.929,
        "saikou": 2.01,
        "heikin": 1.23,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 3.397
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 122.368,
        "saikou": 6.05,
        "heikin": 3.46,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 4.03
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 122.368,
        "saikou": 6.7,
        "heikin": 2.69,
        "boshuAvg30d": 289.5,
        "heikinAvg30d": 3.612
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 122.368,
        "saikou": 6.7,
        "heikin": 3.39,
        "boshuAvg30d": 289.5,
        "heikinAvg30d": 3.812
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 187.889,
        "saikou": 6.7,
        "heikin": 2.09,
        "boshuAvg30d": 289.5,
        "heikinAvg30d": 3.997
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 187.889,
        "saikou": 6.7,
        "heikin": 2.28,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 3.904
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 189.874,
        "saikou": 6.7,
        "heikin": 2.59,
        "boshuAvg30d": 287.3,
        "heikinAvg30d": 3.876
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 190.366,
        "saikou": 10,
        "heikin": 2.47,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 3.35
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 192.364,
        "saikou": 10,
        "heikin": 2.21,
        "boshuAvg30d": 286.3,
        "heikinAvg30d": 3.077
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 192.364,
        "saikou": 10,
        "heikin": 2.34,
        "boshuAvg30d": 286.3,
        "heikinAvg30d": 3.247
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 189.874,
        "saikou": 7.23,
        "heikin": 3.13,
        "boshuAvg30d": 286.3,
        "heikinAvg30d": 3.959
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 189.874,
        "saikou": 6.7,
        "heikin": 2.32,
        "boshuAvg30d": 286.3,
        "heikinAvg30d": 5.154
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 189.874,
        "saikou": 2.07,
        "heikin": 1.13,
        "boshuAvg30d": 286.3,
        "heikinAvg30d": 5.196
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 189.874,
        "saikou": 2.07,
        "heikin": 1.25,
        "boshuAvg30d": 286.3,
        "heikinAvg30d": 5.248
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 209.488,
        "saikou": 3.98,
        "heikin": 1.36,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 5.071
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 229.1,
        "saikou": 2.07,
        "heikin": 0.9,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 5.091
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 122.368,
        "saikou": 4,
        "heikin": 2.36,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 4.211
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 122.368,
        "saikou": 5.72,
        "heikin": 3.1,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 4.417
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 122.368,
        "saikou": 6.7,
        "heikin": 3.18,
        "boshuAvg30d": 284.7,
        "heikinAvg30d": 4.568
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 122.368,
        "saikou": 4.36,
        "heikin": 2.69,
        "boshuAvg30d": 283.7,
        "heikinAvg30d": 4.845
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 120.408,
        "saikou": 5.38,
        "heikin": 3.17,
        "boshuAvg30d": 283.3,
        "heikinAvg30d": 5.198
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 144.019,
        "saikou": 5,
        "heikin": 1.99,
        "boshuAvg30d": 283.3,
        "heikinAvg30d": 5.564
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 145.979,
        "saikou": 4,
        "heikin": 1.83,
        "boshuAvg30d": 283.3,
        "heikinAvg30d": 5.565
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 122.368,
        "saikou": 6.7,
        "heikin": 3.41,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 5.618
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 118.7,
        "saikou": 2.61,
        "heikin": 1.93,
        "boshuAvg30d": 282.2,
        "heikinAvg30d": 5.358
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 120.383,
        "saikou": 5,
        "heikin": 2.8,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 3.789
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 139.65,
        "saikou": 4,
        "heikin": 2.04,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 3.479
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 122.368,
        "saikou": 4.86,
        "heikin": 2.82,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 3.486
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 210.982,
        "saikou": 4.16,
        "heikin": 3.38,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 3.506
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 304.982,
        "saikou": 3.52,
        "heikin": 3.14,
        "boshuAvg30d": 280.3,
        "heikinAvg30d": 3.227
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 187.054,
        "saikou": 2.07,
        "heikin": 1,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 2.8
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 120.37,
        "saikou": 2.5,
        "heikin": 2.22,
        "boshuAvg30d": 275.7,
        "heikinAvg30d": 2.654
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 212.377,
        "saikou": 1.99,
        "heikin": 0.91,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.845
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 212.377,
        "saikou": 1.99,
        "heikin": 0.97,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.716
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 214.177,
        "saikou": 1.99,
        "heikin": 0.94,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.595
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 216.167,
        "saikou": 1.99,
        "heikin": 0.93,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.613
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 216.167,
        "saikou": 1.99,
        "heikin": 0.91,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.648
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 216.167,
        "saikou": 1.99,
        "heikin": 0.88,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.981
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 237.009,
        "saikou": 1.84,
        "heikin": 0.91,
        "boshuAvg30d": 112.7,
        "heikinAvg30d": 1.974
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 237.009,
        "saikou": 1.77,
        "heikin": 0.89,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.383
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 173.374,
        "saikou": 2.29,
        "heikin": 1.94,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.232
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 182.972,
        "saikou": 2.29,
        "heikin": 1.98,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.574
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 182.972,
        "saikou": 2.29,
        "heikin": 1.97,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.708
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 182.972,
        "saikou": 2.29,
        "heikin": 1.97,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.682
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 182.972,
        "saikou": 2.29,
        "heikin": 2,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.694
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 182.972,
        "saikou": 2.29,
        "heikin": 2.01,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 2.871
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 182.972,
        "saikou": 2.41,
        "heikin": 2.06,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 3.241
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 182.972,
        "saikou": 2.9,
        "heikin": 2.11,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 3.024
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 182.972,
        "saikou": 2.29,
        "heikin": 2.05,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 3.358
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 182.972,
        "saikou": 2.29,
        "heikin": 2.03,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 2.983
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 192.574,
        "saikou": 2.29,
        "heikin": 2.02,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.483
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 233.88,
        "saikou": 2.02,
        "heikin": 1.21,
        "boshuAvg30d": 121.7,
        "heikinAvg30d": 2.298
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 195.699,
        "saikou": 1.85,
        "heikin": 1.38,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 2.162
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 171.833,
        "saikou": 4.41,
        "heikin": 3.11,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 2.009
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 171.833,
        "saikou": 1.64,
        "heikin": 1.18,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 2.129
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 171.833,
        "saikou": 1.57,
        "heikin": 1.17,
        "boshuAvg30d": 123.7,
        "heikinAvg30d": 1.921
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 171.833,
        "saikou": 1.56,
        "heikin": 1.1,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 1.6
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 170.033,
        "saikou": 1.56,
        "heikin": 1.09,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 1.688
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 170.033,
        "saikou": 1.56,
        "heikin": 1.08,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 1.833
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 171.833,
        "saikou": 2.29,
        "heikin": 1.5,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 2.015
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 162.235,
        "saikou": 2.29,
        "heikin": 1.62,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.087
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 186.101,
        "saikou": 2.29,
        "heikin": 1.78,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.3
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 186.101,
        "saikou": 2.29,
        "heikin": 1.9,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 2.648
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 192.574,
        "saikou": 2.29,
        "heikin": 2.13,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.119
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 192.574,
        "saikou": 3.01,
        "heikin": 2.22,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.238
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 168.708,
        "saikou": 3.9,
        "heikin": 2.6,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.662
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 168.708,
        "saikou": 4.04,
        "heikin": 2.97,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.713
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 168.708,
        "saikou": 5,
        "heikin": 3.04,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.754
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 167.718,
        "saikou": 5.01,
        "heikin": 3.47,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.993
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 167.718,
        "saikou": 3.25,
        "heikin": 2.65,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.844
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 167.718,
        "saikou": 3.96,
        "heikin": 3.01,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.614
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 169.708,
        "saikou": 3.13,
        "heikin": 2.45,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.471
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 193.574,
        "saikou": 3.78,
        "heikin": 2.37,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 3.523
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 193.574,
        "saikou": 3.73,
        "heikin": 2.36,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 3.251
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 183.972,
        "saikou": 3.72,
        "heikin": 2.19,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 2.91
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 183.972,
        "saikou": 3.13,
        "heikin": 2.07,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 2.493
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 183.972,
        "saikou": 2.29,
        "heikin": 1.93,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 2.641
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 183.972,
        "saikou": 2.16,
        "heikin": 1.76,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 2.224
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 247.607,
        "saikou": 1.99,
        "heikin": 1.63,
        "boshuAvg30d": 115.7,
        "heikinAvg30d": 2.152
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 238.009,
        "saikou": 2.46,
        "heikin": 1.42,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 1.831
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 152.343,
        "saikou": 1.6,
        "heikin": 1.51,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.815
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 142.343,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.709
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 158.343,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.672
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 155.526,
        "saikou": 1.6,
        "heikin": 0.72,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.694
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 131.326,
        "saikou": 1.6,
        "heikin": 0.78,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.727
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 108.326,
        "saikou": 1.6,
        "heikin": 0.8,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.759
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 1.55,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.777
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 87.783,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.792
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 128.326,
        "saikou": 1.6,
        "heikin": 1.55,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.844
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 1.55,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.857
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.55,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.863
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.6,
        "heikin": 1.55,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.872
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 113.326,
        "saikou": 1.6,
        "heikin": 1.41,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 1.058
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 136.326,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 1.096
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 124.326,
        "saikou": 1.6,
        "heikin": 1.38,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 1.078
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 125.326,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 1.068
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 153.326,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 1.145
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 135.526,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 1.054
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 1.4,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 1.121
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 135.826,
        "saikou": 1.6,
        "heikin": 1.4,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 1.135
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 120.026,
        "saikou": 1.7,
        "heikin": 1,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 1.067
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 135.826,
        "saikou": 1.6,
        "heikin": 1.4,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 1.064
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 118.843,
        "saikou": 1.6,
        "heikin": 1.36,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 1.069
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 133.843,
        "saikou": 1.7,
        "heikin": 1.5,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 1.051
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 123.843,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 1.011
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 122.043,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 1.026
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 135.826,
        "saikou": 1.7,
        "heikin": 1.51,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 1.005
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 117.826,
        "saikou": 1.6,
        "heikin": 1.34,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 1.003
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 135.826,
        "saikou": 1.7,
        "heikin": 1.43,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 1.069
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 135.826,
        "saikou": 1.7,
        "heikin": 1.44,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 1.065
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 100.526,
        "saikou": 1.7,
        "heikin": 1.4,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 1.177
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 124.326,
        "saikou": 1.7,
        "heikin": 1.47,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 1.148
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 83.326,
        "saikou": 1.7,
        "heikin": 1.54,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 1.315
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 78.326,
        "saikou": 1.7,
        "heikin": 1.56,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 1.485
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 79.326,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 1.464
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 76.343,
        "saikou": 3.45,
        "heikin": 1.73,
        "boshuAvg30d": 43.7,
        "heikinAvg30d": 1.449
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 3.9,
        "heikin": 1.83,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.659
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 2.95,
        "heikin": 1.74,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.542
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 66.343,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.347
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 61.543,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.369
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 59.343,
        "saikou": 1.6,
        "heikin": 1.51,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.285
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 59.343,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.355
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 90.343,
        "saikou": 1.6,
        "heikin": 1.55,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.091
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 112.343,
        "saikou": 1.6,
        "heikin": 0.83,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 1.008
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 142.326,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 0.921
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 146.326,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 0.826
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 134.326,
        "saikou": 1.6,
        "heikin": 1.35,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 0.859
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 122.326,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 0.879
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 212.877,
        "saikou": 5.98,
        "heikin": 3.95,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 4.024
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 214.692,
        "saikou": 6.02,
        "heikin": 3.98,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 3.803
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 216.738,
        "saikou": 5.85,
        "heikin": 3.95,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 3.758
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 218.697,
        "saikou": 5.76,
        "heikin": 3.77,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 3.755
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 221.328,
        "saikou": 5.68,
        "heikin": 3.7,
        "boshuAvg30d": 162.8,
        "heikinAvg30d": 3.87
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 225.117,
        "saikou": 5.73,
        "heikin": 3.76,
        "boshuAvg30d": 162.0,
        "heikinAvg30d": 4.023
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 261.102,
        "saikou": 5.84,
        "heikin": 3.9,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 3.882
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 254.204,
        "saikou": 6.01,
        "heikin": 3.93,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 3.996
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 303.07,
        "saikou": 5.77,
        "heikin": 3.24,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 4.078
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 304.55,
        "saikou": 6.04,
        "heikin": 3.41,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 4.143
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 297.682,
        "saikou": 5.88,
        "heikin": 3.49,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 4.299
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 304.526,
        "saikou": 5.93,
        "heikin": 3.33,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 4.366
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 306.21,
        "saikou": 6.02,
        "heikin": 3.38,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 4.672
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 301.438,
        "saikou": 6.44,
        "heikin": 3.77,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 4.879
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 295.006,
        "saikou": 6.75,
        "heikin": 4,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 5.089
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 284.042,
        "saikou": 7.23,
        "heikin": 4.48,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 5.019
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 288.039,
        "saikou": 6.85,
        "heikin": 4.21,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 4.987
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 291.839,
        "saikou": 6.11,
        "heikin": 3.79,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 4.999
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 255.317,
        "saikou": 5.86,
        "heikin": 3.84,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 4.755
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 244.841,
        "saikou": 5.52,
        "heikin": 3.48,
        "boshuAvg30d": 173.8,
        "heikinAvg30d": 4.498
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 267.611,
        "saikou": 6.16,
        "heikin": 4.34,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 4.529
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 293.308,
        "saikou": 5.81,
        "heikin": 4.52,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 3.992
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 278.132,
        "saikou": 5.81,
        "heikin": 4.54,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 3.699
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 263.667,
        "saikou": 5.6,
        "heikin": 4.55,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 3.389
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 265.271,
        "saikou": 5.35,
        "heikin": 4.39,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 3.353
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 263.287,
        "saikou": 5.76,
        "heikin": 4.76,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 3.357
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 260.742,
        "saikou": 5.81,
        "heikin": 4.81,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 3.732
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 262.73,
        "saikou": 6.05,
        "heikin": 5.02,
        "boshuAvg30d": 174.7,
        "heikinAvg30d": 4.314
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 333.406,
        "saikou": 6.34,
        "heikin": 4.95,
        "boshuAvg30d": 174.7,
        "heikinAvg30d": 4.297
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 287.051,
        "saikou": 7.11,
        "heikin": 4.19,
        "boshuAvg30d": 172.7,
        "heikinAvg30d": 4.989
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 240.93,
        "saikou": 7.24,
        "heikin": 4.75,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 5.331
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 230.856,
        "saikou": 7.68,
        "heikin": 5.09,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 5.894
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 242.947,
        "saikou": 7.75,
        "heikin": 5.03,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 5.767
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 267.816,
        "saikou": 8.8,
        "heikin": 5.35,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 6.326
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 263.966,
        "saikou": 8.78,
        "heikin": 5.17,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 6.303
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 251.373,
        "saikou": 9.28,
        "heikin": 5.72,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 6.078
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 242.508,
        "saikou": 8.19,
        "heikin": 5.05,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 6.133
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 255.494,
        "saikou": 8.14,
        "heikin": 5.09,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 6.165
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 259.372,
        "saikou": 8.37,
        "heikin": 5.13,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 6.171
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 253.271,
        "saikou": 8.68,
        "heikin": 5.25,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 5.883
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 257.971,
        "saikou": 9.08,
        "heikin": 5.57,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 5.783
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 272.49,
        "saikou": 9,
        "heikin": 5.51,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 5.752
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 258.872,
        "saikou": 9.22,
        "heikin": 5.25,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 5.763
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 268.642,
        "saikou": 9.24,
        "heikin": 5.37,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 5.678
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 276.697,
        "saikou": 8.42,
        "heikin": 5.33,
        "boshuAvg30d": 166.8,
        "heikinAvg30d": 5.373
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 278.976,
        "saikou": 7.69,
        "heikin": 4.86,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 4.833
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 278.976,
        "saikou": 7.71,
        "heikin": 4.8,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 4.732
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 254.612,
        "saikou": 6.85,
        "heikin": 4.58,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 4.111
      }
    ]
  }
};
