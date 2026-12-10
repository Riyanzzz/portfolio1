# 🌹 Portofolio Ryan

Website portofolio pribadi Ryan dengan tema **merah elegan**: perpaduan merah marun, hitam pekat, dan sentuhan emas lembut untuk kesan profesional, hangat, dan berkelas.

🔗 **Demo:** [https://ryan.github.io/portofolio](https://ryan.github.io/portofolio)

---

## ✨ Fitur

- Desain **merah elegan** dengan tipografi bersih dan tata letak lapang
- **Responsif** di desktop, tablet, dan ponsel
- Animasi halus saat scroll dan hover
- Bagian **Tentang Saya**, **Keahlian**, **Proyek**, dan **Kontak**
- Formulir kontak / tautan media sosial
- Ringan dan cepat dimuat

## 🎨 Palet Warna

| Peran            | Warna        | Kode      |
|------------------|--------------|-----------|
| Merah utama      | Merah marun  | `#8B0000` |
| Merah aksen      | Merah ruby   | `#B3122D` |
| Latar gelap      | Hitam arang  | `#121212` |
| Teks terang      | Putih gading | `#F5F0EB` |
| Aksen mewah      | Emas lembut  | `#C9A96E` |

## 🛠️ Teknologi

- HTML5
- CSS3 (Flexbox & Grid)
- JavaScript (Vanilla)
- Google Fonts: *Playfair Display* & *Poppins*

## 📁 Struktur Proyek

```
portofolio/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── img/
└── README.md
```

## 🚀 Cara Pemasangan

### 1. Prasyarat

- Browser modern (Chrome, Firefox, Edge, Safari)
- [Git](https://git-scm.com/) terpasang
- *(Opsional)* [VS Code](https://code.visualstudio.com/) dengan ekstensi **Live Server**

### 2. Kloning Repositori

```bash
git clone https://github.com/ryan/portofolio.git
cd portofolio
```

### 3. Jalankan Secara Lokal

**Opsi A, langsung dari browser**
Buka berkas `index.html` dengan cara klik dua kali.

**Opsi B, memakai Live Server (disarankan)**
1. Buka folder proyek di VS Code
2. Klik kanan `index.html`, lalu pilih **Open with Live Server**
3. Website terbuka di `http://127.0.0.1:5500`

**Opsi C, memakai server lokal sederhana**

```bash
# Python 3
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## ⚙️ Kustomisasi

1. **Data diri:** ubah teks di `index.html` (nama, deskripsi, kontak).
2. **Foto & gambar:** ganti berkas di `assets/img/`.
3. **Warna tema:** edit variabel CSS di bagian atas `assets/css/style.css`:

   ```css
   :root {
     --merah-utama: #8B0000;
     --merah-aksen: #B3122D;
     --latar-gelap: #121212;
     --teks-terang: #F5F0EB;
     --emas: #C9A96E;
   }
   ```
4. **Proyek:** tambahkan kartu proyek baru dengan menyalin blok `.project-card` di `index.html`.

## 🌐 Deploy ke GitHub Pages

1. Unggah proyek ke repositori GitHub
2. Buka **Settings → Pages**
3. Pada *Source*, pilih branch `main` dan folder `/ (root)`
4. Klik **Save**, lalu tunggu beberapa menit
5. Website aktif di `https://ryan.github.io/portofolio`

Alternatif deploy: **Netlify**, **Vercel**, atau **Cloudflare Pages**. Cukup seret folder proyek atau hubungkan
