# Fiber Optic Link Budget & Splicing Simulator

Aplikasi web interaktif untuk menyimulasikan perhitungan **Link Budget** pada jaringan Fiber Optic (FO). Simulator ini dirancang khusus sebagai media pembelajaran siswa **Teknik Komputer & Jaringan (TKJ)** untuk memahami bagaimana redaman (atenuasi), konektor, dan titik sambungan (splice) memengaruhi kualitas sinyal optik dari ujung ke ujung.

Aplikasi ini dibuat dengan sepenuh hati oleh Guru TKJ: [@wahyusmktel](https://github.com/wahyusmktel).

---

## 🌟 Fitur Utama

1. **Autentikasi Aman & UI Tematik:**
   - Dilengkapi sistem Login dan Registrasi berbasis Token (Laravel Sanctum).
   - Tampilan antarmuka *Dark Mode* penuh dengan animasi **Global Network** yang interaktif menggunakan `framer-motion`.
2. **Kalkulasi Link Budget Real-time:**
   - Masukkan *Panjang Kabel (KM)*, *Jumlah Konektor*, dan secara otomatis menghitung *Total Loss*.
   - Standar Redaman: Kabel 0.35 dB/km (1310nm), Konektor 0.5 dB, Splice 0.1 dB.
3. **Titik Sambungan (Splice) Dinamis:**
   - Tambahkan *Splice Point* baru di koordinat KM spesifik secara dinamis.
4. **Visualisasi OTDR (Optical Time-Domain Reflectometer):**
   - Grafik interaktif interaktif menggunakan `recharts` yang memvisualisasikan garis redaman kabel secara *sloping* dan penurunan vertikal (*step-drop*) di titik *splice*.
5. **Manajemen Portofolio Siswa:**
   - Otomatis mencatat nama siswa yang sedang *login*.
   - Dropdown untuk memilih *Skenario Tugas* secara dinamis dari database.
   - Menyimpan semua log perhitungan ke dalam database MySQL sebagai bukti portofolio pembelajaran.

---

## 🛠️ Tech Stack

Aplikasi ini dibangun menggunakan arsitektur **Modern Full-Stack**:
- **Frontend:** React.js (Vite), Tailwind CSS v3, React Router DOM, Framer Motion, Recharts, Lucide React.
- **Backend:** Laravel 11/12 (REST API), Laravel Sanctum (Token Auth), MySQL.
- **Tools:** Composer, npm.

---

## 🚀 Panduan Instalasi & Menjalankan Aplikasi Lokal

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi secara lokal di komputer Anda.

### 1. Persiapan Backend (Laravel)

1. Masuk ke direktori backend:
   ```bash
   cd backend
   ```
2. Instal dependensi PHP:
   ```bash
   composer install
   ```
3. Konfigurasi file `.env`:
   - *Copy* file `.env.example` menjadi `.env`
   - Sesuaikan konfigurasi database (DB_DATABASE, DB_USERNAME, DB_PASSWORD). Pastikan database MySQL sudah dibuat.
4. Jalankan Migrasi & Database Seeder:
   ```bash
   php artisan migrate
   php artisan db:seed
   ```
5. Jalankan server backend:
   ```bash
   php artisan serve
   ```
   *(Backend akan berjalan di `http://localhost:8000`)*

### 2. Persiapan Frontend (React/Vite)

1. Buka terminal baru dan masuk ke direktori frontend:
   ```bash
   cd frontend
   ```
2. Instal dependensi Node:
   ```bash
   npm install
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```
   *(Frontend akan berjalan di `http://localhost:5173`)*

Aplikasi Frontend sudah diatur dengan *proxy* agar secara otomatis merutekan panggilan `/api` ke server Laravel di port 8000.

---

## 🧑‍💻 Hak Cipta
Dikembangkan untuk mendukung dunia pendidikan vokasi di Indonesia.
Dibuat dengan ❤️ oleh Guru TKJ.
