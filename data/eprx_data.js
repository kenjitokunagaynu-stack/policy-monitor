// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/21〜2026/12/20）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-21",
  "fetchedAt": "2026-12-21",
  "avgWindowLabel": "過去30日平均（2026/11/21〜2026/12/20）",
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
      "boshu": 988,
      "ouatsu": 1413.156,
      "saikou": 9.91,
      "heikin": 2.49,
      "boshuAvg30d": 1037.9,
      "heikinAvg30d": 2.274
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1505.229,
      "saikou": 9.91,
      "heikin": 2.49,
      "boshuAvg30d": 1037.9,
      "heikinAvg30d": 2.31
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1471.075,
      "saikou": 9.8,
      "heikin": 2.26,
      "boshuAvg30d": 1037.9,
      "heikinAvg30d": 2.167
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1511.318,
      "saikou": 9.91,
      "heikin": 2.45,
      "boshuAvg30d": 1036.9,
      "heikinAvg30d": 2.194
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1523.233,
      "saikou": 9.91,
      "heikin": 2.42,
      "boshuAvg30d": 1031.6,
      "heikinAvg30d": 2.206
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 971,
      "ouatsu": 1621.545,
      "saikou": 9.8,
      "heikin": 1.95,
      "boshuAvg30d": 1031.6,
      "heikinAvg30d": 2.35
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 967,
      "ouatsu": 1736.109,
      "saikou": 9.91,
      "heikin": 2.28,
      "boshuAvg30d": 1039.0,
      "heikinAvg30d": 2.439
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 969,
      "ouatsu": 1707.311,
      "saikou": 9.91,
      "heikin": 2.22,
      "boshuAvg30d": 1041.7,
      "heikinAvg30d": 2.487
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 970,
      "ouatsu": 1665.52,
      "saikou": 9.4,
      "heikin": 1.85,
      "boshuAvg30d": 1042.4,
      "heikinAvg30d": 2.468
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 972,
      "ouatsu": 1752.988,
      "saikou": 9.91,
      "heikin": 2.32,
      "boshuAvg30d": 1044.4,
      "heikinAvg30d": 2.393
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 972,
      "ouatsu": 1692.12,
      "saikou": 9.7,
      "heikin": 1.88,
      "boshuAvg30d": 1044.4,
      "heikinAvg30d": 2.46
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 972,
      "ouatsu": 1646.812,
      "saikou": 10,
      "heikin": 1.93,
      "boshuAvg30d": 1044.4,
      "heikinAvg30d": 2.506
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1033,
      "ouatsu": 1815.37,
      "saikou": 10,
      "heikin": 2.21,
      "boshuAvg30d": 1104.7,
      "heikinAvg30d": 2.614
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1056,
      "ouatsu": 1522.408,
      "saikou": 10,
      "heikin": 2.44,
      "boshuAvg30d": 1128.4,
      "heikinAvg30d": 2.904
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1076,
      "ouatsu": 1508.433,
      "saikou": 10,
      "heikin": 2.85,
      "boshuAvg30d": 1148.7,
      "heikinAvg30d": 3.058
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1090,
      "ouatsu": 1581.252,
      "saikou": 10,
      "heikin": 3.27,
      "boshuAvg30d": 1163.1,
      "heikinAvg30d": 2.975
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1090,
      "ouatsu": 1731.166,
      "saikou": 10,
      "heikin": 3.4,
      "boshuAvg30d": 1163.1,
      "heikinAvg30d": 2.893
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1090,
      "ouatsu": 1468.458,
      "saikou": 10,
      "heikin": 3.48,
      "boshuAvg30d": 1163.1,
      "heikinAvg30d": 2.923
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1049,
      "ouatsu": 1606.929,
      "saikou": 10,
      "heikin": 3.55,
      "boshuAvg30d": 1108.8,
      "heikinAvg30d": 2.801
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1054,
      "ouatsu": 1526.406,
      "saikou": 10,
      "heikin": 2.8,
      "boshuAvg30d": 1113.9,
      "heikinAvg30d": 2.944
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1060,
      "ouatsu": 1627.172,
      "saikou": 9.91,
      "heikin": 2.99,
      "boshuAvg30d": 1113.5,
      "heikinAvg30d": 2.959
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1061,
      "ouatsu": 1475.083,
      "saikou": 10,
      "heikin": 2.62,
      "boshuAvg30d": 1115.5,
      "heikinAvg30d": 2.874
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1057,
      "ouatsu": 1472.748,
      "saikou": 10,
      "heikin": 2.91,
      "boshuAvg30d": 1110.7,
      "heikinAvg30d": 2.774
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1057,
      "ouatsu": 1473.557,
      "saikou": 10,
      "heikin": 2.9,
      "boshuAvg30d": 1110.7,
      "heikinAvg30d": 2.746
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1046,
      "ouatsu": 1492.439,
      "saikou": 10,
      "heikin": 2.44,
      "boshuAvg30d": 1099.9,
      "heikinAvg30d": 2.473
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1046,
      "ouatsu": 1468.097,
      "saikou": 10,
      "heikin": 2.7,
      "boshuAvg30d": 1099.9,
      "heikinAvg30d": 2.535
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1046,
      "ouatsu": 1407.896,
      "saikou": 10,
      "heikin": 2.42,
      "boshuAvg30d": 1099.9,
      "heikinAvg30d": 2.72
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1040,
      "ouatsu": 1500.872,
      "saikou": 10,
      "heikin": 2.45,
      "boshuAvg30d": 1094.6,
      "heikinAvg30d": 2.943
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1039,
      "ouatsu": 1575.366,
      "saikou": 10,
      "heikin": 2.76,
      "boshuAvg30d": 1090.7,
      "heikinAvg30d": 2.92
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1035,
      "ouatsu": 1526.428,
      "saikou": 10,
      "heikin": 2.67,
      "boshuAvg30d": 1086.1,
      "heikinAvg30d": 3.088
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1106,
      "ouatsu": 1538.807,
      "saikou": 10,
      "heikin": 3.24,
      "boshuAvg30d": 1145.7,
      "heikinAvg30d": 3.069
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1107,
      "ouatsu": 1568.269,
      "saikou": 10,
      "heikin": 2.96,
      "boshuAvg30d": 1146.3,
      "heikinAvg30d": 3.261
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1108,
      "ouatsu": 1465.796,
      "saikou": 10,
      "heikin": 3.68,
      "boshuAvg30d": 1146.9,
      "heikinAvg30d": 3.4
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1104,
      "ouatsu": 1345.382,
      "saikou": 10,
      "heikin": 3.54,
      "boshuAvg30d": 1143.6,
      "heikinAvg30d": 3.519
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1072,
      "ouatsu": 1250.106,
      "saikou": 10,
      "heikin": 3.14,
      "boshuAvg30d": 1141.6,
      "heikinAvg30d": 3.542
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1067,
      "ouatsu": 1388.078,
      "saikou": 10,
      "heikin": 3.79,
      "boshuAvg30d": 1136.6,
      "heikinAvg30d": 3.491
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1063,
      "ouatsu": 1375.29,
      "saikou": 10,
      "heikin": 3.55,
      "boshuAvg30d": 1133.1,
      "heikinAvg30d": 3.473
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1062,
      "ouatsu": 1383.355,
      "saikou": 10,
      "heikin": 3.81,
      "boshuAvg30d": 1132.4,
      "heikinAvg30d": 3.392
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1063,
      "ouatsu": 1394.829,
      "saikou": 10,
      "heikin": 3.45,
      "boshuAvg30d": 1133.1,
      "heikinAvg30d": 3.257
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1060,
      "ouatsu": 1485.582,
      "saikou": 10,
      "heikin": 3.61,
      "boshuAvg30d": 1130.4,
      "heikinAvg30d": 3.167
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1057,
      "ouatsu": 1435.58,
      "saikou": 9.95,
      "heikin": 2.73,
      "boshuAvg30d": 1126.1,
      "heikinAvg30d": 3.133
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1056,
      "ouatsu": 1490.955,
      "saikou": 9.95,
      "heikin": 3.33,
      "boshuAvg30d": 1124.9,
      "heikinAvg30d": 3.026
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 966,
      "ouatsu": 1498.495,
      "saikou": 10,
      "heikin": 2.96,
      "boshuAvg30d": 1035.3,
      "heikinAvg30d": 2.929
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 967,
      "ouatsu": 1730.563,
      "saikou": 10,
      "heikin": 4.1,
      "boshuAvg30d": 1036.9,
      "heikinAvg30d": 2.963
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 967,
      "ouatsu": 1456.835,
      "saikou": 9.91,
      "heikin": 3.35,
      "boshuAvg30d": 1036.6,
      "heikinAvg30d": 2.929
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 958,
      "ouatsu": 1562.562,
      "saikou": 9.7,
      "heikin": 2.24,
      "boshuAvg30d": 1028.3,
      "heikinAvg30d": 2.684
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 948,
      "ouatsu": 1628.841,
      "saikou": 9.91,
      "heikin": 2.65,
      "boshuAvg30d": 1018.9,
      "heikinAvg30d": 2.649
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 940,
      "ouatsu": 1386.489,
      "saikou": 9.91,
      "heikin": 2.66,
      "boshuAvg30d": 1010.9,
      "heikinAvg30d": 2.441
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
        "ouatsu": 111.108,
        "saikou": 9.91,
        "heikin": 9.27,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 5.412
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 111.108,
        "saikou": 9.91,
        "heikin": 9.34,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 5.888
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 104.808,
        "saikou": 9.8,
        "heikin": 7.6,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 5.561
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 153.108,
        "saikou": 9.91,
        "heikin": 9.23,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 6.063
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 153.108,
        "saikou": 9.91,
        "heikin": 9.36,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 5.939
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 110.958,
        "saikou": 9.8,
        "heikin": 7.45,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.226
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 151.118,
        "saikou": 9.91,
        "heikin": 9.4,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 6.772
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 151.208,
        "saikou": 9.91,
        "heikin": 9.33,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 6.423
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 110.058,
        "saikou": 9.4,
        "heikin": 7.3,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.873
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 151.208,
        "saikou": 9.91,
        "heikin": 9.33,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.832
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 110.058,
        "saikou": 9.7,
        "heikin": 7.29,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.886
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 110.058,
        "saikou": 9.8,
        "heikin": 7.5,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 6.545
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 149.218,
        "saikou": 9.91,
        "heikin": 9.22,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 6.513
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 148.438,
        "saikou": 9.91,
        "heikin": 9.24,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 6.849
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 102.908,
        "saikou": 9.8,
        "heikin": 7.56,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 6.774
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 146.47,
        "saikou": 9.91,
        "heikin": 9.24,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 7.245
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 146.47,
        "saikou": 9.91,
        "heikin": 9.21,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 6.549
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 102.908,
        "saikou": 9.8,
        "heikin": 7.24,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 6.123
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 146.448,
        "saikou": 9.91,
        "heikin": 9.01,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.363
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 119.058,
        "saikou": 9.8,
        "heikin": 7.13,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.237
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 151.208,
        "saikou": 9.91,
        "heikin": 9.26,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.195
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 79.09,
        "saikou": 9.8,
        "heikin": 7.23,
        "boshuAvg30d": 52.0,
        "heikinAvg30d": 6.197
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 121.208,
        "saikou": 9.91,
        "heikin": 9.35,
        "boshuAvg30d": 52.0,
        "heikinAvg30d": 6.277
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 119.218,
        "saikou": 9.91,
        "heikin": 9.19,
        "boshuAvg30d": 52.0,
        "heikinAvg30d": 6.577
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 68.968,
        "saikou": 7.29,
        "heikin": 6.19,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 4.899
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 115.3,
        "saikou": 9.91,
        "heikin": 8.59,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.259
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 76.032,
        "saikou": 8.6,
        "heikin": 6.41,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.972
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 78,
        "saikou": 8.3,
        "heikin": 6.31,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.061
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 117.268,
        "saikou": 9.91,
        "heikin": 8.72,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.45
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 67,
        "saikou": 8.4,
        "heikin": 6.63,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.645
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 115.3,
        "saikou": 9.91,
        "heikin": 8.9,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.948
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 73.15,
        "saikou": 9.2,
        "heikin": 7.13,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 7.382
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 119.218,
        "saikou": 9.91,
        "heikin": 9.23,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.799
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 79.208,
        "saikou": 9.91,
        "heikin": 9.66,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.003
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 35.968,
        "saikou": 9.8,
        "heikin": 8.51,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.739
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 121.208,
        "saikou": 9.91,
        "heikin": 9.37,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.748
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 75.978,
        "saikou": 9.7,
        "heikin": 7.13,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.214
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 119.218,
        "saikou": 9.91,
        "heikin": 9.18,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.875
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 79.058,
        "saikou": 9.8,
        "heikin": 7.34,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.782
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 121.208,
        "saikou": 9.91,
        "heikin": 9.16,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.281
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 80.018,
        "saikou": 9.4,
        "heikin": 7.16,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.761
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 119.218,
        "saikou": 9.91,
        "heikin": 9.17,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.278
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 79.068,
        "saikou": 9.7,
        "heikin": 6.92,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.61
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 119.218,
        "saikou": 9.91,
        "heikin": 8.96,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.759
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 121.118,
        "saikou": 9.91,
        "heikin": 8.98,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.865
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 84.818,
        "saikou": 9.7,
        "heikin": 6.73,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.243
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 119.218,
        "saikou": 9.91,
        "heikin": 9.11,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 6.676
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 119.218,
        "saikou": 9.91,
        "heikin": 8.79,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.989
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 143.185,
        "saikou": 2.8,
        "heikin": 2.24,
        "boshuAvg30d": 109.9,
        "heikinAvg30d": 4.297
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 150.867,
        "saikou": 2.64,
        "heikin": 1.84,
        "boshuAvg30d": 109.9,
        "heikinAvg30d": 4.656
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 141.288,
        "saikou": 2.64,
        "heikin": 2.01,
        "boshuAvg30d": 109.9,
        "heikinAvg30d": 4.962
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 105.819,
        "saikou": 3.35,
        "heikin": 1.71,
        "boshuAvg30d": 109.9,
        "heikinAvg30d": 4.653
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 97.344,
        "saikou": 3.06,
        "heikin": 1.68,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 4.231
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 106.015,
        "saikou": 3.2,
        "heikin": 1.68,
        "boshuAvg30d": 109.9,
        "heikinAvg30d": 4.286
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 109.814,
        "saikou": 3.14,
        "heikin": 1.75,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.947
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 107.818,
        "saikou": 3.28,
        "heikin": 1.85,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 3.779
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 99.144,
        "saikou": 3.14,
        "heikin": 1.85,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.834
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 141.318,
        "saikou": 2.5,
        "heikin": 1.97,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 4.171
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 145.244,
        "saikou": 2.73,
        "heikin": 2.33,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 4.001
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 157.814,
        "saikou": 2.9,
        "heikin": 2.03,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 3.795
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 119.345,
        "saikou": 3.08,
        "heikin": 1.87,
        "boshuAvg30d": 127.7,
        "heikinAvg30d": 3.911
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 103.916,
        "saikou": 6.14,
        "heikin": 1.7,
        "boshuAvg30d": 130.7,
        "heikinAvg30d": 3.715
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 79.82,
        "saikou": 10,
        "heikin": 4.33,
        "boshuAvg30d": 134.0,
        "heikinAvg30d": 3.87
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 63.485,
        "saikou": 10,
        "heikin": 4.73,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 4.133
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 79.854,
        "saikou": 10,
        "heikin": 4.28,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 4.039
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 77.855,
        "saikou": 10,
        "heikin": 4.42,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 4.368
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 85.814,
        "saikou": 9.95,
        "heikin": 3.8,
        "boshuAvg30d": 74.5,
        "heikinAvg30d": 4.155
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 109.814,
        "saikou": 4.51,
        "heikin": 2.35,
        "boshuAvg30d": 75.5,
        "heikinAvg30d": 4.377
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 154.091,
        "saikou": 4.42,
        "heikin": 2.6,
        "boshuAvg30d": 71.8,
        "heikinAvg30d": 4.723
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 102.151,
        "saikou": 9,
        "heikin": 2.52,
        "boshuAvg30d": 72.8,
        "heikinAvg30d": 4.646
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 106.106,
        "saikou": 9.95,
        "heikin": 2.5,
        "boshuAvg30d": 73.5,
        "heikinAvg30d": 4.747
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 93.536,
        "saikou": 9.95,
        "heikin": 3.23,
        "boshuAvg30d": 73.5,
        "heikinAvg30d": 4.794
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 105.816,
        "saikou": 5.54,
        "heikin": 3.55,
        "boshuAvg30d": 72.0,
        "heikinAvg30d": 5.13
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 111.741,
        "saikou": 5.22,
        "heikin": 3.19,
        "boshuAvg30d": 72.0,
        "heikinAvg30d": 5.053
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 100.308,
        "saikou": 9,
        "heikin": 2.62,
        "boshuAvg30d": 72.0,
        "heikinAvg30d": 4.837
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 65.737,
        "saikou": 9.95,
        "heikin": 2.97,
        "boshuAvg30d": 71.0,
        "heikinAvg30d": 4.909
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 63.672,
        "saikou": 9.95,
        "heikin": 2.86,
        "boshuAvg30d": 68.8,
        "heikinAvg30d": 4.804
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 43.512,
        "saikou": 6.95,
        "heikin": 2.54,
        "boshuAvg30d": 67.1,
        "heikinAvg30d": 3.982
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 49.41,
        "saikou": 9.95,
        "heikin": 2.2,
        "boshuAvg30d": 137.0,
        "heikinAvg30d": 3.458
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 49.41,
        "saikou": 9.95,
        "heikin": 2.27,
        "boshuAvg30d": 137.0,
        "heikinAvg30d": 3.472
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 41.42,
        "saikou": 9.95,
        "heikin": 2.29,
        "boshuAvg30d": 137.0,
        "heikinAvg30d": 3.37
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 11.711,
        "saikou": 9,
        "heikin": 3.71,
        "boshuAvg30d": 136.3,
        "heikinAvg30d": 3.055
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 11.515,
        "saikou": 9.95,
        "heikin": 4.19,
        "boshuAvg30d": 135.3,
        "heikinAvg30d": 3.206
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 19.474,
        "saikou": 9,
        "heikin": 3.24,
        "boshuAvg30d": 133.3,
        "heikinAvg30d": 3.01
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 17.674,
        "saikou": 9.95,
        "heikin": 4.02,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 3.052
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 19.474,
        "saikou": 9,
        "heikin": 3.29,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 2.936
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 19.474,
        "saikou": 9.95,
        "heikin": 3.27,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 3.057
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 19.474,
        "saikou": 9.95,
        "heikin": 3.41,
        "boshuAvg30d": 132.3,
        "heikinAvg30d": 3.164
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 45.259,
        "saikou": 9.95,
        "heikin": 2.39,
        "boshuAvg30d": 131.7,
        "heikinAvg30d": 3.263
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 55.863,
        "saikou": 9.95,
        "heikin": 1.89,
        "boshuAvg30d": 132.3,
        "heikinAvg30d": 3.278
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 58.018,
        "saikou": 3.83,
        "heikin": 1.24,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 2.431
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 80.118,
        "saikou": 2.55,
        "heikin": 1.65,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 3.158
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 83.818,
        "saikou": 2.27,
        "heikin": 1.42,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 2.99
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 69.249,
        "saikou": 1.48,
        "heikin": 1.23,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 4.022
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 69.249,
        "saikou": 1.53,
        "heikin": 1.28,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 4.15
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 69.448,
        "saikou": 1.99,
        "heikin": 1.18,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 4.946
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 274.43,
        "saikou": 0.73,
        "heikin": 0.47,
        "boshuAvg30d": 163.3,
        "heikinAvg30d": 0.861
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 340.087,
        "saikou": 1.2,
        "heikin": 0.56,
        "boshuAvg30d": 163.3,
        "heikinAvg30d": 0.885
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 287.442,
        "saikou": 1.59,
        "heikin": 0.85,
        "boshuAvg30d": 163.3,
        "heikinAvg30d": 0.804
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 308.957,
        "saikou": 1.64,
        "heikin": 0.88,
        "boshuAvg30d": 162.6,
        "heikinAvg30d": 0.786
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 331.746,
        "saikou": 1.41,
        "heikin": 0.74,
        "boshuAvg30d": 161.3,
        "heikinAvg30d": 0.721
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 122,
        "ouatsu": 353.904,
        "saikou": 1.49,
        "heikin": 0.72,
        "boshuAvg30d": 160.6,
        "heikinAvg30d": 0.783
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 120,
        "ouatsu": 381.354,
        "saikou": 1.34,
        "heikin": 0.63,
        "boshuAvg30d": 158.2,
        "heikinAvg30d": 0.737
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 122,
        "ouatsu": 339.451,
        "saikou": 1.2,
        "heikin": 0.65,
        "boshuAvg30d": 160.2,
        "heikinAvg30d": 0.829
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 122,
        "ouatsu": 385.922,
        "saikou": 1.1,
        "heikin": 0.61,
        "boshuAvg30d": 160.2,
        "heikinAvg30d": 0.768
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 123,
        "ouatsu": 398.361,
        "saikou": 1.49,
        "heikin": 0.64,
        "boshuAvg30d": 161.2,
        "heikinAvg30d": 0.745
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 123,
        "ouatsu": 372.506,
        "saikou": 1.36,
        "heikin": 0.74,
        "boshuAvg30d": 161.2,
        "heikinAvg30d": 0.752
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 123,
        "ouatsu": 325.56,
        "saikou": 1.29,
        "heikin": 0.63,
        "boshuAvg30d": 161.2,
        "heikinAvg30d": 0.859
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 144,
        "ouatsu": 472.755,
        "saikou": 2.43,
        "heikin": 0.65,
        "boshuAvg30d": 181.9,
        "heikinAvg30d": 1.242
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 152,
        "ouatsu": 195.049,
        "saikou": 0.52,
        "heikin": 0.42,
        "boshuAvg30d": 189.9,
        "heikinAvg30d": 1.556
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 157,
        "ouatsu": 194.366,
        "saikou": 4,
        "heikin": 0.53,
        "boshuAvg30d": 195.3,
        "heikinAvg30d": 1.764
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 161,
        "ouatsu": 209.381,
        "saikou": 4,
        "heikin": 0.61,
        "boshuAvg30d": 199.6,
        "heikinAvg30d": 1.66
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 161,
        "ouatsu": 248.807,
        "saikou": 1.4,
        "heikin": 0.39,
        "boshuAvg30d": 199.6,
        "heikinAvg30d": 1.285
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 161,
        "ouatsu": 140.163,
        "saikou": 0.64,
        "heikin": 0.53,
        "boshuAvg30d": 199.6,
        "heikinAvg30d": 1.595
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 182,
        "ouatsu": 151.431,
        "saikou": 0.41,
        "heikin": 0.31,
        "boshuAvg30d": 189.8,
        "heikinAvg30d": 1.431
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 182,
        "ouatsu": 153.418,
        "saikou": 7.02,
        "heikin": 1.02,
        "boshuAvg30d": 189.9,
        "heikinAvg30d": 1.385
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 182,
        "ouatsu": 177.397,
        "saikou": 0.95,
        "heikin": 0.54,
        "boshuAvg30d": 189.9,
        "heikinAvg30d": 1.294
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 181,
        "ouatsu": 231.205,
        "saikou": 10,
        "heikin": 3.17,
        "boshuAvg30d": 189.3,
        "heikinAvg30d": 1.289
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 177,
        "ouatsu": 229.645,
        "saikou": 10,
        "heikin": 3.16,
        "boshuAvg30d": 185.5,
        "heikinAvg30d": 1.27
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 178,
        "ouatsu": 225.584,
        "saikou": 10,
        "heikin": 3.18,
        "boshuAvg30d": 186.1,
        "heikinAvg30d": 1.371
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 178,
        "ouatsu": 261.746,
        "saikou": 10,
        "heikin": 2.72,
        "boshuAvg30d": 185.5,
        "heikinAvg30d": 0.875
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 178,
        "ouatsu": 194.593,
        "saikou": 10,
        "heikin": 3.08,
        "boshuAvg30d": 185.5,
        "heikinAvg30d": 0.884
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 178,
        "ouatsu": 198.29,
        "saikou": 10,
        "heikin": 3.09,
        "boshuAvg30d": 185.5,
        "heikinAvg30d": 1.272
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 177,
        "ouatsu": 217.36,
        "saikou": 10,
        "heikin": 3.2,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.318
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 177,
        "ouatsu": 200.876,
        "saikou": 10,
        "heikin": 3.1,
        "boshuAvg30d": 184.5,
        "heikinAvg30d": 1.153
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 177,
        "ouatsu": 240.13,
        "saikou": 10,
        "heikin": 2.67,
        "boshuAvg30d": 184.5,
        "heikinAvg30d": 1.308
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 176,
        "ouatsu": 247.74,
        "saikou": 10,
        "heikin": 3.13,
        "boshuAvg30d": 183.2,
        "heikinAvg30d": 1.139
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 176,
        "ouatsu": 274.003,
        "saikou": 10,
        "heikin": 2.67,
        "boshuAvg30d": 183.1,
        "heikinAvg30d": 1.149
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 176,
        "ouatsu": 181.826,
        "saikou": 1.4,
        "heikin": 0.35,
        "boshuAvg30d": 183.1,
        "heikinAvg30d": 1.158
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 176,
        "ouatsu": 175.016,
        "saikou": 1.4,
        "heikin": 0.36,
        "boshuAvg30d": 183.1,
        "heikinAvg30d": 1.274
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 146,
        "ouatsu": 167.979,
        "saikou": 1.4,
        "heikin": 0.43,
        "boshuAvg30d": 183.1,
        "heikinAvg30d": 1.2
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 146,
        "ouatsu": 220.05,
        "saikou": 10,
        "heikin": 3.31,
        "boshuAvg30d": 183.1,
        "heikinAvg30d": 1.209
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 146,
        "ouatsu": 267.554,
        "saikou": 10,
        "heikin": 2.69,
        "boshuAvg30d": 184.3,
        "heikinAvg30d": 1.044
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 146,
        "ouatsu": 225.542,
        "saikou": 10,
        "heikin": 3.15,
        "boshuAvg30d": 184.3,
        "heikinAvg30d": 1.061
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 146,
        "ouatsu": 225.592,
        "saikou": 10,
        "heikin": 3.14,
        "boshuAvg30d": 184.3,
        "heikinAvg30d": 0.99
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 145,
        "ouatsu": 271.518,
        "saikou": 10,
        "heikin": 2.68,
        "boshuAvg30d": 183.6,
        "heikinAvg30d": 0.942
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 145,
        "ouatsu": 179.517,
        "saikou": 1.4,
        "heikin": 0.35,
        "boshuAvg30d": 183.3,
        "heikinAvg30d": 0.956
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 145,
        "ouatsu": 189.016,
        "saikou": 1.4,
        "heikin": 0.35,
        "boshuAvg30d": 182.8,
        "heikinAvg30d": 0.925
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 144,
        "ouatsu": 187.01,
        "saikou": 1.4,
        "heikin": 0.33,
        "boshuAvg30d": 181.8,
        "heikinAvg30d": 0.779
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 144,
        "ouatsu": 438.247,
        "saikou": 9.03,
        "heikin": 4.02,
        "boshuAvg30d": 181.8,
        "heikinAvg30d": 0.969
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 144,
        "ouatsu": 234.818,
        "saikou": 5.24,
        "heikin": 1.47,
        "boshuAvg30d": 181.8,
        "heikinAvg30d": 0.929
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 142,
        "ouatsu": 349.599,
        "saikou": 3.14,
        "heikin": 1.43,
        "boshuAvg30d": 179.8,
        "heikinAvg30d": 0.977
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 140,
        "ouatsu": 366.564,
        "saikou": 2.55,
        "heikin": 1.23,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.033
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 139,
        "ouatsu": 228.419,
        "saikou": 2.25,
        "heikin": 0.41,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 1.03
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 257.511,
        "saikou": 2.78,
        "heikin": 1.32,
        "boshuAvg30d": 75.3,
        "heikinAvg30d": 1.906
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 273.278,
        "saikou": 2.89,
        "heikin": 1.28,
        "boshuAvg30d": 75.3,
        "heikinAvg30d": 1.636
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 303.984,
        "saikou": 4.5,
        "heikin": 1.48,
        "boshuAvg30d": 75.3,
        "heikinAvg30d": 1.721
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 296.09,
        "saikou": 2.92,
        "heikin": 1.01,
        "boshuAvg30d": 75.0,
        "heikinAvg30d": 1.7
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 294.377,
        "saikou": 2.62,
        "heikin": 1.11,
        "boshuAvg30d": 74.3,
        "heikinAvg30d": 1.732
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 337.774,
        "saikou": 0.88,
        "heikin": 0.72,
        "boshuAvg30d": 74.0,
        "heikinAvg30d": 1.735
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 359.651,
        "saikou": 0.91,
        "heikin": 0.72,
        "boshuAvg30d": 72.3,
        "heikinAvg30d": 1.671
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 348.415,
        "saikou": 0.91,
        "heikin": 0.73,
        "boshuAvg30d": 72.3,
        "heikinAvg30d": 1.693
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 346.321,
        "saikou": 0.82,
        "heikin": 0.61,
        "boshuAvg30d": 72.3,
        "heikinAvg30d": 1.593
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 335.948,
        "saikou": 1.18,
        "heikin": 0.78,
        "boshuAvg30d": 72.3,
        "heikinAvg30d": 1.621
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 342.012,
        "saikou": 0.82,
        "heikin": 0.57,
        "boshuAvg30d": 72.3,
        "heikinAvg30d": 1.503
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 322.098,
        "saikou": 0.73,
        "heikin": 0.55,
        "boshuAvg30d": 72.3,
        "heikinAvg30d": 1.528
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 388.339,
        "saikou": 0.98,
        "heikin": 0.74,
        "boshuAvg30d": 82.3,
        "heikinAvg30d": 1.815
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 384.177,
        "saikou": 1.3,
        "heikin": 1.09,
        "boshuAvg30d": 86.6,
        "heikinAvg30d": 2.186
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 443.065,
        "saikou": 2.1,
        "heikin": 1.83,
        "boshuAvg30d": 89.6,
        "heikinAvg30d": 2.432
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 479.956,
        "saikou": 2,
        "heikin": 1.77,
        "boshuAvg30d": 91.6,
        "heikinAvg30d": 2.233
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 481.751,
        "saikou": 1.85,
        "heikin": 1.67,
        "boshuAvg30d": 91.6,
        "heikinAvg30d": 2.255
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 483.651,
        "saikou": 3.95,
        "heikin": 1.92,
        "boshuAvg30d": 91.6,
        "heikinAvg30d": 2.465
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 459.031,
        "saikou": 2.3,
        "heikin": 1.84,
        "boshuAvg30d": 96.6,
        "heikinAvg30d": 2.288
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 459.031,
        "saikou": 1.98,
        "heikin": 1.78,
        "boshuAvg30d": 96.6,
        "heikinAvg30d": 3.253
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 453.22,
        "saikou": 3.46,
        "heikin": 1.84,
        "boshuAvg30d": 97.3,
        "heikinAvg30d": 3.622
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 409.679,
        "saikou": 3.25,
        "heikin": 1.26,
        "boshuAvg30d": 96.6,
        "heikinAvg30d": 3.562
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 357.627,
        "saikou": 3.08,
        "heikin": 1.35,
        "boshuAvg30d": 96.3,
        "heikinAvg30d": 3.183
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 368.017,
        "saikou": 2.76,
        "heikin": 1.2,
        "boshuAvg30d": 95.3,
        "heikinAvg30d": 3.158
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 369.62,
        "saikou": 3,
        "heikin": 1.41,
        "boshuAvg30d": 91.3,
        "heikinAvg30d": 3.302
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 400.735,
        "saikou": 3.6,
        "heikin": 1.85,
        "boshuAvg30d": 91.3,
        "heikinAvg30d": 3.279
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 351.526,
        "saikou": 2.9,
        "heikin": 1.24,
        "boshuAvg30d": 91.3,
        "heikinAvg30d": 2.533
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 476.017,
        "saikou": 2.22,
        "heikin": 1.15,
        "boshuAvg30d": 90.6,
        "heikinAvg30d": 2.542
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 480.047,
        "saikou": 2.16,
        "heikin": 1.18,
        "boshuAvg30d": 90.6,
        "heikinAvg30d": 2.66
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 481.947,
        "saikou": 2.7,
        "heikin": 1.74,
        "boshuAvg30d": 90.6,
        "heikinAvg30d": 2.765
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 464.115,
        "saikou": 2.76,
        "heikin": 1.88,
        "boshuAvg30d": 89.3,
        "heikinAvg30d": 2.791
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 510.761,
        "saikou": 2.6,
        "heikin": 1.81,
        "boshuAvg30d": 89.3,
        "heikinAvg30d": 2.635
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 476.849,
        "saikou": 3.29,
        "heikin": 2.98,
        "boshuAvg30d": 89.3,
        "heikinAvg30d": 2.856
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 480.67,
        "saikou": 3.86,
        "heikin": 1.87,
        "boshuAvg30d": 88.3,
        "heikinAvg30d": 3.428
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 480.51,
        "saikou": 6.02,
        "heikin": 2.09,
        "boshuAvg30d": 88.3,
        "heikinAvg30d": 3.327
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 494.594,
        "saikou": 5.61,
        "heikin": 1.96,
        "boshuAvg30d": 88.0,
        "heikinAvg30d": 2.747
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 464.046,
        "saikou": 5.66,
        "heikin": 2.41,
        "boshuAvg30d": 86.6,
        "heikinAvg30d": 3.134
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 440.237,
        "saikou": 5.85,
        "heikin": 2.27,
        "boshuAvg30d": 86.0,
        "heikinAvg30d": 3.105
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 450.715,
        "saikou": 5.76,
        "heikin": 1.52,
        "boshuAvg30d": 86.6,
        "heikinAvg30d": 2.29
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 463.536,
        "saikou": 6.19,
        "heikin": 1.99,
        "boshuAvg30d": 86.6,
        "heikinAvg30d": 2.307
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 455.621,
        "saikou": 1.62,
        "heikin": 1.34,
        "boshuAvg30d": 86.6,
        "heikinAvg30d": 2.22
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 463.603,
        "saikou": 5.88,
        "heikin": 1.51,
        "boshuAvg30d": 86.6,
        "heikinAvg30d": 2.093
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 480.374,
        "saikou": 6.14,
        "heikin": 1.63,
        "boshuAvg30d": 88.0,
        "heikinAvg30d": 1.945
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 441.004,
        "saikou": 6.25,
        "heikin": 2.66,
        "boshuAvg30d": 88.0,
        "heikinAvg30d": 2.201
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 417.505,
        "saikou": 6.55,
        "heikin": 2.26,
        "boshuAvg30d": 88.0,
        "heikinAvg30d": 2.197
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 435.647,
        "saikou": 1,
        "heikin": 0.79,
        "boshuAvg30d": 86.6,
        "heikinAvg30d": 1.971
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 448.168,
        "saikou": 3.88,
        "heikin": 0.86,
        "boshuAvg30d": 85.0,
        "heikinAvg30d": 1.998
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 426.266,
        "saikou": 3.51,
        "heikin": 1.74,
        "boshuAvg30d": 82.0,
        "heikinAvg30d": 1.84
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.64
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.619
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 2.77
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 3.344
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 18.076,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 59.3,
        "heikinAvg30d": 4.008
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.077
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 21.618,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 5.096
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 21.072,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 5.175
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 19.374,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.004
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 19.244,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.474
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 21.124,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.006
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.3,
        "heikinAvg30d": 4.179
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 36.082,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 4.346
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 65.3,
        "heikinAvg30d": 4.985
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 31.056,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 4.943
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 28.898,
        "saikou": 2.25,
        "heikin": 2.25,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 4.685
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 28.898,
        "saikou": 6.89,
        "heikin": 6.89,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 5.44
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 28.898,
        "saikou": 9.27,
        "heikin": 9.27,
        "boshuAvg30d": 67.3,
        "heikinAvg30d": 4.851
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.27,
        "heikin": 9.27,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.045
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.116
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 5.77,
        "heikin": 5.77,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.1
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.665
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.122
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 4.318
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 96.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 2.826
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 96.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 3.028
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 56.768,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.301
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 38.876,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 5.843
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 74.196,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 6.619
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 17.624,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.3,
        "heikinAvg30d": 6.654
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.753
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 0.42,
        "heikin": 0.42,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 6.938
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 3.58,
        "heikin": 3.58,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 6.269
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 7.21,
        "heikin": 7.21,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 5.502
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 5.994
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 6.298,
        "saikou": 2.69,
        "heikin": 2.69,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 5.715
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 8.314,
        "saikou": 5.42,
        "heikin": 5.42,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.856
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 7.776,
        "saikou": 5.42,
        "heikin": 5.42,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.913
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 6.31,
        "heikin": 6.31,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.18
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 5.42,
        "heikin": 5.42,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 6.666
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 6.31,
        "heikin": 6.31,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.207
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 7.21,
        "heikin": 7.21,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 5.258
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 13.858,
        "saikou": 7.66,
        "heikin": 7.66,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 4.461
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 4.33,
        "heikin": 4.31,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 4.051
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 7.734,
        "saikou": 4.95,
        "heikin": 3.49,
        "boshuAvg30d": 66.3,
        "heikinAvg30d": 5.353
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 8.728,
        "saikou": 4,
        "heikin": 1.07,
        "boshuAvg30d": 65.3,
        "heikinAvg30d": 4.592
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 6.162,
        "saikou": 3.5,
        "heikin": 1.83,
        "boshuAvg30d": 65.3,
        "heikinAvg30d": 4.344
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 6.532,
        "saikou": 3.25,
        "heikin": 1.59,
        "boshuAvg30d": 64.3,
        "heikinAvg30d": 2.784
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 117.47,
        "saikou": 2.38,
        "heikin": 2.38,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 2.989
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 121.437,
        "saikou": 4,
        "heikin": 2.51,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 2.859
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 119.477,
        "saikou": 4.09,
        "heikin": 2.57,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 2.86
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 117.451,
        "saikou": 2.93,
        "heikin": 2.39,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 2.596
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 117.451,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 3.025
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 117.451,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 3.612
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 131.324,
        "saikou": 0.38,
        "heikin": 0.38,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 3.811
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 131.324,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 263.0,
        "heikinAvg30d": 4.089
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 131.324,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 263.3,
        "heikinAvg30d": 3.543
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 131.324,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 3.116
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 129.641,
        "saikou": 1.9,
        "heikin": 1.9,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 2.981
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 133.814,
        "saikou": 10,
        "heikin": 6.53,
        "boshuAvg30d": 264.0,
        "heikinAvg30d": 2.717
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 134.641,
        "saikou": 10,
        "heikin": 3.87,
        "boshuAvg30d": 274.0,
        "heikinAvg30d": 2.981
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 134.641,
        "saikou": 10,
        "heikin": 10,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 3.319
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 136.324,
        "saikou": 10,
        "heikin": 3.04,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 3.838
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 136.324,
        "saikou": 10,
        "heikin": 3.09,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 3.813
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 131.324,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 4.012
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 131.324,
        "saikou": 3.79,
        "heikin": 2.52,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 4.409
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 131.324,
        "saikou": 2,
        "heikin": 2,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 4.249
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 131.324,
        "saikou": 2.38,
        "heikin": 2.38,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 4.501
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 129.339,
        "saikou": 2.93,
        "heikin": 2.4,
        "boshuAvg30d": 287.0,
        "heikinAvg30d": 4.384
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 129.339,
        "saikou": 2.93,
        "heikin": 2.4,
        "boshuAvg30d": 286.0,
        "heikinAvg30d": 4.26
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 131.324,
        "saikou": 2.93,
        "heikin": 2.4,
        "boshuAvg30d": 284.7,
        "heikinAvg30d": 4.104
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 131.324,
        "saikou": 2.38,
        "heikin": 2.38,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 3.643
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 127.366,
        "saikou": 2.95,
        "heikin": 2.44,
        "boshuAvg30d": 283.7,
        "heikinAvg30d": 3.462
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 129.364,
        "saikou": 2.71,
        "heikin": 2.41,
        "boshuAvg30d": 283.7,
        "heikinAvg30d": 3.59
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 129.364,
        "saikou": 2.38,
        "heikin": 2.38,
        "boshuAvg30d": 283.7,
        "heikinAvg30d": 4.132
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 129.364,
        "saikou": 2.38,
        "heikin": 2.38,
        "boshuAvg30d": 283.7,
        "heikinAvg30d": 5.488
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 129.364,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 283.7,
        "heikinAvg30d": 5.866
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 127.681,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 283.7,
        "heikinAvg30d": 5.922
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 127.681,
        "saikou": 2.38,
        "heikin": 2.38,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 5.451
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 129.364,
        "saikou": 2.38,
        "heikin": 2.38,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 5.538
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 129.364,
        "saikou": 3,
        "heikin": 2.44,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 4.777
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 129.364,
        "saikou": 3.5,
        "heikin": 2.51,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 4.655
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 129.364,
        "saikou": 3,
        "heikin": 2.44,
        "boshuAvg30d": 282.3,
        "heikinAvg30d": 4.947
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 129.364,
        "saikou": 3.5,
        "heikin": 2.47,
        "boshuAvg30d": 281.3,
        "heikinAvg30d": 5.299
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 129.364,
        "saikou": 5,
        "heikin": 2.58,
        "boshuAvg30d": 280.7,
        "heikinAvg30d": 5.359
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 129.364,
        "saikou": 5.5,
        "heikin": 2.61,
        "boshuAvg30d": 280.7,
        "heikinAvg30d": 5.739
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 129.364,
        "saikou": 4.7,
        "heikin": 2.65,
        "boshuAvg30d": 280.7,
        "heikinAvg30d": 5.886
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 129.364,
        "saikou": 2.93,
        "heikin": 2.4,
        "boshuAvg30d": 279.7,
        "heikinAvg30d": 5.913
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 127.379,
        "saikou": 2.38,
        "heikin": 2.38,
        "boshuAvg30d": 279.3,
        "heikinAvg30d": 5.729
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 127.379,
        "saikou": 4.99,
        "heikin": 3.49,
        "boshuAvg30d": 279.7,
        "heikinAvg30d": 4.076
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 125.574,
        "saikou": 5.94,
        "heikin": 3.73,
        "boshuAvg30d": 279.7,
        "heikinAvg30d": 3.845
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 129.364,
        "saikou": 5.4,
        "heikin": 3.83,
        "boshuAvg30d": 279.7,
        "heikinAvg30d": 3.854
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 129.364,
        "saikou": 4.94,
        "heikin": 3.48,
        "boshuAvg30d": 279.7,
        "heikinAvg30d": 3.961
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 123.891,
        "saikou": 3.53,
        "heikin": 2.2,
        "boshuAvg30d": 277.7,
        "heikinAvg30d": 3.833
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 120.005,
        "saikou": 3.53,
        "heikin": 2.41,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 3.289
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 55.582,
        "saikou": 3.53,
        "heikin": 2.96,
        "boshuAvg30d": 273.3,
        "heikinAvg30d": 3.169
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 161.469,
        "saikou": 2.29,
        "heikin": 1.62,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.133
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 161.469,
        "saikou": 3.9,
        "heikin": 1.71,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.011
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 163.089,
        "saikou": 3.9,
        "heikin": 1.71,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.891
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 165.079,
        "saikou": 2.8,
        "heikin": 1.69,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.681
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 165.079,
        "saikou": 2.29,
        "heikin": 1.63,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.722
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 199.641,
        "saikou": 2.29,
        "heikin": 1.44,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.028
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 198.648,
        "saikou": 2.29,
        "heikin": 1.39,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 2.251
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 236.829,
        "saikou": 1.99,
        "heikin": 1.1,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.649
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 182.792,
        "saikou": 1.99,
        "heikin": 1.37,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.423
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 182.08,
        "saikou": 2.29,
        "heikin": 1.59,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.8
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 178.03,
        "saikou": 1.99,
        "heikin": 1.39,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.065
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 175.152,
        "saikou": 1.99,
        "heikin": 1.29,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.016
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 182.792,
        "saikou": 2,
        "heikin": 1.23,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.039
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 192.169,
        "saikou": 1.99,
        "heikin": 1.45,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.194
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 185.748,
        "saikou": 2.4,
        "heikin": 1.77,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 3.69
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 183.565,
        "saikou": 2.41,
        "heikin": 1.9,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.39
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 185.748,
        "saikou": 1.99,
        "heikin": 1.69,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.911
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 147.456,
        "saikou": 2.81,
        "heikin": 2.29,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.219
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 147.456,
        "saikou": 2.81,
        "heikin": 2.29,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.79
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 195.336,
        "saikou": 2.29,
        "heikin": 1.7,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 2.675
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 195.336,
        "saikou": 1.56,
        "heikin": 1.41,
        "boshuAvg30d": 122.5,
        "heikinAvg30d": 2.7
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 181.004,
        "saikou": 2.29,
        "heikin": 1.34,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 2.36
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 174.609,
        "saikou": 2.29,
        "heikin": 1.56,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 2.427
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 174.609,
        "saikou": 2.29,
        "heikin": 1.53,
        "boshuAvg30d": 123.5,
        "heikinAvg30d": 2.246
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 165.026,
        "saikou": 2.29,
        "heikin": 1.4,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 1.934
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 165.026,
        "saikou": 2.29,
        "heikin": 1.39,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 1.958
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 165.026,
        "saikou": 2.29,
        "heikin": 1.41,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.251
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 165.026,
        "saikou": 2.29,
        "heikin": 1.41,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.376
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 165.026,
        "saikou": 2.29,
        "heikin": 1.55,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.417
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 201.619,
        "saikou": 2.29,
        "heikin": 1.47,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 2.693
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 185.748,
        "saikou": 2.69,
        "heikin": 1.72,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.106
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 185.748,
        "saikou": 2.34,
        "heikin": 1.91,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.712
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 185.748,
        "saikou": 3,
        "heikin": 2.1,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 3.974
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 161.882,
        "saikou": 4.15,
        "heikin": 2.4,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.313
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 161.882,
        "saikou": 4.04,
        "heikin": 2.45,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.347
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 161.882,
        "saikou": 3.9,
        "heikin": 2.57,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 4.437
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 162.762,
        "saikou": 5,
        "heikin": 2.59,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.711
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 162.762,
        "saikou": 3.3,
        "heikin": 2.19,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.537
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 162.762,
        "saikou": 4.28,
        "heikin": 2.36,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.294
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 164.752,
        "saikou": 3.09,
        "heikin": 2.03,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.189
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 188.618,
        "saikou": 2.29,
        "heikin": 1.96,
        "boshuAvg30d": 118.5,
        "heikinAvg30d": 4.245
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 183.685,
        "saikou": 2.29,
        "heikin": 1.92,
        "boshuAvg30d": 118.5,
        "heikinAvg30d": 4.131
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 188.618,
        "saikou": 1.69,
        "heikin": 1.6,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.605
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 188.618,
        "saikou": 1.71,
        "heikin": 1.55,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.174
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 159.5,
        "saikou": 1.72,
        "heikin": 1.63,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.225
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 185.662,
        "saikou": 2.29,
        "heikin": 1.67,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 2.914
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 192.495,
        "saikou": 3.1,
        "heikin": 1.63,
        "boshuAvg30d": 115.5,
        "heikinAvg30d": 2.827
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 176.064,
        "saikou": 3.9,
        "heikin": 1.8,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.291
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 111.343,
        "saikou": 1.99,
        "heikin": 1.24,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.853
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 110.343,
        "saikou": 1.7,
        "heikin": 0.88,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.783
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 110.343,
        "saikou": 1.7,
        "heikin": 0.8,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.752
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 112.326,
        "saikou": 1.7,
        "heikin": 1.14,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.754
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 140.326,
        "saikou": 1.99,
        "heikin": 1.12,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.792
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 141.326,
        "saikou": 1.99,
        "heikin": 1.07,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.793
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.05,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.842
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 126.783,
        "saikou": 1.7,
        "heikin": 1.05,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.809
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.05,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.845
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.05,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.868
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.05,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.885
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.05,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.905
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 86.326,
        "saikou": 2.1,
        "heikin": 1.08,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 1.069
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.06,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.101
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.03,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 1.085
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.03,
        "boshuAvg30d": 46.3,
        "heikinAvg30d": 1.06
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 46.3,
        "heikinAvg30d": 1.103
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 46.3,
        "heikinAvg30d": 1.019
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 78.326,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.998
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 78.326,
        "saikou": 2.15,
        "heikin": 1.62,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 1.012
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 106.326,
        "saikou": 1.7,
        "heikin": 1.25,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 0.956
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 94.326,
        "saikou": 1.75,
        "heikin": 1.22,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 0.972
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 115.843,
        "saikou": 1.6,
        "heikin": 1.41,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 0.994
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.42,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 0.966
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.03,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 0.993
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 0.91,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 1.008
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 1.44,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 0.96
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 0.951
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 107.326,
        "saikou": 1.6,
        "heikin": 1.41,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.966
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 107.326,
        "saikou": 1.7,
        "heikin": 1.26,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 0.971
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 80.326,
        "saikou": 1.6,
        "heikin": 1.28,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.087
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 79.326,
        "saikou": 1.6,
        "heikin": 1.14,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.096
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 1.64,
        "heikin": 1.6,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 1.213
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 3.55,
        "heikin": 1.79,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 1.295
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 3.85,
        "heikin": 1.82,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 1.317
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 49.343,
        "saikou": 3.1,
        "heikin": 1.75,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 1.281
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.98,
        "heikin": 2.57,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.314
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.98,
        "heikin": 2.47,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.267
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.98,
        "heikin": 2.42,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.232
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.98,
        "heikin": 2.56,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.272
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.217
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 2.7,
        "heikin": 1.71,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.277
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 83.343,
        "saikou": 1.7,
        "heikin": 1.63,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.091
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 83.343,
        "saikou": 1.7,
        "heikin": 1.62,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 1.04
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 0.86,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 0.981
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 0.8,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 0.933
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 0.67,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 0.978
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 0.68,
        "boshuAvg30d": 42.0,
        "heikinAvg30d": 0.98
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 207.742,
        "saikou": 7.01,
        "heikin": 4.77,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.595
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 207.742,
        "saikou": 6.89,
        "heikin": 4.37,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.382
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 211.746,
        "saikou": 6.88,
        "heikin": 4.35,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.389
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 223.59,
        "saikou": 6.6,
        "heikin": 4.15,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.329
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 205.726,
        "saikou": 6.92,
        "heikin": 4.39,
        "boshuAvg30d": 163.7,
        "heikinAvg30d": 3.311
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 225.578,
        "saikou": 6.65,
        "heikin": 4.19,
        "boshuAvg30d": 163.0,
        "heikinAvg30d": 3.579
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 244.256,
        "saikou": 6.81,
        "heikin": 4.24,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.346
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 244.411,
        "saikou": 6.6,
        "heikin": 4.09,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.48
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 252.259,
        "saikou": 6.81,
        "heikin": 4.25,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.546
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 255.179,
        "saikou": 6.6,
        "heikin": 4.1,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.618
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 255.179,
        "saikou": 6.77,
        "heikin": 4.22,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.832
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 255.092,
        "saikou": 7.07,
        "heikin": 4.42,
        "boshuAvg30d": 164.0,
        "heikinAvg30d": 3.982
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 245.872,
        "saikou": 7.1,
        "heikin": 4.39,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 4.28
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 249.794,
        "saikou": 7.78,
        "heikin": 4.85,
        "boshuAvg30d": 168.0,
        "heikinAvg30d": 4.551
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 249.82,
        "saikou": 9.53,
        "heikin": 5.95,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 4.603
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 247.847,
        "saikou": 10,
        "heikin": 6.42,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.44
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 342.988,
        "saikou": 10,
        "heikin": 5.37,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.392
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 270.877,
        "saikou": 10,
        "heikin": 7.82,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.381
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 378.201,
        "saikou": 10,
        "heikin": 7.58,
        "boshuAvg30d": 173.7,
        "heikinAvg30d": 4.084
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 251.201,
        "saikou": 10,
        "heikin": 6.4,
        "boshuAvg30d": 174.7,
        "heikinAvg30d": 4.081
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 231.357,
        "saikou": 9.21,
        "heikin": 5.79,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 4.374
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 219.391,
        "saikou": 7.94,
        "heikin": 5,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 3.782
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 207.488,
        "saikou": 7.38,
        "heikin": 4.61,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 3.355
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 203.528,
        "saikou": 7.16,
        "heikin": 4.54,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 3.069
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 168.156,
        "saikou": 6.53,
        "heikin": 4.31,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 3.074
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 125.597,
        "saikou": 6.43,
        "heikin": 3.91,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 3.044
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 199.756,
        "saikou": 6.74,
        "heikin": 4.12,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 3.548
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 199.666,
        "saikou": 7.23,
        "heikin": 4.47,
        "boshuAvg30d": 175.3,
        "heikinAvg30d": 4.267
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 237.591,
        "saikou": 7.51,
        "heikin": 4.61,
        "boshuAvg30d": 175.3,
        "heikinAvg30d": 4.176
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 239.589,
        "saikou": 8.28,
        "heikin": 5.21,
        "boshuAvg30d": 173.3,
        "heikinAvg30d": 4.862
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 239.589,
        "saikou": 9.22,
        "heikin": 5.95,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 5.049
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 237.609,
        "saikou": 10,
        "heikin": 6.59,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 5.486
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 251.147,
        "saikou": 10,
        "heikin": 6.99,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 5.639
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 227.307,
        "saikou": 10,
        "heikin": 6.98,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 6.103
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 207.664,
        "saikou": 10,
        "heikin": 6.81,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 6.173
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 185.865,
        "saikou": 10,
        "heikin": 6.71,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 6.046
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 200.255,
        "saikou": 10,
        "heikin": 6.59,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 6.216
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 229.639,
        "saikou": 9.34,
        "heikin": 6.39,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 6.081
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 249.623,
        "saikou": 10,
        "heikin": 6.56,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 6.108
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 237.489,
        "saikou": 10,
        "heikin": 6.19,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 5.857
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 280.927,
        "saikou": 9.31,
        "heikin": 4.95,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 5.689
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 273.95,
        "saikou": 9.34,
        "heikin": 6.63,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 5.639
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 282.632,
        "saikou": 10,
        "heikin": 7.06,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 5.583
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 221.753,
        "saikou": 10,
        "heikin": 6.48,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 5.406
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 217.652,
        "saikou": 9.53,
        "heikin": 6,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 5.016
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 219.642,
        "saikou": 7.91,
        "heikin": 4.92,
        "boshuAvg30d": 167.0,
        "heikinAvg30d": 4.373
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 221.654,
        "saikou": 8.31,
        "heikin": 5.21,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 4.218
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 219.634,
        "saikou": 7.59,
        "heikin": 4.76,
        "boshuAvg30d": 166.7,
        "heikinAvg30d": 3.786
      }
    ]
  }
};
