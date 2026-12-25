# Dokumen MVP — Portal Voice Over "Antara Kita"

**Nama Produk:** Antara Kita — Voice Over Casting & Submission Portal  
**Tujuan Utama:** Memfasilitasi rekrutmen, audisi, pengumpulan rekaman dialog, pemutaran (*preview*), dan kurasi Voice Over (VO) untuk game edukasi **"Antara Kita"**, sekaligus mencatat persetujuan serta data diri talent untuk keperluan dokumentasi Tugas Akhir / Skripsi.  
**Referensi Naskah:** [Storyline_Deskriptif.md](file:///c:/TA%20Project-Antara%20Kita/Dokumen/Storyline_Deskriptif.md) (Versi 2.0 — Scene 1 s.d. Scene 8)

---

## 1. Masalah & Solusi yang Dipecahkan

| Masalah | Solusi di MVP |
|---|---|
| Rekrutmen VO lewat chat (WA/Drive) membuat file tercecer dan susah dicocokkan dengan dialog. | Semua baris dialog tersusun rapi per **Scene** dan **Karakter** lengkap dengan arahan emosi. |
| Calon pengisi suara bingung konteks atau nada bicara yang dibutuhkan. | Setiap kartu dialog menampilkan narasi konteks, arahan akting, serta rekaman yang sudah masuk sebagai referensi. |
| Pengembang kesulitan mengelola file kiriman dan mencegah file terhapus oleh orang lain. | Semua pengunjung bisa **melihat & memutar** audio, tetapi **hanya Admin** yang bisa **menghapus**, menandai terpilih, dan mengunduh. |
| Skripsi membutuhkan bukti persetujuan dan daftar pengisi suara (*credits*). | Form upload mewajibkan *Informed Consent* singkat dan menyimpan kontak talent secara privat khusus untuk Admin. |

---

## 2. Lingkup MVP (*Scope*)

### A. Masuk dalam MVP (*Must-Have*)
1. **Katalog Dialog Lengkap (Scene 1–8):** Filter berdasarkan **Scene** dan **Karakter**, plus pencarian kata kunci.
2. **Upload & Rekam Audio Langsung:**
   - Upload file audio (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.webm`, maksimal **15 MB/file**).
   - Fitur rekam suara langsung di browser (`MediaRecorder API`) dengan tombol *Record / Stop / Preview* sebelum kirim.
3. **Pemutar Audio Publik (*Inline Player*):** Siapa pun dapat memutar rekaman yang sudah masuk pada tiap baris dialog beserta nama panggilan pengisi suaranya.
4. **Form Identitas & Persetujuan Skripsi:** Nama panggilan (publik), nama lengkap & kontak WA/email (privat untuk Admin), serta checkbox persetujuan penggunaan suara untuk penelitian/skripsi.
5. **Dashboard & Kontrol Admin:**
   - Login Admin berbasis password.
   - **Hapus Audio** (menghapus file dari storage sekaligus menghapus catatan dari database — **hanya Admin**).
   - **Kurasi Status** (`Audition` / `Selected` / `Archived`).
   - **Download Audio** dengan penamaan file terstruktur (misal: `Scene1_Fajar_Line01_Nama.mp3`).
   - **Tabel Data Talent & Export CSV** untuk lampiran/dokumentasi skripsi.

### B. Di Luar MVP (*Post-MVP / Opsional Nanti*)
- Sistem akun/login untuk masing-masing talent *(di MVP talent langsung isi form saat upload agar proses audisi tidak ribet)*.
- Kolom komentar atau *feedback* berbalas di setiap klip audio.
- Konversi format audio otomatis di server (misalnya `.webm` ke `.wav`).
- Fitur *bulk download* dalam satu file `.zip` *(di MVP cukup tombol download per file yang berstatus `Selected`)*.

---

## 3. Pemetaan Karakter & Kebutuhan Suara

Diambil langsung dari naskah [Storyline_Deskriptif.md](file:///c:/TA%20Project-Antara%20Kita/Dokumen/Storyline_Deskriptif.md):

| Karakter | Peran dalam Cerita | Karakteristik Suara yang Dicari | Kemunculan Dialog Utama |
|---|---|---|---|
| **Dito** | Protagonis (Siswa kelas V SD, *bystander*) | Suara anak laki-laki/remaja awal yang natural, ekspresif untuk pilihan dialog & monolog batin | Scene 1, 2, 3, 4 (batin), 5, 6, 8 (monolog) |
| **Raka** | Korban (Siswa kelas V SD) | Pendiam, pelan, ragu-ragu/tertekan, namun tulus saat mulai merasa aman | Scene 3, 6 |
| **Fajar** | Pelaku utama (Siswa kelas V SD) | Percaya diri, dominan, nada mengejek/sinis, lantang | Scene 1, 2, 3, 5 |
| **Mawar** | Teman Fajar (Siswi kelas V SD) | Suara anak perempuan, nada mengejek/geli, ikut-ikutan | Scene 1, 2, 5 |
| **Budi** | Teman Fajar (Siswa kelas V SD) | Suara anak laki-laki, nada menimpali/mengompori | Scene 1, 2, 5 |
| **Bu Rina** | Guru kelas V-A | Dewasa perempuan, wibawa, tegas, namun hangat dan suportif | Scene 3, 6, 7 |
| **Narator** | Pembawa alur cerita | Jelas, tenang, artikulasi baik untuk narasi pembuka & deskripsi transisi | Scene 1 s.d. Scene 8 |

---

## 4. Arsitektur & *Tech Stack*

| Lapisan | Teknologi | Peran & Alasan Pemilihan |
|---|---|---|
| **Framework & Hosting** | **Next.js (App Router) + TypeScript** di **Vercel** | Satu repo untuk frontend & backend API; deploy otomatis dan gratis di Vercel Hobby tier. |
| **UI & Styling** | **Tailwind CSS + shadcn/ui** | Cepat membangun antarmuka modern, bersih, dan nyaman dibuka lewat HP oleh calon talent. |
| **Database** | **Neon (Serverless PostgreSQL)** + **Drizzle ORM** | Menyimpan data dialog, submissions, status seleksi, serta data talent (Free Tier: 1 GB/project). |
| **Audio File Storage** | **Vercel Blob** (`@vercel/blob`) | Menyimpan file audio fisik agar tidak membebani Neon dan melewati batas payload 4.5 MB Vercel Function via *Client Upload* (Hobby Tier: 1 GB storage, 10 GB transfer/bln). |
| **Keamanan Admin** | **HTTP-only Signed Cookie** (`ADMIN_PASSWORD` + `AUTH_SECRET`) | Memastikan endpoint `DELETE`, `PATCH`, dan data kontak talent tidak bisa diakses oleh publik. |

### Alur Upload & Pemutaran Audio
1. **Upload (*Client Upload*):** Browser talent meminta *upload token* ke `/api/blob/upload` (cek ekstensi audio & max size 15 MB) → browser mengirim file audio **langsung ke Vercel Blob** → Vercel Blob mengembalikan `audioUrl` → browser mengirim metadata + `audioUrl` ke `/api/submissions` untuk disimpan di **Neon**.
2. **Playback:** Halaman utama membaca daftar dialog & URL audio dari **Neon**, lalu browser memutar suara langsung dari URL **Vercel Blob** melalui `<audio controls>`.
3. **Hapus (*Admin Only*):** Admin menekan tombol Hapus → `/api/admin/submissions/[id]` memverifikasi cookie Admin → menghapus file di **Vercel Blob** (`del()`) sekaligus menghapus record di **Neon**.

---

## 5. Desain Skema Database (Neon PostgreSQL)

### 1. Tabel `dialogues`
Menyimpan seluruh naskah dialog yang di-*seed* dari storyline.
- `id` (`serial`, PK)
- `scene_number` (`integer`, 1–8)
- `scene_title` (`text`, misal: `"Lapangan Olahraga"`)
- `character_name` (`text`, misal: `"Fajar"`, `"Bu Rina"`, `"Narator"`)
- `line_order` (`integer`, urutan kemunculan dalam scene)
- `section_label` (`text`, misal: `"Narasi Pembuka"`, `"Dialog"`, `"Pilihan A"`, `"Respons A"`)
- `emotion_direction` (`text`, nullable — arahan akting, misal: `"tertawa lepas sambil berkacak pinggang"`)
- `dialogue_text` (`text`, isi dialog yang dibaca)

### 2. Tabel `talents` *(Privat — Hanya Dapat Diakses Admin)*
Menyimpan identitas dan persetujuan untuk keperluan produksi & skripsi.
- `id` (`uuid`, PK)
- `display_name` (`text`, nama panggilan/alias yang boleh tampil di publik & *credits* game)
- `full_name` (`text`, nama lengkap untuk dokumentasi skripsi)
- `contact` (`text`, No. WhatsApp atau Email — tidak pernah dikirim ke API publik)
- `voice_notes` (`text`, nullable — misal: `"Laki-laki, suara remaja/anak, pakai mic condensor"`)
- `consent_agreed` (`boolean`, wajib `true`)
- `created_at` (`timestamp`)

### 3. Tabel `audio_submissions`
Menghubungkan dialog dengan file audio di Vercel Blob.
- `id` (`uuid`, PK)
- `dialogue_id` (`integer`, FK → `dialogues.id`)
- `talent_id` (`uuid`, FK → `talents.id`)
- `talent_display_name` (`text`, disalin/join untuk tampilan publik tanpa mengekspos kontak)
- `audio_url` (`text`, URL file di Vercel Blob)
- `file_size_bytes` (`integer`)
- `mime_type` (`text`, misal: `"audio/mpeg"`, `"audio/wav"`, `"audio/webm"`)
- `duration_seconds` (`integer`, nullable)
- `status` (`text`, enum: `'audition' | 'selected' | 'rejected'`, default `'audition'`)
- `created_at` (`timestamp`)

---

## 6. Struktur Halaman & Endpoint API

### Halaman Frontend
1. **`/` (Halaman Utama Publik):**
   - Header ringkas proyek *"Antara Kita"* + panduan singkat rekaman (tempat tenang, jarak mic konsisten, boleh rekam langsung atau upload file).
   - Bar filter: Dropdown/Chip **Karakter** (*Semua, Dito, Raka, Fajar, Mawar, Budi, Bu Rina, Narator*), Dropdown **Scene 1–8**, dan kolom **Cari teks**.
   - Daftar Kartu Dialog: menampilkan badge Scene, Karakter, Arahan Emosi, Teks Dialog, daftar rekaman yang sudah masuk + Audio Player, dan tombol **"Upload / Rekam Suara"**.
   - Modal Upload/Rekam: tab **Upload File** & tab **Rekam Langsung**, form identitas + checkbox persetujuan skripsi. *(Tips UX: simpan `display_name`, `full_name`, dan `contact` di `localStorage` browser talent agar jika mereka mengisi beberapa dialog sekaligus, tidak perlu mengetik ulang data diri).*
2. **`/admin/login`:** Form masuk dengan password Admin.
3. **`/admin` (Dashboard Kurasi Admin):**
   - Filter berdasarkan status (`Audition`, `Selected`, `All`), Karakter, dan Scene.
   - Aksi per rekaman: **Play**, **Tandai Terpilih (`Selected`)**, **Download** (dengan nama file terstruktur), dan **Hapus**.
4. **`/admin/talents` (Data Diri & Dokumentasi Skripsi):**
   - Tabel daftar seluruh talent (Nama Lengkap, Nama Credits, Kontak WA/Email, Jumlah Rekaman, Status Consent, Tanggal).
   - Tombol **Export CSV** untuk langsung dilampirkan/direkap ke dokumen skripsi.

### Endpoint API (`src/app/api/...`)
- `GET /api/dialogues` — Mengambil daftar dialog + submission publik *(hanya `id`, `talent_display_name`, `audio_url`, `status`, `created_at`; tanpa data kontak)*.
- `POST /api/blob/upload` — Handler `handleUpload` dari `@vercel/blob/client` (validasi MIME `audio/*` & ukuran maks 15 MB).
- `POST /api/submissions` — Validasi consent, simpan/cocokkan talent di `talents`, lalu simpan record baru ke `audio_submissions`.
- `POST /api/admin/login` & `POST /api/admin/logout` — Kelola session cookie Admin.
- `PATCH /api/admin/submissions/[id]` — *(Admin only)* Ubah status seleksi (`audition` / `selected` / `rejected`).
- `DELETE /api/admin/submissions/[id]` — *(Admin only)* Hapus file di Vercel Blob + hapus baris di Neon.
- `GET /api/admin/talents` — *(Admin only)* Ambil daftar talent lengkap beserta kontak & opsi unduh CSV.

---

## 7. Kebutuhan Data Diri untuk Skripsi (Redaksi Form)

Pada modal upload, tampilkan form singkat berikut:
1. **Nama Panggilan / Nama Credits** *(tampil publik di web & credits game)*
2. **Nama Lengkap** *(khusus arsip skripsi & Admin)*
3. **Kontak WhatsApp / Email** *(khusus Admin untuk menghubungi jika terpilih)*
4. **Catatan Suara / Perangkat** *(opsional, misal: "Suara anak laki-laki / HP Realme")*
5. **Persetujuan (*Wajib Dicentang*):**
   > *"Saya menyatakan bahwa rekaman suara ini adalah suara saya sendiri dan bersedia digunakan untuk keperluan penelitian/skripsi serta pengembangan Game Edukasi 'Antara Kita' (non-komersial)."*

---

## 8. Rencana Implementasi Bertahap (*Milestones*)

1. **Tahap 1 — Fondasi & Database:**
   - Inisialisasi project Next.js (App Router + Tailwind + shadcn/ui).
   - Setup koneksi **Neon + Drizzle ORM** dan migrasi 3 tabel (`dialogues`, `talents`, `audio_submissions`).
   - Buat script *seeder* untuk memindahkan seluruh dialog dari [Storyline_Deskriptif.md](file:///c:/TA%20Project-Antara%20Kita/Dokumen/Storyline_Deskriptif.md) ke database.
2. **Tahap 2 — Storage & Upload Audio:**
   - Integrasi **Vercel Blob** (*Client Upload*) + komponen **In-Browser Voice Recorder**.
   - Hubungkan alur submit form talent → simpan ke Blob → simpan URL ke Neon.
3. **Tahap 3 — Tampilan Publik:**
   - Bangun halaman katalog dialog dengan filter Karakter/Scene dan pemutar audio inline.
4. **Tahap 4 — Panel Admin & Privasi:**
   - Implementasi login Admin (`ADMIN_PASSWORD` + cookie HTTP-only).
   - Fitur Hapus permanen (Blob + Neon), status `Selected`, Download terstruktur, dan Export CSV Data Talent.
5. **Tahap 5 — Deploy & Uji Coba:**
   - Hubungkan repository ke **Vercel**, aktifkan Neon & Vercel Blob di tab Storage Vercel, isi `ADMIN_PASSWORD` & `AUTH_SECRET`, lalu uji coba upload/play/delete dari HP dan laptop.
