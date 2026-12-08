/**
 * SIPEDBD - Galeri 30 Chart Analitik & Simulasi
 * Menyajikan 30 visualisasi berbeda (Line, Pie, Doughnut, Bar, Stacked, Grouped,
 * Horizontal, Floating, Area, Stepped, Radar, Polar Area, Scatter, Bubble, Mixed, Gauge)
 * lengkap dengan penjelasan singkat agar mudah dipahami di setiap kartu grafik.
 */

(function () {
    const chartInstances = {};
    let isInitialized = false;

    const FONT_BASE = { family: "Plus Jakarta Sans", weight: "600" };
    const GRID_COLOR = "rgba(226, 232, 240, 0.65)";

    function fmt(val) {
        return Math.round(val).toLocaleString("id-ID");
    }

    function baseCartesianScales(xTitle, yTitle, stacked = false) {
        return {
            x: {
                stacked,
                title: xTitle ? { display: true, text: xTitle, font: { size: 10, weight: "700" } } : { display: false },
                ticks: { font: { size: 10, weight: "600" } },
                grid: { display: false }
            },
            y: {
                stacked,
                title: yTitle ? { display: true, text: yTitle, font: { size: 10, weight: "700" } } : { display: false },
                ticks: { font: { size: 10, weight: "600" } },
                grid: { color: GRID_COLOR }
            }
        };
    }

    function buildChartDefinitions(data, sim) {
        const monthly = data.monthly_series;
        const kec = data.kecamatan_clustered;
        const clusters = data.clusters_summary;

        return [
            // =====================================================
            // KATEGORI 1: TREN WAKTU & DINAMIKA IKLIM (01 - 06)
            // =====================================================
            {
                id: "chart30-01",
                num: "01",
                cat: "tren",
                catLabel: "Tren & Iklim",
                typeBadge: "Line Chart",
                badgeClass: "bg-sky-100 text-sky-800",
                title: "Tren Total Kasus DBD Tahunan (2019–2024)",
                desc: "Menampilkan pergerakan total kasus per tahun selama 6 tahun. Terlihat penurunan saat pembatasan pandemi 2020, lonjakan tajam saat tahun basah La Nina 2022, penurunan di El Nino 2023, dan kenaikan kembali di 2024.",
                config: () => ({
                    type: "line",
                    data: {
                        labels: sim.yearly_series.map(y => y.tahun),
                        datasets: [{
                            label: "Total Kasus Tahunan",
                            data: sim.yearly_series.map(y => y.kasus),
                            borderColor: "#0284c7",
                            backgroundColor: "rgba(2, 132, 199, 0.14)",
                            borderWidth: 3,
                            pointRadius: 5,
                            pointBackgroundColor: "#ffffff",
                            pointBorderWidth: 2.5,
                            tension: 0.25,
                            fill: true
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: baseCartesianScales("Tahun", "Total Kasus")
                    }
                })
            },
            {
                id: "chart30-02",
                num: "02",
                cat: "tren",
                catLabel: "Tren & Iklim",
                typeBadge: "Area Chart",
                badgeClass: "bg-indigo-100 text-indigo-800",
                title: "Pola Rata-Rata Musiman Kasus per Bulan (Jan–Des)",
                desc: "Menggambarkan rata-rata kasus setiap bulan dari gabungan data 2019–2024. Kurva berbentuk mangkuk terbalik membuktikan puncak penularan selalu terjadi pada Januari–Maret dan terendah pada Agustus.",
                config: () => ({
                    type: "line",
                    data: {
                        labels: sim.seasonal_profile.map(s => s.bulan),
                        datasets: [{
                            label: "Rata-rata Kasus Bulanan",
                            data: sim.seasonal_profile.map(s => s.avg_kasus),
                            borderColor: "#4f46e5",
                            backgroundColor: "rgba(79, 70, 229, 0.22)",
                            borderWidth: 2.5,
                            fill: true,
                            tension: 0.4,
                            pointRadius: 4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: baseCartesianScales("Bulan", "Rata-rata Kasus")
                    }
                })
            },
            {
                id: "chart30-03",
                num: "03",
                cat: "tren",
                catLabel: "Tren & Iklim",
                typeBadge: "Mixed Chart",
                badgeClass: "bg-purple-100 text-purple-800",
                title: "Suhu Udara (°C) vs Kelembaban (%) Bulanan",
                desc: "Menggabungkan batang kelembaban udara (%) dan garis suhu rata-rata (°C). Saat kelembaban di atas 82% dan suhu 26–27°C pada musim hujan, usia nyamuk Aedes lebih panjang sehingga risiko gigitan meningkat.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.seasonal_profile.map(s => s.bulan),
                        datasets: [
                            {
                                type: "line",
                                label: "Suhu (°C)",
                                data: sim.seasonal_profile.map(s => s.avg_suhu),
                                borderColor: "#ef4444",
                                backgroundColor: "#ef4444",
                                borderWidth: 2.5,
                                yAxisID: "ySuhu",
                                tension: 0.3
                            },
                            {
                                type: "bar",
                                label: "Kelembaban (%)",
                                data: sim.seasonal_profile.map(s => s.avg_kelembaban),
                                backgroundColor: "rgba(14, 165, 233, 0.45)",
                                borderRadius: 4,
                                yAxisID: "yLembab"
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "top", labels: { boxWidth: 12, font: { size: 10, weight: "700" } } } },
                        scales: {
                            x: { grid: { display: false }, ticks: { font: { size: 10 } } },
                            yLembab: { position: "left", min: 65, max: 95, title: { display: true, text: "Kelembaban (%)", font: { size: 10 } }, grid: { color: GRID_COLOR } },
                            ySuhu: { position: "right", min: 24, max: 30, title: { display: true, text: "Suhu (°C)", font: { size: 10 } }, grid: { display: false } }
                        }
                    }
                })
            },
            {
                id: "chart30-04",
                num: "04",
                cat: "tren",
                catLabel: "Tren & Iklim",
                typeBadge: "Stepped Line",
                badgeClass: "bg-teal-100 text-teal-800",
                title: "Tren Angka Bebas Jentik (ABJ) vs Target Kemenkes 95%",
                desc: "Grafik garis bertangga membandingkan capaian ABJ aktual bulanan terhadap garis batas target nasional 95%. Selama 2019–2024, rata-rata ABJ kota (90,19%) masih konsisten berada di bawah ambang aman.",
                config: () => ({
                    type: "line",
                    data: {
                        labels: monthly.map(m => m.periode),
                        datasets: [
                            {
                                label: "ABJ Kota Aktual (%)",
                                data: monthly.map(m => m.abj),
                                borderColor: "#0d9488",
                                borderWidth: 2,
                                stepped: true,
                                pointRadius: 0
                            },
                            {
                                label: "Target Kemenkes (95%)",
                                data: monthly.map(() => 95),
                                borderColor: "#ef4444",
                                borderDash: [5, 5],
                                borderWidth: 2,
                                pointRadius: 0
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "top", labels: { boxWidth: 12, font: { size: 10, weight: "700" } } } },
                        scales: {
                            x: { ticks: { maxTicksLimit: 12, font: { size: 9 } }, grid: { display: false } },
                            y: { min: 85, max: 98, title: { display: true, text: "ABJ (%)", font: { size: 10 } }, grid: { color: GRID_COLOR } }
                        }
                    }
                })
            },
            {
                id: "chart30-05",
                num: "05",
                cat: "tren",
                catLabel: "Tren & Iklim",
                typeBadge: "Grouped Bar",
                badgeClass: "bg-amber-100 text-amber-800",
                title: "Perbandingan Tahun Basah (La Nina 2022) vs Kering (El Nino 2023)",
                desc: "Membandingkan kasus bulanan tahun 2022 (hujan tinggi berkepanjangan) dengan 2023 (musim kemarau lebih panjang). Tahun La Nina memicu total kasus jauh lebih besar terutama pada kuartal pertama hingga Mei.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.climate_years.bulan,
                        datasets: [
                            {
                                label: "2022 (La Nina Basah)",
                                data: sim.climate_years.y2022_lanina,
                                backgroundColor: "#0284c7",
                                borderRadius: 3
                            },
                            {
                                label: "2023 (El Nino Kering)",
                                data: sim.climate_years.y2023_elnino,
                                backgroundColor: "#f59e0b",
                                borderRadius: 3
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "top", labels: { boxWidth: 12, font: { size: 10, weight: "700" } } } },
                        scales: baseCartesianScales("Bulan", "Jumlah Kasus")
                    }
                })
            },
            {
                id: "chart30-06",
                num: "06",
                cat: "tren",
                catLabel: "Tren & Iklim",
                typeBadge: "Bar Chart",
                badgeClass: "bg-blue-100 text-blue-800",
                title: "Uji Korelasi Pearson: Pengaruh Jeda Waktu (Lag) Curah Hujan",
                desc: "Mengukur kekuatan korelasi (r) curah hujan terhadap kasus DBD pada bulan yang sama hingga 3 bulan sesudahnya. Korelasi sangat kuat terjadi pada Lag 0 (r=0,93) dan Lag 1 bulan (r=0,78), lalu melemah drastis di Lag 2–3.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.lag_correlations.map(l => l.label),
                        datasets: [{
                            label: "Koefisien Korelasi (r)",
                            data: sim.lag_correlations.map(l => l.r),
                            backgroundColor: ["#0284c7", "#0ea5e9", "#94a3b8", "#cbd5e1"],
                            borderRadius: 6
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: {
                            x: { grid: { display: false }, ticks: { font: { size: 11, weight: "700" } } },
                            y: { min: 0, max: 1.05, title: { display: true, text: "Nilai Korelasi (r)", font: { size: 10 } }, grid: { color: GRID_COLOR } }
                        }
                    }
                })
            },

            // =====================================================
            // KATEGORI 2: DEMOGRAFI, KLINIS & KEPARAHAN (07 - 12)
            // =====================================================
            {
                id: "chart30-07",
                num: "07",
                cat: "demografi",
                catLabel: "Demografi & Klinis",
                typeBadge: "Pie Chart",
                badgeClass: "bg-emerald-100 text-emerald-800",
                title: "Rasio Kesembuhan vs Fatalitas Pasien (2019–2024)",
                desc: "Menunjukkan proporsi kesembuhan pasien terhadap total 30.046 kasus terdata. Sebanyak 29.724 pasien (98,93%) berhasil sembuh, sementara 322 pasien (1,07%) meninggal dunia akibat komplikasi.",
                config: () => ({
                    type: "pie",
                    data: {
                        labels: ["Sembuh (98,93%)", "Meninggal / CFR (1,07%)"],
                        datasets: [{
                            data: [sim.meta_info.sembuh_total, sim.meta_info.meninggal_total],
                            backgroundColor: ["#10b981", "#ef4444"],
                            borderColor: "#ffffff",
                            borderWidth: 2
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11, weight: "700" } } } }
                    }
                })
            },
            {
                id: "chart30-08",
                num: "08",
                cat: "demografi",
                catLabel: "Demografi & Klinis",
                typeBadge: "Doughnut Chart",
                badgeClass: "bg-rose-100 text-rose-800",
                title: "Proporsi Derajat Keparahan Klinis Infeksi Dengue (Simulasi)",
                desc: "Distribusi tingkat keparahan klinis dari 30.046 kasus: mayoritas berupa Demam Dengue ringan (56%), diikuti DBD Derajat I–II (37%), serta kondisi gawat darurat Dengue Shock Syndrome / DSS (7%).",
                config: () => ({
                    type: "doughnut",
                    data: {
                        labels: sim.clinical_severity.labels,
                        datasets: [{
                            data: sim.clinical_severity.values,
                            backgroundColor: ["#38bdf8", "#f59e0b", "#dc2626"],
                            hoverOffset: 6
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: "60%",
                        plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 10, weight: "600" } } } }
                    }
                })
            },
            {
                id: "chart30-09",
                num: "09",
                cat: "demografi",
                catLabel: "Demografi & Klinis",
                typeBadge: "Bar Chart",
                badgeClass: "bg-red-100 text-red-800",
                title: "Tingkat Fatalitas (CFR %) Menurut Kelompok Usia",
                desc: "Meski anak-anak (5–14 tahun) paling banyak tertular, grafik ini mengungkap rasio kematian (CFR) tertinggi justru dialami Lansia >44 tahun (2,02%) dan Balita <5 tahun (1,44%) karena imunitas dan komorbid.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: data.demografi.kelompok_umur.map(u => u.label),
                        datasets: [{
                            label: "CFR (%)",
                            data: data.demografi.kelompok_umur.map(u => u.cfr),
                            backgroundColor: ["#f59e0b", "#0284c7", "#10b981", "#dc2626"],
                            borderRadius: 6
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: baseCartesianScales("Kelompok Usia", "CFR (%)")
                    }
                })
            },
            {
                id: "chart30-10",
                num: "10",
                cat: "demografi",
                catLabel: "Demografi & Klinis",
                typeBadge: "Stacked Bar",
                badgeClass: "bg-sky-100 text-sky-800",
                title: "Komposisi Kasus Berdasarkan Usia per Tahun (2019–2024)",
                desc: "Menampilkan susunan proporsi kelompok umur di setiap tahunnya. Kelompok usia sekolah (5–14 tahun) secara konsisten mendominasi porsi kasus DBD di seluruh tahun pengamatan.",
                config: () => {
                    const colors = ["#f59e0b", "#0284c7", "#6366f1", "#ef4444"];
                    return {
                        type: "bar",
                        data: {
                            labels: sim.age_by_year.years,
                            datasets: sim.age_by_year.series.map((s, idx) => ({
                                label: s.label,
                                data: s.values,
                                backgroundColor: colors[idx],
                                borderRadius: 2
                            }))
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: { legend: { position: "top", labels: { boxWidth: 10, font: { size: 10, weight: "600" } } } },
                            scales: baseCartesianScales("Tahun", "Total Kasus", true)
                        }
                    };
                }
            },
            {
                id: "chart30-11",
                num: "11",
                cat: "demografi",
                catLabel: "Demografi & Klinis",
                typeBadge: "Horizontal Bar",
                badgeClass: "bg-cyan-100 text-cyan-800",
                title: "Distribusi Status Perawatan Pasien di Faskes (Simulasi)",
                desc: "Menggambarkan beban layanan kesehatan: 72% pasien memerlukan rawat inap bangsal untuk pemantauan trombosit, 21% rawat jalan/observasi ringan, dan 7% memerlukan perawatan intensif ICU/PICU.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.hospital_care.labels,
                        datasets: [{
                            label: "Jumlah Pasien",
                            data: sim.hospital_care.values,
                            backgroundColor: ["#0284c7", "#10b981", "#dc2626"],
                            borderRadius: 6
                        }]
                    },
                    options: {
                        indexAxis: "y",
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: baseCartesianScales("Jumlah Pasien", "")
                    }
                })
            },
            {
                id: "chart30-12",
                num: "12",
                cat: "demografi",
                catLabel: "Demografi & Klinis",
                typeBadge: "Line Chart",
                badgeClass: "bg-orange-100 text-orange-800",
                title: "Keterlambatan Datang ke Faskes vs Risiko Kematian (Simulasi)",
                desc: "Memperlihatkan kenaikan risiko fatalitas ketika pasien baru dibawa ke fasilitas kesehatan setelah hari ke-4 demam (fase kritis kebocoran plasma). Deteksi dini di hari ke-1–2 menekan risiko kematian secara drastis.",
                config: () => ({
                    type: "line",
                    data: {
                        labels: sim.delay_cfr.labels,
                        datasets: [{
                            label: "Risiko CFR (%)",
                            data: sim.delay_cfr.cfr_persen,
                            borderColor: "#dc2626",
                            backgroundColor: "rgba(220, 38, 38, 0.14)",
                            borderWidth: 3,
                            pointRadius: 5,
                            fill: true,
                            tension: 0.3
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: baseCartesianScales("Hari Datang ke Faskes", "Risiko Kematian (%)")
                    }
                })
            },

            // =====================================================
            // KATEGORI 3: SPASIAL, KLASTER K-MEANS & LINGKUNGAN (13 - 18)
            // =====================================================
            {
                id: "chart30-13",
                num: "13",
                cat: "spasial",
                catLabel: "Spasial & Klaster",
                typeBadge: "Pie Chart",
                badgeClass: "bg-red-100 text-red-800",
                title: "Pangsa Beban Kasus Berdasarkan Klaster Risiko K-Means",
                desc: "Membuktikan prinsip Pareto dalam epidemiologi: hanya 6 kecamatan Zona Merah (30% wilayah) menyumbang 50,8% total kasus kota (15.277 kasus), sehingga intervensi harus diprioritaskan di zona ini.",
                config: () => ({
                    type: "pie",
                    data: {
                        labels: clusters.map(c => `${c.label.split(" (")[0]} (${c.jumlah_kecamatan} Kec)`),
                        datasets: [{
                            data: clusters.map(c => c.total_kasus),
                            backgroundColor: clusters.map(c => c.warna),
                            borderColor: "#ffffff",
                            borderWidth: 2
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 10, weight: "700" } } } }
                    }
                })
            },
            {
                id: "chart30-14",
                num: "14",
                cat: "spasial",
                catLabel: "Spasial & Klaster",
                typeBadge: "Polar Area",
                badgeClass: "bg-purple-100 text-purple-800",
                title: "Incidence Rate (IR per 100rb Penduduk) Top 8 Kecamatan",
                desc: "Grafik Polar Area membandingkan kepadatan kasus relatif terhadap populasi penduduk (Incidence Rate) pada 8 kecamatan tertinggi. Semakin lebar juringnya, semakin tinggi risiko penularan per penduduk.",
                config: () => {
                    const top8 = [...kec].sort((a, b) => b.incidence_rate - a.incidence_rate).slice(0, 8);
                    return {
                        type: "polarArea",
                        data: {
                            labels: top8.map(k => k.nama),
                            datasets: [{
                                data: top8.map(k => k.incidence_rate),
                                backgroundColor: [
                                    "rgba(239, 68, 68, 0.78)",
                                    "rgba(249, 115, 22, 0.78)",
                                    "rgba(234, 179, 8, 0.78)",
                                    "rgba(14, 165, 233, 0.78)",
                                    "rgba(99, 102, 241, 0.78)",
                                    "rgba(168, 85, 247, 0.78)",
                                    "rgba(20, 184, 166, 0.78)",
                                    "rgba(34, 197, 94, 0.78)"
                                ]
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: { legend: { position: "right", labels: { boxWidth: 10, font: { size: 10, weight: "600" } } } }
                        }
                    };
                }
            },
            {
                id: "chart30-15",
                num: "15",
                cat: "spasial",
                catLabel: "Spasial & Klaster",
                typeBadge: "Bubble Chart",
                badgeClass: "bg-amber-100 text-amber-800",
                title: "Peta Gelembung 3-Dimensi: ABJ vs Kepadatan vs Total Kasus",
                desc: "Memvisualisasikan 3 fitur K-Means sekaligus: sumbu horizontal adalah ABJ (%), sumbu vertikal adalah Kepadatan Penduduk (/km²), dan ukuran gelembung menunjukkan besar total kasus tiap kecamatan.",
                config: () => ({
                    type: "bubble",
                    data: {
                        datasets: [1, 2, 3].map(cid => {
                            const meta = clusters.find(c => c.cluster_id === cid);
                            return {
                                label: meta.label.split(" (")[0],
                                data: kec.filter(k => k.cluster_id === cid).map(k => ({
                                    x: k.avg_abj,
                                    y: k.kepadatan,
                                    r: Math.max(5, Math.round(k.total_kasus / 180)),
                                    nama: k.nama,
                                    kasus: k.total_kasus
                                })),
                                backgroundColor: cid === 1 ? "rgba(239,68,68,0.68)" : cid === 2 ? "rgba(234,179,8,0.68)" : "rgba(34,197,94,0.68)",
                                borderColor: meta.warna,
                                borderWidth: 1.5
                            };
                        })
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { position: "top", labels: { boxWidth: 12, font: { size: 10, weight: "700" } } },
                            tooltip: {
                                callbacks: {
                                    label: ctx => {
                                        const r = ctx.raw;
                                        return `${r.nama}: ABJ ${r.x}% | Kepadatan ${fmt(r.y)}/km² | ${fmt(r.kasus)} kasus`;
                                    }
                                }
                            }
                        },
                        scales: baseCartesianScales("Rata-rata ABJ (%)", "Kepadatan (/km²)")
                    }
                })
            },
            {
                id: "chart30-16",
                num: "16",
                cat: "spasial",
                catLabel: "Spasial & Klaster",
                typeBadge: "Horizontal Bar",
                badgeClass: "bg-rose-100 text-rose-800",
                title: "Top 10 Kecamatan dengan Defisit ABJ Terparah (< 95%)",
                desc: "Mengukur selisih kekurangan ABJ tiap kecamatan terhadap standar aman Kemenkes (95%). Kecamatan dengan selisih terbesar (> 7%) menjadi target utama pembersihan jentik door-to-door.",
                config: () => {
                    const topDeficit = [...kec]
                        .map(k => ({ nama: k.nama, defisit: +(95 - k.avg_abj).toFixed(2), warna: k.cluster_warna }))
                        .sort((a, b) => b.defisit - a.defisit)
                        .slice(0, 10);
                    return {
                        type: "bar",
                        data: {
                            labels: topDeficit.map(d => d.nama),
                            datasets: [{
                                label: "Defisit dari Target 95% (%)",
                                data: topDeficit.map(d => d.defisit),
                                backgroundColor: topDeficit.map(d => d.warna),
                                borderRadius: 4
                            }]
                        },
                        options: {
                            indexAxis: "y",
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: { legend: { display: false } },
                            scales: baseCartesianScales("Kekurangan ABJ (%)", "")
                        }
                    };
                }
            },
            {
                id: "chart30-17",
                num: "17",
                cat: "spasial",
                catLabel: "Spasial & Klaster",
                typeBadge: "Radar Chart",
                badgeClass: "bg-violet-100 text-violet-800",
                title: "Profil 5 Indikator Risiko Antar Klaster (Radar)",
                desc: "Membandingkan karakter 3 klaster dalam 5 sumbu indikator (skala 0–100). Zona Merah terlihat melebar penuh pada sumbu Beban Kasus, Defisit ABJ, dan Kepadatan Penduduk.",
                config: () => ({
                    type: "radar",
                    data: {
                        labels: sim.cluster_radar.labels,
                        datasets: sim.cluster_radar.datasets.map(d => ({
                            label: d.label.split(" (")[0],
                            data: d.values,
                            borderColor: d.warna,
                            backgroundColor: d.warna === "#ef4444" ? "rgba(239,68,68,0.18)" : d.warna === "#eab308" ? "rgba(234,179,8,0.18)" : "rgba(34,197,94,0.18)",
                            borderWidth: 2,
                            pointRadius: 3
                        }))
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "top", labels: { boxWidth: 10, font: { size: 10, weight: "700" } } } },
                        scales: { r: { min: 0, max: 100, ticks: { stepSize: 25, font: { size: 9 } }, pointLabels: { font: { size: 10, weight: "700" } } } }
                    }
                })
            },
            {
                id: "chart30-18",
                num: "18",
                cat: "spasial",
                catLabel: "Spasial & Klaster",
                typeBadge: "Floating Bar",
                badgeClass: "bg-red-100 text-red-800",
                title: "Rentang Min–Maks Kasus Tahunan di 6 Kecamatan Zona Merah",
                desc: "Batang melayang menunjukkan batas minimum hingga maksimum kasus per tahun (2019–2024) di tiap kecamatan Zona Merah. Rentang batang yang panjang menandakan fluktuasi wabah musiman yang ekstrem.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.red_minmax.map(r => r.kecamatan),
                        datasets: [{
                            label: "Rentang Min - Maks Tahunan",
                            data: sim.red_minmax.map(r => [r.min, r.max]),
                            backgroundColor: "rgba(239, 68, 68, 0.75)",
                            borderColor: "#b91c1c",
                            borderWidth: 1.5,
                            borderRadius: 6,
                            borderSkipped: false
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false },
                            tooltip: {
                                callbacks: {
                                    label: ctx => `Min: ${fmt(ctx.raw[0])} kasus | Maks: ${fmt(ctx.raw[1])} kasus/tahun`
                                }
                            }
                        },
                        scales: baseCartesianScales("Kecamatan Zona Merah", "Rentang Kasus / Tahun")
                    }
                })
            },

            // =====================================================
            // KATEGORI 4: MODEL MACHINE LEARNING & EVALUASI (19 - 24)
            // =====================================================
            {
                id: "chart30-19",
                num: "19",
                cat: "evaluasi",
                catLabel: "Model & Evaluasi",
                typeBadge: "Bar Chart",
                badgeClass: "bg-emerald-100 text-emerald-800",
                title: "Benchmark Error (MAPE %): Holt-Winters vs Moving Avg vs Regresi Linear",
                desc: "Membuktikan secara kuantitatif alasan memilih Holt-Winters: persentase error (MAPE) Holt-Winters sebesar 34,11% jauh lebih rendah dibanding Moving Average 3-Bulan (87,87%) dan Regresi Linear (130,59%).",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.model_comparison.models,
                        datasets: [{
                            label: "MAPE (%)",
                            data: sim.model_comparison.mape,
                            backgroundColor: ["#10b981", "#f59e0b", "#ef4444"],
                            borderRadius: 6
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: baseCartesianScales("Model Peramalan", "MAPE (%) — Makin Kecil Makin Baik")
                    }
                })
            },
            {
                id: "chart30-20",
                num: "20",
                cat: "evaluasi",
                catLabel: "Model & Evaluasi",
                typeBadge: "Line Chart",
                badgeClass: "bg-sky-100 text-sky-800",
                title: "Kurva Elbow Method K-Means (Inertia / SSE untuk k = 1 s/d 6)",
                desc: "Evaluasi pemilihan jumlah klaster optimal. Penurunan nilai SSE melandai tajam membentuk 'siku' pada k = 3, membuktikan pembagian 3 zona (Merah, Kuning, Hijau) sudah paling efisien tanpa memecah wilayah secara berlebihan.",
                config: () => ({
                    type: "line",
                    data: {
                        labels: sim.elbow_data.map(e => e.k),
                        datasets: [{
                            label: "Sum of Squared Errors (SSE)",
                            data: sim.elbow_data.map(e => e.sse),
                            borderColor: "#0284c7",
                            backgroundColor: "rgba(2, 132, 199, 0.15)",
                            borderWidth: 3,
                            pointRadius: 6,
                            pointBackgroundColor: sim.elbow_data.map((_, idx) => idx === 2 ? "#ef4444" : "#0284c7"),
                            fill: true,
                            tension: 0.2
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: baseCartesianScales("Jumlah Klaster (k)", "Total Inertia / SSE")
                    }
                })
            },
            {
                id: "chart30-21",
                num: "21",
                cat: "evaluasi",
                catLabel: "Model & Evaluasi",
                typeBadge: "Horizontal Bar",
                badgeClass: "bg-indigo-100 text-indigo-800",
                title: `Evaluasi Silhouette Score K-Means (Rata-rata = ${sim.meta_info.avg_silhouette})`,
                desc: "Mengukur seberapa baik tiap kecamatan berada di klasternya dibanding klaster tetangga (skala -1 s/d 1). Nilai positif pada ketiga klaster (rata-rata 0,45) membuktikan batas segmentasi antar-zona cukup tegas.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.silhouette_clusters.map(s => s.label),
                        datasets: [{
                            label: "Silhouette Score",
                            data: sim.silhouette_clusters.map(s => s.score),
                            backgroundColor: ["#ef4444", "#eab308", "#22c55e"],
                            borderRadius: 6
                        }]
                    },
                    options: {
                        indexAxis: "y",
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: {
                            x: { min: 0, max: 1, title: { display: true, text: "Silhouette Score (0 - 1)", font: { size: 10 } }, grid: { color: GRID_COLOR } },
                            y: { grid: { display: false }, ticks: { font: { size: 11, weight: "700" } } }
                        }
                    }
                })
            },
            {
                id: "chart30-22",
                num: "22",
                cat: "evaluasi",
                catLabel: "Model & Evaluasi",
                typeBadge: "Bar Chart",
                badgeClass: "bg-slate-200 text-slate-800",
                title: "Distribusi Residual Error Model Holt-Winters (72 Bulan)",
                desc: "Menunjukkan selisih (Aktual - Prediksi) dari waktu ke waktu. Batang yang menyebar seimbang di atas dan bawah garis nol menandakan model peramalan tidak bias ke satu arah.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.residuals.labels,
                        datasets: [{
                            label: "Residual Error (Kasus)",
                            data: sim.residuals.values,
                            backgroundColor: sim.residuals.values.map(v => v >= 0 ? "rgba(14, 165, 233, 0.7)" : "rgba(239, 68, 68, 0.7)")
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: {
                            x: { ticks: { maxTicksLimit: 12, font: { size: 9 } }, grid: { display: false } },
                            y: { title: { display: true, text: "Selisih Kasus", font: { size: 10 } }, grid: { color: GRID_COLOR } }
                        }
                    }
                })
            },
            {
                id: "chart30-23",
                num: "23",
                cat: "evaluasi",
                catLabel: "Model & Evaluasi",
                typeBadge: "Grouped Bar",
                badgeClass: "bg-violet-100 text-violet-800",
                title: "Proyeksi Kasus Per Kuartal: Tahun 2025 vs Tahun 2026",
                desc: "Merangkum hasil peramalan 24 bulan ke depan per kuartal. Kuartal 1 (Jan–Mar) diproyeksikan sebagai beban puncak setiap tahun sehingga pengadaan stok logistik harus rampung pada Q4 tahun sebelumnya.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.quarterly_forecast.labels,
                        datasets: [
                            {
                                label: "Proyeksi 2025",
                                data: sim.quarterly_forecast.y2025,
                                backgroundColor: "#0284c7",
                                borderRadius: 4
                            },
                            {
                                label: "Proyeksi 2026",
                                data: sim.quarterly_forecast.y2026,
                                backgroundColor: "#8b5cf6",
                                borderRadius: 4
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "top", labels: { boxWidth: 12, font: { size: 10, weight: "700" } } } },
                        scales: baseCartesianScales("Kuartal", "Proyeksi Kasus")
                    }
                })
            },
            {
                id: "chart30-24",
                num: "24",
                cat: "evaluasi",
                catLabel: "Model & Evaluasi",
                typeBadge: "Scatter Plot",
                badgeClass: "bg-teal-100 text-teal-800",
                title: "Korelasi Kepadatan Penduduk vs Incidence Rate (20 Kecamatan)",
                desc: "Memvalidasi fitur kepadatan penduduk pada pemodelan K-Means: titik kecamatan dengan kepadatan tinggi cenderung memiliki Incidence Rate yang jauh lebih tinggi karena nyamuk mudah berpindah antar rumah.",
                config: () => ({
                    type: "scatter",
                    data: {
                        datasets: [1, 2, 3].map(cid => {
                            const meta = clusters.find(c => c.cluster_id === cid);
                            return {
                                label: meta.label.split(" (")[0],
                                data: kec.filter(k => k.cluster_id === cid).map(k => ({
                                    x: k.kepadatan,
                                    y: k.incidence_rate,
                                    nama: k.nama
                                })),
                                backgroundColor: meta.warna,
                                pointRadius: 7
                            };
                        })
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { position: "top", labels: { boxWidth: 10, font: { size: 10, weight: "700" } } },
                            tooltip: {
                                callbacks: {
                                    label: ctx => `${ctx.raw.nama}: Kepadatan ${fmt(ctx.raw.x)}/km² | IR ${ctx.raw.y}`
                                }
                            }
                        },
                        scales: baseCartesianScales("Kepadatan Penduduk (/km²)", "Incidence Rate (per 100rb)")
                    }
                })
            },

            // =====================================================
            // KATEGORI 5: OPERASIONAL LOGISTIK & INTERVENSI (25 - 30)
            // =====================================================
            {
                id: "chart30-25",
                num: "25",
                cat: "logistik",
                catLabel: "Logistik & Intervensi",
                typeBadge: "Doughnut Chart",
                badgeClass: "bg-amber-100 text-amber-800",
                title: "Tempat Penampungan Air Positif Jentik (Simulasi Survei Jumantik)",
                desc: "Mengidentifikasi fokus lokasi perkembangbiakan nyamuk di permukiman warga: Bak Mandi/WC (38,4%) dan Tandon Air (24,6%) menyumbang lebih dari 60% temuan jentik, menegaskan pentingnya menguras rutin 3M Plus.",
                config: () => ({
                    type: "doughnut",
                    data: {
                        labels: sim.breeding_sites.labels,
                        datasets: [{
                            data: sim.breeding_sites.persen,
                            backgroundColor: ["#0284c7", "#0ea5e9", "#f59e0b", "#ef4444", "#8b5cf6"],
                            hoverOffset: 6
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: "58%",
                        plugins: { legend: { position: "right", labels: { boxWidth: 10, font: { size: 10, weight: "600" } } } }
                    }
                })
            },
            {
                id: "chart30-26",
                num: "26",
                cat: "logistik",
                catLabel: "Logistik & Intervensi",
                typeBadge: "Grouped Bar",
                badgeClass: "bg-sky-100 text-sky-800",
                title: "Kebutuhan vs Ketersediaan Buffer Stock Tes NS1 (Simulasi Logistik)",
                desc: "Membandingkan estimasi kebutuhan alat tes cepat antigen DBD (RDT NS1) terhadap stok tersedia di puskesmas per klaster. Zona Merah masih memiliki selisih kekurangan stok paling besar yang perlu segera dipenuhi.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.ns1_logistics.labels,
                        datasets: [
                            {
                                label: "Kebutuhan Ideal (Unit)",
                                data: sim.ns1_logistics.kebutuhan,
                                backgroundColor: "#ef4444",
                                borderRadius: 4
                            },
                            {
                                label: "Stok Tersedia (Unit)",
                                data: sim.ns1_logistics.tersedia,
                                backgroundColor: "#10b981",
                                borderRadius: 4
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "top", labels: { boxWidth: 12, font: { size: 10, weight: "700" } } } },
                        scales: baseCartesianScales("Klaster Wilayah", "Jumlah Kit RDT NS1")
                    }
                })
            },
            {
                id: "chart30-27",
                num: "27",
                cat: "logistik",
                catLabel: "Logistik & Intervensi",
                typeBadge: "Gauge Chart",
                badgeClass: "bg-emerald-100 text-emerald-800",
                title: `Indeks Kesiapan Gerakan 1 Rumah 1 Jumantik (${sim.meta_info.rata_rata_abj}%)`,
                desc: "Diagram setengah lingkaran (Gauge) mengukur pencapaian kepatuhan bebas jentik kota saat ini (90,19%) terhadap kondisi ideal 100%. Diperlukan kenaikan +4,81% lagi untuk menembus ambang aman nasional 95%.",
                config: () => ({
                    type: "doughnut",
                    data: {
                        labels: ["ABJ Tercapai (%)", "Gap Menuju 100% (%)"],
                        datasets: [{
                            data: [sim.meta_info.rata_rata_abj, +(100 - sim.meta_info.rata_rata_abj).toFixed(2)],
                            backgroundColor: ["#10b981", "#e2e8f0"],
                            borderWidth: 0
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        rotation: -90,
                        circumference: 180,
                        cutout: "72%",
                        plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11, weight: "700" } } } }
                    }
                })
            },
            {
                id: "chart30-28",
                num: "28",
                cat: "logistik",
                catLabel: "Logistik & Intervensi",
                typeBadge: "Mixed Chart",
                badgeClass: "bg-indigo-100 text-indigo-800",
                title: "Alokasi Anggaran Mitigasi (Juta Rp) vs Penurunan Kasus (Simulasi)",
                desc: "Menunjukkan strategi efisiensi biaya: penganggaran preventif terbesar pada Q4 sebelum puncak hujan (Rp 920 Juta) menghasilkan dampak penurunan lonjakan kasus tertinggi sebesar 34%.",
                config: () => ({
                    type: "bar",
                    data: {
                        labels: sim.budget_impact.labels,
                        datasets: [
                            {
                                type: "line",
                                label: "Estimasi Penurunan Kasus (%)",
                                data: sim.budget_impact.penurunan_persen,
                                borderColor: "#10b981",
                                backgroundColor: "#10b981",
                                borderWidth: 3,
                                yAxisID: "yPct",
                                tension: 0.3
                            },
                            {
                                type: "bar",
                                label: "Alokasi Anggaran (Juta Rp)",
                                data: sim.budget_impact.anggaran_juta,
                                backgroundColor: "rgba(99, 102, 241, 0.72)",
                                borderRadius: 5,
                                yAxisID: "yRp"
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "top", labels: { boxWidth: 12, font: { size: 10, weight: "700" } } } },
                        scales: {
                            x: { grid: { display: false }, ticks: { font: { size: 10 } } },
                            yRp: { position: "left", title: { display: true, text: "Anggaran (Juta Rp)", font: { size: 10 } }, grid: { color: GRID_COLOR } },
                            yPct: { position: "right", min: 0, max: 45, title: { display: true, text: "Penurunan Kasus (%)", font: { size: 10 } }, grid: { display: false } }
                        }
                    }
                })
            },
            {
                id: "chart30-29",
                num: "29",
                cat: "logistik",
                catLabel: "Logistik & Intervensi",
                typeBadge: "Polar Area",
                badgeClass: "bg-teal-100 text-teal-800",
                title: "Frekuensi Kegiatan Pengendalian Vektor Tahunan (Simulasi)",
                desc: "Membandingkan porsi pelaksanaan program lapangan. Pendekatan preventif berbasis warga (PSN 3M Plus dan Inspeksi Jumantik) jauh lebih sering dilakukan dibanding fogging fokus yang hanya bersifat reaktif.",
                config: () => ({
                    type: "polarArea",
                    data: {
                        labels: sim.vector_ops.labels,
                        datasets: [{
                            data: sim.vector_ops.frekuensi,
                            backgroundColor: [
                                "rgba(16, 185, 129, 0.78)",
                                "rgba(14, 165, 233, 0.78)",
                                "rgba(99, 102, 241, 0.78)",
                                "rgba(245, 158, 11, 0.78)",
                                "rgba(239, 68, 68, 0.78)"
                            ]
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "right", labels: { boxWidth: 10, font: { size: 10, weight: "600" } } } }
                    }
                })
            },
            {
                id: "chart30-30",
                num: "30",
                cat: "logistik",
                catLabel: "Logistik & Intervensi",
                typeBadge: "Line Chart",
                badgeClass: "bg-emerald-100 text-emerald-800",
                title: "Skenario Proyeksi 2025–2026: Baseline vs Intervensi ABJ ≥ 95%",
                desc: "Simulasi perbandingan 3 kurva proyeksi ke depan: jika tidak ada intervensi tambahan (garis merah), kasus tetap tinggi; dengan intervensi agresif menaikkan ABJ hingga ≥95% (garis hijau), puncak wabah dapat ditekan hingga 32%.",
                config: () => ({
                    type: "line",
                    data: {
                        labels: sim.intervention_scenarios.periods,
                        datasets: [
                            {
                                label: "Tanpa Intervensi Baru (Baseline)",
                                data: sim.intervention_scenarios.baseline,
                                borderColor: "#ef4444",
                                borderWidth: 2.5,
                                pointRadius: 2,
                                tension: 0.25
                            },
                            {
                                label: "Intervensi Standar (-14%)",
                                data: sim.intervention_scenarios.standar,
                                borderColor: "#f59e0b",
                                borderDash: [5, 4],
                                borderWidth: 2,
                                pointRadius: 0,
                                tension: 0.25
                            },
                            {
                                label: "Intervensi Agresif ABJ ≥95% (-32%)",
                                data: sim.intervention_scenarios.agresif,
                                borderColor: "#10b981",
                                backgroundColor: "rgba(16, 185, 129, 0.14)",
                                borderWidth: 3,
                                pointRadius: 2,
                                fill: true,
                                tension: 0.25
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { position: "top", labels: { boxWidth: 10, font: { size: 10, weight: "700" } } } },
                        scales: {
                            x: { ticks: { maxTicksLimit: 12, font: { size: 9 } }, grid: { display: false } },
                            y: { title: { display: true, text: "Proyeksi Kasus / Bulan", font: { size: 10 } }, grid: { color: GRID_COLOR } }
                        }
                    }
                })
            }
        ];
    }

    function createChartCard(item) {
        const card = document.createElement("div");
        card.className = "chart30-card glass-card p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between";
        card.setAttribute("data-cat", item.cat);

        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="text-[10px] font-black uppercase tracking-wider text-slate-500">
                        Chart #${item.num} &bull; ${item.catLabel}
                    </span>
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${item.badgeClass}">
                        ${item.typeBadge}
                    </span>
                </div>
                <h4 class="text-sm font-bold text-slate-900 leading-snug mb-3">${item.title}</h4>
                <div class="h-64 w-full relative">
                    <canvas id="${item.id}"></canvas>
                </div>
            </div>
            <div class="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                <span class="font-bold text-slate-900">Penjelasan:</span> ${item.desc}
            </div>
        `;
        return card;
    }

    window.initCharts30Gallery = function (data, sim) {
        if (!data || !sim) return;
        const grid = document.getElementById("charts30-grid");
        if (!grid) return;

        if (!isInitialized) {
            const defs = buildChartDefinitions(data, sim);
            grid.innerHTML = "";
            defs.forEach(item => {
                const card = createChartCard(item);
                grid.appendChild(card);
                const canvas = document.getElementById(item.id);
                if (canvas) {
                    const ctx = canvas.getContext("2d");
                    chartInstances[item.id] = new Chart(ctx, item.config());
                }
            });

            // Setup filter kategori
            const filterBtns = document.querySelectorAll(".charts30-filter-btn");
            const countBadge = document.getElementById("charts30-visible-count");
            filterBtns.forEach(btn => {
                btn.addEventListener("click", () => {
                    filterBtns.forEach(b => {
                        b.classList.remove("bg-sky-600", "text-white");
                        b.classList.add("bg-white", "text-slate-700", "border", "border-slate-300");
                    });
                    btn.classList.remove("bg-white", "text-slate-700", "border", "border-slate-300");
                    btn.classList.add("bg-sky-600", "text-white");

                    const cat = btn.getAttribute("data-cat");
                    let visibleCount = 0;
                    document.querySelectorAll(".chart30-card").forEach(card => {
                        if (cat === "all" || card.getAttribute("data-cat") === cat) {
                            card.classList.remove("hidden");
                            visibleCount++;
                        } else {
                            card.classList.add("hidden");
                        }
                    });
                    if (countBadge) countBadge.innerText = `${visibleCount} Grafik Ditampilkan`;
                    window.resizeCharts30Gallery();
                });
            });

            isInitialized = true;
        } else {
            window.resizeCharts30Gallery();
        }
    };

    window.resizeCharts30Gallery = function () {
        setTimeout(() => {
            Object.values(chartInstances).forEach(ch => {
                if (ch && typeof ch.resize === "function") ch.resize();
            });
        }, 80);
    };
})();
