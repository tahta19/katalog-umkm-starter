# 🍱 Katalog UMKM Starter — Dapur Rasa Catering

Website katalog dan sistem pemesanan otomatis untuk bisnis catering yang terintegrasi langsung dengan **Google Sheets** (sebagai database & dashboard monitoring) serta **WhatsApp** untuk konfirmasi pesanan pelanggan.

🔗 **Live Demo:** [katalog-umkm-starter.vercel.app](https://katalog-umkm-starter.vercel.app)

---

## ✨ Fitur Utama

- **Katalog Menu Interaktif:** Menampilkan paket catering lengkap dengan harga, satuan, minimal order, dan filter kategori.
- **Modal Form Pemesanan (`OrderModal.jsx`):**
  - Pengatur jumlah (*quantity stepper*) yang mengikuti batas minimal order tiap paket.
  - Kalkulasi estimasi total harga secara otomatis.
  - Validasi form input (nama pemesan, tanggal & jam pengantaran, alamat lengkap, dan catatan opsional).
  - Konfirmasi sukses di dalam modal sebelum diarahkan otomatis ke WhatsApp.
  - Reset state otomatis sehingga pengguna dapat memesan berkali-kali tanpa perlu *refresh* halaman.
- **Integrasi Google Sheets (Backend Serverless):** Setiap pesanan otomatis dikirim ke tab `Data_Masuk` melalui Google Apps Script (`Kode.gs`) dengan status awal `Pending` dan dropdown warna otomatis.
- **Integrasi WhatsApp:** Setelah data tersimpan di Google Sheets, sistem otomatis membuka WhatsApp dengan format pesan pesanan yang sudah rapi.
- **Monitoring Dashboard & Pengaturan:** Dilengkapi tab `Dashboard` (rekap jumlah pesanan per status & total omzet) dan `Pengaturan` (referensi daftar status).

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Lucide React
- **Backend / API:** Google Apps Script (Web App `/exec`)
- **Database & Reporting:** Google Sheets
- **Deployment:** Vercel

---

## 📂 Struktur Google Sheets

Buat 1 file Google Spreadsheet dengan 3 tab utama berikut:

1. **`Data_Masuk`** (Header di baris 1, kolom `A1:I1`):
   `Timestamp` | `Nama Pemesan` | `Paket` | `Qty` | `Total` | `Jadwal Antar` | `Alamat` | `Catatan` | `Status`
2. **`Dashboard`**:
   Berisi ringkasan otomatis jumlah pesanan (`Total`, `Pending`, `Diproses`, `Approved`, `Selesai`, `Dibatalkan`) serta kalkulasi `Total Omzet` dan `Omzet Selesai` menggunakan rumus `COUNTIF`, `COUNTA`, dan `ARRAYFORMULA`.
3. **`Pengaturan`**:
   Menyimpan daftar referensi status (`Pending`, `Diproses`, `Approved`, `Selesai`, `Dibatalkan`) untuk sinkronisasi dropdown pada kolom `Status`.

---

## 🚀 Cara Menjalankan Secara Lokal

1. **Clone repositori:**
   ```bash
   git clone [https://github.com/tahta19/katalog-umkm-starter.git](https://github.com/tahta19/katalog-umkm-starter.git)
   cd katalog-umkm-starter
Install dependencies:

Bash
npm install
Jalankan server development:

Bash
npm run dev
Build untuk produksi:

Bash
npm run build
⚙️ Konfigurasi Google Apps Script
Buka Google Spreadsheet Anda, lalu masuk ke Ekstensi → Apps Script.

Salin kode Kode.gs yang menangani fungsi doGet() dan doPost(e) untuk menyimpan data ke tab Data_Masuk (mulai baris 2 agar tidak menimpa header) sekaligus menyalin data validation dropdown dari sel I2.

Klik Terapkan → Penerapan baru → Aplikasi Web:

Jalankan sebagai: Saya (akun pemilik)

Yang memiliki akses: Siapa saja

Salin URL Web App (/exec) yang dihasilkan, lalu tempelkan ke variabel GAS_WEBAPP_URL di dalam file src/components/OrderModal.jsx.

Setiap kali memperbarui Kode.gs, pastikan untuk melakukan deployment ulang via Terapkan → Kelola penerapan → Edit → Versi baru → Terapkan.

👤 Pembuat
Tahta Karisma

GitHub: @tahta19


Setelah disimpan ke file `README.md`, tinggal jalankan:
```bash
git add README.md
git commit -m "docs: add README.md"
git push2
