import os

# Define the content for the Markdown file
full_stack_prompt = """# Project Brief: Fiber Optic Link Budget & Splicing Simulator

## 1. Project Overview
Membangun sebuah aplikasi web simulator untuk menghitung Link Budget Fiber Optic dan memvisualisasikan grafik redaman (seperti tampilan OTDR). Aplikasi ini ditujukan untuk media pembelajaran siswa TKJ (Teknik Komputer & Jaringan).

**Stack:**
- **Backend:** Laravel 11/12 (REST API)
- **Frontend:** React.js (Vite), Tailwind CSS
- **Visualization:** Recharts / Chart.js
- **State Management:** React Context or Zustand

---

## 2. Core Logic & Konstanta (Physical Layer)
Sistem harus menggunakan variabel standar berikut untuk perhitungan otomatis:
- **Atenuasi Kabel (Alpha):** 0.35 dB/km (1310nm) atau 0.20 dB/km (1550nm).
- **Loss per Splice (S):** 0.1 dB (rata-rata sambungan fusion).
- **Loss per Connector (C):** 0.5 dB.
- **Safety Margin (Ms):** 3 dB.
- **Formula Total Loss (L):** `L = (Alpha * L_cable) + (n_splice * S) + (n_connector * C) + Ms`

---

## 3. Database Schema (Laravel)
Buatlah migrasi dan model untuk:
- `scenarios`: `id, title, description, target_loss_limit, cable_length_km, created_at, updated_at`.
- `student_submissions`: `id, scenario_id, student_name, total_loss_calculated, status (pass/fail), configuration_json`.

---

## 4. Requirement Prompt untuk Claude

### Phase 1: API & Backend (Laravel)
"Sebagai Senior Laravel Developer, buatkan REST API untuk Fiber Optic Simulator. 
1. Buat Model & Migration untuk `Scenario` dan `Submission`.
2. Buat `ScenarioController` untuk CRUD data skenario tugas siswa.
3. Buat `CalculationController` yang menerima input (jarak, jumlah splice, jumlah connector) dan mengembalikan hasil kalkulasi Total Loss berdasarkan standar FO.
4. Pastikan output API dalam format JSON yang bersih."

### Phase 2: UI & Simulation Logic (React)
"Sebagai Senior React Developer, buatkan Dashboard Simulator menggunakan Tailwind CSS dan Recharts.
1. **Interactive Form:** Input untuk Panjang Kabel (KM), Slider/Input untuk Jumlah Sambungan (Splice), dan Jumlah Konektor.
2. **Real-time Result:** Tampilkan Total Loss, Power Budget (dBm), dan status 'Link OK' atau 'Signal Loss'.
3. **OTDR Visualizer:** Buat komponen `OTDRChart.jsx`. Visualisasikan garis redaman kabel. 
   - Grafik harus menurun (sloping) sesuai jarak.
   - Setiap titik 'Splice' harus divisualisasikan sebagai 'Step Drop' (penurunan vertikal kecil) pada grafik.
   - Gunakan `recharts` LineChart untuk merepresentasikan ini."

### Phase 3: Integration
"Gabungkan Frontend React dengan API Laravel. Pastikan saat user menyimpan konfigurasi, data terkirim ke database sebagai portofolio pengerjaan siswa."

---

## 5. User Experience (UX) Goals
- User bisa menambah titik splice secara dinamis pada koordinat KM tertentu (misal: Splice 1 di KM 2, Splice 2 di KM 5).
- Grafik harus reaktif; setiap perubahan input langsung mengubah kemiringan garis di chart.
- Desain UI bertema 'Dark Mode' atau 'Industrial Lab' agar cocok dengan vibe anak TKJ/Networking.
"""

# Save the content to a file
file_path = "/mnt/data/Prompt_Project_FO_Simulator.md"
with open(file_path, "w") as f:
    f.write(full_stack_prompt)

file_path