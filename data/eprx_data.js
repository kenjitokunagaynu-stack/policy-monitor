// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/17〜2026/12/16）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-17",
  "fetchedAt": "2026-12-16",
  "avgWindowLabel": "過去30日平均（2026/11/17〜2026/12/16）",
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
      "boshu": 902,
      "ouatsu": 1577.473,
      "saikou": 9.8,
      "heikin": 2.33,
      "boshuAvg30d": 1049.9,
      "heikinAvg30d": 2.222
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 902,
      "ouatsu": 1489.06,
      "saikou": 10,
      "heikin": 2.99,
      "boshuAvg30d": 1049.9,
      "heikinAvg30d": 2.252
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 902,
      "ouatsu": 1451.671,
      "saikou": 9.8,
      "heikin": 2.68,
      "boshuAvg30d": 1049.9,
      "heikinAvg30d": 2.147
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 901,
      "ouatsu": 1495.738,
      "saikou": 9.8,
      "heikin": 2.62,
      "boshuAvg30d": 1048.9,
      "heikinAvg30d": 2.184
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 896,
      "ouatsu": 1598.614,
      "saikou": 9.91,
      "heikin": 2.94,
      "boshuAvg30d": 1043.4,
      "heikinAvg30d": 2.165
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 896,
      "ouatsu": 1569.706,
      "saikou": 9.8,
      "heikin": 2.64,
      "boshuAvg30d": 1043.4,
      "heikinAvg30d": 2.345
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 978,
      "ouatsu": 1604.753,
      "saikou": 9.91,
      "heikin": 2.98,
      "boshuAvg30d": 1056.7,
      "heikinAvg30d": 2.447
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 980,
      "ouatsu": 1610.778,
      "saikou": 10,
      "heikin": 2.92,
      "boshuAvg30d": 1059.7,
      "heikinAvg30d": 2.475
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 981,
      "ouatsu": 1592.301,
      "saikou": 9.8,
      "heikin": 2.51,
      "boshuAvg30d": 1060.2,
      "heikinAvg30d": 2.491
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 983,
      "ouatsu": 1620.977,
      "saikou": 10,
      "heikin": 2.75,
      "boshuAvg30d": 1062.2,
      "heikinAvg30d": 2.415
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 983,
      "ouatsu": 1556.086,
      "saikou": 9.8,
      "heikin": 2.37,
      "boshuAvg30d": 1062.2,
      "heikinAvg30d": 2.523
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 983,
      "ouatsu": 1606.562,
      "saikou": 9.91,
      "heikin": 2.72,
      "boshuAvg30d": 1062.2,
      "heikinAvg30d": 2.543
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1044,
      "ouatsu": 1668.183,
      "saikou": 9.8,
      "heikin": 2.43,
      "boshuAvg30d": 1122.3,
      "heikinAvg30d": 2.673
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1067,
      "ouatsu": 1644.385,
      "saikou": 9.91,
      "heikin": 2.69,
      "boshuAvg30d": 1146.2,
      "heikinAvg30d": 2.977
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1087,
      "ouatsu": 1644.537,
      "saikou": 10,
      "heikin": 2.72,
      "boshuAvg30d": 1166.4,
      "heikinAvg30d": 3.144
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1101,
      "ouatsu": 1510.483,
      "saikou": 9.91,
      "heikin": 2.88,
      "boshuAvg30d": 1180.9,
      "heikinAvg30d": 3.025
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1101,
      "ouatsu": 1524.595,
      "saikou": 10,
      "heikin": 3.02,
      "boshuAvg30d": 1180.9,
      "heikinAvg30d": 2.976
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1101,
      "ouatsu": 1475.27,
      "saikou": 10,
      "heikin": 3.55,
      "boshuAvg30d": 1180.9,
      "heikinAvg30d": 2.975
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1116,
      "ouatsu": 1543.446,
      "saikou": 10,
      "heikin": 4.14,
      "boshuAvg30d": 1135.7,
      "heikinAvg30d": 2.878
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1121,
      "ouatsu": 1428.36,
      "saikou": 10,
      "heikin": 3.98,
      "boshuAvg30d": 1140.7,
      "heikinAvg30d": 2.965
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1127,
      "ouatsu": 1411.638,
      "saikou": 10,
      "heikin": 3.79,
      "boshuAvg30d": 1140.0,
      "heikinAvg30d": 3.011
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1128,
      "ouatsu": 1364.501,
      "saikou": 10,
      "heikin": 3.7,
      "boshuAvg30d": 1142.4,
      "heikinAvg30d": 2.957
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1124,
      "ouatsu": 1288.932,
      "saikou": 10,
      "heikin": 3.5,
      "boshuAvg30d": 1137.1,
      "heikinAvg30d": 2.871
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1124,
      "ouatsu": 1208.535,
      "saikou": 10,
      "heikin": 3.15,
      "boshuAvg30d": 1137.1,
      "heikinAvg30d": 2.863
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1113,
      "ouatsu": 1195.431,
      "saikou": 9.95,
      "heikin": 2.76,
      "boshuAvg30d": 1125.3,
      "heikinAvg30d": 2.59
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1113,
      "ouatsu": 1192.612,
      "saikou": 9.95,
      "heikin": 2.76,
      "boshuAvg30d": 1125.3,
      "heikinAvg30d": 2.639
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1113,
      "ouatsu": 1255.025,
      "saikou": 10,
      "heikin": 3.39,
      "boshuAvg30d": 1125.3,
      "heikinAvg30d": 2.827
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1107,
      "ouatsu": 1241.599,
      "saikou": 10,
      "heikin": 3.62,
      "boshuAvg30d": 1120.2,
      "heikinAvg30d": 3.031
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1020,
      "ouatsu": 1316.043,
      "saikou": 10,
      "heikin": 3.52,
      "boshuAvg30d": 1119.2,
      "heikinAvg30d": 2.995
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1016,
      "ouatsu": 1335.767,
      "saikou": 10,
      "heikin": 4.37,
      "boshuAvg30d": 1114.3,
      "heikinAvg30d": 3.137
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1087,
      "ouatsu": 1344.712,
      "saikou": 10,
      "heikin": 3.71,
      "boshuAvg30d": 1162.7,
      "heikinAvg30d": 3.149
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1088,
      "ouatsu": 1357.687,
      "saikou": 10,
      "heikin": 3.66,
      "boshuAvg30d": 1163.2,
      "heikinAvg30d": 3.35
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1089,
      "ouatsu": 1358.775,
      "saikou": 10,
      "heikin": 4.19,
      "boshuAvg30d": 1163.8,
      "heikinAvg30d": 3.491
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1085,
      "ouatsu": 1257.014,
      "saikou": 10,
      "heikin": 4,
      "boshuAvg30d": 1160.7,
      "heikinAvg30d": 3.543
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1083,
      "ouatsu": 1295.443,
      "saikou": 10,
      "heikin": 4.16,
      "boshuAvg30d": 1158.7,
      "heikinAvg30d": 3.604
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1078,
      "ouatsu": 1216.353,
      "saikou": 10,
      "heikin": 3.61,
      "boshuAvg30d": 1149.8,
      "heikinAvg30d": 3.533
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1074,
      "ouatsu": 1246.599,
      "saikou": 10,
      "heikin": 4.21,
      "boshuAvg30d": 1145.8,
      "heikinAvg30d": 3.442
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1073,
      "ouatsu": 1199.11,
      "saikou": 10,
      "heikin": 3.96,
      "boshuAvg30d": 1145.3,
      "heikinAvg30d": 3.353
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1074,
      "ouatsu": 1268.407,
      "saikou": 10,
      "heikin": 3.96,
      "boshuAvg30d": 1145.8,
      "heikinAvg30d": 3.228
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1071,
      "ouatsu": 1230.383,
      "saikou": 10,
      "heikin": 3.61,
      "boshuAvg30d": 1143.3,
      "heikinAvg30d": 3.135
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1068,
      "ouatsu": 1349.391,
      "saikou": 10,
      "heikin": 3.59,
      "boshuAvg30d": 1138.4,
      "heikinAvg30d": 3.086
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1067,
      "ouatsu": 1395.58,
      "saikou": 10,
      "heikin": 2.84,
      "boshuAvg30d": 1137.9,
      "heikinAvg30d": 3.038
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 977,
      "ouatsu": 1592.339,
      "saikou": 9.91,
      "heikin": 2.51,
      "boshuAvg30d": 1051.2,
      "heikinAvg30d": 2.932
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 978,
      "ouatsu": 1637.701,
      "saikou": 9.2,
      "heikin": 2.64,
      "boshuAvg30d": 1053.2,
      "heikinAvg30d": 2.984
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 978,
      "ouatsu": 1705.929,
      "saikou": 9.91,
      "heikin": 3.21,
      "boshuAvg30d": 1052.7,
      "heikinAvg30d": 2.921
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 969,
      "ouatsu": 1602.182,
      "saikou": 10,
      "heikin": 2.32,
      "boshuAvg30d": 1044.6,
      "heikinAvg30d": 2.752
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 959,
      "ouatsu": 1590.338,
      "saikou": 10,
      "heikin": 2.73,
      "boshuAvg30d": 1035.6,
      "heikinAvg30d": 2.701
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 951,
      "ouatsu": 1848.906,
      "saikou": 10,
      "heikin": 2.44,
      "boshuAvg30d": 1027.6,
      "heikinAvg30d": 2.482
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
        "ouatsu": 32.368,
        "saikou": 9.8,
        "heikin": 8.06,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 5.14
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 122.668,
        "saikou": 10,
        "heikin": 9.25,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 5.581
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 91.368,
        "saikou": 9.8,
        "heikin": 8.42,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 5.329
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 91.518,
        "saikou": 9.8,
        "heikin": 7.93,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 5.843
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 125.668,
        "saikou": 9.91,
        "heikin": 9.16,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 5.725
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 92.658,
        "saikou": 9.8,
        "heikin": 8.55,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 6.007
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 126.108,
        "saikou": 9.91,
        "heikin": 9.51,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 6.359
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 125.758,
        "saikou": 10,
        "heikin": 9.23,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 6.166
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 92.518,
        "saikou": 9.8,
        "heikin": 8.32,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 6.902
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 127.658,
        "saikou": 10,
        "heikin": 9.42,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 6.708
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 94.508,
        "saikou": 9.8,
        "heikin": 8.36,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 6.944
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 127.658,
        "saikou": 9.91,
        "heikin": 9.42,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 6.509
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 95.678,
        "saikou": 9.8,
        "heikin": 8.19,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 6.602
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 125.098,
        "saikou": 9.91,
        "heikin": 9.26,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 6.783
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 99.148,
        "saikou": 10,
        "heikin": 8.18,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.858
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 123.198,
        "saikou": 9.91,
        "heikin": 9.42,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 7.057
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 97.888,
        "saikou": 10,
        "heikin": 8.19,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.689
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 97.908,
        "saikou": 10,
        "heikin": 8.53,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.059
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 121.118,
        "saikou": 9.91,
        "heikin": 9.5,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.143
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 123.108,
        "saikou": 9.91,
        "heikin": 9.18,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 5.864
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 98.908,
        "saikou": 10,
        "heikin": 8.5,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 6.02
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 138.108,
        "saikou": 9.91,
        "heikin": 9.26,
        "boshuAvg30d": 52.4,
        "heikinAvg30d": 6.075
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 113.008,
        "saikou": 10,
        "heikin": 8.39,
        "boshuAvg30d": 52.4,
        "heikinAvg30d": 6.203
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 114.808,
        "saikou": 9.7,
        "heikin": 8.23,
        "boshuAvg30d": 52.4,
        "heikinAvg30d": 6.292
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 83.9,
        "saikou": 7.63,
        "heikin": 7.25,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.64
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 82,
        "saikou": 8.2,
        "heikin": 7.69,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 4.926
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 100.5,
        "saikou": 9.2,
        "heikin": 8.14,
        "boshuAvg30d": 51.9,
        "heikinAvg30d": 5.736
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 83.968,
        "saikou": 8.9,
        "heikin": 8.12,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.291
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 107.118,
        "saikou": 8.7,
        "heikin": 7.79,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.5
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 132.29,
        "saikou": 9.91,
        "heikin": 9.16,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.635
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 109.09,
        "saikou": 9.2,
        "heikin": 8.18,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.04
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 106.398,
        "saikou": 10,
        "heikin": 8.46,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 7.415
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 138.198,
        "saikou": 9.91,
        "heikin": 9.44,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.01
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 91.798,
        "saikou": 9.8,
        "heikin": 8.45,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.851
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 140.098,
        "saikou": 9.91,
        "heikin": 9.36,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.789
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 104.505,
        "saikou": 9.8,
        "heikin": 8.38,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 8.066
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 141.108,
        "saikou": 9.91,
        "heikin": 9.43,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.29
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 110.458,
        "saikou": 10,
        "heikin": 8.39,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.017
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 139.208,
        "saikou": 10,
        "heikin": 9.45,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.935
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 108.918,
        "saikou": 9.6,
        "heikin": 8.28,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.493
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 137.668,
        "saikou": 9.91,
        "heikin": 8.48,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.973
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 104.918,
        "saikou": 10,
        "heikin": 7.85,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.184
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 140.668,
        "saikou": 9.91,
        "heikin": 9.43,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.265
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 114.368,
        "saikou": 9.2,
        "heikin": 7.81,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.727
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 139.118,
        "saikou": 9.91,
        "heikin": 9.4,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.707
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 108.868,
        "saikou": 10,
        "heikin": 8.15,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.355
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 138.768,
        "saikou": 10,
        "heikin": 9.44,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 6.717
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 138.768,
        "saikou": 10,
        "heikin": 9.16,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.236
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 34,
        "ouatsu": 105.106,
        "saikou": 3.93,
        "heikin": 2.17,
        "boshuAvg30d": 104.7,
        "heikinAvg30d": 4.486
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 34,
        "ouatsu": 100.334,
        "saikou": 3.88,
        "heikin": 2.46,
        "boshuAvg30d": 104.7,
        "heikinAvg30d": 4.763
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 34,
        "ouatsu": 96.634,
        "saikou": 3.88,
        "heikin": 2.88,
        "boshuAvg30d": 104.7,
        "heikinAvg30d": 5.054
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 34,
        "ouatsu": 100.394,
        "saikou": 3.88,
        "heikin": 2.74,
        "boshuAvg30d": 104.7,
        "heikinAvg30d": 4.914
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 33,
        "ouatsu": 100.394,
        "saikou": 3.88,
        "heikin": 2.74,
        "boshuAvg30d": 104.1,
        "heikinAvg30d": 4.469
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 34,
        "ouatsu": 96.944,
        "saikou": 3.88,
        "heikin": 2.73,
        "boshuAvg30d": 104.7,
        "heikinAvg30d": 4.472
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 95.248,
        "saikou": 4.02,
        "heikin": 2.88,
        "boshuAvg30d": 120.9,
        "heikinAvg30d": 3.951
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 96.748,
        "saikou": 4.02,
        "heikin": 2.83,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 3.746
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 100.644,
        "saikou": 3.93,
        "heikin": 2.63,
        "boshuAvg30d": 120.9,
        "heikinAvg30d": 3.914
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 98.398,
        "saikou": 3.97,
        "heikin": 2.89,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 4.179
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 100.394,
        "saikou": 4.01,
        "heikin": 2.91,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 3.928
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 96.433,
        "saikou": 4.49,
        "heikin": 2.76,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 3.725
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 92.535,
        "saikou": 4.84,
        "heikin": 2.94,
        "boshuAvg30d": 128.3,
        "heikinAvg30d": 3.836
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 98.994,
        "saikou": 2.59,
        "heikin": 2.06,
        "boshuAvg30d": 131.3,
        "heikinAvg30d": 3.762
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 112.964,
        "saikou": 3.06,
        "heikin": 1.74,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 4.15
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 99.464,
        "saikou": 8,
        "heikin": 3.15,
        "boshuAvg30d": 136.8,
        "heikinAvg30d": 4.224
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 136.964,
        "saikou": 5.14,
        "heikin": 2.65,
        "boshuAvg30d": 136.8,
        "heikinAvg30d": 4.242
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 133.814,
        "saikou": 8.19,
        "heikin": 4.57,
        "boshuAvg30d": 136.8,
        "heikinAvg30d": 4.451
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 141,
        "ouatsu": 135.81,
        "saikou": 9.95,
        "heikin": 4.39,
        "boshuAvg30d": 84.1,
        "heikinAvg30d": 4.32
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 142,
        "ouatsu": 135.81,
        "saikou": 8.19,
        "heikin": 4.36,
        "boshuAvg30d": 85.1,
        "heikinAvg30d": 4.432
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 144,
        "ouatsu": 131.705,
        "saikou": 4.93,
        "heikin": 2.79,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 4.934
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 145,
        "ouatsu": 101.965,
        "saikou": 8.95,
        "heikin": 2.68,
        "boshuAvg30d": 82.3,
        "heikinAvg30d": 4.865
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 146,
        "ouatsu": 105.724,
        "saikou": 9.95,
        "heikin": 2.25,
        "boshuAvg30d": 82.9,
        "heikinAvg30d": 5.047
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 146,
        "ouatsu": 105.724,
        "saikou": 9.95,
        "heikin": 2.49,
        "boshuAvg30d": 82.9,
        "heikinAvg30d": 5.089
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 142,
        "ouatsu": 91.258,
        "saikou": 9.95,
        "heikin": 2.74,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 5.368
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 142,
        "ouatsu": 91.258,
        "saikou": 9.95,
        "heikin": 2.41,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 5.25
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 142,
        "ouatsu": 63.329,
        "saikou": 5.1,
        "heikin": 2.64,
        "boshuAvg30d": 81.3,
        "heikinAvg30d": 4.899
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 141,
        "ouatsu": 89.328,
        "saikou": 9.95,
        "heikin": 5.31,
        "boshuAvg30d": 80.3,
        "heikinAvg30d": 4.959
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 93.32,
        "saikou": 9.95,
        "heikin": 5.28,
        "boshuAvg30d": 80.8,
        "heikinAvg30d": 4.785
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 117.097,
        "saikou": 10,
        "heikin": 6.59,
        "boshuAvg30d": 79.3,
        "heikinAvg30d": 3.909
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 105.103,
        "saikou": 9.95,
        "heikin": 5.66,
        "boshuAvg30d": 137.4,
        "heikinAvg30d": 3.613
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 109.446,
        "saikou": 9.95,
        "heikin": 4.8,
        "boshuAvg30d": 137.4,
        "heikinAvg30d": 3.589
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 123.096,
        "saikou": 9.95,
        "heikin": 5.04,
        "boshuAvg30d": 137.4,
        "heikinAvg30d": 3.572
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 91.706,
        "saikou": 8.19,
        "heikin": 5.18,
        "boshuAvg30d": 136.9,
        "heikinAvg30d": 3.183
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 95.156,
        "saikou": 9.95,
        "heikin": 5.32,
        "boshuAvg30d": 135.9,
        "heikinAvg30d": 3.38
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 83.156,
        "saikou": 8.19,
        "heikin": 4.94,
        "boshuAvg30d": 133.9,
        "heikinAvg30d": 3.16
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 82.624,
        "saikou": 10,
        "heikin": 5.39,
        "boshuAvg30d": 133.3,
        "heikinAvg30d": 3.115
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 67.324,
        "saikou": 8.85,
        "heikin": 4.38,
        "boshuAvg30d": 133.3,
        "heikinAvg30d": 2.979
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 70.624,
        "saikou": 10,
        "heikin": 3.96,
        "boshuAvg30d": 133.3,
        "heikinAvg30d": 3.062
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 82.624,
        "saikou": 10,
        "heikin": 3.33,
        "boshuAvg30d": 132.9,
        "heikinAvg30d": 3.164
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 108.409,
        "saikou": 10,
        "heikin": 4.39,
        "boshuAvg30d": 132.3,
        "heikinAvg30d": 3.29
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 121.009,
        "saikou": 10,
        "heikin": 2.82,
        "boshuAvg30d": 132.9,
        "heikinAvg30d": 3.379
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 98.965,
        "saikou": 3.8,
        "heikin": 1.85,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 2.652
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 110.968,
        "saikou": 6.12,
        "heikin": 2.89,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 3.207
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 109.168,
        "saikou": 6,
        "heikin": 2.46,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 3.243
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 107.418,
        "saikou": 6,
        "heikin": 2.59,
        "boshuAvg30d": 45.7,
        "heikinAvg30d": 3.979
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 109.104,
        "saikou": 9.19,
        "heikin": 4.14,
        "boshuAvg30d": 44.2,
        "heikinAvg30d": 4.307
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 105.603,
        "saikou": 9.97,
        "heikin": 4.38,
        "boshuAvg30d": 43.7,
        "heikinAvg30d": 5.159
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 371.436,
        "saikou": 0.5,
        "heikin": 0.37,
        "boshuAvg30d": 173.8,
        "heikinAvg30d": 0.944
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 391.312,
        "saikou": 0.62,
        "heikin": 0.41,
        "boshuAvg30d": 173.8,
        "heikinAvg30d": 0.958
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 362.656,
        "saikou": 0.48,
        "heikin": 0.36,
        "boshuAvg30d": 173.8,
        "heikinAvg30d": 0.873
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 397.428,
        "saikou": 0.81,
        "heikin": 0.42,
        "boshuAvg30d": 173.3,
        "heikinAvg30d": 0.809
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 476.944,
        "saikou": 0.43,
        "heikin": 0.34,
        "boshuAvg30d": 171.8,
        "heikinAvg30d": 0.761
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 457.384,
        "saikou": 0.45,
        "heikin": 0.35,
        "boshuAvg30d": 171.3,
        "heikinAvg30d": 0.962
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 389.751,
        "saikou": 0.95,
        "heikin": 0.48,
        "boshuAvg30d": 168.9,
        "heikinAvg30d": 0.871
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 430.21,
        "saikou": 0.8,
        "heikin": 0.43,
        "boshuAvg30d": 170.9,
        "heikinAvg30d": 0.982
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 445.799,
        "saikou": 0.78,
        "heikin": 0.43,
        "boshuAvg30d": 170.9,
        "heikinAvg30d": 0.876
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 480.53,
        "saikou": 0.89,
        "heikin": 0.36,
        "boshuAvg30d": 171.9,
        "heikinAvg30d": 0.975
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 420.586,
        "saikou": 0.93,
        "heikin": 0.43,
        "boshuAvg30d": 171.9,
        "heikinAvg30d": 0.995
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 370.756,
        "saikou": 1.11,
        "heikin": 0.62,
        "boshuAvg30d": 171.9,
        "heikinAvg30d": 1.008
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 434.6,
        "saikou": 2.3,
        "heikin": 0.53,
        "boshuAvg30d": 192.4,
        "heikinAvg30d": 1.419
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 349.971,
        "saikou": 0.59,
        "heikin": 0.44,
        "boshuAvg30d": 200.4,
        "heikinAvg30d": 1.851
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 359.149,
        "saikou": 3.3,
        "heikin": 1.11,
        "boshuAvg30d": 205.7,
        "heikinAvg30d": 2.029
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 259.793,
        "saikou": 1.23,
        "heikin": 0.84,
        "boshuAvg30d": 210.1,
        "heikinAvg30d": 1.913
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 293.936,
        "saikou": 1.38,
        "heikin": 0.74,
        "boshuAvg30d": 210.1,
        "heikinAvg30d": 1.505
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 244.469,
        "saikou": 7.96,
        "heikin": 2,
        "boshuAvg30d": 210.1,
        "heikinAvg30d": 1.891
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 305.876,
        "saikou": 8.59,
        "heikin": 3.97,
        "boshuAvg30d": 200.7,
        "heikinAvg30d": 1.556
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 167.746,
        "saikou": 7.8,
        "heikin": 2.19,
        "boshuAvg30d": 200.7,
        "heikinAvg30d": 1.449
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 197.619,
        "saikou": 8.35,
        "heikin": 3.06,
        "boshuAvg30d": 200.7,
        "heikinAvg30d": 1.329
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 157.846,
        "saikou": 7,
        "heikin": 0.76,
        "boshuAvg30d": 200.1,
        "heikinAvg30d": 1.393
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 159.018,
        "saikou": 0.85,
        "heikin": 0.38,
        "boshuAvg30d": 196.2,
        "heikinAvg30d": 1.431
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 158.038,
        "saikou": 0.94,
        "heikin": 0.44,
        "boshuAvg30d": 196.8,
        "heikinAvg30d": 1.556
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 150.474,
        "saikou": 0.39,
        "heikin": 0.32,
        "boshuAvg30d": 195.8,
        "heikinAvg30d": 1.031
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 150.234,
        "saikou": 0.39,
        "heikin": 0.29,
        "boshuAvg30d": 195.8,
        "heikinAvg30d": 0.989
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 146.166,
        "saikou": 1.2,
        "heikin": 0.3,
        "boshuAvg30d": 195.8,
        "heikinAvg30d": 1.478
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 148.156,
        "saikou": 1.12,
        "heikin": 0.39,
        "boshuAvg30d": 195.3,
        "heikinAvg30d": 1.43
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 184.756,
        "saikou": 0.39,
        "heikin": 0.32,
        "boshuAvg30d": 194.8,
        "heikinAvg30d": 1.247
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 130.08,
        "saikou": 7.8,
        "heikin": 1.42,
        "boshuAvg30d": 194.8,
        "heikinAvg30d": 1.436
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 156.143,
        "saikou": 0.39,
        "heikin": 0.29,
        "boshuAvg30d": 193.7,
        "heikinAvg30d": 1.312
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 158.444,
        "saikou": 0.39,
        "heikin": 0.3,
        "boshuAvg30d": 193.7,
        "heikinAvg30d": 1.324
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 156.589,
        "saikou": 0.42,
        "heikin": 0.31,
        "boshuAvg30d": 193.7,
        "heikinAvg30d": 1.362
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 169.622,
        "saikou": 0.42,
        "heikin": 0.32,
        "boshuAvg30d": 193.7,
        "heikinAvg30d": 1.452
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 169.52,
        "saikou": 1.26,
        "heikin": 0.5,
        "boshuAvg30d": 193.7,
        "heikinAvg30d": 1.428
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 165.892,
        "saikou": 1.26,
        "heikin": 0.49,
        "boshuAvg30d": 189.9,
        "heikinAvg30d": 1.335
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 161.907,
        "saikou": 0.54,
        "heikin": 0.35,
        "boshuAvg30d": 190.8,
        "heikinAvg30d": 1.098
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 165.891,
        "saikou": 0.52,
        "heikin": 0.35,
        "boshuAvg30d": 190.8,
        "heikinAvg30d": 1.132
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 171.596,
        "saikou": 0.9,
        "heikin": 0.35,
        "boshuAvg30d": 190.8,
        "heikinAvg30d": 1.094
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 171.579,
        "saikou": 0.8,
        "heikin": 0.35,
        "boshuAvg30d": 190.3,
        "heikinAvg30d": 1.038
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 171.576,
        "saikou": 0.9,
        "heikin": 0.43,
        "boshuAvg30d": 189.8,
        "heikinAvg30d": 1.045
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 200.922,
        "saikou": 3.22,
        "heikin": 0.83,
        "boshuAvg30d": 189.8,
        "heikinAvg30d": 1.085
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 197.602,
        "saikou": 0.39,
        "heikin": 0.33,
        "boshuAvg30d": 188.8,
        "heikinAvg30d": 0.902
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 246.045,
        "saikou": 1.43,
        "heikin": 0.72,
        "boshuAvg30d": 188.8,
        "heikinAvg30d": 1.064
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 288.031,
        "saikou": 7.16,
        "heikin": 1.6,
        "boshuAvg30d": 188.8,
        "heikinAvg30d": 1.05
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 232.957,
        "saikou": 0.72,
        "heikin": 0.39,
        "boshuAvg30d": 186.8,
        "heikinAvg30d": 1.123
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 196.569,
        "saikou": 1.22,
        "heikin": 0.5,
        "boshuAvg30d": 184.8,
        "heikinAvg30d": 1.239
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 470.984,
        "saikou": 1.03,
        "heikin": 0.59,
        "boshuAvg30d": 183.8,
        "heikinAvg30d": 1.169
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 422.78,
        "saikou": 3.65,
        "heikin": 1.94,
        "boshuAvg30d": 82.9,
        "heikinAvg30d": 1.865
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 321.076,
        "saikou": 7,
        "heikin": 1.05,
        "boshuAvg30d": 82.9,
        "heikinAvg30d": 1.628
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 303.699,
        "saikou": 7.87,
        "heikin": 1.22,
        "boshuAvg30d": 82.9,
        "heikinAvg30d": 1.679
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 297.882,
        "saikou": 4.33,
        "heikin": 1.02,
        "boshuAvg30d": 82.4,
        "heikinAvg30d": 1.681
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 288.962,
        "saikou": 7.56,
        "heikin": 1.13,
        "boshuAvg30d": 81.9,
        "heikinAvg30d": 1.733
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 290.459,
        "saikou": 5.24,
        "heikin": 1.04,
        "boshuAvg30d": 81.4,
        "heikinAvg30d": 1.74
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 321.099,
        "saikou": 4.33,
        "heikin": 1.02,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 1.717
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 311.207,
        "saikou": 4.46,
        "heikin": 1.03,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 1.714
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 332.238,
        "saikou": 4.33,
        "heikin": 0.9,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 1.655
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 286.482,
        "saikou": 4.33,
        "heikin": 0.97,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 1.656
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 307.78,
        "saikou": 3.43,
        "heikin": 0.95,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 1.544
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 362.819,
        "saikou": 3.54,
        "heikin": 1.53,
        "boshuAvg30d": 79.9,
        "heikinAvg30d": 1.593
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 431.872,
        "saikou": 3.5,
        "heikin": 2.18,
        "boshuAvg30d": 89.9,
        "heikinAvg30d": 1.829
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 435.704,
        "saikou": 4.65,
        "heikin": 2.47,
        "boshuAvg30d": 94.3,
        "heikinAvg30d": 2.15
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 445.042,
        "saikou": 5.16,
        "heikin": 2.58,
        "boshuAvg30d": 97.3,
        "heikinAvg30d": 2.313
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 375.559,
        "saikou": 2.3,
        "heikin": 1.78,
        "boshuAvg30d": 99.3,
        "heikinAvg30d": 2.221
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 367.283,
        "saikou": 6.94,
        "heikin": 2.61,
        "boshuAvg30d": 99.3,
        "heikinAvg30d": 2.204
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 368.932,
        "saikou": 6.64,
        "heikin": 2.71,
        "boshuAvg30d": 99.3,
        "heikinAvg30d": 2.331
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 354.438,
        "saikou": 6.74,
        "heikin": 2.83,
        "boshuAvg30d": 104.3,
        "heikinAvg30d": 2.19
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 375.42,
        "saikou": 8.76,
        "heikin": 3.13,
        "boshuAvg30d": 104.3,
        "heikinAvg30d": 3.193
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 384.904,
        "saikou": 8.35,
        "heikin": 3.5,
        "boshuAvg30d": 104.9,
        "heikinAvg30d": 3.509
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 384.904,
        "saikou": 6.78,
        "heikin": 3.44,
        "boshuAvg30d": 104.3,
        "heikinAvg30d": 3.448
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 388.83,
        "saikou": 8.76,
        "heikin": 3.64,
        "boshuAvg30d": 103.9,
        "heikinAvg30d": 3.116
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 315.849,
        "saikou": 5.59,
        "heikin": 2.25,
        "boshuAvg30d": 102.9,
        "heikinAvg30d": 3.265
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 299.077,
        "saikou": 7.85,
        "heikin": 2.34,
        "boshuAvg30d": 98.9,
        "heikinAvg30d": 3.488
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 272.429,
        "saikou": 7.89,
        "heikin": 2.86,
        "boshuAvg30d": 98.9,
        "heikinAvg30d": 3.457
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 388.536,
        "saikou": 6.39,
        "heikin": 3.17,
        "boshuAvg30d": 98.9,
        "heikinAvg30d": 2.562
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 352.71,
        "saikou": 6.36,
        "heikin": 3.21,
        "boshuAvg30d": 98.3,
        "heikinAvg30d": 2.562
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 356.643,
        "saikou": 6.4,
        "heikin": 3.29,
        "boshuAvg30d": 98.3,
        "heikinAvg30d": 2.713
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 356.643,
        "saikou": 6.34,
        "heikin": 3.34,
        "boshuAvg30d": 98.3,
        "heikinAvg30d": 2.825
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 350.943,
        "saikou": 6.63,
        "heikin": 3.44,
        "boshuAvg30d": 96.9,
        "heikinAvg30d": 2.894
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 381.538,
        "saikou": 6.56,
        "heikin": 3.04,
        "boshuAvg30d": 96.9,
        "heikinAvg30d": 2.765
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 347.141,
        "saikou": 9.47,
        "heikin": 3.42,
        "boshuAvg30d": 96.9,
        "heikinAvg30d": 2.893
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 344.988,
        "saikou": 9.47,
        "heikin": 3.38,
        "boshuAvg30d": 95.9,
        "heikinAvg30d": 3.46
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 350.688,
        "saikou": 6.14,
        "heikin": 3.21,
        "boshuAvg30d": 95.9,
        "heikinAvg30d": 3.424
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 354.749,
        "saikou": 5.76,
        "heikin": 2.88,
        "boshuAvg30d": 95.4,
        "heikinAvg30d": 2.825
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 362.075,
        "saikou": 9.47,
        "heikin": 3.12,
        "boshuAvg30d": 93.9,
        "heikinAvg30d": 3.155
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 358.146,
        "saikou": 9.47,
        "heikin": 3.19,
        "boshuAvg30d": 93.4,
        "heikinAvg30d": 3.11
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 395.305,
        "saikou": 9.47,
        "heikin": 2.7,
        "boshuAvg30d": 93.9,
        "heikinAvg30d": 2.328
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 400.894,
        "saikou": 5.89,
        "heikin": 2.67,
        "boshuAvg30d": 93.9,
        "heikinAvg30d": 2.34
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 379.816,
        "saikou": 4.98,
        "heikin": 1.9,
        "boshuAvg30d": 93.9,
        "heikinAvg30d": 2.248
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 373.75,
        "saikou": 4.31,
        "heikin": 1.75,
        "boshuAvg30d": 93.9,
        "heikinAvg30d": 2.142
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 454.516,
        "saikou": 3.78,
        "heikin": 0.98,
        "boshuAvg30d": 95.4,
        "heikinAvg30d": 2.053
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 458.925,
        "saikou": 4.89,
        "heikin": 2.43,
        "boshuAvg30d": 95.4,
        "heikinAvg30d": 2.313
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 422.167,
        "saikou": 5.6,
        "heikin": 3,
        "boshuAvg30d": 95.4,
        "heikinAvg30d": 2.3
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 372.617,
        "saikou": 4.11,
        "heikin": 1.75,
        "boshuAvg30d": 93.9,
        "heikinAvg30d": 2.077
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 368.523,
        "saikou": 3.63,
        "heikin": 2.03,
        "boshuAvg30d": 92.4,
        "heikinAvg30d": 2.052
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 370.713,
        "saikou": 1.17,
        "heikin": 1.04,
        "boshuAvg30d": 89.4,
        "heikinAvg30d": 1.874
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
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 3.92
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.61,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 3.401
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7.7,
        "heikin": 7.34,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 3.141
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 7.71,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 3.743
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.61,
        "boshuAvg30d": 59.5,
        "heikinAvg30d": 3.902
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.61,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.075
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7.65,
        "heikin": 7.32,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 5.583
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.61,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 5.642
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7.85,
        "heikin": 7.41,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.407
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 7.71,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.548
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 6.83,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.134
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7,
        "heikin": 7,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.357
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.5,
        "heikinAvg30d": 4.893
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 4.4,
        "heikin": 4.4,
        "boshuAvg30d": 65.5,
        "heikinAvg30d": 4.808
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 5.1,
        "heikin": 5.1,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.407
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 28.898,
        "saikou": 2.09,
        "heikin": 2.09,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 4.545
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 5.793
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 4.968
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.421
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.489
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 8.25,
        "heikin": 8.25,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.498
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 7.95,
        "heikin": 7.95,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.025
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.94,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.453
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.97,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 4.716
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 3.535
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 4.027
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 8.25,
        "heikin": 8.25,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.626
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 6.339
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 9.9,
        "heikin": 8.95,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 6.798
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 10,
        "heikin": 9.97,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 6.89
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.095
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 7.6,
        "heikin": 7.6,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 7.103
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 8.25,
        "heikin": 8.25,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.541
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 6.937,
        "saikou": 8.2,
        "heikin": 8.2,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 5.776
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 8.2,
        "heikin": 8.2,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.134
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.089
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.75,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.614
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.51,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.657
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.73,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.213
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.51,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.552
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.58,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.001
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 4.55,
        "heikin": 4.27,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 5.195
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 4.921
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 4,
        "heikin": 4,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 4.239
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 4.95,
        "heikin": 4.46,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 5.622
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 4,
        "heikin": 4,
        "boshuAvg30d": 65.5,
        "heikinAvg30d": 5.328
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.5,
        "heikinAvg30d": 5.192
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 64.5,
        "heikinAvg30d": 3.362
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 143.384,
        "saikou": 3.43,
        "heikin": 1.97,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 3.111
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 94.276,
        "saikou": 8.38,
        "heikin": 5.68,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 2.799
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 139.741,
        "saikou": 8.38,
        "heikin": 4.25,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 2.997
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 139.398,
        "saikou": 8.38,
        "heikin": 4.42,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 2.762
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 137.528,
        "saikou": 8.38,
        "heikin": 4.46,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 3.282
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 137.528,
        "saikou": 8.38,
        "heikin": 4.45,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 3.833
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 129.326,
        "saikou": 8.38,
        "heikin": 5.52,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 4.146
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 129.326,
        "saikou": 8.38,
        "heikin": 5.67,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 4.151
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 81.901,
        "saikou": 8.48,
        "heikin": 6.7,
        "boshuAvg30d": 261.5,
        "heikinAvg30d": 3.768
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 81.901,
        "saikou": 7.7,
        "heikin": 5.36,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 3.272
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 99.453,
        "saikou": 7.4,
        "heikin": 3.99,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 3.049
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 105.846,
        "saikou": 7.4,
        "heikin": 2.83,
        "boshuAvg30d": 262.0,
        "heikinAvg30d": 3.175
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 105.846,
        "saikou": 6.13,
        "heikin": 2.33,
        "boshuAvg30d": 272.0,
        "heikinAvg30d": 3.62
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 105.846,
        "saikou": 3.29,
        "heikin": 1.53,
        "boshuAvg30d": 276.0,
        "heikinAvg30d": 3.824
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 129.326,
        "saikou": 3.54,
        "heikin": 2.4,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 4.422
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 127.456,
        "saikou": 4.25,
        "heikin": 2.64,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 4.348
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 129.326,
        "saikou": 6.75,
        "heikin": 2.83,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 4.555
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 129.326,
        "saikou": 4.33,
        "heikin": 2.81,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 4.965
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 129.326,
        "saikou": 8.5,
        "heikin": 3.36,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 4.836
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 127.386,
        "saikou": 8.5,
        "heikin": 3.52,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 4.967
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 127.341,
        "saikou": 8.3,
        "heikin": 4.31,
        "boshuAvg30d": 285.0,
        "heikinAvg30d": 4.877
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 127.341,
        "saikou": 8.3,
        "heikin": 3.93,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 4.757
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 81.901,
        "saikou": 8.5,
        "heikin": 4.07,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 4.587
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 81.901,
        "saikou": 8.5,
        "heikin": 4.24,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 4.19
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 152.995,
        "saikou": 8.5,
        "heikin": 2.2,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 3.714
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 174.601,
        "saikou": 8.5,
        "heikin": 1.89,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 3.879
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 94.717,
        "saikou": 8.3,
        "heikin": 4.56,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 4.647
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 103.662,
        "saikou": 8.5,
        "heikin": 4.35,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 5.912
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 100.039,
        "saikou": 8.5,
        "heikin": 4.42,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 6.283
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 101.722,
        "saikou": 8.3,
        "heikin": 5.65,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 6.282
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 140.948,
        "saikou": 7.4,
        "heikin": 2.14,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 5.913
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 121.336,
        "saikou": 8.3,
        "heikin": 4.19,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 5.997
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 101.722,
        "saikou": 8.28,
        "heikin": 5.56,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 4.888
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 101.722,
        "saikou": 8.28,
        "heikin": 5.56,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 4.619
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 101.722,
        "saikou": 8.28,
        "heikin": 5.45,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 5.17
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 101.722,
        "saikou": 7.91,
        "heikin": 4.86,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 5.265
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 81.151,
        "saikou": 10,
        "heikin": 7.19,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 5.511
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 78.661,
        "saikou": 10,
        "heikin": 7.22,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 5.814
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 78.111,
        "saikou": 9.99,
        "heikin": 6.68,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 6.033
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 80.621,
        "saikou": 10,
        "heikin": 7.21,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 5.675
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 81.126,
        "saikou": 10,
        "heikin": 7.3,
        "boshuAvg30d": 277.1,
        "heikinAvg30d": 5.87
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 129.831,
        "saikou": 10,
        "heikin": 3.47,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 4.454
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 205.904,
        "saikou": 3.74,
        "heikin": 1.24,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 4.365
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 229.849,
        "saikou": 4.95,
        "heikin": 1.51,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 4.422
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 207.774,
        "saikou": 4.98,
        "heikin": 2.11,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 4.553
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 231.719,
        "saikou": 3.56,
        "heikin": 1.59,
        "boshuAvg30d": 275.5,
        "heikinAvg30d": 4.409
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 231.719,
        "saikou": 3.53,
        "heikin": 1.46,
        "boshuAvg30d": 274.0,
        "heikinAvg30d": 3.913
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 123.705,
        "saikou": 2,
        "heikin": 1.97,
        "boshuAvg30d": 271.5,
        "heikinAvg30d": 3.39
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 162.341,
        "saikou": 1.47,
        "heikin": 1.11,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.222
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 162.341,
        "saikou": 1.56,
        "heikin": 1.27,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.121
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 162.341,
        "saikou": 1.56,
        "heikin": 1.27,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.093
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 165.951,
        "saikou": 1.99,
        "heikin": 1.22,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.881
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 165.951,
        "saikou": 1.39,
        "heikin": 1.21,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.901
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 165.951,
        "saikou": 1.26,
        "heikin": 1.12,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.206
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 184.893,
        "saikou": 1.26,
        "heikin": 1.12,
        "boshuAvg30d": 112.4,
        "heikinAvg30d": 2.554
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 176.57,
        "saikou": 1.26,
        "heikin": 1,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.029
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 184.76,
        "saikou": 1.28,
        "heikin": 0.75,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.8
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 184.76,
        "saikou": 1.38,
        "heikin": 0.78,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.004
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 174.093,
        "saikou": 1.39,
        "heikin": 1.32,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.342
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 183.691,
        "saikou": 1.39,
        "heikin": 1.36,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.369
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 182.691,
        "saikou": 1.56,
        "heikin": 1.41,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.408
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 201.9,
        "saikou": 1.42,
        "heikin": 1.38,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.643
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 175.92,
        "saikou": 1.39,
        "heikin": 1.39,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 4.093
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 175.92,
        "saikou": 1.67,
        "heikin": 1.62,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 3.791
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 182.792,
        "saikou": 3.03,
        "heikin": 1.9,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 4.157
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 180.794,
        "saikou": 3.8,
        "heikin": 2.14,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 3.445
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 188.4,
        "saikou": 5.06,
        "heikin": 3.47,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 3.191
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 188.4,
        "saikou": 4.36,
        "heikin": 3.19,
        "boshuAvg30d": 121.4,
        "heikinAvg30d": 2.899
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 186.5,
        "saikou": 3.8,
        "heikin": 2.4,
        "boshuAvg30d": 122.4,
        "heikinAvg30d": 2.935
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 164.632,
        "saikou": 2.69,
        "heikin": 1.8,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.661
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 164.632,
        "saikou": 2.69,
        "heikin": 1.56,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.733
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 158.372,
        "saikou": 2.29,
        "heikin": 1.58,
        "boshuAvg30d": 123.4,
        "heikinAvg30d": 2.549
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 163.116,
        "saikou": 2.29,
        "heikin": 1.19,
        "boshuAvg30d": 120.9,
        "heikinAvg30d": 2.212
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 169.477,
        "saikou": 2.29,
        "heikin": 1.2,
        "boshuAvg30d": 120.9,
        "heikinAvg30d": 2.203
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 171.473,
        "saikou": 2.29,
        "heikin": 1.25,
        "boshuAvg30d": 120.9,
        "heikinAvg30d": 2.508
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 171.473,
        "saikou": 2.29,
        "heikin": 1.25,
        "boshuAvg30d": 120.9,
        "heikinAvg30d": 2.643
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 169.573,
        "saikou": 1.38,
        "heikin": 0.85,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 2.654
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 191.441,
        "saikou": 1.61,
        "heikin": 0.94,
        "boshuAvg30d": 119.9,
        "heikinAvg30d": 2.991
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 164.632,
        "saikou": 2.29,
        "heikin": 1.28,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 3.611
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 164.632,
        "saikou": 2.29,
        "heikin": 1.23,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.169
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 164.632,
        "saikou": 3.45,
        "heikin": 1.91,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.426
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 155.491,
        "saikou": 4.14,
        "heikin": 2.05,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.765
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 155.491,
        "saikou": 2.29,
        "heikin": 1.19,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.888
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 155.491,
        "saikou": 2.29,
        "heikin": 1.12,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 4.733
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 156.371,
        "saikou": 3.41,
        "heikin": 0.88,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 5.014
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 154.471,
        "saikou": 2.29,
        "heikin": 1.13,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.724
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 154.471,
        "saikou": 2.29,
        "heikin": 1.13,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.559
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 124.666,
        "saikou": 3.3,
        "heikin": 0.76,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.338
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 182.227,
        "saikou": 3.15,
        "heikin": 0.73,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 4.551
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 182.227,
        "saikou": 2.69,
        "heikin": 0.72,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 4.503
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 174.164,
        "saikou": 1.66,
        "heikin": 1.58,
        "boshuAvg30d": 116.9,
        "heikinAvg30d": 3.915
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 164.572,
        "saikou": 1.38,
        "heikin": 1.34,
        "boshuAvg30d": 116.9,
        "heikinAvg30d": 3.41
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 188.791,
        "saikou": 1.39,
        "heikin": 1.21,
        "boshuAvg30d": 116.9,
        "heikinAvg30d": 3.511
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 188.791,
        "saikou": 1.39,
        "heikin": 1.21,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 3.134
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 187.791,
        "saikou": 1.39,
        "heikin": 1.21,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 3.157
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 187.791,
        "saikou": 2.29,
        "heikin": 1.36,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.471
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 100.326,
        "saikou": 1.7,
        "heikin": 0.8,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.885
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.796
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.787
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 0.85,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.779
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 99.326,
        "saikou": 1.7,
        "heikin": 0.87,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.834
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 99.326,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.826
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 96.326,
        "saikou": 1.7,
        "heikin": 0.7,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.824
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 84.783,
        "saikou": 1.6,
        "heikin": 0.72,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.785
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 96.326,
        "saikou": 1.6,
        "heikin": 0.72,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.837
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 96.326,
        "saikou": 1.6,
        "heikin": 0.72,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.853
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 96.326,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.861
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 96.326,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 41.1,
        "heikinAvg30d": 0.876
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.56,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 0.989
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.55,
        "boshuAvg30d": 44.6,
        "heikinAvg30d": 1.024
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.56,
        "boshuAvg30d": 45.1,
        "heikinAvg30d": 1.008
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.56,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 0.985
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 65.326,
        "saikou": 1.7,
        "heikin": 1.57,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 1.024
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 65.326,
        "saikou": 2.95,
        "heikin": 1.73,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 0.961
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 65.326,
        "saikou": 1.99,
        "heikin": 1.65,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.945
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 65.326,
        "saikou": 2.15,
        "heikin": 1.68,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 0.92
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 65.326,
        "saikou": 1.9,
        "heikin": 1.59,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 0.857
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 65.326,
        "saikou": 1.75,
        "heikin": 1.57,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 0.915
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 63.343,
        "saikou": 1.75,
        "heikin": 1.59,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 0.922
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 63.343,
        "saikou": 1.6,
        "heikin": 1.58,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 0.899
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.56,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 0.92
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.56,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 0.939
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.56,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 0.897
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 0.851
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.56,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 0.889
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.57,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 0.932
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 65.326,
        "saikou": 1.7,
        "heikin": 1.58,
        "boshuAvg30d": 44.6,
        "heikinAvg30d": 1.063
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 65.326,
        "saikou": 2.19,
        "heikin": 1.62,
        "boshuAvg30d": 44.6,
        "heikinAvg30d": 1.048
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 65.326,
        "saikou": 3.49,
        "heikin": 1.81,
        "boshuAvg30d": 44.6,
        "heikinAvg30d": 1.162
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 65.326,
        "saikou": 3.59,
        "heikin": 2.05,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 1.17
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 65.326,
        "saikou": 1.7,
        "heikin": 1.58,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 1.229
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 65.326,
        "saikou": 1.6,
        "heikin": 1.58,
        "boshuAvg30d": 43.1,
        "heikinAvg30d": 1.185
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 65.326,
        "saikou": 1.7,
        "heikin": 1.59,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.202
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 65.326,
        "saikou": 1.7,
        "heikin": 1.59,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.173
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 65.326,
        "saikou": 1.7,
        "heikin": 1.59,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.132
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 65.326,
        "saikou": 3.85,
        "heikin": 1.68,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.167
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 65.326,
        "saikou": 3.5,
        "heikin": 1.72,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.105
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 65.326,
        "saikou": 2.7,
        "heikin": 1.66,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.173
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 97.343,
        "saikou": 1.6,
        "heikin": 0.67,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.071
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 97.343,
        "saikou": 1.7,
        "heikin": 0.82,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.039
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 127.326,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.005
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 128.326,
        "saikou": 1.6,
        "heikin": 0.52,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 0.978
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 128.326,
        "saikou": 1.6,
        "heikin": 0.52,
        "boshuAvg30d": 42.1,
        "heikinAvg30d": 1.001
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 164.826,
        "saikou": 1.7,
        "heikin": 0.96,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.976
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 210.834,
        "saikou": 7.5,
        "heikin": 4.85,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.496
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 193.829,
        "saikou": 7.53,
        "heikin": 4.88,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.548
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 192.008,
        "saikou": 7.36,
        "heikin": 4.81,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.54
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 199.943,
        "saikou": 7.3,
        "heikin": 4.72,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.49
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 199.943,
        "saikou": 7.3,
        "heikin": 4.72,
        "boshuAvg30d": 164.3,
        "heikinAvg30d": 3.255
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 225.558,
        "saikou": 7.41,
        "heikin": 4.79,
        "boshuAvg30d": 163.8,
        "heikinAvg30d": 3.567
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 258.104,
        "saikou": 7.49,
        "heikin": 4.76,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.326
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 252.278,
        "saikou": 7.56,
        "heikin": 4.74,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.33
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 254.217,
        "saikou": 7.58,
        "heikin": 4.76,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.372
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 261.024,
        "saikou": 7.57,
        "heikin": 4.8,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.609
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 259.048,
        "saikou": 7.54,
        "heikin": 4.79,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.788
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 259.135,
        "saikou": 7.48,
        "heikin": 4.8,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 4.019
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 255.737,
        "saikou": 7.5,
        "heikin": 4.75,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.286
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 257.648,
        "saikou": 7.9,
        "heikin": 4.99,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 4.618
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 253.764,
        "saikou": 8.42,
        "heikin": 5.42,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 4.465
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 254.869,
        "saikou": 9.09,
        "heikin": 5.76,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 4.253
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 247.182,
        "saikou": 10,
        "heikin": 6.57,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 4.388
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 250.803,
        "saikou": 10,
        "heikin": 6.61,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 4.337
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 239.254,
        "saikou": 10,
        "heikin": 6.43,
        "boshuAvg30d": 174.3,
        "heikinAvg30d": 4.206
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 241.266,
        "saikou": 10,
        "heikin": 6.44,
        "boshuAvg30d": 175.3,
        "heikinAvg30d": 4.211
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 212.398,
        "saikou": 10,
        "heikin": 6.53,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 4.524
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 217.442,
        "saikou": 10,
        "heikin": 6.61,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 4.001
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 205.539,
        "saikou": 10,
        "heikin": 6.56,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 3.602
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 203.563,
        "saikou": 10,
        "heikin": 6.59,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 3.244
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 182.348,
        "saikou": 9.22,
        "heikin": 6.31,
        "boshuAvg30d": 176.9,
        "heikinAvg30d": 3.158
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 182.348,
        "saikou": 8.64,
        "heikin": 5.94,
        "boshuAvg30d": 176.9,
        "heikinAvg30d": 3.155
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 218.041,
        "saikou": 10,
        "heikin": 6.5,
        "boshuAvg30d": 176.9,
        "heikinAvg30d": 3.801
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 220.039,
        "saikou": 10,
        "heikin": 7.76,
        "boshuAvg30d": 175.9,
        "heikinAvg30d": 4.32
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 232.331,
        "saikou": 10,
        "heikin": 6.43,
        "boshuAvg30d": 175.9,
        "heikinAvg30d": 4.293
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 234.231,
        "saikou": 10,
        "heikin": 6.51,
        "boshuAvg30d": 173.9,
        "heikinAvg30d": 4.809
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 245.59,
        "saikou": 10,
        "heikin": 7.11,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 4.855
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 243.63,
        "saikou": 10,
        "heikin": 6.68,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 5.419
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 255.134,
        "saikou": 10,
        "heikin": 6.78,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 5.468
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 229.424,
        "saikou": 10,
        "heikin": 6.8,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 6.051
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 213.544,
        "saikou": 10,
        "heikin": 7,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 6.219
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 181.614,
        "saikou": 10,
        "heikin": 6.86,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 6.076
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 192.139,
        "saikou": 10,
        "heikin": 6.8,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 6.294
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 194.935,
        "saikou": 10,
        "heikin": 7.96,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 6.058
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 189.868,
        "saikou": 10,
        "heikin": 7.88,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 6.144
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 191.857,
        "saikou": 10,
        "heikin": 6.56,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 5.919
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 219.345,
        "saikou": 9.34,
        "heikin": 6.04,
        "boshuAvg30d": 166.9,
        "heikinAvg30d": 5.583
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 213.699,
        "saikou": 8.96,
        "heikin": 5.78,
        "boshuAvg30d": 166.9,
        "heikinAvg30d": 5.632
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 219.279,
        "saikou": 8.56,
        "heikin": 5.45,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 5.552
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 211.733,
        "saikou": 8.32,
        "heikin": 5.3,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 5.279
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 219.656,
        "saikou": 8.06,
        "heikin": 5.11,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 4.735
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 227.588,
        "saikou": 7.55,
        "heikin": 4.79,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 4.367
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 225.64,
        "saikou": 7.3,
        "heikin": 4.63,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 4.021
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 222.618,
        "saikou": 6.52,
        "heikin": 4.1,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 3.646
      }
    ]
  }
};
