// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/12〜2026/12/11）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-12",
  "fetchedAt": "2026-12-11",
  "avgWindowLabel": "過去30日平均（2026/11/12〜2026/12/11）",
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
      "ouatsu": 1724.244,
      "saikou": 8.5,
      "heikin": 2.42,
      "boshuAvg30d": 1094.1,
      "heikinAvg30d": 2.276
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 988,
      "ouatsu": 1544.445,
      "saikou": 10,
      "heikin": 2.94,
      "boshuAvg30d": 1094.1,
      "heikinAvg30d": 2.261
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 988,
      "ouatsu": 1651.266,
      "saikou": 10,
      "heikin": 2.7,
      "boshuAvg30d": 1094.1,
      "heikinAvg30d": 2.163
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 987,
      "ouatsu": 1808.205,
      "saikou": 10,
      "heikin": 2.87,
      "boshuAvg30d": 1093.1,
      "heikinAvg30d": 2.193
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 982,
      "ouatsu": 1730.451,
      "saikou": 8.3,
      "heikin": 2.6,
      "boshuAvg30d": 1087.5,
      "heikinAvg30d": 2.197
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 982,
      "ouatsu": 1756.012,
      "saikou": 9.4,
      "heikin": 2.7,
      "boshuAvg30d": 1087.5,
      "heikinAvg30d": 2.346
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 2066.164,
      "saikou": 9.91,
      "heikin": 2.91,
      "boshuAvg30d": 1101.3,
      "heikinAvg30d": 2.422
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 2028.061,
      "saikou": 9.8,
      "heikin": 2.72,
      "boshuAvg30d": 1104.6,
      "heikinAvg30d": 2.468
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 2030.59,
      "saikou": 9.91,
      "heikin": 2.86,
      "boshuAvg30d": 1104.9,
      "heikinAvg30d": 2.491
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 2033.984,
      "saikou": 9.8,
      "heikin": 2.76,
      "boshuAvg30d": 1106.9,
      "heikinAvg30d": 2.478
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 2040.902,
      "saikou": 9.91,
      "heikin": 2.75,
      "boshuAvg30d": 1106.9,
      "heikinAvg30d": 2.58
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1955.909,
      "saikou": 10,
      "heikin": 2.9,
      "boshuAvg30d": 1106.9,
      "heikinAvg30d": 2.564
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1885.357,
      "saikou": 9.8,
      "heikin": 2.86,
      "boshuAvg30d": 1166.7,
      "heikinAvg30d": 2.755
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 2052.488,
      "saikou": 9.91,
      "heikin": 3.15,
      "boshuAvg30d": 1190.9,
      "heikinAvg30d": 3.092
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 2120.738,
      "saikou": 10,
      "heikin": 2.99,
      "boshuAvg30d": 1210.3,
      "heikinAvg30d": 3.205
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 2030.383,
      "saikou": 9.99,
      "heikin": 3.25,
      "boshuAvg30d": 1224.9,
      "heikinAvg30d": 3.106
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 1900.648,
      "saikou": 10,
      "heikin": 3.39,
      "boshuAvg30d": 1224.9,
      "heikinAvg30d": 3.032
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1827.444,
      "saikou": 9.99,
      "heikin": 3.48,
      "boshuAvg30d": 1224.9,
      "heikinAvg30d": 3.017
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1030,
      "ouatsu": 1965.404,
      "saikou": 10,
      "heikin": 2.5,
      "boshuAvg30d": 1176.9,
      "heikinAvg30d": 2.955
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1035,
      "ouatsu": 1942.1,
      "saikou": 9.99,
      "heikin": 2.78,
      "boshuAvg30d": 1181.9,
      "heikinAvg30d": 3.036
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1041,
      "ouatsu": 2036.348,
      "saikou": 10,
      "heikin": 2.4,
      "boshuAvg30d": 1183.7,
      "heikinAvg30d": 3.086
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1042,
      "ouatsu": 1855.972,
      "saikou": 10,
      "heikin": 2.41,
      "boshuAvg30d": 1186.6,
      "heikinAvg30d": 3.049
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1038,
      "ouatsu": 1991.204,
      "saikou": 10,
      "heikin": 2.34,
      "boshuAvg30d": 1181.0,
      "heikinAvg30d": 2.997
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1038,
      "ouatsu": 1983.092,
      "saikou": 9.99,
      "heikin": 2.2,
      "boshuAvg30d": 1181.0,
      "heikinAvg30d": 3.009
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1027,
      "ouatsu": 1943.13,
      "saikou": 9.99,
      "heikin": 1.9,
      "boshuAvg30d": 1167.8,
      "heikinAvg30d": 2.709
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1027,
      "ouatsu": 1884.3,
      "saikou": 9.99,
      "heikin": 1.93,
      "boshuAvg30d": 1167.8,
      "heikinAvg30d": 2.789
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1027,
      "ouatsu": 1839.531,
      "saikou": 9.99,
      "heikin": 2.2,
      "boshuAvg30d": 1167.8,
      "heikinAvg30d": 2.854
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1021,
      "ouatsu": 1756.259,
      "saikou": 9.99,
      "heikin": 2.41,
      "boshuAvg30d": 1163.1,
      "heikinAvg30d": 3.001
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1020,
      "ouatsu": 1684.023,
      "saikou": 9.99,
      "heikin": 2.44,
      "boshuAvg30d": 1162.1,
      "heikinAvg30d": 3.039
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1016,
      "ouatsu": 2013.246,
      "saikou": 9.99,
      "heikin": 2.3,
      "boshuAvg30d": 1156.8,
      "heikinAvg30d": 3.196
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1087,
      "ouatsu": 1875.987,
      "saikou": 9.8,
      "heikin": 2.86,
      "boshuAvg30d": 1205.2,
      "heikinAvg30d": 3.219
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1088,
      "ouatsu": 1661.367,
      "saikou": 9.99,
      "heikin": 3.04,
      "boshuAvg30d": 1205.6,
      "heikinAvg30d": 3.421
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1089,
      "ouatsu": 1599.995,
      "saikou": 9.91,
      "heikin": 3.57,
      "boshuAvg30d": 1206.0,
      "heikinAvg30d": 3.562
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1085,
      "ouatsu": 1417.161,
      "saikou": 9.8,
      "heikin": 3.56,
      "boshuAvg30d": 1203.2,
      "heikinAvg30d": 3.653
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1083,
      "ouatsu": 1520.662,
      "saikou": 9.91,
      "heikin": 3.77,
      "boshuAvg30d": 1201.2,
      "heikinAvg30d": 3.735
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1078,
      "ouatsu": 1471.387,
      "saikou": 10,
      "heikin": 3.71,
      "boshuAvg30d": 1192.4,
      "heikinAvg30d": 3.657
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1443.652,
      "saikou": 9.6,
      "heikin": 3.66,
      "boshuAvg30d": 1188.4,
      "heikinAvg30d": 3.565
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1466.36,
      "saikou": 9.8,
      "heikin": 3.71,
      "boshuAvg30d": 1188.0,
      "heikinAvg30d": 3.414
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1598.848,
      "saikou": 10,
      "heikin": 3.75,
      "boshuAvg30d": 1188.4,
      "heikinAvg30d": 3.313
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1539.243,
      "saikou": 9.8,
      "heikin": 3.49,
      "boshuAvg30d": 1186.0,
      "heikinAvg30d": 3.181
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1809.6,
      "saikou": 9.91,
      "heikin": 3.54,
      "boshuAvg30d": 1180.5,
      "heikinAvg30d": 3.147
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1067,
      "ouatsu": 1644.849,
      "saikou": 10,
      "heikin": 3.23,
      "boshuAvg30d": 1180.1,
      "heikinAvg30d": 3.113
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 977,
      "ouatsu": 1762.929,
      "saikou": 9.5,
      "heikin": 3.09,
      "boshuAvg30d": 1093.6,
      "heikinAvg30d": 3.038
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 978,
      "ouatsu": 1827.277,
      "saikou": 9.65,
      "heikin": 3.03,
      "boshuAvg30d": 1095.9,
      "heikinAvg30d": 3.005
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 978,
      "ouatsu": 1543.52,
      "saikou": 9.4,
      "heikin": 2.94,
      "boshuAvg30d": 1095.2,
      "heikinAvg30d": 2.939
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 969,
      "ouatsu": 1676.392,
      "saikou": 9,
      "heikin": 2.91,
      "boshuAvg30d": 1087.5,
      "heikinAvg30d": 2.837
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 959,
      "ouatsu": 1602.277,
      "saikou": 9.8,
      "heikin": 3.02,
      "boshuAvg30d": 1078.8,
      "heikinAvg30d": 2.809
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 951,
      "ouatsu": 1530.16,
      "saikou": 9.8,
      "heikin": 2.46,
      "boshuAvg30d": 1070.8,
      "heikinAvg30d": 2.556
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
        "ouatsu": 60.858,
        "saikou": 8.5,
        "heikin": 8.18,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.238
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 101.298,
        "saikou": 9.91,
        "heikin": 9.22,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.595
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 102.858,
        "saikou": 9.2,
        "heikin": 8.85,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.358
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 145.288,
        "saikou": 10,
        "heikin": 9.2,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 4.816
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 103.89,
        "saikou": 8.1,
        "heikin": 8.04,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 4.93
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 105.858,
        "saikou": 9.4,
        "heikin": 8.96,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 4.958
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 150.238,
        "saikou": 9.91,
        "heikin": 9.51,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 5.5
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 107.898,
        "saikou": 9.8,
        "heikin": 8.23,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 5.657
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 152.228,
        "saikou": 9.91,
        "heikin": 9.42,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 6.295
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 109.798,
        "saikou": 9.8,
        "heikin": 8.51,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 5.934
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 152.228,
        "saikou": 9.91,
        "heikin": 9.47,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 6.151
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 152.228,
        "saikou": 10,
        "heikin": 9.42,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 5.538
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 106.798,
        "saikou": 9.8,
        "heikin": 8.94,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 5.794
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 149.228,
        "saikou": 9.91,
        "heikin": 9.28,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.087
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 106.798,
        "saikou": 10,
        "heikin": 8.44,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.05
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 147.328,
        "saikou": 9.91,
        "heikin": 9.44,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 6.226
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 104.808,
        "saikou": 10,
        "heikin": 8.54,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.802
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 147.238,
        "saikou": 9.91,
        "heikin": 9.54,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.157
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 104.808,
        "saikou": 10,
        "heikin": 8.92,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.298
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 145.248,
        "saikou": 9.91,
        "heikin": 9.43,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 5.251
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 104.808,
        "saikou": 10,
        "heikin": 8.86,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 5.27
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 104.808,
        "saikou": 10,
        "heikin": 8.44,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 5.332
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 158.338,
        "saikou": 10,
        "heikin": 8.36,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 5.593
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 201.238,
        "saikou": 9.91,
        "heikin": 6.01,
        "boshuAvg30d": 52.9,
        "heikinAvg30d": 5.78
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 140.968,
        "saikou": 8.5,
        "heikin": 3,
        "boshuAvg30d": 52.3,
        "heikinAvg30d": 4.338
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 182.968,
        "saikou": 8.2,
        "heikin": 3.15,
        "boshuAvg30d": 52.3,
        "heikinAvg30d": 4.734
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 135.968,
        "saikou": 9.2,
        "heikin": 4.9,
        "boshuAvg30d": 52.3,
        "heikinAvg30d": 5.266
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 98.968,
        "saikou": 8.9,
        "heikin": 8.43,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 5.563
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 98.968,
        "saikou": 8.7,
        "heikin": 8.32,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 4.778
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 100.958,
        "saikou": 8.7,
        "heikin": 8.28,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 4.846
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 102.908,
        "saikou": 9.8,
        "heikin": 8.6,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 5.298
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 105.908,
        "saikou": 9.8,
        "heikin": 8.85,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.872
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 156.198,
        "saikou": 9.91,
        "heikin": 9.57,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.545
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 109.798,
        "saikou": 9.8,
        "heikin": 8.83,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.56
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 156.108,
        "saikou": 9.91,
        "heikin": 9.56,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.201
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 156.108,
        "saikou": 10,
        "heikin": 9.58,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.405
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 107.808,
        "saikou": 9.6,
        "heikin": 8.93,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.562
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 107.808,
        "saikou": 9.8,
        "heikin": 8.84,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.197
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 156.108,
        "saikou": 10,
        "heikin": 9.55,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.134
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 103.918,
        "saikou": 9.8,
        "heikin": 8.69,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.67
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 153.108,
        "saikou": 9.91,
        "heikin": 8.58,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.491
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 62.808,
        "saikou": 10,
        "heikin": 8.92,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.443
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 103.868,
        "saikou": 9.5,
        "heikin": 8.67,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.878
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 103.868,
        "saikou": 9.2,
        "heikin": 8.67,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 6.264
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 101.968,
        "saikou": 9.4,
        "heikin": 8.64,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.003
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 101.968,
        "saikou": 9,
        "heikin": 8.52,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 5.803
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 103.918,
        "saikou": 9.8,
        "heikin": 8.96,
        "boshuAvg30d": 50.3,
        "heikinAvg30d": 5.991
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 103.918,
        "saikou": 9.8,
        "heikin": 8.29,
        "boshuAvg30d": 51.3,
        "heikinAvg30d": 5.437
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 94.34,
        "saikou": 4.31,
        "heikin": 2.98,
        "boshuAvg30d": 105.3,
        "heikinAvg30d": 4.682
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 101.346,
        "saikou": 10,
        "heikin": 5.37,
        "boshuAvg30d": 105.3,
        "heikinAvg30d": 4.947
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 92.476,
        "saikou": 10,
        "heikin": 7.63,
        "boshuAvg30d": 105.3,
        "heikinAvg30d": 5.205
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 94.436,
        "saikou": 10,
        "heikin": 6.67,
        "boshuAvg30d": 105.3,
        "heikinAvg30d": 5.055
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 120.396,
        "saikou": 7.32,
        "heikin": 4.36,
        "boshuAvg30d": 105.0,
        "heikinAvg30d": 4.753
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 120.496,
        "saikou": 6.89,
        "heikin": 4.13,
        "boshuAvg30d": 105.3,
        "heikinAvg30d": 4.663
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 118.896,
        "saikou": 6.89,
        "heikin": 4.09,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 4.207
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 120.396,
        "saikou": 7.03,
        "heikin": 4.55,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 3.845
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 124.394,
        "saikou": 7.03,
        "heikin": 4.71,
        "boshuAvg30d": 121.5,
        "heikinAvg30d": 3.955
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 122.594,
        "saikou": 6.89,
        "heikin": 4.71,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 4.142
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 124.394,
        "saikou": 7.09,
        "heikin": 5,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 3.958
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 122.744,
        "saikou": 6.64,
        "heikin": 3.98,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 3.845
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 126.294,
        "saikou": 6.64,
        "heikin": 3.85,
        "boshuAvg30d": 129.2,
        "heikinAvg30d": 3.982
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 133.664,
        "saikou": 6.64,
        "heikin": 3.52,
        "boshuAvg30d": 132.2,
        "heikinAvg30d": 3.893
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 136.647,
        "saikou": 6.64,
        "heikin": 3.83,
        "boshuAvg30d": 135.8,
        "heikinAvg30d": 4.363
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 133.499,
        "saikou": 6.57,
        "heikin": 3.93,
        "boshuAvg30d": 137.8,
        "heikinAvg30d": 4.499
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 134.999,
        "saikou": 6.64,
        "heikin": 3.7,
        "boshuAvg30d": 137.8,
        "heikinAvg30d": 4.517
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 133.664,
        "saikou": 6.75,
        "heikin": 4.03,
        "boshuAvg30d": 137.8,
        "heikinAvg30d": 4.689
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 159.164,
        "saikou": 4.45,
        "heikin": 3.03,
        "boshuAvg30d": 82.4,
        "heikinAvg30d": 4.415
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 136.735,
        "saikou": 4.78,
        "heikin": 3.71,
        "boshuAvg30d": 83.4,
        "heikinAvg30d": 4.527
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 132.816,
        "saikou": 5.4,
        "heikin": 3.44,
        "boshuAvg30d": 82.5,
        "heikinAvg30d": 4.939
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 103.076,
        "saikou": 6.09,
        "heikin": 3.27,
        "boshuAvg30d": 83.5,
        "heikinAvg30d": 4.999
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 101.814,
        "saikou": 6.4,
        "heikin": 3.81,
        "boshuAvg30d": 83.9,
        "heikinAvg30d": 5.212
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 105.806,
        "saikou": 6.4,
        "heikin": 4.96,
        "boshuAvg30d": 83.9,
        "heikinAvg30d": 5.141
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 103.81,
        "saikou": 6.09,
        "heikin": 3.55,
        "boshuAvg30d": 82.1,
        "heikinAvg30d": 5.498
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 103.81,
        "saikou": 6.4,
        "heikin": 3.88,
        "boshuAvg30d": 82.1,
        "heikinAvg30d": 5.31
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 107.456,
        "saikou": 4.66,
        "heikin": 2.91,
        "boshuAvg30d": 82.1,
        "heikinAvg30d": 4.881
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 107.42,
        "saikou": 4.16,
        "heikin": 4.06,
        "boshuAvg30d": 81.1,
        "heikinAvg30d": 4.97
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 107.42,
        "saikou": 5.16,
        "heikin": 3.72,
        "boshuAvg30d": 81.5,
        "heikinAvg30d": 4.885
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 133.204,
        "saikou": 6.09,
        "heikin": 3.37,
        "boshuAvg30d": 80.1,
        "heikinAvg30d": 3.936
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 137.16,
        "saikou": 6.78,
        "heikin": 3.98,
        "boshuAvg30d": 137.9,
        "heikinAvg30d": 3.582
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 137.196,
        "saikou": 6.75,
        "heikin": 4.72,
        "boshuAvg30d": 137.9,
        "heikinAvg30d": 3.563
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 137.196,
        "saikou": 6.73,
        "heikin": 3.89,
        "boshuAvg30d": 137.9,
        "heikinAvg30d": 3.569
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 105.956,
        "saikou": 6.64,
        "heikin": 3.57,
        "boshuAvg30d": 137.5,
        "heikinAvg30d": 3.197
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 105.61,
        "saikou": 6.64,
        "heikin": 3.78,
        "boshuAvg30d": 136.5,
        "heikinAvg30d": 3.596
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 104.11,
        "saikou": 6.63,
        "heikin": 3.83,
        "boshuAvg30d": 134.5,
        "heikinAvg30d": 3.13
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 105.574,
        "saikou": 6.64,
        "heikin": 3.58,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 3.044
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 102.274,
        "saikou": 6.66,
        "heikin": 3.98,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 2.907
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 105.259,
        "saikou": 6.63,
        "heikin": 3.86,
        "boshuAvg30d": 134.2,
        "heikinAvg30d": 3.024
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 105.228,
        "saikou": 6.64,
        "heikin": 3.55,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 3.131
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 131.013,
        "saikou": 6.75,
        "heikin": 4.72,
        "boshuAvg30d": 133.2,
        "heikinAvg30d": 3.273
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 131.013,
        "saikou": 6.76,
        "heikin": 3.64,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 3.35
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 134.968,
        "saikou": 4.6,
        "heikin": 2.4,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 2.705
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 134.968,
        "saikou": 5.03,
        "heikin": 4.1,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 3.137
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 124.494,
        "saikou": 4.79,
        "heikin": 2.85,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 3.271
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 96.598,
        "saikou": 6.03,
        "heikin": 4.82,
        "boshuAvg30d": 46.4,
        "heikinAvg30d": 4.149
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 98.434,
        "saikou": 8.46,
        "heikin": 5.99,
        "boshuAvg30d": 45.0,
        "heikinAvg30d": 4.4
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 96.934,
        "saikou": 7.21,
        "heikin": 5.43,
        "boshuAvg30d": 44.4,
        "heikinAvg30d": 5.308
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 584.621,
        "saikou": 1.99,
        "heikin": 0.89,
        "boshuAvg30d": 190.3,
        "heikinAvg30d": 1.117
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 359.311,
        "saikou": 1.5,
        "heikin": 0.75,
        "boshuAvg30d": 190.3,
        "heikinAvg30d": 1.116
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 463.885,
        "saikou": 1.62,
        "heikin": 0.47,
        "boshuAvg30d": 190.3,
        "heikinAvg30d": 1.055
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 574.834,
        "saikou": 1.32,
        "heikin": 0.76,
        "boshuAvg30d": 189.9,
        "heikinAvg30d": 0.972
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 519.868,
        "saikou": 1.59,
        "heikin": 0.58,
        "boshuAvg30d": 188.3,
        "heikinAvg30d": 0.94
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 542.475,
        "saikou": 2.12,
        "heikin": 0.68,
        "boshuAvg30d": 187.9,
        "heikinAvg30d": 1.078
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 619.976,
        "saikou": 1.53,
        "heikin": 0.51,
        "boshuAvg30d": 185.9,
        "heikinAvg30d": 1.057
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 649.826,
        "saikou": 0.85,
        "heikin": 0.46,
        "boshuAvg30d": 187.9,
        "heikinAvg30d": 1.139
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 584.734,
        "saikou": 0.53,
        "heikin": 0.36,
        "boshuAvg30d": 187.9,
        "heikinAvg30d": 1.058
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 652.21,
        "saikou": 0.43,
        "heikin": 0.32,
        "boshuAvg30d": 188.9,
        "heikinAvg30d": 1.241
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 616.869,
        "saikou": 0.39,
        "heikin": 0.22,
        "boshuAvg30d": 188.9,
        "heikinAvg30d": 1.26
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 530.943,
        "saikou": 2.92,
        "heikin": 0.51,
        "boshuAvg30d": 188.9,
        "heikinAvg30d": 1.286
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 506.002,
        "saikou": 3.11,
        "heikin": 0.94,
        "boshuAvg30d": 209.3,
        "heikinAvg30d": 1.733
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 603.278,
        "saikou": 1.87,
        "heikin": 1.06,
        "boshuAvg30d": 217.3,
        "heikinAvg30d": 2.17
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 630.737,
        "saikou": 1.48,
        "heikin": 0.94,
        "boshuAvg30d": 221.7,
        "heikinAvg30d": 2.363
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 607.678,
        "saikou": 2.62,
        "heikin": 1.31,
        "boshuAvg30d": 226.3,
        "heikinAvg30d": 2.167
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 674.723,
        "saikou": 1.4,
        "heikin": 0.68,
        "boshuAvg30d": 226.3,
        "heikinAvg30d": 1.757
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 624.756,
        "saikou": 2.07,
        "heikin": 1.08,
        "boshuAvg30d": 226.3,
        "heikinAvg30d": 2.252
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 777.015,
        "saikou": 1.59,
        "heikin": 0.68,
        "boshuAvg30d": 216.7,
        "heikinAvg30d": 1.906
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 726.71,
        "saikou": 2.47,
        "heikin": 1.27,
        "boshuAvg30d": 216.7,
        "heikinAvg30d": 1.709
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 740.15,
        "saikou": 1.71,
        "heikin": 1.11,
        "boshuAvg30d": 216.7,
        "heikinAvg30d": 1.587
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 726.183,
        "saikou": 1.98,
        "heikin": 1.28,
        "boshuAvg30d": 216.3,
        "heikinAvg30d": 1.704
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 699.975,
        "saikou": 1.74,
        "heikin": 1.11,
        "boshuAvg30d": 212.6,
        "heikinAvg30d": 1.754
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 652.92,
        "saikou": 1.86,
        "heikin": 0.71,
        "boshuAvg30d": 212.9,
        "heikinAvg30d": 1.816
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 691.767,
        "saikou": 1.88,
        "heikin": 1.08,
        "boshuAvg30d": 211.7,
        "heikinAvg30d": 1.257
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 623.157,
        "saikou": 1.83,
        "heikin": 1.13,
        "boshuAvg30d": 211.7,
        "heikinAvg30d": 1.235
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 672.131,
        "saikou": 2,
        "heikin": 1.23,
        "boshuAvg30d": 211.7,
        "heikinAvg30d": 1.534
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 637.909,
        "saikou": 1.98,
        "heikin": 1.25,
        "boshuAvg30d": 211.3,
        "heikinAvg30d": 1.429
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 535.885,
        "saikou": 1.74,
        "heikin": 0.97,
        "boshuAvg30d": 210.7,
        "heikinAvg30d": 1.423
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 662.248,
        "saikou": 2.2,
        "heikin": 1.28,
        "boshuAvg30d": 210.7,
        "heikinAvg30d": 1.669
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 625.772,
        "saikou": 1.49,
        "heikin": 0.9,
        "boshuAvg30d": 209.4,
        "heikinAvg30d": 1.743
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 587.563,
        "saikou": 1.47,
        "heikin": 0.48,
        "boshuAvg30d": 209.4,
        "heikinAvg30d": 1.664
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 440.656,
        "saikou": 1.48,
        "heikin": 0.69,
        "boshuAvg30d": 209.4,
        "heikinAvg30d": 1.595
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 406.247,
        "saikou": 1.22,
        "heikin": 0.68,
        "boshuAvg30d": 209.4,
        "heikinAvg30d": 1.678
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 393.629,
        "saikou": 1.19,
        "heikin": 0.76,
        "boshuAvg30d": 209.4,
        "heikinAvg30d": 1.709
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 383.826,
        "saikou": 1.29,
        "heikin": 0.75,
        "boshuAvg30d": 205.5,
        "heikinAvg30d": 1.701
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 390.156,
        "saikou": 1.69,
        "heikin": 0.7,
        "boshuAvg30d": 206.8,
        "heikinAvg30d": 1.408
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 393.909,
        "saikou": 1.72,
        "heikin": 0.75,
        "boshuAvg30d": 206.8,
        "heikinAvg30d": 1.391
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 420.797,
        "saikou": 1.21,
        "heikin": 0.62,
        "boshuAvg30d": 206.8,
        "heikinAvg30d": 1.361
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 420.797,
        "saikou": 1.74,
        "heikin": 0.64,
        "boshuAvg30d": 206.4,
        "heikinAvg30d": 1.265
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 580.288,
        "saikou": 1.31,
        "heikin": 0.31,
        "boshuAvg30d": 205.8,
        "heikinAvg30d": 1.314
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 520.627,
        "saikou": 0.39,
        "heikin": 0.32,
        "boshuAvg30d": 205.8,
        "heikinAvg30d": 1.428
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 583.021,
        "saikou": 1.01,
        "heikin": 0.42,
        "boshuAvg30d": 204.8,
        "heikinAvg30d": 1.254
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 615.972,
        "saikou": 1.65,
        "heikin": 0.56,
        "boshuAvg30d": 204.8,
        "heikinAvg30d": 1.283
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 362.486,
        "saikou": 1.58,
        "heikin": 0.71,
        "boshuAvg30d": 204.8,
        "heikinAvg30d": 1.291
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 512.312,
        "saikou": 1.56,
        "heikin": 0.52,
        "boshuAvg30d": 202.8,
        "heikinAvg30d": 1.484
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 449.493,
        "saikou": 1.59,
        "heikin": 0.94,
        "boshuAvg30d": 200.8,
        "heikinAvg30d": 1.588
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 450.507,
        "saikou": 2.59,
        "heikin": 1.25,
        "boshuAvg30d": 199.8,
        "heikinAvg30d": 1.447
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 346.694,
        "saikou": 4.08,
        "heikin": 1.8,
        "boshuAvg30d": 111.1,
        "heikinAvg30d": 2.01
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 347.837,
        "saikou": 6.26,
        "heikin": 1.29,
        "boshuAvg30d": 111.1,
        "heikinAvg30d": 1.81
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 357.427,
        "saikou": 6.14,
        "heikin": 1.42,
        "boshuAvg30d": 111.1,
        "heikinAvg30d": 1.846
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 349.465,
        "saikou": 6.33,
        "heikin": 1.34,
        "boshuAvg30d": 110.4,
        "heikinAvg30d": 1.889
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 331.484,
        "saikou": 5.99,
        "heikin": 1.34,
        "boshuAvg30d": 110.1,
        "heikinAvg30d": 1.907
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 331.484,
        "saikou": 6.29,
        "heikin": 1.29,
        "boshuAvg30d": 109.4,
        "heikinAvg30d": 1.933
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 349.724,
        "saikou": 6.06,
        "heikin": 1.26,
        "boshuAvg30d": 108.1,
        "heikinAvg30d": 1.899
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 337.802,
        "saikou": 6.24,
        "heikin": 1.24,
        "boshuAvg30d": 108.1,
        "heikinAvg30d": 1.877
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 343.542,
        "saikou": 6.02,
        "heikin": 1.25,
        "boshuAvg30d": 108.1,
        "heikinAvg30d": 1.784
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 325.56,
        "saikou": 5.86,
        "heikin": 1.25,
        "boshuAvg30d": 108.1,
        "heikinAvg30d": 1.81
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 327.451,
        "saikou": 6.08,
        "heikin": 1.17,
        "boshuAvg30d": 108.1,
        "heikinAvg30d": 1.733
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 327.95,
        "saikou": 6.16,
        "heikin": 1.19,
        "boshuAvg30d": 108.1,
        "heikinAvg30d": 1.772
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 319.99,
        "saikou": 5.93,
        "heikin": 1.76,
        "boshuAvg30d": 118.1,
        "heikinAvg30d": 2.02
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 319.934,
        "saikou": 5.75,
        "heikin": 1.98,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 2.298
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 312.009,
        "saikou": 5.75,
        "heikin": 2.16,
        "boshuAvg30d": 125.7,
        "heikinAvg30d": 2.435
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 314.505,
        "saikou": 5.99,
        "heikin": 2.38,
        "boshuAvg30d": 127.7,
        "heikinAvg30d": 2.383
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 232.796,
        "saikou": 9.47,
        "heikin": 3.35,
        "boshuAvg30d": 127.7,
        "heikinAvg30d": 2.384
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 232.824,
        "saikou": 9.47,
        "heikin": 4.18,
        "boshuAvg30d": 127.7,
        "heikinAvg30d": 2.434
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 171.498,
        "saikou": 9.47,
        "heikin": 3.48,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 2.32
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 151.688,
        "saikou": 9.48,
        "heikin": 4.6,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 3.202
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 125.754,
        "saikou": 9.47,
        "heikin": 4.6,
        "boshuAvg30d": 133.1,
        "heikinAvg30d": 3.455
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 119.92,
        "saikou": 9.47,
        "heikin": 4.74,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 3.399
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 125.836,
        "saikou": 9.47,
        "heikin": 3.93,
        "boshuAvg30d": 132.1,
        "heikinAvg30d": 3.274
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 119.865,
        "saikou": 9.47,
        "heikin": 3.99,
        "boshuAvg30d": 131.1,
        "heikinAvg30d": 3.513
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 121.793,
        "saikou": 9.47,
        "heikin": 3.93,
        "boshuAvg30d": 127.1,
        "heikinAvg30d": 3.836
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 115.821,
        "saikou": 9.47,
        "heikin": 3.9,
        "boshuAvg30d": 127.1,
        "heikinAvg30d": 3.828
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 131.636,
        "saikou": 9.47,
        "heikin": 3.56,
        "boshuAvg30d": 127.1,
        "heikinAvg30d": 2.68
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 133.635,
        "saikou": 9.47,
        "heikin": 3.99,
        "boshuAvg30d": 126.7,
        "heikinAvg30d": 2.64
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 135.596,
        "saikou": 9.47,
        "heikin": 3.96,
        "boshuAvg30d": 126.7,
        "heikinAvg30d": 2.728
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 135.596,
        "saikou": 9.47,
        "heikin": 4.06,
        "boshuAvg30d": 126.7,
        "heikinAvg30d": 2.86
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 143.196,
        "saikou": 6.47,
        "heikin": 3.61,
        "boshuAvg30d": 125.1,
        "heikinAvg30d": 2.937
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 177.292,
        "saikou": 6.47,
        "heikin": 2.49,
        "boshuAvg30d": 125.1,
        "heikinAvg30d": 2.911
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 195.537,
        "saikou": 6.47,
        "heikin": 3.22,
        "boshuAvg30d": 125.1,
        "heikinAvg30d": 3.032
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 187.084,
        "saikou": 7.35,
        "heikin": 3.88,
        "boshuAvg30d": 124.1,
        "heikinAvg30d": 3.726
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 186.613,
        "saikou": 5.29,
        "heikin": 3.19,
        "boshuAvg30d": 124.1,
        "heikinAvg30d": 3.685
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 199.089,
        "saikou": 5.94,
        "heikin": 3.26,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 3.051
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 208.14,
        "saikou": 5.86,
        "heikin": 3.14,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 3.381
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 210.04,
        "saikou": 6.15,
        "heikin": 3.41,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 3.32
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 265.784,
        "saikou": 9.47,
        "heikin": 2.45,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.545
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 263.788,
        "saikou": 9.47,
        "heikin": 2.34,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.546
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 254.268,
        "saikou": 9.47,
        "heikin": 2.46,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.396
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 236.126,
        "saikou": 4.68,
        "heikin": 2.28,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.234
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 244.045,
        "saikou": 4.68,
        "heikin": 2.08,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.159
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 250.148,
        "saikou": 4.97,
        "heikin": 2.56,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.394
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 253.644,
        "saikou": 4.34,
        "heikin": 2.19,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.419
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 244.547,
        "saikou": 4.9,
        "heikin": 2.58,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.21
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 244.547,
        "saikou": 5.1,
        "heikin": 2.71,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 2.184
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 241.187,
        "saikou": 5.05,
        "heikin": 2.33,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 2.032
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 2.6,
        "heikin": 2.6,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.942
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 8.45,
        "heikin": 0.61,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.288
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 9.99,
        "heikin": 1.19,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 3.821
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 8.45,
        "heikin": 0.62,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.695
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 38.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 59.6,
        "heikinAvg30d": 4.329
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 8.45,
        "heikin": 1.91,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.721
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 7.95,
        "heikin": 3.81,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 6.408
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 6.89,
        "heikin": 6.89,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 5.393
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 36.9,
        "saikou": 6.94,
        "heikin": 6.94,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.297
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 36.9,
        "saikou": 8.45,
        "heikin": 6.97,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 5.168
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 6.85,
        "heikin": 6.85,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.881
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 6.95,
        "heikin": 3.76,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 5.172
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 38.898,
        "saikou": 8.25,
        "heikin": 6.67,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 6.074
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 38.898,
        "saikou": 7.05,
        "heikin": 6.77,
        "boshuAvg30d": 65.6,
        "heikinAvg30d": 5.602
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 38.898,
        "saikou": 7.03,
        "heikin": 6.98,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 6.207
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 38.898,
        "saikou": 9.99,
        "heikin": 6.9,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 5.154
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 38.898,
        "saikou": 9.99,
        "heikin": 6.53,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 6.54
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 38.898,
        "saikou": 9.99,
        "heikin": 5.81,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 5.746
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.22,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.236
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.243
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 1.55,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.459
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 1.47,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 5.99
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.25
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.049
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.339
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 5.172
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 1.31,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.615
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 13.196,
        "saikou": 9.99,
        "heikin": 3.61,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.422
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 22.102,
        "saikou": 9.99,
        "heikin": 2.73,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 7.434
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 15.442,
        "saikou": 9.99,
        "heikin": 3.48,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 7.496
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 28.898,
        "saikou": 9.4,
        "heikin": 4.47,
        "boshuAvg30d": 69.3,
        "heikinAvg30d": 7.516
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 9.99,
        "heikin": 6.39,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 7.353
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 9.9,
        "heikin": 7.02,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 7.032
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 7.6,
        "heikin": 4.58,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 6.206
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 9.19,
        "heikin": 4.65,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 6.493
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 7.75,
        "heikin": 4.14,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 6.396
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 63.898,
        "saikou": 7.45,
        "heikin": 7.24,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.956
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 63.898,
        "saikou": 7.33,
        "heikin": 7.18,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.155
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 63.898,
        "saikou": 7.45,
        "heikin": 7.25,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.604
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 8.25,
        "heikin": 7.26,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 7.124
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 8.45,
        "heikin": 7.04,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.436
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 43.508,
        "saikou": 8.45,
        "heikin": 6.72,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 5.934
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 39.694,
        "saikou": 7.35,
        "heikin": 6.62,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 5.562
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 63.898,
        "saikou": 9.65,
        "heikin": 4.18,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 4.669
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 7.95,
        "heikin": 3.91,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 6.321
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 45.85,
        "saikou": 6.9,
        "heikin": 2.93,
        "boshuAvg30d": 65.6,
        "heikinAvg30d": 5.883
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 28.898,
        "saikou": 6.7,
        "heikin": 3.31,
        "boshuAvg30d": 65.6,
        "heikinAvg30d": 6.118
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 63.898,
        "saikou": 5.8,
        "heikin": 0.68,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 4.247
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 161.029,
        "saikou": 6.89,
        "heikin": 1.79,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 3.261
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 161.029,
        "saikou": 8.3,
        "heikin": 3.54,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 2.822
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 159.058,
        "saikou": 9.99,
        "heikin": 3.86,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 3.023
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 159.03,
        "saikou": 8.3,
        "heikin": 3.54,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 2.909
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 155.144,
        "saikou": 8.3,
        "heikin": 3.46,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 3.276
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 159.03,
        "saikou": 8.3,
        "heikin": 3.63,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 3.996
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 172.903,
        "saikou": 8.3,
        "heikin": 3.53,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 4.272
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 172.903,
        "saikou": 8.3,
        "heikin": 3.33,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 4.38
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 172.903,
        "saikou": 6.49,
        "heikin": 2.75,
        "boshuAvg30d": 259.1,
        "heikinAvg30d": 4.048
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.44,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 3.648
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 172.903,
        "saikou": 6.66,
        "heikin": 2.37,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 3.649
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.37,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 3.51
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 4,
        "boshuAvg30d": 269.5,
        "heikinAvg30d": 3.858
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.88,
        "boshuAvg30d": 273.5,
        "heikinAvg30d": 4.182
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 172.903,
        "saikou": 9.99,
        "heikin": 4,
        "boshuAvg30d": 278.1,
        "heikinAvg30d": 4.889
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 172.903,
        "saikou": 9.99,
        "heikin": 3.76,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 4.812
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 129.344,
        "saikou": 8.5,
        "heikin": 4.93,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 4.895
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 129.344,
        "saikou": 9.99,
        "heikin": 5.22,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 5.284
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 129.344,
        "saikou": 8.5,
        "heikin": 3.77,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 5.303
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 163.904,
        "saikou": 8.5,
        "heikin": 4.01,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 5.343
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 192.948,
        "saikou": 8.83,
        "heikin": 3.36,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 5.283
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 177.862,
        "saikou": 8.5,
        "heikin": 3.67,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 5.013
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 196.841,
        "saikou": 8.5,
        "heikin": 3.34,
        "boshuAvg30d": 279.9,
        "heikinAvg30d": 4.765
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 196.841,
        "saikou": 8.5,
        "heikin": 3.35,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 4.477
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 191.368,
        "saikou": 8.5,
        "heikin": 3.25,
        "boshuAvg30d": 278.9,
        "heikinAvg30d": 3.916
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 189.37,
        "saikou": 9.49,
        "heikin": 3.29,
        "boshuAvg30d": 278.9,
        "heikinAvg30d": 4.045
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 196.841,
        "saikou": 9.99,
        "heikin": 3.68,
        "boshuAvg30d": 278.9,
        "heikinAvg30d": 4.92
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 195.158,
        "saikou": 9.99,
        "heikin": 4.18,
        "boshuAvg30d": 278.9,
        "heikinAvg30d": 6.092
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 172.903,
        "saikou": 9.99,
        "heikin": 4.69,
        "boshuAvg30d": 278.9,
        "heikinAvg30d": 6.552
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 172.903,
        "saikou": 9.99,
        "heikin": 4.7,
        "boshuAvg30d": 278.9,
        "heikinAvg30d": 6.624
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 148.958,
        "saikou": 8.97,
        "heikin": 4.08,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 6.074
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 129.344,
        "saikou": 9.99,
        "heikin": 5.76,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 6.16
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 129.344,
        "saikou": 8.91,
        "heikin": 3.91,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 5.234
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 129.344,
        "saikou": 8.5,
        "heikin": 3.65,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 5.0
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 129.344,
        "saikou": 8.5,
        "heikin": 4.13,
        "boshuAvg30d": 278.1,
        "heikinAvg30d": 5.475
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 129.344,
        "saikou": 8.5,
        "heikin": 4.59,
        "boshuAvg30d": 277.1,
        "heikinAvg30d": 5.453
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 146.998,
        "saikou": 8.5,
        "heikin": 4.47,
        "boshuAvg30d": 275.9,
        "heikinAvg30d": 5.73
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 146.998,
        "saikou": 8.5,
        "heikin": 4.66,
        "boshuAvg30d": 275.9,
        "heikinAvg30d": 5.93
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 148.958,
        "saikou": 8.5,
        "heikin": 4.83,
        "boshuAvg30d": 275.9,
        "heikinAvg30d": 6.331
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 148.958,
        "saikou": 8.5,
        "heikin": 4.71,
        "boshuAvg30d": 274.9,
        "heikinAvg30d": 5.606
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 146.973,
        "saikou": 8.5,
        "heikin": 4.62,
        "boshuAvg30d": 274.2,
        "heikinAvg30d": 5.932
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 170.918,
        "saikou": 8.5,
        "heikin": 3.44,
        "boshuAvg30d": 274.9,
        "heikinAvg30d": 4.887
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.95,
        "boshuAvg30d": 274.9,
        "heikinAvg30d": 4.772
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.78,
        "boshuAvg30d": 274.9,
        "heikinAvg30d": 4.621
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 171.033,
        "saikou": 8.5,
        "heikin": 3.81,
        "boshuAvg30d": 274.9,
        "heikinAvg30d": 4.721
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 171.033,
        "saikou": 8.5,
        "heikin": 3.76,
        "boshuAvg30d": 272.9,
        "heikinAvg30d": 4.645
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 172.903,
        "saikou": 8.5,
        "heikin": 3.69,
        "boshuAvg30d": 271.5,
        "heikinAvg30d": 4.309
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 125.721,
        "saikou": 7.84,
        "heikin": 2.97,
        "boshuAvg30d": 269.1,
        "heikinAvg30d": 3.79
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 153.304,
        "saikou": 2.29,
        "heikin": 1.47,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.37
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 153.304,
        "saikou": 1.4,
        "heikin": 0.82,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.228
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 153.304,
        "saikou": 1.34,
        "heikin": 0.75,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.191
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 156.914,
        "saikou": 1.44,
        "heikin": 0.78,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.971
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 156.914,
        "saikou": 1.51,
        "heikin": 0.77,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.042
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 156.914,
        "saikou": 2.29,
        "heikin": 1.46,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.292
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 175.956,
        "saikou": 1.13,
        "heikin": 0.73,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 2.636
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 176.136,
        "saikou": 3,
        "heikin": 1.01,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.234
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 177.756,
        "saikou": 1.2,
        "heikin": 0.75,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.101
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 175.886,
        "saikou": 1.2,
        "heikin": 0.75,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.33
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 175.886,
        "saikou": 1.49,
        "heikin": 0.85,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.686
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 174.086,
        "saikou": 1.49,
        "heikin": 0.85,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.599
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 175.886,
        "saikou": 1.5,
        "heikin": 0.88,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.669
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 175.886,
        "saikou": 2.29,
        "heikin": 1.48,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 4.067
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 175.886,
        "saikou": 2.29,
        "heikin": 1.58,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 4.295
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 175.886,
        "saikou": 2.29,
        "heikin": 1.56,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.877
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 175.886,
        "saikou": 3,
        "heikin": 1.84,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 4.154
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 174.086,
        "saikou": 2.29,
        "heikin": 1.35,
        "boshuAvg30d": 117.2,
        "heikinAvg30d": 3.421
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 178.883,
        "saikou": 3.9,
        "heikin": 1.39,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 3.208
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 178.883,
        "saikou": 2.62,
        "heikin": 1.2,
        "boshuAvg30d": 121.2,
        "heikinAvg30d": 2.966
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 178.883,
        "saikou": 2.29,
        "heikin": 0.95,
        "boshuAvg30d": 122.2,
        "heikinAvg30d": 2.977
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 155.017,
        "saikou": 2.29,
        "heikin": 1.01,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 2.748
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 251.126,
        "saikou": 1.25,
        "heikin": 0.48,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 2.835
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 251.126,
        "saikou": 1.6,
        "heikin": 0.54,
        "boshuAvg30d": 123.2,
        "heikinAvg30d": 2.644
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 249.128,
        "saikou": 1.63,
        "heikin": 0.55,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.388
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 226.702,
        "saikou": 1,
        "heikin": 0.43,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.42
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 138.761,
        "saikou": 1.13,
        "heikin": 0.55,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.628
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 158.689,
        "saikou": 1.18,
        "heikin": 0.58,
        "boshuAvg30d": 120.6,
        "heikinAvg30d": 2.848
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 175.915,
        "saikou": 2.29,
        "heikin": 0.9,
        "boshuAvg30d": 120.2,
        "heikinAvg30d": 2.87
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 271.815,
        "saikou": 1.3,
        "heikin": 0.51,
        "boshuAvg30d": 119.6,
        "heikinAvg30d": 3.176
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 273.615,
        "saikou": 2.37,
        "heikin": 1.34,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 3.712
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 175.886,
        "saikou": 3.9,
        "heikin": 1.77,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 4.218
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 175.886,
        "saikou": 3.9,
        "heikin": 1.89,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 4.372
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 152.02,
        "saikou": 5.29,
        "heikin": 3.25,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 4.747
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 152.02,
        "saikou": 4.59,
        "heikin": 2.29,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 5.159
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 150.22,
        "saikou": 4,
        "heikin": 1.9,
        "boshuAvg30d": 119.2,
        "heikinAvg30d": 5.097
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 151.1,
        "saikou": 4.13,
        "heikin": 1.94,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 5.224
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 152.9,
        "saikou": 3.01,
        "heikin": 1.87,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.786
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 152.9,
        "saikou": 5.63,
        "heikin": 1.93,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.575
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 154.89,
        "saikou": 2.89,
        "heikin": 1.84,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.283
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 178.756,
        "saikou": 3.14,
        "heikin": 1.94,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 4.555
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 176.956,
        "saikou": 2.74,
        "heikin": 1.8,
        "boshuAvg30d": 118.2,
        "heikinAvg30d": 4.494
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 176.956,
        "saikou": 2.29,
        "heikin": 1.51,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 4.033
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 176.956,
        "saikou": 2.29,
        "heikin": 1.41,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 3.527
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 176.956,
        "saikou": 3.9,
        "heikin": 1.57,
        "boshuAvg30d": 116.6,
        "heikinAvg30d": 3.508
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 178.756,
        "saikou": 2.29,
        "heikin": 1.43,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 3.124
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 178.756,
        "saikou": 2.29,
        "heikin": 1.52,
        "boshuAvg30d": 115.2,
        "heikinAvg30d": 3.207
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 178.756,
        "saikou": 3.9,
        "heikin": 1.74,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.472
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 83.343,
        "saikou": 1.6,
        "heikin": 1.07,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.869
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 83.343,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.805
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 83.343,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.785
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 0.94,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.783
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 0.88,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.81
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.1,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.803
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.7,
        "heikin": 1.12,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.8
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 70.783,
        "saikou": 1.7,
        "heikin": 1.09,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.756
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.7,
        "heikin": 1.12,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.815
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.7,
        "heikin": 1.13,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.83
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.7,
        "heikin": 1.07,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.841
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 82.326,
        "saikou": 1.7,
        "heikin": 1.08,
        "boshuAvg30d": 40.7,
        "heikinAvg30d": 0.843
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.04,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.904
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 1.7,
        "heikin": 1.04,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 0.94
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 0.89,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 0.935
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 0.77,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 0.909
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 113.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 0.924
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 0.849
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 1.23,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 0.845
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 103.826,
        "saikou": 1.6,
        "heikin": 1.21,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 0.821
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 137.826,
        "saikou": 1.6,
        "heikin": 0.86,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.813
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 137.826,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 0.864
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 135.843,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 0.893
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 135.843,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 0.88
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 124.843,
        "saikou": 1.6,
        "heikin": 0.85,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.895
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 126.843,
        "saikou": 1.6,
        "heikin": 0.85,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.903
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 134.826,
        "saikou": 1.6,
        "heikin": 0.85,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.864
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 137.826,
        "saikou": 1.6,
        "heikin": 0.85,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.831
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 137.826,
        "saikou": 1.6,
        "heikin": 0.83,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 0.817
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 137.826,
        "saikou": 1.6,
        "heikin": 0.72,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 0.838
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 80.326,
        "saikou": 1.6,
        "heikin": 1.28,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 0.922
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 80.326,
        "saikou": 1.6,
        "heikin": 1.28,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 0.935
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 52.326,
        "saikou": 1.6,
        "heikin": 1.54,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 0.969
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 7.11,
        "heikin": 3.02,
        "boshuAvg30d": 43.7,
        "heikinAvg30d": 0.903
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 7.11,
        "heikin": 3.06,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 0.94
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 49.343,
        "saikou": 7.11,
        "heikin": 3,
        "boshuAvg30d": 42.7,
        "heikinAvg30d": 0.892
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 7.11,
        "heikin": 3.03,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.948
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.05,
        "heikin": 1.75,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.908
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.923
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.945
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.952
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 7.11,
        "heikin": 3,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.949
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.99,
        "heikin": 1.65,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 1.008
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.989
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 51.326,
        "saikou": 1.95,
        "heikin": 1.62,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.977
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 51.326,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.963
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 51.326,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 41.7,
        "heikinAvg30d": 0.98
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 51.326,
        "saikou": 3.85,
        "heikin": 1.77,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.928
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 201.157,
        "saikou": 7.08,
        "heikin": 4.61,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.769
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 198.079,
        "saikou": 7.16,
        "heikin": 4.76,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.733
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 200.017,
        "saikou": 6.99,
        "heikin": 4.64,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.653
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 204.014,
        "saikou": 6.8,
        "heikin": 4.53,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.605
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 218.531,
        "saikou": 6.99,
        "heikin": 4.56,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.331
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 215.531,
        "saikou": 7.13,
        "heikin": 4.61,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.563
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 357.247,
        "saikou": 6.9,
        "heikin": 4.04,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.256
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 353.419,
        "saikou": 6.91,
        "heikin": 4.04,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.251
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 355.807,
        "saikou": 6.82,
        "heikin": 3.99,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.283
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 355.807,
        "saikou": 6.88,
        "heikin": 4.02,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.605
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 349.947,
        "saikou": 6.74,
        "heikin": 3.92,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.764
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 353.831,
        "saikou": 6.9,
        "heikin": 4.04,
        "boshuAvg30d": 165.8,
        "heikinAvg30d": 3.911
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 353.26,
        "saikou": 6.96,
        "heikin": 4.05,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 4.185
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 373.371,
        "saikou": 5.69,
        "heikin": 4.27,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 4.674
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 461.534,
        "saikou": 5.82,
        "heikin": 4.36,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 4.243
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 354.36,
        "saikou": 7.24,
        "heikin": 4.24,
        "boshuAvg30d": 171.8,
        "heikinAvg30d": 4.261
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 295.868,
        "saikou": 6.99,
        "heikin": 4.53,
        "boshuAvg30d": 171.8,
        "heikinAvg30d": 4.419
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 232.308,
        "saikou": 6.33,
        "heikin": 4.06,
        "boshuAvg30d": 171.8,
        "heikinAvg30d": 4.167
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 336.968,
        "saikou": 4.59,
        "heikin": 3.2,
        "boshuAvg30d": 175.2,
        "heikinAvg30d": 4.077
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 331.208,
        "saikou": 2.7,
        "heikin": 1.83,
        "boshuAvg30d": 176.2,
        "heikinAvg30d": 4.116
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 359.265,
        "saikou": 2.7,
        "heikin": 2.18,
        "boshuAvg30d": 177.2,
        "heikinAvg30d": 4.302
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 267.382,
        "saikou": 2.44,
        "heikin": 2.16,
        "boshuAvg30d": 178.2,
        "heikinAvg30d": 3.904
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 257.533,
        "saikou": 2.12,
        "heikin": 1.84,
        "boshuAvg30d": 178.2,
        "heikinAvg30d": 3.349
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 255.555,
        "saikou": 1.99,
        "heikin": 1.74,
        "boshuAvg30d": 178.2,
        "heikinAvg30d": 3.03
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 255.555,
        "saikou": 1.92,
        "heikin": 1.63,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 2.814
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 251.731,
        "saikou": 1.54,
        "heikin": 1.33,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 2.909
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 258.014,
        "saikou": 2.08,
        "heikin": 1.73,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 3.475
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 273.458,
        "saikou": 2.1,
        "heikin": 1.78,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 4.013
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 297.408,
        "saikou": 2.08,
        "heikin": 1.68,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 4.416
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 383.254,
        "saikou": 2.12,
        "heikin": 1.54,
        "boshuAvg30d": 174.5,
        "heikinAvg30d": 5.041
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 335.154,
        "saikou": 7.06,
        "heikin": 4.77,
        "boshuAvg30d": 171.2,
        "heikinAvg30d": 5.008
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 238.954,
        "saikou": 6.4,
        "heikin": 4.29,
        "boshuAvg30d": 171.2,
        "heikinAvg30d": 5.595
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 248.954,
        "saikou": 7.2,
        "heikin": 4.77,
        "boshuAvg30d": 171.2,
        "heikinAvg30d": 5.95
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 211.488,
        "saikou": 7.25,
        "heikin": 4.91,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 6.46
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 282.114,
        "saikou": 7.44,
        "heikin": 5.32,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 6.671
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 235.449,
        "saikou": 7.38,
        "heikin": 4.76,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 6.668
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 220.635,
        "saikou": 7.47,
        "heikin": 4.73,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 6.88
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 239.19,
        "saikou": 7.47,
        "heikin": 4.95,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 6.471
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 235.801,
        "saikou": 7.55,
        "heikin": 4.91,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 6.601
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 228.423,
        "saikou": 7.47,
        "heikin": 4.87,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 6.472
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 251.953,
        "saikou": 7.16,
        "heikin": 4.63,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 6.019
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 253.55,
        "saikou": 7.12,
        "heikin": 4.59,
        "boshuAvg30d": 167.5,
        "heikinAvg30d": 5.987
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 258.131,
        "saikou": 6.73,
        "heikin": 4.3,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 5.815
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 259.221,
        "saikou": 6.31,
        "heikin": 4.05,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 5.433
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 272.715,
        "saikou": 6.42,
        "heikin": 4.11,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 5.041
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 274.002,
        "saikou": 5.92,
        "heikin": 3.76,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 4.628
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 274.002,
        "saikou": 6.08,
        "heikin": 3.85,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 4.287
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 217.913,
        "saikou": 4.49,
        "heikin": 2.94,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 3.779
      }
    ]
  }
};
