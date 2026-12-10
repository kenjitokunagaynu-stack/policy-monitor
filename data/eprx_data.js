// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/11〜2026/12/10）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-11",
  "fetchedAt": "2026-12-10",
  "avgWindowLabel": "過去30日平均（2026/11/11〜2026/12/10）",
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
      "boshu": 942,
      "ouatsu": 1529.747,
      "saikou": 9.6,
      "heikin": 2.61,
      "boshuAvg30d": 1106.6,
      "heikinAvg30d": 2.282
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 942,
      "ouatsu": 1514.968,
      "saikou": 9.99,
      "heikin": 3.36,
      "boshuAvg30d": 1106.6,
      "heikinAvg30d": 2.233
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 942,
      "ouatsu": 1424.521,
      "saikou": 10,
      "heikin": 2.94,
      "boshuAvg30d": 1106.6,
      "heikinAvg30d": 2.154
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 941,
      "ouatsu": 1518.54,
      "saikou": 10,
      "heikin": 3.26,
      "boshuAvg30d": 1105.6,
      "heikinAvg30d": 2.164
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 936,
      "ouatsu": 1464.056,
      "saikou": 10,
      "heikin": 3.18,
      "boshuAvg30d": 1099.9,
      "heikinAvg30d": 2.191
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 936,
      "ouatsu": 1552.624,
      "saikou": 9.99,
      "heikin": 3.38,
      "boshuAvg30d": 1099.9,
      "heikinAvg30d": 2.324
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1018,
      "ouatsu": 1736.604,
      "saikou": 9.91,
      "heikin": 3.69,
      "boshuAvg30d": 1110.9,
      "heikinAvg30d": 2.396
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1020,
      "ouatsu": 1670.891,
      "saikou": 10,
      "heikin": 3.68,
      "boshuAvg30d": 1114.2,
      "heikinAvg30d": 2.452
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1021,
      "ouatsu": 1682.397,
      "saikou": 9.91,
      "heikin": 3.89,
      "boshuAvg30d": 1114.6,
      "heikinAvg30d": 2.462
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1023,
      "ouatsu": 1650.26,
      "saikou": 9.9,
      "heikin": 3.61,
      "boshuAvg30d": 1116.6,
      "heikinAvg30d": 2.475
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1023,
      "ouatsu": 1667.15,
      "saikou": 10,
      "heikin": 4.09,
      "boshuAvg30d": 1116.6,
      "heikinAvg30d": 2.551
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1023,
      "ouatsu": 1727.893,
      "saikou": 10,
      "heikin": 3.79,
      "boshuAvg30d": 1116.6,
      "heikinAvg30d": 2.558
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1084,
      "ouatsu": 1724.63,
      "saikou": 9.9,
      "heikin": 2.92,
      "boshuAvg30d": 1176.2,
      "heikinAvg30d": 2.773
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1107,
      "ouatsu": 1746.15,
      "saikou": 9.9,
      "heikin": 3.44,
      "boshuAvg30d": 1200.6,
      "heikinAvg30d": 3.081
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1127,
      "ouatsu": 1659.04,
      "saikou": 10,
      "heikin": 4.06,
      "boshuAvg30d": 1219.9,
      "heikinAvg30d": 3.19
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1141,
      "ouatsu": 1658.998,
      "saikou": 9.9,
      "heikin": 3.68,
      "boshuAvg30d": 1234.6,
      "heikinAvg30d": 3.091
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1141,
      "ouatsu": 1814.933,
      "saikou": 10,
      "heikin": 3.41,
      "boshuAvg30d": 1234.6,
      "heikinAvg30d": 3.017
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1141,
      "ouatsu": 1712.081,
      "saikou": 10,
      "heikin": 3.13,
      "boshuAvg30d": 1234.6,
      "heikinAvg30d": 3.017
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1156,
      "ouatsu": 1674.491,
      "saikou": 10,
      "heikin": 2.53,
      "boshuAvg30d": 1183.6,
      "heikinAvg30d": 2.967
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1161,
      "ouatsu": 1698.668,
      "saikou": 10,
      "heikin": 2.26,
      "boshuAvg30d": 1188.6,
      "heikinAvg30d": 3.04
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1167,
      "ouatsu": 1720.479,
      "saikou": 10,
      "heikin": 2.29,
      "boshuAvg30d": 1190.4,
      "heikinAvg30d": 3.098
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1168,
      "ouatsu": 1669.284,
      "saikou": 10,
      "heikin": 2.08,
      "boshuAvg30d": 1193.4,
      "heikinAvg30d": 3.039
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1164,
      "ouatsu": 1732.37,
      "saikou": 10,
      "heikin": 2.34,
      "boshuAvg30d": 1187.7,
      "heikinAvg30d": 2.991
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1164,
      "ouatsu": 1712.605,
      "saikou": 10,
      "heikin": 2.42,
      "boshuAvg30d": 1187.7,
      "heikinAvg30d": 3.024
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1153,
      "ouatsu": 1606.932,
      "saikou": 10,
      "heikin": 2.2,
      "boshuAvg30d": 1174.3,
      "heikinAvg30d": 2.708
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1153,
      "ouatsu": 1627.731,
      "saikou": 10,
      "heikin": 2.27,
      "boshuAvg30d": 1174.3,
      "heikinAvg30d": 2.791
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1153,
      "ouatsu": 1702.427,
      "saikou": 10,
      "heikin": 2.5,
      "boshuAvg30d": 1174.3,
      "heikinAvg30d": 2.836
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1147,
      "ouatsu": 1654.206,
      "saikou": 10,
      "heikin": 2.78,
      "boshuAvg30d": 1169.6,
      "heikinAvg30d": 2.977
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1146,
      "ouatsu": 1599.697,
      "saikou": 10,
      "heikin": 2.9,
      "boshuAvg30d": 1168.6,
      "heikinAvg30d": 3.035
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1142,
      "ouatsu": 1636.899,
      "saikou": 10,
      "heikin": 2.95,
      "boshuAvg30d": 1163.3,
      "heikinAvg30d": 3.183
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1127,
      "ouatsu": 1816.331,
      "saikou": 9.9,
      "heikin": 2.69,
      "boshuAvg30d": 1214.6,
      "heikinAvg30d": 3.225
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1128,
      "ouatsu": 1890.656,
      "saikou": 9.9,
      "heikin": 3.07,
      "boshuAvg30d": 1214.9,
      "heikinAvg30d": 3.422
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1129,
      "ouatsu": 1966.102,
      "saikou": 9.91,
      "heikin": 3.19,
      "boshuAvg30d": 1215.2,
      "heikinAvg30d": 3.569
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1125,
      "ouatsu": 1940.902,
      "saikou": 9.91,
      "heikin": 3.21,
      "boshuAvg30d": 1212.6,
      "heikinAvg30d": 3.668
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1123,
      "ouatsu": 1814.39,
      "saikou": 9.9,
      "heikin": 3.11,
      "boshuAvg30d": 1210.6,
      "heikinAvg30d": 3.752
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1118,
      "ouatsu": 1823.009,
      "saikou": 10,
      "heikin": 3.27,
      "boshuAvg30d": 1201.7,
      "heikinAvg30d": 3.676
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1114,
      "ouatsu": 1764.649,
      "saikou": 10,
      "heikin": 3.2,
      "boshuAvg30d": 1197.7,
      "heikinAvg30d": 3.579
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1113,
      "ouatsu": 1850.296,
      "saikou": 10,
      "heikin": 3.43,
      "boshuAvg30d": 1197.4,
      "heikinAvg30d": 3.425
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1114,
      "ouatsu": 1830.165,
      "saikou": 10,
      "heikin": 3.1,
      "boshuAvg30d": 1197.7,
      "heikinAvg30d": 3.327
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1111,
      "ouatsu": 1891.645,
      "saikou": 10,
      "heikin": 3.13,
      "boshuAvg30d": 1195.4,
      "heikinAvg30d": 3.195
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1108,
      "ouatsu": 1904.262,
      "saikou": 10,
      "heikin": 2.81,
      "boshuAvg30d": 1189.7,
      "heikinAvg30d": 3.166
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1107,
      "ouatsu": 2045.303,
      "saikou": 10,
      "heikin": 3.02,
      "boshuAvg30d": 1189.4,
      "heikinAvg30d": 3.122
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1017,
      "ouatsu": 1999.264,
      "saikou": 9.7,
      "heikin": 3.24,
      "boshuAvg30d": 1102.9,
      "heikinAvg30d": 3.039
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1018,
      "ouatsu": 2166.295,
      "saikou": 9.91,
      "heikin": 3.46,
      "boshuAvg30d": 1105.2,
      "heikinAvg30d": 2.983
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1018,
      "ouatsu": 1975.801,
      "saikou": 10,
      "heikin": 3.14,
      "boshuAvg30d": 1104.6,
      "heikinAvg30d": 2.932
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1009,
      "ouatsu": 2004.35,
      "saikou": 10,
      "heikin": 3.17,
      "boshuAvg30d": 1096.9,
      "heikinAvg30d": 2.835
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 999,
      "ouatsu": 1932.527,
      "saikou": 9.91,
      "heikin": 3,
      "boshuAvg30d": 1088.2,
      "heikinAvg30d": 2.812
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 991,
      "ouatsu": 1755.615,
      "saikou": 9.91,
      "heikin": 2.51,
      "boshuAvg30d": 1080.2,
      "heikinAvg30d": 2.57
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
        "ouatsu": 28.85,
        "saikou": 9.6,
        "heikin": 8.08,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 4.102
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 73.268,
        "saikou": 9.91,
        "heikin": 9.33,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 4.481
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 32.808,
        "saikou": 10,
        "heikin": 9.2,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 4.352
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 75.258,
        "saikou": 10,
        "heikin": 9.3,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 4.692
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 35.808,
        "saikou": 10,
        "heikin": 8.49,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 4.951
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 35.808,
        "saikou": 9.8,
        "heikin": 9.29,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 4.808
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 80.248,
        "saikou": 9.91,
        "heikin": 9.54,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 5.421
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 35.898,
        "saikou": 10,
        "heikin": 8.57,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 5.665
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 78.258,
        "saikou": 9.91,
        "heikin": 9.51,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 6.228
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 37.798,
        "saikou": 9.9,
        "heikin": 8.99,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 5.92
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 80.248,
        "saikou": 10,
        "heikin": 9.59,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 6.052
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 80.248,
        "saikou": 10,
        "heikin": 9.53,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 5.435
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 34.798,
        "saikou": 9.9,
        "heikin": 9.28,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 5.641
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 34.798,
        "saikou": 9.9,
        "heikin": 8.7,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.954
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 77.248,
        "saikou": 10,
        "heikin": 9.42,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.029
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 30.908,
        "saikou": 9.9,
        "heikin": 9.1,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.151
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 117.258,
        "saikou": 10,
        "heikin": 9.35,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.805
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 74.808,
        "saikou": 9.7,
        "heikin": 8.86,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.103
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 117.258,
        "saikou": 10,
        "heikin": 9.54,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.256
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 117.258,
        "saikou": 10,
        "heikin": 9.43,
        "boshuAvg30d": 52.0,
        "heikinAvg30d": 5.031
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 72.818,
        "saikou": 9.7,
        "heikin": 8.89,
        "boshuAvg30d": 52.0,
        "heikinAvg30d": 5.121
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 74.808,
        "saikou": 9.81,
        "heikin": 8.44,
        "boshuAvg30d": 53.0,
        "heikinAvg30d": 5.132
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 115.358,
        "saikou": 10,
        "heikin": 9.54,
        "boshuAvg30d": 53.0,
        "heikinAvg30d": 5.401
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 117.258,
        "saikou": 9.91,
        "heikin": 9.47,
        "boshuAvg30d": 53.0,
        "heikinAvg30d": 5.578
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 68.968,
        "saikou": 7.89,
        "heikin": 7.62,
        "boshuAvg30d": 52.3,
        "heikinAvg30d": 4.194
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 67,
        "saikou": 8.2,
        "heikin": 8.19,
        "boshuAvg30d": 52.3,
        "heikinAvg30d": 4.572
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 67,
        "saikou": 9.2,
        "heikin": 8.82,
        "boshuAvg30d": 52.3,
        "heikinAvg30d": 5.069
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 67,
        "saikou": 8.9,
        "heikin": 8.52,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 5.413
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 70.918,
        "saikou": 9.7,
        "heikin": 8.56,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 4.759
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 28.94,
        "saikou": 9.9,
        "heikin": 8.75,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 4.757
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 70.94,
        "saikou": 9.9,
        "heikin": 8.66,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.252
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 73.94,
        "saikou": 9.9,
        "heikin": 8.92,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.83
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 121.795,
        "saikou": 9.91,
        "heikin": 9.59,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.466
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 125.663,
        "saikou": 9.91,
        "heikin": 9.57,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.467
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 79.798,
        "saikou": 9.9,
        "heikin": 8.99,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.157
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 123.673,
        "saikou": 10,
        "heikin": 9.59,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.345
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 75.818,
        "saikou": 9.7,
        "heikin": 8.85,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.467
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 123.673,
        "saikou": 10,
        "heikin": 9.57,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.066
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 77.808,
        "saikou": 10,
        "heikin": 9.04,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.082
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 121.773,
        "saikou": 10,
        "heikin": 9.55,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.594
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 72.818,
        "saikou": 9.81,
        "heikin": 7.23,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.403
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 120.673,
        "saikou": 10,
        "heikin": 9.51,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.356
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 77.808,
        "saikou": 9.7,
        "heikin": 8.92,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.722
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 123.673,
        "saikou": 9.91,
        "heikin": 9.5,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 6.115
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 77.808,
        "saikou": 10,
        "heikin": 8.86,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.949
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 77.808,
        "saikou": 10,
        "heikin": 8.74,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 5.757
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 123.673,
        "saikou": 9.91,
        "heikin": 9.55,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.832
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 119.783,
        "saikou": 9.91,
        "heikin": 9.28,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 5.369
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 34,
        "ouatsu": 82.34,
        "saikou": 4.14,
        "heikin": 3.49,
        "boshuAvg30d": 108.3,
        "heikinAvg30d": 4.668
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 34,
        "ouatsu": 82.34,
        "saikou": 5.31,
        "heikin": 3.64,
        "boshuAvg30d": 108.3,
        "heikinAvg30d": 4.926
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 34,
        "ouatsu": 82.436,
        "saikou": 4.27,
        "heikin": 3.42,
        "boshuAvg30d": 108.3,
        "heikinAvg30d": 5.197
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 34,
        "ouatsu": 83.609,
        "saikou": 4.27,
        "heikin": 3.27,
        "boshuAvg30d": 108.3,
        "heikinAvg30d": 5.052
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 33,
        "ouatsu": 80.44,
        "saikou": 4.27,
        "heikin": 3.29,
        "boshuAvg30d": 108.0,
        "heikinAvg30d": 4.747
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 34,
        "ouatsu": 82.073,
        "saikou": 4.24,
        "heikin": 3.27,
        "boshuAvg30d": 108.3,
        "heikinAvg30d": 4.652
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 77.14,
        "saikou": 4.29,
        "heikin": 3.03,
        "boshuAvg30d": 121.7,
        "heikinAvg30d": 4.204
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 80.636,
        "saikou": 4.41,
        "heikin": 2.88,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 3.838
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 84.784,
        "saikou": 4.41,
        "heikin": 2.81,
        "boshuAvg30d": 121.7,
        "heikinAvg30d": 3.952
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 86.434,
        "saikou": 4.37,
        "heikin": 2.74,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 4.144
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 98.434,
        "saikou": 6.9,
        "heikin": 3.63,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 3.952
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 100.334,
        "saikou": 6.6,
        "heikin": 3.34,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 3.835
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 122.534,
        "saikou": 6.24,
        "heikin": 4.3,
        "boshuAvg30d": 129.3,
        "heikinAvg30d": 3.963
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 109.034,
        "saikou": 4.1,
        "heikin": 3.22,
        "boshuAvg30d": 132.3,
        "heikinAvg30d": 3.921
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 112.334,
        "saikou": 4.14,
        "heikin": 3.39,
        "boshuAvg30d": 136.0,
        "heikinAvg30d": 4.394
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 110.834,
        "saikou": 4.24,
        "heikin": 3.41,
        "boshuAvg30d": 138.0,
        "heikinAvg30d": 4.506
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 112.334,
        "saikou": 4.57,
        "heikin": 3.19,
        "boshuAvg30d": 138.0,
        "heikinAvg30d": 4.523
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 110.834,
        "saikou": 5.67,
        "heikin": 3.27,
        "boshuAvg30d": 138.0,
        "heikinAvg30d": 4.699
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 141,
        "ouatsu": 112.334,
        "saikou": 5.02,
        "heikin": 3.29,
        "boshuAvg30d": 79.7,
        "heikinAvg30d": 4.423
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 142,
        "ouatsu": 123.951,
        "saikou": 5.76,
        "heikin": 4.21,
        "boshuAvg30d": 80.7,
        "heikinAvg30d": 4.55
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 144,
        "ouatsu": 118.729,
        "saikou": 6.07,
        "heikin": 4.43,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 4.938
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 145,
        "ouatsu": 78.639,
        "saikou": 6.09,
        "heikin": 4.03,
        "boshuAvg30d": 80.9,
        "heikinAvg30d": 4.979
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 146,
        "ouatsu": 94.594,
        "saikou": 6.45,
        "heikin": 4.61,
        "boshuAvg30d": 81.2,
        "heikinAvg30d": 5.176
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 146,
        "ouatsu": 92.944,
        "saikou": 6.65,
        "heikin": 4.7,
        "boshuAvg30d": 81.2,
        "heikinAvg30d": 5.094
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 142,
        "ouatsu": 89.114,
        "saikou": 8.05,
        "heikin": 5.17,
        "boshuAvg30d": 79.4,
        "heikinAvg30d": 5.515
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 142,
        "ouatsu": 89.244,
        "saikou": 9.2,
        "heikin": 5.66,
        "boshuAvg30d": 79.4,
        "heikinAvg30d": 5.282
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 142,
        "ouatsu": 90.96,
        "saikou": 6.9,
        "heikin": 4.64,
        "boshuAvg30d": 79.4,
        "heikinAvg30d": 4.873
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 141,
        "ouatsu": 94.79,
        "saikou": 6.74,
        "heikin": 4.37,
        "boshuAvg30d": 78.4,
        "heikinAvg30d": 4.938
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 142,
        "ouatsu": 92.86,
        "saikou": 6.12,
        "heikin": 4.45,
        "boshuAvg30d": 78.7,
        "heikinAvg30d": 4.87
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 140,
        "ouatsu": 122.6,
        "saikou": 5.92,
        "heikin": 4.03,
        "boshuAvg30d": 77.4,
        "heikinAvg30d": 3.907
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 110.6,
        "saikou": 5.98,
        "heikin": 3.31,
        "boshuAvg30d": 138.0,
        "heikinAvg30d": 3.588
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 108.986,
        "saikou": 5.98,
        "heikin": 3.54,
        "boshuAvg30d": 138.0,
        "heikinAvg30d": 3.572
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 106.985,
        "saikou": 5.98,
        "heikin": 3.29,
        "boshuAvg30d": 138.0,
        "heikinAvg30d": 3.58
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 75.75,
        "saikou": 5.98,
        "heikin": 3.24,
        "boshuAvg30d": 137.7,
        "heikinAvg30d": 3.193
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 79.05,
        "saikou": 5.98,
        "heikin": 3.27,
        "boshuAvg30d": 136.7,
        "heikinAvg30d": 3.611
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 77.204,
        "saikou": 5.98,
        "heikin": 3.54,
        "boshuAvg30d": 134.7,
        "heikinAvg30d": 3.093
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 80.664,
        "saikou": 10,
        "heikin": 3.28,
        "boshuAvg30d": 134.3,
        "heikinAvg30d": 3.008
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 79.164,
        "saikou": 5.98,
        "heikin": 3.26,
        "boshuAvg30d": 134.3,
        "heikinAvg30d": 2.858
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 78.668,
        "saikou": 5.98,
        "heikin": 3.19,
        "boshuAvg30d": 134.3,
        "heikinAvg30d": 2.976
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 80.664,
        "saikou": 5.98,
        "heikin": 3.31,
        "boshuAvg30d": 133.7,
        "heikinAvg30d": 3.068
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 106.449,
        "saikou": 5.98,
        "heikin": 3.29,
        "boshuAvg30d": 133.3,
        "heikinAvg30d": 3.224
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 108.379,
        "saikou": 4.43,
        "heikin": 3.18,
        "boshuAvg30d": 133.7,
        "heikinAvg30d": 3.318
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 88.334,
        "saikou": 3.12,
        "heikin": 2.42,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 2.644
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 86.534,
        "saikou": 3.25,
        "heikin": 2.42,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 3.079
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 84.538,
        "saikou": 3.5,
        "heikin": 2.57,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 3.228
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 82.638,
        "saikou": 3.85,
        "heikin": 3.28,
        "boshuAvg30d": 46.5,
        "heikinAvg30d": 4.1
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 84.688,
        "saikou": 4.29,
        "heikin": 3.14,
        "boshuAvg30d": 45.2,
        "heikinAvg30d": 4.377
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 82.938,
        "saikou": 4.51,
        "heikin": 3.74,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 5.273
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 467.12,
        "saikou": 1.26,
        "heikin": 0.41,
        "boshuAvg30d": 194.9,
        "heikinAvg30d": 1.164
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 465.549,
        "saikou": 1.89,
        "heikin": 1,
        "boshuAvg30d": 194.9,
        "heikinAvg30d": 1.151
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 460.029,
        "saikou": 1.72,
        "heikin": 0.88,
        "boshuAvg30d": 194.9,
        "heikinAvg30d": 1.092
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 458.798,
        "saikou": 1.5,
        "heikin": 0.72,
        "boshuAvg30d": 194.5,
        "heikinAvg30d": 1.011
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 449.19,
        "saikou": 1.42,
        "heikin": 0.73,
        "boshuAvg30d": 192.9,
        "heikinAvg30d": 0.98
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 488.179,
        "saikou": 1.47,
        "heikin": 0.75,
        "boshuAvg30d": 192.5,
        "heikinAvg30d": 1.113
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 554.087,
        "saikou": 1.7,
        "heikin": 0.82,
        "boshuAvg30d": 190.5,
        "heikinAvg30d": 1.092
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 587.485,
        "saikou": 1.57,
        "heikin": 0.79,
        "boshuAvg30d": 192.5,
        "heikinAvg30d": 1.173
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 537.919,
        "saikou": 1.53,
        "heikin": 0.77,
        "boshuAvg30d": 192.5,
        "heikinAvg30d": 1.093
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 562.504,
        "saikou": 1.31,
        "heikin": 0.73,
        "boshuAvg30d": 193.5,
        "heikinAvg30d": 1.274
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 578.1,
        "saikou": 1.64,
        "heikin": 0.75,
        "boshuAvg30d": 193.5,
        "heikinAvg30d": 1.3
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 559.73,
        "saikou": 1.16,
        "heikin": 0.64,
        "boshuAvg30d": 193.5,
        "heikinAvg30d": 1.353
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 583.491,
        "saikou": 1.08,
        "heikin": 0.44,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.827
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 670.221,
        "saikou": 1.21,
        "heikin": 0.96,
        "boshuAvg30d": 221.9,
        "heikinAvg30d": 2.235
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 584.104,
        "saikou": 1.25,
        "heikin": 0.98,
        "boshuAvg30d": 226.2,
        "heikinAvg30d": 2.423
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 623.028,
        "saikou": 1.41,
        "heikin": 0.97,
        "boshuAvg30d": 230.9,
        "heikinAvg30d": 2.23
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 742.193,
        "saikou": 1.16,
        "heikin": 0.74,
        "boshuAvg30d": 230.9,
        "heikinAvg30d": 1.795
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 727.446,
        "saikou": 1.77,
        "heikin": 1.21,
        "boshuAvg30d": 230.9,
        "heikinAvg30d": 2.324
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 583.369,
        "saikou": 3.39,
        "heikin": 1.22,
        "boshuAvg30d": 221.2,
        "heikinAvg30d": 1.919
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 657.324,
        "saikou": 2.09,
        "heikin": 0.72,
        "boshuAvg30d": 221.2,
        "heikinAvg30d": 1.747
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 734.676,
        "saikou": 2.43,
        "heikin": 1.15,
        "boshuAvg30d": 221.2,
        "heikinAvg30d": 1.624
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 748.583,
        "saikou": 2.48,
        "heikin": 1.03,
        "boshuAvg30d": 220.9,
        "heikinAvg30d": 1.693
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 714.869,
        "saikou": 2.8,
        "heikin": 1.25,
        "boshuAvg30d": 217.2,
        "heikinAvg30d": 1.748
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 681.106,
        "saikou": 3.06,
        "heikin": 1.62,
        "boshuAvg30d": 217.5,
        "heikinAvg30d": 1.863
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 672.507,
        "saikou": 2.05,
        "heikin": 1.24,
        "boshuAvg30d": 216.2,
        "heikinAvg30d": 1.238
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 685.506,
        "saikou": 2.08,
        "heikin": 1.34,
        "boshuAvg30d": 216.2,
        "heikinAvg30d": 1.217
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 682.086,
        "saikou": 2.38,
        "heikin": 1.5,
        "boshuAvg30d": 216.2,
        "heikinAvg30d": 1.502
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 707.898,
        "saikou": 2.29,
        "heikin": 1.41,
        "boshuAvg30d": 215.8,
        "heikinAvg30d": 1.406
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 668.679,
        "saikou": 2,
        "heikin": 1,
        "boshuAvg30d": 215.2,
        "heikinAvg30d": 1.471
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 643.349,
        "saikou": 1.6,
        "heikin": 0.83,
        "boshuAvg30d": 215.2,
        "heikinAvg30d": 1.714
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 663.376,
        "saikou": 1.85,
        "heikin": 0.91,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.787
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 667.845,
        "saikou": 1.69,
        "heikin": 0.8,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.697
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 665.148,
        "saikou": 1.76,
        "heikin": 0.86,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.635
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 663.628,
        "saikou": 2.47,
        "heikin": 1.07,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.708
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 665.765,
        "saikou": 2.41,
        "heikin": 1.1,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.731
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 661.463,
        "saikou": 2.79,
        "heikin": 1.25,
        "boshuAvg30d": 210.0,
        "heikinAvg30d": 1.737
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 676.772,
        "saikou": 2.1,
        "heikin": 1.01,
        "boshuAvg30d": 211.3,
        "heikinAvg30d": 1.471
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 702.625,
        "saikou": 1.98,
        "heikin": 0.95,
        "boshuAvg30d": 211.3,
        "heikinAvg30d": 1.446
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 698.963,
        "saikou": 1.96,
        "heikin": 0.85,
        "boshuAvg30d": 211.3,
        "heikinAvg30d": 1.387
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 708.753,
        "saikou": 2.27,
        "heikin": 0.94,
        "boshuAvg30d": 211.0,
        "heikinAvg30d": 1.287
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 715.977,
        "saikou": 1.95,
        "heikin": 0.84,
        "boshuAvg30d": 210.3,
        "heikinAvg30d": 1.346
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 736.649,
        "saikou": 1.45,
        "heikin": 0.63,
        "boshuAvg30d": 210.3,
        "heikinAvg30d": 1.474
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 654.738,
        "saikou": 0.77,
        "heikin": 0.38,
        "boshuAvg30d": 209.3,
        "heikinAvg30d": 1.306
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 693.033,
        "saikou": 1.72,
        "heikin": 0.7,
        "boshuAvg30d": 209.3,
        "heikinAvg30d": 1.327
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 512.808,
        "saikou": 1.33,
        "heikin": 0.55,
        "boshuAvg30d": 209.3,
        "heikinAvg30d": 1.341
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 615.224,
        "saikou": 1.76,
        "heikin": 0.64,
        "boshuAvg30d": 207.3,
        "heikinAvg30d": 1.548
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 590.517,
        "saikou": 1.93,
        "heikin": 0.86,
        "boshuAvg30d": 205.3,
        "heikinAvg30d": 1.664
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 523.713,
        "saikou": 1.09,
        "heikin": 0.41,
        "boshuAvg30d": 204.3,
        "heikinAvg30d": 1.519
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 280.353,
        "saikou": 5.5,
        "heikin": 1.23,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 2.069
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 214.711,
        "saikou": 5.52,
        "heikin": 1.37,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 1.849
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 200.502,
        "saikou": 4.53,
        "heikin": 2.08,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 1.859
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 230.29,
        "saikou": 5.18,
        "heikin": 2.23,
        "boshuAvg30d": 116.9,
        "heikinAvg30d": 1.897
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 204.292,
        "saikou": 5.18,
        "heikin": 1.8,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 1.944
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 216.213,
        "saikou": 6,
        "heikin": 2.02,
        "boshuAvg30d": 115.9,
        "heikinAvg30d": 1.957
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 238.361,
        "saikou": 4.11,
        "heikin": 1.66,
        "boshuAvg30d": 114.5,
        "heikinAvg30d": 1.939
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 214.577,
        "saikou": 4.57,
        "heikin": 1.73,
        "boshuAvg30d": 114.5,
        "heikinAvg30d": 1.906
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 220.189,
        "saikou": 4.15,
        "heikin": 1.76,
        "boshuAvg30d": 114.5,
        "heikinAvg30d": 1.813
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 200.279,
        "saikou": 5.48,
        "heikin": 1.71,
        "boshuAvg30d": 114.5,
        "heikinAvg30d": 1.853
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 196.51,
        "saikou": 4.11,
        "heikin": 1.75,
        "boshuAvg30d": 114.5,
        "heikinAvg30d": 1.76
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 195.01,
        "saikou": 4.56,
        "heikin": 1.81,
        "boshuAvg30d": 114.5,
        "heikinAvg30d": 1.796
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 190.909,
        "saikou": 5.45,
        "heikin": 1.83,
        "boshuAvg30d": 124.5,
        "heikinAvg30d": 2.048
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 180.033,
        "saikou": 5.21,
        "heikin": 2.47,
        "boshuAvg30d": 129.2,
        "heikinAvg30d": 2.291
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 186.756,
        "saikou": 5.33,
        "heikin": 2.75,
        "boshuAvg30d": 132.2,
        "heikinAvg30d": 2.447
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 187.246,
        "saikou": 5.29,
        "heikin": 3.1,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 2.385
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 176.428,
        "saikou": 4.88,
        "heikin": 2.81,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 2.401
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 176.428,
        "saikou": 4.82,
        "heikin": 2.88,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 2.447
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 178.427,
        "saikou": 4.51,
        "heikin": 2.78,
        "boshuAvg30d": 139.2,
        "heikinAvg30d": 2.347
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 139.426,
        "saikou": 5,
        "heikin": 3,
        "boshuAvg30d": 139.2,
        "heikinAvg30d": 3.207
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 150.582,
        "saikou": 5.66,
        "heikin": 3.73,
        "boshuAvg30d": 139.5,
        "heikinAvg30d": 3.424
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 175.422,
        "saikou": 5.56,
        "heikin": 3.66,
        "boshuAvg30d": 139.2,
        "heikinAvg30d": 3.37
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 183.426,
        "saikou": 5.43,
        "heikin": 3.18,
        "boshuAvg30d": 138.5,
        "heikinAvg30d": 3.287
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 179.536,
        "saikou": 4.63,
        "heikin": 3.18,
        "boshuAvg30d": 137.5,
        "heikinAvg30d": 3.546
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 177.565,
        "saikou": 5.19,
        "heikin": 2.67,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 3.891
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 183.401,
        "saikou": 4.68,
        "heikin": 2.59,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 3.883
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 185.336,
        "saikou": 5.36,
        "heikin": 2.78,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 2.672
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 203.525,
        "saikou": 5.44,
        "heikin": 3.15,
        "boshuAvg30d": 133.2,
        "heikinAvg30d": 2.626
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 154.506,
        "saikou": 9.47,
        "heikin": 3.59,
        "boshuAvg30d": 133.2,
        "heikinAvg30d": 2.705
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 218.574,
        "saikou": 9.47,
        "heikin": 2.95,
        "boshuAvg30d": 133.2,
        "heikinAvg30d": 2.865
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 351.018,
        "saikou": 3.94,
        "heikin": 1.82,
        "boshuAvg30d": 131.5,
        "heikinAvg30d": 2.994
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 351.63,
        "saikou": 9.47,
        "heikin": 2,
        "boshuAvg30d": 131.5,
        "heikinAvg30d": 2.988
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 394.23,
        "saikou": 3.87,
        "heikin": 1.44,
        "boshuAvg30d": 131.5,
        "heikinAvg30d": 3.122
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 419.96,
        "saikou": 3.99,
        "heikin": 1.48,
        "boshuAvg30d": 130.5,
        "heikinAvg30d": 3.836
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 421.86,
        "saikou": 5.01,
        "heikin": 1.75,
        "boshuAvg30d": 130.5,
        "heikinAvg30d": 3.783
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 403.051,
        "saikou": 5.48,
        "heikin": 1.68,
        "boshuAvg30d": 129.9,
        "heikinAvg30d": 3.142
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 351.271,
        "saikou": 5.49,
        "heikin": 1.7,
        "boshuAvg30d": 128.2,
        "heikinAvg30d": 3.474
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 370.496,
        "saikou": 5.61,
        "heikin": 1.68,
        "boshuAvg30d": 127.9,
        "heikinAvg30d": 3.413
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 380.988,
        "saikou": 5.45,
        "heikin": 1.29,
        "boshuAvg30d": 128.2,
        "heikinAvg30d": 2.626
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 440.205,
        "saikou": 5.48,
        "heikin": 1.25,
        "boshuAvg30d": 128.2,
        "heikinAvg30d": 2.634
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 418.084,
        "saikou": 5.55,
        "heikin": 1.26,
        "boshuAvg30d": 128.2,
        "heikinAvg30d": 2.471
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 440.566,
        "saikou": 1.7,
        "heikin": 1.09,
        "boshuAvg30d": 128.2,
        "heikinAvg30d": 2.29
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 403.347,
        "saikou": 1.7,
        "heikin": 1,
        "boshuAvg30d": 129.9,
        "heikinAvg30d": 2.218
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 395.864,
        "saikou": 1.65,
        "heikin": 1.08,
        "boshuAvg30d": 129.9,
        "heikinAvg30d": 2.445
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 420.948,
        "saikou": 1.68,
        "heikin": 1.07,
        "boshuAvg30d": 129.9,
        "heikinAvg30d": 2.472
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 383.555,
        "saikou": 1.68,
        "heikin": 1.2,
        "boshuAvg30d": 128.2,
        "heikinAvg30d": 2.261
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 387.474,
        "saikou": 2.98,
        "heikin": 1.36,
        "boshuAvg30d": 126.9,
        "heikinAvg30d": 2.233
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 381.291,
        "saikou": 2.73,
        "heikin": 1.58,
        "boshuAvg30d": 123.9,
        "heikinAvg30d": 2.07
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
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 5.24
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.24,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.106
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 8.35,
        "heikin": 8.35,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 3.609
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 7.71,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.608
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 7.42,
        "boshuAvg30d": 59.7,
        "heikinAvg30d": 4.263
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.24,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.462
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.21,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 6.304
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 6.85,
        "heikin": 6.85,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 5.287
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 3.9,
        "heikin": 3.67,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.247
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 6.4,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 5.147
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 6.5,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.789
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 6.32,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 5.052
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 7,
        "boshuAvg30d": 64.7,
        "heikinAvg30d": 6.027
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 4.4,
        "heikin": 4.4,
        "boshuAvg30d": 65.7,
        "heikinAvg30d": 5.599
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6.15,
        "heikin": 6.15,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 6.11
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 6.63,
        "boshuAvg30d": 67.7,
        "heikinAvg30d": 5.135
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 11.03,
        "saikou": 8.9,
        "heikin": 2.69,
        "boshuAvg30d": 67.7,
        "heikinAvg30d": 6.618
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 7.95,
        "heikin": 5.16,
        "boshuAvg30d": 67.7,
        "heikinAvg30d": 5.704
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 6.35,
        "heikin": 1.07,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.401
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 5.65,
        "heikin": 1.01,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.375
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.09,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.574
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.23,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.18
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.38,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.368
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 1.98,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.149
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.04,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 4.314
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.05,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 5.294
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 7.14,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.58
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 15.067,
        "saikou": 10,
        "heikin": 3.81,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.489
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 7.81,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 7.375
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 10,
        "heikin": 2.38,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 7.565
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 2.5,
        "heikin": 0.59,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 7.749
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 7.838,
        "saikou": 8.85,
        "heikin": 3.53,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 7.493
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 2.5,
        "heikin": 2.5,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 7.108
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 2.5,
        "heikin": 2.5,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 6.338
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 15.436,
        "saikou": 2.5,
        "heikin": 0.88,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 6.644
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 22.898,
        "saikou": 7.75,
        "heikin": 1.24,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 6.5
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 22.898,
        "saikou": 7.45,
        "heikin": 1.33,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.1
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 17.31,
        "saikou": 6.7,
        "heikin": 1.38,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.287
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 13.728,
        "saikou": 7.45,
        "heikin": 1.87,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.633
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 5.758,
        "saikou": 7.25,
        "heikin": 4.03,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 7.196
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.581
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 6.051
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 5.771
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 4.83
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 6.425
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.7,
        "heikinAvg30d": 6.077
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.7,
        "heikinAvg30d": 6.267
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.7,
        "heikinAvg30d": 4.328
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 184.974,
        "saikou": 8.5,
        "heikin": 3.36,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 3.269
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 184.974,
        "saikou": 8.5,
        "heikin": 3.57,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 2.751
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 181.016,
        "saikou": 8.5,
        "heikin": 3.65,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 2.932
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 182.975,
        "saikou": 8.5,
        "heikin": 3.64,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 2.815
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 182.975,
        "saikou": 8.5,
        "heikin": 3.6,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 3.231
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 159.03,
        "saikou": 9.99,
        "heikin": 4.33,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 3.941
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 4.5,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 4.242
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 148.958,
        "saikou": 8.5,
        "heikin": 5.02,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 4.379
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 148.958,
        "saikou": 8.5,
        "heikin": 4.55,
        "boshuAvg30d": 258.7,
        "heikinAvg30d": 4.06
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 148.958,
        "saikou": 8.5,
        "heikin": 4.64,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 3.652
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 99.593,
        "saikou": 8.5,
        "heikin": 5.7,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 3.619
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 184.984,
        "saikou": 8.5,
        "heikin": 3.59,
        "boshuAvg30d": 259.0,
        "heikinAvg30d": 3.548
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 192.511,
        "saikou": 8.3,
        "heikin": 2.81,
        "boshuAvg30d": 269.0,
        "heikinAvg30d": 3.898
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 168.566,
        "saikou": 7,
        "heikin": 3.15,
        "boshuAvg30d": 273.0,
        "heikinAvg30d": 4.183
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 129.344,
        "saikou": 8.5,
        "heikin": 4.69,
        "boshuAvg30d": 277.7,
        "heikinAvg30d": 4.891
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 125.458,
        "saikou": 8.5,
        "heikin": 4.08,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 4.836
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 131.854,
        "saikou": 10,
        "heikin": 3.9,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 4.925
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 131.854,
        "saikou": 10,
        "heikin": 3.96,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 5.341
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 131.854,
        "saikou": 10,
        "heikin": 3.32,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 5.372
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 130.004,
        "saikou": 10,
        "heikin": 3.9,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 5.395
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 129.869,
        "saikou": 10,
        "heikin": 3.87,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 5.284
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 129.869,
        "saikou": 10,
        "heikin": 3.92,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 5.012
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 171.076,
        "saikou": 10,
        "heikin": 2.97,
        "boshuAvg30d": 279.3,
        "heikinAvg30d": 4.796
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 190.69,
        "saikou": 10,
        "heikin": 2.72,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 4.509
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 181.331,
        "saikou": 10,
        "heikin": 2.59,
        "boshuAvg30d": 278.3,
        "heikinAvg30d": 3.947
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 183.219,
        "saikou": 10,
        "heikin": 2.67,
        "boshuAvg30d": 278.3,
        "heikinAvg30d": 4.068
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 186.9,
        "saikou": 10,
        "heikin": 2.96,
        "boshuAvg30d": 278.3,
        "heikinAvg30d": 4.932
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 80.896,
        "saikou": 10,
        "heikin": 7.1,
        "boshuAvg30d": 278.3,
        "heikinAvg30d": 5.965
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 97.743,
        "saikou": 9.98,
        "heikin": 5.59,
        "boshuAvg30d": 278.3,
        "heikinAvg30d": 6.527
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 78.129,
        "saikou": 9.98,
        "heikin": 6.91,
        "boshuAvg30d": 278.3,
        "heikinAvg30d": 6.573
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 78.129,
        "saikou": 3.45,
        "heikin": 2.74,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 6.162
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 115.485,
        "saikou": 8.93,
        "heikin": 4.43,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 6.192
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 116.64,
        "saikou": 3.45,
        "heikin": 1.27,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 5.383
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 118.304,
        "saikou": 3.5,
        "heikin": 1.39,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 5.123
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 78.129,
        "saikou": 5.4,
        "heikin": 3.28,
        "boshuAvg30d": 277.7,
        "heikinAvg30d": 5.52
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 78.129,
        "saikou": 7.97,
        "heikin": 4.2,
        "boshuAvg30d": 276.7,
        "heikinAvg30d": 5.472
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 76.169,
        "saikou": 7.49,
        "heikin": 5.08,
        "boshuAvg30d": 275.3,
        "heikinAvg30d": 5.706
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 76.169,
        "saikou": 7,
        "heikin": 6.52,
        "boshuAvg30d": 275.3,
        "heikinAvg30d": 5.857
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 78.129,
        "saikou": 7.45,
        "heikin": 7.02,
        "boshuAvg30d": 275.3,
        "heikinAvg30d": 6.254
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 83.149,
        "saikou": 10,
        "heikin": 7.19,
        "boshuAvg30d": 274.3,
        "heikinAvg30d": 5.524
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 81.164,
        "saikou": 10,
        "heikin": 7.51,
        "boshuAvg30d": 273.7,
        "heikinAvg30d": 5.841
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 132.379,
        "saikou": 10,
        "heikin": 3.36,
        "boshuAvg30d": 274.3,
        "heikinAvg30d": 4.934
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 217.958,
        "saikou": 6.59,
        "heikin": 5.06,
        "boshuAvg30d": 274.3,
        "heikinAvg30d": 4.721
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 258.138,
        "saikou": 5.07,
        "heikin": 4.48,
        "boshuAvg30d": 274.3,
        "heikinAvg30d": 4.575
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 258.138,
        "saikou": 5.07,
        "heikin": 5.07,
        "boshuAvg30d": 274.3,
        "heikinAvg30d": 4.647
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 260.008,
        "saikou": 5.24,
        "heikin": 4.68,
        "boshuAvg30d": 272.3,
        "heikinAvg30d": 4.586
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 168.566,
        "saikou": 2.85,
        "heikin": 1.45,
        "boshuAvg30d": 271.0,
        "heikinAvg30d": 4.354
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 127.661,
        "saikou": 3.6,
        "heikin": 1.71,
        "boshuAvg30d": 268.7,
        "heikinAvg30d": 3.796
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 143,
        "ouatsu": 212.566,
        "saikou": 2.67,
        "heikin": 2.39,
        "boshuAvg30d": 110.5,
        "heikinAvg30d": 2.315
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 143,
        "ouatsu": 210.696,
        "saikou": 3.57,
        "heikin": 3.05,
        "boshuAvg30d": 110.5,
        "heikinAvg30d": 2.164
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 143,
        "ouatsu": 200.366,
        "saikou": 2.29,
        "heikin": 1.92,
        "boshuAvg30d": 110.5,
        "heikinAvg30d": 2.164
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 143,
        "ouatsu": 210.31,
        "saikou": 2.46,
        "heikin": 2.24,
        "boshuAvg30d": 110.5,
        "heikinAvg30d": 1.934
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 143,
        "ouatsu": 214.306,
        "saikou": 4.02,
        "heikin": 3.38,
        "boshuAvg30d": 110.5,
        "heikinAvg30d": 1.943
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 143,
        "ouatsu": 214.306,
        "saikou": 4.79,
        "heikin": 3.94,
        "boshuAvg30d": 110.5,
        "heikinAvg30d": 2.174
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 144,
        "ouatsu": 230.358,
        "saikou": 6.02,
        "heikin": 4.83,
        "boshuAvg30d": 110.8,
        "heikinAvg30d": 2.488
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 144,
        "ouatsu": 232.158,
        "saikou": 7.62,
        "heikin": 6,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 3.085
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 144,
        "ouatsu": 232.158,
        "saikou": 7.62,
        "heikin": 6,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 2.914
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 144,
        "ouatsu": 232.158,
        "saikou": 7.62,
        "heikin": 6,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 3.143
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 144,
        "ouatsu": 232.158,
        "saikou": 8.1,
        "heikin": 6.35,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 3.488
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 144,
        "ouatsu": 230.358,
        "saikou": 7.62,
        "heikin": 6,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 3.412
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 146,
        "ouatsu": 232.158,
        "saikou": 7.52,
        "heikin": 5.08,
        "boshuAvg30d": 113.5,
        "heikinAvg30d": 3.541
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 147,
        "ouatsu": 232.158,
        "saikou": 7.62,
        "heikin": 5.24,
        "boshuAvg30d": 114.5,
        "heikinAvg30d": 3.971
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 148,
        "ouatsu": 232.158,
        "saikou": 8.02,
        "heikin": 5.66,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 4.166
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 149,
        "ouatsu": 232.158,
        "saikou": 7.62,
        "heikin": 5.39,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.759
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 149,
        "ouatsu": 230.358,
        "saikou": 3.9,
        "heikin": 3.01,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 4.101
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 149,
        "ouatsu": 230.358,
        "saikou": 5,
        "heikin": 3.07,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.363
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 152,
        "ouatsu": 230.358,
        "saikou": 3.9,
        "heikin": 1.66,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.194
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 153,
        "ouatsu": 218.408,
        "saikou": 3.9,
        "heikin": 1.18,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 2.966
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 154,
        "ouatsu": 222.198,
        "saikou": 3.9,
        "heikin": 1.17,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.981
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 155,
        "ouatsu": 196.532,
        "saikou": 2.29,
        "heikin": 0.83,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.762
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 155,
        "ouatsu": 196.532,
        "saikou": 2.29,
        "heikin": 0.93,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.84
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 155,
        "ouatsu": 198.332,
        "saikou": 2.29,
        "heikin": 1.19,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.64
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 153,
        "ouatsu": 206.492,
        "saikou": 9.99,
        "heikin": 1.21,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.382
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 153,
        "ouatsu": 206.492,
        "saikou": 9.99,
        "heikin": 1.21,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.421
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 153,
        "ouatsu": 206.492,
        "saikou": 2.29,
        "heikin": 1.3,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.631
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 153,
        "ouatsu": 206.492,
        "saikou": 2.29,
        "heikin": 1.29,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 2.86
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 152,
        "ouatsu": 208.292,
        "saikou": 2.69,
        "heikin": 1.31,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 2.883
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 152,
        "ouatsu": 232.158,
        "saikou": 1.43,
        "heikin": 1.26,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 3.191
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 151,
        "ouatsu": 232.158,
        "saikou": 4,
        "heikin": 2.18,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 3.71
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 151,
        "ouatsu": 232.158,
        "saikou": 4.79,
        "heikin": 3.48,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 4.18
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 151,
        "ouatsu": 203.533,
        "saikou": 4.63,
        "heikin": 3.42,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 4.32
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 151,
        "ouatsu": 179.667,
        "saikou": 4.63,
        "heikin": 3.51,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 4.788
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 151,
        "ouatsu": 210.282,
        "saikou": 4.59,
        "heikin": 3.21,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 5.209
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 151,
        "ouatsu": 208.482,
        "saikou": 4,
        "heikin": 3.17,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 5.057
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 150,
        "ouatsu": 209.362,
        "saikou": 5.86,
        "heikin": 3.23,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 5.183
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 150,
        "ouatsu": 209.362,
        "saikou": 5.88,
        "heikin": 3.23,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 4.742
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 150,
        "ouatsu": 211.162,
        "saikou": 5.72,
        "heikin": 3.31,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 4.531
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 150,
        "ouatsu": 211.352,
        "saikou": 5.63,
        "heikin": 3.2,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 4.252
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 150,
        "ouatsu": 235.218,
        "saikou": 5.11,
        "heikin": 3.31,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 4.515
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 150,
        "ouatsu": 235.218,
        "saikou": 4.85,
        "heikin": 3.22,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 4.438
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 149,
        "ouatsu": 237.018,
        "saikou": 4.79,
        "heikin": 3.48,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.969
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 149,
        "ouatsu": 237.018,
        "saikou": 4.79,
        "heikin": 3.59,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.459
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 149,
        "ouatsu": 237.018,
        "saikou": 4.79,
        "heikin": 3.6,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.418
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 148,
        "ouatsu": 235.218,
        "saikou": 4.37,
        "heikin": 3.33,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.037
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 147,
        "ouatsu": 233.598,
        "saikou": 4.37,
        "heikin": 3.31,
        "boshuAvg30d": 113.8,
        "heikinAvg30d": 3.11
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 146,
        "ouatsu": 235.218,
        "saikou": 3.9,
        "heikin": 1.46,
        "boshuAvg30d": 113.5,
        "heikinAvg30d": 2.448
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 80.3,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.861
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 80.3,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.797
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 80.3,
        "saikou": 1.6,
        "heikin": 0.8,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.77
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 82.283,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.774
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 82.283,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.801
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 82.283,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.803
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 79.283,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.792
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 70.783,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.753
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 79.283,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.813
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 79.283,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.828
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 79.283,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.838
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 79.283,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.84
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 48.283,
        "saikou": 1.99,
        "heikin": 1.66,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.878
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 48.283,
        "saikou": 1.99,
        "heikin": 1.66,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 0.915
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 48.283,
        "saikou": 4.57,
        "heikin": 2.12,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 0.894
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 48.283,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 0.879
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 48.283,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 0.894
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 48.283,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 0.819
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 101.283,
        "saikou": 1.7,
        "heikin": 0.98,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 0.845
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 134.783,
        "saikou": 2.51,
        "heikin": 0.89,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 0.825
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 134.783,
        "saikou": 2.51,
        "heikin": 0.89,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 0.814
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 134.783,
        "saikou": 2.51,
        "heikin": 0.89,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 0.871
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 132.8,
        "saikou": 2.51,
        "heikin": 0.89,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 0.901
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 132.8,
        "saikou": 1.7,
        "heikin": 0.82,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 0.89
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 98.8,
        "saikou": 2.51,
        "heikin": 1.36,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 0.897
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 98.8,
        "saikou": 2.51,
        "heikin": 1.36,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 0.905
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 100.783,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 49.0,
        "heikinAvg30d": 0.869
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 100.783,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 48.0,
        "heikinAvg30d": 0.838
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 51.283,
        "saikou": 1.6,
        "heikin": 1.52,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 0.799
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 48.283,
        "saikou": 1.6,
        "heikin": 1.58,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 0.81
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 48.283,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 0.894
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 48.283,
        "saikou": 3.25,
        "heikin": 1.82,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 0.903
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 48.283,
        "saikou": 2.51,
        "heikin": 1.77,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 0.939
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 48.283,
        "saikou": 2.51,
        "heikin": 1.77,
        "boshuAvg30d": 43.7,
        "heikinAvg30d": 0.866
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 48.283,
        "saikou": 4.95,
        "heikin": 1.86,
        "boshuAvg30d": 43.0,
        "heikinAvg30d": 0.902
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 46.3,
        "saikou": 4.9,
        "heikin": 1.87,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 0.851
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 46.3,
        "saikou": 4.5,
        "heikin": 1.84,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.91
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 46.3,
        "saikou": 4.05,
        "heikin": 1.8,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.869
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 46.3,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.886
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 46.3,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.908
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 46.3,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.92
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 46.3,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.916
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 46.3,
        "saikou": 2.51,
        "heikin": 1.76,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.975
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 46.3,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.958
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 48.283,
        "saikou": 1.6,
        "heikin": 1.58,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.947
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 48.283,
        "saikou": 1.6,
        "heikin": 1.58,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.932
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 48.283,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.949
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 48.283,
        "saikou": 1.6,
        "heikin": 1.59,
        "boshuAvg30d": 41.0,
        "heikinAvg30d": 0.895
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 189.346,
        "saikou": 7.43,
        "heikin": 5.87,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.846
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 199.232,
        "saikou": 7.38,
        "heikin": 5.54,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.772
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 185.164,
        "saikou": 7.3,
        "heikin": 5.61,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.684
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 191.119,
        "saikou": 7.33,
        "heikin": 5.11,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.652
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 210.864,
        "saikou": 7.5,
        "heikin": 5.92,
        "boshuAvg30d": 165.3,
        "heikinAvg30d": 3.373
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 270.834,
        "saikou": 7.31,
        "heikin": 4.68,
        "boshuAvg30d": 165.0,
        "heikinAvg30d": 3.651
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 300.326,
        "saikou": 7.5,
        "heikin": 4.95,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.324
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 296.498,
        "saikou": 7.54,
        "heikin": 4.99,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.299
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 296.95,
        "saikou": 7.67,
        "heikin": 5.08,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.335
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 298.948,
        "saikou": 7.72,
        "heikin": 4.97,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.745
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 298.926,
        "saikou": 7.73,
        "heikin": 5.07,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 3.857
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 294.048,
        "saikou": 7.85,
        "heikin": 5.19,
        "boshuAvg30d": 166.0,
        "heikinAvg30d": 4.047
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 316.048,
        "saikou": 7.8,
        "heikin": 4.66,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 4.289
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 299.159,
        "saikou": 8.52,
        "heikin": 5.5,
        "boshuAvg30d": 170.0,
        "heikinAvg30d": 4.724
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 284.915,
        "saikou": 8.7,
        "heikin": 5.78,
        "boshuAvg30d": 171.0,
        "heikinAvg30d": 4.262
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 297.185,
        "saikou": 8.81,
        "heikin": 5.78,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 4.276
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 245.195,
        "saikou": 8.73,
        "heikin": 5.58,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 4.431
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 208.172,
        "saikou": 8.87,
        "heikin": 4.91,
        "boshuAvg30d": 172.0,
        "heikinAvg30d": 4.147
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 196.71,
        "saikou": 8.25,
        "heikin": 4.59,
        "boshuAvg30d": 175.3,
        "heikinAvg30d": 4.061
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 154.616,
        "saikou": 7.92,
        "heikin": 3.53,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 4.046
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 130.887,
        "saikou": 7.35,
        "heikin": 4.19,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 4.194
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 104.711,
        "saikou": 7,
        "heikin": 2.92,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 3.839
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 97.778,
        "saikou": 7,
        "heikin": 2.66,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 3.286
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 94.002,
        "saikou": 2.99,
        "heikin": 1.93,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 2.991
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 86.218,
        "saikou": 5.42,
        "heikin": 2.41,
        "boshuAvg30d": 177.7,
        "heikinAvg30d": 2.759
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 88.132,
        "saikou": 5.42,
        "heikin": 2.39,
        "boshuAvg30d": 177.7,
        "heikinAvg30d": 2.855
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 175.933,
        "saikou": 5.75,
        "heikin": 3.85,
        "boshuAvg30d": 177.7,
        "heikinAvg30d": 3.382
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 177.755,
        "saikou": 7,
        "heikin": 4.37,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 3.912
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 248.479,
        "saikou": 7.81,
        "heikin": 5.07,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 4.34
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 238.929,
        "saikou": 8.09,
        "heikin": 5.18,
        "boshuAvg30d": 174.7,
        "heikinAvg30d": 4.968
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 238.929,
        "saikou": 8.58,
        "heikin": 5.59,
        "boshuAvg30d": 171.3,
        "heikinAvg30d": 4.945
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 284.491,
        "saikou": 9.35,
        "heikin": 5.08,
        "boshuAvg30d": 171.3,
        "heikinAvg30d": 5.625
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 305.59,
        "saikou": 9.77,
        "heikin": 6.35,
        "boshuAvg30d": 171.3,
        "heikinAvg30d": 5.982
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 305.749,
        "saikou": 9.8,
        "heikin": 6.35,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 6.484
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 215.787,
        "saikou": 9.32,
        "heikin": 6.62,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 6.69
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 201.809,
        "saikou": 9.06,
        "heikin": 5.84,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 6.795
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 225.395,
        "saikou": 9.2,
        "heikin": 6,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 6.945
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 225.197,
        "saikou": 9.21,
        "heikin": 6.25,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 6.56
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 244.419,
        "saikou": 8.97,
        "heikin": 5.88,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 6.676
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 193.691,
        "saikou": 8.97,
        "heikin": 5.91,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 6.547
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 224.354,
        "saikou": 8.98,
        "heikin": 5.85,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 6.114
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 221.241,
        "saikou": 8.87,
        "heikin": 5.76,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 6.118
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 269.863,
        "saikou": 8.72,
        "heikin": 5.5,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 5.965
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 321.837,
        "saikou": 8.13,
        "heikin": 5.04,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 5.511
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 332.362,
        "saikou": 7.83,
        "heikin": 4.88,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 5.107
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 297.718,
        "saikou": 7.65,
        "heikin": 4.74,
        "boshuAvg30d": 169.0,
        "heikinAvg30d": 4.719
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 291.83,
        "saikou": 7.54,
        "heikin": 4.73,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 4.358
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 232.83,
        "saikou": 7.27,
        "heikin": 4.71,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 3.867
      }
    ]
  }
};
