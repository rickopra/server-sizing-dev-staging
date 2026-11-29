# Kalkulator Server DEV & STAGING

Simulasi pengadaan dua server fisik terpisah. Data awal fiktif. Tidak perlu backend atau database.

## Jalankan lokal

Dari folder repo:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Buka http://127.0.0.1:8765/. Jika port sudah dipakai, ganti `8765` pada perintah dan URL.

## Simulasi dan cetak

1. Tambah atau edit proyek. Isi vCPU, RAM dan disk untuk DEV dan STAGING.
2. Ubah asumsi lewat **Asumsi sizing**. Buka **Spesifikasi** untuk BOM per server.
3. Klik **Salin RFQ** untuk teks vendor tanpa anggaran. Klik **PDF anggaran**, lalu pilih **Save as PDF** untuk mencetak spesifikasi dan estimasi kedua server.

[Contoh PDF spesifikasi lengkap](contoh-spesifikasi-server.pdf). Estimasi bukan penawaran vendor; stok dan kompatibilitas komponen perlu dikonfirmasi. Perubahan simulasi tersimpan di browser, bukan di GitHub.
