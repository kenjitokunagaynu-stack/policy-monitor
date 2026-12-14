// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/15〜2026/12/14）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-15",
  "fetchedAt": "2026-12-14",
  "avgWindowLabel": "過去30日平均（2026/11/15〜2026/12/14）",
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
      "boshu": 1088,
      "ouatsu": 1628.397,
      "saikou": 10,
      "heikin": 2.39,
      "boshuAvg30d": 1064.3,
      "heikinAvg30d": 2.25
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1088,
      "ouatsu": 1687.974,
      "saikou": 10,
      "heikin": 1.96,
      "boshuAvg30d": 1064.3,
      "heikinAvg30d": 2.281
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1088,
      "ouatsu": 1675.332,
      "saikou": 9.91,
      "heikin": 2.24,
      "boshuAvg30d": 1064.3,
      "heikinAvg30d": 2.179
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1087,
      "ouatsu": 1798.199,
      "saikou": 10,
      "heikin": 2.19,
      "boshuAvg30d": 1063.3,
      "heikinAvg30d": 2.213
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 1082,
      "ouatsu": 1824.992,
      "saikou": 9.8,
      "heikin": 1.86,
      "boshuAvg30d": 1057.8,
      "heikinAvg30d": 2.186
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 1082,
      "ouatsu": 1891.099,
      "saikou": 9.91,
      "heikin": 2.27,
      "boshuAvg30d": 1057.8,
      "heikinAvg30d": 2.341
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1078,
      "ouatsu": 1873.816,
      "saikou": 9.8,
      "heikin": 2.2,
      "boshuAvg30d": 1071.1,
      "heikinAvg30d": 2.444
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1080,
      "ouatsu": 1804.696,
      "saikou": 9.91,
      "heikin": 2.59,
      "boshuAvg30d": 1074.2,
      "heikinAvg30d": 2.495
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1081,
      "ouatsu": 1744.035,
      "saikou": 10,
      "heikin": 2.2,
      "boshuAvg30d": 1074.7,
      "heikinAvg30d": 2.528
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1083,
      "ouatsu": 1944.548,
      "saikou": 9.91,
      "heikin": 2.32,
      "boshuAvg30d": 1076.7,
      "heikinAvg30d": 2.465
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1083,
      "ouatsu": 1964.228,
      "saikou": 10,
      "heikin": 2.02,
      "boshuAvg30d": 1076.7,
      "heikinAvg30d": 2.58
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1083,
      "ouatsu": 2011.944,
      "saikou": 10,
      "heikin": 2.21,
      "boshuAvg30d": 1076.7,
      "heikinAvg30d": 2.58
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1144,
      "ouatsu": 1931.049,
      "saikou": 9.8,
      "heikin": 2,
      "boshuAvg30d": 1136.6,
      "heikinAvg30d": 2.736
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1167,
      "ouatsu": 1785.477,
      "saikou": 9.8,
      "heikin": 2.13,
      "boshuAvg30d": 1160.7,
      "heikinAvg30d": 3.049
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1187,
      "ouatsu": 1716.337,
      "saikou": 10,
      "heikin": 2.94,
      "boshuAvg30d": 1180.8,
      "heikinAvg30d": 3.202
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1201,
      "ouatsu": 1805.002,
      "saikou": 9.8,
      "heikin": 2.31,
      "boshuAvg30d": 1195.4,
      "heikinAvg30d": 3.097
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1201,
      "ouatsu": 1718.024,
      "saikou": 10,
      "heikin": 2.78,
      "boshuAvg30d": 1195.4,
      "heikinAvg30d": 3.018
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1201,
      "ouatsu": 1633.278,
      "saikou": 10,
      "heikin": 2.73,
      "boshuAvg30d": 1195.4,
      "heikinAvg30d": 3.007
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1130,
      "ouatsu": 1678.596,
      "saikou": 9.91,
      "heikin": 2.57,
      "boshuAvg30d": 1150.2,
      "heikinAvg30d": 2.922
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1135,
      "ouatsu": 1652.949,
      "saikou": 10,
      "heikin": 2.28,
      "boshuAvg30d": 1155.2,
      "heikinAvg30d": 3.004
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1141,
      "ouatsu": 1620.498,
      "saikou": 10,
      "heikin": 2.22,
      "boshuAvg30d": 1154.4,
      "heikinAvg30d": 3.051
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1142,
      "ouatsu": 1623.565,
      "saikou": 9.91,
      "heikin": 2.55,
      "boshuAvg30d": 1157.0,
      "heikinAvg30d": 2.985
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1138,
      "ouatsu": 1681.781,
      "saikou": 10,
      "heikin": 2.27,
      "boshuAvg30d": 1151.5,
      "heikinAvg30d": 2.937
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1138,
      "ouatsu": 1859.2,
      "saikou": 9.7,
      "heikin": 2.34,
      "boshuAvg30d": 1151.5,
      "heikinAvg30d": 2.924
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1127,
      "ouatsu": 1852.508,
      "saikou": 8.43,
      "heikin": 2.1,
      "boshuAvg30d": 1139.1,
      "heikinAvg30d": 2.66
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1127,
      "ouatsu": 1915.264,
      "saikou": 9,
      "heikin": 1.9,
      "boshuAvg30d": 1139.1,
      "heikinAvg30d": 2.733
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1127,
      "ouatsu": 1552.748,
      "saikou": 9.2,
      "heikin": 2.42,
      "boshuAvg30d": 1139.1,
      "heikinAvg30d": 2.88
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1121,
      "ouatsu": 1415.072,
      "saikou": 9.99,
      "heikin": 2.74,
      "boshuAvg30d": 1134.2,
      "heikinAvg30d": 3.055
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1120,
      "ouatsu": 1313.277,
      "saikou": 10,
      "heikin": 2.49,
      "boshuAvg30d": 1133.2,
      "heikinAvg30d": 3.033
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1116,
      "ouatsu": 1445.468,
      "saikou": 9,
      "heikin": 2.41,
      "boshuAvg30d": 1128.1,
      "heikinAvg30d": 3.185
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1187,
      "ouatsu": 1481.249,
      "saikou": 10,
      "heikin": 2.68,
      "boshuAvg30d": 1176.6,
      "heikinAvg30d": 3.162
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1188,
      "ouatsu": 1523.671,
      "saikou": 10,
      "heikin": 2.36,
      "boshuAvg30d": 1177.0,
      "heikinAvg30d": 3.371
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1189,
      "ouatsu": 1416.298,
      "saikou": 10,
      "heikin": 2.49,
      "boshuAvg30d": 1177.5,
      "heikinAvg30d": 3.526
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1185,
      "ouatsu": 1227.207,
      "saikou": 10,
      "heikin": 2.33,
      "boshuAvg30d": 1174.6,
      "heikinAvg30d": 3.6
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1183,
      "ouatsu": 1235.763,
      "saikou": 10,
      "heikin": 2.34,
      "boshuAvg30d": 1172.6,
      "heikinAvg30d": 3.675
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1178,
      "ouatsu": 1217.026,
      "saikou": 10,
      "heikin": 2.54,
      "boshuAvg30d": 1163.7,
      "heikinAvg30d": 3.617
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1174,
      "ouatsu": 1297.292,
      "saikou": 10,
      "heikin": 2.19,
      "boshuAvg30d": 1159.7,
      "heikinAvg30d": 3.526
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1173,
      "ouatsu": 1338.496,
      "saikou": 9.99,
      "heikin": 2.47,
      "boshuAvg30d": 1159.2,
      "heikinAvg30d": 3.417
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1174,
      "ouatsu": 1302.066,
      "saikou": 10,
      "heikin": 2.07,
      "boshuAvg30d": 1159.7,
      "heikinAvg30d": 3.305
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1171,
      "ouatsu": 1333.282,
      "saikou": 10,
      "heikin": 2.44,
      "boshuAvg30d": 1157.2,
      "heikinAvg30d": 3.183
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1168,
      "ouatsu": 1328.861,
      "saikou": 10,
      "heikin": 2.28,
      "boshuAvg30d": 1152.1,
      "heikinAvg30d": 3.119
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1167,
      "ouatsu": 1494.068,
      "saikou": 10,
      "heikin": 2.65,
      "boshuAvg30d": 1151.6,
      "heikinAvg30d": 3.076
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1077,
      "ouatsu": 1507.087,
      "saikou": 10,
      "heikin": 2.69,
      "boshuAvg30d": 1065.0,
      "heikinAvg30d": 2.962
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1078,
      "ouatsu": 1545.871,
      "saikou": 10,
      "heikin": 2.92,
      "boshuAvg30d": 1067.1,
      "heikinAvg30d": 2.982
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1078,
      "ouatsu": 1576.502,
      "saikou": 10,
      "heikin": 2.7,
      "boshuAvg30d": 1066.6,
      "heikinAvg30d": 2.929
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1069,
      "ouatsu": 1660.866,
      "saikou": 10,
      "heikin": 2.48,
      "boshuAvg30d": 1058.6,
      "heikinAvg30d": 2.793
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 1059,
      "ouatsu": 1664.361,
      "saikou": 9.5,
      "heikin": 2.41,
      "boshuAvg30d": 1049.7,
      "heikinAvg30d": 2.729
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 1051,
      "ouatsu": 1481.514,
      "saikou": 9,
      "heikin": 2.28,
      "boshuAvg30d": 1041.7,
      "heikinAvg30d": 2.514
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
        "ouatsu": 51.918,
        "saikou": 10,
        "heikin": 8.06,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 4.731
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 53.05,
        "saikou": 10,
        "heikin": 8.47,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 5.197
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 123.208,
        "saikou": 9.91,
        "heikin": 9.54,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 4.875
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 123.208,
        "saikou": 10,
        "heikin": 9.23,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 5.372
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 96.918,
        "saikou": 9.8,
        "heikin": 8.1,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.319
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 126.208,
        "saikou": 9.91,
        "heikin": 9.59,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.514
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 96.908,
        "saikou": 9.8,
        "heikin": 8.76,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 5.903
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 128.198,
        "saikou": 9.91,
        "heikin": 9.24,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 5.86
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 98.958,
        "saikou": 10,
        "heikin": 8.57,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 6.619
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 130.098,
        "saikou": 9.91,
        "heikin": 9.42,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 6.28
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 101.798,
        "saikou": 10,
        "heikin": 8.65,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 6.574
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 130.098,
        "saikou": 10,
        "heikin": 9.45,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 6.07
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 99.198,
        "saikou": 9.8,
        "heikin": 8.73,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 6.236
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 101.198,
        "saikou": 9.8,
        "heikin": 8.33,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 6.422
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 127.098,
        "saikou": 10,
        "heikin": 9.36,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.488
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 99.248,
        "saikou": 9.8,
        "heikin": 8.57,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.722
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 125.108,
        "saikou": 10,
        "heikin": 9.36,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.282
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 76.808,
        "saikou": 10,
        "heikin": 8.96,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 5.601
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 123.118,
        "saikou": 9.91,
        "heikin": 9.51,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 5.768
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 100.908,
        "saikou": 10,
        "heikin": 8.26,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 5.578
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 99.008,
        "saikou": 10,
        "heikin": 8.84,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 5.626
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 121.208,
        "saikou": 9.91,
        "heikin": 9.38,
        "boshuAvg30d": 52.6,
        "heikinAvg30d": 5.688
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 82.37,
        "saikou": 10,
        "heikin": 8.77,
        "boshuAvg30d": 52.6,
        "heikinAvg30d": 5.911
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 97.908,
        "saikou": 9.7,
        "heikin": 8.63,
        "boshuAvg30d": 52.6,
        "heikinAvg30d": 6.041
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 131.968,
        "saikou": 8.43,
        "heikin": 3.42,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 4.459
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 140,
        "saikou": 9,
        "heikin": 3.59,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 4.867
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 97.95,
        "saikou": 9.2,
        "heikin": 8.66,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 5.498
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 70,
        "saikou": 9,
        "heikin": 8.71,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 5.971
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 95.968,
        "saikou": 9,
        "heikin": 8.1,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 5.147
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 96.44,
        "saikou": 9,
        "heikin": 8.05,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.284
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 71.99,
        "saikou": 9.2,
        "heikin": 8.62,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.706
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 74.99,
        "saikou": 9.5,
        "heikin": 8.9,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 7.117
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 98.848,
        "saikou": 9.8,
        "heikin": 8.85,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.756
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 104.058,
        "saikou": 10,
        "heikin": 8.47,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.677
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 105.898,
        "saikou": 9.8,
        "heikin": 8.7,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.394
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 127.208,
        "saikou": 10,
        "heikin": 9.59,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.594
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 99.765,
        "saikou": 9.4,
        "heikin": 8.63,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.833
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 125.218,
        "saikou": 9.91,
        "heikin": 9.5,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.583
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 103.818,
        "saikou": 9.8,
        "heikin": 8.76,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.511
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 127.118,
        "saikou": 9.91,
        "heikin": 9.5,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.077
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 93.598,
        "saikou": 9.8,
        "heikin": 7.4,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.66
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 97.918,
        "saikou": 9.7,
        "heikin": 8.68,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.809
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 74.968,
        "saikou": 9.5,
        "heikin": 8.72,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 6.024
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 99.968,
        "saikou": 9.2,
        "heikin": 8.61,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 6.438
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 74.968,
        "saikou": 9.4,
        "heikin": 8.76,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.283
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 74.968,
        "saikou": 9,
        "heikin": 8.56,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 5.99
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 98.968,
        "saikou": 9.5,
        "heikin": 8.72,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.347
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 74.968,
        "saikou": 9,
        "heikin": 8.45,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 5.777
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 127.21,
        "saikou": 3.22,
        "heikin": 2.35,
        "boshuAvg30d": 104.9,
        "heikinAvg30d": 4.685
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 120.336,
        "saikou": 3.18,
        "heikin": 2.97,
        "boshuAvg30d": 104.9,
        "heikinAvg30d": 5.003
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 120.336,
        "saikou": 3.99,
        "heikin": 2.84,
        "boshuAvg30d": 104.9,
        "heikinAvg30d": 5.351
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 120.396,
        "saikou": 3.99,
        "heikin": 2.6,
        "boshuAvg30d": 104.9,
        "heikinAvg30d": 5.179
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 118.596,
        "saikou": 3.2,
        "heikin": 3.2,
        "boshuAvg30d": 104.5,
        "heikinAvg30d": 4.753
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 120.396,
        "saikou": 3.21,
        "heikin": 2.71,
        "boshuAvg30d": 104.9,
        "heikinAvg30d": 4.715
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 118.896,
        "saikou": 3.95,
        "heikin": 2.71,
        "boshuAvg30d": 121.1,
        "heikinAvg30d": 4.167
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 118.4,
        "saikou": 3.99,
        "heikin": 2.84,
        "boshuAvg30d": 121.7,
        "heikinAvg30d": 3.861
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 120.598,
        "saikou": 3.3,
        "heikin": 3.08,
        "boshuAvg30d": 121.1,
        "heikinAvg30d": 4.072
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 122.398,
        "saikou": 3.36,
        "heikin": 2.87,
        "boshuAvg30d": 121.7,
        "heikinAvg30d": 4.293
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 126.294,
        "saikou": 3.19,
        "heikin": 3.19,
        "boshuAvg30d": 121.7,
        "heikinAvg30d": 4.038
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 120.748,
        "saikou": 3.27,
        "heikin": 3.27,
        "boshuAvg30d": 121.7,
        "heikinAvg30d": 3.888
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 146.594,
        "saikou": 4.12,
        "heikin": 2.84,
        "boshuAvg30d": 128.7,
        "heikinAvg30d": 3.952
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 98.894,
        "saikou": 6.02,
        "heikin": 3.87,
        "boshuAvg30d": 131.7,
        "heikinAvg30d": 3.848
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 112.964,
        "saikou": 10,
        "heikin": 3.43,
        "boshuAvg30d": 135.2,
        "heikinAvg30d": 4.333
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 109.664,
        "saikou": 5.03,
        "heikin": 2.94,
        "boshuAvg30d": 137.2,
        "heikinAvg30d": 4.435
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 112.964,
        "saikou": 4.05,
        "heikin": 2.69,
        "boshuAvg30d": 137.2,
        "heikinAvg30d": 4.428
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 109.499,
        "saikou": 3.99,
        "heikin": 2.88,
        "boshuAvg30d": 137.2,
        "heikinAvg30d": 4.634
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 112.964,
        "saikou": 4.35,
        "heikin": 2.44,
        "boshuAvg30d": 84.5,
        "heikinAvg30d": 4.436
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 112.964,
        "saikou": 6.26,
        "heikin": 3.67,
        "boshuAvg30d": 85.5,
        "heikinAvg30d": 4.487
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 111.041,
        "saikou": 5.1,
        "heikin": 3.99,
        "boshuAvg30d": 81.8,
        "heikinAvg30d": 4.956
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 81.301,
        "saikou": 5.05,
        "heikin": 4.18,
        "boshuAvg30d": 82.8,
        "heikinAvg30d": 4.899
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 79.81,
        "saikou": 6.42,
        "heikin": 5,
        "boshuAvg30d": 83.3,
        "heikinAvg30d": 5.086
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 79.81,
        "saikou": 6.42,
        "heikin": 5,
        "boshuAvg30d": 83.3,
        "heikinAvg30d": 5.109
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 69.14,
        "saikou": 6.63,
        "heikin": 5.44,
        "boshuAvg30d": 81.6,
        "heikinAvg30d": 5.331
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 67.144,
        "saikou": 6.64,
        "heikin": 6.17,
        "boshuAvg30d": 81.6,
        "heikinAvg30d": 5.183
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 68.86,
        "saikou": 5.76,
        "heikin": 5.13,
        "boshuAvg30d": 81.6,
        "heikinAvg30d": 4.851
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 70.856,
        "saikou": 4.78,
        "heikin": 4.31,
        "boshuAvg30d": 80.6,
        "heikinAvg30d": 4.937
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 46.82,
        "saikou": 10,
        "heikin": 5.36,
        "boshuAvg30d": 81.1,
        "heikinAvg30d": 4.733
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 100.56,
        "saikou": 6.28,
        "heikin": 4.18,
        "boshuAvg30d": 79.6,
        "heikinAvg30d": 3.871
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 98.91,
        "saikou": 10,
        "heikin": 3.36,
        "boshuAvg30d": 137.6,
        "heikinAvg30d": 3.624
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 98.946,
        "saikou": 10,
        "heikin": 3.22,
        "boshuAvg30d": 137.6,
        "heikinAvg30d": 3.489
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 86.946,
        "saikou": 10,
        "heikin": 3.14,
        "boshuAvg30d": 137.6,
        "heikinAvg30d": 3.47
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 39.709,
        "saikou": 9.99,
        "heikin": 1.81,
        "boshuAvg30d": 137.1,
        "heikinAvg30d": 3.166
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 44.659,
        "saikou": 10,
        "heikin": 2.12,
        "boshuAvg30d": 136.1,
        "heikinAvg30d": 3.438
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 43.164,
        "saikou": 9.99,
        "heikin": 1.83,
        "boshuAvg30d": 134.1,
        "heikinAvg30d": 3.106
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 58.624,
        "saikou": 10,
        "heikin": 2.9,
        "boshuAvg30d": 133.7,
        "heikinAvg30d": 3.081
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 57.124,
        "saikou": 9.99,
        "heikin": 2.25,
        "boshuAvg30d": 133.7,
        "heikinAvg30d": 2.967
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 54.828,
        "saikou": 10,
        "heikin": 2.83,
        "boshuAvg30d": 133.7,
        "heikinAvg30d": 3.065
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 56.628,
        "saikou": 10,
        "heikin": 2.85,
        "boshuAvg30d": 133.1,
        "heikinAvg30d": 3.138
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 82.413,
        "saikou": 10,
        "heikin": 2.98,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 3.258
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 95.013,
        "saikou": 10,
        "heikin": 3,
        "boshuAvg30d": 133.1,
        "heikinAvg30d": 3.349
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 98.968,
        "saikou": 10,
        "heikin": 2.87,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 2.638
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 98.968,
        "saikou": 10,
        "heikin": 2.5,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 3.081
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 86.968,
        "saikou": 10,
        "heikin": 2.42,
        "boshuAvg30d": 47.0,
        "heikinAvg30d": 3.235
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 97.318,
        "saikou": 10,
        "heikin": 3.33,
        "boshuAvg30d": 46.0,
        "heikinAvg30d": 4.081
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 85.068,
        "saikou": 6.02,
        "heikin": 3.28,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 4.372
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 81.768,
        "saikou": 6.41,
        "heikin": 3.61,
        "boshuAvg30d": 44.0,
        "heikinAvg30d": 5.278
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 236,
        "ouatsu": 454.471,
        "saikou": 1.45,
        "heikin": 0.98,
        "boshuAvg30d": 179.6,
        "heikinAvg30d": 1.033
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 236,
        "ouatsu": 535.969,
        "saikou": 1.37,
        "heikin": 0.99,
        "boshuAvg30d": 179.6,
        "heikinAvg30d": 1.038
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 236,
        "ouatsu": 416.8,
        "saikou": 1.25,
        "heikin": 0.85,
        "boshuAvg30d": 179.6,
        "heikinAvg30d": 0.979
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 235,
        "ouatsu": 492.835,
        "saikou": 1.44,
        "heikin": 0.97,
        "boshuAvg30d": 179.1,
        "heikinAvg30d": 0.913
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 234,
        "ouatsu": 585.977,
        "saikou": 1.41,
        "heikin": 0.79,
        "boshuAvg30d": 177.6,
        "heikinAvg30d": 0.853
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 233,
        "ouatsu": 607.964,
        "saikou": 1.39,
        "heikin": 0.97,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 0.985
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 231,
        "ouatsu": 623.092,
        "saikou": 1.55,
        "heikin": 1,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 0.949
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 233,
        "ouatsu": 558.336,
        "saikou": 1.56,
        "heikin": 1.02,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 1.06
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 233,
        "ouatsu": 529.312,
        "saikou": 1.59,
        "heikin": 1.17,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 0.951
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 234,
        "ouatsu": 625.751,
        "saikou": 1.6,
        "heikin": 1.05,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.057
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 234,
        "ouatsu": 607.965,
        "saikou": 1.58,
        "heikin": 1.17,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.068
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 234,
        "ouatsu": 714.171,
        "saikou": 1.49,
        "heikin": 0.69,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 1.094
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 255,
        "ouatsu": 598.84,
        "saikou": 1.92,
        "heikin": 0.65,
        "boshuAvg30d": 198.2,
        "heikinAvg30d": 1.519
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 263,
        "ouatsu": 383.338,
        "saikou": 2.53,
        "heikin": 0.82,
        "boshuAvg30d": 206.2,
        "heikinAvg30d": 1.972
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 268,
        "ouatsu": 389.837,
        "saikou": 1,
        "heikin": 0.76,
        "boshuAvg30d": 211.4,
        "heikinAvg30d": 2.165
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 272,
        "ouatsu": 468.141,
        "saikou": 3.24,
        "heikin": 1.16,
        "boshuAvg30d": 215.9,
        "heikinAvg30d": 2.045
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 272,
        "ouatsu": 417.301,
        "saikou": 1.12,
        "heikin": 0.75,
        "boshuAvg30d": 215.9,
        "heikinAvg30d": 1.609
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 272,
        "ouatsu": 381.305,
        "saikou": 1.32,
        "heikin": 0.81,
        "boshuAvg30d": 215.9,
        "heikinAvg30d": 2.055
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 263,
        "ouatsu": 382.496,
        "saikou": 1.19,
        "heikin": 0.76,
        "boshuAvg30d": 206.4,
        "heikinAvg30d": 1.691
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 263,
        "ouatsu": 385.991,
        "saikou": 8,
        "heikin": 0.87,
        "boshuAvg30d": 206.4,
        "heikinAvg30d": 1.518
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 263,
        "ouatsu": 437.222,
        "saikou": 1.26,
        "heikin": 0.83,
        "boshuAvg30d": 206.4,
        "heikinAvg30d": 1.41
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 262,
        "ouatsu": 507.593,
        "saikou": 8,
        "heikin": 0.9,
        "boshuAvg30d": 205.9,
        "heikinAvg30d": 1.498
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 258,
        "ouatsu": 556.568,
        "saikou": 1.44,
        "heikin": 0.63,
        "boshuAvg30d": 202.1,
        "heikinAvg30d": 1.555
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 259,
        "ouatsu": 673.7,
        "saikou": 2.35,
        "heikin": 1.52,
        "boshuAvg30d": 202.6,
        "heikinAvg30d": 1.633
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 259,
        "ouatsu": 667.666,
        "saikou": 1.81,
        "heikin": 1.12,
        "boshuAvg30d": 201.5,
        "heikinAvg30d": 1.103
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 259,
        "ouatsu": 742.519,
        "saikou": 1.24,
        "heikin": 0.72,
        "boshuAvg30d": 201.5,
        "heikinAvg30d": 1.115
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 259,
        "ouatsu": 432.857,
        "saikou": 1.89,
        "heikin": 0.93,
        "boshuAvg30d": 201.5,
        "heikinAvg30d": 1.581
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 258,
        "ouatsu": 347.154,
        "saikou": 3.1,
        "heikin": 0.81,
        "boshuAvg30d": 201.0,
        "heikinAvg30d": 1.495
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 258,
        "ouatsu": 297.599,
        "saikou": 0.85,
        "heikin": 0.51,
        "boshuAvg30d": 200.5,
        "heikinAvg30d": 1.354
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 258,
        "ouatsu": 272.876,
        "saikou": 8,
        "heikin": 0.6,
        "boshuAvg30d": 200.5,
        "heikinAvg30d": 1.595
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 257,
        "ouatsu": 309.056,
        "saikou": 3.96,
        "heikin": 0.77,
        "boshuAvg30d": 199.3,
        "heikinAvg30d": 1.45
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 257,
        "ouatsu": 322.938,
        "saikou": 2.78,
        "heikin": 0.98,
        "boshuAvg30d": 199.3,
        "heikinAvg30d": 1.432
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 257,
        "ouatsu": 290.814,
        "saikou": 4.3,
        "heikin": 0.83,
        "boshuAvg30d": 199.3,
        "heikinAvg30d": 1.445
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 257,
        "ouatsu": 259.398,
        "saikou": 1.27,
        "heikin": 0.51,
        "boshuAvg30d": 199.3,
        "heikinAvg30d": 1.525
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 257,
        "ouatsu": 249.483,
        "saikou": 1.26,
        "heikin": 0.52,
        "boshuAvg30d": 199.3,
        "heikinAvg30d": 1.526
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 257,
        "ouatsu": 258.629,
        "saikou": 1.25,
        "heikin": 0.56,
        "boshuAvg30d": 195.5,
        "heikinAvg30d": 1.512
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 257,
        "ouatsu": 262.224,
        "saikou": 1.27,
        "heikin": 0.55,
        "boshuAvg30d": 196.5,
        "heikinAvg30d": 1.26
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 257,
        "ouatsu": 267.957,
        "saikou": 1.23,
        "heikin": 0.54,
        "boshuAvg30d": 196.5,
        "heikinAvg30d": 1.274
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 257,
        "ouatsu": 229.2,
        "saikou": 1.24,
        "heikin": 0.51,
        "boshuAvg30d": 196.5,
        "heikinAvg30d": 1.24
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 256,
        "ouatsu": 229.2,
        "saikou": 2.25,
        "heikin": 0.53,
        "boshuAvg30d": 196.1,
        "heikinAvg30d": 1.116
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 256,
        "ouatsu": 247.657,
        "saikou": 1.68,
        "heikin": 0.55,
        "boshuAvg30d": 195.5,
        "heikinAvg30d": 1.107
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 256,
        "ouatsu": 246.594,
        "saikou": 1.3,
        "heikin": 0.42,
        "boshuAvg30d": 195.5,
        "heikinAvg30d": 1.201
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 255,
        "ouatsu": 229.034,
        "saikou": 3.19,
        "heikin": 0.42,
        "boshuAvg30d": 194.5,
        "heikinAvg30d": 1.036
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 255,
        "ouatsu": 263.978,
        "saikou": 7.54,
        "heikin": 2.4,
        "boshuAvg30d": 194.5,
        "heikinAvg30d": 1.14
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 255,
        "ouatsu": 285.333,
        "saikou": 6.36,
        "heikin": 2.2,
        "boshuAvg30d": 194.5,
        "heikinAvg30d": 1.13
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 253,
        "ouatsu": 252.27,
        "saikou": 3.08,
        "heikin": 0.57,
        "boshuAvg30d": 192.5,
        "heikinAvg30d": 1.286
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 251,
        "ouatsu": 336.939,
        "saikou": 2.73,
        "heikin": 1.33,
        "boshuAvg30d": 190.5,
        "heikinAvg30d": 1.372
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 250,
        "ouatsu": 230.629,
        "saikou": 2.32,
        "heikin": 0.7,
        "boshuAvg30d": 189.5,
        "heikinAvg30d": 1.317
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 346.232,
        "saikou": 5.17,
        "heikin": 1.7,
        "boshuAvg30d": 91.7,
        "heikinAvg30d": 1.932
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 321.023,
        "saikou": 4.52,
        "heikin": 0.8,
        "boshuAvg30d": 91.7,
        "heikinAvg30d": 1.732
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 412.364,
        "saikou": 4.52,
        "heikin": 0.83,
        "boshuAvg30d": 91.7,
        "heikinAvg30d": 1.783
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 393.371,
        "saikou": 1.28,
        "heikin": 0.58,
        "boshuAvg30d": 91.1,
        "heikinAvg30d": 1.811
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 386.288,
        "saikou": 0.97,
        "heikin": 0.7,
        "boshuAvg30d": 90.7,
        "heikinAvg30d": 1.835
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 394.206,
        "saikou": 0.97,
        "heikin": 0.71,
        "boshuAvg30d": 90.1,
        "heikinAvg30d": 1.846
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 344.664,
        "saikou": 4.36,
        "heikin": 1.01,
        "boshuAvg30d": 88.7,
        "heikinAvg30d": 1.81
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 324.877,
        "saikou": 5.32,
        "heikin": 1.05,
        "boshuAvg30d": 88.7,
        "heikinAvg30d": 1.813
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 322.889,
        "saikou": 4.64,
        "heikin": 0.88,
        "boshuAvg30d": 88.7,
        "heikinAvg30d": 1.755
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 318.184,
        "saikou": 2.97,
        "heikin": 0.87,
        "boshuAvg30d": 88.7,
        "heikinAvg30d": 1.759
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 414.878,
        "saikou": 2.09,
        "heikin": 0.58,
        "boshuAvg30d": 88.7,
        "heikinAvg30d": 1.689
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 333.752,
        "saikou": 2.97,
        "heikin": 0.71,
        "boshuAvg30d": 88.7,
        "heikinAvg30d": 1.715
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 420.718,
        "saikou": 3.58,
        "heikin": 0.89,
        "boshuAvg30d": 98.7,
        "heikinAvg30d": 1.956
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 474.348,
        "saikou": 2,
        "heikin": 1.03,
        "boshuAvg30d": 103.2,
        "heikinAvg30d": 2.246
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 431.493,
        "saikou": 5.13,
        "heikin": 1.93,
        "boshuAvg30d": 106.2,
        "heikinAvg30d": 2.383
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 466.004,
        "saikou": 3.66,
        "heikin": 1.4,
        "boshuAvg30d": 108.2,
        "heikinAvg30d": 2.305
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 457.905,
        "saikou": 5.65,
        "heikin": 1.74,
        "boshuAvg30d": 108.2,
        "heikinAvg30d": 2.318
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 459.904,
        "saikou": 8,
        "heikin": 1.93,
        "boshuAvg30d": 108.2,
        "heikinAvg30d": 2.405
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 427.748,
        "saikou": 2.43,
        "heikin": 1.48,
        "boshuAvg30d": 113.2,
        "heikinAvg30d": 2.254
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 450.301,
        "saikou": 3.47,
        "heikin": 1.39,
        "boshuAvg30d": 113.2,
        "heikinAvg30d": 3.261
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 329.641,
        "saikou": 7.04,
        "heikin": 1.98,
        "boshuAvg30d": 113.7,
        "heikinAvg30d": 3.559
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 321.277,
        "saikou": 7.04,
        "heikin": 2.04,
        "boshuAvg30d": 113.2,
        "heikinAvg30d": 3.479
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 314.148,
        "saikou": 4,
        "heikin": 1.73,
        "boshuAvg30d": 112.7,
        "heikinAvg30d": 3.223
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 308.21,
        "saikou": 6.7,
        "heikin": 2.03,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 3.393
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 328.547,
        "saikou": 3.89,
        "heikin": 1.68,
        "boshuAvg30d": 107.7,
        "heikinAvg30d": 3.648
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 306.248,
        "saikou": 4,
        "heikin": 1.61,
        "boshuAvg30d": 107.7,
        "heikinAvg30d": 3.619
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 295.055,
        "saikou": 5.5,
        "heikin": 1.71,
        "boshuAvg30d": 107.7,
        "heikinAvg30d": 2.642
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 359.799,
        "saikou": 4.36,
        "heikin": 1.92,
        "boshuAvg30d": 107.2,
        "heikinAvg30d": 2.636
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 390.214,
        "saikou": 5.67,
        "heikin": 2.05,
        "boshuAvg30d": 107.2,
        "heikinAvg30d": 2.75
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 432.84,
        "saikou": 3.5,
        "heikin": 1.61,
        "boshuAvg30d": 107.2,
        "heikinAvg30d": 2.869
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 442.908,
        "saikou": 5.69,
        "heikin": 1.92,
        "boshuAvg30d": 105.7,
        "heikinAvg30d": 2.926
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 473.412,
        "saikou": 2.97,
        "heikin": 1.54,
        "boshuAvg30d": 105.7,
        "heikinAvg30d": 2.831
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 439.109,
        "saikou": 4.05,
        "heikin": 1.87,
        "boshuAvg30d": 105.7,
        "heikinAvg30d": 2.977
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 438.445,
        "saikou": 5.54,
        "heikin": 1.81,
        "boshuAvg30d": 104.7,
        "heikinAvg30d": 3.561
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 417.414,
        "saikou": 5.1,
        "heikin": 1.75,
        "boshuAvg30d": 104.7,
        "heikinAvg30d": 3.522
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 424.804,
        "saikou": 4.84,
        "heikin": 1.59,
        "boshuAvg30d": 104.1,
        "heikinAvg30d": 2.925
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 453.955,
        "saikou": 5.76,
        "heikin": 1.74,
        "boshuAvg30d": 102.6,
        "heikinAvg30d": 3.237
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 457.913,
        "saikou": 5.78,
        "heikin": 1.73,
        "boshuAvg30d": 102.1,
        "heikinAvg30d": 3.193
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 487.776,
        "saikou": 4.99,
        "heikin": 1.32,
        "boshuAvg30d": 102.6,
        "heikinAvg30d": 2.414
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 493.713,
        "saikou": 5.34,
        "heikin": 1.41,
        "boshuAvg30d": 102.6,
        "heikinAvg30d": 2.412
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 488.072,
        "saikou": 8.47,
        "heikin": 1.4,
        "boshuAvg30d": 102.6,
        "heikinAvg30d": 2.287
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 487.973,
        "saikou": 1.37,
        "heikin": 1.24,
        "boshuAvg30d": 102.6,
        "heikinAvg30d": 2.174
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 493.896,
        "saikou": 2.09,
        "heikin": 1.3,
        "boshuAvg30d": 104.1,
        "heikinAvg30d": 2.086
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 497.476,
        "saikou": 4.37,
        "heikin": 1.35,
        "boshuAvg30d": 104.1,
        "heikinAvg30d": 2.352
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 518.561,
        "saikou": 4.58,
        "heikin": 1.12,
        "boshuAvg30d": 104.1,
        "heikinAvg30d": 2.344
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 515.092,
        "saikou": 2.18,
        "heikin": 0.84,
        "boshuAvg30d": 102.6,
        "heikinAvg30d": 2.151
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 505.893,
        "saikou": 3.74,
        "heikin": 1.41,
        "boshuAvg30d": 101.1,
        "heikinAvg30d": 2.103
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 456.755,
        "saikou": 3.33,
        "heikin": 1.32,
        "boshuAvg30d": 98.1,
        "heikinAvg30d": 1.948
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
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.529
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 3.786
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 3.471
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.312
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 59.5,
        "heikinAvg30d": 4.008
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.448
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7.95,
        "heikin": 7.95,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 5.945
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.53,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 5.529
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 3.45,
        "heikin": 3.45,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.464
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.995
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.522
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 60.5,
        "heikinAvg30d": 4.763
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.5,
        "heikinAvg30d": 5.517
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.5,
        "heikinAvg30d": 5.224
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.83
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 4.865
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 6.231
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 1.9,
        "saikou": 7.95,
        "heikin": 7.95,
        "boshuAvg30d": 67.5,
        "heikinAvg30d": 5.156
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.92
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 6.027
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 6.05,
        "heikin": 6.05,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.877
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 7.95,
        "heikin": 7.95,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.377
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.785
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.267
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 4.054
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 4.539
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 7.45,
        "heikin": 7.45,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 5.895
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 6.379
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 7.168
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.5,
        "heikinAvg30d": 7.289
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 7.201
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 7.227
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 4.939,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.912
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 4.939,
        "saikou": 8.2,
        "heikin": 8.2,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 5.872
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 7.9,
        "heikin": 7.9,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.266
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 7.75,
        "heikin": 7.75,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.236
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 1.9,
        "saikou": 7.45,
        "heikin": 7.45,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.685
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 1.9,
        "saikou": 6.95,
        "heikin": 6.95,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.857
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 1.9,
        "saikou": 7.4,
        "heikin": 7.4,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.383
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 6.979
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 1.9,
        "saikou": 8.05,
        "heikin": 8.05,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.143
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 5.67
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 5.333
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 4.396
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.5,
        "heikinAvg30d": 5.953
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.5,
        "heikinAvg30d": 5.736
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 65.5,
        "heikinAvg30d": 5.647
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 1.9,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 64.5,
        "heikinAvg30d": 3.716
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 159.029,
        "saikou": 8.3,
        "heikin": 2.88,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 3.223
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 182.967,
        "saikou": 3.78,
        "heikin": 1.19,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 2.908
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 102.703,
        "saikou": 7.71,
        "heikin": 1.18,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 3.184
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 139.052,
        "saikou": 3.3,
        "heikin": 1.39,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 2.951
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 157.03,
        "saikou": 3.83,
        "heikin": 1.36,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 3.371
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 159.01,
        "saikou": 2.88,
        "heikin": 1.34,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 4.017
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 172.883,
        "saikou": 7.82,
        "heikin": 2.55,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 4.283
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 172.883,
        "saikou": 8.3,
        "heikin": 3.22,
        "boshuAvg30d": 260.0,
        "heikinAvg30d": 4.289
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 154.905,
        "saikou": 8,
        "heikin": 2.27,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 4.037
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 216.435,
        "saikou": 2.94,
        "heikin": 1.2,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 3.616
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 181.608,
        "saikou": 2.15,
        "heikin": 1.19,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 3.582
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 186.29,
        "saikou": 3.79,
        "heikin": 1.36,
        "boshuAvg30d": 261.0,
        "heikinAvg30d": 3.442
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 186.29,
        "saikou": 6.14,
        "heikin": 1.44,
        "boshuAvg30d": 271.0,
        "heikinAvg30d": 3.838
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 186.29,
        "saikou": 2.94,
        "heikin": 1.27,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 4.12
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 129.324,
        "saikou": 4.66,
        "heikin": 2.37,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 4.736
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 129.324,
        "saikou": 4.25,
        "heikin": 2.4,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 4.614
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 129.324,
        "saikou": 8.3,
        "heikin": 2.97,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 4.825
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 129.324,
        "saikou": 8.3,
        "heikin": 2.9,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 5.225
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 129.324,
        "saikou": 2.74,
        "heikin": 2.18,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 5.138
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 127.384,
        "saikou": 3.32,
        "heikin": 2.37,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 5.245
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 141.217,
        "saikou": 8.3,
        "heikin": 2.22,
        "boshuAvg30d": 284.0,
        "heikinAvg30d": 5.176
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 125.489,
        "saikou": 8.5,
        "heikin": 4.05,
        "boshuAvg30d": 283.0,
        "heikinAvg30d": 4.89
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 166.696,
        "saikou": 9.99,
        "heikin": 3.94,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 4.73
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 186.31,
        "saikou": 4,
        "heikin": 1.55,
        "boshuAvg30d": 282.0,
        "heikinAvg30d": 4.412
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 180.689,
        "saikou": 3.5,
        "heikin": 1.21,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 3.899
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 178.801,
        "saikou": 3.32,
        "heikin": 1.17,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 4.095
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 164.756,
        "saikou": 8.3,
        "heikin": 2.71,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 4.826
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 80.216,
        "saikou": 9.99,
        "heikin": 7.31,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 5.923
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 82.899,
        "saikou": 8.5,
        "heikin": 5.86,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 6.384
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 78.109,
        "saikou": 3.45,
        "heikin": 3.21,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 6.464
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 78.109,
        "saikou": 8.3,
        "heikin": 5.35,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 5.94
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 78.109,
        "saikou": 7.61,
        "heikin": 3.47,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 6.094
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 78.109,
        "saikou": 8.3,
        "heikin": 4.13,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 4.995
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 78.109,
        "saikou": 8.3,
        "heikin": 4.75,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 4.714
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 78.109,
        "saikou": 8.3,
        "heikin": 4.82,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 5.248
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 78.109,
        "saikou": 7.59,
        "heikin": 5.54,
        "boshuAvg30d": 278.5,
        "heikinAvg30d": 5.308
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 76.149,
        "saikou": 7.1,
        "heikin": 6.07,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 5.534
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 76.149,
        "saikou": 7.24,
        "heikin": 6.1,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 5.83
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 78.109,
        "saikou": 7.53,
        "heikin": 4.56,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 6.125
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 78.109,
        "saikou": 6.99,
        "heikin": 6.19,
        "boshuAvg30d": 276.5,
        "heikinAvg30d": 5.691
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 76.124,
        "saikou": 7.52,
        "heikin": 6.28,
        "boshuAvg30d": 275.9,
        "heikinAvg30d": 5.887
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 127.339,
        "saikou": 4.57,
        "heikin": 2.64,
        "boshuAvg30d": 276.5,
        "heikinAvg30d": 4.706
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 129.324,
        "saikou": 6.5,
        "heikin": 2.98,
        "boshuAvg30d": 276.5,
        "heikinAvg30d": 4.476
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 129.324,
        "saikou": 6.11,
        "heikin": 3.46,
        "boshuAvg30d": 276.5,
        "heikinAvg30d": 4.539
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 129.324,
        "saikou": 4.99,
        "heikin": 2.9,
        "boshuAvg30d": 276.5,
        "heikinAvg30d": 4.707
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 217.938,
        "saikou": 4.88,
        "heikin": 3.93,
        "boshuAvg30d": 274.5,
        "heikinAvg30d": 4.62
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 129.324,
        "saikou": 3,
        "heikin": 2.21,
        "boshuAvg30d": 273.0,
        "heikinAvg30d": 4.121
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 105.725,
        "saikou": 2.1,
        "heikin": 1.98,
        "boshuAvg30d": 270.5,
        "heikinAvg30d": 3.662
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 146.639,
        "saikou": 2.66,
        "heikin": 2,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.301
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 146.639,
        "saikou": 2.29,
        "heikin": 1.35,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.206
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 146.639,
        "saikou": 3.9,
        "heikin": 1.33,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.154
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 150.249,
        "saikou": 2.93,
        "heikin": 1.2,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.945
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 148.629,
        "saikou": 2.93,
        "heikin": 1.12,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.975
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 146.829,
        "saikou": 3.9,
        "heikin": 1.71,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.281
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 169.291,
        "saikou": 2.1,
        "heikin": 1.42,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 2.631
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 169.291,
        "saikou": 3.9,
        "heikin": 1.42,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.166
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 169.291,
        "saikou": 3.9,
        "heikin": 1.42,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 2.974
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 182.58,
        "saikou": 2.29,
        "heikin": 1.5,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.289
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 180.683,
        "saikou": 2.29,
        "heikin": 1.39,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.582
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 178.883,
        "saikou": 2.69,
        "heikin": 1.42,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.586
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 180.683,
        "saikou": 3.9,
        "heikin": 1.54,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.614
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 180.683,
        "saikou": 1.42,
        "heikin": 0.8,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.897
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 180.683,
        "saikou": 2.29,
        "heikin": 1.56,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 4.262
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 180.683,
        "saikou": 2.6,
        "heikin": 1.36,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 3.9
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 180.683,
        "saikou": 3.9,
        "heikin": 2.16,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 4.174
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 180.683,
        "saikou": 3.9,
        "heikin": 1.66,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 3.488
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 176.737,
        "saikou": 1.67,
        "heikin": 1.18,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.264
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 174.937,
        "saikou": 2.53,
        "heikin": 1.01,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 2.984
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 174.937,
        "saikou": 2.29,
        "heikin": 1.49,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 2.985
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 151.071,
        "saikou": 2.29,
        "heikin": 1.43,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 2.729
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 151.071,
        "saikou": 2.29,
        "heikin": 1.44,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 2.79
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 150.881,
        "saikou": 2.29,
        "heikin": 1.45,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 2.621
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 142.927,
        "saikou": 2.29,
        "heikin": 1.31,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.369
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 150.881,
        "saikou": 1.2,
        "heikin": 0.96,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.346
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 152.845,
        "saikou": 2.29,
        "heikin": 1.41,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.596
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 152.845,
        "saikou": 2.29,
        "heikin": 1.27,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.748
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 140.895,
        "saikou": 2.29,
        "heikin": 1.32,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 2.798
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 164.761,
        "saikou": 1.15,
        "heikin": 0.96,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 3.118
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 187.638,
        "saikou": 1.34,
        "heikin": 0.97,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 3.704
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 187.638,
        "saikou": 2.69,
        "heikin": 1.28,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.206
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 186.284,
        "saikou": 4.08,
        "heikin": 2.07,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.441
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 142.83,
        "saikou": 7.47,
        "heikin": 2.4,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.803
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 154.78,
        "saikou": 6.57,
        "heikin": 2.27,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 5.045
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 142.83,
        "saikou": 7.47,
        "heikin": 2.33,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.924
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 145.692,
        "saikou": 4.9,
        "heikin": 1.56,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 5.199
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 145.692,
        "saikou": 3.4,
        "heikin": 1.41,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.863
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 145.692,
        "saikou": 4.62,
        "heikin": 1.53,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.674
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 147.682,
        "saikou": 4.29,
        "heikin": 1.59,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.375
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 169.748,
        "saikou": 6.57,
        "heikin": 2.42,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 4.592
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 169.748,
        "saikou": 2.29,
        "heikin": 1.05,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 4.537
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 169.643,
        "saikou": 1.59,
        "heikin": 0.73,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 3.986
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 154.344,
        "saikou": 2.29,
        "heikin": 1.14,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 3.442
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 171.603,
        "saikou": 3.9,
        "heikin": 1.72,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 3.521
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 171.603,
        "saikou": 2,
        "heikin": 1.1,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 3.149
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 171.603,
        "saikou": 3.7,
        "heikin": 1.63,
        "boshuAvg30d": 115.3,
        "heikinAvg30d": 3.16
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 171.603,
        "saikou": 3.07,
        "heikin": 1.29,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.517
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 138.343,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.884
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 139.343,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.808
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 162.843,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.8
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 164.826,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.793
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 113.326,
        "saikou": 1.07,
        "heikin": 0.51,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.823
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 112.326,
        "saikou": 1.08,
        "heikin": 0.52,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.818
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 95.326,
        "saikou": 1.6,
        "heikin": 0.71,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.817
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 83.783,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.767
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 95.326,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.823
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 95.326,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.839
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 95.326,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.854
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 95.326,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.861
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 43.4,
        "heikinAvg30d": 0.942
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 44.4,
        "heikinAvg30d": 0.969
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 1.6,
        "heikin": 1.45,
        "boshuAvg30d": 44.9,
        "heikinAvg30d": 0.957
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 51.326,
        "saikou": 3.18,
        "heikin": 1.5,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 0.931
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 51.326,
        "saikou": 2.91,
        "heikin": 1.92,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 0.953
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 51.326,
        "saikou": 2.95,
        "heikin": 1.49,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 0.893
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 78.326,
        "saikou": 1.6,
        "heikin": 1.48,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 0.891
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 79.326,
        "saikou": 2.15,
        "heikin": 1.52,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 0.87
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 141.326,
        "saikou": 1.07,
        "heikin": 0.55,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 0.853
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 141.326,
        "saikou": 1.07,
        "heikin": 0.55,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 0.904
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 162.843,
        "saikou": 1.6,
        "heikin": 0.6,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 0.914
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 162.843,
        "saikou": 1.6,
        "heikin": 0.6,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 0.891
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.35,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 0.888
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 128.843,
        "saikou": 1.6,
        "heikin": 1.35,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 0.905
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 1.25,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 0.874
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 130.826,
        "saikou": 1.6,
        "heikin": 1.26,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 0.827
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 78.326,
        "saikou": 1.6,
        "heikin": 1.36,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 0.848
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 78.326,
        "saikou": 1.6,
        "heikin": 1.46,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 0.883
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 3.02,
        "heikin": 1.76,
        "boshuAvg30d": 44.4,
        "heikinAvg30d": 0.995
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 79.326,
        "saikou": 1.6,
        "heikin": 1.1,
        "boshuAvg30d": 44.4,
        "heikinAvg30d": 1.003
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 3.5,
        "heikin": 2.22,
        "boshuAvg30d": 44.4,
        "heikinAvg30d": 1.072
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 3.7,
        "heikin": 2.3,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 1.072
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 4.93,
        "heikin": 2.62,
        "boshuAvg30d": 43.4,
        "heikinAvg30d": 1.126
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 49.343,
        "saikou": 7.22,
        "heikin": 3.06,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 1.071
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.05,
        "heikin": 1.85,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.12
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 7.22,
        "heikin": 3.07,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.053
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 5.05,
        "heikin": 1.95,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.047
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 7.22,
        "heikin": 3.01,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.045
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 3.1,
        "heikin": 1.71,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.037
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.48,
        "heikin": 2.05,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.092
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 83.343,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.053
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 83.343,
        "saikou": 1.6,
        "heikin": 1.03,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.035
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 85.326,
        "saikou": 1.6,
        "heikin": 0.72,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.998
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.974
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.009
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 137.826,
        "saikou": 1.6,
        "heikin": 0.5,
        "boshuAvg30d": 41.4,
        "heikinAvg30d": 0.971
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 200.657,
        "saikou": 6.8,
        "heikin": 4.66,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.493
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 184.749,
        "saikou": 6.88,
        "heikin": 4.72,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.515
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 188.539,
        "saikou": 7,
        "heikin": 4.61,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.489
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 210.364,
        "saikou": 7.1,
        "heikin": 4.63,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.44
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 214.33,
        "saikou": 7.11,
        "heikin": 4.62,
        "boshuAvg30d": 164.7,
        "heikinAvg30d": 3.147
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 220.262,
        "saikou": 7.21,
        "heikin": 4.7,
        "boshuAvg30d": 164.2,
        "heikinAvg30d": 3.396
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 248.858,
        "saikou": 7.03,
        "heikin": 4.53,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.136
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 245.03,
        "saikou": 7.11,
        "heikin": 4.57,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.159
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 248.858,
        "saikou": 7.21,
        "heikin": 4.62,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.202
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 249.878,
        "saikou": 7.11,
        "heikin": 4.58,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.49
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 251.778,
        "saikou": 7.36,
        "heikin": 4.74,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.663
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 248.778,
        "saikou": 7.33,
        "heikin": 4.7,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.889
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 243.502,
        "saikou": 7.65,
        "heikin": 4.85,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 4.168
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 305.502,
        "saikou": 8.5,
        "heikin": 4.12,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 4.607
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 289.714,
        "saikou": 9.24,
        "heikin": 6.24,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 4.345
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 296.714,
        "saikou": 8.82,
        "heikin": 4.21,
        "boshuAvg30d": 171.2,
        "heikinAvg30d": 4.244
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 241.513,
        "saikou": 9.37,
        "heikin": 5.87,
        "boshuAvg30d": 171.2,
        "heikinAvg30d": 4.289
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 242.529,
        "saikou": 10,
        "heikin": 6.4,
        "boshuAvg30d": 171.2,
        "heikinAvg30d": 4.139
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 245.983,
        "saikou": 9.23,
        "heikin": 5.82,
        "boshuAvg30d": 174.7,
        "heikinAvg30d": 4.067
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 219.238,
        "saikou": 8.37,
        "heikin": 5.34,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 4.119
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 181.167,
        "saikou": 7.59,
        "heikin": 4.57,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 4.425
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 169.361,
        "saikou": 7.01,
        "heikin": 4.32,
        "boshuAvg30d": 177.7,
        "heikinAvg30d": 4.014
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 163.336,
        "saikou": 6.49,
        "heikin": 3.96,
        "boshuAvg30d": 177.7,
        "heikinAvg30d": 3.613
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 194.599,
        "saikou": 5.91,
        "heikin": 3.98,
        "boshuAvg30d": 177.7,
        "heikinAvg30d": 3.188
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 197.789,
        "saikou": 7.12,
        "heikin": 4.58,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 3.14
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 195.889,
        "saikou": 6.55,
        "heikin": 4.16,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 3.187
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 204.66,
        "saikou": 6.63,
        "heikin": 4.26,
        "boshuAvg30d": 177.1,
        "heikinAvg30d": 3.745
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 198.437,
        "saikou": 7.35,
        "heikin": 5.46,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 4.247
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 175.617,
        "saikou": 7.73,
        "heikin": 4.37,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 4.369
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 216.617,
        "saikou": 8.05,
        "heikin": 5.17,
        "boshuAvg30d": 174.1,
        "heikinAvg30d": 4.811
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 236.373,
        "saikou": 8.86,
        "heikin": 5.77,
        "boshuAvg30d": 170.7,
        "heikinAvg30d": 4.799
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 203.373,
        "saikou": 10,
        "heikin": 5.81,
        "boshuAvg30d": 170.7,
        "heikinAvg30d": 5.376
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 179.923,
        "saikou": 10,
        "heikin": 4.63,
        "boshuAvg30d": 170.7,
        "heikinAvg30d": 5.651
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 108.393,
        "saikou": 10,
        "heikin": 3.26,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 6.269
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 132.194,
        "saikou": 9.28,
        "heikin": 3.53,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 6.546
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 91.039,
        "saikou": 8.09,
        "heikin": 2.54,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 6.467
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 149.64,
        "saikou": 8.68,
        "heikin": 1.87,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 6.673
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 157.2,
        "saikou": 8.68,
        "heikin": 2.29,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 6.396
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 151.4,
        "saikou": 8.53,
        "heikin": 2.21,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 6.497
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 149.589,
        "saikou": 8.52,
        "heikin": 1.84,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 6.342
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 120.006,
        "saikou": 8.52,
        "heikin": 2.74,
        "boshuAvg30d": 167.1,
        "heikinAvg30d": 5.905
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 218.24,
        "saikou": 10,
        "heikin": 6.56,
        "boshuAvg30d": 167.1,
        "heikinAvg30d": 5.826
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 226.011,
        "saikou": 10,
        "heikin": 6.44,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 5.682
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 216.57,
        "saikou": 9.58,
        "heikin": 6.14,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 5.329
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 222.519,
        "saikou": 8.65,
        "heikin": 5.51,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 4.864
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 215.451,
        "saikou": 8.18,
        "heikin": 5.17,
        "boshuAvg30d": 168.2,
        "heikinAvg30d": 4.407
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 220.34,
        "saikou": 7.78,
        "heikin": 4.94,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 4.041
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 220.34,
        "saikou": 7.28,
        "heikin": 4.66,
        "boshuAvg30d": 167.7,
        "heikinAvg30d": 3.634
      }
    ]
  }
};
