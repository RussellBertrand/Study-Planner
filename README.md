# 📚 Study Planner — Platform Manajemen & Perencanaan Belajar Siswa

Proyek Capstone Web & Mobile Application Development (Kelompok 4).  
Aplikasi manajemen tugas belajar cerdas yang menghubungkan **Mahasiswa/Siswa** dalam menyusun rencana studi dan **Mentor/Admin** dalam memantau serta mendampingi progres belajar.

---

## 👥 Tim Pengembang (Kelompok 4)

| Nama Lengkap                            | NIM         | Peran Utama                     |
| --------------------------------------- | ----------- | ------------------------------- |
| **Jason Benaia Hamonangan Simanjuntak** | 01881250045 | Web Admin Frontend              |
| **Joy Cristian Sinaga**                 | 01881250048 | Backend & Database Architect    |
| **Russell Betrand Victorio Pakpahan**   | 01881250053 | System Integration & Deployment |

---

## 🏗️ Arsitektur Sistem (3 Komponen)

Sistem dirancang modular menjadi tiga komponen independen:

```mermaid
flowchart TD
    Web["Web Admin App (web-admin/)<br/>React + Vite<br/>Vercel / localhost:5173"]
    Mobile["Mobile App (app/)<br/>React Native + Expo SDK 58<br/>Expo Go / Android & iOS"]
    API["Shared REST API (backend/server.js)<br/>Node.js + Express + JWT Auth (middleware.js)<br/>/auth, /tasks, /schedules, /admin, /ai<br/>Render / localhost:3000"]
    DB[("Database (backend/database.sqlite & db.js)<br/>SQLite Relational Database<br/>File Lokal di Server Backend")]
    AI["AI Service (backend/aiService.js)<br/>Google Gemini API<br/>Google Cloud API"]

    Web <-->|"HTTPS / REST JSON + JWT"| API
    Mobile <-->|"HTTPS / REST JSON + JWT"| API
    API <-->|"SQL Queries (db.js)"| DB
    API <-->|"HTTPS API Request / Response"| AI
```

```
### Struktur Direktori Proyek

```text
Study-Planner/
├── web-admin/                  # Web Frontend Admin & Student Dashboard (React + Vite)
│   ├── src/
│   │   ├── pages/              # 11 halaman (Home, Login, Dashboard, Tasks, Schedule, Pomodoro, Admin, dll.)
│   │   ├── components/         # Komponen modular (chat/, tasks/, common/, pomodoro/, academic/)
│   │   ├── hooks/              # Custom React hooks
│   │   └── api.js              # API client terpusat + localStorage offline fallback
├── backend/                    # RESTful API Server (Node.js + Express + SQLite + JWT)
│   ├── server.js               # Entry point Express & mounting seluruh route
│   ├── db.js                   # Inisialisasi skema SQLite & auto-seeding akun/data demo
│   ├── middleware.js           # Autentikasi JWT (authenticateToken) & RBAC (requireRole)
│   ├── authRoutes.js           # Endpoint register, login, profil, & ganti password
│   ├── taskRoutes.js           # Endpoint CRUD tugas mahasiswa
│   ├── scheduleRoutes.js       # Endpoint CRUD jadwal perkuliahan mingguan
│   ├── adminRoutes.js          # Endpoint monitoring & statistik khusus Mentor/Admin
│   ├── aiRoutes.js             # Endpoint StudyMate AI chat, riwayat, & konfirmasi aksi
│   └── aiService.js            # Injeksi konteks real-time, OpenAI integration, & fallback engine
├── app/                        # Mobile Application (React Native + Expo SDK 58)
│   └── src/
│       ├── screens/            # 6 layar utama (Login, Dashboard, Tasks, Schedule, Courses, Profile)
│       ├── context/            # State management global (AuthContext & TaskContext)
│       └── services/api.js     # Fetch dengan AbortController timeout + AsyncStorage fallback
├── doc/
│   ├── TESTING_CHECKLIST.md    # Skenario verifikasi alur utama pada Web Admin, Backend API dan Mobile App
├── vercel.json                 # Konfigurasi routing unified deployment (Web + Backend API)
├── project-submission-guide.md # Panduan milestone & dokumen desain Capstone
└── README.md                   # Dokumentasi proyek
```

---

## 🗄️ Skema Database Relasional (SQLite)

Database (`backend/database.sqlite`) diinisialisasi otomatis oleh `backend/db.js` dengan relasi *foreign key* (`ON DELETE CASCADE`):

| Tabel | Kolom Utama | Fungsi |
| :--- | :--- | :--- |
| **`users`** | `id`, `username`, `password_hash`, `name`, `role`, `bio`, `avatar_url`, `created_at` | Menyimpan akun `user` (mahasiswa) dan `admin` (mentor) dengan password ter-hash `bcryptjs`. |
| **`tasks`** | `id`, `user_id`, `title`, `subject`, `deadline`, `priority`, `status`, `created_at` | Menyimpan daftar tugas belajar per mahasiswa (`low`/`medium`/`high`, `pending`/`in_progress`/`completed`). |
| **`schedules`** | `id`, `user_id`, `day`, `subject`, `start_time`, `end_time`, `room`, `lecturer` | Menyimpan jadwal kuliah mingguan (`Senin`–`Minggu`) untuk ditampilkan di Web, Mobile, & konteks AI. |
| **`chat_messages`** | `id`, `user_id`, `sender`, `text`, `action_payload`, `created_at` | Menyimpan riwayat percakapan **StudyMate AI** dan proposal aksi berbasis JSON. |

---

## 🚀 Panduan Menjalankan Sistem Secara Lokal

### Prasyarat

- [Node.js](https://nodejs.org/) versi 18 atau lebih baru
- npm versi 9 atau lebih baru

---

### 1. Menjalankan Backend API (`backend/`)

Server backend menyediakan REST API, otentikasi JWT, dan database SQLite lokal.

```bash
# Masuk ke folder backend
cd backend

# Pasang dependensi
npm install

# Buat file konfigurasi environment lokal
# (Bisa menduplikasi dari .env.example)
copy .env.example .env

# Jalankan server
npm run dev   # atau npm start
```

- Server backend akan berjalan di: **`http://localhost:3000`**
- Database SQLite (`database.sqlite`) akan dibuat dan di-seed data awal secara otomatis saat pertama kali server dijalankan.

---

### 2. Menjalankan Web Admin Dashboard (`web-admin/`)

Dashboard web dibangun menggunakan React + Vite, terintegrasi penuh ke backend API.

```bash
# Buka terminal baru, masuk ke folder web-admin
cd web-admin

# Pasang dependensi
npm install

# Jalankan Vite development server
npm run dev
```

- Buka tautan di browser: **`http://localhost:5173/study-planner/`**
- Terdapat fitur proteksi rute (otomatis redirect ke `/login` jika belum memiliki sesi aktif).

---

### 3. Menjalankan Aplikasi Mobile (`app/`)

Aplikasi mobile dibangun menggunakan **React Native + Expo SDK 58**, mendukung penuh perangkat fisik Android maupun iOS via Expo Go.

```bash
# Buka terminal baru, masuk ke folder app
cd app

# Pasang dependensi
npm install

# Buat/sesuaikan file konfigurasi .env
# Ganti dengan IP lokal laptop Anda (cek via 'ipconfig' di Windows atau 'ifconfig' di Mac/Linux)
copy .env.example .env
```

Contoh konfigurasi `.env`:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000/api
```

> ⚠️ **Penting untuk Expo Go di HP Fisik:**  
> Jangan gunakan `localhost` karena pada HP fisik, `localhost` akan mengarah ke HP itu sendiri. Gunakan IP lokal laptop Anda dan pastikan HP serta laptop terhubung ke jaringan Wi-Fi yang sama.
>
> _Catatan:_ Aplikasi juga dilengkapi **Resilient Offline/Demo Mode** otomatis menggunakan AsyncStorage jika backend sedang offline.

Jalankan Expo development server:

```bash
npx expo start
```

- **Android:** Buka aplikasi **Expo Go**, ketuk _"Scan QR code"_, dan pindai QR code yang tampil di terminal.
- **iOS:** Buka aplikasi **Kamera bawaan**, arahkan ke QR code, lalu ketuk notifikasi untuk membuka di **Expo Go**.
- **Web Preview:** Tekan tombol `w` di terminal untuk menjalankan versi web.

---

## 🔐 Akun Demo untuk Pengujian

Database sudah dilengkapi akun bawaan (_seeded data_):

| Role               | Username | Password   | Deskripsi Akses                                            |
| ------------------ | -------- | ---------- | ---------------------------------------------------------- |
| **Mentor / Admin** | `admin`  | `admin123` | Akses penuh melihat semua tugas mahasiswa & kontrol status |
| **Siswa / User**   | `siswa`  | `siswa123` | Mengelola tugas mandiri, menambah tugas, cek prioritas     |
| **Siswa / User**   | `budi`   | `321`      | Akun mahasiswa kedua untuk simulasi multi-pengguna         |

> 💡 **Tip:** Pada halaman Login, tersedia tombol **"Demo 1-Klik"** untuk masuk secara instan tanpa perlu mengetik manual.

---

## 🔌 Rangkuman REST API Endpoints

Backend berjalan di `http://localhost:3000` dengan endpoint berikut:

### Autentikasi & Profil (`/api/auth`)

- `POST /api/auth/register` — Pendaftaran pengguna baru (`user` atau `admin`)
- `POST /api/auth/login` — Login pengguna & menghasilkan token JWT
- `GET /api/auth/me` — Mengambil data profil pengguna yang sedang login (_Auth Bearer_)
- `PUT /api/auth/profile` — Mengupdate profil (nama, bio, avatar)
- `PUT /api/auth/password` — Mengubah kata sandi pengguna dengan verifikasi bcrypt

### Manajemen Tugas / Tasks (`/api/tasks`)

- `GET /api/tasks` — Mengambil daftar tugas (Admin: semua tugas; User: tugas pribadi)
- `GET /api/tasks/:id` — Mengambil detail satu tugas
- `POST /api/tasks` — Menambah tugas baru (judul, mata kuliah, deadline, prioritas, status)
- `PUT /api/tasks/:id` — Mengupdate data tugas atau status (`pending`, `in_progress`, `completed`)
- `DELETE /api/tasks/:id` — Menghapus tugas dari sistem

### Manajemen Jadwal Perkuliahan (`/api/schedules`)

- `GET /api/schedules` — Mengambil jadwal mingguan (opsional filter `?day=Senin`)
- `POST /api/schedules` — Menambahkan agenda perkuliahan baru
- `PUT /api/schedules/:id` — Mengupdate jadwal perkuliahan
- `DELETE /api/schedules/:id` — Menghapus jadwal

### Admin Control Panel (`/api/admin`)

- `GET /api/admin/users` — Mengambil daftar pengguna dan metrik pengerjaan tugas siswa (khusus `admin`)
- `GET /api/admin/stats` — Mengambil statistik platform menyeluruh (khusus `admin`)
- `DELETE /api/admin/users/:id` — Menghapus pengguna dari sistem (khusus `admin`)

### StudyMate AI Assistant (`/api/ai`)

- `POST /api/ai/chat` — Berinteraksi dengan asisten AI kontekstual real-time (menganalisis tugas aktual, deadline mendesak, jadwal kuliah)
- `POST /api/ai/action/confirm` — Mengeksekusi proposal aksi cerdas (tambah tugas/jadwal) setelah konfirmasi pengguna
- `GET /api/ai/history` — Mengambil riwayat percakapan AI
- `DELETE /api/ai/history` — Membersihkan riwayat chat pengguna

---

## 🤖 StudyMate AI — Fitur Asisten Cerdas

StudyMate AI adalah asisten belajar cerdas yang hadir di Web dan Mobile:

1. **Injeksi Konteks Real-Time (`getUserContext`):** Membaca tugas aktif, tenggat waktu mendesak ($\le 3$ hari), tingkat penyelesaian tugas, dan jadwal kuliah mingguan pengguna langsung dari SQLite sebelum menyusun jawaban.
2. **Human-in-the-Loop Action Proposals:** AI dapat mengusulkan pembuatan tugas baru, perubahan status tugas, atau penambahan jadwal kuliah, dan **hanya menulis ke database** setelah pengguna menekan tombol **Konfirmasi** secara eksplisit.
3. **Dual Intelligence Engine:** Menggunakan **OpenAI (`gpt-4o-mini`)** apabila `OPENAI_API_KEY` dikonfigurasi, serta otomatis beralih ke **Contextual Heuristic Engine** bawaan sehingga fitur AI tetap responsif tanpa ketergantungan kunci API eksternal.

---

## 🛠️ Tech Stack

- **Frontend Web Admin:** React 18, Vite, React Router 6, Tailwind CSS & Vanilla Modern Tokens, StudyMate AI Widget
- **Mobile Application:** React Native, Expo SDK 58, React Navigation (Bottom Tabs), AsyncStorage, StudyMate AI Mobile Modal
- **Backend API:** Node.js, Express.js, SQLite3, JSON Web Tokens (JWT), BcryptJS, CORS, Dotenv, Contextual AI Engine
- **Version Control:** Git & GitHub
