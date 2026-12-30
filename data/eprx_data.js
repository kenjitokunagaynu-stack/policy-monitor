// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/30〜2026/12/29）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-30",
  "fetchedAt": "2026-12-30",
  "avgWindowLabel": "過去30日平均（2026/11/30〜2026/12/29）",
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
      "ouatsu": 1596.352,
      "saikou": 10,
      "heikin": 2.43,
      "boshuAvg30d": 1019.1,
      "heikinAvg30d": 2.311
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 998,
      "ouatsu": 1787.454,
      "saikou": 10,
      "heikin": 2.56,
      "boshuAvg30d": 1019.1,
      "heikinAvg30d": 2.432
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 998,
      "ouatsu": 1763.818,
      "saikou": 10,
      "heikin": 2.07,
      "boshuAvg30d": 1019.1,
      "heikinAvg30d": 2.234
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 997,
      "ouatsu": 1728.203,
      "saikou": 10,
      "heikin": 2.5,
      "boshuAvg30d": 1018.1,
      "heikinAvg30d": 2.384
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 992,
      "ouatsu": 1765.579,
      "saikou": 9.8,
      "heikin": 2.13,
      "boshuAvg30d": 1013.1,
      "heikinAvg30d": 2.409
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 992,
      "ouatsu": 1834.488,
      "saikou": 10,
      "heikin": 2.36,
      "boshuAvg30d": 1012.7,
      "heikinAvg30d": 2.422
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 988,
      "ouatsu": 1944.806,
      "saikou": 10,
      "heikin": 2,
      "boshuAvg30d": 1017.0,
      "heikinAvg30d": 2.563
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 990,
      "ouatsu": 1964.001,
      "saikou": 10,
      "heikin": 2.4,
      "boshuAvg30d": 1019.0,
      "heikinAvg30d": 2.576
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 991,
      "ouatsu": 1976.355,
      "saikou": 9.99,
      "heikin": 2.38,
      "boshuAvg30d": 1020.0,
      "heikinAvg30d": 2.53
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 993,
      "ouatsu": 1945.323,
      "saikou": 10,
      "heikin": 2.08,
      "boshuAvg30d": 1022.0,
      "heikinAvg30d": 2.551
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 993,
      "ouatsu": 1928.077,
      "saikou": 10,
      "heikin": 2.37,
      "boshuAvg30d": 1022.0,
      "heikinAvg30d": 2.427
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 993,
      "ouatsu": 1900.515,
      "saikou": 10,
      "heikin": 2.44,
      "boshuAvg30d": 1022.0,
      "heikinAvg30d": 2.53
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1054,
      "ouatsu": 1826.93,
      "saikou": 9.8,
      "heikin": 2.09,
      "boshuAvg30d": 1082.9,
      "heikinAvg30d": 2.453
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1077,
      "ouatsu": 1812.517,
      "saikou": 10,
      "heikin": 2.4,
      "boshuAvg30d": 1106.0,
      "heikinAvg30d": 2.778
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1097,
      "ouatsu": 1776.742,
      "saikou": 10,
      "heikin": 2.3,
      "boshuAvg30d": 1126.7,
      "heikinAvg30d": 2.974
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1111,
      "ouatsu": 1866.76,
      "saikou": 10,
      "heikin": 2.83,
      "boshuAvg30d": 1140.7,
      "heikinAvg30d": 2.957
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1111,
      "ouatsu": 1862.41,
      "saikou": 9.8,
      "heikin": 2.15,
      "boshuAvg30d": 1140.7,
      "heikinAvg30d": 2.849
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1111,
      "ouatsu": 1885.626,
      "saikou": 10,
      "heikin": 2.5,
      "boshuAvg30d": 1140.7,
      "heikinAvg30d": 2.933
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1040,
      "ouatsu": 1741.563,
      "saikou": 9.8,
      "heikin": 2.14,
      "boshuAvg30d": 1084.6,
      "heikinAvg30d": 2.774
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1045,
      "ouatsu": 1694.502,
      "saikou": 9.99,
      "heikin": 2.07,
      "boshuAvg30d": 1089.7,
      "heikinAvg30d": 2.809
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1051,
      "ouatsu": 1565.307,
      "saikou": 9.99,
      "heikin": 2.02,
      "boshuAvg30d": 1089.9,
      "heikinAvg30d": 2.795
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1052,
      "ouatsu": 1702.443,
      "saikou": 9.99,
      "heikin": 1.65,
      "boshuAvg30d": 1091.0,
      "heikinAvg30d": 2.686
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1048,
      "ouatsu": 1555.273,
      "saikou": 10,
      "heikin": 1.83,
      "boshuAvg30d": 1086.8,
      "heikinAvg30d": 2.683
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1048,
      "ouatsu": 1660.51,
      "saikou": 10,
      "heikin": 1.78,
      "boshuAvg30d": 1086.8,
      "heikinAvg30d": 2.622
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1037,
      "ouatsu": 1562.903,
      "saikou": 9.99,
      "heikin": 1.8,
      "boshuAvg30d": 1078.4,
      "heikinAvg30d": 2.342
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1037,
      "ouatsu": 1485.266,
      "saikou": 9.99,
      "heikin": 1.94,
      "boshuAvg30d": 1078.4,
      "heikinAvg30d": 2.392
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1037,
      "ouatsu": 1505.053,
      "saikou": 9.99,
      "heikin": 1.99,
      "boshuAvg30d": 1078.4,
      "heikinAvg30d": 2.566
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1031,
      "ouatsu": 1529.26,
      "saikou": 9.99,
      "heikin": 1.95,
      "boshuAvg30d": 1072.5,
      "heikinAvg30d": 2.807
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1030,
      "ouatsu": 1572.363,
      "saikou": 9.99,
      "heikin": 2.2,
      "boshuAvg30d": 1068.6,
      "heikinAvg30d": 2.799
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1026,
      "ouatsu": 1583.7,
      "saikou": 9.99,
      "heikin": 1.92,
      "boshuAvg30d": 1064.5,
      "heikinAvg30d": 2.887
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1097,
      "ouatsu": 1634.685,
      "saikou": 8.09,
      "heikin": 1.63,
      "boshuAvg30d": 1127.0,
      "heikinAvg30d": 2.947
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1098,
      "ouatsu": 1755.891,
      "saikou": 9.91,
      "heikin": 2.25,
      "boshuAvg30d": 1127.9,
      "heikinAvg30d": 3.107
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1099,
      "ouatsu": 1572.519,
      "saikou": 9.99,
      "heikin": 2.57,
      "boshuAvg30d": 1128.9,
      "heikinAvg30d": 3.286
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1095,
      "ouatsu": 1648.081,
      "saikou": 10,
      "heikin": 3.76,
      "boshuAvg30d": 1124.9,
      "heikinAvg30d": 3.532
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1093,
      "ouatsu": 1606.508,
      "saikou": 10,
      "heikin": 3.75,
      "boshuAvg30d": 1121.9,
      "heikinAvg30d": 3.37
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1088,
      "ouatsu": 1699.783,
      "saikou": 10,
      "heikin": 3.67,
      "boshuAvg30d": 1116.9,
      "heikinAvg30d": 3.399
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1084,
      "ouatsu": 1607.838,
      "saikou": 9.99,
      "heikin": 3.65,
      "boshuAvg30d": 1113.4,
      "heikinAvg30d": 3.367
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1083,
      "ouatsu": 1578.906,
      "saikou": 9.99,
      "heikin": 4.22,
      "boshuAvg30d": 1112.4,
      "heikinAvg30d": 3.386
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1084,
      "ouatsu": 1594.594,
      "saikou": 9.99,
      "heikin": 3.68,
      "boshuAvg30d": 1113.4,
      "heikinAvg30d": 3.226
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1081,
      "ouatsu": 1472.78,
      "saikou": 9.99,
      "heikin": 4.1,
      "boshuAvg30d": 1110.4,
      "heikinAvg30d": 3.171
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1078,
      "ouatsu": 1433.974,
      "saikou": 9.8,
      "heikin": 3.62,
      "boshuAvg30d": 1107.3,
      "heikinAvg30d": 3.079
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1077,
      "ouatsu": 1630.61,
      "saikou": 9.91,
      "heikin": 3.79,
      "boshuAvg30d": 1105.9,
      "heikinAvg30d": 2.895
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 987,
      "ouatsu": 1675.417,
      "saikou": 10,
      "heikin": 3.77,
      "boshuAvg30d": 1015.9,
      "heikinAvg30d": 2.775
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 988,
      "ouatsu": 1799.306,
      "saikou": 9.8,
      "heikin": 3.11,
      "boshuAvg30d": 1017.0,
      "heikinAvg30d": 2.895
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 988,
      "ouatsu": 1990.314,
      "saikou": 9.91,
      "heikin": 3.05,
      "boshuAvg30d": 1016.9,
      "heikinAvg30d": 2.899
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 979,
      "ouatsu": 2007.684,
      "saikou": 10,
      "heikin": 2.56,
      "boshuAvg30d": 1008.0,
      "heikinAvg30d": 2.508
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 969,
      "ouatsu": 1970.376,
      "saikou": 10,
      "heikin": 2.75,
      "boshuAvg30d": 998.1,
      "heikinAvg30d": 2.595
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 961,
      "ouatsu": 1838.372,
      "saikou": 9.91,
      "heikin": 2.4,
      "boshuAvg30d": 990.1,
      "heikinAvg30d": 2.379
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
        "ouatsu": 30.908,
        "saikou": 10,
        "heikin": 9.01,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 6.485
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.02,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 7.284
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 80.908,
        "saikou": 10,
        "heikin": 6.28,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 6.466
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 9.07,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 7.482
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 124.918,
        "saikou": 9.8,
        "heikin": 6.24,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 7.07
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.01,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 6.852
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 126.908,
        "saikou": 10,
        "heikin": 6.51,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 8.045
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.1,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 7.43
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.91,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 7.361
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 116.504,
        "saikou": 10,
        "heikin": 6.4,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 7.958
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.05,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 7.288
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.1,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 7.757
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 118.918,
        "saikou": 9.8,
        "heikin": 6.07,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 7.003
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.92,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 7.713
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.12,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 7.433
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.88,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 8.006
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 139.918,
        "saikou": 9.8,
        "heikin": 4.72,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 7.214
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.87,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 7.041
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 118.918,
        "saikou": 9.8,
        "heikin": 5.92,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 7.179
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 68.918,
        "saikou": 9.8,
        "heikin": 5.9,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 7.228
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 115.918,
        "saikou": 9.8,
        "heikin": 3.84,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 7.156
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 168.514,
        "saikou": 9.7,
        "heikin": 2.93,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 6.636
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 154.908,
        "saikou": 10,
        "heikin": 3.07,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 7.057
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 154.908,
        "saikou": 10,
        "heikin": 2.95,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 6.92
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 133.15,
        "saikou": 5.49,
        "heikin": 2.03,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 5.078
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 135,
        "saikou": 9.5,
        "heikin": 2.86,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 5.471
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 150.968,
        "saikou": 7.89,
        "heikin": 2.52,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 6.31
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 150.968,
        "saikou": 6.48,
        "heikin": 2.23,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.378
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 175.968,
        "saikou": 6.63,
        "heikin": 2.3,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.06
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 86.968,
        "saikou": 7.99,
        "heikin": 4.91,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.38
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 68.918,
        "saikou": 8.09,
        "heikin": 5.25,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.762
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 117.218,
        "saikou": 9.91,
        "heikin": 8.85,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.918
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 91.1,
        "saikou": 9.8,
        "heikin": 5.94,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.312
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.81,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.666
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 93.09,
        "saikou": 10,
        "heikin": 6.16,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.736
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 9.13,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.619
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 89.132,
        "saikou": 9.8,
        "heikin": 5.61,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.524
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 115.25,
        "saikou": 9.91,
        "heikin": 8.68,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.645
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 91.1,
        "saikou": 9.8,
        "heikin": 5.8,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.569
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 107.218,
        "saikou": 9.91,
        "heikin": 8.77,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.281
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 80.1,
        "saikou": 9.8,
        "heikin": 5.63,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.428
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 107.218,
        "saikou": 9.91,
        "heikin": 8.65,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.969
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 8.62,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.981
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 78.918,
        "saikou": 9.8,
        "heikin": 5.39,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 7.159
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.15,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.094
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 5.09,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.105
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.67,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 7.104
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.61,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.52
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 100.265,
        "saikou": 4.95,
        "heikin": 3.47,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 3.95
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 110.971,
        "saikou": 5.26,
        "heikin": 3.12,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 4.177
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 102.065,
        "saikou": 5.06,
        "heikin": 2.92,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 4.571
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 116.707,
        "saikou": 5.26,
        "heikin": 3.02,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 4.371
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 114.702,
        "saikou": 5.06,
        "heikin": 2.89,
        "boshuAvg30d": 110.6,
        "heikinAvg30d": 4.067
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 107.98,
        "saikou": 4.81,
        "heikin": 2.77,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 4.204
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 118.65,
        "saikou": 4.68,
        "heikin": 2.67,
        "boshuAvg30d": 119.1,
        "heikinAvg30d": 4.034
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 118.65,
        "saikou": 4.75,
        "heikin": 2.7,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 3.86
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 118.65,
        "saikou": 4.67,
        "heikin": 2.64,
        "boshuAvg30d": 119.1,
        "heikinAvg30d": 3.876
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 118.65,
        "saikou": 4.67,
        "heikin": 2.73,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 4.217
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 118.65,
        "saikou": 4.49,
        "heikin": 2.62,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 3.977
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 117,
        "saikou": 4.41,
        "heikin": 2.49,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 3.647
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 106.18,
        "saikou": 3.96,
        "heikin": 2.14,
        "boshuAvg30d": 126.2,
        "heikinAvg30d": 3.571
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 120,
        "saikou": 3.38,
        "heikin": 1.88,
        "boshuAvg30d": 129.2,
        "heikinAvg30d": 3.622
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 120,
        "saikou": 3.28,
        "heikin": 1.79,
        "boshuAvg30d": 132.2,
        "heikinAvg30d": 3.686
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 114.652,
        "saikou": 4.39,
        "heikin": 2.33,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 3.858
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 118.65,
        "saikou": 4.59,
        "heikin": 2.43,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 3.698
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 118.686,
        "saikou": 5.76,
        "heikin": 2.94,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 3.924
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 132.682,
        "saikou": 3.76,
        "heikin": 2.32,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 3.769
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 132.682,
        "saikou": 5.34,
        "heikin": 2.85,
        "boshuAvg30d": 70.6,
        "heikinAvg30d": 3.901
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 122.012,
        "saikou": 6.53,
        "heikin": 3.27,
        "boshuAvg30d": 66.8,
        "heikinAvg30d": 4.067
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 86.276,
        "saikou": 6.62,
        "heikin": 3.89,
        "boshuAvg30d": 67.8,
        "heikinAvg30d": 4.14
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 73.08,
        "saikou": 8.42,
        "heikin": 5.48,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 4.271
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 78.921,
        "saikou": 7.11,
        "heikin": 4.65,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 4.497
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 73.528,
        "saikou": 8.28,
        "heikin": 5.63,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 4.91
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 71.598,
        "saikou": 7.53,
        "heikin": 5.29,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 4.743
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 75.048,
        "saikou": 6.54,
        "heikin": 4.44,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 4.49
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 84.526,
        "saikou": 6.64,
        "heikin": 4.49,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 4.474
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 95.314,
        "saikou": 6.55,
        "heikin": 3.73,
        "boshuAvg30d": 64.7,
        "heikinAvg30d": 4.523
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 127.052,
        "saikou": 6.52,
        "heikin": 4.76,
        "boshuAvg30d": 62.8,
        "heikinAvg30d": 3.87
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 120.682,
        "saikou": 5.95,
        "heikin": 3.42,
        "boshuAvg30d": 136.1,
        "heikinAvg30d": 3.462
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 120.682,
        "saikou": 5.52,
        "heikin": 2.86,
        "boshuAvg30d": 136.1,
        "heikinAvg30d": 3.452
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 120.682,
        "saikou": 4.79,
        "heikin": 2.63,
        "boshuAvg30d": 136.1,
        "heikinAvg30d": 3.149
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 88.944,
        "saikou": 3.42,
        "heikin": 1.96,
        "boshuAvg30d": 135.1,
        "heikinAvg30d": 3.205
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 54.274,
        "saikou": 5.07,
        "heikin": 2.05,
        "boshuAvg30d": 134.1,
        "heikinAvg30d": 3.237
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 39.669,
        "saikou": 2.84,
        "heikin": 1.69,
        "boshuAvg30d": 132.1,
        "heikinAvg30d": 2.926
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 35.987,
        "saikou": 1.75,
        "heikin": 1.67,
        "boshuAvg30d": 131.2,
        "heikinAvg30d": 3.176
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 35.987,
        "saikou": 1.81,
        "heikin": 1.72,
        "boshuAvg30d": 131.2,
        "heikinAvg30d": 3.171
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 34.657,
        "saikou": 3.35,
        "heikin": 1.83,
        "boshuAvg30d": 131.2,
        "heikinAvg30d": 3.111
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 27.197,
        "saikou": 2.1,
        "heikin": 1.65,
        "boshuAvg30d": 131.1,
        "heikinAvg30d": 3.301
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 61.2,
        "saikou": 2.6,
        "heikin": 1.67,
        "boshuAvg30d": 130.2,
        "heikinAvg30d": 3.119
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 65.198,
        "saikou": 1.51,
        "heikin": 1.35,
        "boshuAvg30d": 131.1,
        "heikinAvg30d": 3.085
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 48.615,
        "saikou": 0.3,
        "heikin": 0.3,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 2.452
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 50.58,
        "saikou": 0.38,
        "heikin": 0.35,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 3.228
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 75.275,
        "saikou": 2.03,
        "heikin": 0.95,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 2.921
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 101.323,
        "saikou": 2.21,
        "heikin": 1.46,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 3.492
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 113.323,
        "saikou": 2.21,
        "heikin": 1.59,
        "boshuAvg30d": 39.2,
        "heikinAvg30d": 3.745
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 117.153,
        "saikou": 3.32,
        "heikin": 2.11,
        "boshuAvg30d": 39.1,
        "heikinAvg30d": 4.414
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 146,
        "ouatsu": 435.78,
        "saikou": 2.29,
        "heikin": 0.95,
        "boshuAvg30d": 156.4,
        "heikinAvg30d": 0.786
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 146,
        "ouatsu": 425.917,
        "saikou": 2.05,
        "heikin": 1.08,
        "boshuAvg30d": 156.4,
        "heikinAvg30d": 0.753
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 146,
        "ouatsu": 445.329,
        "saikou": 2.02,
        "heikin": 1.01,
        "boshuAvg30d": 156.4,
        "heikinAvg30d": 0.702
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 145,
        "ouatsu": 428.973,
        "saikou": 1.94,
        "heikin": 1.03,
        "boshuAvg30d": 155.4,
        "heikinAvg30d": 0.746
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 144,
        "ouatsu": 446.619,
        "saikou": 1.78,
        "heikin": 0.89,
        "boshuAvg30d": 154.4,
        "heikinAvg30d": 0.701
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 143,
        "ouatsu": 446.619,
        "saikou": 2.03,
        "heikin": 0.96,
        "boshuAvg30d": 153.0,
        "heikinAvg30d": 0.709
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 141,
        "ouatsu": 453.987,
        "saikou": 1.94,
        "heikin": 0.9,
        "boshuAvg30d": 150.7,
        "heikinAvg30d": 0.649
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 143,
        "ouatsu": 462.406,
        "saikou": 1.82,
        "heikin": 0.84,
        "boshuAvg30d": 152.7,
        "heikinAvg30d": 0.716
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 143,
        "ouatsu": 452.48,
        "saikou": 1.57,
        "heikin": 0.73,
        "boshuAvg30d": 152.7,
        "heikinAvg30d": 0.702
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 144,
        "ouatsu": 460.019,
        "saikou": 1.41,
        "heikin": 0.66,
        "boshuAvg30d": 153.7,
        "heikinAvg30d": 0.645
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 144,
        "ouatsu": 414.226,
        "saikou": 1.38,
        "heikin": 0.68,
        "boshuAvg30d": 153.7,
        "heikinAvg30d": 0.62
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 144,
        "ouatsu": 426.086,
        "saikou": 1.38,
        "heikin": 0.69,
        "boshuAvg30d": 153.7,
        "heikinAvg30d": 0.689
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 367.768,
        "saikou": 2.3,
        "heikin": 1.04,
        "boshuAvg30d": 174.6,
        "heikinAvg30d": 0.887
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 173,
        "ouatsu": 323.28,
        "saikou": 3.03,
        "heikin": 0.96,
        "boshuAvg30d": 182.6,
        "heikinAvg30d": 1.257
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 178,
        "ouatsu": 323.376,
        "saikou": 2.04,
        "heikin": 1.34,
        "boshuAvg30d": 188.3,
        "heikinAvg30d": 1.415
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 182,
        "ouatsu": 355.11,
        "saikou": 2.49,
        "heikin": 1.57,
        "boshuAvg30d": 192.3,
        "heikinAvg30d": 1.505
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 182,
        "ouatsu": 388.26,
        "saikou": 3.08,
        "heikin": 1.47,
        "boshuAvg30d": 192.3,
        "heikinAvg30d": 1.143
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 182,
        "ouatsu": 414.952,
        "saikou": 2.38,
        "heikin": 1.15,
        "boshuAvg30d": 192.3,
        "heikinAvg30d": 1.286
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 173,
        "ouatsu": 356.451,
        "saikou": 4.56,
        "heikin": 1.29,
        "boshuAvg30d": 183.8,
        "heikinAvg30d": 1.257
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 426.754,
        "saikou": 2.03,
        "heikin": 0.95,
        "boshuAvg30d": 184.0,
        "heikinAvg30d": 1.299
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 173,
        "ouatsu": 402.989,
        "saikou": 3.48,
        "heikin": 0.68,
        "boshuAvg30d": 184.0,
        "heikinAvg30d": 1.216
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 172,
        "ouatsu": 374.105,
        "saikou": 1.91,
        "heikin": 0.51,
        "boshuAvg30d": 183.0,
        "heikinAvg30d": 1.238
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 168,
        "ouatsu": 360.919,
        "saikou": 5.47,
        "heikin": 0.87,
        "boshuAvg30d": 178.9,
        "heikinAvg30d": 1.278
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 169,
        "ouatsu": 388.626,
        "saikou": 3.9,
        "heikin": 0.61,
        "boshuAvg30d": 179.9,
        "heikinAvg30d": 1.325
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 169,
        "ouatsu": 320.576,
        "saikou": 4.13,
        "heikin": 0.73,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 1.051
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 169,
        "ouatsu": 337.239,
        "saikou": 4.58,
        "heikin": 0.76,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 0.993
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 169,
        "ouatsu": 349.825,
        "saikou": 1.77,
        "heikin": 0.89,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 1.189
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 168,
        "ouatsu": 361.433,
        "saikou": 4.04,
        "heikin": 0.71,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 1.37
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 168,
        "ouatsu": 353.837,
        "saikou": 5.01,
        "heikin": 2.36,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 1.123
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 168,
        "ouatsu": 340.798,
        "saikou": 5.24,
        "heikin": 0.83,
        "boshuAvg30d": 178.8,
        "heikinAvg30d": 1.279
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 167,
        "ouatsu": 429.014,
        "saikou": 1.68,
        "heikin": 1.01,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.109
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 167,
        "ouatsu": 446.899,
        "saikou": 2.38,
        "heikin": 1.18,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.118
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 167,
        "ouatsu": 434.904,
        "saikou": 2.37,
        "heikin": 1.08,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.133
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 534.18,
        "saikou": 4.22,
        "heikin": 1.99,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.419
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 555.895,
        "saikou": 6.4,
        "heikin": 2.04,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 1.401
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 167,
        "ouatsu": 545.939,
        "saikou": 3.24,
        "heikin": 1.64,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 1.257
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 167,
        "ouatsu": 558.193,
        "saikou": 2.04,
        "heikin": 1.25,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 1.149
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 167,
        "ouatsu": 566.376,
        "saikou": 2.03,
        "heikin": 1.22,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 1.128
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 167,
        "ouatsu": 593.384,
        "saikou": 2.04,
        "heikin": 1.21,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 1.089
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 166,
        "ouatsu": 454.738,
        "saikou": 3.39,
        "heikin": 1.52,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 0.924
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 166,
        "ouatsu": 367.242,
        "saikou": 2.87,
        "heikin": 1.66,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 0.904
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 166,
        "ouatsu": 505.319,
        "saikou": 2.87,
        "heikin": 1.45,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 0.754
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 448.651,
        "saikou": 3.01,
        "heikin": 1.48,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 0.661
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 165,
        "ouatsu": 558.149,
        "saikou": 1.98,
        "heikin": 1.09,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 1.147
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 165,
        "ouatsu": 567.944,
        "saikou": 2,
        "heikin": 1.04,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 1.069
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 163,
        "ouatsu": 572.273,
        "saikou": 1.99,
        "heikin": 1.01,
        "boshuAvg30d": 172.8,
        "heikinAvg30d": 0.831
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 161,
        "ouatsu": 572.363,
        "saikou": 1.97,
        "heikin": 0.98,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 0.902
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 160,
        "ouatsu": 542.256,
        "saikou": 1.22,
        "heikin": 0.84,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 0.833
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 261.607,
        "saikou": 2.65,
        "heikin": 1.63,
        "boshuAvg30d": 59.6,
        "heikinAvg30d": 1.68
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 295.165,
        "saikou": 9.35,
        "heikin": 1.7,
        "boshuAvg30d": 59.6,
        "heikinAvg30d": 1.559
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 295.165,
        "saikou": 3.51,
        "heikin": 1.52,
        "boshuAvg30d": 59.6,
        "heikinAvg30d": 1.626
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 295.087,
        "saikou": 3.55,
        "heikin": 1.53,
        "boshuAvg30d": 59.6,
        "heikinAvg30d": 1.512
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 282.75,
        "saikou": 9.35,
        "heikin": 1.57,
        "boshuAvg30d": 58.6,
        "heikinAvg30d": 1.576
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 299.262,
        "saikou": 2.82,
        "heikin": 1.08,
        "boshuAvg30d": 58.6,
        "heikinAvg30d": 1.516
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 354.413,
        "saikou": 2.9,
        "heikin": 0.86,
        "boshuAvg30d": 56.6,
        "heikinAvg30d": 1.429
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 358.41,
        "saikou": 1.64,
        "heikin": 0.62,
        "boshuAvg30d": 56.6,
        "heikinAvg30d": 1.465
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 352.444,
        "saikou": 2.45,
        "heikin": 0.7,
        "boshuAvg30d": 56.6,
        "heikinAvg30d": 1.369
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 344.467,
        "saikou": 2.72,
        "heikin": 1.19,
        "boshuAvg30d": 56.6,
        "heikinAvg30d": 1.373
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 326.376,
        "saikou": 1.34,
        "heikin": 0.59,
        "boshuAvg30d": 56.6,
        "heikinAvg30d": 1.224
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 296.569,
        "saikou": 3.49,
        "heikin": 1.04,
        "boshuAvg30d": 56.6,
        "heikinAvg30d": 1.176
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 347.26,
        "saikou": 3.73,
        "heikin": 1.43,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 1.494
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 334.358,
        "saikou": 3.58,
        "heikin": 1.38,
        "boshuAvg30d": 70.6,
        "heikinAvg30d": 1.825
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 342.39,
        "saikou": 2.8,
        "heikin": 1.45,
        "boshuAvg30d": 73.6,
        "heikinAvg30d": 2.201
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 361.107,
        "saikou": 2.45,
        "heikin": 1.19,
        "boshuAvg30d": 75.6,
        "heikinAvg30d": 1.95
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 330.878,
        "saikou": 2.45,
        "heikin": 1.11,
        "boshuAvg30d": 75.6,
        "heikinAvg30d": 2.009
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 289.632,
        "saikou": 2.84,
        "heikin": 1.94,
        "boshuAvg30d": 75.6,
        "heikinAvg30d": 2.212
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 252,
        "saikou": 9.35,
        "heikin": 2.33,
        "boshuAvg30d": 80.6,
        "heikinAvg30d": 2.128
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 252,
        "saikou": 9.45,
        "heikin": 3.33,
        "boshuAvg30d": 80.6,
        "heikinAvg30d": 2.647
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 198.934,
        "saikou": 9.35,
        "heikin": 3.14,
        "boshuAvg30d": 81.6,
        "heikinAvg30d": 2.971
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 159.08,
        "saikou": 9.35,
        "heikin": 2.45,
        "boshuAvg30d": 80.6,
        "heikinAvg30d": 3.036
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 149.184,
        "saikou": 9.35,
        "heikin": 2.39,
        "boshuAvg30d": 80.6,
        "heikinAvg30d": 2.808
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 149.281,
        "saikou": 9.35,
        "heikin": 2.36,
        "boshuAvg30d": 79.6,
        "heikinAvg30d": 2.751
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 152.793,
        "saikou": 9.35,
        "heikin": 2.3,
        "boshuAvg30d": 75.6,
        "heikinAvg30d": 2.633
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 164.624,
        "saikou": 9.35,
        "heikin": 2.16,
        "boshuAvg30d": 75.6,
        "heikinAvg30d": 2.674
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 176.528,
        "saikou": 9.35,
        "heikin": 1.99,
        "boshuAvg30d": 75.6,
        "heikinAvg30d": 2.279
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 160.772,
        "saikou": 9.35,
        "heikin": 1.97,
        "boshuAvg30d": 74.6,
        "heikinAvg30d": 2.349
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 162.982,
        "saikou": 9.35,
        "heikin": 1.96,
        "boshuAvg30d": 74.6,
        "heikinAvg30d": 2.399
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 166.366,
        "saikou": 9.35,
        "heikin": 1.91,
        "boshuAvg30d": 74.6,
        "heikinAvg30d": 2.447
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 177.881,
        "saikou": 3.35,
        "heikin": 1.39,
        "boshuAvg30d": 73.6,
        "heikinAvg30d": 2.478
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 221.536,
        "saikou": 5.15,
        "heikin": 2.41,
        "boshuAvg30d": 73.6,
        "heikinAvg30d": 2.48
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 153.466,
        "saikou": 9.35,
        "heikin": 3.27,
        "boshuAvg30d": 73.6,
        "heikinAvg30d": 2.622
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 135.324,
        "saikou": 9.35,
        "heikin": 3.35,
        "boshuAvg30d": 72.6,
        "heikinAvg30d": 2.905
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 145.277,
        "saikou": 9.35,
        "heikin": 3.49,
        "boshuAvg30d": 72.6,
        "heikinAvg30d": 2.784
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 192.847,
        "saikou": 6.31,
        "heikin": 2.96,
        "boshuAvg30d": 72.6,
        "heikinAvg30d": 2.441
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 176.557,
        "saikou": 9.35,
        "heikin": 3.19,
        "boshuAvg30d": 71.5,
        "heikinAvg30d": 2.748
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 166.784,
        "saikou": 9.35,
        "heikin": 3.53,
        "boshuAvg30d": 70.6,
        "heikinAvg30d": 2.722
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 169.102,
        "saikou": 5.56,
        "heikin": 2.47,
        "boshuAvg30d": 71.5,
        "heikinAvg30d": 2.048
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 172.999,
        "saikou": 9.35,
        "heikin": 2.65,
        "boshuAvg30d": 71.5,
        "heikinAvg30d": 2.079
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 174.997,
        "saikou": 9.35,
        "heikin": 2.87,
        "boshuAvg30d": 71.5,
        "heikinAvg30d": 1.96
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 174.988,
        "saikou": 9.35,
        "heikin": 2.65,
        "boshuAvg30d": 71.5,
        "heikinAvg30d": 1.797
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 187.389,
        "saikou": 2.14,
        "heikin": 0.66,
        "boshuAvg30d": 72.6,
        "heikinAvg30d": 1.671
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 153.396,
        "saikou": 2.47,
        "heikin": 0.67,
        "boshuAvg30d": 72.6,
        "heikinAvg30d": 1.761
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 220.106,
        "saikou": 3.37,
        "heikin": 1.66,
        "boshuAvg30d": 72.6,
        "heikinAvg30d": 1.934
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 237.637,
        "saikou": 3.47,
        "heikin": 1.81,
        "boshuAvg30d": 71.5,
        "heikinAvg30d": 1.695
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 218.28,
        "saikou": 3.41,
        "heikin": 1.78,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 1.74
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 230.689,
        "saikou": 2.77,
        "heikin": 1.59,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 1.667
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 2.25,
        "heikin": 2.25,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.816
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 1.998,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.762
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.445
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 6.65,
        "heikin": 6.65,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 2.811
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.996,
        "saikou": 6.7,
        "heikin": 6.7,
        "boshuAvg30d": 59.0,
        "heikinAvg30d": 3.359
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 4.034
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.35,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 4.065
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 4.659
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 3.711
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 6.47,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 3.202
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 3.224
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 3.28
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 3.299
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 3.73
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.47,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 3.874
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.502
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 0.2,
        "heikin": 0.2,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 3.559
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 6,
        "heikin": 5.75,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.872
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.624
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 6.7,
        "heikin": 6.7,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 3.853
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.87,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.187
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.12,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.404
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.45,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 4.795
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.97,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 3.946
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.97,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 2.647
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.37,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 3.223
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.6,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.267
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.072
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.728
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 7.92,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.744
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.1,
        "heikinAvg30d": 5.566
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.799
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.32,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.106
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.87,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.16
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.07,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.155
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.57,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 4.926
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.142
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.57,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.589
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 7.22,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.715
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.32,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 5.876
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 6.98,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 5.552
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 8,
        "heikin": 7.55,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 4.623
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 4.597
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 3.775
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 6.18,
        "boshuAvg30d": 66.0,
        "heikinAvg30d": 4.42
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 3.646
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 6.13,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 3.543
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 2.037
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 117.727,
        "saikou": 2.01,
        "heikin": 1.95,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 2.414
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 172.286,
        "saikou": 6.7,
        "heikin": 1.73,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 2.598
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 189.061,
        "saikou": 4.17,
        "heikin": 1.5,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 2.82
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 176.056,
        "saikou": 4.96,
        "heikin": 1.79,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 2.672
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 174.206,
        "saikou": 6.7,
        "heikin": 1.93,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 2.848
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 174.206,
        "saikou": 4.83,
        "heikin": 1.66,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 3.44
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 186.139,
        "saikou": 2.11,
        "heikin": 1.47,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 3.333
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 187.989,
        "saikou": 2.01,
        "heikin": 1.47,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 3.409
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 202.934,
        "saikou": 2.5,
        "heikin": 1.32,
        "boshuAvg30d": 267.5,
        "heikinAvg30d": 3.161
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 204.874,
        "saikou": 2.6,
        "heikin": 1.38,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 2.732
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 200.988,
        "saikou": 2.01,
        "heikin": 1.23,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 2.461
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 200.988,
        "saikou": 4.68,
        "heikin": 1.56,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 2.488
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 188.246,
        "saikou": 2.99,
        "heikin": 1.41,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 2.579
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 189.929,
        "saikou": 2.6,
        "heikin": 1.51,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 2.992
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 179.246,
        "saikou": 3.96,
        "heikin": 1.62,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 3.002
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 189.929,
        "saikou": 2.01,
        "heikin": 1.42,
        "boshuAvg30d": 289.5,
        "heikinAvg30d": 2.919
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 180.929,
        "saikou": 3.97,
        "heikin": 1.77,
        "boshuAvg30d": 289.5,
        "heikinAvg30d": 3.045
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 189.929,
        "saikou": 6.7,
        "heikin": 2.65,
        "boshuAvg30d": 289.5,
        "heikinAvg30d": 3.781
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 191.293,
        "saikou": 7.4,
        "heikin": 3.27,
        "boshuAvg30d": 291.5,
        "heikinAvg30d": 3.403
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 189.929,
        "saikou": 9.99,
        "heikin": 3.57,
        "boshuAvg30d": 291.5,
        "heikinAvg30d": 3.589
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 187.944,
        "saikou": 9.99,
        "heikin": 3.98,
        "boshuAvg30d": 291.5,
        "heikinAvg30d": 3.886
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 200.891,
        "saikou": 9.99,
        "heikin": 3.38,
        "boshuAvg30d": 290.5,
        "heikinAvg30d": 3.673
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 180.929,
        "saikou": 9.99,
        "heikin": 4.13,
        "boshuAvg30d": 289.5,
        "heikinAvg30d": 3.757
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 180.929,
        "saikou": 9.99,
        "heikin": 4.09,
        "boshuAvg30d": 289.5,
        "heikinAvg30d": 3.273
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 204.874,
        "saikou": 7.96,
        "heikin": 3.43,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 3.052
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 180.929,
        "saikou": 7.96,
        "heikin": 3.88,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 3.255
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 180.929,
        "saikou": 9.99,
        "heikin": 4.24,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 3.939
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 180.929,
        "saikou": 9.99,
        "heikin": 4.14,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 5.05
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 228.819,
        "saikou": 9.99,
        "heikin": 3.35,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 4.93
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 228.819,
        "saikou": 9.99,
        "heikin": 3.29,
        "boshuAvg30d": 288.5,
        "heikinAvg30d": 4.811
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 228.819,
        "saikou": 4.45,
        "heikin": 1.11,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 4.585
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 227.136,
        "saikou": 5.28,
        "heikin": 1.55,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 4.504
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 137.368,
        "saikou": 9.99,
        "heikin": 5.02,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 4.016
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 137.368,
        "saikou": 9.99,
        "heikin": 4.72,
        "boshuAvg30d": 287.5,
        "heikinAvg30d": 4.187
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 9.99,
        "heikin": 4.97,
        "boshuAvg30d": 286.5,
        "heikinAvg30d": 4.386
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 224.482,
        "saikou": 5.58,
        "heikin": 2.07,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 4.564
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 193.868,
        "saikou": 9.99,
        "heikin": 3.34,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 4.974
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 135.408,
        "saikou": 9.99,
        "heikin": 5,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 5.286
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.3,
        "boshuAvg30d": 285.5,
        "heikinAvg30d": 5.324
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.52,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 5.59
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 135.383,
        "saikou": 6.7,
        "heikin": 3.74,
        "boshuAvg30d": 284.4,
        "heikinAvg30d": 5.052
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 135.383,
        "saikou": 6.7,
        "heikin": 4.02,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 3.562
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 224.482,
        "saikou": 5.58,
        "heikin": 3.9,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 3.261
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 296.308,
        "saikou": 4.92,
        "heikin": 3.38,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 3.337
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 296.308,
        "saikou": 5.08,
        "heikin": 3.68,
        "boshuAvg30d": 284.5,
        "heikinAvg30d": 3.387
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 294.625,
        "saikou": 3.86,
        "heikin": 3.19,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 3.02
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 204.874,
        "saikou": 5.58,
        "heikin": 2.11,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 2.567
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 135.37,
        "saikou": 6.7,
        "heikin": 2.93,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 2.576
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 163.807,
        "saikou": 5.57,
        "heikin": 3.99,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.768
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 163.727,
        "saikou": 2.29,
        "heikin": 2.04,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.687
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 167.358,
        "saikou": 2.29,
        "heikin": 2.04,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.56
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 169.276,
        "saikou": 2.29,
        "heikin": 2.04,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.57
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 169.429,
        "saikou": 2.29,
        "heikin": 2.02,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.603
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 169.244,
        "saikou": 2.29,
        "heikin": 1.98,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.855
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 190.196,
        "saikou": 2.29,
        "heikin": 1.99,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 1.8
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 187.196,
        "saikou": 2.29,
        "heikin": 2.07,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 1.998
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 187.196,
        "saikou": 2.29,
        "heikin": 2.07,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.001
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 187.196,
        "saikou": 2.29,
        "heikin": 2.08,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.173
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 187.196,
        "saikou": 2.29,
        "heikin": 2.08,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.358
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 187.196,
        "saikou": 2.29,
        "heikin": 2.08,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.317
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 184.326,
        "saikou": 2.29,
        "heikin": 2.09,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.285
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 184.326,
        "saikou": 2.29,
        "heikin": 2.1,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 2.289
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 184.326,
        "saikou": 3.9,
        "heikin": 2.21,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 2.699
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 184.326,
        "saikou": 6.91,
        "heikin": 4.85,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.684
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 184.326,
        "saikou": 2.29,
        "heikin": 2.1,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.899
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 209.78,
        "saikou": 2.29,
        "heikin": 1.68,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.599
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 209.78,
        "saikou": 2.29,
        "heikin": 1.47,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.212
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 209.78,
        "saikou": 0.87,
        "heikin": 0.76,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.071
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 207.88,
        "saikou": 1.93,
        "heikin": 0.92,
        "boshuAvg30d": 122.8,
        "heikinAvg30d": 2.015
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 283.731,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 1.895
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 198.177,
        "saikou": 1.95,
        "heikin": 0.59,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 1.924
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 262.081,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 123.8,
        "heikinAvg30d": 1.75
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 242.027,
        "saikou": 0.55,
        "heikin": 0.53,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 1.509
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 159.959,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 1.497
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 159.959,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 1.65
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 161.012,
        "saikou": 1.18,
        "heikin": 0.4,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 1.827
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 152.307,
        "saikou": 1.38,
        "heikin": 0.43,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 1.923
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 216.481,
        "saikou": 0.86,
        "heikin": 0.7,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.029
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 174.185,
        "saikou": 3.5,
        "heikin": 2.7,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 2.418
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 190.197,
        "saikou": 3.9,
        "heikin": 1.58,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 2.739
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 199.809,
        "saikou": 3.01,
        "heikin": 1.38,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.032
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 177.931,
        "saikou": 5.47,
        "heikin": 4.07,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.323
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 177.931,
        "saikou": 7.07,
        "heikin": 4.96,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.288
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 162.058,
        "saikou": 7.9,
        "heikin": 6.26,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.303
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 162.938,
        "saikou": 7.93,
        "heikin": 6.66,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.427
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 162.938,
        "saikou": 8.42,
        "heikin": 6.56,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.249
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 162.938,
        "saikou": 8.41,
        "heikin": 6.71,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.273
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 164.928,
        "saikou": 8.06,
        "heikin": 6.05,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.091
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 186.806,
        "saikou": 8.06,
        "heikin": 5.54,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.12
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 186.806,
        "saikou": 7.94,
        "heikin": 5.43,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 2.845
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 186.806,
        "saikou": 7.93,
        "heikin": 5.38,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.472
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 186.806,
        "saikou": 7.51,
        "heikin": 4.99,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.235
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 184.906,
        "saikou": 7,
        "heikin": 2.5,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.344
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 184.906,
        "saikou": 6.92,
        "heikin": 2.47,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 2.028
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 212.26,
        "saikou": 7,
        "heikin": 2.1,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 2.077
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 212.26,
        "saikou": 3.9,
        "heikin": 1.62,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 1.779
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 224.343,
        "saikou": 1.07,
        "heikin": 0.57,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.823
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 204.343,
        "saikou": 1.6,
        "heikin": 1.51,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.693
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 206.343,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.663
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 207.326,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.676
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 227.326,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.742
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 215.326,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.813
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 210.326,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.835
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 199.783,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.865
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 211.326,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.896
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 211.326,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.899
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 224.326,
        "saikou": 1.07,
        "heikin": 0.53,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.895
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 212.326,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.909
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 213.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 44.9,
        "heikinAvg30d": 1.044
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 213.326,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 1.056
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 213.326,
        "saikou": 1.6,
        "heikin": 0.67,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 1.1
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 208.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 1.096
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 221.326,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 1.175
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 213.326,
        "saikou": 1.6,
        "heikin": 0.94,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 1.116
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.81,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 1.158
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.16,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 1.178
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 167.326,
        "saikou": 1.74,
        "heikin": 1.22,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 1.079
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.25,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 1.11
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 211.343,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 1.113
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 211.343,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 1.099
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 211.343,
        "saikou": 1.6,
        "heikin": 0.85,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 1.096
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 211.343,
        "saikou": 1.6,
        "heikin": 0.85,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 1.096
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 1.068
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 1.054
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 1.17,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 1.119
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 1.17,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 1.112
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 179.326,
        "saikou": 1.7,
        "heikin": 0.83,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 1.224
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 178.326,
        "saikou": 1.7,
        "heikin": 0.83,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 1.181
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 183.326,
        "saikou": 1.7,
        "heikin": 1.49,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 1.347
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 169.326,
        "saikou": 1.6,
        "heikin": 1.06,
        "boshuAvg30d": 44.9,
        "heikinAvg30d": 1.548
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 172.326,
        "saikou": 1.6,
        "heikin": 1.15,
        "boshuAvg30d": 44.9,
        "heikinAvg30d": 1.499
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 170.343,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 1.505
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 158.343,
        "saikou": 1.6,
        "heikin": 1.34,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 1.679
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 158.343,
        "saikou": 1.6,
        "heikin": 1.34,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 1.564
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 158.343,
        "saikou": 1.6,
        "heikin": 1.34,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 1.396
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 166.343,
        "saikou": 1.6,
        "heikin": 1.46,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 1.395
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 157.343,
        "saikou": 1.6,
        "heikin": 1.29,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 1.349
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 177.343,
        "saikou": 1.6,
        "heikin": 1.43,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 1.416
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 211.343,
        "saikou": 1.6,
        "heikin": 0.57,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 1.124
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 206.343,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 0.994
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 207.326,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 0.912
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 211.326,
        "saikou": 1.07,
        "heikin": 0.5,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 0.804
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 221.326,
        "saikou": 1.07,
        "heikin": 0.5,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 0.847
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 227.326,
        "saikou": 1.07,
        "heikin": 0.57,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 0.863
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 257.919,
        "saikou": 5.3,
        "heikin": 2.99,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 4.249
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 263.839,
        "saikou": 5.24,
        "heikin": 3.28,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 3.92
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 273.593,
        "saikou": 5.37,
        "heikin": 3.38,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 3.84
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 221.574,
        "saikou": 5.3,
        "heikin": 3.3,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 3.828
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 221.633,
        "saikou": 5.37,
        "heikin": 3.34,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 3.953
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 268.647,
        "saikou": 5.73,
        "heikin": 3.19,
        "boshuAvg30d": 161.2,
        "heikinAvg30d": 4.125
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 300.191,
        "saikou": 5.66,
        "heikin": 3.21,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 3.965
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 296.363,
        "saikou": 5.88,
        "heikin": 3.35,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 4.117
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 300.111,
        "saikou": 5.89,
        "heikin": 3.46,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 4.131
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 298.291,
        "saikou": 5.89,
        "heikin": 3.42,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 4.204
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 303.111,
        "saikou": 6.11,
        "heikin": 3.58,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 4.331
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 307.146,
        "saikou": 6.22,
        "heikin": 3.66,
        "boshuAvg30d": 162.2,
        "heikinAvg30d": 4.436
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 296.91,
        "saikou": 6.51,
        "heikin": 3.91,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 4.764
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 294.094,
        "saikou": 6.71,
        "heikin": 3.8,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 4.92
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 289.174,
        "saikou": 7.32,
        "heikin": 4.41,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 5.167
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 300.106,
        "saikou": 6.52,
        "heikin": 3.84,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 5.112
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 294.127,
        "saikou": 6.56,
        "heikin": 3.87,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 5.075
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 296.117,
        "saikou": 5.07,
        "heikin": 3.16,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 5.23
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 297.117,
        "saikou": 3.59,
        "heikin": 2.25,
        "boshuAvg30d": 172.2,
        "heikinAvg30d": 4.877
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 231.117,
        "saikou": 1.06,
        "heikin": 0.72,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 4.427
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 158.308,
        "saikou": 1.64,
        "heikin": 1.32,
        "boshuAvg30d": 174.2,
        "heikinAvg30d": 4.36
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 246.524,
        "saikou": 1,
        "heikin": 0.98,
        "boshuAvg30d": 175.2,
        "heikinAvg30d": 3.892
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 222.737,
        "saikou": 1.39,
        "heikin": 0.61,
        "boshuAvg30d": 175.2,
        "heikinAvg30d": 3.666
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 230.425,
        "saikou": 1.52,
        "heikin": 1.5,
        "boshuAvg30d": 175.2,
        "heikinAvg30d": 3.485
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 220.616,
        "saikou": 1.65,
        "heikin": 1.59,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 3.537
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 220.578,
        "saikou": 1.65,
        "heikin": 1.52,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 3.47
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 228.474,
        "saikou": 1.8,
        "heikin": 1.6,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 3.854
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 246.298,
        "saikou": 1.83,
        "heikin": 1.62,
        "boshuAvg30d": 174.1,
        "heikinAvg30d": 4.387
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 242.814,
        "saikou": 1.48,
        "heikin": 1.26,
        "boshuAvg30d": 174.1,
        "heikinAvg30d": 4.435
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 256.894,
        "saikou": 1.52,
        "heikin": 1.13,
        "boshuAvg30d": 172.1,
        "heikinAvg30d": 4.721
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 251.864,
        "saikou": 1.49,
        "heikin": 1.15,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 5.314
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 249.901,
        "saikou": 4.42,
        "heikin": 2.93,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 5.694
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 247.868,
        "saikou": 5.24,
        "heikin": 3.51,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 5.812
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 281.804,
        "saikou": 7.5,
        "heikin": 5.18,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 6.211
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 266.351,
        "saikou": 7.87,
        "heikin": 5.22,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 5.95
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 241.241,
        "saikou": 8.27,
        "heikin": 5.59,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 5.806
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 228.824,
        "saikou": 8.28,
        "heikin": 5.57,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 5.878
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 233.824,
        "saikou": 8.38,
        "heikin": 5.67,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 6.001
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 243.706,
        "saikou": 8.42,
        "heikin": 5.64,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 5.987
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 237.993,
        "saikou": 8.76,
        "heikin": 5.82,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 5.801
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 266.907,
        "saikou": 8.68,
        "heikin": 5.75,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 5.678
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 274.359,
        "saikou": 8.42,
        "heikin": 5.61,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 5.559
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 254.927,
        "saikou": 8.27,
        "heikin": 5.42,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 5.561
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 264.81,
        "saikou": 8.23,
        "heikin": 5.16,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 5.425
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 287.235,
        "saikou": 7.75,
        "heikin": 4.6,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 5.396
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 280.69,
        "saikou": 7.47,
        "heikin": 4.46,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 4.837
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 274.746,
        "saikou": 7.5,
        "heikin": 4.57,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 4.834
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 222.104,
        "saikou": 6.06,
        "heikin": 3.76,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 4.159
      }
    ]
  }
};
