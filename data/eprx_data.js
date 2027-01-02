// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/12/03〜2027/01/01）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2027-01-02",
  "fetchedAt": "2027-01-02",
  "avgWindowLabel": "過去30日平均（2026/12/03〜2027/01/01）",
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
      "boshu": 981,
      "ouatsu": 1567.207,
      "saikou": 9.99,
      "heikin": 1.57,
      "boshuAvg30d": 1007.7,
      "heikinAvg30d": 2.313
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 981,
      "ouatsu": 1592.407,
      "saikou": 9.91,
      "heikin": 2.01,
      "boshuAvg30d": 1007.7,
      "heikinAvg30d": 2.486
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 981,
      "ouatsu": 1546.67,
      "saikou": 9.19,
      "heikin": 1.65,
      "boshuAvg30d": 1007.7,
      "heikinAvg30d": 2.254
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 980,
      "ouatsu": 1609.15,
      "saikou": 9.99,
      "heikin": 2.09,
      "boshuAvg30d": 1006.7,
      "heikinAvg30d": 2.44
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 975,
      "ouatsu": 1586.986,
      "saikou": 9.99,
      "heikin": 2.12,
      "boshuAvg30d": 1001.7,
      "heikinAvg30d": 2.432
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 975,
      "ouatsu": 1594.022,
      "saikou": 9.99,
      "heikin": 1.61,
      "boshuAvg30d": 1001.3,
      "heikinAvg30d": 2.457
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 968,
      "ouatsu": 1744.37,
      "saikou": 10,
      "heikin": 2.11,
      "boshuAvg30d": 1005.4,
      "heikinAvg30d": 2.586
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 970,
      "ouatsu": 1713.511,
      "saikou": 10,
      "heikin": 1.66,
      "boshuAvg30d": 1007.4,
      "heikinAvg30d": 2.532
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 971,
      "ouatsu": 1802.926,
      "saikou": 10,
      "heikin": 1.99,
      "boshuAvg30d": 1008.4,
      "heikinAvg30d": 2.519
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 972,
      "ouatsu": 1773.229,
      "saikou": 9.99,
      "heikin": 1.59,
      "boshuAvg30d": 1010.4,
      "heikinAvg30d": 2.506
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 972,
      "ouatsu": 1774.593,
      "saikou": 10,
      "heikin": 1.97,
      "boshuAvg30d": 1010.4,
      "heikinAvg30d": 2.412
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 972,
      "ouatsu": 1749.219,
      "saikou": 10,
      "heikin": 1.99,
      "boshuAvg30d": 1010.4,
      "heikinAvg30d": 2.515
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1037,
      "ouatsu": 1715.446,
      "saikou": 10,
      "heikin": 1.59,
      "boshuAvg30d": 1071.5,
      "heikinAvg30d": 2.371
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1061,
      "ouatsu": 1705.351,
      "saikou": 9.99,
      "heikin": 1.97,
      "boshuAvg30d": 1094.6,
      "heikinAvg30d": 2.684
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1079,
      "ouatsu": 1641.365,
      "saikou": 10,
      "heikin": 1.89,
      "boshuAvg30d": 1115.2,
      "heikinAvg30d": 2.859
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1095,
      "ouatsu": 1639.687,
      "saikou": 10,
      "heikin": 2.59,
      "boshuAvg30d": 1129.3,
      "heikinAvg30d": 2.919
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1095,
      "ouatsu": 1661.822,
      "saikou": 10,
      "heikin": 2.15,
      "boshuAvg30d": 1129.3,
      "heikinAvg30d": 2.751
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1095,
      "ouatsu": 1714.095,
      "saikou": 9.91,
      "heikin": 2.66,
      "boshuAvg30d": 1129.3,
      "heikinAvg30d": 2.916
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1018,
      "ouatsu": 1593.145,
      "saikou": 10,
      "heikin": 2.31,
      "boshuAvg30d": 1072.9,
      "heikinAvg30d": 2.698
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1022,
      "ouatsu": 1713.298,
      "saikou": 10,
      "heikin": 1.94,
      "boshuAvg30d": 1078.0,
      "heikinAvg30d": 2.713
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1028,
      "ouatsu": 1617.554,
      "saikou": 10,
      "heikin": 1.78,
      "boshuAvg30d": 1078.3,
      "heikinAvg30d": 2.708
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1029,
      "ouatsu": 1422.54,
      "saikou": 10,
      "heikin": 1.63,
      "boshuAvg30d": 1079.3,
      "heikinAvg30d": 2.564
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1024,
      "ouatsu": 1334.033,
      "saikou": 9.99,
      "heikin": 2.62,
      "boshuAvg30d": 1075.1,
      "heikinAvg30d": 2.638
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1024,
      "ouatsu": 1337.185,
      "saikou": 9.99,
      "heikin": 2.65,
      "boshuAvg30d": 1075.1,
      "heikinAvg30d": 2.596
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1014,
      "ouatsu": 1215.333,
      "saikou": 9.99,
      "heikin": 2.13,
      "boshuAvg30d": 1064.2,
      "heikinAvg30d": 2.316
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1015,
      "ouatsu": 1255.983,
      "saikou": 9.99,
      "heikin": 2.27,
      "boshuAvg30d": 1064.2,
      "heikinAvg30d": 2.383
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1015,
      "ouatsu": 1363.203,
      "saikou": 9.99,
      "heikin": 2.47,
      "boshuAvg30d": 1064.2,
      "heikinAvg30d": 2.535
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1013,
      "ouatsu": 1392.14,
      "saikou": 9.99,
      "heikin": 2.23,
      "boshuAvg30d": 1058.3,
      "heikinAvg30d": 2.76
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1011,
      "ouatsu": 1412.397,
      "saikou": 9.99,
      "heikin": 1.91,
      "boshuAvg30d": 1054.4,
      "heikinAvg30d": 2.694
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1008,
      "ouatsu": 1598.627,
      "saikou": 10,
      "heikin": 2.51,
      "boshuAvg30d": 1050.5,
      "heikinAvg30d": 2.779
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1079,
      "ouatsu": 1523.879,
      "saikou": 10,
      "heikin": 2.21,
      "boshuAvg30d": 1115.8,
      "heikinAvg30d": 2.871
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1081,
      "ouatsu": 1459.274,
      "saikou": 10,
      "heikin": 2.83,
      "boshuAvg30d": 1116.8,
      "heikinAvg30d": 2.969
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1083,
      "ouatsu": 1473.094,
      "saikou": 9.99,
      "heikin": 2.67,
      "boshuAvg30d": 1117.8,
      "heikinAvg30d": 3.184
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1082,
      "ouatsu": 1482.233,
      "saikou": 10,
      "heikin": 3.22,
      "boshuAvg30d": 1113.9,
      "heikinAvg30d": 3.424
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1077,
      "ouatsu": 1650.418,
      "saikou": 10,
      "heikin": 2.78,
      "boshuAvg30d": 1110.8,
      "heikinAvg30d": 3.297
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1075,
      "ouatsu": 1642.294,
      "saikou": 10,
      "heikin": 3.5,
      "boshuAvg30d": 1105.9,
      "heikinAvg30d": 3.288
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1066,
      "ouatsu": 1526.938,
      "saikou": 10,
      "heikin": 3.34,
      "boshuAvg30d": 1102.2,
      "heikinAvg30d": 3.252
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1068,
      "ouatsu": 1591.364,
      "saikou": 9.99,
      "heikin": 3.65,
      "boshuAvg30d": 1101.3,
      "heikinAvg30d": 3.334
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1068,
      "ouatsu": 1622.217,
      "saikou": 10,
      "heikin": 2.94,
      "boshuAvg30d": 1102.3,
      "heikinAvg30d": 3.141
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1066,
      "ouatsu": 1607.144,
      "saikou": 10,
      "heikin": 3.19,
      "boshuAvg30d": 1099.3,
      "heikinAvg30d": 3.151
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1062,
      "ouatsu": 1561.745,
      "saikou": 10,
      "heikin": 2.85,
      "boshuAvg30d": 1096.3,
      "heikinAvg30d": 3.003
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1061,
      "ouatsu": 1562.132,
      "saikou": 10,
      "heikin": 3.14,
      "boshuAvg30d": 1094.8,
      "heikinAvg30d": 2.868
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 969,
      "ouatsu": 1596.255,
      "saikou": 8.49,
      "heikin": 2.85,
      "boshuAvg30d": 1004.7,
      "heikinAvg30d": 2.781
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 971,
      "ouatsu": 1622.021,
      "saikou": 9.91,
      "heikin": 2.98,
      "boshuAvg30d": 1005.8,
      "heikinAvg30d": 2.876
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 970,
      "ouatsu": 1611.218,
      "saikou": 9.91,
      "heikin": 3.01,
      "boshuAvg30d": 1005.7,
      "heikinAvg30d": 2.861
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 963,
      "ouatsu": 1564.515,
      "saikou": 9,
      "heikin": 2.36,
      "boshuAvg30d": 996.8,
      "heikinAvg30d": 2.481
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 954,
      "ouatsu": 1566.234,
      "saikou": 9.91,
      "heikin": 2.71,
      "boshuAvg30d": 986.8,
      "heikinAvg30d": 2.586
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 947,
      "ouatsu": 1568.561,
      "saikou": 9.99,
      "heikin": 2.55,
      "boshuAvg30d": 978.9,
      "heikinAvg30d": 2.36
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
        "boshu": 45,
        "ouatsu": 72.505,
        "saikou": 9.19,
        "heikin": 6.1,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 7.032
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 45,
        "ouatsu": 143.3,
        "saikou": 9.91,
        "heikin": 8.89,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 8.014
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 45,
        "ouatsu": 75,
        "saikou": 9.19,
        "heikin": 5.93,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 6.894
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 45,
        "ouatsu": 105.268,
        "saikou": 9.91,
        "heikin": 9.22,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 8.162
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 45,
        "ouatsu": 105.268,
        "saikou": 9.91,
        "heikin": 9.22,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 7.509
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 45,
        "ouatsu": 116.968,
        "saikou": 9.19,
        "heikin": 5.9,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 7.41
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 44,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.19,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 8.497
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 44,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.67,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 7.751
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 44,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 7.933
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 44,
        "ouatsu": 124.918,
        "saikou": 9.7,
        "heikin": 6.53,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 8.145
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 44,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.12,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 7.842
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 44,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 9.18,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 8.414
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 46,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.35,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 7.31
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 47,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.96,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 8.174
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 47,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.27,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 7.65
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 48,
        "ouatsu": 109.208,
        "saikou": 10,
        "heikin": 9.08,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 8.434
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 48,
        "ouatsu": 120.908,
        "saikou": 10,
        "heikin": 6.16,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.362
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 48,
        "ouatsu": 107.218,
        "saikou": 9.91,
        "heikin": 9.06,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.656
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 48,
        "ouatsu": 78.94,
        "saikou": 10,
        "heikin": 6.21,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 7.378
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 49,
        "ouatsu": 147.24,
        "saikou": 10,
        "heikin": 8.88,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.624
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 49,
        "ouatsu": 149.208,
        "saikou": 10,
        "heikin": 8.87,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.511
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 49,
        "ouatsu": 86.504,
        "saikou": 10,
        "heikin": 6.02,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.609
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 49,
        "ouatsu": 117.218,
        "saikou": 9.91,
        "heikin": 8.84,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 7.413
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 49,
        "ouatsu": 117.218,
        "saikou": 9.91,
        "heikin": 8.66,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 7.245
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 50,
        "ouatsu": 51.118,
        "saikou": 5.49,
        "heikin": 3.66,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.093
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 50,
        "ouatsu": 52.968,
        "saikou": 9.5,
        "heikin": 5.67,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.853
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 50,
        "ouatsu": 115.268,
        "saikou": 9.91,
        "heikin": 8.25,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.383
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 115.268,
        "saikou": 9.91,
        "heikin": 7.83,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.52
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 93.918,
        "saikou": 9.8,
        "heikin": 4.54,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.177
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 117.24,
        "saikou": 10,
        "heikin": 8.5,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.904
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 88.94,
        "saikou": 10,
        "heikin": 5.33,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.276
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.79,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 8.087
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 91.1,
        "saikou": 9.7,
        "heikin": 5.82,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.339
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.78,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.698
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 93.09,
        "saikou": 10,
        "heikin": 5.88,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.894
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 9.11,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.785
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 50,
        "ouatsu": 93.09,
        "saikou": 10,
        "heikin": 5.99,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.451
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 117.218,
        "saikou": 9.91,
        "heikin": 8.65,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.067
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 93.09,
        "saikou": 10,
        "heikin": 6.04,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.708
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.65,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.874
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 92.09,
        "saikou": 10,
        "heikin": 5.86,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.716
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 119.208,
        "saikou": 10,
        "heikin": 8.62,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 7.516
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 48,
        "ouatsu": 90.1,
        "saikou": 8.49,
        "heikin": 5.53,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 7.511
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 48,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.5,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 7.553
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 48,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.21,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 7.649
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 48,
        "ouatsu": 114.514,
        "saikou": 7.48,
        "heikin": 4.98,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.373
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 47,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.63,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 7.759
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 48,
        "ouatsu": 147.218,
        "saikou": 9.91,
        "heikin": 8.7,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 7.134
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 114,
        "ouatsu": 98.852,
        "saikou": 3.17,
        "heikin": 2.63,
        "boshuAvg30d": 111.2,
        "heikinAvg30d": 3.685
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 114,
        "ouatsu": 98.816,
        "saikou": 2.99,
        "heikin": 2.04,
        "boshuAvg30d": 111.2,
        "heikinAvg30d": 3.843
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 114,
        "ouatsu": 98.852,
        "saikou": 3.24,
        "heikin": 1.94,
        "boshuAvg30d": 111.2,
        "heikinAvg30d": 4.13
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 114,
        "ouatsu": 104.767,
        "saikou": 3.27,
        "heikin": 2.08,
        "boshuAvg30d": 111.2,
        "heikinAvg30d": 4.123
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 113,
        "ouatsu": 100.819,
        "saikou": 3.26,
        "heikin": 2.05,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 3.851
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 114,
        "ouatsu": 102.788,
        "saikou": 3.22,
        "heikin": 1.73,
        "boshuAvg30d": 111.2,
        "heikinAvg30d": 3.957
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 112,
        "ouatsu": 103.117,
        "saikou": 3.23,
        "heikin": 2.43,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.779
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 113,
        "ouatsu": 104.767,
        "saikou": 3.27,
        "heikin": 2.1,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.685
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 112,
        "ouatsu": 104.767,
        "saikou": 3.32,
        "heikin": 2.5,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.75
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 113,
        "ouatsu": 104.767,
        "saikou": 3.37,
        "heikin": 2.53,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.051
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 113,
        "ouatsu": 104.767,
        "saikou": 3.37,
        "heikin": 2.53,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.007
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 113,
        "ouatsu": 102.967,
        "saikou": 3.37,
        "heikin": 2.53,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.671
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 120,
        "ouatsu": 116.767,
        "saikou": 3.54,
        "heikin": 2.15,
        "boshuAvg30d": 125.8,
        "heikinAvg30d": 3.464
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 123,
        "ouatsu": 116.767,
        "saikou": 3.33,
        "heikin": 2.43,
        "boshuAvg30d": 128.8,
        "heikinAvg30d": 3.508
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 126,
        "ouatsu": 116.731,
        "saikou": 2.86,
        "heikin": 1.98,
        "boshuAvg30d": 131.8,
        "heikinAvg30d": 3.539
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 128,
        "ouatsu": 116.731,
        "saikou": 3.03,
        "heikin": 2.2,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 3.576
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 128,
        "ouatsu": 128.767,
        "saikou": 5.46,
        "heikin": 2.47,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 3.495
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 128,
        "ouatsu": 128.767,
        "saikou": 5.76,
        "heikin": 2.76,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 3.729
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 48,
        "ouatsu": 117.113,
        "saikou": 3.13,
        "heikin": 2.04,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 3.479
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 49,
        "ouatsu": 120.113,
        "saikou": 4.82,
        "heikin": 2.54,
        "boshuAvg30d": 70.1,
        "heikinAvg30d": 3.625
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 118.134,
        "saikou": 5.06,
        "heikin": 2.47,
        "boshuAvg30d": 66.4,
        "heikinAvg30d": 3.78
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 86.374,
        "saikou": 6.82,
        "heikin": 4.07,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 3.955
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 52,
        "ouatsu": 82.419,
        "saikou": 6.56,
        "heikin": 4.08,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.128
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 52,
        "ouatsu": 78.822,
        "saikou": 6.56,
        "heikin": 3.93,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.355
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 50,
        "ouatsu": 56.528,
        "saikou": 6.51,
        "heikin": 4.99,
        "boshuAvg30d": 64.4,
        "heikinAvg30d": 4.644
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 50,
        "ouatsu": 58.328,
        "saikou": 6.51,
        "heikin": 5.01,
        "boshuAvg30d": 64.4,
        "heikinAvg30d": 4.624
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 50,
        "ouatsu": 61.129,
        "saikou": 6.4,
        "heikin": 4.63,
        "boshuAvg30d": 64.4,
        "heikinAvg30d": 4.247
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 49,
        "ouatsu": 84.427,
        "saikou": 6.07,
        "heikin": 3.54,
        "boshuAvg30d": 63.4,
        "heikinAvg30d": 4.227
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 68.677,
        "saikou": 5.51,
        "heikin": 4.16,
        "boshuAvg30d": 61.5,
        "heikinAvg30d": 4.265
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 120.113,
        "saikou": 4.31,
        "heikin": 3.28,
        "boshuAvg30d": 59.6,
        "heikinAvg30d": 3.904
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 130,
        "ouatsu": 120.113,
        "saikou": 3.78,
        "heikin": 2.64,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 3.446
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 130,
        "ouatsu": 120.113,
        "saikou": 3.58,
        "heikin": 2.85,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 3.481
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 130,
        "ouatsu": 120.113,
        "saikou": 3.24,
        "heikin": 2.37,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 3.137
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 129,
        "ouatsu": 75.025,
        "saikou": 3.22,
        "heikin": 1.76,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 3.218
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 128,
        "ouatsu": 63.025,
        "saikou": 2.67,
        "heikin": 1.71,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 3.205
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 126,
        "ouatsu": 59.07,
        "saikou": 2.67,
        "heikin": 1.69,
        "boshuAvg30d": 131.8,
        "heikinAvg30d": 2.836
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 125,
        "ouatsu": 55.073,
        "saikou": 2.89,
        "heikin": 2.09,
        "boshuAvg30d": 130.8,
        "heikinAvg30d": 3.128
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 125,
        "ouatsu": 53.576,
        "saikou": 2.61,
        "heikin": 1.92,
        "boshuAvg30d": 130.8,
        "heikinAvg30d": 3.096
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 125,
        "ouatsu": 53.891,
        "saikou": 3.04,
        "heikin": 1.92,
        "boshuAvg30d": 130.8,
        "heikinAvg30d": 3.037
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 125,
        "ouatsu": 51.44,
        "saikou": 3.04,
        "heikin": 1.96,
        "boshuAvg30d": 130.8,
        "heikinAvg30d": 3.161
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 125,
        "ouatsu": 75.126,
        "saikou": 3.03,
        "heikin": 2.03,
        "boshuAvg30d": 129.8,
        "heikinAvg30d": 2.957
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 125,
        "ouatsu": 71.178,
        "saikou": 3.17,
        "heikin": 2.24,
        "boshuAvg30d": 130.8,
        "heikinAvg30d": 2.875
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 36,
        "ouatsu": 82.829,
        "saikou": 3.04,
        "heikin": 1.7,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 2.252
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 36,
        "ouatsu": 84.778,
        "saikou": 2.69,
        "heikin": 1.21,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 3.108
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 36,
        "ouatsu": 76.734,
        "saikou": 1.42,
        "heikin": 1.09,
        "boshuAvg30d": 41.8,
        "heikinAvg30d": 2.802
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 35,
        "ouatsu": 88.467,
        "saikou": 5.25,
        "heikin": 2.99,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 3.291
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 34,
        "ouatsu": 88.734,
        "saikou": 3.75,
        "heikin": 1.91,
        "boshuAvg30d": 38.8,
        "heikinAvg30d": 3.459
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 34,
        "ouatsu": 104.731,
        "saikou": 5.02,
        "heikin": 3.35,
        "boshuAvg30d": 38.8,
        "heikinAvg30d": 4.009
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 134,
        "ouatsu": 464.451,
        "saikou": 1.82,
        "heikin": 0.79,
        "boshuAvg30d": 156.6,
        "heikinAvg30d": 0.781
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 134,
        "ouatsu": 426.062,
        "saikou": 1.84,
        "heikin": 0.89,
        "boshuAvg30d": 156.6,
        "heikinAvg30d": 0.759
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 134,
        "ouatsu": 446.694,
        "saikou": 1.18,
        "heikin": 0.59,
        "boshuAvg30d": 156.6,
        "heikinAvg30d": 0.685
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 133,
        "ouatsu": 456.41,
        "saikou": 1.35,
        "heikin": 0.7,
        "boshuAvg30d": 155.6,
        "heikinAvg30d": 0.746
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 131,
        "ouatsu": 452.633,
        "saikou": 1.1,
        "heikin": 0.55,
        "boshuAvg30d": 154.6,
        "heikinAvg30d": 0.687
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 130,
        "ouatsu": 448.202,
        "saikou": 0.9,
        "heikin": 0.44,
        "boshuAvg30d": 153.2,
        "heikinAvg30d": 0.678
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 129,
        "ouatsu": 472.38,
        "saikou": 0.8,
        "heikin": 0.4,
        "boshuAvg30d": 150.9,
        "heikinAvg30d": 0.625
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 130,
        "ouatsu": 485.872,
        "saikou": 0.89,
        "heikin": 0.45,
        "boshuAvg30d": 152.8,
        "heikinAvg30d": 0.683
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 131,
        "ouatsu": 505.103,
        "saikou": 0.5,
        "heikin": 0.35,
        "boshuAvg30d": 152.9,
        "heikinAvg30d": 0.659
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 131,
        "ouatsu": 508.971,
        "saikou": 0.39,
        "heikin": 0.34,
        "boshuAvg30d": 153.8,
        "heikinAvg30d": 0.604
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 131,
        "ouatsu": 495.775,
        "saikou": 0.39,
        "heikin": 0.33,
        "boshuAvg30d": 153.8,
        "heikinAvg30d": 0.584
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 131,
        "ouatsu": 499.475,
        "saikou": 0.39,
        "heikin": 0.33,
        "boshuAvg30d": 153.8,
        "heikinAvg30d": 0.622
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 153,
        "ouatsu": 516.843,
        "saikou": 0.62,
        "heikin": 0.39,
        "boshuAvg30d": 174.9,
        "heikinAvg30d": 0.802
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 162,
        "ouatsu": 482.461,
        "saikou": 1.67,
        "heikin": 0.79,
        "boshuAvg30d": 182.9,
        "heikinAvg30d": 1.139
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 166,
        "ouatsu": 432.1,
        "saikou": 1.23,
        "heikin": 0.8,
        "boshuAvg30d": 188.6,
        "heikinAvg30d": 1.313
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 171,
        "ouatsu": 455.471,
        "saikou": 1.37,
        "heikin": 0.94,
        "boshuAvg30d": 192.6,
        "heikinAvg30d": 1.445
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 171,
        "ouatsu": 426.028,
        "saikou": 1.77,
        "heikin": 0.94,
        "boshuAvg30d": 192.6,
        "heikinAvg30d": 1.108
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 171,
        "ouatsu": 495.215,
        "saikou": 1.46,
        "heikin": 0.85,
        "boshuAvg30d": 192.6,
        "heikinAvg30d": 1.228
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 160,
        "ouatsu": 440.841,
        "saikou": 2.16,
        "heikin": 1.19,
        "boshuAvg30d": 184.1,
        "heikinAvg30d": 1.217
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 160,
        "ouatsu": 442.876,
        "saikou": 2.8,
        "heikin": 1.14,
        "boshuAvg30d": 184.2,
        "heikinAvg30d": 1.217
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 160,
        "ouatsu": 402.436,
        "saikou": 2.43,
        "heikin": 0.64,
        "boshuAvg30d": 184.2,
        "heikinAvg30d": 1.133
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 159,
        "ouatsu": 358.373,
        "saikou": 1.3,
        "heikin": 0.53,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.184
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 155,
        "ouatsu": 325.75,
        "saikou": 5.11,
        "heikin": 1.5,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 1.279
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 156,
        "ouatsu": 340.421,
        "saikou": 4.9,
        "heikin": 1.37,
        "boshuAvg30d": 180.1,
        "heikinAvg30d": 1.362
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 155,
        "ouatsu": 339.522,
        "saikou": 2.49,
        "heikin": 0.67,
        "boshuAvg30d": 180.0,
        "heikinAvg30d": 1.091
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 155,
        "ouatsu": 342.132,
        "saikou": 3,
        "heikin": 0.7,
        "boshuAvg30d": 180.0,
        "heikinAvg30d": 1.042
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 155,
        "ouatsu": 350.669,
        "saikou": 2.3,
        "heikin": 0.58,
        "boshuAvg30d": 180.0,
        "heikinAvg30d": 1.194
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 155,
        "ouatsu": 351.54,
        "saikou": 0.68,
        "heikin": 0.42,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 1.361
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 155,
        "ouatsu": 359.243,
        "saikou": 0.75,
        "heikin": 0.39,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 1.147
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 155,
        "ouatsu": 392.069,
        "saikou": 0.97,
        "heikin": 0.53,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 1.165
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 154,
        "ouatsu": 433.916,
        "saikou": 1.68,
        "heikin": 0.9,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 1.04
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 155,
        "ouatsu": 321.856,
        "saikou": 2.96,
        "heikin": 0.97,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 1.092
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 156,
        "ouatsu": 426.749,
        "saikou": 1.39,
        "heikin": 0.85,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 1.094
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 156,
        "ouatsu": 464.698,
        "saikou": 1.65,
        "heikin": 0.86,
        "boshuAvg30d": 178.1,
        "heikinAvg30d": 1.428
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 156,
        "ouatsu": 580.913,
        "saikou": 1.59,
        "heikin": 1.03,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 1.41
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 156,
        "ouatsu": 556.904,
        "saikou": 1.43,
        "heikin": 0.97,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 1.244
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 154,
        "ouatsu": 519.597,
        "saikou": 3.76,
        "heikin": 0.99,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 1.143
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 154,
        "ouatsu": 526.015,
        "saikou": 3.68,
        "heikin": 0.96,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 1.102
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 154,
        "ouatsu": 554.901,
        "saikou": 1.24,
        "heikin": 0.77,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 1.101
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 154,
        "ouatsu": 533.282,
        "saikou": 1.4,
        "heikin": 0.64,
        "boshuAvg30d": 176.6,
        "heikinAvg30d": 0.929
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 153,
        "ouatsu": 454.469,
        "saikou": 3.2,
        "heikin": 1,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 0.93
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 153,
        "ouatsu": 445.06,
        "saikou": 2.96,
        "heikin": 1,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 0.763
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 153,
        "ouatsu": 450.058,
        "saikou": 3.4,
        "heikin": 1.06,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 0.679
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 153,
        "ouatsu": 356.29,
        "saikou": 1.74,
        "heikin": 0.79,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 1.182
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 153,
        "ouatsu": 353.195,
        "saikou": 3.96,
        "heikin": 1.44,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 1.092
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 151,
        "ouatsu": 349.384,
        "saikou": 3.06,
        "heikin": 0.91,
        "boshuAvg30d": 173.1,
        "heikinAvg30d": 0.857
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 149,
        "ouatsu": 358.468,
        "saikou": 1.72,
        "heikin": 0.85,
        "boshuAvg30d": 171.1,
        "heikinAvg30d": 0.906
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 148,
        "ouatsu": 407.983,
        "saikou": 2.2,
        "heikin": 1.18,
        "boshuAvg30d": 170.1,
        "heikinAvg30d": 0.78
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 50,
        "ouatsu": 276.303,
        "saikou": 1.85,
        "heikin": 0.59,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.68
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 50,
        "ouatsu": 274.056,
        "saikou": 1.95,
        "heikin": 0.81,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.588
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 50,
        "ouatsu": 280.176,
        "saikou": 2.25,
        "heikin": 1.09,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.645
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 50,
        "ouatsu": 281.998,
        "saikou": 2.5,
        "heikin": 0.88,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.528
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 49,
        "ouatsu": 270.434,
        "saikou": 2.07,
        "heikin": 1.16,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 1.634
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 49,
        "ouatsu": 270.421,
        "saikou": 1.97,
        "heikin": 0.77,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 1.547
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 48,
        "ouatsu": 329.508,
        "saikou": 2,
        "heikin": 0.9,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 1.433
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 48,
        "ouatsu": 325.942,
        "saikou": 1.63,
        "heikin": 0.6,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 1.465
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 48,
        "ouatsu": 329.845,
        "saikou": 1.82,
        "heikin": 0.61,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 1.359
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 48,
        "ouatsu": 321.554,
        "saikou": 2.84,
        "heikin": 1.01,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 1.358
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 48,
        "ouatsu": 316.307,
        "saikou": 0.78,
        "heikin": 0.47,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 1.184
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 48,
        "ouatsu": 287.886,
        "saikou": 0.7,
        "heikin": 0.43,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 1.182
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 58,
        "ouatsu": 244.137,
        "saikou": 1.98,
        "heikin": 0.51,
        "boshuAvg30d": 56.1,
        "heikinAvg30d": 1.418
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 61,
        "ouatsu": 242.143,
        "saikou": 2.43,
        "heikin": 0.92,
        "boshuAvg30d": 60.0,
        "heikinAvg30d": 1.682
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 64,
        "ouatsu": 246.959,
        "saikou": 2.8,
        "heikin": 1.53,
        "boshuAvg30d": 63.0,
        "heikinAvg30d": 2.103
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 66,
        "ouatsu": 248.859,
        "saikou": 9.35,
        "heikin": 1.77,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 1.874
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 66,
        "ouatsu": 239.334,
        "saikou": 3.46,
        "heikin": 1.76,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 1.893
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 66,
        "ouatsu": 244.134,
        "saikou": 9.35,
        "heikin": 2.13,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 2.206
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 69,
        "ouatsu": 240.215,
        "saikou": 9.35,
        "heikin": 2.83,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 2.117
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 240.215,
        "saikou": 3.93,
        "heikin": 1.79,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 2.537
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 70,
        "ouatsu": 230.753,
        "saikou": 2.57,
        "heikin": 1.72,
        "boshuAvg30d": 71.0,
        "heikinAvg30d": 2.83
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 135.999,
        "saikou": 4.02,
        "heikin": 2.11,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 2.868
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 69,
        "ouatsu": 124.104,
        "saikou": 9.35,
        "heikin": 2.85,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 2.658
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 128.198,
        "saikou": 9.35,
        "heikin": 2.77,
        "boshuAvg30d": 69.0,
        "heikinAvg30d": 2.589
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 64,
        "ouatsu": 133.716,
        "saikou": 9.35,
        "heikin": 2.57,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 2.462
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 64,
        "ouatsu": 137.508,
        "saikou": 9.35,
        "heikin": 2.47,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 2.445
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 64,
        "ouatsu": 141.826,
        "saikou": 9.35,
        "heikin": 2.23,
        "boshuAvg30d": 65.0,
        "heikinAvg30d": 2.212
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 161.117,
        "saikou": 9.35,
        "heikin": 2.14,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 2.311
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 63,
        "ouatsu": 158.884,
        "saikou": 9.35,
        "heikin": 2.04,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 2.311
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 162.802,
        "saikou": 9.35,
        "heikin": 2.28,
        "boshuAvg30d": 64.0,
        "heikinAvg30d": 2.35
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 62,
        "ouatsu": 142.992,
        "saikou": 9.35,
        "heikin": 2.71,
        "boshuAvg30d": 63.0,
        "heikinAvg30d": 2.393
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 62,
        "ouatsu": 176.63,
        "saikou": 9.35,
        "heikin": 2.67,
        "boshuAvg30d": 63.0,
        "heikinAvg30d": 2.272
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 62,
        "ouatsu": 158.74,
        "saikou": 9.35,
        "heikin": 3.09,
        "boshuAvg30d": 63.0,
        "heikinAvg30d": 2.491
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 168.24,
        "saikou": 5.15,
        "heikin": 2.63,
        "boshuAvg30d": 62.0,
        "heikinAvg30d": 2.684
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 168.462,
        "saikou": 5.15,
        "heikin": 2.54,
        "boshuAvg30d": 62.0,
        "heikinAvg30d": 2.592
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 261.837,
        "saikou": 6.94,
        "heikin": 3.01,
        "boshuAvg30d": 62.0,
        "heikinAvg30d": 2.311
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 228.115,
        "saikou": 5.68,
        "heikin": 2.63,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 2.468
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 62,
        "ouatsu": 226.215,
        "saikou": 5.8,
        "heikin": 2.66,
        "boshuAvg30d": 60.1,
        "heikinAvg30d": 2.46
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 62,
        "ouatsu": 247.95,
        "saikou": 5.89,
        "heikin": 2.2,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 1.803
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 62,
        "ouatsu": 234.499,
        "saikou": 5.78,
        "heikin": 2.17,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 1.909
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 62,
        "ouatsu": 230.489,
        "saikou": 5.15,
        "heikin": 1.79,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 1.788
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 62,
        "ouatsu": 209.834,
        "saikou": 5.15,
        "heikin": 1.78,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 1.672
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 64,
        "ouatsu": 235.826,
        "saikou": 4.58,
        "heikin": 1.61,
        "boshuAvg30d": 62.1,
        "heikinAvg30d": 1.437
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 64,
        "ouatsu": 251.109,
        "saikou": 5.15,
        "heikin": 1.47,
        "boshuAvg30d": 62.1,
        "heikinAvg30d": 1.539
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 64,
        "ouatsu": 258.915,
        "saikou": 4.58,
        "heikin": 1.38,
        "boshuAvg30d": 62.1,
        "heikinAvg30d": 1.693
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 62,
        "ouatsu": 266.604,
        "saikou": 3.18,
        "heikin": 1.52,
        "boshuAvg30d": 61.0,
        "heikinAvg30d": 1.513
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 61,
        "ouatsu": 230.52,
        "saikou": 2.85,
        "heikin": 1.32,
        "boshuAvg30d": 59.1,
        "heikinAvg30d": 1.561
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 58,
        "ouatsu": 225.423,
        "saikou": 4.04,
        "heikin": 1.54,
        "boshuAvg30d": 56.1,
        "heikinAvg30d": 1.545
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 6.12,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 2.717
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 58,
        "ouatsu": 1.998,
        "saikou": 2.4,
        "heikin": 2.4,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 2.822
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 6,
        "heikin": 5.78,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 2.655
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.32,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 2.719
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.35,
        "boshuAvg30d": 59.0,
        "heikinAvg30d": 3.773
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 4.171
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.35,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 4.192
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 4.849
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 3.941
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 6.47,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 3.204
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 3.68
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 58,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 2.839
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 62,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.05,
        "boshuAvg30d": 63.9,
        "heikinAvg30d": 3.269
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 63,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.67,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 3.785
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 64,
        "ouatsu": 28.996,
        "saikou": 9.99,
        "heikin": 5.5,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 4.206
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 20.73,
        "saikou": 9.99,
        "heikin": 5.82,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 4.841
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 6.65,
        "heikin": 3.43,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 3.106
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 6,
        "heikin": 5.75,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 4.77
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 65,
        "ouatsu": 28.996,
        "saikou": 9.99,
        "heikin": 4.34,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 4.422
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 65,
        "ouatsu": 21.036,
        "saikou": 9.99,
        "heikin": 3.69,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 3.424
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.87,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.01
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 65,
        "ouatsu": 28.996,
        "saikou": 9.99,
        "heikin": 1.59,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 4.346
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.45,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.06
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.97,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 4.015
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.97,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 2.695
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.37,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 2.914
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 66,
        "ouatsu": 11.642,
        "saikou": 9.99,
        "heikin": 3.42,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 4.754
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 66,
        "ouatsu": 6.76,
        "saikou": 9.99,
        "heikin": 6.33,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.862
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 6.554
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 7.92,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.544
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 66,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 7.83,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 4.933
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 66,
        "ouatsu": 12.136,
        "saikou": 9.99,
        "heikin": 5.62,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.042
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.32,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 4.885
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.87,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 4.98
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.07,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.059
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.57,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 4.826
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 5.253
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.57,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 5.731
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 68,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 7.22,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 5.804
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 67,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 8.32,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.995
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 65,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 6.98,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.388
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 8,
        "heikin": 7.55,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 4.255
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 6.6,
        "heikin": 6.3,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 4.195
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 5.55,
        "heikin": 5.28,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 3.817
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 64,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 6.18,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 4.114
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 63,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 7.98,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 2.997
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 62,
        "ouatsu": 3.996,
        "saikou": 9,
        "heikin": 6.13,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 3.181
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 62,
        "ouatsu": 3.996,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 63.9,
        "heikinAvg30d": 2.109
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 271,
        "ouatsu": 117.597,
        "saikou": 1.78,
        "heikin": 1.77,
        "boshuAvg30d": 269.1,
        "heikinAvg30d": 2.321
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 271,
        "ouatsu": 121.575,
        "saikou": 1.95,
        "heikin": 1.8,
        "boshuAvg30d": 269.1,
        "heikinAvg30d": 2.53
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 271,
        "ouatsu": 121.555,
        "saikou": 2.32,
        "heikin": 1.93,
        "boshuAvg30d": 269.1,
        "heikinAvg30d": 2.762
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 271,
        "ouatsu": 123.495,
        "saikou": 2,
        "heikin": 1.87,
        "boshuAvg30d": 269.1,
        "heikinAvg30d": 2.603
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 270,
        "ouatsu": 123.495,
        "saikou": 2.17,
        "heikin": 1.98,
        "boshuAvg30d": 268.1,
        "heikinAvg30d": 2.849
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 270,
        "ouatsu": 123.495,
        "saikou": 2.08,
        "heikin": 1.94,
        "boshuAvg30d": 268.1,
        "heikinAvg30d": 3.385
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 270,
        "ouatsu": 137.368,
        "saikou": 2.01,
        "heikin": 1.92,
        "boshuAvg30d": 268.1,
        "heikinAvg30d": 3.201
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 270,
        "ouatsu": 137.368,
        "saikou": 2.01,
        "heikin": 1.93,
        "boshuAvg30d": 268.1,
        "heikinAvg30d": 3.31
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 271,
        "ouatsu": 137.368,
        "saikou": 2.01,
        "heikin": 2,
        "boshuAvg30d": 268.1,
        "heikinAvg30d": 3.016
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 271,
        "ouatsu": 137.368,
        "saikou": 2.38,
        "heikin": 2.26,
        "boshuAvg30d": 269.1,
        "heikinAvg30d": 2.687
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 271,
        "ouatsu": 133.482,
        "saikou": 2,
        "heikin": 1.87,
        "boshuAvg30d": 269.1,
        "heikinAvg30d": 2.412
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 271,
        "ouatsu": 133.482,
        "saikou": 2.01,
        "heikin": 1.98,
        "boshuAvg30d": 269.1,
        "heikinAvg30d": 2.446
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 281,
        "ouatsu": 135.685,
        "saikou": 2.01,
        "heikin": 2.01,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 2.421
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 285,
        "ouatsu": 137.368,
        "saikou": 2,
        "heikin": 2,
        "boshuAvg30d": 283.1,
        "heikinAvg30d": 2.765
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 289,
        "ouatsu": 137.368,
        "saikou": 3.31,
        "heikin": 2.21,
        "boshuAvg30d": 287.1,
        "heikinAvg30d": 2.826
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 292,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 3.83,
        "boshuAvg30d": 290.1,
        "heikinAvg30d": 2.803
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 292,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 3.78,
        "boshuAvg30d": 290.1,
        "heikinAvg30d": 2.865
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 292,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.89,
        "boshuAvg30d": 290.1,
        "heikinAvg30d": 3.551
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 294,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.2,
        "boshuAvg30d": 292.1,
        "heikinAvg30d": 3.077
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 294,
        "ouatsu": 204.874,
        "saikou": 5.04,
        "heikin": 1.79,
        "boshuAvg30d": 292.1,
        "heikinAvg30d": 3.353
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 294,
        "ouatsu": 202.889,
        "saikou": 3.08,
        "heikin": 1.65,
        "boshuAvg30d": 292.1,
        "heikinAvg30d": 3.608
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 294,
        "ouatsu": 200.891,
        "saikou": 5.04,
        "heikin": 2.13,
        "boshuAvg30d": 291.1,
        "heikinAvg30d": 3.387
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 293,
        "ouatsu": 204.874,
        "saikou": 9.99,
        "heikin": 3.55,
        "boshuAvg30d": 290.1,
        "heikinAvg30d": 3.533
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 293,
        "ouatsu": 204.874,
        "saikou": 9.99,
        "heikin": 3.78,
        "boshuAvg30d": 290.1,
        "heikinAvg30d": 3.107
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 291,
        "ouatsu": 210.278,
        "saikou": 7.5,
        "heikin": 3.28,
        "boshuAvg30d": 289.1,
        "heikinAvg30d": 2.98
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 291,
        "ouatsu": 211.048,
        "saikou": 7.5,
        "heikin": 3.48,
        "boshuAvg30d": 289.1,
        "heikinAvg30d": 3.176
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 291,
        "ouatsu": 228.817,
        "saikou": 9.99,
        "heikin": 3.46,
        "boshuAvg30d": 289.1,
        "heikinAvg30d": 3.84
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 291,
        "ouatsu": 228.817,
        "saikou": 9.99,
        "heikin": 3.36,
        "boshuAvg30d": 289.1,
        "heikinAvg30d": 4.865
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 291,
        "ouatsu": 204.874,
        "saikou": 9.99,
        "heikin": 3.84,
        "boshuAvg30d": 289.1,
        "heikinAvg30d": 4.415
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 291,
        "ouatsu": 228.817,
        "saikou": 9.99,
        "heikin": 3.35,
        "boshuAvg30d": 289.1,
        "heikinAvg30d": 4.456
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 291,
        "ouatsu": 228.817,
        "saikou": 6.7,
        "heikin": 2.95,
        "boshuAvg30d": 288.1,
        "heikinAvg30d": 4.04
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 291,
        "ouatsu": 204.874,
        "saikou": 6.7,
        "heikin": 3.06,
        "boshuAvg30d": 288.1,
        "heikinAvg30d": 3.908
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 291,
        "ouatsu": 135.685,
        "saikou": 9.99,
        "heikin": 5.81,
        "boshuAvg30d": 288.1,
        "heikinAvg30d": 3.799
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 291,
        "ouatsu": 135.685,
        "saikou": 9.99,
        "heikin": 5.75,
        "boshuAvg30d": 288.1,
        "heikinAvg30d": 4.039
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 290,
        "ouatsu": 137.368,
        "saikou": 9.99,
        "heikin": 5.78,
        "boshuAvg30d": 287.1,
        "heikinAvg30d": 4.205
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 290,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.65,
        "boshuAvg30d": 286.1,
        "heikinAvg30d": 4.134
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 289,
        "ouatsu": 135.408,
        "saikou": 9.99,
        "heikin": 5.64,
        "boshuAvg30d": 286.1,
        "heikinAvg30d": 4.692
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 289,
        "ouatsu": 135.408,
        "saikou": 9.99,
        "heikin": 5.64,
        "boshuAvg30d": 286.1,
        "heikinAvg30d": 5.097
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 289,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.72,
        "boshuAvg30d": 286.1,
        "heikinAvg30d": 5.029
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 288,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.65,
        "boshuAvg30d": 285.1,
        "heikinAvg30d": 5.341
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 288,
        "ouatsu": 135.383,
        "saikou": 6.7,
        "heikin": 4.51,
        "boshuAvg30d": 285.1,
        "heikinAvg30d": 4.92
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 288,
        "ouatsu": 135.383,
        "saikou": 6.7,
        "heikin": 4.5,
        "boshuAvg30d": 285.1,
        "heikinAvg30d": 3.527
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.37,
        "boshuAvg30d": 285.1,
        "heikinAvg30d": 3.174
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 3.71,
        "boshuAvg30d": 285.1,
        "heikinAvg30d": 3.212
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 287,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 4.08,
        "boshuAvg30d": 285.1,
        "heikinAvg30d": 3.239
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 286,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 3.04,
        "boshuAvg30d": 283.1,
        "heikinAvg30d": 2.787
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 284,
        "ouatsu": 137.368,
        "saikou": 6.7,
        "heikin": 3.43,
        "boshuAvg30d": 281.1,
        "heikinAvg30d": 2.334
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 281,
        "ouatsu": 120.37,
        "saikou": 6.7,
        "heikin": 2.92,
        "boshuAvg30d": 278.1,
        "heikinAvg30d": 2.559
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 102,
        "ouatsu": 120.333,
        "saikou": 1.84,
        "heikin": 0.82,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 1.824
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 102,
        "ouatsu": 121.332,
        "saikou": 1.99,
        "heikin": 0.74,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 1.81
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 102,
        "ouatsu": 123.133,
        "saikou": 2.2,
        "heikin": 0.97,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 1.691
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 102,
        "ouatsu": 124.122,
        "saikou": 2.04,
        "heikin": 1.09,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 1.691
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 102,
        "ouatsu": 121.457,
        "saikou": 2.04,
        "heikin": 1.08,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 1.682
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 102,
        "ouatsu": 123.254,
        "saikou": 2.04,
        "heikin": 1.05,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 1.927
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 101,
        "ouatsu": 115.911,
        "saikou": 2,
        "heikin": 1.38,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 1.89
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 101,
        "ouatsu": 122.45,
        "saikou": 2,
        "heikin": 1.35,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 1.874
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 101,
        "ouatsu": 143.097,
        "saikou": 2,
        "heikin": 1.21,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 1.978
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 101,
        "ouatsu": 143.096,
        "saikou": 2.2,
        "heikin": 1.24,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 2.173
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 101,
        "ouatsu": 143.096,
        "saikou": 1.99,
        "heikin": 1.1,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 2.217
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 101,
        "ouatsu": 143.094,
        "saikou": 2,
        "heikin": 1.21,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 2.148
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 104,
        "ouatsu": 142.099,
        "saikou": 2,
        "heikin": 1.21,
        "boshuAvg30d": 113.8,
        "heikinAvg30d": 2.231
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 105,
        "ouatsu": 142.097,
        "saikou": 2,
        "heikin": 1.22,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.187
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 106,
        "ouatsu": 123.022,
        "saikou": 2.9,
        "heikin": 1.46,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 2.523
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 107,
        "ouatsu": 103.915,
        "saikou": 4.87,
        "heikin": 1.61,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 2.765
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 107,
        "ouatsu": 142.097,
        "saikou": 3.99,
        "heikin": 1.27,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 2.743
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 107,
        "ouatsu": 142.094,
        "saikou": 4.5,
        "heikin": 1.27,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 2.486
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 110,
        "ouatsu": 116.643,
        "saikou": 4.99,
        "heikin": 1.48,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 2.221
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 110,
        "ouatsu": 103.915,
        "saikou": 4.99,
        "heikin": 1.62,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.03
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 111,
        "ouatsu": 103.914,
        "saikou": 4.99,
        "heikin": 1.52,
        "boshuAvg30d": 121.7,
        "heikinAvg30d": 1.976
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 112,
        "ouatsu": 80.136,
        "saikou": 3.35,
        "heikin": 1.4,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 1.805
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 112,
        "ouatsu": 80.136,
        "saikou": 1.58,
        "heikin": 0.81,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 1.801
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 112,
        "ouatsu": 82.036,
        "saikou": 4.99,
        "heikin": 1.38,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 1.736
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 111,
        "ouatsu": 80.238,
        "saikou": 6,
        "heikin": 2.63,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 1.52
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 111,
        "ouatsu": 80.24,
        "saikou": 6,
        "heikin": 2.59,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 1.459
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 111,
        "ouatsu": 80.24,
        "saikou": 6,
        "heikin": 2.59,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 1.674
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 110,
        "ouatsu": 80.236,
        "saikou": 6,
        "heikin": 1.38,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 1.843
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 110,
        "ouatsu": 82.039,
        "saikou": 4.9,
        "heikin": 1.23,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 1.909
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 110,
        "ouatsu": 103.916,
        "saikou": 4.9,
        "heikin": 1.64,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 2.071
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 109,
        "ouatsu": 102.015,
        "saikou": 4.92,
        "heikin": 1.54,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 2.426
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 109,
        "ouatsu": 102.017,
        "saikou": 4.58,
        "heikin": 1.79,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 2.763
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 109,
        "ouatsu": 114.744,
        "saikou": 9.48,
        "heikin": 1.84,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 2.884
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 109,
        "ouatsu": 120.219,
        "saikou": 6.67,
        "heikin": 2.24,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.218
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 108,
        "ouatsu": 120.221,
        "saikou": 8.48,
        "heikin": 2.65,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 3.168
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 109,
        "ouatsu": 90.191,
        "saikou": 5.21,
        "heikin": 2.5,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.199
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 108,
        "ouatsu": 82.918,
        "saikou": 7.48,
        "heikin": 3.5,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 3.521
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 108,
        "ouatsu": 82.919,
        "saikou": 7.98,
        "heikin": 3.48,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 3.322
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 108,
        "ouatsu": 82.918,
        "saikou": 5.99,
        "heikin": 2.82,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 3.38
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 108,
        "ouatsu": 84.909,
        "saikou": 7,
        "heikin": 2.6,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 3.174
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 108,
        "ouatsu": 106.784,
        "saikou": 7.07,
        "heikin": 2.27,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 3.015
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 108,
        "ouatsu": 106.787,
        "saikou": 5.11,
        "heikin": 2.12,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.783
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 106,
        "ouatsu": 106.787,
        "saikou": 6,
        "heikin": 1.9,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 2.554
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 106,
        "ouatsu": 144.968,
        "saikou": 5.36,
        "heikin": 1.65,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 2.265
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 106,
        "ouatsu": 144.966,
        "saikou": 4.28,
        "heikin": 1.41,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 2.164
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 106,
        "ouatsu": 106.787,
        "saikou": 4.14,
        "heikin": 1.59,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 2.12
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 105,
        "ouatsu": 106.783,
        "saikou": 3.02,
        "heikin": 1.55,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.042
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 105,
        "ouatsu": 106.783,
        "saikou": 3.9,
        "heikin": 1.66,
        "boshuAvg30d": 113.8,
        "heikinAvg30d": 1.718
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 41,
        "ouatsu": 204.343,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.783
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 41,
        "ouatsu": 201.343,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.689
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 41,
        "ouatsu": 191.343,
        "saikou": 1.6,
        "heikin": 0.92,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.636
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 41,
        "ouatsu": 195.326,
        "saikou": 1.6,
        "heikin": 0.93,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.688
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 41,
        "ouatsu": 197.326,
        "saikou": 1.7,
        "heikin": 0.95,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.736
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 41,
        "ouatsu": 197.326,
        "saikou": 1.7,
        "heikin": 0.95,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.776
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 41,
        "ouatsu": 193.326,
        "saikou": 1.7,
        "heikin": 0.93,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.852
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 41,
        "ouatsu": 181.783,
        "saikou": 1.7,
        "heikin": 0.9,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.883
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 41,
        "ouatsu": 193.326,
        "saikou": 1.99,
        "heikin": 0.96,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.912
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 41,
        "ouatsu": 192.326,
        "saikou": 1.99,
        "heikin": 0.96,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.912
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 41,
        "ouatsu": 188.326,
        "saikou": 1.7,
        "heikin": 0.91,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.881
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 41,
        "ouatsu": 187.326,
        "saikou": 1.7,
        "heikin": 0.91,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.915
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 44,
        "ouatsu": 191.326,
        "saikou": 1.7,
        "heikin": 0.93,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.018
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 45,
        "ouatsu": 193.326,
        "saikou": 1.7,
        "heikin": 0.89,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.028
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 193.326,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.073
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 46,
        "ouatsu": 213.326,
        "saikou": 1.6,
        "heikin": 0.67,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 1.054
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 46,
        "ouatsu": 227.326,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 1.151
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 46,
        "ouatsu": 213.326,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 1.091
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 48,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.19,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.181
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 49,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 0.7,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 1.204
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 179.326,
        "saikou": 1.99,
        "heikin": 0.91,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.119
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 50,
        "ouatsu": 179.326,
        "saikou": 1.99,
        "heikin": 1.28,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.137
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 50,
        "ouatsu": 177.343,
        "saikou": 1.7,
        "heikin": 1.22,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.126
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 50,
        "ouatsu": 177.343,
        "saikou": 1.7,
        "heikin": 1.35,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 1.11
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 49,
        "ouatsu": 157.343,
        "saikou": 1.6,
        "heikin": 0.78,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 1.115
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 49,
        "ouatsu": 177.343,
        "saikou": 1.6,
        "heikin": 1.32,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 1.11
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 49,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.32,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 1.102
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 49,
        "ouatsu": 173.326,
        "saikou": 1.6,
        "heikin": 1.04,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 1.106
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 48,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.18,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 1.159
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 47,
        "ouatsu": 179.326,
        "saikou": 1.6,
        "heikin": 1.26,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 1.135
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 45,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.22
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 45,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.198
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 45,
        "ouatsu": 170.326,
        "saikou": 1.6,
        "heikin": 1.16,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 1.399
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 170.326,
        "saikou": 1.6,
        "heikin": 1.16,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.543
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 44,
        "ouatsu": 170.326,
        "saikou": 1.6,
        "heikin": 0.62,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.519
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 168.343,
        "saikou": 1.6,
        "heikin": 1.18,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 1.513
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 42,
        "ouatsu": 168.343,
        "saikou": 1.6,
        "heikin": 1.22,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.669
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 42,
        "ouatsu": 200.343,
        "saikou": 1.7,
        "heikin": 1.47,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.558
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 42,
        "ouatsu": 200.343,
        "saikou": 1.7,
        "heikin": 1.47,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.389
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 42,
        "ouatsu": 200.343,
        "saikou": 1.7,
        "heikin": 1.47,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.398
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 42,
        "ouatsu": 200.343,
        "saikou": 1.7,
        "heikin": 1.47,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.331
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 42,
        "ouatsu": 192.343,
        "saikou": 1.7,
        "heikin": 1.47,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.418
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 226.343,
        "saikou": 1.6,
        "heikin": 1.46,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.101
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 226.343,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 1.009
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 228.326,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.925
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 42,
        "ouatsu": 233.326,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.756
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 42,
        "ouatsu": 234.326,
        "saikou": 1.6,
        "heikin": 1.48,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.825
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 42,
        "ouatsu": 236.326,
        "saikou": 1.6,
        "heikin": 1.5,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.831
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 166,
        "ouatsu": 208.827,
        "saikou": 5.21,
        "heikin": 3.28,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 4.115
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 166,
        "ouatsu": 203.925,
        "saikou": 5.17,
        "heikin": 3.28,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 3.853
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 166,
        "ouatsu": 205.921,
        "saikou": 5.03,
        "heikin": 3.19,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 3.813
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 166,
        "ouatsu": 213.768,
        "saikou": 4.86,
        "heikin": 3.06,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 3.797
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 166,
        "ouatsu": 211.558,
        "saikou": 4.86,
        "heikin": 3.06,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 3.837
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 166,
        "ouatsu": 207.572,
        "saikou": 5.04,
        "heikin": 3.15,
        "boshuAvg30d": 161.2,
        "heikinAvg30d": 3.912
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 165,
        "ouatsu": 239.556,
        "saikou": 4.98,
        "heikin": 3.08,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 3.827
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 165,
        "ouatsu": 230.425,
        "saikou": 4.85,
        "heikin": 3,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 3.914
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 165,
        "ouatsu": 236.216,
        "saikou": 4.76,
        "heikin": 2.94,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 3.926
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 165,
        "ouatsu": 236.233,
        "saikou": 4.69,
        "heikin": 2.9,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 3.961
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 165,
        "ouatsu": 239.636,
        "saikou": 4.73,
        "heikin": 2.92,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 4.093
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 165,
        "ouatsu": 241.785,
        "saikou": 4.73,
        "heikin": 2.94,
        "boshuAvg30d": 162.1,
        "heikinAvg30d": 4.164
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 169,
        "ouatsu": 243.685,
        "saikou": 4.69,
        "heikin": 2.87,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 4.425
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 170,
        "ouatsu": 239.975,
        "saikou": 5.04,
        "heikin": 3.08,
        "boshuAvg30d": 166.1,
        "heikinAvg30d": 4.544
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 171,
        "ouatsu": 241.955,
        "saikou": 5.27,
        "heikin": 3.23,
        "boshuAvg30d": 167.1,
        "heikinAvg30d": 4.837
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 234.079,
        "saikou": 5.37,
        "heikin": 3.26,
        "boshuAvg30d": 168.1,
        "heikinAvg30d": 4.922
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 235.998,
        "saikou": 4.69,
        "heikin": 2.84,
        "boshuAvg30d": 168.1,
        "heikinAvg30d": 4.832
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 241.977,
        "saikou": 4.54,
        "heikin": 2.73,
        "boshuAvg30d": 168.1,
        "heikinAvg30d": 4.999
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 176,
        "ouatsu": 253.703,
        "saikou": 3.48,
        "heikin": 2.32,
        "boshuAvg30d": 172.1,
        "heikinAvg30d": 4.569
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 176,
        "ouatsu": 253.703,
        "saikou": 2.1,
        "heikin": 1.17,
        "boshuAvg30d": 173.1,
        "heikinAvg30d": 3.994
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 178,
        "ouatsu": 226.898,
        "saikou": 1.58,
        "heikin": 1.21,
        "boshuAvg30d": 174.1,
        "heikinAvg30d": 4.12
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 179,
        "ouatsu": 265.941,
        "saikou": 2.08,
        "heikin": 1.02,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 3.746
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 179,
        "ouatsu": 218.193,
        "saikou": 2.22,
        "heikin": 1.33,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 3.615
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 179,
        "ouatsu": 204.277,
        "saikou": 2.3,
        "heikin": 1.45,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 3.5
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 179,
        "ouatsu": 182.594,
        "saikou": 2.47,
        "heikin": 1.6,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 3.622
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 179,
        "ouatsu": 192.42,
        "saikou": 2.41,
        "heikin": 1.44,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 3.547
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 179,
        "ouatsu": 194.286,
        "saikou": 2.47,
        "heikin": 1.46,
        "boshuAvg30d": 175.1,
        "heikinAvg30d": 3.852
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 179,
        "ouatsu": 190.649,
        "saikou": 2.59,
        "heikin": 1.51,
        "boshuAvg30d": 174.2,
        "heikinAvg30d": 4.217
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 178,
        "ouatsu": 261.44,
        "saikou": 2.3,
        "heikin": 1.21,
        "boshuAvg30d": 174.1,
        "heikinAvg30d": 4.059
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 176,
        "ouatsu": 290.348,
        "saikou": 2.53,
        "heikin": 1.39,
        "boshuAvg30d": 172.1,
        "heikinAvg30d": 4.202
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 172,
        "ouatsu": 246.764,
        "saikou": 3.5,
        "heikin": 2.43,
        "boshuAvg30d": 168.1,
        "heikinAvg30d": 5.007
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 172,
        "ouatsu": 246.114,
        "saikou": 4.69,
        "heikin": 3.14,
        "boshuAvg30d": 168.1,
        "heikinAvg30d": 5.298
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 172,
        "ouatsu": 251.641,
        "saikou": 5.09,
        "heikin": 3.39,
        "boshuAvg30d": 168.1,
        "heikinAvg30d": 5.441
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 172,
        "ouatsu": 224.836,
        "saikou": 6.22,
        "heikin": 4.07,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 5.842
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 171,
        "ouatsu": 313.017,
        "saikou": 6.7,
        "heikin": 2.94,
        "boshuAvg30d": 167.1,
        "heikinAvg30d": 5.594
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 170,
        "ouatsu": 245.377,
        "saikou": 7.07,
        "heikin": 4.89,
        "boshuAvg30d": 166.1,
        "heikinAvg30d": 5.438
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 169,
        "ouatsu": 240.398,
        "saikou": 7.07,
        "heikin": 4.88,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 5.503
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 169,
        "ouatsu": 245.674,
        "saikou": 7.07,
        "heikin": 4.9,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 5.695
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 169,
        "ouatsu": 247.76,
        "saikou": 6.7,
        "heikin": 4.56,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 5.673
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 169,
        "ouatsu": 242.099,
        "saikou": 6.7,
        "heikin": 4.5,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 5.534
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 169,
        "ouatsu": 263.065,
        "saikou": 6.78,
        "heikin": 4.56,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 5.434
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 169,
        "ouatsu": 278.343,
        "saikou": 6.7,
        "heikin": 4.51,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 5.311
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 169,
        "ouatsu": 262.948,
        "saikou": 6.7,
        "heikin": 4.49,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 5.309
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 170,
        "ouatsu": 269.951,
        "saikou": 6.71,
        "heikin": 4.39,
        "boshuAvg30d": 166.1,
        "heikinAvg30d": 5.218
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 170,
        "ouatsu": 260.5,
        "saikou": 6.59,
        "heikin": 4.34,
        "boshuAvg30d": 166.1,
        "heikinAvg30d": 5.174
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 170,
        "ouatsu": 264.069,
        "saikou": 5.71,
        "heikin": 3.65,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 4.702
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 170,
        "ouatsu": 258.821,
        "saikou": 5.66,
        "heikin": 3.68,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 4.76
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 169,
        "ouatsu": 215.731,
        "saikou": 5.04,
        "heikin": 3.14,
        "boshuAvg30d": 165.1,
        "heikinAvg30d": 3.994
      }
    ]
  }
};
