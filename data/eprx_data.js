// 需給調整市場 一次調整力（複合市場）約定結果データ
// 出典: 一般社団法人 電力需給調整力取引所（EPRX）「取引結果・連系線確保量結果ダウンロード（速報値）」
//   https://www.eprx.or.jp/information/results.php （年度別 一次調整力 複合取引 速報値CSV, zip一括ダウンロード）
// 取得方法: 上記ページのCSV一括ダウンロードリンクから1日1回だけ取得（GitHub Actions、scripts/eprx_fetch_and_process.sh）。
// boshuAvg30d / heikinAvg30d は対象日を含まない直近30日間（本データでは2026/11/10〜2026/12/09）の
// 同一コマの単純平均値。EPRXサイトの利用規約上、自動的な大量取得には事前承諾が必要なため、
// このファイルは毎日1回のGitHub Actionsワークフロー（.github/workflows/eprx-daily.yml）でのみ更新されます。
window.EPRX_DATA = {
  "product": "一次調整力（複合市場）",
  "targetDate": "2026-12-10",
  "fetchedAt": "2026-12-09",
  "avgWindowLabel": "過去30日平均（2026/11/10〜2026/12/09）",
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
      "ouatsu": 1845.242,
      "saikou": 9.6,
      "heikin": 3.01,
      "boshuAvg30d": 1119.0,
      "heikinAvg30d": 2.269
    },
    {
      "block": 2,
      "label": "00:30~01:00",
      "boshu": 942,
      "ouatsu": 1751.616,
      "saikou": 9.99,
      "heikin": 3.47,
      "boshuAvg30d": 1119.0,
      "heikinAvg30d": 2.214
    },
    {
      "block": 3,
      "label": "01:00~01:30",
      "boshu": 942,
      "ouatsu": 1715.041,
      "saikou": 9.99,
      "heikin": 2.92,
      "boshuAvg30d": 1119.0,
      "heikinAvg30d": 2.158
    },
    {
      "block": 4,
      "label": "01:30~02:00",
      "boshu": 941,
      "ouatsu": 1805.877,
      "saikou": 9.99,
      "heikin": 3.28,
      "boshuAvg30d": 1118.0,
      "heikinAvg30d": 2.145
    },
    {
      "block": 5,
      "label": "02:00~02:30",
      "boshu": 936,
      "ouatsu": 1725.246,
      "saikou": 10,
      "heikin": 3.13,
      "boshuAvg30d": 1112.3,
      "heikinAvg30d": 2.189
    },
    {
      "block": 6,
      "label": "02:30~03:00",
      "boshu": 936,
      "ouatsu": 1674.21,
      "saikou": 9.99,
      "heikin": 3.42,
      "boshuAvg30d": 1112.3,
      "heikinAvg30d": 2.313
    },
    {
      "block": 7,
      "label": "03:00~03:30",
      "boshu": 1018,
      "ouatsu": 1868.986,
      "saikou": 9.99,
      "heikin": 3.29,
      "boshuAvg30d": 1120.5,
      "heikinAvg30d": 2.367
    },
    {
      "block": 8,
      "label": "03:30~04:00",
      "boshu": 1020,
      "ouatsu": 1692.486,
      "saikou": 9.7,
      "heikin": 2.71,
      "boshuAvg30d": 1123.9,
      "heikinAvg30d": 2.461
    },
    {
      "block": 9,
      "label": "04:00~04:30",
      "boshu": 1021,
      "ouatsu": 1770.053,
      "saikou": 9.99,
      "heikin": 3.32,
      "boshuAvg30d": 1124.2,
      "heikinAvg30d": 2.451
    },
    {
      "block": 10,
      "label": "04:30~05:00",
      "boshu": 1023,
      "ouatsu": 1758.452,
      "saikou": 9.99,
      "heikin": 3.4,
      "boshuAvg30d": 1126.2,
      "heikinAvg30d": 2.449
    },
    {
      "block": 11,
      "label": "05:00~05:30",
      "boshu": 1023,
      "ouatsu": 1893.956,
      "saikou": 9.91,
      "heikin": 3.5,
      "boshuAvg30d": 1126.2,
      "heikinAvg30d": 2.52
    },
    {
      "block": 12,
      "label": "05:30~06:00",
      "boshu": 1023,
      "ouatsu": 1769.917,
      "saikou": 9.99,
      "heikin": 3.52,
      "boshuAvg30d": 1126.2,
      "heikinAvg30d": 2.544
    },
    {
      "block": 13,
      "label": "06:00~06:30",
      "boshu": 1084,
      "ouatsu": 1639.513,
      "saikou": 10,
      "heikin": 3.53,
      "boshuAvg30d": 1185.8,
      "heikinAvg30d": 2.754
    },
    {
      "block": 14,
      "label": "06:30~07:00",
      "boshu": 1107,
      "ouatsu": 1832.258,
      "saikou": 9.9,
      "heikin": 3.27,
      "boshuAvg30d": 1210.2,
      "heikinAvg30d": 3.071
    },
    {
      "block": 15,
      "label": "07:00~07:30",
      "boshu": 1127,
      "ouatsu": 1809.532,
      "saikou": 10,
      "heikin": 3.46,
      "boshuAvg30d": 1229.5,
      "heikinAvg30d": 3.184
    },
    {
      "block": 16,
      "label": "07:30~08:00",
      "boshu": 1141,
      "ouatsu": 1713.062,
      "saikou": 9.9,
      "heikin": 3.42,
      "boshuAvg30d": 1244.2,
      "heikinAvg30d": 3.083
    },
    {
      "block": 17,
      "label": "08:00~08:30",
      "boshu": 1141,
      "ouatsu": 1996.807,
      "saikou": 10,
      "heikin": 3.37,
      "boshuAvg30d": 1244.2,
      "heikinAvg30d": 3.011
    },
    {
      "block": 18,
      "label": "08:30~09:00",
      "boshu": 1141,
      "ouatsu": 1956.275,
      "saikou": 10,
      "heikin": 3.29,
      "boshuAvg30d": 1244.2,
      "heikinAvg30d": 3.0
    },
    {
      "block": 19,
      "label": "09:00~09:30",
      "boshu": 1156,
      "ouatsu": 1777.128,
      "saikou": 10,
      "heikin": 3.17,
      "boshuAvg30d": 1190.4,
      "heikinAvg30d": 2.95
    },
    {
      "block": 20,
      "label": "09:30~10:00",
      "boshu": 1161,
      "ouatsu": 1726.467,
      "saikou": 10,
      "heikin": 3.3,
      "boshuAvg30d": 1195.4,
      "heikinAvg30d": 3.011
    },
    {
      "block": 21,
      "label": "10:00~10:30",
      "boshu": 1167,
      "ouatsu": 1617.174,
      "saikou": 10,
      "heikin": 2.95,
      "boshuAvg30d": 1197.1,
      "heikinAvg30d": 3.098
    },
    {
      "block": 22,
      "label": "10:30~11:00",
      "boshu": 1168,
      "ouatsu": 1632.481,
      "saikou": 10,
      "heikin": 3.17,
      "boshuAvg30d": 1200.2,
      "heikinAvg30d": 3.038
    },
    {
      "block": 23,
      "label": "11:00~11:30",
      "boshu": 1164,
      "ouatsu": 1672.465,
      "saikou": 10,
      "heikin": 2.93,
      "boshuAvg30d": 1194.5,
      "heikinAvg30d": 2.989
    },
    {
      "block": 24,
      "label": "11:30~12:00",
      "boshu": 1164,
      "ouatsu": 1834.865,
      "saikou": 10,
      "heikin": 3.22,
      "boshuAvg30d": 1194.5,
      "heikinAvg30d": 3.014
    },
    {
      "block": 25,
      "label": "12:00~12:30",
      "boshu": 1153,
      "ouatsu": 1692.13,
      "saikou": 9.46,
      "heikin": 2.62,
      "boshuAvg30d": 1180.7,
      "heikinAvg30d": 2.713
    },
    {
      "block": 26,
      "label": "12:30~13:00",
      "boshu": 1153,
      "ouatsu": 1748.069,
      "saikou": 9.33,
      "heikin": 2.56,
      "boshuAvg30d": 1180.7,
      "heikinAvg30d": 2.796
    },
    {
      "block": 27,
      "label": "13:00~13:30",
      "boshu": 1153,
      "ouatsu": 1751.778,
      "saikou": 10,
      "heikin": 2.95,
      "boshuAvg30d": 1180.7,
      "heikinAvg30d": 2.815
    },
    {
      "block": 28,
      "label": "13:30~14:00",
      "boshu": 1147,
      "ouatsu": 1648.869,
      "saikou": 10,
      "heikin": 3.15,
      "boshuAvg30d": 1176.1,
      "heikinAvg30d": 2.966
    },
    {
      "block": 29,
      "label": "14:00~14:30",
      "boshu": 1146,
      "ouatsu": 1623.771,
      "saikou": 10,
      "heikin": 3.09,
      "boshuAvg30d": 1175.1,
      "heikinAvg30d": 3.032
    },
    {
      "block": 30,
      "label": "14:30~15:00",
      "boshu": 1142,
      "ouatsu": 1710.258,
      "saikou": 10,
      "heikin": 3.22,
      "boshuAvg30d": 1169.7,
      "heikinAvg30d": 3.172
    },
    {
      "block": 31,
      "label": "15:00~15:30",
      "boshu": 1127,
      "ouatsu": 1734.893,
      "saikou": 10,
      "heikin": 3.32,
      "boshuAvg30d": 1223.9,
      "heikinAvg30d": 3.206
    },
    {
      "block": 32,
      "label": "15:30~16:00",
      "boshu": 1128,
      "ouatsu": 1753.65,
      "saikou": 10,
      "heikin": 3.22,
      "boshuAvg30d": 1224.2,
      "heikinAvg30d": 3.429
    },
    {
      "block": 33,
      "label": "16:00~16:30",
      "boshu": 1129,
      "ouatsu": 1829.051,
      "saikou": 10,
      "heikin": 3.26,
      "boshuAvg30d": 1224.5,
      "heikinAvg30d": 3.579
    },
    {
      "block": 34,
      "label": "16:30~17:00",
      "boshu": 1125,
      "ouatsu": 1662.481,
      "saikou": 10,
      "heikin": 3.25,
      "boshuAvg30d": 1221.9,
      "heikinAvg30d": 3.667
    },
    {
      "block": 35,
      "label": "17:00~17:30",
      "boshu": 1123,
      "ouatsu": 1624.966,
      "saikou": 10,
      "heikin": 3.02,
      "boshuAvg30d": 1219.9,
      "heikinAvg30d": 3.756
    },
    {
      "block": 36,
      "label": "17:30~18:00",
      "boshu": 1118,
      "ouatsu": 1662.6,
      "saikou": 10,
      "heikin": 3.18,
      "boshuAvg30d": 1211.0,
      "heikinAvg30d": 3.649
    },
    {
      "block": 37,
      "label": "18:00~18:30",
      "boshu": 1114,
      "ouatsu": 1703.234,
      "saikou": 10,
      "heikin": 3.02,
      "boshuAvg30d": 1207.0,
      "heikinAvg30d": 3.565
    },
    {
      "block": 38,
      "label": "18:30~19:00",
      "boshu": 1113,
      "ouatsu": 1765.438,
      "saikou": 10,
      "heikin": 3.2,
      "boshuAvg30d": 1206.7,
      "heikinAvg30d": 3.406
    },
    {
      "block": 39,
      "label": "19:00~19:30",
      "boshu": 1114,
      "ouatsu": 1799.559,
      "saikou": 9.91,
      "heikin": 3.42,
      "boshuAvg30d": 1207.0,
      "heikinAvg30d": 3.304
    },
    {
      "block": 40,
      "label": "19:30~20:00",
      "boshu": 1111,
      "ouatsu": 1656.994,
      "saikou": 10,
      "heikin": 3.44,
      "boshuAvg30d": 1204.7,
      "heikinAvg30d": 3.203
    },
    {
      "block": 41,
      "label": "20:00~20:30",
      "boshu": 1108,
      "ouatsu": 1839.569,
      "saikou": 10,
      "heikin": 3.39,
      "boshuAvg30d": 1198.9,
      "heikinAvg30d": 3.166
    },
    {
      "block": 42,
      "label": "20:30~21:00",
      "boshu": 1107,
      "ouatsu": 1809.521,
      "saikou": 9.65,
      "heikin": 2.87,
      "boshuAvg30d": 1198.6,
      "heikinAvg30d": 3.129
    },
    {
      "block": 43,
      "label": "21:00~21:30",
      "boshu": 1017,
      "ouatsu": 1759.674,
      "saikou": 9.91,
      "heikin": 3.5,
      "boshuAvg30d": 1112.2,
      "heikinAvg30d": 3.009
    },
    {
      "block": 44,
      "label": "21:30~22:00",
      "boshu": 1018,
      "ouatsu": 1804.801,
      "saikou": 9.91,
      "heikin": 3.25,
      "boshuAvg30d": 1114.6,
      "heikinAvg30d": 2.957
    },
    {
      "block": 45,
      "label": "22:00~22:30",
      "boshu": 1018,
      "ouatsu": 1674.407,
      "saikou": 9.7,
      "heikin": 3.22,
      "boshuAvg30d": 1113.9,
      "heikinAvg30d": 2.924
    },
    {
      "block": 46,
      "label": "22:30~23:00",
      "boshu": 1009,
      "ouatsu": 1759.777,
      "saikou": 9.7,
      "heikin": 3.44,
      "boshuAvg30d": 1106.3,
      "heikinAvg30d": 2.831
    },
    {
      "block": 47,
      "label": "23:00~23:30",
      "boshu": 999,
      "ouatsu": 1664.46,
      "saikou": 9.91,
      "heikin": 3.41,
      "boshuAvg30d": 1097.7,
      "heikinAvg30d": 2.796
    },
    {
      "block": 48,
      "label": "23:30~24:00",
      "boshu": 991,
      "ouatsu": 1613.403,
      "saikou": 9.91,
      "heikin": 3.13,
      "boshuAvg30d": 1089.7,
      "heikinAvg30d": 2.567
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
        "ouatsu": 58.85,
        "saikou": 9.6,
        "heikin": 8.23,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 3.982
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 47,
        "ouatsu": 103.268,
        "saikou": 9.91,
        "heikin": 9.25,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 4.327
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 47,
        "ouatsu": 62.808,
        "saikou": 9.7,
        "heikin": 8.44,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 4.139
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 47,
        "ouatsu": 105.258,
        "saikou": 9.91,
        "heikin": 9.21,
        "boshuAvg30d": 49.1,
        "heikinAvg30d": 4.498
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 47,
        "ouatsu": 65.808,
        "saikou": 10,
        "heikin": 8.39,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 4.825
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 47,
        "ouatsu": 65.808,
        "saikou": 9.7,
        "heikin": 8.66,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 4.677
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 110.248,
        "saikou": 9.91,
        "heikin": 9.53,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.186
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 65.898,
        "saikou": 9.7,
        "heikin": 8.43,
        "boshuAvg30d": 48.1,
        "heikinAvg30d": 5.657
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 47,
        "ouatsu": 110.248,
        "saikou": 9.91,
        "heikin": 9.26,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 6.034
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 47,
        "ouatsu": 67.798,
        "saikou": 9.9,
        "heikin": 8.91,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 5.847
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 47,
        "ouatsu": 110.248,
        "saikou": 9.91,
        "heikin": 9.52,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 5.863
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 47,
        "ouatsu": 110.248,
        "saikou": 9.91,
        "heikin": 9.23,
        "boshuAvg30d": 48.4,
        "heikinAvg30d": 5.355
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 48,
        "ouatsu": 64.798,
        "saikou": 9.9,
        "heikin": 8.65,
        "boshuAvg30d": 49.4,
        "heikinAvg30d": 5.539
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 48,
        "ouatsu": 64.798,
        "saikou": 9.9,
        "heikin": 8.42,
        "boshuAvg30d": 50.1,
        "heikinAvg30d": 5.805
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 49,
        "ouatsu": 107.248,
        "saikou": 10,
        "heikin": 9.37,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.025
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 49,
        "ouatsu": 62.898,
        "saikou": 9.9,
        "heikin": 9.04,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 6.086
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 49,
        "ouatsu": 105.258,
        "saikou": 10,
        "heikin": 9.31,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 5.811
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 49,
        "ouatsu": 62.808,
        "saikou": 9.7,
        "heikin": 9.06,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 5.042
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 105.258,
        "saikou": 10,
        "heikin": 9.34,
        "boshuAvg30d": 51.1,
        "heikinAvg30d": 5.222
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 103.268,
        "saikou": 9.91,
        "heikin": 9.52,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 4.806
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 50,
        "ouatsu": 62.808,
        "saikou": 9.7,
        "heikin": 9.04,
        "boshuAvg30d": 52.1,
        "heikinAvg30d": 4.896
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 105.258,
        "saikou": 9.91,
        "heikin": 9.37,
        "boshuAvg30d": 53.1,
        "heikinAvg30d": 4.977
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 60.908,
        "saikou": 9.7,
        "heikin": 9.03,
        "boshuAvg30d": 53.1,
        "heikinAvg30d": 5.196
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 105.258,
        "saikou": 9.91,
        "heikin": 9.62,
        "boshuAvg30d": 53.1,
        "heikinAvg30d": 5.348
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 58.868,
        "saikou": 8.5,
        "heikin": 7.98,
        "boshuAvg30d": 52.4,
        "heikinAvg30d": 4.039
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 58.868,
        "saikou": 8.5,
        "heikin": 8.33,
        "boshuAvg30d": 52.4,
        "heikinAvg30d": 4.405
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 62.808,
        "saikou": 9.7,
        "heikin": 9.03,
        "boshuAvg30d": 52.4,
        "heikinAvg30d": 4.849
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 60.818,
        "saikou": 9.81,
        "heikin": 8.9,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 5.431
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 50,
        "ouatsu": 60.818,
        "saikou": 9.7,
        "heikin": 8.65,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 4.729
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 50,
        "ouatsu": 62.808,
        "saikou": 9.9,
        "heikin": 8.65,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 4.714
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 50,
        "ouatsu": 58.918,
        "saikou": 9.9,
        "heikin": 9.05,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.166
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 50,
        "ouatsu": 61.85,
        "saikou": 9.9,
        "heikin": 9.05,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 6.771
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 51,
        "ouatsu": 109.13,
        "saikou": 9.91,
        "heikin": 9.61,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.45
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 51,
        "ouatsu": 109.13,
        "saikou": 9.91,
        "heikin": 9.61,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.456
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 51,
        "ouatsu": 65.808,
        "saikou": 9.9,
        "heikin": 8.88,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.169
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 51,
        "ouatsu": 111.098,
        "saikou": 10,
        "heikin": 9.63,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 7.256
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 51,
        "ouatsu": 65.808,
        "saikou": 9.7,
        "heikin": 9.03,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 6.421
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 51,
        "ouatsu": 65.808,
        "saikou": 9.7,
        "heikin": 9.03,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.956
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 51,
        "ouatsu": 107.208,
        "saikou": 9.91,
        "heikin": 9.61,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.95
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 51,
        "ouatsu": 65.808,
        "saikou": 9.7,
        "heikin": 9.04,
        "boshuAvg30d": 51.0,
        "heikinAvg30d": 5.597
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 50,
        "ouatsu": 108.098,
        "saikou": 10,
        "heikin": 7.95,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.446
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 50,
        "ouatsu": 62.808,
        "saikou": 9.6,
        "heikin": 9.02,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.357
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 50,
        "ouatsu": 111.098,
        "saikou": 9.91,
        "heikin": 9.6,
        "boshuAvg30d": 50.0,
        "heikinAvg30d": 5.68
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 50,
        "ouatsu": 111.098,
        "saikou": 9.91,
        "heikin": 9.51,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 6.09
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 50,
        "ouatsu": 65.808,
        "saikou": 9.7,
        "heikin": 8.4,
        "boshuAvg30d": 50.7,
        "heikinAvg30d": 5.975
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 50,
        "ouatsu": 65.808,
        "saikou": 9.7,
        "heikin": 8.47,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 5.782
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 49,
        "ouatsu": 109.198,
        "saikou": 9.91,
        "heikin": 9.24,
        "boshuAvg30d": 50.4,
        "heikinAvg30d": 5.705
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 50,
        "ouatsu": 107.208,
        "saikou": 9.91,
        "heikin": 9.32,
        "boshuAvg30d": 51.4,
        "heikinAvg30d": 5.277
      }
    ],
    "東北": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 34,
        "ouatsu": 79.045,
        "saikou": 7.49,
        "heikin": 7.49,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 4.551
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 34,
        "ouatsu": 66.475,
        "saikou": 7.93,
        "heikin": 7.38,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 4.821
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 34,
        "ouatsu": 66.475,
        "saikou": 8.04,
        "heikin": 7.48,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 5.082
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 34,
        "ouatsu": 68.435,
        "saikou": 7.59,
        "heikin": 7.59,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 4.948
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 33,
        "ouatsu": 82.97,
        "saikou": 7.59,
        "heikin": 7.04,
        "boshuAvg30d": 111.0,
        "heikinAvg30d": 4.651
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 34,
        "ouatsu": 70.5,
        "saikou": 8.05,
        "heikin": 7.47,
        "boshuAvg30d": 111.3,
        "heikinAvg30d": 4.521
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 119,
        "ouatsu": 78.02,
        "saikou": 8.02,
        "heikin": 4.95,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 4.187
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 119,
        "ouatsu": 81.516,
        "saikou": 7.93,
        "heikin": 4.9,
        "boshuAvg30d": 122.5,
        "heikinAvg30d": 3.818
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 119,
        "ouatsu": 85.414,
        "saikou": 7.59,
        "heikin": 4.8,
        "boshuAvg30d": 121.8,
        "heikinAvg30d": 3.915
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 119,
        "ouatsu": 74.464,
        "saikou": 7.48,
        "heikin": 6.46,
        "boshuAvg30d": 122.5,
        "heikinAvg30d": 4.058
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 119,
        "ouatsu": 100.394,
        "saikou": 7.46,
        "heikin": 5.7,
        "boshuAvg30d": 122.5,
        "heikinAvg30d": 3.906
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 119,
        "ouatsu": 100.394,
        "saikou": 7.48,
        "heikin": 5.93,
        "boshuAvg30d": 122.5,
        "heikinAvg30d": 3.771
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 126,
        "ouatsu": 135.164,
        "saikou": 10,
        "heikin": 4.02,
        "boshuAvg30d": 129.5,
        "heikinAvg30d": 3.952
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 129,
        "ouatsu": 131.668,
        "saikou": 6.78,
        "heikin": 4.1,
        "boshuAvg30d": 132.5,
        "heikinAvg30d": 3.878
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 132,
        "ouatsu": 134.968,
        "saikou": 6.38,
        "heikin": 4.03,
        "boshuAvg30d": 136.2,
        "heikinAvg30d": 4.347
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 134,
        "ouatsu": 145.468,
        "saikou": 5.82,
        "heikin": 3.61,
        "boshuAvg30d": 138.2,
        "heikinAvg30d": 4.495
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 134,
        "ouatsu": 146.968,
        "saikou": 6.61,
        "heikin": 3.25,
        "boshuAvg30d": 138.2,
        "heikinAvg30d": 4.552
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 134,
        "ouatsu": 145.468,
        "saikou": 6.88,
        "heikin": 3.15,
        "boshuAvg30d": 138.2,
        "heikinAvg30d": 4.728
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 141,
        "ouatsu": 158.999,
        "saikou": 10,
        "heikin": 4.9,
        "boshuAvg30d": 77.1,
        "heikinAvg30d": 4.372
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 142,
        "ouatsu": 158.999,
        "saikou": 10,
        "heikin": 4.45,
        "boshuAvg30d": 78.1,
        "heikinAvg30d": 4.539
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 144,
        "ouatsu": 129.559,
        "saikou": 6.04,
        "heikin": 3.7,
        "boshuAvg30d": 77.2,
        "heikinAvg30d": 4.988
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 145,
        "ouatsu": 87.504,
        "saikou": 10,
        "heikin": 3.41,
        "boshuAvg30d": 78.2,
        "heikinAvg30d": 5.057
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 146,
        "ouatsu": 93.259,
        "saikou": 10,
        "heikin": 4.05,
        "boshuAvg30d": 78.5,
        "heikinAvg30d": 5.259
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 146,
        "ouatsu": 103.359,
        "saikou": 10,
        "heikin": 3.87,
        "boshuAvg30d": 78.5,
        "heikinAvg30d": 5.181
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 142,
        "ouatsu": 103.263,
        "saikou": 6.45,
        "heikin": 4.29,
        "boshuAvg30d": 76.7,
        "heikinAvg30d": 5.666
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 142,
        "ouatsu": 125.463,
        "saikou": 8.55,
        "heikin": 5.15,
        "boshuAvg30d": 76.7,
        "heikinAvg30d": 5.325
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 142,
        "ouatsu": 125.529,
        "saikou": 9.01,
        "heikin": 5.23,
        "boshuAvg30d": 76.7,
        "heikinAvg30d": 4.835
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 141,
        "ouatsu": 127.459,
        "saikou": 9.17,
        "heikin": 5.36,
        "boshuAvg30d": 75.7,
        "heikinAvg30d": 4.904
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 142,
        "ouatsu": 114.859,
        "saikou": 8.87,
        "heikin": 5.24,
        "boshuAvg30d": 76.0,
        "heikinAvg30d": 4.804
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 140,
        "ouatsu": 144.599,
        "saikou": 8.87,
        "heikin": 5.21,
        "boshuAvg30d": 74.7,
        "heikinAvg30d": 3.864
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 136,
        "ouatsu": 118.949,
        "saikou": 7.18,
        "heikin": 3.65,
        "boshuAvg30d": 138.1,
        "heikinAvg30d": 3.583
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 136,
        "ouatsu": 118.949,
        "saikou": 8.69,
        "heikin": 3.96,
        "boshuAvg30d": 138.1,
        "heikinAvg30d": 3.613
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 136,
        "ouatsu": 106.949,
        "saikou": 4.1,
        "heikin": 3.05,
        "boshuAvg30d": 138.1,
        "heikinAvg30d": 3.602
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 135,
        "ouatsu": 73.713,
        "saikou": 6.94,
        "heikin": 3.72,
        "boshuAvg30d": 137.8,
        "heikinAvg30d": 3.194
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 134,
        "ouatsu": 80.628,
        "saikou": 4.87,
        "heikin": 3.06,
        "boshuAvg30d": 136.8,
        "heikinAvg30d": 3.706
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 132,
        "ouatsu": 79.128,
        "saikou": 4.1,
        "heikin": 2.94,
        "boshuAvg30d": 134.8,
        "heikinAvg30d": 3.071
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 131,
        "ouatsu": 92.628,
        "saikou": 6.84,
        "heikin": 3.5,
        "boshuAvg30d": 134.5,
        "heikinAvg30d": 2.965
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 131,
        "ouatsu": 91.128,
        "saikou": 6.83,
        "heikin": 3.53,
        "boshuAvg30d": 134.5,
        "heikinAvg30d": 2.805
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 131,
        "ouatsu": 90.828,
        "saikou": 6.78,
        "heikin": 3.51,
        "boshuAvg30d": 134.5,
        "heikinAvg30d": 2.915
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 131,
        "ouatsu": 90.828,
        "saikou": 10,
        "heikin": 4.35,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 2.967
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 130,
        "ouatsu": 118.413,
        "saikou": 7.14,
        "heikin": 3.6,
        "boshuAvg30d": 133.5,
        "heikinAvg30d": 3.173
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 131,
        "ouatsu": 131.013,
        "saikou": 7.04,
        "heikin": 3.61,
        "boshuAvg30d": 133.8,
        "heikinAvg30d": 3.286
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 42,
        "ouatsu": 122.968,
        "saikou": 3.23,
        "heikin": 2.4,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 2.586
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 42,
        "ouatsu": 98.398,
        "saikou": 5.44,
        "heikin": 3.3,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 2.992
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 42,
        "ouatsu": 110.968,
        "saikou": 5.45,
        "heikin": 3.19,
        "boshuAvg30d": 47.7,
        "heikinAvg30d": 3.163
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 41,
        "ouatsu": 70.948,
        "saikou": 6.43,
        "heikin": 5.97,
        "boshuAvg30d": 46.7,
        "heikinAvg30d": 3.999
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 39,
        "ouatsu": 72.598,
        "saikou": 6.71,
        "heikin": 5.87,
        "boshuAvg30d": 45.4,
        "heikinAvg30d": 4.271
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 39,
        "ouatsu": 71.098,
        "saikou": 7,
        "heikin": 6.13,
        "boshuAvg30d": 44.7,
        "heikinAvg30d": 5.174
      }
    ],
    "東京": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 136,
        "ouatsu": 639.139,
        "saikou": 1.24,
        "heikin": 0.59,
        "boshuAvg30d": 199.4,
        "heikinAvg30d": 1.184
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 136,
        "ouatsu": 592.028,
        "saikou": 1.17,
        "heikin": 0.66,
        "boshuAvg30d": 199.4,
        "heikinAvg30d": 1.193
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 136,
        "ouatsu": 590.925,
        "saikou": 0.54,
        "heikin": 0.42,
        "boshuAvg30d": 199.4,
        "heikinAvg30d": 1.208
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 135,
        "ouatsu": 604.518,
        "saikou": 0.72,
        "heikin": 0.47,
        "boshuAvg30d": 199.1,
        "heikinAvg30d": 1.064
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 134,
        "ouatsu": 584.549,
        "saikou": 0.55,
        "heikin": 0.36,
        "boshuAvg30d": 197.4,
        "heikinAvg30d": 1.058
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 133,
        "ouatsu": 545.794,
        "saikou": 0.71,
        "heikin": 0.37,
        "boshuAvg30d": 197.1,
        "heikinAvg30d": 1.189
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 131,
        "ouatsu": 560.064,
        "saikou": 0.59,
        "heikin": 0.41,
        "boshuAvg30d": 195.1,
        "heikinAvg30d": 1.11
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 133,
        "ouatsu": 425.857,
        "saikou": 0.61,
        "heikin": 0.42,
        "boshuAvg30d": 197.1,
        "heikinAvg30d": 1.211
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 133,
        "ouatsu": 427.591,
        "saikou": 0.73,
        "heikin": 0.48,
        "boshuAvg30d": 197.1,
        "heikinAvg30d": 1.172
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 134,
        "ouatsu": 446.759,
        "saikou": 0.97,
        "heikin": 0.47,
        "boshuAvg30d": 198.1,
        "heikinAvg30d": 1.298
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 134,
        "ouatsu": 497.958,
        "saikou": 0.55,
        "heikin": 0.37,
        "boshuAvg30d": 198.1,
        "heikinAvg30d": 1.339
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 134,
        "ouatsu": 398.93,
        "saikou": 0.39,
        "heikin": 0.33,
        "boshuAvg30d": 198.1,
        "heikinAvg30d": 1.43
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 155,
        "ouatsu": 276.996,
        "saikou": 1.37,
        "heikin": 0.69,
        "boshuAvg30d": 218.4,
        "heikinAvg30d": 1.89
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 163,
        "ouatsu": 393.145,
        "saikou": 2.44,
        "heikin": 1.38,
        "boshuAvg30d": 226.4,
        "heikinAvg30d": 2.278
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 168,
        "ouatsu": 345.568,
        "saikou": 2.84,
        "heikin": 1.21,
        "boshuAvg30d": 230.7,
        "heikinAvg30d": 2.473
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 172,
        "ouatsu": 245.267,
        "saikou": 2.87,
        "heikin": 1.39,
        "boshuAvg30d": 235.4,
        "heikinAvg30d": 2.274
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 172,
        "ouatsu": 391.002,
        "saikou": 3.18,
        "heikin": 1.42,
        "boshuAvg30d": 235.4,
        "heikinAvg30d": 1.837
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 172,
        "ouatsu": 376.3,
        "saikou": 3.78,
        "heikin": 1.59,
        "boshuAvg30d": 235.4,
        "heikinAvg30d": 2.335
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 163,
        "ouatsu": 274.768,
        "saikou": 2.65,
        "heikin": 1.28,
        "boshuAvg30d": 225.7,
        "heikinAvg30d": 1.934
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 163,
        "ouatsu": 279.177,
        "saikou": 2.66,
        "heikin": 1.4,
        "boshuAvg30d": 225.7,
        "heikinAvg30d": 1.752
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 163,
        "ouatsu": 249.776,
        "saikou": 7.07,
        "heikin": 1.51,
        "boshuAvg30d": 225.7,
        "heikinAvg30d": 1.67
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 162,
        "ouatsu": 279.654,
        "saikou": 7.3,
        "heikin": 1.9,
        "boshuAvg30d": 225.4,
        "heikinAvg30d": 1.71
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 158,
        "ouatsu": 294.998,
        "saikou": 7.33,
        "heikin": 1.86,
        "boshuAvg30d": 221.8,
        "heikinAvg30d": 1.769
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 159,
        "ouatsu": 385.234,
        "saikou": 7.98,
        "heikin": 2.84,
        "boshuAvg30d": 222.1,
        "heikinAvg30d": 1.851
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 159,
        "ouatsu": 259.562,
        "saikou": 2.02,
        "heikin": 1.17,
        "boshuAvg30d": 220.7,
        "heikinAvg30d": 1.242
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 159,
        "ouatsu": 284.074,
        "saikou": 0.86,
        "heikin": 0.66,
        "boshuAvg30d": 220.7,
        "heikinAvg30d": 1.24
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 159,
        "ouatsu": 351.386,
        "saikou": 1.19,
        "heikin": 0.77,
        "boshuAvg30d": 220.7,
        "heikinAvg30d": 1.53
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 158,
        "ouatsu": 316.656,
        "saikou": 3.27,
        "heikin": 1,
        "boshuAvg30d": 220.4,
        "heikinAvg30d": 1.439
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 158,
        "ouatsu": 284.711,
        "saikou": 3.03,
        "heikin": 1,
        "boshuAvg30d": 219.7,
        "heikinAvg30d": 1.55
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 158,
        "ouatsu": 304.457,
        "saikou": 2.9,
        "heikin": 1.06,
        "boshuAvg30d": 219.7,
        "heikinAvg30d": 1.763
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 157,
        "ouatsu": 322.784,
        "saikou": 3.16,
        "heikin": 1.14,
        "boshuAvg30d": 218.3,
        "heikinAvg30d": 1.801
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 157,
        "ouatsu": 325.998,
        "saikou": 4.19,
        "heikin": 0.93,
        "boshuAvg30d": 218.3,
        "heikinAvg30d": 1.749
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 157,
        "ouatsu": 406.031,
        "saikou": 3.51,
        "heikin": 1.51,
        "boshuAvg30d": 218.3,
        "heikinAvg30d": 1.664
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 157,
        "ouatsu": 314.129,
        "saikou": 2.3,
        "heikin": 1.37,
        "boshuAvg30d": 218.3,
        "heikinAvg30d": 1.741
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 157,
        "ouatsu": 305,
        "saikou": 1.38,
        "heikin": 0.91,
        "boshuAvg30d": 218.3,
        "heikinAvg30d": 1.762
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 157,
        "ouatsu": 308.926,
        "saikou": 0.82,
        "heikin": 0.64,
        "boshuAvg30d": 214.5,
        "heikinAvg30d": 1.793
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 157,
        "ouatsu": 408.349,
        "saikou": 0.68,
        "heikin": 0.53,
        "boshuAvg30d": 215.9,
        "heikinAvg30d": 1.529
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 157,
        "ouatsu": 435.846,
        "saikou": 2.95,
        "heikin": 0.67,
        "boshuAvg30d": 215.9,
        "heikinAvg30d": 1.528
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 157,
        "ouatsu": 442.846,
        "saikou": 2.92,
        "heikin": 0.48,
        "boshuAvg30d": 215.9,
        "heikinAvg30d": 1.479
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 156,
        "ouatsu": 328.474,
        "saikou": 1.73,
        "heikin": 0.87,
        "boshuAvg30d": 215.6,
        "heikinAvg30d": 1.382
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 156,
        "ouatsu": 429.869,
        "saikou": 3.41,
        "heikin": 0.91,
        "boshuAvg30d": 214.9,
        "heikinAvg30d": 1.427
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 156,
        "ouatsu": 361.957,
        "saikou": 2.97,
        "heikin": 0.46,
        "boshuAvg30d": 214.9,
        "heikinAvg30d": 1.557
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 155,
        "ouatsu": 335.14,
        "saikou": 1.22,
        "heikin": 0.46,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.367
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 155,
        "ouatsu": 358.112,
        "saikou": 2.03,
        "heikin": 0.76,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.353
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 155,
        "ouatsu": 317.604,
        "saikou": 1.56,
        "heikin": 0.58,
        "boshuAvg30d": 213.9,
        "heikinAvg30d": 1.42
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 153,
        "ouatsu": 348.489,
        "saikou": 2.92,
        "heikin": 1.06,
        "boshuAvg30d": 211.9,
        "heikinAvg30d": 1.597
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 151,
        "ouatsu": 291.264,
        "saikou": 2.81,
        "heikin": 0.92,
        "boshuAvg30d": 209.9,
        "heikinAvg30d": 1.731
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 150,
        "ouatsu": 291.375,
        "saikou": 2.09,
        "heikin": 1,
        "boshuAvg30d": 208.9,
        "heikinAvg30d": 1.586
      }
    ],
    "中部": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 49,
        "ouatsu": 293.812,
        "saikou": 9.47,
        "heikin": 1.63,
        "boshuAvg30d": 124.0,
        "heikinAvg30d": 2.076
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 49,
        "ouatsu": 253.037,
        "saikou": 9.47,
        "heikin": 2.69,
        "boshuAvg30d": 124.0,
        "heikinAvg30d": 1.832
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 49,
        "ouatsu": 270.837,
        "saikou": 9.47,
        "heikin": 2.71,
        "boshuAvg30d": 124.0,
        "heikinAvg30d": 1.841
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 49,
        "ouatsu": 299.747,
        "saikou": 9.47,
        "heikin": 2.75,
        "boshuAvg30d": 123.3,
        "heikinAvg30d": 1.875
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 48,
        "ouatsu": 281.652,
        "saikou": 9.47,
        "heikin": 2.74,
        "boshuAvg30d": 123.0,
        "heikinAvg30d": 1.926
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 48,
        "ouatsu": 295.348,
        "saikou": 9.47,
        "heikin": 2.53,
        "boshuAvg30d": 122.3,
        "heikinAvg30d": 1.947
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 46,
        "ouatsu": 328.848,
        "saikou": 9.47,
        "heikin": 2.79,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 1.919
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 46,
        "ouatsu": 307.023,
        "saikou": 5.11,
        "heikin": 2.34,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 1.899
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 46,
        "ouatsu": 344.114,
        "saikou": 9.47,
        "heikin": 2.39,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 1.801
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 46,
        "ouatsu": 349.845,
        "saikou": 8.47,
        "heikin": 2.07,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 1.853
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 46,
        "ouatsu": 349.845,
        "saikou": 8.47,
        "heikin": 1.85,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 1.763
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 46,
        "ouatsu": 348.345,
        "saikou": 8.47,
        "heikin": 1.95,
        "boshuAvg30d": 121.0,
        "heikinAvg30d": 1.794
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 56,
        "ouatsu": 344.145,
        "saikou": 7.47,
        "heikin": 2.07,
        "boshuAvg30d": 131.0,
        "heikinAvg30d": 2.067
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 60,
        "ouatsu": 405.361,
        "saikou": 7.47,
        "heikin": 1.8,
        "boshuAvg30d": 135.7,
        "heikinAvg30d": 2.311
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 63,
        "ouatsu": 399.438,
        "saikou": 5.54,
        "heikin": 2.01,
        "boshuAvg30d": 138.7,
        "heikinAvg30d": 2.461
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 65,
        "ouatsu": 464.894,
        "saikou": 4.38,
        "heikin": 1.43,
        "boshuAvg30d": 140.7,
        "heikinAvg30d": 2.418
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 65,
        "ouatsu": 487.162,
        "saikou": 3.3,
        "heikin": 1.24,
        "boshuAvg30d": 140.7,
        "heikinAvg30d": 2.439
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 65,
        "ouatsu": 503.393,
        "saikou": 3.3,
        "heikin": 1.28,
        "boshuAvg30d": 140.7,
        "heikinAvg30d": 2.484
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 70,
        "ouatsu": 487.982,
        "saikou": 2.43,
        "heikin": 1.32,
        "boshuAvg30d": 145.7,
        "heikinAvg30d": 2.389
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 70,
        "ouatsu": 499.579,
        "saikou": 1.5,
        "heikin": 1.25,
        "boshuAvg30d": 145.7,
        "heikinAvg30d": 3.253
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 71,
        "ouatsu": 505.557,
        "saikou": 3.23,
        "heikin": 1.25,
        "boshuAvg30d": 146.0,
        "heikinAvg30d": 3.479
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 70,
        "ouatsu": 507.457,
        "saikou": 1.38,
        "heikin": 1.27,
        "boshuAvg30d": 145.7,
        "heikinAvg30d": 3.444
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 70,
        "ouatsu": 487.794,
        "saikou": 1.52,
        "heikin": 1.14,
        "boshuAvg30d": 145.0,
        "heikinAvg30d": 3.359
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 69,
        "ouatsu": 487.794,
        "saikou": 1.5,
        "heikin": 1.13,
        "boshuAvg30d": 144.0,
        "heikinAvg30d": 3.635
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 65,
        "ouatsu": 478.223,
        "saikou": 1.18,
        "heikin": 1.09,
        "boshuAvg30d": 140.0,
        "heikinAvg30d": 4.013
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 65,
        "ouatsu": 482.23,
        "saikou": 1.17,
        "heikin": 1.08,
        "boshuAvg30d": 140.0,
        "heikinAvg30d": 3.994
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 65,
        "ouatsu": 487.883,
        "saikou": 2.67,
        "heikin": 1.17,
        "boshuAvg30d": 140.0,
        "heikinAvg30d": 2.732
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 64,
        "ouatsu": 489.873,
        "saikou": 4.3,
        "heikin": 1.58,
        "boshuAvg30d": 139.7,
        "heikinAvg30d": 2.667
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 64,
        "ouatsu": 478.042,
        "saikou": 4.02,
        "heikin": 1.5,
        "boshuAvg30d": 139.7,
        "heikinAvg30d": 2.716
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 64,
        "ouatsu": 481.954,
        "saikou": 4.4,
        "heikin": 1.54,
        "boshuAvg30d": 139.7,
        "heikinAvg30d": 2.877
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 63,
        "ouatsu": 487.875,
        "saikou": 4.14,
        "heikin": 1.57,
        "boshuAvg30d": 138.0,
        "heikinAvg30d": 3.026
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 63,
        "ouatsu": 524.059,
        "saikou": 5.98,
        "heikin": 1.36,
        "boshuAvg30d": 138.0,
        "heikinAvg30d": 3.016
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 63,
        "ouatsu": 482.364,
        "saikou": 1.76,
        "heikin": 1.06,
        "boshuAvg30d": 138.0,
        "heikinAvg30d": 3.159
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 62,
        "ouatsu": 485.865,
        "saikou": 2.62,
        "heikin": 0.99,
        "boshuAvg30d": 137.0,
        "heikinAvg30d": 3.896
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 62,
        "ouatsu": 491.753,
        "saikou": 2.47,
        "heikin": 0.95,
        "boshuAvg30d": 137.0,
        "heikinAvg30d": 3.849
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 62,
        "ouatsu": 487.973,
        "saikou": 2.5,
        "heikin": 1.05,
        "boshuAvg30d": 136.3,
        "heikinAvg30d": 3.192
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 61,
        "ouatsu": 455.64,
        "saikou": 3.99,
        "heikin": 1.3,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 3.519
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 60,
        "ouatsu": 455.64,
        "saikou": 6.17,
        "heikin": 1.65,
        "boshuAvg30d": 134.3,
        "heikinAvg30d": 3.446
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 61,
        "ouatsu": 482.338,
        "saikou": 6.15,
        "heikin": 1.18,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 2.661
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 61,
        "ouatsu": 497.328,
        "saikou": 6.12,
        "heikin": 1.28,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 2.671
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 61,
        "ouatsu": 476.808,
        "saikou": 6.18,
        "heikin": 1.21,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 2.497
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 61,
        "ouatsu": 485.809,
        "saikou": 2.33,
        "heikin": 0.9,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 2.311
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 62,
        "ouatsu": 381.102,
        "saikou": 5.88,
        "heikin": 1.16,
        "boshuAvg30d": 136.3,
        "heikinAvg30d": 2.232
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 62,
        "ouatsu": 426.827,
        "saikou": 5.88,
        "heikin": 1.18,
        "boshuAvg30d": 136.3,
        "heikinAvg30d": 2.458
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 62,
        "ouatsu": 379.21,
        "saikou": 5.88,
        "heikin": 1.12,
        "boshuAvg30d": 136.3,
        "heikinAvg30d": 2.506
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 61,
        "ouatsu": 380.81,
        "saikou": 5.88,
        "heikin": 1.46,
        "boshuAvg30d": 134.6,
        "heikinAvg30d": 2.297
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 59,
        "ouatsu": 384.709,
        "saikou": 6.13,
        "heikin": 1.39,
        "boshuAvg30d": 133.3,
        "heikinAvg30d": 2.267
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 56,
        "ouatsu": 389.962,
        "saikou": 4,
        "heikin": 1.76,
        "boshuAvg30d": 130.3,
        "heikinAvg30d": 2.092
      }
    ],
    "北陸": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 8.95,
        "heikin": 5.76,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 5.048
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 9.99,
        "heikin": 5.96,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 3.976
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 60,
        "ouatsu": 36.9,
        "saikou": 8.35,
        "heikin": 3.1,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 3.506
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 9.99,
        "heikin": 3.46,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.568
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 59,
        "ouatsu": 38.898,
        "saikou": 9.99,
        "heikin": 3.46,
        "boshuAvg30d": 59.7,
        "heikinAvg30d": 4.206
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 9.99,
        "heikin": 6.89,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.282
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 60,
        "ouatsu": 38.898,
        "saikou": 9.99,
        "heikin": 6.8,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 6.119
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 60,
        "ouatsu": 17.622,
        "saikou": 6.85,
        "heikin": 6.76,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 5.126
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 6,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.12
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 7.62,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.983
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.572
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 60,
        "ouatsu": 3.898,
        "saikou": 9.99,
        "heikin": 7.11,
        "boshuAvg30d": 60.7,
        "heikinAvg30d": 4.878
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 8.45,
        "heikin": 8.45,
        "boshuAvg30d": 64.7,
        "heikinAvg30d": 5.823
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 4.4,
        "heikin": 4.4,
        "boshuAvg30d": 65.7,
        "heikinAvg30d": 5.544
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 6.15,
        "heikin": 6.15,
        "boshuAvg30d": 67.0,
        "heikinAvg30d": 6.01
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.7,
        "heikinAvg30d": 5.248
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.7,
        "heikinAvg30d": 6.743
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 67,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 67.7,
        "heikinAvg30d": 5.819
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.513
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.498
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.758
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.393
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.533
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.314
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 4.491
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 5.451
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.782
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 6.58
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 7.545
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 68,
        "ouatsu": 6.937,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.7,
        "heikinAvg30d": 7.711
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.4,
        "heikinAvg30d": 7.962
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 7.738
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 7.266
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 6.479
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 6.788
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 6.643
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.196
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.42
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 70,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 70.0,
        "heikinAvg30d": 6.723
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 69,
        "ouatsu": 3.898,
        "saikou": 8.25,
        "heikin": 8.25,
        "boshuAvg30d": 69.7,
        "heikinAvg30d": 7.046
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 68,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 68.0,
        "heikinAvg30d": 6.679
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 6.157
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 7.35,
        "heikin": 7.35,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 5.657
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 4.948
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 66,
        "ouatsu": 3.898,
        "saikou": 7.4,
        "heikin": 7.4,
        "boshuAvg30d": 66.7,
        "heikinAvg30d": 6.282
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 5.85,
        "heikin": 5.85,
        "boshuAvg30d": 65.7,
        "heikinAvg30d": 5.982
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 65,
        "ouatsu": 3.898,
        "saikou": 6.7,
        "heikin": 6.7,
        "boshuAvg30d": 65.7,
        "heikinAvg30d": 6.155
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 64,
        "ouatsu": 3.898,
        "saikou": 4.45,
        "heikin": 4.45,
        "boshuAvg30d": 64.7,
        "heikinAvg30d": 4.293
      }
    ],
    "関西": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 269,
        "ouatsu": 153.037,
        "saikou": 8.5,
        "heikin": 2.91,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 3.453
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 269,
        "ouatsu": 131.079,
        "saikou": 9.99,
        "heikin": 3.94,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 2.758
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 269,
        "ouatsu": 127.121,
        "saikou": 9.99,
        "heikin": 3.74,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 2.885
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 269,
        "ouatsu": 127.103,
        "saikou": 9.99,
        "heikin": 3.49,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 2.822
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 268,
        "ouatsu": 107.489,
        "saikou": 9.99,
        "heikin": 4.17,
        "boshuAvg30d": 257.5,
        "heikinAvg30d": 3.237
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 268,
        "ouatsu": 58.214,
        "saikou": 9.99,
        "heikin": 6.47,
        "boshuAvg30d": 257.5,
        "heikinAvg30d": 3.855
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 268,
        "ouatsu": 115.574,
        "saikou": 8.5,
        "heikin": 4.42,
        "boshuAvg30d": 257.5,
        "heikinAvg30d": 4.231
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 268,
        "ouatsu": 115.574,
        "saikou": 8.5,
        "heikin": 4.19,
        "boshuAvg30d": 257.5,
        "heikinAvg30d": 4.383
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 268,
        "ouatsu": 104.364,
        "saikou": 8.5,
        "heikin": 3.87,
        "boshuAvg30d": 258.2,
        "heikinAvg30d": 4.057
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 269,
        "ouatsu": 119.364,
        "saikou": 9.99,
        "heikin": 4.17,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 3.628
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 269,
        "ouatsu": 138.978,
        "saikou": 8.5,
        "heikin": 3.72,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 3.617
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 269,
        "ouatsu": 115.478,
        "saikou": 8.5,
        "heikin": 3.99,
        "boshuAvg30d": 258.5,
        "heikinAvg30d": 3.547
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 279,
        "ouatsu": 119.364,
        "saikou": 9.99,
        "heikin": 4.67,
        "boshuAvg30d": 268.5,
        "heikinAvg30d": 3.86
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 283,
        "ouatsu": 119.364,
        "saikou": 7.08,
        "heikin": 3.7,
        "boshuAvg30d": 272.5,
        "heikinAvg30d": 4.188
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 287,
        "ouatsu": 119.364,
        "saikou": 6.15,
        "heikin": 3.16,
        "boshuAvg30d": 277.2,
        "heikinAvg30d": 4.937
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 290,
        "ouatsu": 115.478,
        "saikou": 3.85,
        "heikin": 2.64,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 4.902
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 290,
        "ouatsu": 125.358,
        "saikou": 3.14,
        "heikin": 2.52,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 4.995
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 290,
        "ouatsu": 125.358,
        "saikou": 3,
        "heikin": 2.23,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 5.436
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 292,
        "ouatsu": 125.358,
        "saikou": 2.8,
        "heikin": 2.13,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 5.474
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 292,
        "ouatsu": 125.358,
        "saikou": 2.96,
        "heikin": 2.44,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 5.488
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 292,
        "ouatsu": 123.373,
        "saikou": 2.8,
        "heikin": 2.38,
        "boshuAvg30d": 281.5,
        "heikinAvg30d": 5.389
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 291,
        "ouatsu": 123.373,
        "saikou": 3.05,
        "heikin": 2.48,
        "boshuAvg30d": 280.5,
        "heikinAvg30d": 5.115
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 290,
        "ouatsu": 148.969,
        "saikou": 2.77,
        "heikin": 1.87,
        "boshuAvg30d": 278.8,
        "heikinAvg30d": 4.917
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 290,
        "ouatsu": 168.583,
        "saikou": 2.8,
        "heikin": 1.41,
        "boshuAvg30d": 279.5,
        "heikinAvg30d": 4.635
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 289,
        "ouatsu": 247.031,
        "saikou": 2.03,
        "heikin": 0.59,
        "boshuAvg30d": 277.8,
        "heikinAvg30d": 4.098
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 289,
        "ouatsu": 252.449,
        "saikou": 2.03,
        "heikin": 0.48,
        "boshuAvg30d": 277.8,
        "heikinAvg30d": 4.224
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 289,
        "ouatsu": 145.179,
        "saikou": 2.8,
        "heikin": 1.69,
        "boshuAvg30d": 277.8,
        "heikinAvg30d": 5.058
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 289,
        "ouatsu": 76.083,
        "saikou": 2.72,
        "heikin": 2.72,
        "boshuAvg30d": 277.8,
        "heikinAvg30d": 6.047
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 289,
        "ouatsu": 80.521,
        "saikou": 2.72,
        "heikin": 0.88,
        "boshuAvg30d": 277.8,
        "heikinAvg30d": 6.674
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 289,
        "ouatsu": 97.754,
        "saikou": 2.72,
        "heikin": 0.55,
        "boshuAvg30d": 277.8,
        "heikinAvg30d": 6.684
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 288,
        "ouatsu": 96.071,
        "saikou": 0.39,
        "heikin": 0.39,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 6.322
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 288,
        "ouatsu": 70.59,
        "saikou": 0.38,
        "heikin": 0.38,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 6.364
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 288,
        "ouatsu": 72.273,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 5.567
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 288,
        "ouatsu": 74.143,
        "saikou": 2.95,
        "heikin": 2.81,
        "boshuAvg30d": 277.5,
        "heikinAvg30d": 5.193
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 287,
        "ouatsu": 74.143,
        "saikou": 2.85,
        "heikin": 2.72,
        "boshuAvg30d": 277.2,
        "heikinAvg30d": 5.59
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 286,
        "ouatsu": 74.143,
        "saikou": 0,
        "heikin": 0,
        "boshuAvg30d": 276.2,
        "heikinAvg30d": 5.64
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 286,
        "ouatsu": 83.233,
        "saikou": 2.72,
        "heikin": 0.7,
        "boshuAvg30d": 274.8,
        "heikinAvg30d": 5.836
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 286,
        "ouatsu": 111.409,
        "saikou": 7.06,
        "heikin": 1.41,
        "boshuAvg30d": 274.8,
        "heikinAvg30d": 5.961
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 286,
        "ouatsu": 74.143,
        "saikou": 7.63,
        "heikin": 7.13,
        "boshuAvg30d": 274.8,
        "heikinAvg30d": 6.164
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 285,
        "ouatsu": 74.143,
        "saikou": 8.27,
        "heikin": 7.15,
        "boshuAvg30d": 273.8,
        "heikinAvg30d": 5.436
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 285,
        "ouatsu": 72.158,
        "saikou": 8.08,
        "heikin": 7.08,
        "boshuAvg30d": 273.1,
        "heikinAvg30d": 5.757
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 285,
        "ouatsu": 123.373,
        "saikou": 5.15,
        "heikin": 2.58,
        "boshuAvg30d": 273.8,
        "heikinAvg30d": 5.0
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 285,
        "ouatsu": 125.358,
        "saikou": 7.99,
        "heikin": 4.34,
        "boshuAvg30d": 273.8,
        "heikinAvg30d": 4.727
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 285,
        "ouatsu": 125.358,
        "saikou": 7.11,
        "heikin": 3.34,
        "boshuAvg30d": 273.8,
        "heikinAvg30d": 4.615
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 285,
        "ouatsu": 125.358,
        "saikou": 7.99,
        "heikin": 4.2,
        "boshuAvg30d": 273.8,
        "heikinAvg30d": 4.658
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 283,
        "ouatsu": 212.289,
        "saikou": 6.95,
        "heikin": 4.27,
        "boshuAvg30d": 271.8,
        "heikinAvg30d": 4.595
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 281,
        "ouatsu": 125.358,
        "saikou": 8.5,
        "heikin": 4.71,
        "boshuAvg30d": 270.5,
        "heikinAvg30d": 4.343
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 278,
        "ouatsu": 123.675,
        "saikou": 5.81,
        "heikin": 2.74,
        "boshuAvg30d": 268.2,
        "heikinAvg30d": 3.79
      }
    ],
    "中国": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 143,
        "ouatsu": 197.79,
        "saikou": 4.37,
        "heikin": 3.32,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 2.268
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 143,
        "ouatsu": 197.79,
        "saikou": 3.57,
        "heikin": 2.84,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 2.13
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 143,
        "ouatsu": 187.46,
        "saikou": 3.57,
        "heikin": 2.83,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 2.131
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 143,
        "ouatsu": 189.45,
        "saikou": 3.57,
        "heikin": 2.83,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 1.899
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 143,
        "ouatsu": 189.45,
        "saikou": 3.57,
        "heikin": 2.84,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 1.907
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 143,
        "ouatsu": 201.4,
        "saikou": 4.37,
        "heikin": 3.32,
        "boshuAvg30d": 109.2,
        "heikinAvg30d": 2.128
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 144,
        "ouatsu": 217.452,
        "saikou": 3.9,
        "heikin": 2.58,
        "boshuAvg30d": 109.5,
        "heikinAvg30d": 2.464
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 144,
        "ouatsu": 217.452,
        "saikou": 3.9,
        "heikin": 2.17,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 3.077
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 144,
        "ouatsu": 219.252,
        "saikou": 6.72,
        "heikin": 5.42,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 2.798
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 144,
        "ouatsu": 219.252,
        "saikou": 8.01,
        "heikin": 5.53,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 3.009
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 144,
        "ouatsu": 217.452,
        "saikou": 8.03,
        "heikin": 5.54,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 3.353
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 144,
        "ouatsu": 217.452,
        "saikou": 8.01,
        "heikin": 5.53,
        "boshuAvg30d": 110.2,
        "heikinAvg30d": 3.279
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 146,
        "ouatsu": 219.252,
        "saikou": 8.18,
        "heikin": 5.63,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 3.405
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 147,
        "ouatsu": 219.252,
        "saikou": 8.22,
        "heikin": 5.4,
        "boshuAvg30d": 113.2,
        "heikinAvg30d": 3.856
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 148,
        "ouatsu": 219.252,
        "saikou": 7.95,
        "heikin": 5.5,
        "boshuAvg30d": 113.5,
        "heikinAvg30d": 4.038
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 149,
        "ouatsu": 219.252,
        "saikou": 7.62,
        "heikin": 5.3,
        "boshuAvg30d": 114.5,
        "heikinAvg30d": 3.644
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 149,
        "ouatsu": 219.252,
        "saikou": 8.52,
        "heikin": 5.84,
        "boshuAvg30d": 114.5,
        "heikinAvg30d": 3.968
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 149,
        "ouatsu": 219.252,
        "saikou": 8.29,
        "heikin": 5.7,
        "boshuAvg30d": 114.5,
        "heikinAvg30d": 3.232
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 152,
        "ouatsu": 217.27,
        "saikou": 5.62,
        "heikin": 3.59,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 3.114
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 153,
        "ouatsu": 215.47,
        "saikou": 4.79,
        "heikin": 3.29,
        "boshuAvg30d": 118.5,
        "heikinAvg30d": 2.886
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 154,
        "ouatsu": 215.47,
        "saikou": 4.37,
        "heikin": 2.94,
        "boshuAvg30d": 119.5,
        "heikinAvg30d": 2.915
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 155,
        "ouatsu": 191.604,
        "saikou": 4.37,
        "heikin": 3.07,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.696
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 155,
        "ouatsu": 191.604,
        "saikou": 4.37,
        "heikin": 3.32,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.801
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 155,
        "ouatsu": 191.604,
        "saikou": 4.37,
        "heikin": 3.32,
        "boshuAvg30d": 120.5,
        "heikinAvg30d": 2.573
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 153,
        "ouatsu": 179.654,
        "saikou": 3.57,
        "heikin": 2.84,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.32
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 153,
        "ouatsu": 181.454,
        "saikou": 2.67,
        "heikin": 2.29,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.388
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 153,
        "ouatsu": 193.586,
        "saikou": 4.37,
        "heikin": 3.32,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.575
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 153,
        "ouatsu": 193.586,
        "saikou": 4.79,
        "heikin": 3.58,
        "boshuAvg30d": 117.8,
        "heikinAvg30d": 2.787
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 152,
        "ouatsu": 193.586,
        "saikou": 6.02,
        "heikin": 4.33,
        "boshuAvg30d": 117.5,
        "heikinAvg30d": 2.791
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 152,
        "ouatsu": 217.452,
        "saikou": 8.02,
        "heikin": 5.48,
        "boshuAvg30d": 116.8,
        "heikinAvg30d": 3.081
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 151,
        "ouatsu": 219.252,
        "saikou": 8.85,
        "heikin": 5.8,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 3.591
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 151,
        "ouatsu": 219.252,
        "saikou": 9.26,
        "heikin": 6.29,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 4.055
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 151,
        "ouatsu": 219.252,
        "saikou": 8.85,
        "heikin": 6.04,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 4.203
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 151,
        "ouatsu": 195.386,
        "saikou": 8.22,
        "heikin": 5.63,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 4.662
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 151,
        "ouatsu": 193.586,
        "saikou": 8.23,
        "heikin": 5.64,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 5.085
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 151,
        "ouatsu": 193.586,
        "saikou": 8.12,
        "heikin": 4.97,
        "boshuAvg30d": 116.5,
        "heikinAvg30d": 4.943
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 150,
        "ouatsu": 196.266,
        "saikou": 7.95,
        "heikin": 5.29,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 5.067
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 150,
        "ouatsu": 195.266,
        "saikou": 7.8,
        "heikin": 5.4,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 4.618
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 150,
        "ouatsu": 195.266,
        "saikou": 8.22,
        "heikin": 5.66,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 4.394
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 150,
        "ouatsu": 197.256,
        "saikou": 7.95,
        "heikin": 5.5,
        "boshuAvg30d": 116.2,
        "heikinAvg30d": 4.121
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 150,
        "ouatsu": 221.122,
        "saikou": 8.12,
        "heikin": 5.6,
        "boshuAvg30d": 115.5,
        "heikinAvg30d": 4.38
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 150,
        "ouatsu": 219.322,
        "saikou": 7.02,
        "heikin": 4.93,
        "boshuAvg30d": 115.5,
        "heikinAvg30d": 4.325
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 149,
        "ouatsu": 219.322,
        "saikou": 7.62,
        "heikin": 5.3,
        "boshuAvg30d": 113.8,
        "heikinAvg30d": 3.868
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 149,
        "ouatsu": 219.322,
        "saikou": 6.72,
        "heikin": 4.75,
        "boshuAvg30d": 113.8,
        "heikinAvg30d": 3.375
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 149,
        "ouatsu": 219.322,
        "saikou": 8.36,
        "heikin": 6.68,
        "boshuAvg30d": 113.8,
        "heikinAvg30d": 3.23
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 148,
        "ouatsu": 219.322,
        "saikou": 6.72,
        "heikin": 5.42,
        "boshuAvg30d": 113.5,
        "heikinAvg30d": 2.892
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 147,
        "ouatsu": 221.122,
        "saikou": 5.62,
        "heikin": 4.57,
        "boshuAvg30d": 112.5,
        "heikinAvg30d": 2.986
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 146,
        "ouatsu": 221.122,
        "saikou": 4.37,
        "heikin": 3.43,
        "boshuAvg30d": 112.2,
        "heikinAvg30d": 2.368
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
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.877
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.814
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.787
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.791
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.818
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 42,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.55,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.82
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 42,
        "ouatsu": 182.3,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.813
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 42,
        "ouatsu": 173.8,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.783
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 42,
        "ouatsu": 182.3,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.84
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 42,
        "ouatsu": 182.3,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.855
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 42,
        "ouatsu": 182.3,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.866
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 42,
        "ouatsu": 182.3,
        "saikou": 1.6,
        "heikin": 0.65,
        "boshuAvg30d": 40.6,
        "heikinAvg30d": 0.868
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 45,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 0.877
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 46,
        "ouatsu": 199.3,
        "saikou": 1.07,
        "heikin": 0.54,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 0.917
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 46,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.68,
        "boshuAvg30d": 44.6,
        "heikinAvg30d": 0.909
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 47,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 0.903
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 47,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 0.903
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 47,
        "ouatsu": 185.3,
        "saikou": 1.6,
        "heikin": 0.62,
        "boshuAvg30d": 45.6,
        "heikinAvg30d": 0.821
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 49,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 1.02,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 0.831
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 50,
        "ouatsu": 98.8,
        "saikou": 1.6,
        "heikin": 0.76,
        "boshuAvg30d": 48.6,
        "heikinAvg30d": 0.832
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 51,
        "ouatsu": 112.8,
        "saikou": 1.6,
        "heikin": 0.84,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 0.815
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 51,
        "ouatsu": 112.8,
        "saikou": 1.6,
        "heikin": 0.88,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 0.873
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 51,
        "ouatsu": 165.3,
        "saikou": 1.6,
        "heikin": 0.63,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 0.904
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 51,
        "ouatsu": 165.3,
        "saikou": 1.6,
        "heikin": 0.66,
        "boshuAvg30d": 49.6,
        "heikinAvg30d": 0.903
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 51,
        "ouatsu": 165.3,
        "saikou": 1.6,
        "heikin": 0.86,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 0.904
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 51,
        "ouatsu": 165.3,
        "saikou": 1.6,
        "heikin": 0.86,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 0.911
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 51,
        "ouatsu": 165.3,
        "saikou": 1.6,
        "heikin": 1.04,
        "boshuAvg30d": 48.9,
        "heikinAvg30d": 0.869
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 50,
        "ouatsu": 165.3,
        "saikou": 1.6,
        "heikin": 0.91,
        "boshuAvg30d": 47.9,
        "heikinAvg30d": 0.843
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 49,
        "ouatsu": 165.3,
        "saikou": 1.6,
        "heikin": 0.61,
        "boshuAvg30d": 47.6,
        "heikinAvg30d": 0.812
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 49,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.71,
        "boshuAvg30d": 46.9,
        "heikinAvg30d": 0.822
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 46,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.78,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 0.909
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 46,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.58,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 0.919
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 46,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 43.9,
        "heikinAvg30d": 0.95
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 45,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 43.6,
        "heikinAvg30d": 0.864
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 45,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 42.9,
        "heikinAvg30d": 0.9
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 44,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 42.6,
        "heikinAvg30d": 0.849
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 43,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.69,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.908
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 43,
        "ouatsu": 153.283,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.874
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 43,
        "ouatsu": 153.283,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.877
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 43,
        "ouatsu": 153.283,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.902
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 43,
        "ouatsu": 151.3,
        "saikou": 1.6,
        "heikin": 0.81,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.909
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 43,
        "ouatsu": 165.3,
        "saikou": 1.07,
        "heikin": 0.61,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.912
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 43,
        "ouatsu": 187.283,
        "saikou": 1.6,
        "heikin": 1.49,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.947
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 43,
        "ouatsu": 187.283,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.938
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 43,
        "ouatsu": 187.283,
        "saikou": 1.6,
        "heikin": 1.09,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.938
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 43,
        "ouatsu": 187.283,
        "saikou": 1.6,
        "heikin": 1.47,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.907
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 43,
        "ouatsu": 187.283,
        "saikou": 1.6,
        "heikin": 1.18,
        "boshuAvg30d": 41.6,
        "heikinAvg30d": 0.932
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 43,
        "ouatsu": 187.283,
        "saikou": 1.6,
        "heikin": 0.57,
        "boshuAvg30d": 40.9,
        "heikinAvg30d": 0.9
      }
    ],
    "九州": [
      {
        "block": 1,
        "label": "00:00~00:30",
        "boshu": 162,
        "ouatsu": 199.371,
        "saikou": 6.63,
        "heikin": 4.87,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.898
      },
      {
        "block": 2,
        "label": "00:30~01:00",
        "boshu": 162,
        "ouatsu": 183.741,
        "saikou": 6.07,
        "heikin": 4.3,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.838
      },
      {
        "block": 3,
        "label": "01:00~01:30",
        "boshu": 162,
        "ouatsu": 187.215,
        "saikou": 4.49,
        "heikin": 3.32,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.782
      },
      {
        "block": 4,
        "label": "01:30~02:00",
        "boshu": 162,
        "ouatsu": 187.168,
        "saikou": 6.07,
        "heikin": 4.52,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.709
      },
      {
        "block": 5,
        "label": "02:00~02:30",
        "boshu": 162,
        "ouatsu": 189.13,
        "saikou": 6.07,
        "heikin": 4.45,
        "boshuAvg30d": 165.5,
        "heikinAvg30d": 3.433
      },
      {
        "block": 6,
        "label": "02:30~03:00",
        "boshu": 161,
        "ouatsu": 212.948,
        "saikou": 6.07,
        "heikin": 4.44,
        "boshuAvg30d": 165.2,
        "heikinAvg30d": 3.713
      },
      {
        "block": 7,
        "label": "03:00~03:30",
        "boshu": 162,
        "ouatsu": 237.582,
        "saikou": 6.13,
        "heikin": 3.96,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.395
      },
      {
        "block": 8,
        "label": "03:30~04:00",
        "boshu": 162,
        "ouatsu": 287.744,
        "saikou": 6.42,
        "heikin": 3.28,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.394
      },
      {
        "block": 9,
        "label": "04:00~04:30",
        "boshu": 162,
        "ouatsu": 292.872,
        "saikou": 6.91,
        "heikin": 4.09,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.403
      },
      {
        "block": 10,
        "label": "04:30~05:00",
        "boshu": 162,
        "ouatsu": 294.772,
        "saikou": 7.24,
        "heikin": 5.44,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.695
      },
      {
        "block": 11,
        "label": "05:00~05:30",
        "boshu": 162,
        "ouatsu": 292.883,
        "saikou": 7.33,
        "heikin": 4.72,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 3.832
      },
      {
        "block": 12,
        "label": "05:30~06:00",
        "boshu": 162,
        "ouatsu": 292.872,
        "saikou": 7.6,
        "heikin": 4.96,
        "boshuAvg30d": 166.2,
        "heikinAvg30d": 4.016
      },
      {
        "block": 13,
        "label": "06:00~06:30",
        "boshu": 165,
        "ouatsu": 290.596,
        "saikou": 8.03,
        "heikin": 6.04,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 4.22
      },
      {
        "block": 14,
        "label": "06:30~07:00",
        "boshu": 166,
        "ouatsu": 295.472,
        "saikou": 8.11,
        "heikin": 5.74,
        "boshuAvg30d": 170.2,
        "heikinAvg30d": 4.739
      },
      {
        "block": 15,
        "label": "07:00~07:30",
        "boshu": 167,
        "ouatsu": 294.496,
        "saikou": 8.73,
        "heikin": 5.57,
        "boshuAvg30d": 171.2,
        "heikinAvg30d": 4.239
      },
      {
        "block": 16,
        "label": "07:30~08:00",
        "boshu": 168,
        "ouatsu": 270.607,
        "saikou": 9.29,
        "heikin": 7.28,
        "boshuAvg30d": 172.2,
        "heikinAvg30d": 4.24
      },
      {
        "block": 17,
        "label": "08:00~08:30",
        "boshu": 168,
        "ouatsu": 332.609,
        "saikou": 9.63,
        "heikin": 6.03,
        "boshuAvg30d": 172.2,
        "heikinAvg30d": 4.395
      },
      {
        "block": 18,
        "label": "08:30~09:00",
        "boshu": 168,
        "ouatsu": 334.498,
        "saikou": 10,
        "heikin": 6.5,
        "boshuAvg30d": 172.2,
        "heikinAvg30d": 4.094
      },
      {
        "block": 19,
        "label": "09:00~09:30",
        "boshu": 172,
        "ouatsu": 304.795,
        "saikou": 10,
        "heikin": 5.4,
        "boshuAvg30d": 175.5,
        "heikinAvg30d": 3.976
      },
      {
        "block": 20,
        "label": "09:30~10:00",
        "boshu": 173,
        "ouatsu": 241.918,
        "saikou": 10,
        "heikin": 6.59,
        "boshuAvg30d": 176.5,
        "heikinAvg30d": 3.904
      },
      {
        "block": 21,
        "label": "10:00~10:30",
        "boshu": 174,
        "ouatsu": 210.894,
        "saikou": 10,
        "heikin": 7.15,
        "boshuAvg30d": 177.5,
        "heikinAvg30d": 4.09
      },
      {
        "block": 22,
        "label": "10:30~11:00",
        "boshu": 175,
        "ouatsu": 217.894,
        "saikou": 10,
        "heikin": 7.35,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 3.69
      },
      {
        "block": 23,
        "label": "11:00~11:30",
        "boshu": 175,
        "ouatsu": 222.696,
        "saikou": 10,
        "heikin": 6.91,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 3.089
      },
      {
        "block": 24,
        "label": "11:30~12:00",
        "boshu": 175,
        "ouatsu": 220.796,
        "saikou": 10,
        "heikin": 6.87,
        "boshuAvg30d": 178.5,
        "heikinAvg30d": 2.792
      },
      {
        "block": 25,
        "label": "12:00~12:30",
        "boshu": 175,
        "ouatsu": 193.292,
        "saikou": 9.46,
        "heikin": 6.37,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 2.571
      },
      {
        "block": 26,
        "label": "12:30~13:00",
        "boshu": 175,
        "ouatsu": 191.294,
        "saikou": 9.33,
        "heikin": 6.35,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 2.668
      },
      {
        "block": 27,
        "label": "13:00~13:30",
        "boshu": 175,
        "ouatsu": 213.17,
        "saikou": 10,
        "heikin": 6.65,
        "boshuAvg30d": 177.8,
        "heikinAvg30d": 3.189
      },
      {
        "block": 28,
        "label": "13:30~14:00",
        "boshu": 174,
        "ouatsu": 212.157,
        "saikou": 10,
        "heikin": 6.78,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 3.782
      },
      {
        "block": 29,
        "label": "14:00~14:30",
        "boshu": 174,
        "ouatsu": 238.997,
        "saikou": 10,
        "heikin": 6.75,
        "boshuAvg30d": 176.8,
        "heikinAvg30d": 4.249
      },
      {
        "block": 30,
        "label": "14:30~15:00",
        "boshu": 172,
        "ouatsu": 242.997,
        "saikou": 10,
        "heikin": 6.97,
        "boshuAvg30d": 174.8,
        "heikinAvg30d": 4.906
      },
      {
        "block": 31,
        "label": "15:00~15:30",
        "boshu": 168,
        "ouatsu": 275.846,
        "saikou": 10,
        "heikin": 6.95,
        "boshuAvg30d": 171.5,
        "heikinAvg30d": 4.891
      },
      {
        "block": 32,
        "label": "15:30~16:00",
        "boshu": 168,
        "ouatsu": 277.754,
        "saikou": 10,
        "heikin": 6.74,
        "boshuAvg30d": 171.5,
        "heikinAvg30d": 5.623
      },
      {
        "block": 33,
        "label": "16:00~16:30",
        "boshu": 168,
        "ouatsu": 277.854,
        "saikou": 10,
        "heikin": 5.48,
        "boshuAvg30d": 171.5,
        "heikinAvg30d": 5.992
      },
      {
        "block": 34,
        "label": "16:30~17:00",
        "boshu": 167,
        "ouatsu": 254.917,
        "saikou": 10,
        "heikin": 6.64,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 6.503
      },
      {
        "block": 35,
        "label": "17:00~17:30",
        "boshu": 167,
        "ouatsu": 258.85,
        "saikou": 10,
        "heikin": 6.78,
        "boshuAvg30d": 170.5,
        "heikinAvg30d": 6.633
      },
      {
        "block": 36,
        "label": "17:30~18:00",
        "boshu": 166,
        "ouatsu": 252.548,
        "saikou": 10,
        "heikin": 7.03,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 6.619
      },
      {
        "block": 37,
        "label": "18:00~18:30",
        "boshu": 165,
        "ouatsu": 246.112,
        "saikou": 10,
        "heikin": 6.58,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 6.78
      },
      {
        "block": 38,
        "label": "18:30~19:00",
        "boshu": 165,
        "ouatsu": 253.16,
        "saikou": 10,
        "heikin": 6.96,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 6.38
      },
      {
        "block": 39,
        "label": "19:00~19:30",
        "boshu": 165,
        "ouatsu": 249.749,
        "saikou": 9.66,
        "heikin": 6.71,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 6.509
      },
      {
        "block": 40,
        "label": "19:30~20:00",
        "boshu": 165,
        "ouatsu": 245.976,
        "saikou": 10,
        "heikin": 7.18,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 6.37
      },
      {
        "block": 41,
        "label": "20:00~20:30",
        "boshu": 165,
        "ouatsu": 257.903,
        "saikou": 10,
        "heikin": 7.14,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 5.927
      },
      {
        "block": 42,
        "label": "20:30~21:00",
        "boshu": 165,
        "ouatsu": 256.041,
        "saikou": 9.65,
        "heikin": 6.7,
        "boshuAvg30d": 167.8,
        "heikinAvg30d": 5.946
      },
      {
        "block": 43,
        "label": "21:00~21:30",
        "boshu": 165,
        "ouatsu": 273.505,
        "saikou": 9.36,
        "heikin": 6.64,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 5.795
      },
      {
        "block": 44,
        "label": "21:30~22:00",
        "boshu": 166,
        "ouatsu": 274.505,
        "saikou": 8.82,
        "heikin": 5.87,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 5.365
      },
      {
        "block": 45,
        "label": "22:00~22:30",
        "boshu": 166,
        "ouatsu": 264.956,
        "saikou": 8.64,
        "heikin": 5.75,
        "boshuAvg30d": 169.5,
        "heikinAvg30d": 4.966
      },
      {
        "block": 46,
        "label": "22:30~23:00",
        "boshu": 165,
        "ouatsu": 270.93,
        "saikou": 8.12,
        "heikin": 4.77,
        "boshuAvg30d": 169.2,
        "heikinAvg30d": 4.638
      },
      {
        "block": 47,
        "label": "23:00~23:30",
        "boshu": 165,
        "ouatsu": 269.03,
        "saikou": 7.92,
        "heikin": 4.64,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 4.389
      },
      {
        "block": 48,
        "label": "23:30~24:00",
        "boshu": 165,
        "ouatsu": 217.782,
        "saikou": 7.54,
        "heikin": 4.94,
        "boshuAvg30d": 168.5,
        "heikinAvg30d": 3.888
      }
    ]
  }
};
