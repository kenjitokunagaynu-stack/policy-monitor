// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/05〜2026/12/04）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-05",
  "fetchedAt": "2026-12-05",
  "avgWindowLabel": "過去30日平均（2026/11/05〜2026/12/04）",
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
      "boshu": 1003,
      "ouatsu": 1717.236,
      "saikou": 8.2,
      "heikin": 2.04,
      "boshuAvg30d": 1165.8,
      "heikinAvg30d": 2.234
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1003,
      "ouatsu": 1670.228,
      "saikou": 8.68,
      "heikin": 2.09,
      "boshuAvg30d": 1165.8,
      "heikinAvg30d": 2.223
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1003,
      "ouatsu": 1747.277,
      "saikou": 9.5,
      "heikin": 2.18,
      "boshuAvg30d": 1165.8,
      "heikinAvg30d": 2.166
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1002,
      "ouatsu": 1785.483,
      "saikou": 10,
      "heikin": 2.36,
      "boshuAvg30d": 1164.8,
      "heikinAvg30d": 2.12
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 997,
      "ouatsu": 1819.773,
      "saikou": 8.4,
      "heikin": 2.08,
      "boshuAvg30d": 1158.9,
      "heikinAvg30d": 2.193
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 997,
      "ouatsu": 1810.459,
      "saikou": 9.8,
      "heikin": 2.68,
      "boshuAvg30d": 1158.9,
      "heikinAvg30d": 2.309
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 993,
      "ouatsu": 1906.62,
      "saikou": 9.8,
      "heikin": 2.84,
      "boshuAvg30d": 1167.3,
      "heikinAvg30d": 2.329
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 995,
      "ouatsu": 1894.135,
      "saikou": 9.8,
      "heikin": 2.91,
      "boshuAvg30d": 1171.0,
      "heikinAvg30d": 2.496
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 996,
      "ouatsu": 1907.46,
      "saikou": 9.3,
      "heikin": 2.81,
      "boshuAvg30d": 1171.1,
      "heikinAvg30d": 2.528
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 998,
      "ouatsu": 1963.262,
      "saikou": 9.5,
      "heikin": 2.8,
      "boshuAvg30d": 1173.1,
      "heikinAvg30d": 2.462
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 998,
      "ouatsu": 1867.176,
      "saikou": 9.5,
      "heikin": 2.82,
      "boshuAvg30d": 1173.1,
      "heikinAvg30d": 2.578
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 998,
      "ouatsu": 1714.92,
      "saikou": 9.3,
      "heikin": 2.72,
      "boshuAvg30d": 1173.1,
      "heikinAvg30d": 2.631
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1059,
      "ouatsu": 1729.338,
      "saikou": 9.8,
      "heikin": 2.38,
      "boshuAvg30d": 1232.4,
      "heikinAvg30d": 2.861
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1082,
      "ouatsu": 1630.398,
      "saikou": 9.8,
      "heikin": 3.02,
      "boshuAvg30d": 1257.1,
      "heikinAvg30d": 3.141
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1102,
      "ouatsu": 1733.004,
      "saikou": 9,
      "heikin": 3.19,
      "boshuAvg30d": 1276.3,
      "heikinAvg30d": 3.184
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1116,
      "ouatsu": 1610.403,
      "saikou": 9.8,
      "heikin": 2.69,
      "boshuAvg30d": 1291.1,
      "heikinAvg30d": 3.06
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1116,
      "ouatsu": 1634.714,
      "saikou": 10,
      "heikin": 3.13,
      "boshuAvg30d": 1291.1,
      "heikinAvg30d": 2.955
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1116,
      "ouatsu": 1599.949,
      "saikou": 10,
      "heikin": 3.02,
      "boshuAvg30d": 1291.1,
      "heikinAvg30d": 2.917
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1045,
      "ouatsu": 1558.547,
      "saikou": 10,
      "heikin": 2.38,
      "boshuAvg30d": 1234.5,
      "heikinAvg30d": 2.848
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1050,
      "ouatsu": 1565.787,
      "saikou": 10,
      "heikin": 2.47,
      "boshuAvg30d": 1239.5,
      "heikinAvg30d": 2.872
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1056,
      "ouatsu": 1540.057,
      "saikou": 10,
      "heikin": 2.66,
      "boshuAvg30d": 1243.7,
      "heikinAvg30d": 2.934
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1057,
      "ouatsu": 1469.617,
      "saikou": 10,
      "heikin": 2.43,
      "boshuAvg30d": 1247.3,
      "heikinAvg30d": 2.909
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1053,
      "ouatsu": 1416.405,
      "saikou": 10,
      "heikin": 2.33,
      "boshuAvg30d": 1241.2,
      "heikinAvg30d": 2.841
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1053,
      "ouatsu": 1356.565,
      "saikou": 10,
      "heikin": 2.28,
      "boshuAvg30d": 1241.2,
      "heikinAvg30d": 2.879
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1042,
      "ouatsu": 1384.244,
      "saikou": 10,
      "heikin": 2,
      "boshuAvg30d": 1226.2,
      "heikinAvg30d": 2.669
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1042,
      "ouatsu": 1335.753,
      "saikou": 10,
      "heikin": 2.2,
      "boshuAvg30d": 1226.2,
      "heikinAvg30d": 2.735
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1042,
      "ouatsu": 1455.584,
      "saikou": 10,
      "heikin": 2.24,
      "boshuAvg30d": 1226.2,
      "heikinAvg30d": 2.734
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1036,
      "ouatsu": 1553.901,
      "saikou": 10,
      "heikin": 2.17,
      "boshuAvg30d": 1221.9,
      "heikinAvg30d": 2.89
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1035,
      "ouatsu": 1587.291,
      "saikou": 10,
      "heikin": 1.88,
      "boshuAvg30d": 1220.9,
      "heikinAvg30d": 2.972
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1031,
      "ouatsu": 1689.133,
      "saikou": 9.99,
      "heikin": 2.04,
      "boshuAvg30d": 1215.2,
      "heikinAvg30d": 3.1
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1102,
      "ouatsu": 1675.102,
      "saikou": 9.8,
      "heikin": 2.71,
      "boshuAvg30d": 1269.3,
      "heikinAvg30d": 3.126
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1103,
      "ouatsu": 1774.913,
      "saikou": 9.99,
      "heikin": 2.99,
      "boshuAvg30d": 1269.5,
      "heikinAvg30d": 3.37
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1104,
      "ouatsu": 1764.322,
      "saikou": 9.8,
      "heikin": 2.93,
      "boshuAvg30d": 1269.6,
      "heikinAvg30d": 3.616
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1100,
      "ouatsu": 1687.716,
      "saikou": 9.8,
      "heikin": 3.25,
      "boshuAvg30d": 1267.3,
      "heikinAvg30d": 3.747
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1098,
      "ouatsu": 1593.515,
      "saikou": 9.8,
      "heikin": 3.09,
      "boshuAvg30d": 1265.3,
      "heikinAvg30d": 3.81
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1093,
      "ouatsu": 1656.93,
      "saikou": 9.8,
      "heikin": 2.78,
      "boshuAvg30d": 1256.5,
      "heikinAvg30d": 3.751
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1089,
      "ouatsu": 1689.089,
      "saikou": 9.8,
      "heikin": 3.04,
      "boshuAvg30d": 1252.5,
      "heikinAvg30d": 3.579
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1088,
      "ouatsu": 1652.898,
      "saikou": 9.8,
      "heikin": 3.21,
      "boshuAvg30d": 1252.3,
      "heikinAvg30d": 3.41
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1089,
      "ouatsu": 1674.127,
      "saikou": 9.8,
      "heikin": 3.28,
      "boshuAvg30d": 1252.5,
      "heikinAvg30d": 3.295
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1086,
      "ouatsu": 1713.474,
      "saikou": 9.8,
      "heikin": 3.17,
      "boshuAvg30d": 1250.3,
      "heikinAvg30d": 3.203
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1083,
      "ouatsu": 1762.829,
      "saikou": 9.9,
      "heikin": 3.32,
      "boshuAvg30d": 1243.9,
      "heikinAvg30d": 3.152
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1082,
      "ouatsu": 1787.549,
      "saikou": 9.9,
      "heikin": 2.87,
      "boshuAvg30d": 1243.7,
      "heikinAvg30d": 3.168
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 992,
      "ouatsu": 1828.157,
      "saikou": 9.8,
      "heikin": 2.98,
      "boshuAvg30d": 1157.5,
      "heikinAvg30d": 3.029
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 993,
      "ouatsu": 1770.295,
      "saikou": 9.65,
      "heikin": 2.75,
      "boshuAvg30d": 1160.2,
      "heikinAvg30d": 2.984
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 993,
      "ouatsu": 1726.15,
      "saikou": 9.8,
      "heikin": 2.65,
      "boshuAvg30d": 1159.3,
      "heikinAvg30d": 3.001
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 984,
      "ouatsu": 1768.136,
      "saikou": 9.3,
      "heikin": 2.43,
      "boshuAvg30d": 1152.1,
      "heikinAvg30d": 2.904
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 974,
      "ouatsu": 1762.105,
      "saikou": 9.8,
      "heikin": 2.38,
      "boshuAvg30d": 1143.8,
      "heikinAvg30d": 2.857
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 966,
      "ouatsu": 1815.214,
      "saikou": 9.8,
      "heikin": 2.05,
      "boshuAvg30d": 1135.8,
      "heikinAvg30d": 2.64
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
        "ouatsu": 127.85,
        "saikou": 8.2,
        "heikin": 2.84,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 3.096
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 127.85,
        "saikou": 8.68,
        "heikin": 2.89,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 3.393
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 69.84,
        "saikou": 9.5,
        "heikin": 4.88,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 3.128
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 45.84,
        "saikou": 8.57,
        "heikin": 7.87,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 3.511
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 64.85,
        "saikou": 8.4,
        "heikin": 5.17,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 3.799
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 48.84,
        "saikou": 9.8,
        "heikin": 7.98,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 3.532
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 52.008,
        "saikou": 9.8,
        "heikin": 8.24,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 3.982
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 50.108,
        "saikou": 9.8,
        "heikin": 7.78,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 4.78
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.3,
        "heikin": 7.8,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 5.044
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 136.008,
        "saikou": 9.5,
        "heikin": 3.25,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 4.95
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.5,
        "heikin": 8.26,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 4.885
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 52.008,
        "saikou": 9.3,
        "heikin": 7.77,
        "boshuAvg30d": 48.7,
        "heikinAvg30d": 4.4
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 49.008,
        "saikou": 9.8,
        "heikin": 7.05,
        "boshuAvg30d": 49.7,
        "heikinAvg30d": 4.723
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 49.008,
        "saikou": 9.8,
        "heikin": 7.8,
        "boshuAvg30d": 50.6,
        "heikinAvg30d": 4.936
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 47.018,
        "saikou": 9,
        "heikin": 7.82,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.204
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 45.14,
        "saikou": 9.8,
        "heikin": 8.49,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.271
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.12,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.148
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 6.47,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 4.484
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 7.26,
        "boshuAvg30d": 51.6,
        "heikinAvg30d": 4.501
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 8.66,
        "boshuAvg30d": 52.6,
        "heikinAvg30d": 3.857
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.08,
        "boshuAvg30d": 52.6,
        "heikinAvg30d": 3.861
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 45.908,
        "saikou": 9.8,
        "heikin": 8.24,
        "boshuAvg30d": 53.6,
        "heikinAvg30d": 4.122
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 45.908,
        "saikou": 9.8,
        "heikin": 8.24,
        "boshuAvg30d": 53.6,
        "heikinAvg30d": 4.198
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 45.84,
        "saikou": 9.8,
        "heikin": 8.72,
        "boshuAvg30d": 53.6,
        "heikinAvg30d": 4.41
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 94.818,
        "saikou": 8,
        "heikin": 3.91,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 3.45
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 45.818,
        "saikou": 8.9,
        "heikin": 7.71,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 3.617
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 8.67,
        "boshuAvg30d": 52.7,
        "heikinAvg30d": 3.934
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 65.84,
        "saikou": 9.8,
        "heikin": 6.62,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 4.896
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 108.808,
        "saikou": 9.5,
        "heikin": 2.95,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 4.472
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 7.04,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.198
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 45.908,
        "saikou": 9.8,
        "heikin": 6.99,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 4.483
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.69,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 6.008
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.72,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.664
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.72,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.556
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.55,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.254
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.72,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.212
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.25,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.511
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 25.808,
        "saikou": 9.8,
        "heikin": 7.91,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.056
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 23.908,
        "saikou": 9.8,
        "heikin": 7.85,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.962
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 6.03,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 4.76
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 47.808,
        "saikou": 9.8,
        "heikin": 5.62,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.004
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 57.808,
        "saikou": 9.8,
        "heikin": 4.77,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.588
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 6,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 4.817
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 83.808,
        "saikou": 9.5,
        "heikin": 5.14,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.152
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 50.808,
        "saikou": 9.8,
        "heikin": 8.19,
        "boshuAvg30d": 50.9,
        "heikinAvg30d": 5.089
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 70.808,
        "saikou": 9.3,
        "heikin": 5.93,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 5.08
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 48.908,
        "saikou": 9.8,
        "heikin": 8.2,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 4.719
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 48.908,
        "saikou": 9.8,
        "heikin": 8.33,
        "boshuAvg30d": 51.7,
        "heikinAvg30d": 4.43
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 90.28,
        "saikou": 7.2,
        "heikin": 6.05,
        "boshuAvg30d": 112.0,
        "heikinAvg30d": 4.691
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 79.51,
        "saikou": 7.08,
        "heikin": 5.23,
        "boshuAvg30d": 112.0,
        "heikinAvg30d": 4.989
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 79.51,
        "saikou": 8.04,
        "heikin": 6.17,
        "boshuAvg30d": 112.0,
        "heikinAvg30d": 5.154
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 94.076,
        "saikou": 10,
        "heikin": 6.41,
        "boshuAvg30d": 112.0,
        "heikinAvg30d": 5.053
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 92.14,
        "saikou": 8.05,
        "heikin": 5.32,
        "boshuAvg30d": 111.9,
        "heikinAvg30d": 4.885
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 94.04,
        "saikou": 8.04,
        "heikin": 5.32,
        "boshuAvg30d": 112.0,
        "heikinAvg30d": 4.493
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 107.04,
        "saikou": 7.65,
        "heikin": 5.04,
        "boshuAvg30d": 122.5,
        "heikinAvg30d": 4.47
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 108.54,
        "saikou": 7.73,
        "heikin": 6.83,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 3.909
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 112.538,
        "saikou": 7.66,
        "heikin": 6.76,
        "boshuAvg30d": 122.5,
        "heikinAvg30d": 3.958
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 112.538,
        "saikou": 7.54,
        "heikin": 6.64,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 4.178
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 112.538,
        "saikou": 7.2,
        "heikin": 6.32,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 3.891
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 110.888,
        "saikou": 7.09,
        "heikin": 6.21,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 3.739
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 112.538,
        "saikou": 7.09,
        "heikin": 6.21,
        "boshuAvg30d": 130.3,
        "heikinAvg30d": 3.891
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 111.038,
        "saikou": 6.54,
        "heikin": 4.31,
        "boshuAvg30d": 133.3,
        "heikinAvg30d": 3.893
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 112.538,
        "saikou": 6.84,
        "heikin": 5.44,
        "boshuAvg30d": 137.2,
        "heikinAvg30d": 4.449
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 111.038,
        "saikou": 7.46,
        "heikin": 4.42,
        "boshuAvg30d": 139.2,
        "heikinAvg30d": 4.706
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 112.574,
        "saikou": 10,
        "heikin": 7.11,
        "boshuAvg30d": 139.2,
        "heikinAvg30d": 4.634
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 111.074,
        "saikou": 10,
        "heikin": 5.74,
        "boshuAvg30d": 139.2,
        "heikinAvg30d": 4.886
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 112.574,
        "saikou": 10,
        "heikin": 5.99,
        "boshuAvg30d": 75.4,
        "heikinAvg30d": 4.548
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 108.874,
        "saikou": 10,
        "heikin": 5.13,
        "boshuAvg30d": 76.4,
        "heikinAvg30d": 4.67
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 105.719,
        "saikou": 10,
        "heikin": 5.21,
        "boshuAvg30d": 78.4,
        "heikinAvg30d": 5.087
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 77.879,
        "saikou": 10,
        "heikin": 5.34,
        "boshuAvg30d": 79.4,
        "heikinAvg30d": 5.21
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 71.164,
        "saikou": 10,
        "heikin": 6.05,
        "boshuAvg30d": 79.5,
        "heikinAvg30d": 5.28
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 67.714,
        "saikou": 10,
        "heikin": 6.21,
        "boshuAvg30d": 79.5,
        "heikinAvg30d": 5.289
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 67.464,
        "saikou": 10,
        "heikin": 8.09,
        "boshuAvg30d": 77.5,
        "heikinAvg30d": 5.754
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 67.464,
        "saikou": 10,
        "heikin": 8.24,
        "boshuAvg30d": 77.5,
        "heikinAvg30d": 5.391
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 68.464,
        "saikou": 10,
        "heikin": 8.12,
        "boshuAvg30d": 77.5,
        "heikinAvg30d": 4.91
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 81.034,
        "saikou": 10,
        "heikin": 7.95,
        "boshuAvg30d": 76.5,
        "heikinAvg30d": 4.879
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 67.464,
        "saikou": 10,
        "heikin": 7.9,
        "boshuAvg30d": 76.7,
        "heikinAvg30d": 4.787
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 109.738,
        "saikou": 5.44,
        "heikin": 4.45,
        "boshuAvg30d": 75.5,
        "heikinAvg30d": 3.867
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 110.738,
        "saikou": 4.86,
        "heikin": 3.39,
        "boshuAvg30d": 138.6,
        "heikinAvg30d": 3.858
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 108.874,
        "saikou": 4.36,
        "heikin": 2.86,
        "boshuAvg30d": 138.6,
        "heikinAvg30d": 3.982
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 134.774,
        "saikou": 5.17,
        "heikin": 3.56,
        "boshuAvg30d": 138.6,
        "heikinAvg30d": 4.053
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 107.33,
        "saikou": 5.09,
        "heikin": 3.16,
        "boshuAvg30d": 138.5,
        "heikinAvg30d": 3.664
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 108.83,
        "saikou": 5.19,
        "heikin": 3.41,
        "boshuAvg30d": 137.5,
        "heikinAvg30d": 4.066
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 105.68,
        "saikou": 5.26,
        "heikin": 3.31,
        "boshuAvg30d": 135.5,
        "heikinAvg30d": 3.336
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 108.794,
        "saikou": 5.19,
        "heikin": 3.28,
        "boshuAvg30d": 135.3,
        "heikinAvg30d": 3.056
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 107.294,
        "saikou": 5.06,
        "heikin": 3.39,
        "boshuAvg30d": 135.3,
        "heikinAvg30d": 2.9
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 106.829,
        "saikou": 4.97,
        "heikin": 3.2,
        "boshuAvg30d": 135.3,
        "heikinAvg30d": 2.998
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 108.794,
        "saikou": 5.06,
        "heikin": 4,
        "boshuAvg30d": 134.5,
        "heikinAvg30d": 3.111
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 134.579,
        "saikou": 4.96,
        "heikin": 3.45,
        "boshuAvg30d": 134.3,
        "heikinAvg30d": 3.315
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 134.579,
        "saikou": 5.17,
        "heikin": 4.1,
        "boshuAvg30d": 134.5,
        "heikinAvg30d": 3.436
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 112.734,
        "saikou": 3.84,
        "heikin": 3.14,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 2.745
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 90.534,
        "saikou": 3.94,
        "heikin": 3.42,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 3.28
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 112.569,
        "saikou": 6.12,
        "heikin": 5.01,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 3.299
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 101.868,
        "saikou": 6.87,
        "heikin": 5.69,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 4.216
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 99.968,
        "saikou": 7.01,
        "heikin": 5.59,
        "boshuAvg30d": 46.2,
        "heikinAvg30d": 4.238
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 96.818,
        "saikou": 7.2,
        "heikin": 6,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 5.141
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 516.962,
        "saikou": 1.03,
        "heikin": 0.35,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.235
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 403.76,
        "saikou": 1.28,
        "heikin": 0.66,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.265
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 522.987,
        "saikou": 1.04,
        "heikin": 0.53,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.426
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 570.82,
        "saikou": 0.93,
        "heikin": 0.48,
        "boshuAvg30d": 213.8,
        "heikinAvg30d": 1.065
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 573.3,
        "saikou": 0.71,
        "heikin": 0.42,
        "boshuAvg30d": 211.9,
        "heikinAvg30d": 1.107
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 580.839,
        "saikou": 0.7,
        "heikin": 0.41,
        "boshuAvg30d": 211.8,
        "heikinAvg30d": 1.343
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 601.816,
        "saikou": 0.58,
        "heikin": 0.38,
        "boshuAvg30d": 209.8,
        "heikinAvg30d": 1.124
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 569.103,
        "saikou": 0.49,
        "heikin": 0.37,
        "boshuAvg30d": 211.8,
        "heikinAvg30d": 1.278
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 554.827,
        "saikou": 0.39,
        "heikin": 0.35,
        "boshuAvg30d": 211.8,
        "heikinAvg30d": 1.438
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 551.669,
        "saikou": 0.39,
        "heikin": 0.35,
        "boshuAvg30d": 212.8,
        "heikinAvg30d": 1.34
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 521.801,
        "saikou": 0.39,
        "heikin": 0.22,
        "boshuAvg30d": 212.8,
        "heikinAvg30d": 1.451
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 416.447,
        "saikou": 0.4,
        "heikin": 0.36,
        "boshuAvg30d": 212.8,
        "heikinAvg30d": 1.559
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 422.824,
        "saikou": 0.94,
        "heikin": 0.61,
        "boshuAvg30d": 232.9,
        "heikinAvg30d": 2.029
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 344.35,
        "saikou": 1.99,
        "heikin": 1.33,
        "boshuAvg30d": 240.9,
        "heikinAvg30d": 2.372
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 449.745,
        "saikou": 2.43,
        "heikin": 1.66,
        "boshuAvg30d": 245.1,
        "heikinAvg30d": 2.506
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 427.934,
        "saikou": 2.63,
        "heikin": 1.59,
        "boshuAvg30d": 249.9,
        "heikinAvg30d": 2.305
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 489.247,
        "saikou": 0.87,
        "heikin": 0.55,
        "boshuAvg30d": 249.9,
        "heikinAvg30d": 1.892
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 400.296,
        "saikou": 1.72,
        "heikin": 0.95,
        "boshuAvg30d": 249.9,
        "heikinAvg30d": 2.356
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 439.399,
        "saikou": 1.21,
        "heikin": 0.7,
        "boshuAvg30d": 240.1,
        "heikinAvg30d": 1.869
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 421.764,
        "saikou": 4.7,
        "heikin": 1.22,
        "boshuAvg30d": 240.1,
        "heikinAvg30d": 1.823
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 375.201,
        "saikou": 9.11,
        "heikin": 1.62,
        "boshuAvg30d": 240.1,
        "heikinAvg30d": 1.73
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 381.845,
        "saikou": 9.1,
        "heikin": 1.28,
        "boshuAvg30d": 239.9,
        "heikinAvg30d": 1.74
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 341.317,
        "saikou": 1.99,
        "heikin": 0.7,
        "boshuAvg30d": 236.4,
        "heikinAvg30d": 1.788
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 317.697,
        "saikou": 2.95,
        "heikin": 0.75,
        "boshuAvg30d": 236.6,
        "heikinAvg30d": 1.899
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 313.45,
        "saikou": 1.74,
        "heikin": 0.62,
        "boshuAvg30d": 234.8,
        "heikinAvg30d": 1.382
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 309.973,
        "saikou": 1.66,
        "heikin": 0.56,
        "boshuAvg30d": 234.8,
        "heikinAvg30d": 1.328
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 360.09,
        "saikou": 1.77,
        "heikin": 0.65,
        "boshuAvg30d": 234.8,
        "heikinAvg30d": 1.585
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 402.488,
        "saikou": 2.4,
        "heikin": 0.82,
        "boshuAvg30d": 234.7,
        "heikinAvg30d": 1.501
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 365.865,
        "saikou": 0.55,
        "heikin": 0.39,
        "boshuAvg30d": 233.8,
        "heikinAvg30d": 1.658
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 397.597,
        "saikou": 1.53,
        "heikin": 0.87,
        "boshuAvg30d": 233.8,
        "heikinAvg30d": 1.773
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 434.974,
        "saikou": 1.24,
        "heikin": 0.65,
        "boshuAvg30d": 232.3,
        "heikinAvg30d": 1.79
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 481.768,
        "saikou": 1.86,
        "heikin": 0.84,
        "boshuAvg30d": 232.3,
        "heikinAvg30d": 1.779
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 461.048,
        "saikou": 1.54,
        "heikin": 0.66,
        "boshuAvg30d": 232.3,
        "heikinAvg30d": 1.817
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 490.34,
        "saikou": 2.31,
        "heikin": 1.06,
        "boshuAvg30d": 232.3,
        "heikinAvg30d": 1.938
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 505.058,
        "saikou": 2.23,
        "heikin": 1.17,
        "boshuAvg30d": 232.3,
        "heikinAvg30d": 1.897
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 523.674,
        "saikou": 2,
        "heikin": 1.03,
        "boshuAvg30d": 228.5,
        "heikinAvg30d": 2.029
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 521.84,
        "saikou": 1.82,
        "heikin": 0.95,
        "boshuAvg30d": 230.2,
        "heikinAvg30d": 1.752
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 499.671,
        "saikou": 1.97,
        "heikin": 0.94,
        "boshuAvg30d": 230.2,
        "heikinAvg30d": 1.711
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 475.919,
        "saikou": 2.77,
        "heikin": 1.01,
        "boshuAvg30d": 230.2,
        "heikinAvg30d": 1.71
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 498.11,
        "saikou": 1.45,
        "heikin": 0.71,
        "boshuAvg30d": 230.1,
        "heikinAvg30d": 1.543
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 504.226,
        "saikou": 2,
        "heikin": 0.92,
        "boshuAvg30d": 229.2,
        "heikinAvg30d": 1.623
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 523.392,
        "saikou": 1.35,
        "heikin": 0.62,
        "boshuAvg30d": 229.2,
        "heikinAvg30d": 1.792
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 534.126,
        "saikou": 1.95,
        "heikin": 0.83,
        "boshuAvg30d": 228.2,
        "heikinAvg30d": 1.544
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 524.845,
        "saikou": 2.51,
        "heikin": 1.08,
        "boshuAvg30d": 228.2,
        "heikinAvg30d": 1.524
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 461.016,
        "saikou": 2.39,
        "heikin": 0.98,
        "boshuAvg30d": 228.2,
        "heikinAvg30d": 1.724
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 461.758,
        "saikou": 2.22,
        "heikin": 1.07,
        "boshuAvg30d": 226.2,
        "heikinAvg30d": 1.776
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 439.592,
        "saikou": 2.32,
        "heikin": 1.06,
        "boshuAvg30d": 224.2,
        "heikinAvg30d": 1.935
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 562.053,
        "saikou": 0.73,
        "heikin": 0.41,
        "boshuAvg30d": 223.2,
        "heikinAvg30d": 1.832
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 277.854,
        "saikou": 5,
        "heikin": 1.7,
        "boshuAvg30d": 154.3,
        "heikinAvg30d": 2.124
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 315.501,
        "saikou": 2.89,
        "heikin": 1.55,
        "boshuAvg30d": 154.3,
        "heikinAvg30d": 1.964
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 333.771,
        "saikou": 3.8,
        "heikin": 1.6,
        "boshuAvg30d": 154.3,
        "heikinAvg30d": 1.966
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 333.488,
        "saikou": 3.6,
        "heikin": 1.6,
        "boshuAvg30d": 153.4,
        "heikinAvg30d": 2.027
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 342.438,
        "saikou": 3.36,
        "heikin": 1.37,
        "boshuAvg30d": 153.3,
        "heikinAvg30d": 2.123
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 372.709,
        "saikou": 5,
        "heikin": 2.13,
        "boshuAvg30d": 152.4,
        "heikinAvg30d": 2.081
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 385.01,
        "saikou": 5.01,
        "heikin": 2.09,
        "boshuAvg30d": 151.3,
        "heikinAvg30d": 2.049
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 374.923,
        "saikou": 5,
        "heikin": 2.1,
        "boshuAvg30d": 151.3,
        "heikinAvg30d": 1.984
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 374.923,
        "saikou": 4.46,
        "heikin": 1.75,
        "boshuAvg30d": 151.3,
        "heikinAvg30d": 1.891
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 353.023,
        "saikou": 4.19,
        "heikin": 1.81,
        "boshuAvg30d": 151.3,
        "heikinAvg30d": 1.961
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 355.013,
        "saikou": 4.67,
        "heikin": 1.94,
        "boshuAvg30d": 151.3,
        "heikinAvg30d": 1.873
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 351.613,
        "saikou": 5.71,
        "heikin": 2.25,
        "boshuAvg30d": 151.3,
        "heikinAvg30d": 1.891
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 351.016,
        "saikou": 3.83,
        "heikin": 1.92,
        "boshuAvg30d": 161.3,
        "heikinAvg30d": 2.195
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 332.05,
        "saikou": 5,
        "heikin": 2.76,
        "boshuAvg30d": 166.1,
        "heikinAvg30d": 2.396
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 326.127,
        "saikou": 5,
        "heikin": 2.76,
        "boshuAvg30d": 169.1,
        "heikinAvg30d": 2.511
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 228.715,
        "saikou": 3.65,
        "heikin": 2.08,
        "boshuAvg30d": 171.1,
        "heikinAvg30d": 2.482
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 191.267,
        "saikou": 9.47,
        "heikin": 2.76,
        "boshuAvg30d": 171.1,
        "heikinAvg30d": 2.508
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 193.195,
        "saikou": 9.47,
        "heikin": 2.71,
        "boshuAvg30d": 171.1,
        "heikinAvg30d": 2.536
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 172.476,
        "saikou": 9.47,
        "heikin": 1.77,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 2.44
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 176.375,
        "saikou": 9.47,
        "heikin": 3.76,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 3.067
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 166.462,
        "saikou": 9.47,
        "heikin": 4.24,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 3.228
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 147.438,
        "saikou": 9.47,
        "heikin": 4.19,
        "boshuAvg30d": 176.1,
        "heikinAvg30d": 3.215
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 141.431,
        "saikou": 9.47,
        "heikin": 3.56,
        "boshuAvg30d": 175.3,
        "heikinAvg30d": 3.186
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 141.521,
        "saikou": 9.47,
        "heikin": 3.5,
        "boshuAvg30d": 174.3,
        "heikinAvg30d": 3.484
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 133.421,
        "saikou": 6,
        "heikin": 3.28,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 3.949
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 135.421,
        "saikou": 6.06,
        "heikin": 3.29,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 3.924
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 156.443,
        "saikou": 5.1,
        "heikin": 1.78,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 2.656
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 155.176,
        "saikou": 5.1,
        "heikin": 1.32,
        "boshuAvg30d": 170.1,
        "heikinAvg30d": 2.609
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 164.377,
        "saikou": 5.1,
        "heikin": 1.56,
        "boshuAvg30d": 170.1,
        "heikinAvg30d": 2.643
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 173.893,
        "saikou": 5.1,
        "heikin": 1.4,
        "boshuAvg30d": 170.1,
        "heikinAvg30d": 2.745
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 194.034,
        "saikou": 5.01,
        "heikin": 1.37,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 2.939
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 247.818,
        "saikou": 9.47,
        "heikin": 2.3,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 2.982
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 279.83,
        "saikou": 3.85,
        "heikin": 2.44,
        "boshuAvg30d": 168.3,
        "heikinAvg30d": 3.16
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 273.522,
        "saikou": 5.1,
        "heikin": 3.32,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 3.902
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 255.243,
        "saikou": 5.1,
        "heikin": 3.55,
        "boshuAvg30d": 167.3,
        "heikinAvg30d": 3.785
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 248.716,
        "saikou": 5.01,
        "heikin": 2.32,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.188
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 292.926,
        "saikou": 5.1,
        "heikin": 3.13,
        "boshuAvg30d": 164.5,
        "heikinAvg30d": 3.415
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 292.926,
        "saikou": 5.1,
        "heikin": 3.42,
        "boshuAvg30d": 164.4,
        "heikinAvg30d": 3.372
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 336.71,
        "saikou": 5.01,
        "heikin": 2.36,
        "boshuAvg30d": 164.5,
        "heikinAvg30d": 2.659
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 321.022,
        "saikou": 5.01,
        "heikin": 2.48,
        "boshuAvg30d": 164.5,
        "heikinAvg30d": 2.694
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 303.237,
        "saikou": 5.1,
        "heikin": 2.48,
        "boshuAvg30d": 164.5,
        "heikinAvg30d": 2.517
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 299.275,
        "saikou": 5.1,
        "heikin": 2.41,
        "boshuAvg30d": 164.5,
        "heikinAvg30d": 2.329
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 321.132,
        "saikou": 5,
        "heikin": 2.35,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 2.255
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 315.037,
        "saikou": 5,
        "heikin": 2.38,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 2.458
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 315.037,
        "saikou": 4.59,
        "heikin": 2.55,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 2.504
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 313.29,
        "saikou": 2.98,
        "heikin": 2,
        "boshuAvg30d": 164.5,
        "heikinAvg30d": 2.352
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 325.26,
        "saikou": 2.73,
        "heikin": 1.9,
        "boshuAvg30d": 163.4,
        "heikinAvg30d": 2.306
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 301.583,
        "saikou": 3.54,
        "heikin": 1.82,
        "boshuAvg30d": 160.4,
        "heikinAvg30d": 2.17
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 61.492,
        "saikou": 0.79,
        "heikin": 0.66,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.685
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.911
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 3.46
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.494
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 59.9,
        "heikinAvg30d": 4.189
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 8.45,
        "heikin": 1.6,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.011
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 8.45,
        "heikin": 2.71,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 5.819
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 3.59,
        "heikin": 3.59,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.854
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 30.04,
        "saikou": 3.88,
        "heikin": 3.59,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.147
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 4.96,
        "heikin": 4.77,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 5.006
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 46.578,
        "saikou": 3.88,
        "heikin": 3.72,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.543
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 48.84,
        "saikou": 2.56,
        "heikin": 2.41,
        "boshuAvg30d": 60.9,
        "heikinAvg30d": 4.681
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 63.898,
        "saikou": 2.56,
        "heikin": 2.41,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 5.551
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 63.898,
        "saikou": 4.85,
        "heikin": 2.77,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 5.445
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 63.898,
        "saikou": 7,
        "heikin": 3.21,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 5.903
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 63.898,
        "saikou": 0.49,
        "heikin": 0.45,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.311
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 60.14,
        "saikou": 9.99,
        "heikin": 3.98,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 6.642
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 6.1,
        "boshuAvg30d": 67.9,
        "heikinAvg30d": 5.541
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 5.08,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.458
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.94,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.567
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.2
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.962
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.524
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.94,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.182
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.85,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 4.5
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.94,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 5.574
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.366
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 6.56
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.162
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 0.97,
        "boshuAvg30d": 68.9,
        "heikinAvg30d": 7.39
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 63.898,
        "saikou": 4.92,
        "heikin": 4.8,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 7.566
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 9.99,
        "heikin": 3.49,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.771
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 2.79,
        "heikin": 2.67,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.389
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 63.898,
        "saikou": 1.72,
        "heikin": 1.6,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.812
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 7.157
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.999
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 1.08,
        "heikin": 1.08,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.151
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 1.08,
        "heikin": 1.08,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.493
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 28.898,
        "saikou": 9.3,
        "heikin": 3.35,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.101
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 28.898,
        "saikou": 9.4,
        "heikin": 2.61,
        "boshuAvg30d": 69.9,
        "heikinAvg30d": 6.383
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 34.806,
        "saikou": 9.9,
        "heikin": 7.02,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.012
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 9.9,
        "heikin": 3.13,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 6.08
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 8.4,
        "heikin": 3.15,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 5.462
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 9.65,
        "heikin": 1.49,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 4.957
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 63.898,
        "saikou": 0.44,
        "heikin": 0.42,
        "boshuAvg30d": 66.9,
        "heikinAvg30d": 6.212
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 63.898,
        "saikou": 0.44,
        "heikin": 0.42,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 6.056
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 63.898,
        "saikou": 0.44,
        "heikin": 0.42,
        "boshuAvg30d": 65.9,
        "heikinAvg30d": 6.056
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 63.898,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 64.9,
        "heikinAvg30d": 4.3
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 107.5,
        "saikou": 6.28,
        "heikin": 3.37,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 3.629
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 109.487,
        "saikou": 2.82,
        "heikin": 1.88,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 2.692
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 105.529,
        "saikou": 3.06,
        "heikin": 1.98,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 2.582
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 101.625,
        "saikou": 3.16,
        "heikin": 2.06,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 2.587
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 105.511,
        "saikou": 2.5,
        "heikin": 1.57,
        "boshuAvg30d": 255.0,
        "heikinAvg30d": 3.088
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 105.511,
        "saikou": 8.5,
        "heikin": 3.14,
        "boshuAvg30d": 255.0,
        "heikinAvg30d": 3.502
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 3.66,
        "boshuAvg30d": 255.0,
        "heikinAvg30d": 3.987
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 117.386,
        "saikou": 6.9,
        "heikin": 2.9,
        "boshuAvg30d": 255.0,
        "heikinAvg30d": 4.248
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 117.386,
        "saikou": 3.91,
        "heikin": 2.7,
        "boshuAvg30d": 255.9,
        "heikinAvg30d": 3.983
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 117.386,
        "saikou": 4.5,
        "heikin": 2.85,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 3.471
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 113.5,
        "saikou": 4.2,
        "heikin": 2.61,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 3.527
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 117.386,
        "saikou": 4.16,
        "heikin": 2.43,
        "boshuAvg30d": 256.0,
        "heikinAvg30d": 3.519
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 117.386,
        "saikou": 1.5,
        "heikin": 1.31,
        "boshuAvg30d": 266.0,
        "heikinAvg30d": 3.736
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 3.06,
        "boshuAvg30d": 270.0,
        "heikinAvg30d": 4.011
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 3.79,
        "boshuAvg30d": 274.9,
        "heikinAvg30d": 4.811
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 117.386,
        "saikou": 4.56,
        "heikin": 2.76,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 4.957
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 4.94,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 4.913
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 5.26,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 5.381
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 137,
        "saikou": 9.99,
        "heikin": 5.06,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 5.623
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 157.296,
        "saikou": 9.99,
        "heikin": 4.52,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 5.529
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 155.211,
        "saikou": 9.99,
        "heikin": 4.58,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 5.434
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 158.96,
        "saikou": 8.5,
        "heikin": 4.21,
        "boshuAvg30d": 278.0,
        "heikinAvg30d": 5.097
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 160.945,
        "saikou": 8.78,
        "heikin": 4.3,
        "boshuAvg30d": 276.1,
        "heikinAvg30d": 4.995
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 160.945,
        "saikou": 8.73,
        "heikin": 3.97,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 4.682
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 158.947,
        "saikou": 9.48,
        "heikin": 3.57,
        "boshuAvg30d": 275.1,
        "heikinAvg30d": 4.215
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 160.945,
        "saikou": 9.49,
        "heikin": 4.13,
        "boshuAvg30d": 275.1,
        "heikinAvg30d": 4.306
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 160.945,
        "saikou": 9.99,
        "heikin": 4.66,
        "boshuAvg30d": 275.1,
        "heikinAvg30d": 5.121
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 180.553,
        "saikou": 9.99,
        "heikin": 4.2,
        "boshuAvg30d": 275.1,
        "heikinAvg30d": 5.632
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 200.167,
        "saikou": 9.99,
        "heikin": 3.82,
        "boshuAvg30d": 275.1,
        "heikinAvg30d": 6.276
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 200.167,
        "saikou": 9.99,
        "heikin": 3.82,
        "boshuAvg30d": 275.1,
        "heikinAvg30d": 6.148
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 198.484,
        "saikou": 9.42,
        "heikin": 3.47,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 5.897
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 186.681,
        "saikou": 8.94,
        "heikin": 3.66,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 6.258
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 136.998,
        "saikou": 3.02,
        "heikin": 1.9,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 5.633
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 117.386,
        "saikou": 3.02,
        "heikin": 2.5,
        "boshuAvg30d": 275.0,
        "heikinAvg30d": 5.266
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 117.386,
        "saikou": 6.07,
        "heikin": 3.5,
        "boshuAvg30d": 274.9,
        "heikinAvg30d": 5.576
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 117.386,
        "saikou": 5.8,
        "heikin": 2.74,
        "boshuAvg30d": 273.9,
        "heikinAvg30d": 5.693
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 135.038,
        "saikou": 7.49,
        "heikin": 3.29,
        "boshuAvg30d": 272.1,
        "heikinAvg30d": 5.655
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 115.426,
        "saikou": 7.74,
        "heikin": 4.27,
        "boshuAvg30d": 272.1,
        "heikinAvg30d": 5.713
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 5.57,
        "boshuAvg30d": 272.1,
        "heikinAvg30d": 5.647
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 5.51,
        "boshuAvg30d": 271.1,
        "heikinAvg30d": 4.945
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 115.401,
        "saikou": 8.5,
        "heikin": 5.51,
        "boshuAvg30d": 270.3,
        "heikinAvg30d": 5.221
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 115.401,
        "saikou": 8.5,
        "heikin": 4.18,
        "boshuAvg30d": 271.1,
        "heikinAvg30d": 4.976
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 4.41,
        "boshuAvg30d": 271.1,
        "heikinAvg30d": 4.713
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 8.5,
        "heikin": 4.05,
        "boshuAvg30d": 271.1,
        "heikinAvg30d": 4.65
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 117.386,
        "saikou": 4.92,
        "heikin": 2.21,
        "boshuAvg30d": 271.1,
        "heikinAvg30d": 4.653
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 115.703,
        "saikou": 2.8,
        "heikin": 1.7,
        "boshuAvg30d": 269.1,
        "heikinAvg30d": 4.642
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 152.818,
        "saikou": 1.3,
        "heikin": 0.91,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 4.398
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 111.913,
        "saikou": 4.15,
        "heikin": 1.41,
        "boshuAvg30d": 265.9,
        "heikinAvg30d": 3.767
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 118,
        "ouatsu": 174.839,
        "saikou": 2.29,
        "heikin": 1.62,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 2.333
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 118,
        "ouatsu": 174.839,
        "saikou": 2.29,
        "heikin": 1.44,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 2.251
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 118,
        "ouatsu": 176.459,
        "saikou": 2.29,
        "heikin": 1.34,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 2.246
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 118,
        "ouatsu": 178.449,
        "saikou": 2.29,
        "heikin": 1.43,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 2.011
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 118,
        "ouatsu": 178.449,
        "saikou": 2.29,
        "heikin": 1.36,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 2.054
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 118,
        "ouatsu": 178.449,
        "saikou": 2.1,
        "heikin": 1.76,
        "boshuAvg30d": 111.7,
        "heikinAvg30d": 2.245
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 197.301,
        "saikou": 3.3,
        "heikin": 2.54,
        "boshuAvg30d": 111.8,
        "heikinAvg30d": 2.559
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 197.301,
        "saikou": 4.63,
        "heikin": 3.61,
        "boshuAvg30d": 112.7,
        "heikinAvg30d": 3.146
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 197.301,
        "saikou": 4.63,
        "heikin": 3.61,
        "boshuAvg30d": 112.7,
        "heikinAvg30d": 2.843
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 197.301,
        "saikou": 6.02,
        "heikin": 4.6,
        "boshuAvg30d": 112.7,
        "heikinAvg30d": 2.967
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 197.301,
        "saikou": 4.63,
        "heikin": 3.61,
        "boshuAvg30d": 112.7,
        "heikinAvg30d": 3.311
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 197.301,
        "saikou": 3.3,
        "heikin": 2.56,
        "boshuAvg30d": 112.7,
        "heikinAvg30d": 3.285
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 121,
        "ouatsu": 194.431,
        "saikou": 3.3,
        "heikin": 2.38,
        "boshuAvg30d": 114.7,
        "heikinAvg30d": 3.425
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 122,
        "ouatsu": 194.431,
        "saikou": 3.56,
        "heikin": 2.4,
        "boshuAvg30d": 115.7,
        "heikinAvg30d": 3.939
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 123,
        "ouatsu": 196.231,
        "saikou": 4.02,
        "heikin": 2.9,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 4.051
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 124,
        "ouatsu": 196.231,
        "saikou": 4.87,
        "heikin": 1.72,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 3.498
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 124,
        "ouatsu": 196.231,
        "saikou": 4.48,
        "heikin": 2.78,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 3.645
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 124,
        "ouatsu": 196.231,
        "saikou": 1.6,
        "heikin": 1.3,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 2.832
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 127,
        "ouatsu": 196.231,
        "saikou": 2.09,
        "heikin": 1.23,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 2.77
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 128,
        "ouatsu": 196.231,
        "saikou": 2.18,
        "heikin": 0.97,
        "boshuAvg30d": 120.8,
        "heikinAvg30d": 2.576
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 129,
        "ouatsu": 196.231,
        "saikou": 3.24,
        "heikin": 1.33,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 2.687
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 130,
        "ouatsu": 172.365,
        "saikou": 1.56,
        "heikin": 0.57,
        "boshuAvg30d": 122.8,
        "heikinAvg30d": 2.562
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 130,
        "ouatsu": 170.565,
        "saikou": 2.29,
        "heikin": 1.02,
        "boshuAvg30d": 122.8,
        "heikinAvg30d": 2.578
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 130,
        "ouatsu": 158.615,
        "saikou": 1.56,
        "heikin": 0.57,
        "boshuAvg30d": 122.8,
        "heikinAvg30d": 2.33
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 128,
        "ouatsu": 158.615,
        "saikou": 1.56,
        "heikin": 0.58,
        "boshuAvg30d": 119.9,
        "heikinAvg30d": 2.219
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 128,
        "ouatsu": 158.615,
        "saikou": 1.56,
        "heikin": 0.59,
        "boshuAvg30d": 119.9,
        "heikinAvg30d": 2.295
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 128,
        "ouatsu": 170.565,
        "saikou": 1.56,
        "heikin": 0.75,
        "boshuAvg30d": 119.9,
        "heikinAvg30d": 2.388
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 128,
        "ouatsu": 170.565,
        "saikou": 1.56,
        "heikin": 0.72,
        "boshuAvg30d": 119.9,
        "heikinAvg30d": 2.5
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 127,
        "ouatsu": 160.415,
        "saikou": 1.56,
        "heikin": 0.58,
        "boshuAvg30d": 119.8,
        "heikinAvg30d": 2.498
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 127,
        "ouatsu": 196.231,
        "saikou": 1.6,
        "heikin": 1.16,
        "boshuAvg30d": 118.9,
        "heikinAvg30d": 2.797
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 126,
        "ouatsu": 196.231,
        "saikou": 3.3,
        "heikin": 1.45,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.339
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 126,
        "ouatsu": 196.231,
        "saikou": 2.73,
        "heikin": 1.98,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 3.674
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 126,
        "ouatsu": 196.231,
        "saikou": 3.53,
        "heikin": 2.55,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.004
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 126,
        "ouatsu": 172.365,
        "saikou": 4,
        "heikin": 2.49,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.552
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 126,
        "ouatsu": 172.365,
        "saikou": 6.48,
        "heikin": 2.12,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 5.095
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 126,
        "ouatsu": 170.565,
        "saikou": 5.95,
        "heikin": 2.12,
        "boshuAvg30d": 118.8,
        "heikinAvg30d": 4.985
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 125,
        "ouatsu": 171.445,
        "saikou": 4.92,
        "heikin": 2.22,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 5.059
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 125,
        "ouatsu": 173.245,
        "saikou": 7,
        "heikin": 2.61,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 4.613
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 125,
        "ouatsu": 173.245,
        "saikou": 3.52,
        "heikin": 2.68,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 4.356
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 125,
        "ouatsu": 175.235,
        "saikou": 2.66,
        "heikin": 2.22,
        "boshuAvg30d": 118.7,
        "heikinAvg30d": 4.169
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 125,
        "ouatsu": 199.101,
        "saikou": 4,
        "heikin": 2.08,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 4.429
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 125,
        "ouatsu": 199.101,
        "saikou": 2.29,
        "heikin": 1.77,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 4.405
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 124,
        "ouatsu": 199.101,
        "saikou": 2.29,
        "heikin": 1.73,
        "boshuAvg30d": 115.9,
        "heikinAvg30d": 3.897
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 124,
        "ouatsu": 197.301,
        "saikou": 1.79,
        "heikin": 1.27,
        "boshuAvg30d": 115.9,
        "heikinAvg30d": 3.508
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 124,
        "ouatsu": 197.301,
        "saikou": 2.29,
        "heikin": 1.53,
        "boshuAvg30d": 115.9,
        "heikinAvg30d": 3.41
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 123,
        "ouatsu": 223.16,
        "saikou": 2.29,
        "heikin": 1.42,
        "boshuAvg30d": 115.8,
        "heikinAvg30d": 3.011
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 122,
        "ouatsu": 223.16,
        "saikou": 2.29,
        "heikin": 1.43,
        "boshuAvg30d": 114.8,
        "heikinAvg30d": 3.073
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 121,
        "ouatsu": 221.54,
        "saikou": 3.88,
        "heikin": 1.13,
        "boshuAvg30d": 114.7,
        "heikinAvg30d": 2.474
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.903
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.829
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.808
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.774
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.802
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.839
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.852
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 175.783,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.822
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.871
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.54,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.876
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.9
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 187.326,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.3,
        "heikinAvg30d": 0.878
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 190.326,
        "saikou": 1.7,
        "heikin": 0.66,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 0.926
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 190.326,
        "saikou": 1.7,
        "heikin": 0.95,
        "boshuAvg30d": 43.4,
        "heikinAvg30d": 0.91
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.68,
        "boshuAvg30d": 44.3,
        "heikinAvg30d": 0.918
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.6,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 0.938
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 0.963
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 45.3,
        "heikinAvg30d": 0.826
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.74,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 0.863
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.83,
        "boshuAvg30d": 48.3,
        "heikinAvg30d": 0.849
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 165.343,
        "saikou": 1.6,
        "heikin": 1.03,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 0.826
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 162.343,
        "saikou": 1.6,
        "heikin": 1.11,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.88
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 162.326,
        "saikou": 1.6,
        "heikin": 1.14,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.925
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 161.326,
        "saikou": 1.6,
        "heikin": 1.12,
        "boshuAvg30d": 49.3,
        "heikinAvg30d": 0.925
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 162.326,
        "saikou": 1.6,
        "heikin": 1.1,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 0.932
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 162.326,
        "saikou": 1.6,
        "heikin": 1.07,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 0.939
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 165.326,
        "saikou": 1.6,
        "heikin": 1.13,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 0.894
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 170.326,
        "saikou": 1.6,
        "heikin": 1.1,
        "boshuAvg30d": 47.4,
        "heikinAvg30d": 0.847
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 175.326,
        "saikou": 1.6,
        "heikin": 0.94,
        "boshuAvg30d": 47.3,
        "heikinAvg30d": 0.83
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 183.326,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 46.4,
        "heikinAvg30d": 0.848
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.78,
        "boshuAvg30d": 43.4,
        "heikinAvg30d": 0.933
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.78,
        "boshuAvg30d": 43.4,
        "heikinAvg30d": 0.928
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 43.4,
        "heikinAvg30d": 0.948
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.67,
        "boshuAvg30d": 43.3,
        "heikinAvg30d": 0.864
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 156.326,
        "saikou": 3.83,
        "heikin": 0.73,
        "boshuAvg30d": 42.4,
        "heikinAvg30d": 0.915
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 156.326,
        "saikou": 3.36,
        "heikin": 0.78,
        "boshuAvg30d": 42.3,
        "heikinAvg30d": 0.85
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.934
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.6,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.921
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.918
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 156.326,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.962
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.948
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 154.343,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.965
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.57,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.974
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.962
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.946
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.941
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.52,
        "boshuAvg30d": 41.3,
        "heikinAvg30d": 0.963
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 190.326,
        "saikou": 1.6,
        "heikin": 0.82,
        "boshuAvg30d": 40.4,
        "heikinAvg30d": 0.904
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 170.133,
        "saikou": 7.31,
        "heikin": 4.41,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 3.998
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 205.057,
        "saikou": 7.35,
        "heikin": 4.95,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 3.991
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 204.957,
        "saikou": 7.32,
        "heikin": 4.9,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 3.752
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 206.961,
        "saikou": 7.17,
        "heikin": 4.83,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 3.723
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 208.861,
        "saikou": 7.27,
        "heikin": 4.88,
        "boshuAvg30d": 166.3,
        "heikinAvg30d": 3.502
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 210.847,
        "saikou": 7.47,
        "heikin": 4.99,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.765
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 229.835,
        "saikou": 7.5,
        "heikin": 4.85,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 3.614
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 272.093,
        "saikou": 7.58,
        "heikin": 5.01,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 3.714
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 281.111,
        "saikou": 7.67,
        "heikin": 5.19,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 3.764
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 279.113,
        "saikou": 7.74,
        "heikin": 6.03,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 4.036
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 281.111,
        "saikou": 7.81,
        "heikin": 6.26,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 4.198
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 233.111,
        "saikou": 7.74,
        "heikin": 5.16,
        "boshuAvg30d": 167.2,
        "heikinAvg30d": 4.453
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 227.911,
        "saikou": 7.74,
        "heikin": 5.2,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 4.597
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 227.911,
        "saikou": 8.01,
        "heikin": 5.61,
        "boshuAvg30d": 171.2,
        "heikinAvg30d": 5.021
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 229.735,
        "saikou": 7.92,
        "heikin": 5.35,
        "boshuAvg30d": 172.2,
        "heikinAvg30d": 4.225
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 229.735,
        "saikou": 7.54,
        "heikin": 5.08,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 3.812
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 229.735,
        "saikou": 6.7,
        "heikin": 4.53,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 3.95
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 279.735,
        "saikou": 6.5,
        "heikin": 4.4,
        "boshuAvg30d": 173.2,
        "heikinAvg30d": 3.584
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 232.835,
        "saikou": 2.49,
        "heikin": 1.63,
        "boshuAvg30d": 176.3,
        "heikinAvg30d": 3.607
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 239.183,
        "saikou": 2.66,
        "heikin": 1.56,
        "boshuAvg30d": 177.3,
        "heikinAvg30d": 3.458
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 264.184,
        "saikou": 6.99,
        "heikin": 1.84,
        "boshuAvg30d": 178.3,
        "heikinAvg30d": 3.583
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 258.981,
        "saikou": 3.12,
        "heikin": 1.61,
        "boshuAvg30d": 179.3,
        "heikinAvg30d": 3.267
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 258.851,
        "saikou": 4.93,
        "heikin": 1.72,
        "boshuAvg30d": 179.3,
        "heikinAvg30d": 2.691
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 239.009,
        "saikou": 1.95,
        "heikin": 1.32,
        "boshuAvg30d": 179.3,
        "heikinAvg30d": 2.416
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 231.305,
        "saikou": 1.69,
        "heikin": 1.2,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 2.24
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 231.293,
        "saikou": 1.57,
        "heikin": 1.36,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 2.338
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 262.045,
        "saikou": 2.2,
        "heikin": 1.95,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 2.78
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 264.021,
        "saikou": 2.39,
        "heikin": 2.13,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 3.522
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 280.971,
        "saikou": 1.74,
        "heikin": 1.31,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 4.034
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 316.475,
        "saikou": 2.49,
        "heikin": 1.75,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 4.922
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 274.509,
        "saikou": 7,
        "heikin": 4.92,
        "boshuAvg30d": 172.3,
        "heikinAvg30d": 4.602
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 282.509,
        "saikou": 7.3,
        "heikin": 5.27,
        "boshuAvg30d": 172.3,
        "heikinAvg30d": 5.383
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 284.409,
        "saikou": 7.85,
        "heikin": 5.54,
        "boshuAvg30d": 172.3,
        "heikinAvg30d": 6.003
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 255.741,
        "saikou": 7.85,
        "heikin": 6.07,
        "boshuAvg30d": 171.3,
        "heikinAvg30d": 6.443
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 198.601,
        "saikou": 7.58,
        "heikin": 6.2,
        "boshuAvg30d": 171.3,
        "heikinAvg30d": 6.607
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 254.877,
        "saikou": 7.64,
        "heikin": 5.64,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 6.688
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 223.014,
        "saikou": 7.79,
        "heikin": 6.06,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 6.709
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 253.304,
        "saikou": 8.06,
        "heikin": 6.04,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 6.271
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 254.906,
        "saikou": 8.35,
        "heikin": 6.35,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 6.252
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 256.895,
        "saikou": 8.19,
        "heikin": 6.21,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 6.161
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 269.328,
        "saikou": 8.38,
        "heikin": 5.64,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 5.744
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 274.752,
        "saikou": 8.01,
        "heikin": 5.65,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 5.863
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 273.646,
        "saikou": 8.01,
        "heikin": 5.28,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 5.775
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 222.16,
        "saikou": 7.67,
        "heikin": 5.39,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 5.43
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 217.809,
        "saikou": 7.72,
        "heikin": 5.2,
        "boshuAvg30d": 170.3,
        "heikinAvg30d": 5.072
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 227.325,
        "saikou": 7.45,
        "heikin": 5.05,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 4.898
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 218.175,
        "saikou": 7.3,
        "heikin": 4.91,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 4.688
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 218.175,
        "saikou": 5.39,
        "heikin": 3.72,
        "boshuAvg30d": 169.3,
        "heikinAvg30d": 4.116
      }
    ]
  }
};
