# Kalkulator Server DEV & STAGING

Simulasi pengadaan dua server fisik terpisah. Data awal: `DSD new.xlsx`, sheet `Project Register`, baris 2–31. Sebanyak 30 entri diringkas menjadi 25 baris sizing; total dicocokkan dengan K33:L35. Host bersama tidak dihitung ganda; empat entri TBA masih placeholder. Kapasitas adalah estimasi, bukan metrik produksi. Tidak perlu backend atau database.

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
