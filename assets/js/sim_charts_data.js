// Data simulasi terkalibrasi & agregasi analitik untuk 30 Chart SIPEDBD
window.DBD_SIM_DATA = {
  "meta_info": {
    "total_kasus": 30046,
    "sembuh_total": 29724,
    "meninggal_total": 322,
    "cfr_persen": 1.07,
    "rata_rata_abj": 90.19,
    "avg_silhouette": 0.45
  },
  "yearly_series": [
    {
      "tahun": "2019",
      "kasus": 3606,
      "meninggal": 36,
      "avg_hujan": 163.8,
      "avg_abj": 90.4
    },
    {
      "tahun": "2020",
      "kasus": 3678,
      "meninggal": 30,
      "avg_hujan": 187.7,
      "avg_abj": 90.22
    },
    {
      "tahun": "2021",
      "kasus": 5317,
      "meninggal": 60,
      "avg_hujan": 227.3,
      "avg_abj": 90.18
    },
    {
      "tahun": "2022",
      "kasus": 7289,
      "meninggal": 86,
      "avg_hujan": 228.7,
      "avg_abj": 90.03
    },
    {
      "tahun": "2023",
      "kasus": 3665,
      "meninggal": 38,
      "avg_hujan": 164.0,
      "avg_abj": 90.17
    },
    {
      "tahun": "2024",
      "kasus": 6491,
      "meninggal": 72,
      "avg_hujan": 192.2,
      "avg_abj": 90.13
    }
  ],
  "seasonal_profile": [
    {
      "bulan": "Jan",
      "avg_kasus": 727.8,
      "avg_hujan": 318.2,
      "avg_suhu": 26.18,
      "avg_kelembaban": 85.8
    },
    {
      "bulan": "Feb",
      "avg_kasus": 694.7,
      "avg_hujan": 300.1,
      "avg_suhu": 26.55,
      "avg_kelembaban": 85.2
    },
    {
      "bulan": "Mar",
      "avg_kasus": 593.5,
      "avg_hujan": 272.9,
      "avg_suhu": 26.73,
      "avg_kelembaban": 84.2
    },
    {
      "bulan": "Apr",
      "avg_kasus": 480.3,
      "avg_hujan": 224.3,
      "avg_suhu": 27.47,
      "avg_kelembaban": 81.8
    },
    {
      "bulan": "Mei",
      "avg_kasus": 288.5,
      "avg_hujan": 145.3,
      "avg_suhu": 27.43,
      "avg_kelembaban": 79.2
    },
    {
      "bulan": "Jun",
      "avg_kasus": 138.2,
      "avg_hujan": 78.7,
      "avg_suhu": 27.08,
      "avg_kelembaban": 77.0
    },
    {
      "bulan": "Jul",
      "avg_kasus": 105.2,
      "avg_hujan": 64.0,
      "avg_suhu": 26.83,
      "avg_kelembaban": 74.8
    },
    {
      "bulan": "Ags",
      "avg_kasus": 95,
      "avg_hujan": 64.6,
      "avg_suhu": 27.42,
      "avg_kelembaban": 72.1
    },
    {
      "bulan": "Sep",
      "avg_kasus": 145.3,
      "avg_hujan": 86.2,
      "avg_suhu": 28.1,
      "avg_kelembaban": 75.8
    },
    {
      "bulan": "Okt",
      "avg_kasus": 361.8,
      "avg_hujan": 178.6,
      "avg_suhu": 28.13,
      "avg_kelembaban": 79.2
    },
    {
      "bulan": "Nov",
      "avg_kasus": 577.3,
      "avg_hujan": 262.0,
      "avg_suhu": 27.15,
      "avg_kelembaban": 83.3
    },
    {
      "bulan": "Des",
      "avg_kasus": 800,
      "avg_hujan": 332.6,
      "avg_suhu": 26.18,
      "avg_kelembaban": 86.9
    }
  ],
  "climate_years": {
    "bulan": [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "Mei",
      "Jun",
      "Jul",
      "Ags",
      "Sep",
      "Okt",
      "Nov",
      "Des"
    ],
    "y2022_lanina": [
      1019,
      984,
      890,
      658,
      446,
      193,
      148,
      191,
      211,
      570,
      854,
      1125
    ],
    "y2023_elnino": [
      559,
      554,
      452,
      350,
      222,
      123,
      58,
      95,
      95,
      256,
      384,
      517
    ],
    "y2024_rebound": [
      920,
      868,
      776,
      638,
      370,
      165,
      167,
      101,
      197,
      426,
      748,
      1115
    ]
  },
  "lag_correlations": [
    {
      "label": "Lag 0 Bulan",
      "r": 0.932
    },
    {
      "label": "Lag 1 Bulan",
      "r": 0.778
    },
    {
      "label": "Lag 2 Bulan",
      "r": 0.454
    },
    {
      "label": "Lag 3 Bulan",
      "r": 0.031
    }
  ],
  "clinical_severity": {
    "labels": [
      "Demam Dengue (DD)",
      "DBD Derajat I-II",
      "Dengue Shock Syndrome (DSS)"
    ],
    "values": [
      16826,
      11117,
      2103
    ]
  },
  "hospital_care": {
    "labels": [
      "Rawat Inap Bangsal",
      "Rawat Jalan / Observasi",
      "Perawatan Intensif (ICU/PICU)"
    ],
    "values": [
      21633,
      6310,
      2103
    ]
  },
  "age_by_year": {
    "years": [
      "2019",
      "2020",
      "2021",
      "2022",
      "2023",
      "2024"
    ],
    "series": [
      {
        "label": "Balita (<5 thn)",
        "values": [
          644,
          660,
          968,
          1312,
          668,
          1173
        ]
      },
      {
        "label": "Anak (5-14 thn)",
        "values": [
          1530,
          1565,
          2234,
          3063,
          1544,
          2719
        ]
      },
      {
        "label": "Dewasa (15-44 thn)",
        "values": [
          1014,
          1024,
          1489,
          2037,
          1023,
          1817
        ]
      },
      {
        "label": "Lansia (>44 thn)",
        "values": [
          418,
          429,
          626,
          877,
          430,
          782
        ]
      }
    ]
  },
  "delay_cfr": {
    "labels": [
      "Hari ke-1",
      "Hari ke-2",
      "Hari ke-3",
      "Hari ke-4",
      "Hari ke-5",
      "Hari ke-6+"
    ],
    "cfr_persen": [
      0.22,
      0.38,
      0.65,
      1.45,
      2.35,
      3.8
    ],
    "persen_pasien": [
      12,
      24,
      31,
      19,
      9,
      5
    ]
  },
  "red_minmax": [
    {
      "kecamatan": "Batununggal",
      "min": 326,
      "max": 635,
      "avg": 452.7
    },
    {
      "kecamatan": "Kiaracondong",
      "min": 296,
      "max": 661,
      "avg": 434.3
    },
    {
      "kecamatan": "Bojongloa Kaler",
      "min": 407,
      "max": 832,
      "avg": 600.8
    },
    {
      "kecamatan": "Astanaanyar",
      "min": 240,
      "max": 481,
      "avg": 341.2
    },
    {
      "kecamatan": "Babakan Ciparay",
      "min": 255,
      "max": 575,
      "avg": 373.5
    },
    {
      "kecamatan": "Bandung Kulon",
      "min": 249,
      "max": 487,
      "avg": 343.7
    }
  ],
  "cluster_radar": {
    "labels": [
      "Beban Kasus",
      "Defisit ABJ",
      "Kepadatan",
      "Incidence Rate",
      "Risiko CFR"
    ],
    "datasets": [
      {
        "label": "Zona Merah (Risiko Tinggi)",
        "warna": "#ef4444",
        "values": [
          100.0,
          84.1,
          72.2,
          85.7,
          81.7
        ]
      },
      {
        "label": "Zona Kuning (Risiko Sedang)",
        "warna": "#eab308",
        "values": [
          56.7,
          68.2,
          53.9,
          67.6,
          100.0
        ]
      },
      {
        "label": "Zona Hijau (Risiko Rendah)",
        "warna": "#22c55e",
        "values": [
          26.1,
          46.6,
          37.8,
          42.7,
          93.3
        ]
      }
    ]
  },
  "model_comparison": {
    "models": [
      "Holt-Winters (Dipilih)",
      "Moving Average (3-Bln)",
      "Regresi Linear"
    ],
    "mae": [
      100.88,
      237.33,
      241.48
    ],
    "rmse": [
      143.25,
      280.84,
      283.75
    ],
    "mape": [
      34.11,
      87.87,
      130.59
    ]
  },
  "residuals": {
    "labels": [
      "2019-01",
      "2019-02",
      "2019-03",
      "2019-04",
      "2019-05",
      "2019-06",
      "2019-07",
      "2019-08",
      "2019-09",
      "2019-10",
      "2019-11",
      "2019-12",
      "2020-01",
      "2020-02",
      "2020-03",
      "2020-04",
      "2020-05",
      "2020-06",
      "2020-07",
      "2020-08",
      "2020-09",
      "2020-10",
      "2020-11",
      "2020-12",
      "2021-01",
      "2021-02",
      "2021-03",
      "2021-04",
      "2021-05",
      "2021-06",
      "2021-07",
      "2021-08",
      "2021-09",
      "2021-10",
      "2021-11",
      "2021-12",
      "2022-01",
      "2022-02",
      "2022-03",
      "2022-04",
      "2022-05",
      "2022-06",
      "2022-07",
      "2022-08",
      "2022-09",
      "2022-10",
      "2022-11",
      "2022-12",
      "2023-01",
      "2023-02",
      "2023-03",
      "2023-04",
      "2023-05",
      "2023-06",
      "2023-07",
      "2023-08",
      "2023-09",
      "2023-10",
      "2023-11",
      "2023-12",
      "2024-01",
      "2024-02",
      "2024-03",
      "2024-04",
      "2024-05",
      "2024-06",
      "2024-07",
      "2024-08",
      "2024-09",
      "2024-10",
      "2024-11",
      "2024-12"
    ],
    "values": [
      -0.5,
      -0.8,
      -1.0,
      -1.1,
      -1.1,
      -1.1,
      -1.1,
      -1.0,
      -0.9,
      -0.9,
      -0.8,
      -0.7,
      39.5,
      82.5,
      -99.0,
      41.9,
      79.2,
      -94.7,
      -94.2,
      -15.2,
      -42.4,
      71.1,
      6.9,
      -63.1,
      225.7,
      286.1,
      39.0,
      53.0,
      -123.1,
      -132.3,
      -173.7,
      -51.7,
      -46.8,
      15.5,
      138.5,
      67.3,
      246.6,
      189.1,
      130.1,
      -82.6,
      -89.7,
      -237.8,
      -205.1,
      -84.8,
      -110.9,
      111.3,
      173.8,
      194.0,
      -496.0,
      -232.5,
      -108.7,
      -12.9,
      72.5,
      91.2,
      -3.8,
      16.2,
      -49.0,
      -104.7,
      -128.0,
      -124.7,
      497.9,
      291.9,
      193.7,
      98.9,
      -43.7,
      -116.4,
      -58.7,
      -141.6,
      -45.4,
      -27.0,
      112.2,
      246.6
    ]
  },
  "elbow_data": [
    {
      "k": "k = 1",
      "sse": 4.75
    },
    {
      "k": "k = 2",
      "sse": 1.621
    },
    {
      "k": "k = 3",
      "sse": 0.861
    },
    {
      "k": "k = 4",
      "sse": 0.691
    },
    {
      "k": "k = 5",
      "sse": 0.507
    },
    {
      "k": "k = 6",
      "sse": 0.576
    }
  ],
  "silhouette_clusters": [
    {
      "label": "Zona Merah",
      "score": 0.318
    },
    {
      "label": "Zona Kuning",
      "score": 0.46
    },
    {
      "label": "Zona Hijau",
      "score": 0.553
    }
  ],
  "quarterly_forecast": {
    "labels": [
      "Q1 (Jan-Mar)",
      "Q2 (Apr-Jun)",
      "Q3 (Jul-Sep)",
      "Q4 (Okt-Des)"
    ],
    "y2025": [
      2716,
      1452,
      1103,
      2740
    ],
    "y2026": [
      3098,
      1834,
      1485,
      3122
    ]
  },
  "breeding_sites": {
    "labels": [
      "Bak Mandi / WC",
      "Tandon / Drum Air",
      "Vas & Pot Bunga",
      "Barang Bekas / Ban",
      "Talang Air & Dispenser"
    ],
    "persen": [
      38.4,
      24.6,
      15.2,
      13.8,
      8.0
    ]
  },
  "ns1_logistics": {
    "labels": [
      "Zona Merah (6 Kec)",
      "Zona Kuning (7 Kec)",
      "Zona Hijau (7 Kec)"
    ],
    "kebutuhan": [
      7800,
      5200,
      2500
    ],
    "tersedia": [
      5400,
      4600,
      2450
    ]
  },
  "budget_impact": {
    "labels": [
      "Q1 (Puncak Hujan)",
      "Q2 (Transisi)",
      "Q3 (Kemarau)",
      "Q4 (Pra-Hujan)"
    ],
    "anggaran_juta": [
      850,
      420,
      310,
      920
    ],
    "penurunan_persen": [
      28.5,
      16.0,
      9.5,
      34.0
    ]
  },
  "vector_ops": {
    "labels": [
      "PSN 3M Plus",
      "Inspeksi Jumantik",
      "PE 1x24 Jam",
      "Larvasidasi (Abate)",
      "Fogging Fokus"
    ],
    "frekuensi": [
      480,
      420,
      310,
      260,
      145
    ]
  },
  "intervention_scenarios": {
    "periods": [
      "2025-01",
      "2025-02",
      "2025-03",
      "2025-04",
      "2025-05",
      "2025-06",
      "2025-07",
      "2025-08",
      "2025-09",
      "2025-10",
      "2025-11",
      "2025-12",
      "2026-01",
      "2026-02",
      "2026-03",
      "2026-04",
      "2026-05",
      "2026-06",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12"
    ],
    "baseline": [
      989,
      923,
      804,
      666,
      462,
      323,
      328,
      345,
      430,
      672,
      915,
      1154,
      1116,
      1050,
      932,
      794,
      590,
      451,
      455,
      472,
      558,
      799,
      1042,
      1282
    ],
    "standar": [
      972,
      891,
      762,
      619,
      422,
      289,
      288,
      297,
      370,
      578,
      787,
      992,
      960,
      903,
      802,
      683,
      507,
      388,
      391,
      406,
      480,
      687,
      896,
      1103
    ],
    "agresif": [
      949,
      849,
      708,
      559,
      370,
      245,
      236,
      235,
      292,
      457,
      622,
      785,
      759,
      714,
      634,
      540,
      401,
      307,
      309,
      321,
      379,
      543,
      709,
      872
    ]
  }
};
