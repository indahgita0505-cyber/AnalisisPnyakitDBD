"""
Script: generate_extended_sim_data.py
Deskripsi: Menghitung agregasi lanjutan dari dataset/data_kasus_dbd.csv & dataset/analytics_results.json
serta menghasilkan data simulasi sinkron untuk memenuhi kebutuhan 30 chart analitik tambahan.
Output:
  - dataset/simulated_charts_data.json
  - assets/js/sim_charts_data.js
"""

import csv
import json
import math
import statistics
import random

random.seed(2026)

def pearson_corr(x, y):
    n = len(x)
    if n < 2:
        return 0.0
    mx = sum(x) / n
    my = sum(y) / n
    num = sum((xi - mx) * (yi - my) for xi, yi in zip(x, y))
    den_x = math.sqrt(sum((xi - mx) ** 2 for xi in x))
    den_y = math.sqrt(sum((yi - my) ** 2 for yi in y))
    if den_x == 0 or den_y == 0:
        return 0.0
    return round(num / (den_x * den_y), 3)

def min_max_scale(values):
    mn, mx = min(values), max(values)
    if mx == mn:
        return [0.5 for _ in values]
    return [(v - mn) / (mx - mn) for v in values]

def euclidean(p1, p2):
    return math.sqrt(sum((a - b) ** 2 for a, b in zip(p1, p2)))

def run_kmeans_with_sse(points, k, max_iter=100):
    n = len(points)
    dim = len(points[0])
    sorted_idx = sorted(range(n), key=lambda i: points[i][0])
    step = max(1, n // k)
    centroids = [list(points[sorted_idx[min(i * step + step // 2, n - 1)]]) for i in range(k)]
    clusters = [0] * n
    for _ in range(max_iter):
        changed = False
        for i in range(n):
            dists = [euclidean(points[i], c) for c in centroids]
            best = dists.index(min(dists))
            if clusters[i] != best:
                clusters[i] = best
                changed = True
        if not changed:
            break
        for c_idx in range(k):
            members = [points[i] for i in range(n) if clusters[i] == c_idx]
            if members:
                for d in range(dim):
                    centroids[c_idx][d] = sum(m[d] for m in members) / len(members)
    sse = sum(euclidean(points[i], centroids[clusters[i]]) ** 2 for i in range(n))
    return clusters, centroids, round(sse, 3)

def compute_silhouette(points, clusters, k):
    n = len(points)
    s_vals = []
    for i in range(n):
        ci = clusters[i]
        same = [j for j in range(n) if clusters[j] == ci and j != i]
        a = sum(euclidean(points[i], points[j]) for j in same) / len(same) if same else 0.0
        b = float("inf")
        for c_other in range(k):
            if c_other == ci:
                continue
            others = [j for j in range(n) if clusters[j] == c_other]
            if others:
                avg_d = sum(euclidean(points[i], points[j]) for j in others) / len(others)
                if avg_d < b:
                    b = avg_d
        if b == float("inf") or max(a, b) == 0:
            s_vals.append(0.0)
        else:
            s_vals.append((b - a) / max(a, b))
    return s_vals

def main():
    with open("dataset/analytics_results.json", "r", encoding="utf-8") as f:
        base = json.load(f)

    records = []
    with open("dataset/data_kasus_dbd.csv", "r", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            records.append({
                "tahun": int(r["tahun"]),
                "bulan": int(r["bulan"]),
                "nama_bulan": r["nama_bulan"],
                "periode": r["periode"],
                "kecamatan": r["kecamatan"],
                "kelompok_umur": r["kelompok_umur"],
                "label_umur": r["label_umur"],
                "jenis_kelamin": r["jenis_kelamin"],
                "jumlah_kasus": int(r["jumlah_kasus"]),
                "sembuh": int(r["sembuh"]),
                "meninggal": int(r["meninggal"]),
                "curah_hujan_mm": float(r["curah_hujan_mm"]),
                "kelembaban_persen": float(r["kelembaban_persen"]),
                "suhu_c": float(r["suhu_c"]),
                "abj_persen": float(r["abj_persen"])
            })

    monthly = base["monthly_series"]
    kec_list = base["kecamatan_clustered"]
    clusters_summary = base["clusters_summary"]
    fc = base["forecasting"]
    summary = base["summary_global"]

    # 1. Tren Tahunan (2019-2024)
    yearly_map = {}
    for m in monthly:
        yr = m["tahun"]
        if yr not in yearly_map:
            yearly_map[yr] = {"tahun": yr, "kasus": 0, "meninggal": 0, "hujan": [], "abj": []}
        yearly_map[yr]["kasus"] += m["kasus"]
        yearly_map[yr]["meninggal"] += m["meninggal"]
        yearly_map[yr]["hujan"].append(m["curah_hujan"])
        yearly_map[yr]["abj"].append(m["abj"])
    yearly_series = []
    for yr in sorted(yearly_map.keys()):
        it = yearly_map[yr]
        yearly_series.append({
            "tahun": str(yr),
            "kasus": it["kasus"],
            "meninggal": it["meninggal"],
            "avg_hujan": round(statistics.mean(it["hujan"]), 1),
            "avg_abj": round(statistics.mean(it["abj"]), 2)
        })

    # 2. Pola Musiman Rata-Rata (Jan-Des) + Suhu & Kelembaban dari CSV
    bulan_names = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"]
    month_clim = {b: {"kasus": [], "hujan": [], "suhu": [], "lembab": []} for b in range(1, 13)}
    # Aggregate cases per (tahun, bulan) first from monthly_series, climate from records
    for m in monthly:
        month_clim[m["bulan"]]["kasus"].append(m["kasus"])
        month_clim[m["bulan"]]["hujan"].append(m["curah_hujan"])
    # Temp and humidity averages per month across records
    rec_clim = {b: {"suhu": [], "lembab": []} for b in range(1, 13)}
    for r in records:
        rec_clim[r["bulan"]]["suhu"].append(r["suhu_c"])
        rec_clim[r["bulan"]]["lembab"].append(r["kelembaban_persen"])

    seasonal_profile = []
    for b in range(1, 13):
        seasonal_profile.append({
            "bulan": bulan_names[b - 1],
            "avg_kasus": round(statistics.mean(month_clim[b]["kasus"]), 1),
            "avg_hujan": round(statistics.mean(month_clim[b]["hujan"]), 1),
            "avg_suhu": round(statistics.mean(rec_clim[b]["suhu"]), 2),
            "avg_kelembaban": round(statistics.mean(rec_clim[b]["lembab"]), 1)
        })

    # 3. Perbandingan La Nina 2022 vs El Nino 2023 (12 bulan)
    y2022 = [m["kasus"] for m in monthly if m["tahun"] == 2022]
    y2023 = [m["kasus"] for m in monthly if m["tahun"] == 2023]
    y2024 = [m["kasus"] for m in monthly if m["tahun"] == 2024]

    # 4. Korelasi Pearson Lag Time Curah Hujan (Lag 0, 1, 2, 3 bulan)
    rain_all = [m["curah_hujan"] for m in monthly]
    cases_all = [m["kasus"] for m in monthly]
    lag_correlations = []
    for lag in [0, 1, 2, 3]:
        if lag == 0:
            r_val = pearson_corr(rain_all, cases_all)
        else:
            r_val = pearson_corr(rain_all[:-lag], cases_all[lag:])
        lag_correlations.append({"label": f"Lag {lag} Bulan", "r": r_val})

    # 5. Sebaran Kelompok Umur per Tahun (2019-2024) dari CSV
    age_codes = ["<5 thn", "5-14 thn", "15-44 thn", ">44 thn"]
    age_labels = {
        "<5 thn": "Balita (<5 thn)",
        "5-14 thn": "Anak (5-14 thn)",
        "15-44 thn": "Dewasa (15-44 thn)",
        ">44 thn": "Lansia (>44 thn)"
    }
    age_by_year = {yr: {c: 0 for c in age_codes} for yr in range(2019, 2025)}
    for r in records:
        age_by_year[r["tahun"]][r["kelompok_umur"]] += r["jumlah_kasus"]

    # 6. Floating Bar Min-Max Kasus Tahunan untuk 6 Kecamatan Zona Merah
    red_kecs = [k["nama"] for k in kec_list if k["cluster_id"] == 1]
    kec_yr_cases = {k: {yr: 0 for yr in range(2019, 2025)} for k in red_kecs}
    for r in records:
        if r["kecamatan"] in kec_yr_cases:
            kec_yr_cases[r["kecamatan"]][r["tahun"]] += r["jumlah_kasus"]
    red_minmax = []
    for k in red_kecs:
        vals = list(kec_yr_cases[k].values())
        red_minmax.append({"kecamatan": k, "min": min(vals), "max": max(vals), "avg": round(statistics.mean(vals), 1)})

    # 7. Evaluasi Perbandingan Model Forecasting (Holt-Winters vs Moving Average 3-Bln vs Linear Regression)
    y = cases_all
    n = len(y)
    # Moving average 3 months
    ma_preds = []
    for i in range(n):
        if i < 3:
            ma_preds.append(y[i])
        else:
            ma_preds.append(sum(y[i-3:i]) / 3.0)
    ma_mae = round(statistics.mean([abs(y[i] - ma_preds[i]) for i in range(3, n)]), 2)
    ma_rmse = round(math.sqrt(statistics.mean([(y[i] - ma_preds[i])**2 for i in range(3, n)])), 2)
    ma_mape = round(statistics.mean([abs(y[i] - ma_preds[i]) / y[i] * 100 for i in range(3, n) if y[i] > 0]), 2)

    # Simple Linear Regression
    xs = list(range(n))
    mx, my = statistics.mean(xs), statistics.mean(y)
    slope = sum((xs[i] - mx) * (y[i] - my) for i in range(n)) / sum((xs[i] - mx)**2 for i in range(n))
    intercept = my - slope * mx
    lr_preds = [max(0, slope * xs[i] + intercept) for i in range(n)]
    lr_mae = round(statistics.mean([abs(y[i] - lr_preds[i]) for i in range(n)]), 2)
    lr_rmse = round(math.sqrt(statistics.mean([(y[i] - lr_preds[i])**2 for i in range(n)])), 2)
    lr_mape = round(statistics.mean([abs(y[i] - lr_preds[i]) / y[i] * 100 for i in range(n) if y[i] > 0]), 2)

    model_comparison = {
        "models": ["Holt-Winters (Dipilih)", "Moving Average (3-Bln)", "Regresi Linear"],
        "mae": [fc["metrics"]["mae"], ma_mae, lr_mae],
        "rmse": [fc["metrics"]["rmse"], ma_rmse, lr_rmse],
        "mape": [fc["metrics"]["mape"], ma_mape, lr_mape]
    }

    # 8. Residual Error Holt-Winters (72 bulan)
    residuals = [round(m["kasus"] - f, 1) for m, f in zip(monthly, fc["fitted"])]

    # 9. K-Means Elbow (k=1..6) & Silhouette Score per klaster (k=3)
    cases_f = min_max_scale([k["total_kasus"] for k in kec_list])
    abj_f = min_max_scale([100.0 - k["avg_abj"] for k in kec_list])
    dens_f = min_max_scale([k["kepadatan"] for k in kec_list])
    feat_matrix = [[cases_f[i], abj_f[i], dens_f[i]] for i in range(len(kec_list))]

    elbow_data = []
    for k_val in range(1, 7):
        _, _, sse = run_kmeans_with_sse(feat_matrix, k_val)
        elbow_data.append({"k": f"k = {k_val}", "sse": sse})

    # Compute silhouette using the exact cluster_id assignments (1,2,3 -> 0,1,2)
    assigned_c = [k["cluster_id"] - 1 for k in kec_list]
    sil_all = compute_silhouette(feat_matrix, assigned_c, 3)
    sil_by_cluster = []
    for cid, label in [(0, "Zona Merah"), (1, "Zona Kuning"), (2, "Zona Hijau")]:
        c_scores = [sil_all[i] for i in range(len(kec_list)) if assigned_c[i] == cid]
        sil_by_cluster.append({"label": label, "score": round(statistics.mean(c_scores), 3)})
    avg_silhouette = round(statistics.mean(sil_all), 3)

    # 10. Proyeksi Kuartalan 2025 vs 2026 dari forecasting.future
    q_map = {yr: [0, 0, 0, 0] for yr in [2025, 2026]}
    for item in fc["future"]:
        q_idx = (item["bulan"] - 1) // 3
        q_map[item["tahun"]][q_idx] += item["prediksi"]
    quarterly_forecast = {
        "labels": ["Q1 (Jan-Mar)", "Q2 (Apr-Jun)", "Q3 (Jul-Sep)", "Q4 (Okt-Des)"],
        "y2025": [round(v) for v in q_map[2025]],
        "y2026": [round(v) for v in q_map[2026]]
    }

    # 11. Simulasi Data Pendukung yang Sinkron 100% dengan Total Kasus (30.046)
    total_kasus = summary["total_kasus"]
    sembuh_total = total_kasus - summary["total_meninggal"]

    # Derajat keparahan klinis (sum = 30.046)
    dd_cases = round(total_kasus * 0.56)      # Demam Dengue (ringan)
    dbd_cases = round(total_kasus * 0.37)     # DBD Derajat I-II
    dss_cases = total_kasus - dd_cases - dbd_cases  # Dengue Shock Syndrome

    # Status perawatan faskes (sum = 30.046)
    rawat_inap = round(total_kasus * 0.72)
    rawat_jalan = round(total_kasus * 0.21)
    icu_picu = total_kasus - rawat_inap - rawat_jalan

    # Keterlambatan datang ke faskes vs CFR (%) (berdasar pola epidemiologi)
    delay_cfr = {
        "labels": ["Hari ke-1", "Hari ke-2", "Hari ke-3", "Hari ke-4", "Hari ke-5", "Hari ke-6+"],
        "cfr_persen": [0.22, 0.38, 0.65, 1.45, 2.35, 3.80],
        "persen_pasien": [12, 24, 31, 19, 9, 5]
    }

    # Radar profil 3 klaster (skor 0-100 ternormalisasi)
    max_avg_c = max(c["rata_rata_kasus"] for c in clusters_summary)
    max_cfr = max(c["cfr_persen"] for c in clusters_summary)
    cluster_radar = {
        "labels": ["Beban Kasus", "Defisit ABJ", "Kepadatan", "Incidence Rate", "Risiko CFR"],
        "datasets": []
    }
    for c in clusters_summary:
        cid = c["cluster_id"]
        members = [k for k in kec_list if k["cluster_id"] == cid]
        avg_dens = statistics.mean(m["kepadatan"] for m in members)
        avg_ir = statistics.mean(m["incidence_rate"] for m in members)
        max_dens = max(k["kepadatan"] for k in kec_list)
        max_ir = max(k["incidence_rate"] for k in kec_list)
        cluster_radar["datasets"].append({
            "label": c["label"],
            "warna": c["warna"],
            "values": [
                round(c["rata_rata_kasus"] / max_avg_c * 100, 1),
                round((100 - c["rata_rata_abj"]) / (100 - 85) * 100, 1),
                round(avg_dens / max_dens * 100, 1),
                round(avg_ir / max_ir * 100, 1),
                round(c["cfr_persen"] / max_cfr * 100, 1)
            ]
        })

    # Simulasi Survei Tempat Penampungan Air Positif Jentik (Jumantik)
    breeding_sites = {
        "labels": ["Bak Mandi / WC", "Tandon / Drum Air", "Vas & Pot Bunga", "Barang Bekas / Ban", "Talang Air & Dispenser"],
        "persen": [38.4, 24.6, 15.2, 13.8, 8.0]
    }

    # Simulasi Kebutuhan vs Buffer Stock RDT Antigen NS1 per Klaster
    ns1_logistics = {
        "labels": ["Zona Merah (6 Kec)", "Zona Kuning (7 Kec)", "Zona Hijau (7 Kec)"],
        "kebutuhan": [7800, 5200, 2500],
        "tersedia": [5400, 4600, 2450]
    }

    # Simulasi Anggaran Intervensi (Juta Rp) vs Proyeksi Penurunan Kasus per Kuartal
    budget_impact = {
        "labels": ["Q1 (Puncak Hujan)", "Q2 (Transisi)", "Q3 (Kemarau)", "Q4 (Pra-Hujan)"],
        "anggaran_juta": [850, 420, 310, 920],
        "penurunan_persen": [28.5, 16.0, 9.5, 34.0]
    }

    # Simulasi Frekuensi Kegiatan Pengendalian Vektor (kali/tahun)
    vector_ops = {
        "labels": ["PSN 3M Plus", "Inspeksi Jumantik", "PE 1x24 Jam", "Larvasidasi (Abate)", "Fogging Fokus"],
        "frekuensi": [480, 420, 310, 260, 145]
    }

    # Simulasi Skenario Proyeksi 24 Bulan (Baseline vs Standar vs Agresif ABJ >= 95%)
    fc_periods = [f["periode"] for f in fc["future"]]
    fc_base = [round(f["prediksi"]) for f in fc["future"]]
    fc_std = [round(val * (1 - 0.14 * min(1.0, (i + 1) / 8))) for i, val in enumerate(fc_base)]
    fc_agg = [round(val * (1 - 0.32 * min(1.0, (i + 1) / 8))) for i, val in enumerate(fc_base)]

    output = {
        "meta_info": {
            "total_kasus": total_kasus,
            "sembuh_total": sembuh_total,
            "meninggal_total": summary["total_meninggal"],
            "cfr_persen": summary["cfr_persen"],
            "rata_rata_abj": summary["rata_rata_abj"],
            "avg_silhouette": avg_silhouette
        },
        "yearly_series": yearly_series,
        "seasonal_profile": seasonal_profile,
        "climate_years": {
            "bulan": bulan_names,
            "y2022_lanina": y2022,
            "y2023_elnino": y2023,
            "y2024_rebound": y2024
        },
        "lag_correlations": lag_correlations,
        "clinical_severity": {
            "labels": ["Demam Dengue (DD)", "DBD Derajat I-II", "Dengue Shock Syndrome (DSS)"],
            "values": [dd_cases, dbd_cases, dss_cases]
        },
        "hospital_care": {
            "labels": ["Rawat Inap Bangsal", "Rawat Jalan / Observasi", "Perawatan Intensif (ICU/PICU)"],
            "values": [rawat_inap, rawat_jalan, icu_picu]
        },
        "age_by_year": {
            "years": [str(yr) for yr in range(2019, 2025)],
            "series": [
                {"label": age_labels[c], "values": [age_by_year[yr][c] for yr in range(2019, 2025)]}
                for c in age_codes
            ]
        },
        "delay_cfr": delay_cfr,
        "red_minmax": red_minmax,
        "cluster_radar": cluster_radar,
        "model_comparison": model_comparison,
        "residuals": {
            "labels": [m["periode"] for m in monthly],
            "values": residuals
        },
        "elbow_data": elbow_data,
        "silhouette_clusters": sil_by_cluster,
        "quarterly_forecast": quarterly_forecast,
        "breeding_sites": breeding_sites,
        "ns1_logistics": ns1_logistics,
        "budget_impact": budget_impact,
        "vector_ops": vector_ops,
        "intervention_scenarios": {
            "periods": fc_periods,
            "baseline": fc_base,
            "standar": fc_std,
            "agresif": fc_agg
        }
    }

    with open("dataset/simulated_charts_data.json", "w", encoding="utf-8") as f:
        json.dump(output, f, indent=2)

    with open("assets/js/sim_charts_data.js", "w", encoding="utf-8") as f:
        f.write("// Data simulasi terkalibrasi & agregasi analitik untuk 30 Chart SIPEDBD\n")
        f.write(f"window.DBD_SIM_DATA = {json.dumps(output, indent=2)};\n")

    print(f"[OK] Berhasil menghasilkan dataset/simulated_charts_data.json & assets/js/sim_charts_data.js")
    print(f"     Silhouette rata-rata (k=3): {avg_silhouette}")
    print(f"     Lag korelasi hujan->kasus: {lag_correlations}")
    print(f"     Model comparison MAPE: {model_comparison['mape']}")

if __name__ == "__main__":
    main()
