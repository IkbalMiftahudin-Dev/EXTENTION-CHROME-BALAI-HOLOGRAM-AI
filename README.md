# BALAI — Holographic AI Assistant (Chrome Extension, Vercel Cloud & XAMPP)

**BALAI** adalah asisten AI holografik 3D berbentuk manusia dengan interaksi suara Bahasa Indonesia (*Speech-to-Text*, *Text-to-Speech*, dan *Lip-Sync*), pengingat jadwal & tugas otomatis, dukungan avatar `.VRM`, serta mode proyeksi piramida 4-sisi (*Pepper's Ghost*).

---

## 1. Deploy ke Vercel (Live HTTPS — 1 Klik Gratis)

Repository ini sudah siap di-deploy langsung ke **Vercel** (memakai `index.html` + Node.js Serverless Proxy `api/gemini.js`, sedangkan file PHP/MySQL otomatis diabaikan lewat `.vercelignore`).

1. Buka [vercel.com/new](https://vercel.com/new) dan login dengan akun GitHub Anda.
2. Pilih **Import** pada repository **`EXTENTION-CHROME-BALAI-HOLOGRAM-AI`**.
3. Biarkan *Framework Preset* di **Other** dan *Build Command* kosong (tidak butuh build step).
4. Buka bagian **Environment Variables** lalu tambahkan:
   - `GEMINI_API_KEY` = API key Gemini Anda (aman di server Vercel, tidak terlihat di browser)
   - `GEMINI_MODEL` = `gemini-3-flash-preview` *(opsional)*
5. Klik **Deploy** — dalam hitungan detik **BALAI** langsung *online* di HTTPS (mikrofon Web Speech API langsung lancar di HP maupun laptop) beserta tombol unduh Ekstensi Chrome!

---

## 2. Cara Pasang Ekstensi Chrome BALAI (Berbagai Perangkat)

Ekstensi **BALAI** berjalan **100% mandiri** (tanpa XAMPP) dan otomatis menyinkronkan jadwal, tugas, serta pengaturan ke semua perangkat Chrome Anda melalui `chrome.storage.sync`.

1. Unduh **`downloads/BALAI-Chrome-Extension.zip`** (atau langsung gunakan folder **`chrome-extension/`**).
2. Ekstrak file `.zip` ke folder mana saja di komputer/laptop/Chromebook Anda.
3. Buka Google Chrome / Microsoft Edge / Brave, lalu ketik di address bar:
   ```
   chrome://extensions
   ```
4. Aktifkan **Developer mode** (pojok kanan atas).
5. Klik **Load unpacked**, lalu pilih folder yang berisi file `manifest.json`.
6. Pin ikon **BALAI** di toolbar Chrome lalu klik untuk membuka **BALAI Hologram AI** di Chrome Side Panel.
7. Klik **⚙️ Pengaturan** → tempel **Gemini API Key** sekali saja (gratis dari https://aistudio.google.com/apikey).

> **Tips Mikrofon di Side Panel:** Saat pertama kali klik mikrofon di Side Panel, klik **"Izinkan Mikrofon"** sekali saja agar Chrome memberi izin mikrofon ke ekstensi BALAI.

---

## 3. Versi Web Lokal (XAMPP PHP + MySQL)

1. Aktifkan **Apache** & **MySQL** di XAMPP.
2. Impor `database/schema.sql` ke MySQL dan salin `.env.example` menjadi `.env` lalu isi `GEMINI_API_KEY`.
3. Buka `http://localhost/hologram-AI/`.
