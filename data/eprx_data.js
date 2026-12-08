// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/09〜2026/12/08）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-09",
  "fetchedAt": "2026-12-08",
  "avgWindowLabel": "過去30日平均（2026/11/09〜2026/12/08）",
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
      "boshu": 1028,
      "ouatsu": 1567.495,
      "saikou": 9.7,
      "heikin": 2.72,
      "boshuAvg30d": 1130.0,
      "heikinAvg30d": 2.253
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 1028,
      "ouatsu": 1596.02,
      "saikou": 9.91,
      "heikin": 2.97,
      "boshuAvg30d": 1130.0,
      "heikinAvg30d": 2.185
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 1028,
      "ouatsu": 1320.246,
      "saikou": 9.99,
      "heikin": 2.47,
      "boshuAvg30d": 1130.0,
      "heikinAvg30d": 2.153
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 1027,
      "ouatsu": 1512.457,
      "saikou": 9.99,
      "heikin": 2.35,
      "boshuAvg30d": 1129.0,
      "heikinAvg30d": 2.135
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 1022,
      "ouatsu": 1643.512,
      "saikou": 9.91,
      "heikin": 2.79,
      "boshuAvg30d": 1123.2,
      "heikinAvg30d": 2.171
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 1022,
      "ouatsu": 1522.666,
      "saikou": 9.99,
      "heikin": 3.02,
      "boshuAvg30d": 1123.2,
      "heikinAvg30d": 2.282
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1018,
      "ouatsu": 1684.861,
      "saikou": 9.91,
      "heikin": 3.22,
      "boshuAvg30d": 1131.4,
      "heikinAvg30d": 2.345
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1020,
      "ouatsu": 1659.664,
      "saikou": 9.8,
      "heikin": 3.04,
      "boshuAvg30d": 1134.9,
      "heikinAvg30d": 2.453
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1021,
      "ouatsu": 1720.306,
      "saikou": 9.91,
      "heikin": 3.36,
      "boshuAvg30d": 1135.2,
      "heikinAvg30d": 2.435
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1023,
      "ouatsu": 1694.217,
      "saikou": 9.8,
      "heikin": 3.33,
      "boshuAvg30d": 1137.2,
      "heikinAvg30d": 2.431
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1023,
      "ouatsu": 1756.875,
      "saikou": 9.91,
      "heikin": 3.7,
      "boshuAvg30d": 1137.2,
      "heikinAvg30d": 2.499
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1023,
      "ouatsu": 1788.64,
      "saikou": 9.91,
      "heikin": 3.57,
      "boshuAvg30d": 1137.2,
      "heikinAvg30d": 2.537
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1084,
      "ouatsu": 1775.534,
      "saikou": 9.8,
      "heikin": 3.17,
      "boshuAvg30d": 1196.7,
      "heikinAvg30d": 2.746
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1107,
      "ouatsu": 1706.341,
      "saikou": 9.8,
      "heikin": 3.26,
      "boshuAvg30d": 1221.2,
      "heikinAvg30d": 3.082
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1127,
      "ouatsu": 1755.993,
      "saikou": 9.91,
      "heikin": 3.67,
      "boshuAvg30d": 1240.4,
      "heikinAvg30d": 3.189
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1141,
      "ouatsu": 1768.268,
      "saikou": 9.8,
      "heikin": 3.21,
      "boshuAvg30d": 1255.2,
      "heikinAvg30d": 3.089
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1141,
      "ouatsu": 1809.614,
      "saikou": 9.91,
      "heikin": 3.11,
      "boshuAvg30d": 1255.2,
      "heikinAvg30d": 3.034
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1141,
      "ouatsu": 1851.846,
      "saikou": 10,
      "heikin": 3.32,
      "boshuAvg30d": 1255.2,
      "heikinAvg30d": 3.012
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1070,
      "ouatsu": 1788.692,
      "saikou": 9.91,
      "heikin": 3.45,
      "boshuAvg30d": 1201.4,
      "heikinAvg30d": 2.942
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1075,
      "ouatsu": 1645.197,
      "saikou": 10,
      "heikin": 3.77,
      "boshuAvg30d": 1206.4,
      "heikinAvg30d": 2.979
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1081,
      "ouatsu": 1560.65,
      "saikou": 10,
      "heikin": 3.72,
      "boshuAvg30d": 1208.0,
      "heikinAvg30d": 3.063
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1082,
      "ouatsu": 1548.224,
      "saikou": 10,
      "heikin": 3.56,
      "boshuAvg30d": 1211.2,
      "heikinAvg30d": 3.014
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1078,
      "ouatsu": 1532.592,
      "saikou": 9.8,
      "heikin": 3.19,
      "boshuAvg30d": 1205.4,
      "heikinAvg30d": 2.98
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1078,
      "ouatsu": 1595.746,
      "saikou": 9.91,
      "heikin": 3.34,
      "boshuAvg30d": 1205.4,
      "heikinAvg30d": 3.001
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1067,
      "ouatsu": 1642.457,
      "saikou": 10,
      "heikin": 2.91,
      "boshuAvg30d": 1191.4,
      "heikinAvg30d": 2.721
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1067,
      "ouatsu": 1720.577,
      "saikou": 10,
      "heikin": 3.22,
      "boshuAvg30d": 1191.4,
      "heikinAvg30d": 2.796
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1067,
      "ouatsu": 1631.726,
      "saikou": 10,
      "heikin": 3.4,
      "boshuAvg30d": 1191.4,
      "heikinAvg30d": 2.811
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1061,
      "ouatsu": 1563.863,
      "saikou": 10,
      "heikin": 4.36,
      "boshuAvg30d": 1186.9,
      "heikinAvg30d": 2.95
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1060,
      "ouatsu": 1495.459,
      "saikou": 10,
      "heikin": 4.15,
      "boshuAvg30d": 1185.9,
      "heikinAvg30d": 3.027
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1056,
      "ouatsu": 1617.241,
      "saikou": 10,
      "heikin": 4.1,
      "boshuAvg30d": 1180.4,
      "heikinAvg30d": 3.152
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1127,
      "ouatsu": 1641.336,
      "saikou": 10,
      "heikin": 4.16,
      "boshuAvg30d": 1234.6,
      "heikinAvg30d": 3.172
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1128,
      "ouatsu": 1698.282,
      "saikou": 10,
      "heikin": 3.63,
      "boshuAvg30d": 1234.8,
      "heikinAvg30d": 3.406
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1129,
      "ouatsu": 1748.525,
      "saikou": 10,
      "heikin": 3.51,
      "boshuAvg30d": 1235.1,
      "heikinAvg30d": 3.569
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1125,
      "ouatsu": 1663.634,
      "saikou": 10,
      "heikin": 3.83,
      "boshuAvg30d": 1232.6,
      "heikinAvg30d": 3.638
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1123,
      "ouatsu": 1626.503,
      "saikou": 10,
      "heikin": 3.73,
      "boshuAvg30d": 1230.6,
      "heikinAvg30d": 3.718
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1118,
      "ouatsu": 1646.425,
      "saikou": 10,
      "heikin": 3.7,
      "boshuAvg30d": 1221.7,
      "heikinAvg30d": 3.634
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1114,
      "ouatsu": 1599.603,
      "saikou": 10,
      "heikin": 3.89,
      "boshuAvg30d": 1217.7,
      "heikinAvg30d": 3.531
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1113,
      "ouatsu": 1558.28,
      "saikou": 10,
      "heikin": 3.87,
      "boshuAvg30d": 1217.4,
      "heikinAvg30d": 3.368
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1114,
      "ouatsu": 1706.135,
      "saikou": 10,
      "heikin": 3.94,
      "boshuAvg30d": 1217.7,
      "heikinAvg30d": 3.26
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1111,
      "ouatsu": 1691.693,
      "saikou": 10,
      "heikin": 3.64,
      "boshuAvg30d": 1215.4,
      "heikinAvg30d": 3.163
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1108,
      "ouatsu": 1863.461,
      "saikou": 9.91,
      "heikin": 3.85,
      "boshuAvg30d": 1209.5,
      "heikinAvg30d": 3.12
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1107,
      "ouatsu": 1796.714,
      "saikou": 9.7,
      "heikin": 3.33,
      "boshuAvg30d": 1209.2,
      "heikinAvg30d": 3.099
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1017,
      "ouatsu": 1944.948,
      "saikou": 9.8,
      "heikin": 3.28,
      "boshuAvg30d": 1122.8,
      "heikinAvg30d": 2.982
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1018,
      "ouatsu": 1857.375,
      "saikou": 9.8,
      "heikin": 3.34,
      "boshuAvg30d": 1125.3,
      "heikinAvg30d": 2.93
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1018,
      "ouatsu": 1836.154,
      "saikou": 9.8,
      "heikin": 3.49,
      "boshuAvg30d": 1124.6,
      "heikinAvg30d": 2.905
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1009,
      "ouatsu": 1894.471,
      "saikou": 9.8,
      "heikin": 3.22,
      "boshuAvg30d": 1117.0,
      "heikinAvg30d": 2.827
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 999,
      "ouatsu": 1697.677,
      "saikou": 9.8,
      "heikin": 3.35,
      "boshuAvg30d": 1108.5,
      "heikinAvg30d": 2.787
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 991,
      "ouatsu": 1647.099,
      "saikou": 9.8,
      "heikin": 3.06,
      "boshuAvg30d": 1100.5,
      "heikinAvg30d": 2.563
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
        "saikou": 9.7,
        "heikin": 8.09,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 3.752
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 73.068,
        "saikou": 9.91,
        "heikin": 9.31,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 4.058
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 8.52,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 3.9
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 8.52,
        "boshuAvg30d": 49.2,
        "heikinAvg30d": 4.254
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 78.058,
        "saikou": 9.91,
        "heikin": 9.25,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 4.57
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 35.808,
        "saikou": 9.8,
        "heikin": 8.96,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 4.412
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 79.258,
        "saikou": 9.91,
        "heikin": 9.6,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 4.911
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 35.108,
        "saikou": 9.8,
        "heikin": 8.59,
        "boshuAvg30d": 48.2,
        "heikinAvg30d": 5.47
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 77.358,
        "saikou": 9.91,
        "heikin": 9.36,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 5.781
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 35.108,
        "saikou": 9.8,
        "heikin": 9.22,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 5.593
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 79.258,
        "saikou": 9.91,
        "heikin": 9.61,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 5.603
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 79.258,
        "saikou": 9.91,
        "heikin": 9.31,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 5.151
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 34.008,
        "saikou": 9.8,
        "heikin": 8.83,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 5.367
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 34.008,
        "saikou": 9.8,
        "heikin": 8.48,
        "boshuAvg30d": 50.2,
        "heikinAvg30d": 5.655
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 65.208,
        "saikou": 9.91,
        "heikin": 9.36,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.882
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 32.108,
        "saikou": 9.8,
        "heikin": 9.42,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 6.03
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 64.008,
        "saikou": 9.91,
        "heikin": 9.3,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.767
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 9.38,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.048
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 81.108,
        "saikou": 9.91,
        "heikin": 9.49,
        "boshuAvg30d": 51.2,
        "heikinAvg30d": 5.107
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 81.108,
        "saikou": 9.91,
        "heikin": 9.75,
        "boshuAvg30d": 52.2,
        "heikinAvg30d": 4.572
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 9.5,
        "boshuAvg30d": 52.2,
        "heikinAvg30d": 4.66
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 81.108,
        "saikou": 9.91,
        "heikin": 9.49,
        "boshuAvg30d": 53.2,
        "heikinAvg30d": 4.738
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 30.908,
        "saikou": 9.8,
        "heikin": 9.49,
        "boshuAvg30d": 53.2,
        "heikinAvg30d": 4.966
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 81.108,
        "saikou": 9.91,
        "heikin": 9.74,
        "boshuAvg30d": 53.2,
        "heikinAvg30d": 5.105
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 7.68,
        "boshuAvg30d": 52.5,
        "heikinAvg30d": 3.868
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 73.068,
        "saikou": 9.91,
        "heikin": 9.25,
        "boshuAvg30d": 52.5,
        "heikinAvg30d": 4.182
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 9.5,
        "boshuAvg30d": 52.5,
        "heikinAvg30d": 4.608
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 75.058,
        "saikou": 9.91,
        "heikin": 9.63,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 5.384
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 8.87,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 4.758
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 32.808,
        "saikou": 9.8,
        "heikin": 8.82,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 4.742
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 73.408,
        "saikou": 9.91,
        "heikin": 9.75,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.037
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 35.808,
        "saikou": 9.8,
        "heikin": 9.53,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.62
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 78.308,
        "saikou": 9.91,
        "heikin": 9.74,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.361
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 78.308,
        "saikou": 9.91,
        "heikin": 9.74,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.349
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 35.808,
        "saikou": 9.8,
        "heikin": 9.3,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.988
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 78.308,
        "saikou": 9.91,
        "heikin": 9.74,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.068
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 33.818,
        "saikou": 9.8,
        "heikin": 9.52,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.302
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 33.818,
        "saikou": 9.8,
        "heikin": 9.52,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.765
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 80.218,
        "saikou": 9.91,
        "heikin": 9.75,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.742
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 33.818,
        "saikou": 9.8,
        "heikin": 9.34,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.4
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 77.15,
        "saikou": 9.91,
        "heikin": 7.93,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.286
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 30.818,
        "saikou": 9.7,
        "heikin": 9.35,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.127
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 29.968,
        "saikou": 9.8,
        "heikin": 9.5,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.467
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 29.968,
        "saikou": 9.8,
        "heikin": 9.18,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 5.883
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 29.968,
        "saikou": 9.8,
        "heikin": 8.35,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.818
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 29.968,
        "saikou": 9.8,
        "heikin": 8.46,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 5.633
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 29.968,
        "saikou": 9.8,
        "heikin": 8.49,
        "boshuAvg30d": 50.5,
        "heikinAvg30d": 5.556
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 29.968,
        "saikou": 9.8,
        "heikin": 8.63,
        "boshuAvg30d": 51.5,
        "heikinAvg30d": 5.107
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 120,
        "ouatsu": 81.01,
        "saikou": 7.92,
        "heikin": 4.43,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 4.585
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 120,
        "ouatsu": 68.44,
        "saikou": 8.05,
        "heikin": 6.09,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 4.781
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 120,
        "ouatsu": 68.44,
        "saikou": 7.31,
        "heikin": 5.51,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 5.06
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 120,
        "ouatsu": 70.4,
        "saikou": 7.34,
        "heikin": 7.34,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 4.869
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 119,
        "ouatsu": 79.205,
        "saikou": 7.92,
        "heikin": 4.77,
        "boshuAvg30d": 111.2,
        "heikinAvg30d": 4.659
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 120,
        "ouatsu": 70.335,
        "saikou": 7.92,
        "heikin": 6.7,
        "boshuAvg30d": 111.5,
        "heikinAvg30d": 4.449
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 80.9,
        "saikou": 7.63,
        "heikin": 5.29,
        "boshuAvg30d": 121.9,
        "heikinAvg30d": 4.177
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 82.4,
        "saikou": 8.04,
        "heikin": 5.62,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 3.781
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 97.068,
        "saikou": 8.03,
        "heikin": 4.43,
        "boshuAvg30d": 121.9,
        "heikinAvg30d": 3.929
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 84.468,
        "saikou": 7.92,
        "heikin": 7.01,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 3.975
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 110.398,
        "saikou": 7.73,
        "heikin": 4.94,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 3.891
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 84.848,
        "saikou": 7.55,
        "heikin": 5.25,
        "boshuAvg30d": 122.7,
        "heikinAvg30d": 3.735
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 98.968,
        "saikou": 7.28,
        "heikin": 6.39,
        "boshuAvg30d": 129.7,
        "heikinAvg30d": 3.868
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 133.468,
        "saikou": 6.83,
        "heikin": 4.67,
        "boshuAvg30d": 132.7,
        "heikinAvg30d": 3.824
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 124.964,
        "saikou": 6.5,
        "heikin": 4.59,
        "boshuAvg30d": 136.4,
        "heikinAvg30d": 4.298
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 123.159,
        "saikou": 5.69,
        "heikin": 3.95,
        "boshuAvg30d": 138.4,
        "heikinAvg30d": 4.463
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 124.964,
        "saikou": 5.44,
        "heikin": 3.42,
        "boshuAvg30d": 138.4,
        "heikinAvg30d": 4.6
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 120.668,
        "saikou": 4.51,
        "heikin": 2.97,
        "boshuAvg30d": 138.4,
        "heikinAvg30d": 4.776
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 55,
        "ouatsu": 124.964,
        "saikou": 5.12,
        "heikin": 3.1,
        "boshuAvg30d": 77.3,
        "heikinAvg30d": 4.444
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 56,
        "ouatsu": 114.96,
        "saikou": 4.71,
        "heikin": 3.73,
        "boshuAvg30d": 78.3,
        "heikinAvg30d": 4.593
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 58,
        "ouatsu": 111.005,
        "saikou": 4.17,
        "heikin": 3.81,
        "boshuAvg30d": 77.5,
        "heikinAvg30d": 5.039
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 59,
        "ouatsu": 81.265,
        "saikou": 4.1,
        "heikin": 3.37,
        "boshuAvg30d": 78.5,
        "heikinAvg30d": 5.129
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 60,
        "ouatsu": 74.55,
        "saikou": 4.1,
        "heikin": 3.81,
        "boshuAvg30d": 78.7,
        "heikinAvg30d": 5.309
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 60,
        "ouatsu": 72.9,
        "saikou": 4.09,
        "heikin": 3.63,
        "boshuAvg30d": 78.7,
        "heikinAvg30d": 5.237
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 56,
        "ouatsu": 70.754,
        "saikou": 4.47,
        "heikin": 3.8,
        "boshuAvg30d": 76.9,
        "heikinAvg30d": 5.711
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 56,
        "ouatsu": 82.754,
        "saikou": 6.9,
        "heikin": 4.41,
        "boshuAvg30d": 76.9,
        "heikinAvg30d": 5.353
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 56,
        "ouatsu": 94.82,
        "saikou": 3.51,
        "heikin": 3.05,
        "boshuAvg30d": 76.9,
        "heikinAvg30d": 4.809
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 55,
        "ouatsu": 105.424,
        "saikou": 10,
        "heikin": 7.07,
        "boshuAvg30d": 75.9,
        "heikinAvg30d": 4.743
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 56,
        "ouatsu": 88.863,
        "saikou": 10,
        "heikin": 7.3,
        "boshuAvg30d": 76.1,
        "heikinAvg30d": 4.64
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 54,
        "ouatsu": 118.603,
        "saikou": 10,
        "heikin": 7.3,
        "boshuAvg30d": 74.9,
        "heikinAvg30d": 3.719
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 118.603,
        "saikou": 7.39,
        "heikin": 6.08,
        "boshuAvg30d": 138.2,
        "heikinAvg30d": 3.551
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 124.596,
        "saikou": 5.87,
        "heikin": 5.28,
        "boshuAvg30d": 138.2,
        "heikinAvg30d": 3.646
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 124.596,
        "saikou": 3.57,
        "heikin": 3.19,
        "boshuAvg30d": 138.2,
        "heikinAvg30d": 3.703
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 93.356,
        "saikou": 3.57,
        "heikin": 3.19,
        "boshuAvg30d": 137.9,
        "heikinAvg30d": 3.288
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 84.656,
        "saikou": 3.43,
        "heikin": 3.1,
        "boshuAvg30d": 136.9,
        "heikinAvg30d": 3.783
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 79.51,
        "saikou": 3.19,
        "heikin": 2.61,
        "boshuAvg30d": 134.9,
        "heikinAvg30d": 3.134
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 82.624,
        "saikou": 4.47,
        "heikin": 3.05,
        "boshuAvg30d": 134.7,
        "heikinAvg30d": 2.942
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 81.124,
        "saikou": 4.41,
        "heikin": 3.04,
        "boshuAvg30d": 134.7,
        "heikinAvg30d": 2.772
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 82.624,
        "saikou": 4.22,
        "heikin": 3.24,
        "boshuAvg30d": 134.7,
        "heikinAvg30d": 2.872
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 82.624,
        "saikou": 4.93,
        "heikin": 3.13,
        "boshuAvg30d": 133.9,
        "heikinAvg30d": 2.928
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 106.609,
        "saikou": 4.66,
        "heikin": 3.26,
        "boshuAvg30d": 133.7,
        "heikinAvg30d": 3.134
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 121.009,
        "saikou": 4.67,
        "heikin": 3.2,
        "boshuAvg30d": 133.9,
        "heikinAvg30d": 3.254
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 87.064,
        "saikou": 5.49,
        "heikin": 5.15,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 2.507
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 76.394,
        "saikou": 5.48,
        "heikin": 5.48,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 2.905
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 86.968,
        "saikou": 5.88,
        "heikin": 4.83,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 3.091
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 74.398,
        "saikou": 6.48,
        "heikin": 5.08,
        "boshuAvg30d": 46.8,
        "heikinAvg30d": 3.926
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 74.398,
        "saikou": 6.58,
        "heikin": 5.4,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 4.198
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 67.483,
        "saikou": 6.9,
        "heikin": 6.4,
        "boshuAvg30d": 44.8,
        "heikinAvg30d": 5.077
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 554.706,
        "saikou": 1.63,
        "heikin": 0.78,
        "boshuAvg30d": 204.0,
        "heikinAvg30d": 1.187
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 556.395,
        "saikou": 1.72,
        "heikin": 0.99,
        "boshuAvg30d": 204.0,
        "heikinAvg30d": 1.205
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 357.987,
        "saikou": 1.3,
        "heikin": 0.83,
        "boshuAvg30d": 204.0,
        "heikinAvg30d": 1.28
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 542.366,
        "saikou": 1.08,
        "heikin": 0.34,
        "boshuAvg30d": 203.7,
        "heikinAvg30d": 1.071
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 587.691,
        "saikou": 1.08,
        "heikin": 0.5,
        "boshuAvg30d": 202.0,
        "heikinAvg30d": 1.06
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 592.499,
        "saikou": 1.14,
        "heikin": 0.56,
        "boshuAvg30d": 201.7,
        "heikinAvg30d": 1.188
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 611.283,
        "saikou": 1.2,
        "heikin": 0.63,
        "boshuAvg30d": 199.7,
        "heikinAvg30d": 1.105
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 590.018,
        "saikou": 1.2,
        "heikin": 0.57,
        "boshuAvg30d": 201.7,
        "heikinAvg30d": 1.221
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 576.705,
        "saikou": 1.08,
        "heikin": 0.49,
        "boshuAvg30d": 201.7,
        "heikinAvg30d": 1.201
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 581.345,
        "saikou": 1.09,
        "heikin": 0.53,
        "boshuAvg30d": 202.7,
        "heikinAvg30d": 1.32
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 583.446,
        "saikou": 1.17,
        "heikin": 0.5,
        "boshuAvg30d": 202.7,
        "heikinAvg30d": 1.397
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 638.937,
        "saikou": 1.33,
        "heikin": 0.64,
        "boshuAvg30d": 202.7,
        "heikinAvg30d": 1.504
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 634.041,
        "saikou": 1.82,
        "heikin": 0.62,
        "boshuAvg30d": 223.0,
        "heikinAvg30d": 1.921
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 553.113,
        "saikou": 1.64,
        "heikin": 1.11,
        "boshuAvg30d": 231.0,
        "heikinAvg30d": 2.326
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 555.969,
        "saikou": 1.4,
        "heikin": 1.09,
        "boshuAvg30d": 235.3,
        "heikinAvg30d": 2.535
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 463.475,
        "saikou": 1.69,
        "heikin": 1.13,
        "boshuAvg30d": 240.0,
        "heikinAvg30d": 2.345
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 458.896,
        "saikou": 1.01,
        "heikin": 0.73,
        "boshuAvg30d": 240.0,
        "heikinAvg30d": 1.903
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 493.471,
        "saikou": 1.38,
        "heikin": 0.88,
        "boshuAvg30d": 240.0,
        "heikinAvg30d": 2.397
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 439.393,
        "saikou": 1.34,
        "heikin": 0.71,
        "boshuAvg30d": 230.3,
        "heikinAvg30d": 2.002
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 359.875,
        "saikou": 1.26,
        "heikin": 0.94,
        "boshuAvg30d": 230.3,
        "heikinAvg30d": 1.813
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 359.278,
        "saikou": 1.28,
        "heikin": 0.94,
        "boshuAvg30d": 230.3,
        "heikinAvg30d": 1.717
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 360.937,
        "saikou": 1.3,
        "heikin": 0.99,
        "boshuAvg30d": 230.0,
        "heikinAvg30d": 1.765
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 374.412,
        "saikou": 1.29,
        "heikin": 0.95,
        "boshuAvg30d": 226.4,
        "heikinAvg30d": 1.832
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 405.644,
        "saikou": 1.27,
        "heikin": 0.93,
        "boshuAvg30d": 226.6,
        "heikinAvg30d": 1.921
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 408.871,
        "saikou": 1.16,
        "heikin": 0.8,
        "boshuAvg30d": 225.2,
        "heikinAvg30d": 1.311
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 412.67,
        "saikou": 1.16,
        "heikin": 0.77,
        "boshuAvg30d": 225.2,
        "heikinAvg30d": 1.304
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 412.555,
        "saikou": 3.02,
        "heikin": 1.72,
        "boshuAvg30d": 225.2,
        "heikinAvg30d": 1.606
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 408.875,
        "saikou": 2.53,
        "heikin": 1.43,
        "boshuAvg30d": 224.9,
        "heikinAvg30d": 1.53
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 376.675,
        "saikou": 2.6,
        "heikin": 1.38,
        "boshuAvg30d": 224.2,
        "heikinAvg30d": 1.647
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 382.372,
        "saikou": 2.41,
        "heikin": 1.41,
        "boshuAvg30d": 224.2,
        "heikinAvg30d": 1.822
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 399.956,
        "saikou": 2.22,
        "heikin": 1.1,
        "boshuAvg30d": 222.8,
        "heikinAvg30d": 1.83
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 419.116,
        "saikou": 1.26,
        "heikin": 0.79,
        "boshuAvg30d": 222.8,
        "heikinAvg30d": 1.812
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 430.232,
        "saikou": 1.11,
        "heikin": 0.7,
        "boshuAvg30d": 222.8,
        "heikinAvg30d": 1.726
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 422.724,
        "saikou": 0.95,
        "heikin": 0.66,
        "boshuAvg30d": 222.8,
        "heikinAvg30d": 1.811
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 432.331,
        "saikou": 0.88,
        "heikin": 0.73,
        "boshuAvg30d": 222.8,
        "heikinAvg30d": 1.791
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 455.592,
        "saikou": 3.44,
        "heikin": 0.94,
        "boshuAvg30d": 218.9,
        "heikinAvg30d": 1.926
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 474.205,
        "saikou": 3.42,
        "heikin": 0.65,
        "boshuAvg30d": 220.4,
        "heikinAvg30d": 1.628
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 433.179,
        "saikou": 3.16,
        "heikin": 0.74,
        "boshuAvg30d": 220.4,
        "heikinAvg30d": 1.619
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 475.193,
        "saikou": 0.97,
        "heikin": 0.54,
        "boshuAvg30d": 220.4,
        "heikinAvg30d": 1.574
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 475.216,
        "saikou": 1.06,
        "heikin": 0.56,
        "boshuAvg30d": 220.1,
        "heikinAvg30d": 1.447
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 570.057,
        "saikou": 0.68,
        "heikin": 0.44,
        "boshuAvg30d": 219.4,
        "heikinAvg30d": 1.499
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 490.962,
        "saikou": 1.11,
        "heikin": 0.53,
        "boshuAvg30d": 219.4,
        "heikinAvg30d": 1.621
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 619.996,
        "saikou": 2.27,
        "heikin": 0.81,
        "boshuAvg30d": 218.4,
        "heikinAvg30d": 1.431
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 525.06,
        "saikou": 0.97,
        "heikin": 0.46,
        "boshuAvg30d": 218.4,
        "heikinAvg30d": 1.424
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 540.388,
        "saikou": 0.82,
        "heikin": 0.5,
        "boshuAvg30d": 218.4,
        "heikinAvg30d": 1.511
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 607.201,
        "saikou": 1.54,
        "heikin": 0.87,
        "boshuAvg30d": 216.4,
        "heikinAvg30d": 1.658
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 435.335,
        "saikou": 1.46,
        "heikin": 0.81,
        "boshuAvg30d": 214.4,
        "heikinAvg30d": 1.79
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 397.089,
        "saikou": 2.13,
        "heikin": 1.26,
        "boshuAvg30d": 213.4,
        "heikinAvg30d": 1.624
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 171.166,
        "saikou": 3.47,
        "heikin": 1.91,
        "boshuAvg30d": 130.5,
        "heikinAvg30d": 2.091
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 171.207,
        "saikou": 4.35,
        "heikin": 1.75,
        "boshuAvg30d": 130.5,
        "heikinAvg30d": 1.856
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 164.966,
        "saikou": 3.3,
        "heikin": 1.83,
        "boshuAvg30d": 130.5,
        "heikinAvg30d": 1.877
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 172.822,
        "saikou": 4.53,
        "heikin": 1.91,
        "boshuAvg30d": 129.7,
        "heikinAvg30d": 1.923
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 166.832,
        "saikou": 5.6,
        "heikin": 1.85,
        "boshuAvg30d": 129.5,
        "heikinAvg30d": 1.976
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 156.86,
        "saikou": 6,
        "heikin": 2.03,
        "boshuAvg30d": 128.7,
        "heikinAvg30d": 1.984
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 184.845,
        "saikou": 5.55,
        "heikin": 1.84,
        "boshuAvg30d": 127.5,
        "heikinAvg30d": 1.971
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 184.786,
        "saikou": 5.57,
        "heikin": 2.23,
        "boshuAvg30d": 127.5,
        "heikinAvg30d": 1.934
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 178.758,
        "saikou": 4.68,
        "heikin": 2.13,
        "boshuAvg30d": 127.5,
        "heikinAvg30d": 1.828
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 170.674,
        "saikou": 5.04,
        "heikin": 2.15,
        "boshuAvg30d": 127.5,
        "heikinAvg30d": 1.878
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 174.663,
        "saikou": 4.8,
        "heikin": 1.92,
        "boshuAvg30d": 127.5,
        "heikinAvg30d": 1.797
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 171.263,
        "saikou": 5,
        "heikin": 1.81,
        "boshuAvg30d": 127.5,
        "heikinAvg30d": 1.829
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 189.681,
        "saikou": 4.05,
        "heikin": 1.77,
        "boshuAvg30d": 137.5,
        "heikinAvg30d": 2.099
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 211.3,
        "saikou": 4.8,
        "heikin": 1.29,
        "boshuAvg30d": 142.2,
        "heikinAvg30d": 2.33
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 217.684,
        "saikou": 5.22,
        "heikin": 1.37,
        "boshuAvg30d": 145.2,
        "heikinAvg30d": 2.495
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 347.38,
        "saikou": 5.19,
        "heikin": 1.65,
        "boshuAvg30d": 147.2,
        "heikinAvg30d": 2.432
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 365.561,
        "saikou": 3.3,
        "heikin": 1.13,
        "boshuAvg30d": 147.2,
        "heikinAvg30d": 2.479
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 367.559,
        "saikou": 5.48,
        "heikin": 1.42,
        "boshuAvg30d": 147.2,
        "heikinAvg30d": 2.5
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 369.38,
        "saikou": 4.8,
        "heikin": 1.72,
        "boshuAvg30d": 152.2,
        "heikinAvg30d": 2.398
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 371.379,
        "saikou": 5.21,
        "heikin": 2.47,
        "boshuAvg30d": 152.2,
        "heikinAvg30d": 3.238
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 367.363,
        "saikou": 6.01,
        "heikin": 3.4,
        "boshuAvg30d": 152.5,
        "heikinAvg30d": 3.428
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 365.373,
        "saikou": 5.76,
        "heikin": 3.27,
        "boshuAvg30d": 152.2,
        "heikinAvg30d": 3.422
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 379.841,
        "saikou": 5.16,
        "heikin": 2.81,
        "boshuAvg30d": 151.5,
        "heikinAvg30d": 3.351
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 379.931,
        "saikou": 6.09,
        "heikin": 2.9,
        "boshuAvg30d": 150.5,
        "heikinAvg30d": 3.627
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 375.951,
        "saikou": 4.51,
        "heikin": 2.47,
        "boshuAvg30d": 146.5,
        "heikinAvg30d": 4.028
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 375.988,
        "saikou": 4.61,
        "heikin": 2.38,
        "boshuAvg30d": 146.5,
        "heikinAvg30d": 4.011
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 383.623,
        "saikou": 5.27,
        "heikin": 2.76,
        "boshuAvg30d": 146.5,
        "heikinAvg30d": 2.714
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 383.623,
        "saikou": 9.47,
        "heikin": 3.1,
        "boshuAvg30d": 146.2,
        "heikinAvg30d": 2.648
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 375.21,
        "saikou": 9.47,
        "heikin": 3.31,
        "boshuAvg30d": 146.2,
        "heikinAvg30d": 2.686
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 373.22,
        "saikou": 9.47,
        "heikin": 3.29,
        "boshuAvg30d": 146.2,
        "heikinAvg30d": 2.846
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 339.082,
        "saikou": 5.7,
        "heikin": 3.46,
        "boshuAvg30d": 144.5,
        "heikinAvg30d": 2.988
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 365.195,
        "saikou": 5.98,
        "heikin": 2.74,
        "boshuAvg30d": 144.5,
        "heikinAvg30d": 3.002
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 353.643,
        "saikou": 5.49,
        "heikin": 2.02,
        "boshuAvg30d": 144.5,
        "heikinAvg30d": 3.178
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 357.204,
        "saikou": 5.66,
        "heikin": 3.2,
        "boshuAvg30d": 143.5,
        "heikinAvg30d": 3.887
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 357.204,
        "saikou": 5.52,
        "heikin": 3.13,
        "boshuAvg30d": 143.5,
        "heikinAvg30d": 3.84
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 367.511,
        "saikou": 4.94,
        "heikin": 2.43,
        "boshuAvg30d": 142.7,
        "heikinAvg30d": 3.198
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 369.596,
        "saikou": 4.88,
        "heikin": 2.93,
        "boshuAvg30d": 141.0,
        "heikinAvg30d": 3.512
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 369.596,
        "saikou": 4.5,
        "heikin": 2.74,
        "boshuAvg30d": 140.7,
        "heikinAvg30d": 3.445
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 420.491,
        "saikou": 6,
        "heikin": 2.43,
        "boshuAvg30d": 141.0,
        "heikinAvg30d": 2.663
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 420.484,
        "saikou": 6,
        "heikin": 2.51,
        "boshuAvg30d": 141.0,
        "heikinAvg30d": 2.671
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 408.769,
        "saikou": 6,
        "heikin": 2.22,
        "boshuAvg30d": 141.0,
        "heikinAvg30d": 2.502
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 406.77,
        "saikou": 6,
        "heikin": 2.07,
        "boshuAvg30d": 141.0,
        "heikinAvg30d": 2.324
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 414.701,
        "saikou": 6,
        "heikin": 2.02,
        "boshuAvg30d": 142.7,
        "heikinAvg30d": 2.248
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 403.435,
        "saikou": 5.68,
        "heikin": 1.9,
        "boshuAvg30d": 142.7,
        "heikinAvg30d": 2.475
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 401.436,
        "saikou": 6,
        "heikin": 2.1,
        "boshuAvg30d": 142.7,
        "heikinAvg30d": 2.516
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 381.709,
        "saikou": 6,
        "heikin": 1.99,
        "boshuAvg30d": 141.0,
        "heikinAvg30d": 2.318
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 377.82,
        "saikou": 5.55,
        "heikin": 1.92,
        "boshuAvg30d": 139.7,
        "heikinAvg30d": 2.287
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 357.482,
        "saikou": 5.69,
        "heikin": 2.39,
        "boshuAvg30d": 136.7,
        "heikinAvg30d": 2.103
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 52.27,
        "saikou": 8.95,
        "heikin": 3.77,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.941
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 6.75,
        "heikin": 2.84,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 3.902
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 61.9,
        "saikou": 8.35,
        "heikin": 0.9,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 3.494
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 63.898,
        "saikou": 8.45,
        "heikin": 0.99,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.558
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 63.898,
        "saikou": 6.45,
        "heikin": 2,
        "boshuAvg30d": 59.7,
        "heikinAvg30d": 4.161
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 60.268,
        "saikou": 9.99,
        "heikin": 3.96,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.17
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 8.45,
        "heikin": 3.3,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 6.065
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 43.19,
        "saikou": 6.85,
        "heikin": 3.43,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 5.074
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 45.038,
        "saikou": 6.65,
        "heikin": 6.23,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 3.985
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 60.132,
        "saikou": 6.76,
        "heikin": 6.46,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 5.054
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 34.286,
        "saikou": 6.96,
        "heikin": 6.49,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.633
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 28.898,
        "saikou": 7,
        "heikin": 6.63,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.735
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 28.898,
        "saikou": 8.45,
        "heikin": 6.85,
        "boshuAvg30d": 64.7,
        "heikinAvg30d": 5.677
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 29.962,
        "saikou": 5.94,
        "heikin": 5.53,
        "boshuAvg30d": 65.7,
        "heikinAvg30d": 5.66
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 43.878,
        "saikou": 7.01,
        "heikin": 6.76,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 6.076
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 55.756,
        "saikou": 7.43,
        "heikin": 7.24,
        "boshuAvg30d": 67.7,
        "heikinAvg30d": 5.306
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 47.898,
        "saikou": 7.27,
        "heikin": 6.61,
        "boshuAvg30d": 67.7,
        "heikinAvg30d": 6.821
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 35.122,
        "saikou": 8.7,
        "heikin": 7.29,
        "boshuAvg30d": 67.7,
        "heikinAvg30d": 5.867
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 47.898,
        "saikou": 8.7,
        "heikin": 7.67,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.369
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 47.898,
        "saikou": 8.17,
        "heikin": 7.14,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.382
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 50.937,
        "saikou": 7.81,
        "heikin": 6.84,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.715
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 50.937,
        "saikou": 7.27,
        "heikin": 6.3,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.396
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 50.937,
        "saikou": 8.17,
        "heikin": 7.2,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.458
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 34.219,
        "saikou": 7.81,
        "heikin": 6.25,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.271
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 40.837,
        "saikou": 7.08,
        "heikin": 5.82,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 4.474
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 40.023,
        "saikou": 6.72,
        "heikin": 5.43,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 5.427
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 4.76,
        "heikin": 4.76,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.825
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 9.99,
        "heikin": 6.05,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.469
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 9.9,
        "heikin": 5.79,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 7.522
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 25.937,
        "saikou": 9.99,
        "heikin": 5.98,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 7.659
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 22.898,
        "saikou": 4.76,
        "heikin": 4.76,
        "boshuAvg30d": 69.5,
        "heikinAvg30d": 8.017
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 22.898,
        "saikou": 5.43,
        "heikin": 5.43,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 7.802
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 22.898,
        "saikou": 5.43,
        "heikin": 5.43,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 7.243
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 22.898,
        "saikou": 5.56,
        "heikin": 5.56,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 6.436
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 22.898,
        "saikou": 5.43,
        "heikin": 5.43,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 6.75
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 22.898,
        "saikou": 4.9,
        "heikin": 4.9,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 6.623
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 22.898,
        "saikou": 9.99,
        "heikin": 5.95,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.094
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 22.898,
        "saikou": 7.7,
        "heikin": 5.87,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.357
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 22.898,
        "saikou": 8.45,
        "heikin": 5.9,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.616
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 47.898,
        "saikou": 7.43,
        "heikin": 6.4,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 6.957
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 47.898,
        "saikou": 8.45,
        "heikin": 6.92,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.546
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 44.546,
        "saikou": 7.28,
        "heikin": 6.17,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 6.058
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 22.898,
        "saikou": 4.9,
        "heikin": 4.9,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 5.625
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 47.898,
        "saikou": 7.81,
        "heikin": 7.15,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 4.828
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 28.898,
        "saikou": 7.78,
        "heikin": 7.75,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 6.126
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 28.898,
        "saikou": 7.13,
        "heikin": 7.04,
        "boshuAvg30d": 65.7,
        "heikinAvg30d": 5.847
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 31.552,
        "saikou": 7.36,
        "heikin": 7.07,
        "boshuAvg30d": 65.7,
        "heikinAvg30d": 5.998
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 28.898,
        "saikou": 6.87,
        "heikin": 6.7,
        "boshuAvg30d": 64.7,
        "heikinAvg30d": 4.151
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 147.23,
        "saikou": 8.99,
        "heikin": 3.1,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 3.626
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 133.401,
        "saikou": 8.5,
        "heikin": 3.25,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 2.746
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 123.184,
        "saikou": 8.5,
        "heikin": 3.67,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 2.823
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 121.168,
        "saikou": 8.5,
        "heikin": 3.53,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 2.769
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 123.166,
        "saikou": 8.5,
        "heikin": 3.55,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 3.21
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 54.444,
        "saikou": 8.5,
        "heikin": 6.27,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 3.776
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 113.577,
        "saikou": 8.5,
        "heikin": 4.32,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 4.22
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 111.894,
        "saikou": 8.5,
        "heikin": 3.98,
        "boshuAvg30d": 257.0,
        "heikinAvg30d": 4.392
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 120.041,
        "saikou": 8.5,
        "heikin": 2.82,
        "boshuAvg30d": 257.7,
        "heikinAvg30d": 4.042
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 135.041,
        "saikou": 8.5,
        "heikin": 3.13,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 3.578
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 149.815,
        "saikou": 8.5,
        "heikin": 2.82,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 3.579
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 155.1,
        "saikou": 8.5,
        "heikin": 2.6,
        "boshuAvg30d": 258.0,
        "heikinAvg30d": 3.579
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 158.986,
        "saikou": 8.5,
        "heikin": 3.68,
        "boshuAvg30d": 268.0,
        "heikinAvg30d": 3.779
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 115.427,
        "saikou": 8.5,
        "heikin": 4.69,
        "boshuAvg30d": 272.0,
        "heikinAvg30d": 4.112
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 115.427,
        "saikou": 8.5,
        "heikin": 4.45,
        "boshuAvg30d": 276.7,
        "heikinAvg30d": 4.921
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 115.427,
        "saikou": 6.26,
        "heikin": 2.73,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 4.963
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 115.427,
        "saikou": 5.13,
        "heikin": 2.54,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 5.062
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 117.367,
        "saikou": 7.99,
        "heikin": 3.13,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 5.501
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 117.367,
        "saikou": 3.33,
        "heikin": 2.49,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 5.565
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 117.367,
        "saikou": 5.15,
        "heikin": 2.48,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 5.581
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 115.382,
        "saikou": 2.85,
        "heikin": 2.4,
        "boshuAvg30d": 281.0,
        "heikinAvg30d": 5.496
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 115.382,
        "saikou": 3.39,
        "heikin": 2.49,
        "boshuAvg30d": 280.0,
        "heikinAvg30d": 5.221
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 117.367,
        "saikou": 2.85,
        "heikin": 2.4,
        "boshuAvg30d": 278.3,
        "heikinAvg30d": 5.025
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 117.367,
        "saikou": 5.05,
        "heikin": 2.47,
        "boshuAvg30d": 279.0,
        "heikinAvg30d": 4.729
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 174.203,
        "saikou": 2.89,
        "heikin": 1.49,
        "boshuAvg30d": 277.3,
        "heikinAvg30d": 4.221
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 193.047,
        "saikou": 2.89,
        "heikin": 1.37,
        "boshuAvg30d": 277.3,
        "heikinAvg30d": 4.353
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 133.189,
        "saikou": 3.68,
        "heikin": 2.07,
        "boshuAvg30d": 277.3,
        "heikinAvg30d": 5.173
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 66.152,
        "saikou": 9.98,
        "heikin": 8.75,
        "boshuAvg30d": 277.3,
        "heikinAvg30d": 5.929
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 66.152,
        "saikou": 9.98,
        "heikin": 8.71,
        "boshuAvg30d": 277.3,
        "heikinAvg30d": 6.562
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 66.152,
        "saikou": 9.98,
        "heikin": 8.68,
        "boshuAvg30d": 277.3,
        "heikinAvg30d": 6.523
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 64.469,
        "saikou": 8.8,
        "heikin": 8.38,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 6.217
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 64.469,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 6.55
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 66.152,
        "saikou": 2.85,
        "heikin": 2.85,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 5.657
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 66.152,
        "saikou": 4.9,
        "heikin": 4.16,
        "boshuAvg30d": 277.0,
        "heikinAvg30d": 5.218
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 66.152,
        "saikou": 2.85,
        "heikin": 2.85,
        "boshuAvg30d": 276.7,
        "heikinAvg30d": 5.642
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 66.152,
        "saikou": 3.9,
        "heikin": 3.8,
        "boshuAvg30d": 275.7,
        "heikinAvg30d": 5.675
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 64.192,
        "saikou": 9.99,
        "heikin": 7.37,
        "boshuAvg30d": 274.3,
        "heikinAvg30d": 5.742
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 64.192,
        "saikou": 8.5,
        "heikin": 7.42,
        "boshuAvg30d": 274.3,
        "heikinAvg30d": 5.863
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 66.152,
        "saikou": 8.49,
        "heikin": 7.75,
        "boshuAvg30d": 274.3,
        "heikinAvg30d": 6.047
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 84.608,
        "saikou": 8.27,
        "heikin": 4.53,
        "boshuAvg30d": 273.3,
        "heikinAvg30d": 5.426
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 64.167,
        "saikou": 8.5,
        "heikin": 8.09,
        "boshuAvg30d": 272.5,
        "heikinAvg30d": 5.633
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 115.382,
        "saikou": 5.6,
        "heikin": 3.13,
        "boshuAvg30d": 273.3,
        "heikinAvg30d": 5.042
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 136.979,
        "saikou": 7.38,
        "heikin": 2.49,
        "boshuAvg30d": 273.3,
        "heikinAvg30d": 4.788
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 136.979,
        "saikou": 4.39,
        "heikin": 1.46,
        "boshuAvg30d": 273.3,
        "heikinAvg30d": 4.709
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 117.367,
        "saikou": 7.99,
        "heikin": 3.46,
        "boshuAvg30d": 273.3,
        "heikinAvg30d": 4.685
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 135.292,
        "saikou": 7.99,
        "heikin": 2.78,
        "boshuAvg30d": 271.3,
        "heikinAvg30d": 4.628
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 117.367,
        "saikou": 8.49,
        "heikin": 3.62,
        "boshuAvg30d": 270.0,
        "heikinAvg30d": 4.361
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 135.292,
        "saikou": 8.49,
        "heikin": 2.21,
        "boshuAvg30d": 267.7,
        "heikinAvg30d": 3.8
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 143,
        "ouatsu": 187.378,
        "saikou": 4.48,
        "heikin": 3.3,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 2.229
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 143,
        "ouatsu": 187.378,
        "saikou": 3.9,
        "heikin": 2.83,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 2.097
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 143,
        "ouatsu": 177.048,
        "saikou": 9.99,
        "heikin": 1.99,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 2.127
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 143,
        "ouatsu": 179.038,
        "saikou": 9.99,
        "heikin": 2.04,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 1.893
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 143,
        "ouatsu": 190.988,
        "saikou": 3.9,
        "heikin": 2.37,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 1.891
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 143,
        "ouatsu": 190.988,
        "saikou": 4.48,
        "heikin": 3.33,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 2.08
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 144,
        "ouatsu": 208.22,
        "saikou": 3.9,
        "heikin": 2.89,
        "boshuAvg30d": 109.4,
        "heikinAvg30d": 2.448
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 144,
        "ouatsu": 209.84,
        "saikou": 4.02,
        "heikin": 3.05,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 3.063
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 144,
        "ouatsu": 209.84,
        "saikou": 4.63,
        "heikin": 3.37,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 2.772
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 144,
        "ouatsu": 209.84,
        "saikou": 6.07,
        "heikin": 4.33,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 2.949
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 144,
        "ouatsu": 208.84,
        "saikou": 7.74,
        "heikin": 5.4,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 3.274
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 144,
        "ouatsu": 208.84,
        "saikou": 7.76,
        "heikin": 5.42,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 3.18
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 146,
        "ouatsu": 213.645,
        "saikou": 7.76,
        "heikin": 5.4,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 3.315
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 147,
        "ouatsu": 213.645,
        "saikou": 6.72,
        "heikin": 4.69,
        "boshuAvg30d": 113.2,
        "heikinAvg30d": 3.822
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 148,
        "ouatsu": 213.645,
        "saikou": 7.8,
        "heikin": 5.33,
        "boshuAvg30d": 113.4,
        "heikinAvg30d": 3.988
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 149,
        "ouatsu": 213.645,
        "saikou": 8.23,
        "heikin": 6.44,
        "boshuAvg30d": 114.4,
        "heikinAvg30d": 3.501
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 149,
        "ouatsu": 213.645,
        "saikou": 8.36,
        "heikin": 6.54,
        "boshuAvg30d": 114.4,
        "heikinAvg30d": 3.82
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 149,
        "ouatsu": 213.645,
        "saikou": 9.81,
        "heikin": 7.78,
        "boshuAvg30d": 114.4,
        "heikinAvg30d": 3.043
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 152,
        "ouatsu": 213.645,
        "saikou": 9.81,
        "heikin": 7.16,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 2.949
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 153,
        "ouatsu": 218.452,
        "saikou": 9.26,
        "heikin": 5.92,
        "boshuAvg30d": 118.4,
        "heikinAvg30d": 2.765
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 154,
        "ouatsu": 218.452,
        "saikou": 7.64,
        "heikin": 4.97,
        "boshuAvg30d": 119.4,
        "heikinAvg30d": 2.81
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 155,
        "ouatsu": 194.586,
        "saikou": 4.73,
        "heikin": 3.35,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 2.645
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 155,
        "ouatsu": 194.586,
        "saikou": 4.48,
        "heikin": 3.24,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 2.753
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 155,
        "ouatsu": 194.586,
        "saikou": 4.22,
        "heikin": 3.21,
        "boshuAvg30d": 120.4,
        "heikinAvg30d": 2.526
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 153,
        "ouatsu": 194.586,
        "saikou": 3.57,
        "heikin": 2.84,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 2.291
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 153,
        "ouatsu": 194.586,
        "saikou": 3.57,
        "heikin": 2.84,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 2.366
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 153,
        "ouatsu": 192.604,
        "saikou": 4.64,
        "heikin": 3.31,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 2.542
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 153,
        "ouatsu": 192.604,
        "saikou": 8.43,
        "heikin": 5.79,
        "boshuAvg30d": 117.7,
        "heikinAvg30d": 2.679
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 152,
        "ouatsu": 187.797,
        "saikou": 8.37,
        "heikin": 5.18,
        "boshuAvg30d": 117.4,
        "heikinAvg30d": 2.702
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 152,
        "ouatsu": 227.53,
        "saikou": 8.85,
        "heikin": 6.35,
        "boshuAvg30d": 116.7,
        "heikinAvg30d": 2.954
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 151,
        "ouatsu": 227.53,
        "saikou": 8.23,
        "heikin": 5.21,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 3.5
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 151,
        "ouatsu": 212.958,
        "saikou": 8.9,
        "heikin": 6.07,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 3.917
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 151,
        "ouatsu": 227.53,
        "saikou": 8.9,
        "heikin": 5.07,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 4.119
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 151,
        "ouatsu": 203.664,
        "saikou": 9.04,
        "heikin": 5.6,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 4.55
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 151,
        "ouatsu": 205.646,
        "saikou": 8.9,
        "heikin": 5.53,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 5.032
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 151,
        "ouatsu": 205.646,
        "saikou": 8.37,
        "heikin": 5,
        "boshuAvg30d": 116.4,
        "heikinAvg30d": 4.894
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 150,
        "ouatsu": 190.659,
        "saikou": 8.85,
        "heikin": 5.95,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 4.943
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 150,
        "ouatsu": 190.659,
        "saikou": 8.97,
        "heikin": 6.02,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 4.492
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 150,
        "ouatsu": 190.659,
        "saikou": 8.85,
        "heikin": 5.95,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 4.256
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 150,
        "ouatsu": 192.649,
        "saikou": 8.52,
        "heikin": 5.76,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 3.987
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 150,
        "ouatsu": 216.515,
        "saikou": 8.97,
        "heikin": 6.02,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 4.251
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 150,
        "ouatsu": 216.515,
        "saikou": 8.37,
        "heikin": 6.62,
        "boshuAvg30d": 115.4,
        "heikinAvg30d": 4.176
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 149,
        "ouatsu": 216.515,
        "saikou": 8.37,
        "heikin": 6.53,
        "boshuAvg30d": 113.7,
        "heikinAvg30d": 3.709
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 149,
        "ouatsu": 215.476,
        "saikou": 8.02,
        "heikin": 5.48,
        "boshuAvg30d": 113.7,
        "heikinAvg30d": 3.266
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 149,
        "ouatsu": 216.515,
        "saikou": 8.37,
        "heikin": 5.67,
        "boshuAvg30d": 113.7,
        "heikinAvg30d": 3.142
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 148,
        "ouatsu": 215.515,
        "saikou": 7.76,
        "heikin": 5.26,
        "boshuAvg30d": 113.4,
        "heikinAvg30d": 2.788
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 147,
        "ouatsu": 213.645,
        "saikou": 7.76,
        "heikin": 5.31,
        "boshuAvg30d": 112.4,
        "heikinAvg30d": 2.882
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 146,
        "ouatsu": 213.645,
        "saikou": 5,
        "heikin": 3.64,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 2.325
      }
    ],
    "四国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.894
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.831
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.53,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.798
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.789
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.82
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.825
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 182.3,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.827
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 173.8,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.792
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 182.3,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.844
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 182.3,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.856
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 182.3,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.868
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 182.3,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.5,
        "heikinAvg30d": 0.86
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 0.884
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 43.8,
        "heikinAvg30d": 0.938
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.68,
        "boshuAvg30d": 44.5,
        "heikinAvg30d": 0.94
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.62,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 0.952
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 0.961
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.77,
        "boshuAvg30d": 45.5,
        "heikinAvg30d": 0.815
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.7,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 0.84
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 48.5,
        "heikinAvg30d": 0.834
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.9,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 0.81
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.9,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 0.866
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.9,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 0.897
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.86,
        "boshuAvg30d": 49.5,
        "heikinAvg30d": 0.898
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 0.899
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.75,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 0.91
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.87,
        "boshuAvg30d": 48.8,
        "heikinAvg30d": 0.864
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.89,
        "boshuAvg30d": 47.8,
        "heikinAvg30d": 0.837
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.7,
        "boshuAvg30d": 47.5,
        "heikinAvg30d": 0.82
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 46.8,
        "heikinAvg30d": 0.831
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.6,
        "boshuAvg30d": 43.8,
        "heikinAvg30d": 0.927
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.73,
        "boshuAvg30d": 43.8,
        "heikinAvg30d": 0.92
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 151.3,
        "saikou": 2.99,
        "heikin": 0.82,
        "boshuAvg30d": 43.8,
        "heikinAvg30d": 0.94
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 43.5,
        "heikinAvg30d": 0.863
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 42.8,
        "heikinAvg30d": 0.916
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 42.5,
        "heikinAvg30d": 0.857
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.57,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.912
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.56,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.872
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.57,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.876
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.58,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.908
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.58,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.916
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.56,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.919
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.98,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.944
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.925
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.924
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.922
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.59,
        "boshuAvg30d": 41.5,
        "heikinAvg30d": 0.947
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.96,
        "boshuAvg30d": 40.8,
        "heikinAvg30d": 0.903
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 159.585,
        "saikou": 6.33,
        "heikin": 3.79,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.944
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 156.933,
        "saikou": 6.13,
        "heikin": 3.7,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.844
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 148.613,
        "saikou": 7.27,
        "heikin": 4.34,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.704
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 144.657,
        "saikou": 7.25,
        "heikin": 4.34,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.67
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 168.374,
        "saikou": 6.2,
        "heikin": 3.7,
        "boshuAvg30d": 165.7,
        "heikinAvg30d": 3.437
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 176.164,
        "saikou": 7.1,
        "heikin": 4.16,
        "boshuAvg30d": 165.4,
        "heikinAvg30d": 3.704
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 195.58,
        "saikou": 7.25,
        "heikin": 4.13,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.412
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 228.628,
        "saikou": 6.88,
        "heikin": 4.73,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.415
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 233.198,
        "saikou": 7.1,
        "heikin": 4.65,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.479
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 235.309,
        "saikou": 7.25,
        "heikin": 4.72,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.78
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 233.869,
        "saikou": 7.45,
        "heikin": 4.85,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 3.912
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 239.196,
        "saikou": 7.56,
        "heikin": 4.94,
        "boshuAvg30d": 166.4,
        "heikinAvg30d": 4.094
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 232.007,
        "saikou": 7.81,
        "heikin": 5.19,
        "boshuAvg30d": 169.4,
        "heikinAvg30d": 4.294
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 230.118,
        "saikou": 8.07,
        "heikin": 5.67,
        "boshuAvg30d": 170.4,
        "heikinAvg30d": 4.813
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 233.918,
        "saikou": 8.57,
        "heikin": 5.62,
        "boshuAvg30d": 171.4,
        "heikinAvg30d": 4.299
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 232.018,
        "saikou": 8.94,
        "heikin": 7.09,
        "boshuAvg30d": 172.4,
        "heikinAvg30d": 4.06
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 233.915,
        "saikou": 9.56,
        "heikin": 6.82,
        "boshuAvg30d": 172.4,
        "heikinAvg30d": 4.322
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 285.906,
        "saikou": 10,
        "heikin": 8.33,
        "boshuAvg30d": 172.4,
        "heikinAvg30d": 3.916
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 296.137,
        "saikou": 9.69,
        "heikin": 5.64,
        "boshuAvg30d": 175.7,
        "heikinAvg30d": 3.84
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 235.358,
        "saikou": 10,
        "heikin": 6.6,
        "boshuAvg30d": 176.7,
        "heikinAvg30d": 3.762
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 206.625,
        "saikou": 10,
        "heikin": 7.1,
        "boshuAvg30d": 177.7,
        "heikinAvg30d": 4.004
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 199.836,
        "saikou": 10,
        "heikin": 7.08,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 3.603
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 211.191,
        "saikou": 9.8,
        "heikin": 6.57,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 3.032
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 211.191,
        "saikou": 9.56,
        "heikin": 6.39,
        "boshuAvg30d": 178.7,
        "heikinAvg30d": 2.743
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 245.647,
        "saikou": 10,
        "heikin": 6.39,
        "boshuAvg30d": 177.9,
        "heikinAvg30d": 2.573
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 249.641,
        "saikou": 10,
        "heikin": 6.97,
        "boshuAvg30d": 177.9,
        "heikinAvg30d": 2.648
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 257.39,
        "saikou": 10,
        "heikin": 8.39,
        "boshuAvg30d": 177.9,
        "heikinAvg30d": 3.084
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 207.39,
        "saikou": 10,
        "heikin": 6.78,
        "boshuAvg30d": 176.9,
        "heikinAvg30d": 3.718
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 243.217,
        "saikou": 10,
        "heikin": 6.96,
        "boshuAvg30d": 176.9,
        "heikinAvg30d": 4.207
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 239.319,
        "saikou": 10,
        "heikin": 6.48,
        "boshuAvg30d": 174.9,
        "heikinAvg30d": 4.789
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 244.09,
        "saikou": 10,
        "heikin": 7.67,
        "boshuAvg30d": 171.7,
        "heikinAvg30d": 4.714
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 301.942,
        "saikou": 10,
        "heikin": 6.92,
        "boshuAvg30d": 171.7,
        "heikinAvg30d": 5.449
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 293.866,
        "saikou": 10,
        "heikin": 6.94,
        "boshuAvg30d": 171.7,
        "heikinAvg30d": 5.845
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 268.028,
        "saikou": 10,
        "heikin": 7.53,
        "boshuAvg30d": 170.7,
        "heikinAvg30d": 6.292
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 270.508,
        "saikou": 10,
        "heikin": 7.54,
        "boshuAvg30d": 170.7,
        "heikinAvg30d": 6.433
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 219.508,
        "saikou": 10,
        "heikin": 7.34,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 6.427
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 210.311,
        "saikou": 10,
        "heikin": 9.47,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 6.505
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 211.514,
        "saikou": 10,
        "heikin": 9.43,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 6.107
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 216.6,
        "saikou": 10,
        "heikin": 9.39,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 6.236
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 203.096,
        "saikou": 10,
        "heikin": 9.39,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 6.098
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 220.996,
        "saikou": 9.48,
        "heikin": 8.74,
        "boshuAvg30d": 167.9,
        "heikinAvg30d": 5.685
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 219.412,
        "saikou": 9.38,
        "heikin": 7.76,
        "boshuAvg30d": 167.9,
        "heikinAvg30d": 5.743
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 231.527,
        "saikou": 9.06,
        "heikin": 6.64,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 5.629
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 236.865,
        "saikou": 8.78,
        "heikin": 6.14,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 5.262
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 229.314,
        "saikou": 8.67,
        "heikin": 6.11,
        "boshuAvg30d": 169.7,
        "heikinAvg30d": 4.864
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 236.19,
        "saikou": 8.06,
        "heikin": 5.2,
        "boshuAvg30d": 169.4,
        "heikinAvg30d": 4.686
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 232.292,
        "saikou": 7.93,
        "heikin": 5.22,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 4.438
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 231.942,
        "saikou": 7.65,
        "heikin": 5,
        "boshuAvg30d": 168.7,
        "heikinAvg30d": 3.927
      }
    ]
  }
};
