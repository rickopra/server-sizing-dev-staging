# Kalkulator Server DEV & STAGING

Simulasi pengadaan dua server fisik terpisah. Data awal: `DSD new.xlsx`, sheet `Project Register`, baris 2–31. Sebanyak 30 entri diringkas menjadi 25 baris sizing; total dicocokkan dengan K33:L35. Host bersama tidak dihitung ganda; empat entri TBA masih placeholder. Kapasitas adalah estimasi, bukan metrik produksi. Tidak perlu backend atau database.

## Perubahan dari register sebelumnya

Nama dan status 30 entri utama tetap. Empat entri setelah rekap juga sudah ada di file lama: **Falcon** (diarsipkan), **Fulan - A Virtual Team**, **ATI Platform**, dan **Mercury** (belum ada estimasi). Keempatnya dapat dicari di aplikasi, tetapi tidak masuk sizing. Tidak ada ETA yang terisi di register.

| Lingkungan | vCPU lama / baru | RAM (GB) lama / baru | SSD (GB) lama / baru |
|---|---:|---:|---:|
| DEV | 52 / **54** | 128 / **132** | 1.240 / **1.280** |
| STAGING | 62 / **62** | 196 / **196** | 1.560 / **1.560** |

- **Host bersama 1:** SQ-BCA Travel Fair, Hermes, Galileo Rewards (GRS), Olympus. Satu alokasi per lingkungan.
- **ETM AU / NZ:** berbagi host di DEV dan STAGING. **PULSE:** host sendiri di kedua lingkungan.
- **PH Maverick / Odessy / Argonauts:** berbagi host; inferensi lokal tidak termasuk.
- **Astraea:** dua VM STAGING, masing-masing 4 vCPU, 16 GB RAM, 100 GB SSD. Total tidak berubah.

## CPU baseline

DEV: **1 × Intel Xeon Silver 4514Y (16 core / 32 thread)** ([Lenovo P/N `4XG7A91454`](https://lenovopress.lenovo.com/lp1601-thinksystem-sr650-v3-server#processor-options)). Dengan pertumbuhan 20% dan cadangan host 2 core, 54 vCPU menjadi 64,8 vCPU untuk 28 thread anggaran VM: 2,31 vCPU per thread, di bawah ambang sizing 2,5. STAGING tetap **2 × Intel Xeon Silver 4510 (24 core / 48 thread total)** dengan ambang 2,0. Rasio adalah asumsi perencanaan, bukan jaminan performa atau pinning CPU.

## Opsi RAM Lenovo SR650 V3

Pilih **Asumsi sizing**, lalu platform Lenovo. Pilihan DIMM dihitung **per CPU**; dua CPU memakai susunan identik. Kapasitas VM DSD dan cadangan tidak berubah.

Baseline pengadaan: dua Lenovo SR650 V3 terpisah, masing-masing **8 × 32 GB = 256 GB**, P/N `4X77A88051`. DEV memakai 8 DIMM pada 1 CPU (batas 90%). STAGING memakai 4 DIMM per CPU, 2 CPU (batas 96%). STAGING menyisakan 12 GB fisik setelah kebutuhan dan cadangan. Harga kedua BOM perlu penawaran vendor.

| Opsi | Susunan per CPU | RAM fisik | Kebutuhan dengan cadangan |
|---|---|---:|---:|
| DEV hemat (1 CPU) | 6 × 32 GB atau 12 × 16 GB | 192 GB | 167 GB (87,0%) |
| STAGING lega (2 CPU) | 6 × 32 GB atau 12 × 16 GB | 384 GB | 244 GB (63,5%) |
| STAGING ketat (2 CPU) | 8 × 16 GB atau 4 × 32 GB | 256 GB | 244 GB (95,3%) |

STAGING 256 GB tidak lolos batas 90%; baseline memakai pengecualian 96% tanpa mengurangi cadangan pertumbuhan. Jika 90% wajib, pilih 384 GB dengan DIMM manual. Baseline STAGING mengaktifkan 4 dari 8 kanal per CPU; alternatif 16 × 16 GB mengaktifkan semua kanal pada kapasitas sama. Validasi bandwidth dan beban puncak sebelum pengadaan. Konfirmasi kecepatan efektif, P/N, harga, dan stok dengan vendor.

[Lenovo: aturan dan opsi RDIMM](https://lenovopress.lenovo.com/lp1601-thinksystem-sr650-v3-server#memory-options) (P/N 16 GB `4X77A88087` dan 32 GB `4X77A88051`) · [Lenovo: urutan slot independent mode](https://pubs.lenovo.com/sr650-v3/memory_module_installation_order_independent). 7 atau 14 DIMM per CPU tidak didukung. Opsi manual tidak diterapkan ke Dell/HPE; estimasi Dell lama tidak dipakai untuk Lenovo.

## Storage data VM

| Server | Alokasi DSD | Target minimum setelah format | SSD enterprise, RAID 10 | Setelah RAID, sebelum format |
|---|---:|---:|---|---:|
| DEV | 1.280 GB | 1.740 GB | 4 × 960 GB SATA RI (`4XB7B09968`) | 1,92 TB |
| STAGING | 1.560 GB | 2.120 GB | 6 × 960 GB SATA MU (`4XB7B09973`) | 2,88 TB |

Asumsi anggaran kapasitas: +10% pertumbuhan disk, +5% snapshot atas volume setelah pertumbuhan, batas isi datastore 85%, dan 7% allowance format/metadata. Ini asumsi perencanaan, bukan batas teknis SSD atau hasil ukur. Skenario DEV mengisi sekitar 83% kapasitas setelah allowance format; jika proyeksi bertambah atau snapshot lebih lama, hitung ulang lewat **Asumsi sizing**. Backup tetap di luar host. Boot hypervisor tetap terpisah menggunakan RAID 1.

[Lenovo: SSD SATA 2,5 inci](https://lenovopress.lenovo.com/lp1601-thinksystem-sr650-v3-server#table-25-inch-hot-swap-6-gb-sata-ssds) · [Lenovo: controller RAID 940-8i](https://lenovopress.lenovo.com/lp1601-thinksystem-sr650-v3-server#controllers-for-internal-storage). Vendor perlu konfirmasi backplane, kapasitas setelah format, IOPS, latensi, endurance, stok, dan harga. Untuk STAGING, minta juga harga pembanding 4 × 1,6 TB SAS MU (3,20 TB setelah RAID 10). Enam SSD SATA tidak otomatis lebih murah atau setara performanya.

## Jalankan lokal

Dari folder repo:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Buka http://127.0.0.1:8765/. Jika port sudah dipakai, ganti `8765` pada perintah dan URL.

## Simulasi dan cetak

1. Tambah atau edit proyek. Isi vCPU, RAM dan disk untuk DEV dan STAGING. ETA opsional, kosong karena register tidak mencantumkan target proyek.
2. Ubah asumsi lewat **Asumsi sizing**. Buka **Spesifikasi** untuk BOM per server.
3. Klik **Salin RFQ** untuk teks vendor tanpa anggaran. Klik **PDF anggaran**, lalu pilih **Save as PDF** untuk mencetak spesifikasi dan estimasi kedua server.

[Contoh format PDF dengan data fiktif](contoh-spesifikasi-server.pdf). Untuk hasil DSD, gunakan **PDF anggaran** dari aplikasi. Estimasi bukan penawaran vendor; stok dan kompatibilitas komponen perlu dikonfirmasi. Simulasi lama tetap tersimpan di browser. Untuk menggantinya dengan data awal, pilih **Asumsi sizing → Pulihkan data DSD**.
