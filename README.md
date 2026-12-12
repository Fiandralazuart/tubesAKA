# 🔍 Binary Search Lab

**Binary Search Lab** adalah aplikasi berbasis web yang dikembangkan sebagai bagian dari *Tugas Besar Analisis dan Kompleksitas Algoritma (AKA)*. Aplikasi ini dirancang untuk mendemonstrasikan, menganalisis, dan membandingkan kinerja **Binary Search Iteratif** serta **Binary Search Rekursif** melalui eksperimen interaktif dan pengukuran waktu eksekusi.

Aplikasi ini memungkinkan pengguna bereksperimen dengan berbagai ukuran dataset, field pencarian, dan nilai target untuk mengamati kinerja kedua algoritma.

---

## ✨ Fitur

- **Binary Search Iteratif**  
  Implementasi pencarian menggunakan iterasi dan perulangan.

- **Binary Search Rekursif**  
  Implementasi pencarian menggunakan pemanggilan fungsi secara rekursif.

- **Eksperimen Interaktif**  
  Jalankan satu eksperimen dengan memilih field, nilai target, dan ukuran input.

- **Eksperimen Penuh**  
  Jalankan beberapa eksperimen secara otomatis untuk membandingkan kinerja algoritma pada berbagai ukuran input.

- **Pengukuran Kinerja**  
  Ukur dan bandingkan waktu eksekusi Binary Search Iteratif dan Rekursif.

- **Visualisasi Kinerja**  
  Visualisasikan perbandingan waktu eksekusi melalui grafik interaktif.

- **Hasil Eksperimen**  
  Lihat hasil eksperimen yang tersimpan, termasuk waktu eksekusi, indeks pencarian, dan verifikasi hasil.

- **Ringkasan Kinerja**  
  Bandingkan rata-rata waktu eksekusi, tentukan algoritma yang lebih cepat, dan lihat keunggulan kecepatannya berdasarkan eksperimen yang telah selesai.

- **Ringkasan Dataset**  
  Tampilkan informasi dataset, termasuk total baris, total kolom, dan ukuran input maksimum.

---

## 🛠️ Teknologi

- **Next.js** – Framework React untuk pengembangan aplikasi web
- **React** – Library UI
- **TypeScript** – JavaScript dengan tipe yang aman
- **Tailwind CSS** – Framework CSS berbasis utility
- **shadcn/ui** – Komponen UI
- **Recharts** – Visualisasi data dan grafik
- **Lucide React** – Library ikon

---

## 📊 Dataset

Aplikasi ini menggunakan dataset `healthcare_dataset.csv`.

Dataset disimpan secara lokal di direktori public proyek:

```text
public/
└── dataset/
    └── healthcare_dataset.csv
```

Dataset dimuat langsung oleh aplikasi dan digunakan sebagai sumber data untuk eksperimen Binary Search.

---

## 🚀 Memulai

### Prasyarat

Pastikan perangkat telah memasang:

- Node.js
- npm

Anda dapat memeriksa instalasi dengan menjalankan:

```bash
node -v
npm -v
```

### Instalasi

Clone repository ini:

```bash
git clone https://github.com/USERNAME/tubes-aka.git
```

Masuk ke direktori proyek:

```bash
cd tubes-aka
```

Pasang dependency:

```bash
npm install
```

### Menjalankan Server Pengembangan

Jalankan server pengembangan:

```bash
npm run dev
```

Buka browser dan kunjungi:

```text
http://localhost:3000
```

---

## 🧪 Cara Menggunakan

### 1. Melihat Ringkasan Dataset

Lihat informasi dataset, termasuk:

- Total baris
- Total kolom
- Ukuran input maksimum

### 2. Mengatur Eksperimen

Pilih parameter eksperimen:

- **Field** – Kolom yang digunakan untuk pencarian
- **Target** – Nilai yang dicari
- **Ukuran Input** – Jumlah baris yang digunakan dalam eksperimen

### 3. Menjalankan Satu Eksperimen

Klik **Run Experiment** untuk menjalankan Binary Search Iteratif dan Rekursif dengan konfigurasi yang dipilih.

Aplikasi akan menyimpan:

- Waktu eksekusi iteratif
- Waktu eksekusi rekursif
- Hasil pencarian iteratif
- Hasil pencarian rekursif
- Status verifikasi hasil

### 4. Menjalankan Eksperimen Penuh

Klik **Run Full Experiment** untuk menjalankan eksperimen secara otomatis pada beberapa ukuran input.

Hal ini memungkinkan pengguna mengamati dan membandingkan kinerja kedua algoritma pada berbagai ukuran input.

### 5. Menganalisis Hasil

Gunakan grafik kinerja dan hasil eksperimen untuk menganalisis:

- Perbedaan waktu eksekusi
- Tren kinerja saat ukuran input bertambah
- Algoritma yang lebih cepat
- Rata-rata waktu eksekusi
- Keunggulan kecepatan
- Konsistensi hasil pencarian

---

## 📁 Struktur Proyek

```text
src/
├── app/
├── components/
└── lib/
```
