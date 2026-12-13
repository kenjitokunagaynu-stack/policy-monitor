// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/14〜2026/12/13）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-14",
  "fetchedAt": "2026-12-13",
  "avgWindowLabel": "過去30日平均（2026/11/14〜2026/12/13）",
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
      "boshu": 1078,
      "ouatsu": 1440.907,
      "saikou": 10,
      "heikin": 2.21,
      "boshuAvg30d": 1072.2,
      "heikinAvg30d": 2.264
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1078,
      "ouatsu": 1530.848,
      "saikou": 9.91,
      "heikin": 2.48,
      "boshuAvg30d": 1072.2,
      "heikinAvg30d": 2.276
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1078,
      "ouatsu": 1461.49,
      "saikou": 10,
      "heikin": 2.29,
      "boshuAvg30d": 1072.2,
      "heikinAvg30d": 2.179
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1077,
      "ouatsu": 1574.895,
      "saikou": 10,
      "heikin": 2.08,
      "boshuAvg30d": 1071.2,
      "heikinAvg30d": 2.221
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 1072,
      "ouatsu": 1538.767,
      "saikou": 10,
      "heikin": 2.12,
      "boshuAvg30d": 1065.7,
      "heikinAvg30d": 2.194
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 1072,
      "ouatsu": 1572.318,
      "saikou": 10,
      "heikin": 2.21,
      "boshuAvg30d": 1065.7,
      "heikinAvg30d": 2.346
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1057,
      "ouatsu": 1825.164,
      "saikou": 9.91,
      "heikin": 2.37,
      "boshuAvg30d": 1079.4,
      "heikinAvg30d": 2.443
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1059,
      "ouatsu": 1706.769,
      "saikou": 10,
      "heikin": 2.24,
      "boshuAvg30d": 1082.6,
      "heikinAvg30d": 2.494
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1060,
      "ouatsu": 1722.01,
      "saikou": 10,
      "heikin": 2.47,
      "boshuAvg30d": 1083.0,
      "heikinAvg30d": 2.528
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1062,
      "ouatsu": 1693.547,
      "saikou": 9.7,
      "heikin": 1.84,
      "boshuAvg30d": 1085.0,
      "heikinAvg30d": 2.481
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1062,
      "ouatsu": 1900.725,
      "saikou": 9.91,
      "heikin": 1.97,
      "boshuAvg30d": 1085.0,
      "heikinAvg30d": 2.601
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1062,
      "ouatsu": 1946.647,
      "saikou": 9.91,
      "heikin": 2.02,
      "boshuAvg30d": 1085.0,
      "heikinAvg30d": 2.593
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1123,
      "ouatsu": 1855.149,
      "saikou": 9.7,
      "heikin": 1.77,
      "boshuAvg30d": 1144.9,
      "heikinAvg30d": 2.767
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1146,
      "ouatsu": 1833.564,
      "saikou": 10,
      "heikin": 1.72,
      "boshuAvg30d": 1169.0,
      "heikinAvg30d": 3.103
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1187,
      "ouatsu": 1845.16,
      "saikou": 10,
      "heikin": 2.38,
      "boshuAvg30d": 1188.4,
      "heikinAvg30d": 3.224
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1201,
      "ouatsu": 1747.708,
      "saikou": 10,
      "heikin": 2.84,
      "boshuAvg30d": 1203.0,
      "heikinAvg30d": 3.107
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1201,
      "ouatsu": 1645.839,
      "saikou": 10,
      "heikin": 2.69,
      "boshuAvg30d": 1203.0,
      "heikinAvg30d": 3.036
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1201,
      "ouatsu": 1570.098,
      "saikou": 10,
      "heikin": 3.09,
      "boshuAvg30d": 1203.0,
      "heikinAvg30d": 3.005
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1130,
      "ouatsu": 1605.906,
      "saikou": 10,
      "heikin": 3.09,
      "boshuAvg30d": 1157.8,
      "heikinAvg30d": 2.915
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1135,
      "ouatsu": 1536.999,
      "saikou": 10,
      "heikin": 2.6,
      "boshuAvg30d": 1162.8,
      "heikinAvg30d": 3.028
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1141,
      "ouatsu": 1417.258,
      "saikou": 10,
      "heikin": 2.48,
      "boshuAvg30d": 1161.9,
      "heikinAvg30d": 3.076
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1142,
      "ouatsu": 1435.919,
      "saikou": 10,
      "heikin": 2.3,
      "boshuAvg30d": 1164.6,
      "heikinAvg30d": 3.011
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1138,
      "ouatsu": 1441.502,
      "saikou": 10,
      "heikin": 2.74,
      "boshuAvg30d": 1159.1,
      "heikinAvg30d": 2.959
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1138,
      "ouatsu": 1478.589,
      "saikou": 10,
      "heikin": 2.5,
      "boshuAvg30d": 1159.1,
      "heikinAvg30d": 2.961
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1127,
      "ouatsu": 1537.908,
      "saikou": 10,
      "heikin": 2.96,
      "boshuAvg30d": 1146.5,
      "heikinAvg30d": 2.682
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1127,
      "ouatsu": 1465.679,
      "saikou": 10,
      "heikin": 2.99,
      "boshuAvg30d": 1146.5,
      "heikinAvg30d": 2.755
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1127,
      "ouatsu": 1661.097,
      "saikou": 10,
      "heikin": 3,
      "boshuAvg30d": 1146.5,
      "heikinAvg30d": 2.873
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1121,
      "ouatsu": 1664.858,
      "saikou": 10,
      "heikin": 3.3,
      "boshuAvg30d": 1141.6,
      "heikinAvg30d": 3.026
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1120,
      "ouatsu": 1503.541,
      "saikou": 10,
      "heikin": 2.42,
      "boshuAvg30d": 1140.6,
      "heikinAvg30d": 3.043
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1116,
      "ouatsu": 1555.053,
      "saikou": 10,
      "heikin": 2.55,
      "boshuAvg30d": 1135.5,
      "heikinAvg30d": 3.192
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1187,
      "ouatsu": 1602.977,
      "saikou": 10,
      "heikin": 2.68,
      "boshuAvg30d": 1183.9,
      "heikinAvg30d": 3.194
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1188,
      "ouatsu": 1547.314,
      "saikou": 10,
      "heikin": 2.46,
      "boshuAvg30d": 1184.3,
      "heikinAvg30d": 3.403
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1189,
      "ouatsu": 1429.38,
      "saikou": 10,
      "heikin": 2.75,
      "boshuAvg30d": 1184.8,
      "heikinAvg30d": 3.561
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1185,
      "ouatsu": 1346.445,
      "saikou": 10,
      "heikin": 2.66,
      "boshuAvg30d": 1181.9,
      "heikinAvg30d": 3.645
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1183,
      "ouatsu": 1303.033,
      "saikou": 10,
      "heikin": 2.63,
      "boshuAvg30d": 1179.9,
      "heikinAvg30d": 3.71
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1178,
      "ouatsu": 1278.434,
      "saikou": 10,
      "heikin": 2.68,
      "boshuAvg30d": 1171.0,
      "heikinAvg30d": 3.644
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1174,
      "ouatsu": 1285.968,
      "saikou": 10,
      "heikin": 2.5,
      "boshuAvg30d": 1167.0,
      "heikinAvg30d": 3.537
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1173,
      "ouatsu": 1338.838,
      "saikou": 9.7,
      "heikin": 2.4,
      "boshuAvg30d": 1166.6,
      "heikinAvg30d": 3.424
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1174,
      "ouatsu": 1427.506,
      "saikou": 10,
      "heikin": 2.54,
      "boshuAvg30d": 1167.0,
      "heikinAvg30d": 3.306
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1171,
      "ouatsu": 1346.22,
      "saikou": 10,
      "heikin": 2.36,
      "boshuAvg30d": 1164.6,
      "heikinAvg30d": 3.185
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1168,
      "ouatsu": 1445.47,
      "saikou": 10,
      "heikin": 2.58,
      "boshuAvg30d": 1159.3,
      "heikinAvg30d": 3.135
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1167,
      "ouatsu": 1441.448,
      "saikou": 10,
      "heikin": 2.29,
      "boshuAvg30d": 1158.9,
      "heikinAvg30d": 3.104
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1077,
      "ouatsu": 1649.339,
      "saikou": 10,
      "heikin": 2.17,
      "boshuAvg30d": 1072.3,
      "heikinAvg30d": 2.986
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1078,
      "ouatsu": 1592.854,
      "saikou": 9.2,
      "heikin": 2.63,
      "boshuAvg30d": 1074.5,
      "heikinAvg30d": 2.996
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1078,
      "ouatsu": 1577.926,
      "saikou": 9.4,
      "heikin": 2.67,
      "boshuAvg30d": 1073.9,
      "heikinAvg30d": 2.929
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1069,
      "ouatsu": 1782.247,
      "saikou": 9,
      "heikin": 2.4,
      "boshuAvg30d": 1066.0,
      "heikinAvg30d": 2.794
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 1059,
      "ouatsu": 1674.132,
      "saikou": 9.5,
      "heikin": 2.4,
      "boshuAvg30d": 1057.2,
      "heikinAvg30d": 2.75
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 1051,
      "ouatsu": 1724.566,
      "saikou": 8.55,
      "heikin": 2.32,
      "boshuAvg30d": 1049.2,
      "heikinAvg30d": 2.516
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
        "ouatsu": 62.808,
        "saikou": 10,
        "heikin": 8.28,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 4.521
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 103.264,
        "saikou": 9.91,
        "heikin": 9.27,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 4.922
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 62.808,
        "saikou": 10,
        "heikin": 8.94,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 4.61
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 147.254,
        "saikou": 10,
        "heikin": 9.23,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 5.098
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 107.808,
        "saikou": 10,
        "heikin": 8.2,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.091
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 107.808,
        "saikou": 10,
        "heikin": 9.03,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.263
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 150.253,
        "saikou": 9.91,
        "heikin": 9.53,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 5.663
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 107.898,
        "saikou": 10,
        "heikin": 8.25,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 5.657
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 152.243,
        "saikou": 10,
        "heikin": 9.41,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 6.46
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 109.798,
        "saikou": 9.7,
        "heikin": 8.68,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 6.092
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 152.243,
        "saikou": 9.91,
        "heikin": 9.46,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 6.4
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 150.253,
        "saikou": 9.91,
        "heikin": 9.41,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.807
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 106.798,
        "saikou": 9.7,
        "heikin": 8.78,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 6.064
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 106.798,
        "saikou": 10,
        "heikin": 8.44,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 6.317
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 148.681,
        "saikou": 10,
        "heikin": 9.35,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.27
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 104.898,
        "saikou": 10,
        "heikin": 8.66,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.572
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 144.701,
        "saikou": 9.91,
        "heikin": 9.29,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.112
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 104.808,
        "saikou": 10,
        "heikin": 8.74,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 5.419
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 146.691,
        "saikou": 10,
        "heikin": 9.5,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.536
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 146.691,
        "saikou": 10,
        "heikin": 9.42,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.39
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 102.908,
        "saikou": 10,
        "heikin": 8.89,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.433
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 142.801,
        "saikou": 9.91,
        "heikin": 9.3,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 5.472
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 102.908,
        "saikou": 10,
        "heikin": 8.96,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 5.736
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 100.918,
        "saikou": 9.8,
        "heikin": 8.86,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 5.875
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 98.968,
        "saikou": 8.38,
        "heikin": 7.85,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 4.29
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 55,
        "saikou": 8.5,
        "heikin": 8.35,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 4.708
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 97,
        "saikou": 9.2,
        "heikin": 8.66,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 5.349
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 98.968,
        "saikou": 8.9,
        "heikin": 8.4,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 5.77
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 98.95,
        "saikou": 8.7,
        "heikin": 8.42,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 4.976
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 102.908,
        "saikou": 8.7,
        "heikin": 8.2,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 5.118
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 102.908,
        "saikou": 9.7,
        "heikin": 8.85,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 5.483
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 105.908,
        "saikou": 9.7,
        "heikin": 8.72,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.932
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 155.248,
        "saikou": 9.91,
        "heikin": 9.54,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.62
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 155.248,
        "saikou": 10,
        "heikin": 9.6,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.609
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 107.898,
        "saikou": 9.8,
        "heikin": 8.74,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.244
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 106.326,
        "saikou": 10,
        "heikin": 9.62,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.477
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 103.918,
        "saikou": 9.5,
        "heikin": 8.66,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.663
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 103.918,
        "saikou": 9.7,
        "heikin": 8.66,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.396
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 154.118,
        "saikou": 9.91,
        "heikin": 9.57,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.3
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 105.818,
        "saikou": 9.7,
        "heikin": 8.86,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.861
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 149.218,
        "saikou": 9.91,
        "heikin": 8.61,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.472
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 100.918,
        "saikou": 9.8,
        "heikin": 8.76,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.613
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 101.968,
        "saikou": 9.5,
        "heikin": 8.82,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.898
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 101.968,
        "saikou": 9.2,
        "heikin": 8.77,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 6.371
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 101.968,
        "saikou": 9.4,
        "heikin": 8.9,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 6.057
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 101.968,
        "saikou": 9,
        "heikin": 8.45,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 5.798
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 101.968,
        "saikou": 9.5,
        "heikin": 8.89,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 6.238
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 101.968,
        "saikou": 8.55,
        "heikin": 8.22,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 5.595
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 90.51,
        "saikou": 7.62,
        "heikin": 4.91,
        "boshuAvg30d": 105.1,
        "heikinAvg30d": 4.696
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 99.38,
        "saikou": 8.2,
        "heikin": 4.42,
        "boshuAvg30d": 105.1,
        "heikinAvg30d": 4.997
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 88.86,
        "saikou": 8.13,
        "heikin": 5.14,
        "boshuAvg30d": 105.1,
        "heikinAvg30d": 5.388
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 90.82,
        "saikou": 7.9,
        "heikin": 4.84,
        "boshuAvg30d": 105.1,
        "heikinAvg30d": 5.163
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 92.72,
        "saikou": 8.14,
        "heikin": 4.97,
        "boshuAvg30d": 104.6,
        "heikinAvg30d": 4.809
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 92.6,
        "saikou": 7.97,
        "heikin": 5.32,
        "boshuAvg30d": 105.1,
        "heikinAvg30d": 4.756
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 94.896,
        "saikou": 7.9,
        "heikin": 4.48,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 4.236
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 96.396,
        "saikou": 7.9,
        "heikin": 4.5,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 3.924
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 100.394,
        "saikou": 7.83,
        "heikin": 4.23,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 4.083
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 100.394,
        "saikou": 7.78,
        "heikin": 4.24,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 4.275
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 98.594,
        "saikou": 7.52,
        "heikin": 4.34,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 4.029
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 100.394,
        "saikou": 4.78,
        "heikin": 3.32,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 3.913
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 102.294,
        "saikou": 4.14,
        "heikin": 3.26,
        "boshuAvg30d": 128.8,
        "heikinAvg30d": 3.975
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 111.464,
        "saikou": 3.68,
        "heikin": 2.46,
        "boshuAvg30d": 131.8,
        "heikinAvg30d": 3.896
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 112.783,
        "saikou": 10,
        "heikin": 2.62,
        "boshuAvg30d": 135.4,
        "heikinAvg30d": 4.402
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 135.464,
        "saikou": 6.41,
        "heikin": 3.23,
        "boshuAvg30d": 137.4,
        "heikinAvg30d": 4.526
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 131.518,
        "saikou": 10,
        "heikin": 6.08,
        "boshuAvg30d": 137.4,
        "heikinAvg30d": 4.421
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 131.503,
        "saikou": 10,
        "heikin": 6.46,
        "boshuAvg30d": 137.4,
        "heikinAvg30d": 4.599
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 121.003,
        "saikou": 10,
        "heikin": 5.51,
        "boshuAvg30d": 84.8,
        "heikinAvg30d": 4.391
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 124.963,
        "saikou": 10,
        "heikin": 5.1,
        "boshuAvg30d": 85.8,
        "heikinAvg30d": 4.497
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 119.013,
        "saikou": 10,
        "heikin": 6.07,
        "boshuAvg30d": 82.0,
        "heikinAvg30d": 4.936
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 91.269,
        "saikou": 10,
        "heikin": 3.08,
        "boshuAvg30d": 83.0,
        "heikinAvg30d": 4.989
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 95.224,
        "saikou": 10,
        "heikin": 2.83,
        "boshuAvg30d": 83.5,
        "heikinAvg30d": 5.192
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 93.424,
        "saikou": 10,
        "heikin": 4.37,
        "boshuAvg30d": 83.5,
        "heikinAvg30d": 5.165
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 82.754,
        "saikou": 10,
        "heikin": 3.26,
        "boshuAvg30d": 81.8,
        "heikinAvg30d": 5.425
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 78.828,
        "saikou": 10,
        "heikin": 2.87,
        "boshuAvg30d": 81.8,
        "heikinAvg30d": 5.284
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 82.754,
        "saikou": 10,
        "heikin": 4.66,
        "boshuAvg30d": 81.8,
        "heikinAvg30d": 4.834
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 68.824,
        "saikou": 10,
        "heikin": 5.38,
        "boshuAvg30d": 80.8,
        "heikinAvg30d": 4.892
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 67.174,
        "saikou": 10,
        "heikin": 6.53,
        "boshuAvg30d": 81.2,
        "heikinAvg30d": 4.688
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 110.564,
        "saikou": 10,
        "heikin": 6.07,
        "boshuAvg30d": 79.8,
        "heikinAvg30d": 3.841
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 108.568,
        "saikou": 10,
        "heikin": 6.69,
        "boshuAvg30d": 137.7,
        "heikinAvg30d": 3.579
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 108.95,
        "saikou": 10,
        "heikin": 3.89,
        "boshuAvg30d": 137.7,
        "heikinAvg30d": 3.568
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 120.914,
        "saikou": 10,
        "heikin": 2.97,
        "boshuAvg30d": 137.7,
        "heikinAvg30d": 3.558
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 89.674,
        "saikou": 5.36,
        "heikin": 2.94,
        "boshuAvg30d": 137.3,
        "heikinAvg30d": 3.237
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 92.974,
        "saikou": 10,
        "heikin": 2.59,
        "boshuAvg30d": 136.3,
        "heikinAvg30d": 3.544
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 93.124,
        "saikou": 3.93,
        "heikin": 2.5,
        "boshuAvg30d": 134.3,
        "heikinAvg30d": 3.152
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 94.624,
        "saikou": 10,
        "heikin": 2.89,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 3.103
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 91.324,
        "saikou": 5.09,
        "heikin": 2.92,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 2.985
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 92.628,
        "saikou": 10,
        "heikin": 3.01,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 3.083
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 94.624,
        "saikou": 10,
        "heikin": 2.71,
        "boshuAvg30d": 133.3,
        "heikinAvg30d": 3.165
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 120.409,
        "saikou": 10,
        "heikin": 3.15,
        "boshuAvg30d": 132.8,
        "heikinAvg30d": 3.328
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 131.013,
        "saikou": 10,
        "heikin": 2.85,
        "boshuAvg30d": 133.3,
        "heikinAvg30d": 3.376
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 88.964,
        "saikou": 10,
        "heikin": 2.49,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 2.671
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 88.964,
        "saikou": 6.13,
        "heikin": 3.12,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 3.113
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 85.168,
        "saikou": 6.32,
        "heikin": 3.27,
        "boshuAvg30d": 47.1,
        "heikinAvg30d": 3.265
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 107.268,
        "saikou": 5.81,
        "heikin": 2.5,
        "boshuAvg30d": 46.1,
        "heikinAvg30d": 4.13
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 107.418,
        "saikou": 6.39,
        "heikin": 2.83,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 4.421
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 107.568,
        "saikou": 6.86,
        "heikin": 3.14,
        "boshuAvg30d": 44.1,
        "heikinAvg30d": 5.327
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 226,
        "ouatsu": 412.902,
        "saikou": 1.9,
        "heikin": 1.06,
        "boshuAvg30d": 181.2,
        "heikinAvg30d": 1.065
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 226,
        "ouatsu": 436.373,
        "saikou": 2.3,
        "heikin": 1.07,
        "boshuAvg30d": 181.2,
        "heikinAvg30d": 1.067
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 226,
        "ouatsu": 436.605,
        "saikou": 1.9,
        "heikin": 0.96,
        "boshuAvg30d": 181.2,
        "heikinAvg30d": 1.013
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 225,
        "ouatsu": 455.684,
        "saikou": 1.49,
        "heikin": 0.81,
        "boshuAvg30d": 180.7,
        "heikinAvg30d": 0.955
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 224,
        "ouatsu": 453.388,
        "saikou": 1.74,
        "heikin": 0.77,
        "boshuAvg30d": 179.2,
        "heikinAvg30d": 0.894
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 223,
        "ouatsu": 459.119,
        "saikou": 1.5,
        "heikin": 0.84,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 1.022
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 210,
        "ouatsu": 498.625,
        "saikou": 1.45,
        "heikin": 0.75,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 0.987
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 212,
        "ouatsu": 502.529,
        "saikou": 1.62,
        "heikin": 0.92,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 1.088
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 212,
        "ouatsu": 446.004,
        "saikou": 2.24,
        "heikin": 0.99,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 0.965
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 213,
        "ouatsu": 461.423,
        "saikou": 2.11,
        "heikin": 0.89,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 1.076
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 213,
        "ouatsu": 507.502,
        "saikou": 1.22,
        "heikin": 0.68,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 1.113
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 213,
        "ouatsu": 544.641,
        "saikou": 1.32,
        "heikin": 0.74,
        "boshuAvg30d": 179.7,
        "heikinAvg30d": 1.142
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 234,
        "ouatsu": 444.266,
        "saikou": 0.44,
        "heikin": 0.38,
        "boshuAvg30d": 200.2,
        "heikinAvg30d": 1.605
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 242,
        "ouatsu": 411.645,
        "saikou": 0.8,
        "heikin": 0.47,
        "boshuAvg30d": 208.2,
        "heikinAvg30d": 2.062
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 268,
        "ouatsu": 363.999,
        "saikou": 4.98,
        "heikin": 1.09,
        "boshuAvg30d": 212.6,
        "heikinAvg30d": 2.22
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 272,
        "ouatsu": 359.617,
        "saikou": 8.17,
        "heikin": 2.39,
        "boshuAvg30d": 217.2,
        "heikinAvg30d": 2.04
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 272,
        "ouatsu": 332.56,
        "saikou": 4.75,
        "heikin": 1.24,
        "boshuAvg30d": 217.2,
        "heikinAvg30d": 1.676
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 272,
        "ouatsu": 244.191,
        "saikou": 1.4,
        "heikin": 0.75,
        "boshuAvg30d": 217.2,
        "heikinAvg30d": 2.131
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 263,
        "ouatsu": 247.072,
        "saikou": 1.62,
        "heikin": 0.62,
        "boshuAvg30d": 207.6,
        "heikinAvg30d": 1.772
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 263,
        "ouatsu": 242.145,
        "saikou": 2.93,
        "heikin": 0.91,
        "boshuAvg30d": 207.6,
        "heikinAvg30d": 1.619
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 263,
        "ouatsu": 171.973,
        "saikou": 6.59,
        "heikin": 0.87,
        "boshuAvg30d": 207.6,
        "heikinAvg30d": 1.477
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 262,
        "ouatsu": 168.946,
        "saikou": 0.74,
        "heikin": 0.45,
        "boshuAvg30d": 207.2,
        "heikinAvg30d": 1.549
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 258,
        "ouatsu": 173.442,
        "saikou": 0.6,
        "heikin": 0.39,
        "boshuAvg30d": 203.4,
        "heikinAvg30d": 1.604
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 259,
        "ouatsu": 263.072,
        "saikou": 8.53,
        "heikin": 2.39,
        "boshuAvg30d": 203.8,
        "heikinAvg30d": 1.632
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 259,
        "ouatsu": 167.26,
        "saikou": 0.6,
        "heikin": 0.35,
        "boshuAvg30d": 202.7,
        "heikinAvg30d": 1.167
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 259,
        "ouatsu": 175.234,
        "saikou": 0.7,
        "heikin": 0.35,
        "boshuAvg30d": 202.7,
        "heikinAvg30d": 1.161
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 259,
        "ouatsu": 269.06,
        "saikou": 8.53,
        "heikin": 2.34,
        "boshuAvg30d": 202.7,
        "heikinAvg30d": 1.552
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 258,
        "ouatsu": 269.041,
        "saikou": 8.53,
        "heikin": 2.34,
        "boshuAvg30d": 202.2,
        "heikinAvg30d": 1.442
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 258,
        "ouatsu": 215.574,
        "saikou": 0.94,
        "heikin": 0.48,
        "boshuAvg30d": 201.7,
        "heikinAvg30d": 1.382
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 258,
        "ouatsu": 195.886,
        "saikou": 0.94,
        "heikin": 0.49,
        "boshuAvg30d": 201.7,
        "heikinAvg30d": 1.612
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 257,
        "ouatsu": 221.18,
        "saikou": 0.94,
        "heikin": 0.47,
        "boshuAvg30d": 200.5,
        "heikinAvg30d": 1.573
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 257,
        "ouatsu": 244.848,
        "saikou": 0.94,
        "heikin": 0.47,
        "boshuAvg30d": 200.5,
        "heikinAvg30d": 1.52
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 257,
        "ouatsu": 175.645,
        "saikou": 0.42,
        "heikin": 0.33,
        "boshuAvg30d": 200.5,
        "heikinAvg30d": 1.549
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 257,
        "ouatsu": 191.634,
        "saikou": 0.42,
        "heikin": 0.35,
        "boshuAvg30d": 200.5,
        "heikinAvg30d": 1.645
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 257,
        "ouatsu": 186.51,
        "saikou": 0.6,
        "heikin": 0.38,
        "boshuAvg30d": 200.5,
        "heikinAvg30d": 1.632
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 257,
        "ouatsu": 177.052,
        "saikou": 0.54,
        "heikin": 0.38,
        "boshuAvg30d": 196.6,
        "heikinAvg30d": 1.595
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 257,
        "ouatsu": 180.327,
        "saikou": 0.48,
        "heikin": 0.36,
        "boshuAvg30d": 197.7,
        "heikinAvg30d": 1.284
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 257,
        "ouatsu": 233.599,
        "saikou": 2.6,
        "heikin": 0.97,
        "boshuAvg30d": 197.7,
        "heikinAvg30d": 1.28
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 257,
        "ouatsu": 246.557,
        "saikou": 2.58,
        "heikin": 0.95,
        "boshuAvg30d": 197.7,
        "heikinAvg30d": 1.248
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 256,
        "ouatsu": 196.056,
        "saikou": 0.39,
        "heikin": 0.31,
        "boshuAvg30d": 197.3,
        "heikinAvg30d": 1.13
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 256,
        "ouatsu": 196.011,
        "saikou": 0.39,
        "heikin": 0.29,
        "boshuAvg30d": 196.7,
        "heikinAvg30d": 1.185
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 256,
        "ouatsu": 205.562,
        "saikou": 0.39,
        "heikin": 0.29,
        "boshuAvg30d": 196.7,
        "heikinAvg30d": 1.286
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 255,
        "ouatsu": 254.965,
        "saikou": 0.39,
        "heikin": 0.32,
        "boshuAvg30d": 195.7,
        "heikinAvg30d": 1.092
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 255,
        "ouatsu": 345.365,
        "saikou": 4.82,
        "heikin": 1.5,
        "boshuAvg30d": 195.7,
        "heikinAvg30d": 1.161
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 255,
        "ouatsu": 341.456,
        "saikou": 3.73,
        "heikin": 1.78,
        "boshuAvg30d": 195.7,
        "heikinAvg30d": 1.149
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 253,
        "ouatsu": 382.047,
        "saikou": 1.23,
        "heikin": 0.58,
        "boshuAvg30d": 193.7,
        "heikinAvg30d": 1.331
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 251,
        "ouatsu": 373.081,
        "saikou": 1.83,
        "heikin": 0.84,
        "boshuAvg30d": 191.7,
        "heikinAvg30d": 1.43
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 250,
        "ouatsu": 377.579,
        "saikou": 1.74,
        "heikin": 1.01,
        "boshuAvg30d": 190.7,
        "heikinAvg30d": 1.352
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 269.554,
        "saikou": 7.47,
        "heikin": 1.7,
        "boshuAvg30d": 98.1,
        "heikinAvg30d": 1.97
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 297.869,
        "saikou": 7.47,
        "heikin": 1.91,
        "boshuAvg30d": 98.1,
        "heikinAvg30d": 1.752
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 293.585,
        "saikou": 7.47,
        "heikin": 2.23,
        "boshuAvg30d": 98.1,
        "heikinAvg30d": 1.791
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 295.659,
        "saikou": 7.47,
        "heikin": 1.62,
        "boshuAvg30d": 97.6,
        "heikinAvg30d": 1.841
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 283.499,
        "saikou": 7.47,
        "heikin": 2.14,
        "boshuAvg30d": 97.1,
        "heikinAvg30d": 1.856
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 289.523,
        "saikou": 8.47,
        "heikin": 1.92,
        "boshuAvg30d": 96.6,
        "heikinAvg30d": 1.873
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 319.566,
        "saikou": 2.94,
        "heikin": 1.39,
        "boshuAvg30d": 95.1,
        "heikinAvg30d": 1.851
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 312.908,
        "saikou": 8.47,
        "heikin": 1.65,
        "boshuAvg30d": 95.1,
        "heikinAvg30d": 1.839
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 308.972,
        "saikou": 8.47,
        "heikin": 1.75,
        "boshuAvg30d": 95.1,
        "heikinAvg30d": 1.781
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 299.033,
        "saikou": 3.01,
        "heikin": 1.35,
        "boshuAvg30d": 95.1,
        "heikinAvg30d": 1.807
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 325.511,
        "saikou": 2.31,
        "heikin": 0.98,
        "boshuAvg30d": 95.1,
        "heikinAvg30d": 1.741
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 327.901,
        "saikou": 2.18,
        "heikin": 0.93,
        "boshuAvg30d": 95.1,
        "heikinAvg30d": 1.77
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 444.987,
        "saikou": 1.28,
        "heikin": 0.78,
        "boshuAvg30d": 105.1,
        "heikinAvg30d": 2.022
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 426.791,
        "saikou": 1.6,
        "heikin": 0.86,
        "boshuAvg30d": 109.7,
        "heikinAvg30d": 2.315
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 472.11,
        "saikou": 2.64,
        "heikin": 1.03,
        "boshuAvg30d": 112.7,
        "heikinAvg30d": 2.455
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 485.253,
        "saikou": 2.46,
        "heikin": 1.52,
        "boshuAvg30d": 114.7,
        "heikinAvg30d": 2.377
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 507.692,
        "saikou": 5.38,
        "heikin": 1.62,
        "boshuAvg30d": 114.7,
        "heikinAvg30d": 2.35
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 493.872,
        "saikou": 2.43,
        "heikin": 1.64,
        "boshuAvg30d": 114.7,
        "heikinAvg30d": 2.442
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 495.87,
        "saikou": 2.43,
        "heikin": 1.68,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 2.293
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 488.753,
        "saikou": 3.88,
        "heikin": 1.82,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.302
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 492.74,
        "saikou": 4,
        "heikin": 1.81,
        "boshuAvg30d": 120.1,
        "heikinAvg30d": 3.613
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 513.825,
        "saikou": 4,
        "heikin": 1.82,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.534
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 494.676,
        "saikou": 2.75,
        "heikin": 1.55,
        "boshuAvg30d": 119.1,
        "heikinAvg30d": 3.317
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 427.275,
        "saikou": 2.96,
        "heikin": 1.48,
        "boshuAvg30d": 118.1,
        "heikinAvg30d": 3.508
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 467.511,
        "saikou": 1.55,
        "heikin": 1.42,
        "boshuAvg30d": 114.1,
        "heikinAvg30d": 3.804
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 465.779,
        "saikou": 1.6,
        "heikin": 1.38,
        "boshuAvg30d": 114.1,
        "heikinAvg30d": 3.778
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 467.67,
        "saikou": 1.6,
        "heikin": 1.51,
        "boshuAvg30d": 114.1,
        "heikinAvg30d": 2.688
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 515.87,
        "saikou": 1.55,
        "heikin": 1.44,
        "boshuAvg30d": 113.7,
        "heikinAvg30d": 2.689
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 519.769,
        "saikou": 3.26,
        "heikin": 1.72,
        "boshuAvg30d": 113.7,
        "heikinAvg30d": 2.793
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 519.769,
        "saikou": 3.48,
        "heikin": 1.7,
        "boshuAvg30d": 113.7,
        "heikinAvg30d": 2.922
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 527.369,
        "saikou": 2.99,
        "heikin": 1.77,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 2.978
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 559.467,
        "saikou": 2,
        "heikin": 1.58,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 2.87
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 517.771,
        "saikou": 3.2,
        "heikin": 1.76,
        "boshuAvg30d": 112.1,
        "heikinAvg30d": 3.029
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 519.372,
        "saikou": 6.12,
        "heikin": 1.87,
        "boshuAvg30d": 111.1,
        "heikinAvg30d": 3.664
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 521.272,
        "saikou": 4.65,
        "heikin": 1.82,
        "boshuAvg30d": 111.1,
        "heikinAvg30d": 3.609
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 529.347,
        "saikou": 5.2,
        "heikin": 1.52,
        "boshuAvg30d": 110.6,
        "heikinAvg30d": 3.015
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 530.777,
        "saikou": 4.94,
        "heikin": 1.67,
        "boshuAvg30d": 109.0,
        "heikinAvg30d": 3.33
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 530.777,
        "saikou": 5.72,
        "heikin": 1.42,
        "boshuAvg30d": 108.6,
        "heikinAvg30d": 3.29
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 560.642,
        "saikou": 4.08,
        "heikin": 1.06,
        "boshuAvg30d": 109.0,
        "heikinAvg30d": 2.489
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 570.494,
        "saikou": 5.72,
        "heikin": 1.47,
        "boshuAvg30d": 109.0,
        "heikinAvg30d": 2.495
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 558.948,
        "saikou": 5.72,
        "heikin": 1.43,
        "boshuAvg30d": 109.0,
        "heikinAvg30d": 2.359
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 539.763,
        "saikou": 3.81,
        "heikin": 1.17,
        "boshuAvg30d": 109.0,
        "heikinAvg30d": 2.246
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 499.419,
        "saikou": 1.28,
        "heikin": 0.77,
        "boshuAvg30d": 110.6,
        "heikinAvg30d": 2.153
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 425.977,
        "saikou": 4.48,
        "heikin": 0.99,
        "boshuAvg30d": 110.6,
        "heikinAvg30d": 2.414
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 427.12,
        "saikou": 3.79,
        "heikin": 0.92,
        "boshuAvg30d": 110.6,
        "heikinAvg30d": 2.408
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 471.924,
        "saikou": 3.79,
        "heikin": 1.18,
        "boshuAvg30d": 109.0,
        "heikinAvg30d": 2.195
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 453.792,
        "saikou": 3.92,
        "heikin": 1.11,
        "boshuAvg30d": 107.6,
        "heikinAvg30d": 2.145
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 491.719,
        "saikou": 3.79,
        "heikin": 1.45,
        "boshuAvg30d": 104.6,
        "heikinAvg30d": 1.98
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.95,
        "heikin": 8.71,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.55
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 3.835
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 1.9,
        "saikou": 8.35,
        "heikin": 8.35,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 3.523
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 7.71,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.355
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.33,
        "boshuAvg30d": 59.6,
        "heikinAvg30d": 3.954
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.352
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 7.95,
        "heikin": 7.95,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 5.994
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 7.53,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 5.472
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 5.89,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.34
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 6.4,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.972
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 82.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.704
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 47.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.6,
        "heikinAvg30d": 4.956
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 47.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 5.817
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 46.878,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 65.6,
        "heikinAvg30d": 5.419
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 47.898,
        "saikou": 0.5,
        "heikin": 0.45,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 6.009
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 29.74,
        "saikou": 0.63,
        "heikin": 0.45,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 5.068
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 13.532,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 6.55
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.6,
        "heikinAvg30d": 5.487
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.251
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.359
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.209
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 5.709
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 5.787
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 5.598
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.386
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 4.871
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.227
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 6.379
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.9,
        "heikin": 9.9,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 7.17
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.95,
        "boshuAvg30d": 68.6,
        "heikinAvg30d": 7.289
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.39,
        "boshuAvg30d": 69.1,
        "heikinAvg30d": 7.219
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.43,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 7.207
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.41,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 6.93
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 9.12,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 5.9
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.97,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 6.249
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 8.9,
        "boshuAvg30d": 69.6,
        "heikinAvg30d": 6.221
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 5.947
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.11
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.598
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.6,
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
        "heikinAvg30d": 6.415
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 5.928
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 5.559
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 4.62
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.6,
        "heikinAvg30d": 6.24
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 9.748,
        "saikou": 4.87,
        "heikin": 4.87,
        "boshuAvg30d": 65.6,
        "heikinAvg30d": 5.782
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 17.192,
        "saikou": 4.77,
        "heikin": 4.77,
        "boshuAvg30d": 65.6,
        "heikinAvg30d": 5.82
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 22.898,
        "saikou": 3.45,
        "heikin": 0.68,
        "boshuAvg30d": 64.6,
        "heikinAvg30d": 3.885
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 135.39,
        "saikou": 8.39,
        "heikin": 4.49,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 3.281
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 117.459,
        "saikou": 8.39,
        "heikin": 5.34,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 2.935
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 115.499,
        "saikou": 8.4,
        "heikin": 5.44,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 3.2
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 111.475,
        "saikou": 3.54,
        "heikin": 2.55,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 3.063
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 113.473,
        "saikou": 8.39,
        "heikin": 5.22,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 3.398
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 133.087,
        "saikou": 8.39,
        "heikin": 4.74,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 4.06
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 166.574,
        "saikou": 8.39,
        "heikin": 4.28,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 4.353
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 158.108,
        "saikou": 8.39,
        "heikin": 4.56,
        "boshuAvg30d": 259.5,
        "heikinAvg30d": 4.351
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 158.072,
        "saikou": 8.5,
        "heikin": 4.04,
        "boshuAvg30d": 260.1,
        "heikinAvg30d": 4.109
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 166.574,
        "saikou": 2.94,
        "heikin": 1.57,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 3.77
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 166.574,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 3.766
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 210.133,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 260.5,
        "heikinAvg30d": 3.635
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 210.133,
        "saikou": 2.5,
        "heikin": 1.05,
        "boshuAvg30d": 270.5,
        "heikinAvg30d": 3.985
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 229.745,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 274.5,
        "heikinAvg30d": 4.311
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 205.8,
        "saikou": 2.5,
        "heikin": 1.18,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 4.91
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 127.346,
        "saikou": 2.94,
        "heikin": 2.51,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 4.744
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 112.346,
        "saikou": 3.32,
        "heikin": 2.57,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 4.952
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 127.346,
        "saikou": 2.94,
        "heikin": 2.57,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 5.352
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 127.346,
        "saikou": 2.18,
        "heikin": 2.18,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 5.279
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 125.406,
        "saikou": 3.32,
        "heikin": 2.3,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 5.381
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 121.475,
        "saikou": 2.74,
        "heikin": 2.22,
        "boshuAvg30d": 283.5,
        "heikinAvg30d": 5.318
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 125.361,
        "saikou": 2.74,
        "heikin": 2.49,
        "boshuAvg30d": 282.5,
        "heikinAvg30d": 5.024
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 127.346,
        "saikou": 8.5,
        "heikin": 4.65,
        "boshuAvg30d": 280.9,
        "heikinAvg30d": 4.788
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 215.96,
        "saikou": 4.19,
        "heikin": 3.35,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 4.514
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 242.34,
        "saikou": 3.73,
        "heikin": 3.73,
        "boshuAvg30d": 279.9,
        "heikinAvg30d": 3.975
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 242.942,
        "saikou": 5.6,
        "heikin": 5.6,
        "boshuAvg30d": 279.9,
        "heikinAvg30d": 4.11
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 292.45,
        "saikou": 3.54,
        "heikin": 3.54,
        "boshuAvg30d": 279.9,
        "heikinAvg30d": 4.921
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 259.002,
        "saikou": 3.28,
        "heikin": 3.28,
        "boshuAvg30d": 279.9,
        "heikinAvg30d": 6.028
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 258.745,
        "saikou": 3.28,
        "heikin": 3.28,
        "boshuAvg30d": 279.9,
        "heikinAvg30d": 6.489
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 258.745,
        "saikou": 3.45,
        "heikin": 3.28,
        "boshuAvg30d": 279.9,
        "heikinAvg30d": 6.57
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 257.745,
        "saikou": 3.15,
        "heikin": 3.15,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 6.05
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 144.745,
        "saikou": 3.92,
        "heikin": 3.89,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 6.177
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 76.131,
        "saikou": 3.45,
        "heikin": 2.77,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 5.117
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 76.131,
        "saikou": 3.5,
        "heikin": 3.11,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 4.825
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 76.131,
        "saikou": 5.4,
        "heikin": 3.23,
        "boshuAvg30d": 279.1,
        "heikinAvg30d": 5.35
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 76.131,
        "saikou": 3.9,
        "heikin": 3.62,
        "boshuAvg30d": 278.1,
        "heikinAvg30d": 5.401
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 74.171,
        "saikou": 6.4,
        "heikin": 3.79,
        "boshuAvg30d": 276.9,
        "heikinAvg30d": 5.62
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 74.171,
        "saikou": 5.4,
        "heikin": 4.23,
        "boshuAvg30d": 276.9,
        "heikinAvg30d": 5.901
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 76.131,
        "saikou": 2.94,
        "heikin": 2.83,
        "boshuAvg30d": 276.9,
        "heikinAvg30d": 6.245
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 76.131,
        "saikou": 6.99,
        "heikin": 5.82,
        "boshuAvg30d": 275.9,
        "heikinAvg30d": 5.709
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 74.146,
        "saikou": 6.08,
        "heikin": 5.55,
        "boshuAvg30d": 275.4,
        "heikinAvg30d": 5.917
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 125.361,
        "saikou": 3.57,
        "heikin": 2.69,
        "boshuAvg30d": 275.9,
        "heikinAvg30d": 4.831
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 190.183,
        "saikou": 2.5,
        "heikin": 1.15,
        "boshuAvg30d": 275.9,
        "heikinAvg30d": 4.652
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 127.346,
        "saikou": 6.52,
        "heikin": 4.1,
        "boshuAvg30d": 275.9,
        "heikinAvg30d": 4.615
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 127.346,
        "saikou": 6.6,
        "heikin": 4.23,
        "boshuAvg30d": 275.9,
        "heikinAvg30d": 4.779
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 215.96,
        "saikou": 4.49,
        "heikin": 3.78,
        "boshuAvg30d": 273.9,
        "heikinAvg30d": 4.707
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 127.346,
        "saikou": 6.5,
        "heikin": 3.94,
        "boshuAvg30d": 272.5,
        "heikinAvg30d": 4.203
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 123.723,
        "saikou": 4.81,
        "heikin": 2.94,
        "boshuAvg30d": 270.1,
        "heikinAvg30d": 3.745
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 103,
        "ouatsu": 159.101,
        "saikou": 3,
        "heikin": 1.04,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.368
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 103,
        "ouatsu": 159.101,
        "saikou": 3,
        "heikin": 0.95,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.245
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 103,
        "ouatsu": 160.721,
        "saikou": 1.99,
        "heikin": 0.67,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.193
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 103,
        "ouatsu": 162.711,
        "saikou": 3.9,
        "heikin": 1.5,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 1.955
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 103,
        "ouatsu": 162.711,
        "saikou": 0.59,
        "heikin": 0.53,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.02
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 103,
        "ouatsu": 159.041,
        "saikou": 1.22,
        "heikin": 0.83,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.317
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 104,
        "ouatsu": 231.632,
        "saikou": 1.2,
        "heikin": 0.75,
        "boshuAvg30d": 112.3,
        "heikinAvg30d": 2.619
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 104,
        "ouatsu": 180.683,
        "saikou": 1.54,
        "heikin": 0.86,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.185
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 104,
        "ouatsu": 180.683,
        "saikou": 1,
        "heikin": 0.81,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.012
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 104,
        "ouatsu": 180.683,
        "saikou": 3.9,
        "heikin": 1.35,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.277
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 104,
        "ouatsu": 180.683,
        "saikou": 2.29,
        "heikin": 1.18,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.641
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 104,
        "ouatsu": 180.683,
        "saikou": 2.29,
        "heikin": 1.14,
        "boshuAvg30d": 112.8,
        "heikinAvg30d": 3.548
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 106,
        "ouatsu": 174.429,
        "saikou": 2.29,
        "heikin": 1.3,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.632
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 107,
        "ouatsu": 176.899,
        "saikou": 1.55,
        "heikin": 1.03,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 4.013
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 108,
        "ouatsu": 174.429,
        "saikou": 2.29,
        "heikin": 1.76,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 4.298
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 109,
        "ouatsu": 184.036,
        "saikou": 2.69,
        "heikin": 1.96,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 3.908
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 109,
        "ouatsu": 184.036,
        "saikou": 5,
        "heikin": 2.6,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 4.159
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 109,
        "ouatsu": 184.036,
        "saikou": 5.07,
        "heikin": 4.27,
        "boshuAvg30d": 117.3,
        "heikinAvg30d": 3.422
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 112,
        "ouatsu": 184.036,
        "saikou": 4.07,
        "heikin": 3.51,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 3.206
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 113,
        "ouatsu": 182.236,
        "saikou": 3.9,
        "heikin": 1.96,
        "boshuAvg30d": 121.3,
        "heikinAvg30d": 2.977
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 114,
        "ouatsu": 180.266,
        "saikou": 2.29,
        "heikin": 1.72,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 2.985
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 115,
        "ouatsu": 169.782,
        "saikou": 2.29,
        "heikin": 1.51,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 2.744
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 115,
        "ouatsu": 169.782,
        "saikou": 2.29,
        "heikin": 1.53,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 2.797
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 115,
        "ouatsu": 169.782,
        "saikou": 2.29,
        "heikin": 1.38,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 2.633
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 113,
        "ouatsu": 156.817,
        "saikou": 1.2,
        "heikin": 0.95,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.396
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 113,
        "ouatsu": 156.817,
        "saikou": 1.15,
        "heikin": 0.93,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.39
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 113,
        "ouatsu": 160.17,
        "saikou": 2.29,
        "heikin": 1.47,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.609
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 113,
        "ouatsu": 160.17,
        "saikou": 1.34,
        "heikin": 1.34,
        "boshuAvg30d": 120.7,
        "heikinAvg30d": 2.792
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 112,
        "ouatsu": 160.17,
        "saikou": 2.29,
        "heikin": 1.44,
        "boshuAvg30d": 120.3,
        "heikinAvg30d": 2.833
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 112,
        "ouatsu": 182.048,
        "saikou": 2.29,
        "heikin": 1.49,
        "boshuAvg30d": 119.7,
        "heikinAvg30d": 3.132
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 111,
        "ouatsu": 182.048,
        "saikou": 2.29,
        "heikin": 1.71,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 3.72
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 111,
        "ouatsu": 184.036,
        "saikou": 3.52,
        "heikin": 3.05,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.183
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 111,
        "ouatsu": 184.036,
        "saikou": 4.22,
        "heikin": 3.52,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.401
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 111,
        "ouatsu": 160.17,
        "saikou": 5,
        "heikin": 2.96,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.76
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 111,
        "ouatsu": 160.17,
        "saikou": 4.78,
        "heikin": 3.84,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 5.112
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 111,
        "ouatsu": 160.17,
        "saikou": 4.78,
        "heikin": 3.88,
        "boshuAvg30d": 119.3,
        "heikinAvg30d": 4.991
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 110,
        "ouatsu": 159.25,
        "saikou": 4.78,
        "heikin": 3.86,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 5.191
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 110,
        "ouatsu": 161.05,
        "saikou": 4.78,
        "heikin": 3.71,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.772
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 110,
        "ouatsu": 161.05,
        "saikou": 5.5,
        "heikin": 3.88,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.587
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 110,
        "ouatsu": 162.04,
        "saikou": 5.11,
        "heikin": 3.81,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.282
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 110,
        "ouatsu": 176.299,
        "saikou": 4.57,
        "heikin": 3.61,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 4.536
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 110,
        "ouatsu": 174.499,
        "saikou": 4.57,
        "heikin": 3.59,
        "boshuAvg30d": 118.3,
        "heikinAvg30d": 4.482
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 109,
        "ouatsu": 191.971,
        "saikou": 1.67,
        "heikin": 0.77,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 4.023
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 109,
        "ouatsu": 188.827,
        "saikou": 2,
        "heikin": 0.79,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 3.469
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 109,
        "ouatsu": 182.553,
        "saikou": 3.9,
        "heikin": 1.67,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 3.523
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 108,
        "ouatsu": 178.883,
        "saikou": 3.9,
        "heikin": 1.56,
        "boshuAvg30d": 116.3,
        "heikinAvg30d": 3.132
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 107,
        "ouatsu": 178.883,
        "saikou": 3.9,
        "heikin": 1.58,
        "boshuAvg30d": 115.3,
        "heikinAvg30d": 3.181
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 106,
        "ouatsu": 178.883,
        "saikou": 3.66,
        "heikin": 1.96,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 2.525
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 111.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.889
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 112.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.813
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 112.343,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.804
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.794
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.49,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.829
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 114.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.824
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 111.326,
        "saikou": 1.6,
        "heikin": 0.62,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.809
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 99.783,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.768
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 125.326,
        "saikou": 1.07,
        "heikin": 0.48,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.823
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 125.326,
        "saikou": 1.7,
        "heikin": 0.57,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.838
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.04,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.846
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 138.326,
        "saikou": 1.7,
        "heikin": 1.04,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.849
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 79.326,
        "saikou": 2.4,
        "heikin": 1.55,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 0.912
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 78.326,
        "saikou": 1.7,
        "heikin": 1.51,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 0.943
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 78.326,
        "saikou": 1.7,
        "heikin": 1.52,
        "boshuAvg30d": 44.9,
        "heikinAvg30d": 0.931
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 78.326,
        "saikou": 3.5,
        "heikin": 1.59,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 0.902
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 78.326,
        "saikou": 2.86,
        "heikin": 1.55,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 0.926
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 78.326,
        "saikou": 3.19,
        "heikin": 1.71,
        "boshuAvg30d": 45.9,
        "heikinAvg30d": 0.86
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 78.326,
        "saikou": 1.7,
        "heikin": 1.61,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 0.862
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 78.326,
        "saikou": 3.45,
        "heikin": 1.59,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 0.842
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 106.326,
        "saikou": 3.38,
        "heikin": 1.36,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.826
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 107.326,
        "saikou": 1.7,
        "heikin": 1.16,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 0.884
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 105.343,
        "saikou": 1.8,
        "heikin": 1.23,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 0.893
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 105.343,
        "saikou": 1.7,
        "heikin": 1.2,
        "boshuAvg30d": 49.9,
        "heikinAvg30d": 0.871
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 105.343,
        "saikou": 1.6,
        "heikin": 0.86,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.881
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 105.343,
        "saikou": 1.6,
        "heikin": 0.86,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.899
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 107.326,
        "saikou": 1.6,
        "heikin": 1.03,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.863
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 72.326,
        "saikou": 1.6,
        "heikin": 0.84,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.822
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 44.326,
        "saikou": 2.81,
        "heikin": 1.49,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 0.822
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 44.326,
        "saikou": 2.76,
        "heikin": 1.48,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 0.86
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 64.326,
        "saikou": 2.5,
        "heikin": 1.65,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 0.963
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 64.326,
        "saikou": 1.7,
        "heikin": 1.6,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 0.976
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 51.326,
        "saikou": 3.5,
        "heikin": 2,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 1.031
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 3.7,
        "heikin": 2.3,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 1.027
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 51.326,
        "saikou": 4.94,
        "heikin": 2.62,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 1.073
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 49.343,
        "saikou": 4.89,
        "heikin": 2.52,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 1.02
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.49,
        "heikin": 2.46,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.075
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.04,
        "heikin": 2.33,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.999
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 5.05,
        "heikin": 2.54,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.987
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 2.85,
        "heikin": 1.69,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.013
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 1.6,
        "heikin": 1.6,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.017
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 49.343,
        "saikou": 4.48,
        "heikin": 1.98,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.058
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 97.343,
        "saikou": 1.6,
        "heikin": 1.19,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.044
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 97.343,
        "saikou": 1.6,
        "heikin": 1.24,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.017
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 99.326,
        "saikou": 1.07,
        "heikin": 0.56,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.008
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 99.326,
        "saikou": 1.07,
        "heikin": 0.56,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 0.979
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 99.326,
        "saikou": 1.07,
        "heikin": 0.55,
        "boshuAvg30d": 41.9,
        "heikinAvg30d": 1.014
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 99.326,
        "saikou": 1.07,
        "heikin": 0.55,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.976
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 195.401,
        "saikou": 2.32,
        "heikin": 1.58,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.564
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 201.161,
        "saikou": 1.51,
        "heikin": 1.1,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.568
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 189.169,
        "saikou": 1.52,
        "heikin": 1.1,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.535
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 193.068,
        "saikou": 1.54,
        "heikin": 1.1,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.483
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 206.944,
        "saikou": 1.48,
        "heikin": 1.06,
        "boshuAvg30d": 164.8,
        "heikinAvg30d": 3.192
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 212.916,
        "saikou": 1.65,
        "heikin": 1.13,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.416
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 248.394,
        "saikou": 1.99,
        "heikin": 1.33,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.136
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 244.566,
        "saikou": 2,
        "heikin": 1.34,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.156
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 246.418,
        "saikou": 2.73,
        "heikin": 1.83,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.189
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 246.418,
        "saikou": 3,
        "heikin": 1.95,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.472
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 248.394,
        "saikou": 4.49,
        "heikin": 2.87,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.617
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 246.418,
        "saikou": 5.87,
        "heikin": 3.77,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.81
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 245.018,
        "saikou": 6.51,
        "heikin": 4.14,
        "boshuAvg30d": 168.4,
        "heikinAvg30d": 4.073
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 245.018,
        "saikou": 7.18,
        "heikin": 4.57,
        "boshuAvg30d": 169.4,
        "heikinAvg30d": 4.516
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 241.134,
        "saikou": 7.88,
        "heikin": 5,
        "boshuAvg30d": 170.4,
        "heikinAvg30d": 4.261
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 243.028,
        "saikou": 8.53,
        "heikin": 5.39,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 4.121
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 141.128,
        "saikou": 8.33,
        "heikin": 1.63,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 4.309
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 202.118,
        "saikou": 10,
        "heikin": 5.5,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 4.015
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 201.664,
        "saikou": 10,
        "heikin": 5.45,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 3.953
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 144.581,
        "saikou": 8.82,
        "heikin": 1.85,
        "boshuAvg30d": 175.8,
        "heikinAvg30d": 4.095
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 118.659,
        "saikou": 9.14,
        "heikin": 2.66,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 4.371
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 112.711,
        "saikou": 8.51,
        "heikin": 2.61,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 3.986
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 168.883,
        "saikou": 10,
        "heikin": 5.79,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 3.45
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 98.917,
        "saikou": 8.26,
        "heikin": 2.4,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 3.139
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 213.017,
        "saikou": 9.82,
        "heikin": 6.57,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 2.963
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 181.838,
        "saikou": 9.53,
        "heikin": 5.33,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 3.043
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 180.769,
        "saikou": 10,
        "heikin": 5.5,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 3.593
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 216.759,
        "saikou": 10,
        "heikin": 6.49,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 4.078
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 134.935,
        "saikou": 8.5,
        "heikin": 1.94,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 4.35
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 136.909,
        "saikou": 8.57,
        "heikin": 2,
        "boshuAvg30d": 174.3,
        "heikinAvg30d": 4.852
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 134.935,
        "saikou": 8.83,
        "heikin": 2.01,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 4.869
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 131.136,
        "saikou": 8.82,
        "heikin": 2.09,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 5.435
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 144.411,
        "saikou": 8.82,
        "heikin": 2.18,
        "boshuAvg30d": 170.8,
        "heikinAvg30d": 5.707
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 98.992,
        "saikou": 9.07,
        "heikin": 2.26,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 6.274
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 102.854,
        "saikou": 8.82,
        "heikin": 2.81,
        "boshuAvg30d": 169.8,
        "heikinAvg30d": 6.505
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 83.043,
        "saikou": 8.82,
        "heikin": 1.94,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 6.45
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 89.66,
        "saikou": 8.65,
        "heikin": 2.92,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 6.654
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 90.758,
        "saikou": 8.53,
        "heikin": 3.61,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 6.329
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 83.139,
        "saikou": 8.52,
        "heikin": 3.43,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 6.446
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 87.816,
        "saikou": 8.68,
        "heikin": 2.8,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 6.298
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 117.198,
        "saikou": 8.52,
        "heikin": 2.71,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 5.897
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 111.091,
        "saikou": 8.33,
        "heikin": 2.62,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 5.844
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 220.628,
        "saikou": 9.41,
        "heikin": 6.03,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 5.579
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 213.166,
        "saikou": 8.82,
        "heikin": 5.62,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 5.229
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 209.091,
        "saikou": 8.5,
        "heikin": 5.46,
        "boshuAvg30d": 168.8,
        "heikinAvg30d": 4.772
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 215.123,
        "saikou": 7.84,
        "heikin": 5.01,
        "boshuAvg30d": 168.4,
        "heikinAvg30d": 4.345
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 215.126,
        "saikou": 7.62,
        "heikin": 4.85,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 3.978
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 220.902,
        "saikou": 6.8,
        "heikin": 4.35,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 3.548
      }
    ]
  }
};
