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

## Opsi RAM Lenovo SR650 V3

Pilih **Asumsi sizing**, lalu platform Lenovo. Pilihan DIMM dihitung **per CPU**; dua CPU memakai susunan identik. Kapasitas VM DSD dan cadangan tidak berubah.

Baseline pengadaan: dua Lenovo SR650 V3 terpisah, **256 GB per server**. DEV memakai 8 × 32 GB (1 CPU, batas 90%); STAGING memakai 16 × 16 GB (8 per CPU, 2 CPU, batas 96%). STAGING menyisakan 12 GB fisik setelah kebutuhan dan cadangan. Harga kedua BOM perlu penawaran vendor.

| Opsi | Susunan per CPU | RAM fisik | Kebutuhan dengan cadangan |
|---|---|---:|---:|
| DEV hemat (1 CPU) | 6 × 32 GB atau 12 × 16 GB | 192 GB | 167 GB (87,0%) |
| STAGING lega (2 CPU) | 6 × 32 GB atau 12 × 16 GB | 384 GB | 244 GB (63,5%) |
| STAGING ketat (2 CPU) | 8 × 16 GB atau 4 × 32 GB | 256 GB | 244 GB (95,3%) |

STAGING 256 GB tidak lolos batas 90%; baseline memakai pengecualian 96% tanpa mengurangi cadangan pertumbuhan. Validasi beban puncak sebelum pengadaan. Jika 90% wajib, pilih 384 GB dengan DIMM manual. Pada kapasitas sama, utamakan 8 kanal aktif per CPU untuk bandwidth; 12 × 16 GB per CPU memakai sampai 2 DIMM per kanal. Konfirmasi kecepatan efektif, P/N, harga, dan stok dengan vendor.

[Lenovo: aturan dan opsi RDIMM](https://lenovopress.lenovo.com/lp1601-thinksystem-sr650-v3-server#memory-options) (Xeon Silver 4510 mendukung 16 GB `4X77A88087` dan 32 GB `4X77A88051`) · [Lenovo: urutan slot independent mode](https://pubs.lenovo.com/sr650-v3/memory_module_installation_order_independent). 7 atau 14 DIMM per CPU tidak didukung. Opsi manual tidak diterapkan ke Dell/HPE; estimasi Dell lama tidak dipakai untuk Lenovo.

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
