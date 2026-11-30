# ✅ Panduan & Checklist Pengujian Sistem (Study Planner / BelajarAje)

Dokumen ini berisi skenario verifikasi alur utama pada **Web Admin (`web-admin/`)**, **Backend API (`backend/`)**, dan **Mobile App (`app/`)**.

## 1. Autentikasi & Otorisasi (JWT + RBAC)
| ID | Skenario Uji | Input / Langkah | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :---: |
| **AUTH-01** | Login Demo Mahasiswa | Login dengan `siswa` / `siswa123` | Token JWT tersimpan, diarahkan ke Dashboard Mahasiswa | Pass |
| **AUTH-02** | Login Demo Mentor/Admin | Login dengan `admin` / `admin123` | Akses menu Admin terbuka, dapat melihat statistik seluruh mahasiswa | Pass |
| **AUTH-03** | Validasi Kredensial Salah | Login dengan password salah | Server mengembalikan HTTP `401` dan pesan error tampil di UI | Pass |
| **AUTH-04** | Isolasi Data Antar User | User `siswa` mengakses tugas milik `budi` | Server menolak akses dengan HTTP `403 Forbidden` | Pass |

## 2. CRUD Tugas & Jadwal Perkuliahan (SQLite)
| ID | Skenario Uji | Input / Langkah | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :---: |
| **CRUD-01** | Tambah Tugas Baru | Isi judul, mata kuliah, deadline, dan prioritas | Tugas tersimpan di SQLite (`201 Created`) & tampil di Web + Mobile | Pass |
| **CRUD-02** | Validasi Form Kosong | Submit tugas tanpa judul/deadline | Ditolak dengan pesan validasi (`400 Bad Request`) tanpa crash | Pass |
| **CRUD-03** | Update Status Tugas | Ubah status dari `pending` ke `completed` | Perubahan tersimpan permanen setelah refresh halaman | Pass |
| **CRUD-04** | Kelola Jadwal Mingguan | Tambah & hapus jadwal kuliah (`Senin`–`Minggu`) | Jadwal terurut otomatis berdasarkan hari dan jam mulai | Pass |

## 3. StudyMate AI & Ketahanan Offline
| ID | Skenario Uji | Input / Langkah | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :---: |
| **AI-01** | Rekomendasi Prioritas | Tanya *"Apa tugas paling mendesak saya?"* | AI membaca tugas aktif user dari SQLite dan memberi urutan prioritas | Pass |
| **AI-02** | Konfirmasi Aksi AI | Minta AI membuat tugas baru lalu klik **Konfirmasi** | Data baru masuk ke tabel `tasks` setelah persetujuan eksplisit user | Pass |
| **OFF-01** | Offline Fallback Mode | Matikan koneksi backend lalu buka Web / Expo Go | Client otomatis memakai cache `localStorage` / `AsyncStorage` tanpa blank screen | Pass |
