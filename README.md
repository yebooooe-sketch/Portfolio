# Portfolio replica ("sky card")

Replika desain dan interaksi portofolio dayeon.design, ditulis ulang dari nol dengan konten placeholder.

## Menjalankan

```bash
cd portfolio-replica
python3 -m http.server 8000
# buka http://localhost:8000
```

## Mengganti konten (Pages CMS)

Isi situs disimpan di dua file data:

- **`data/projects.json`**: daftar proyek, urutannya sama dengan urutan tampil.
- **`data/site.json`**: nama, peran, kota, email, link footer, teks About, pengalaman, dan tools.
- **`data/categories.json`**: kategori di halaman Works (Social Media, Graphic Design, Video Editing), beserta deskripsi dan warna ikonnya.

Cara termudah mengeditnya adalah lewat **Pages CMS**, dashboard berupa form tanpa perlu menyentuh kode:

1. Buka https://app.pagescms.org dan masuk dengan akun GitHub.
2. Pasang (install) GitHub App Pages CMS di akun pemilik repo ini, lalu buka repo `Portfolio`.
3. Di sidebar ada menu **Projects**, **Categories**, **Profile**, **Work images**, dan **Files (CV)**.
4. Edit lalu tekan **Save**. Pages CMS membuat commit ke repo ini, dan GitHub Pages memperbarui situs dalam 1–2 menit.

Pengaturan form CMS ada di `.pages.yml`.

**Menambah proyek:** buka Projects → Add item. Isi judul, slug (huruf kecil dan `-`), kategori, lalu upload gambar di bagian Images (gambar pertama menjadi cover). Link video Shopee, Instagram, atau TikTok diisi di **Video / external links**, dan akan muncul sebagai tombol di halaman proyek. Centang **Hide from the site** untuk menyembunyikan proyek tanpa menghapusnya.

**Judul dan keterangan per desain:** setiap gambar di bagian Images punya kolom **Design title** dan **Design description**. Keduanya tampil di bawah gambar di galeri halaman proyek.

**Video per desain:** isi kolom **Video link (optional)** di gambar yang bersangkutan. Gambarnya otomatis menjadi sampul dengan tombol ▶.

| Link yang ditempel | Hasil di situs |
|---|---|
| YouTube: `youtube.com/watch?v=…`, `youtu.be/…`, `youtube.com/shorts/…` | Diputar langsung di halaman |
| TikTok: `tiktok.com/@akun/video/1234…` (link lengkap, bukan `vt.tiktok.com`) | Diputar langsung di halaman |
| Instagram: `instagram.com/reel/…` atau `instagram.com/p/…` | Diputar langsung di halaman |
| Google Drive: `drive.google.com/file/d/…/view` (akses "Siapa saja yang memiliki link") | Diputar langsung di halaman |
| Shopee (`shopee.co.id/…`, `id.shp.ee/…`) dan link lain | Tombol ▶ membuka link di tab baru |

**Kategori:** halaman Works dikelompokkan per kategori. Deskripsi tiap kategori diedit di menu **Categories**. Nama kategori harus sama persis dengan pilihan **Category** di proyek.

**Catatan:**
- Gambar sebaiknya JPG atau WebP, sekitar 1600 px di sisi panjang, dengan ukuran di bawah 2 MB.
- Repo ini publik. Jangan mengunggah CV yang berisi nomor HP.
- Form kontak: isi **Contact form endpoint** (misalnya URL Formspree) supaya pesan benar-benar terkirim. Kalau kosong, pesan hanya disimulasikan.
- Data dimuat dengan `fetch`, jadi situs harus dibuka lewat server (GitHub Pages atau `python3 -m http.server`), tidak bisa dengan klik ganda file HTML.
- Avatar: SVG di fungsi `faceSVG()` pada `js/main.js`.
- Warna latar: atur variabel di bagian atas `css/style.css`, yaitu `--sky-ink`, `--foot`, `--tint`, `--trail-a`, `--trail-b`, dan gradasi di `.card`. Saat ini temanya oranye hangat.
- Favicon dan gambar pratinjau link (WhatsApp, LinkedIn, dll.) ada di `images/brand/`. Alamat situs untuk pratinjau link ditulis di tag `og:url` dan `og:image` pada setiap file HTML: ganti `https://yebooooe-sketch.github.io/Portfolio/` di sana kalau nanti memakai domain sendiri.

## Struktur

```
index.html          Home: avatar, gelembung loading → welcome, ikon proyek ala Finder
about.html          About: kepala sticky, pengalaman, skill, resume
works.html          Grid proyek
contact.html        Thread ala iMessage
works/project.html  Studi kasus di jendela browser (?p=slug)
data/site.json      ← profil (diedit lewat Pages CMS)
data/projects.json  ← proyek (diedit lewat Pages CMS)
.pages.yml          Pengaturan form Pages CMS
css/style.css
js/config.js        Pemuat data (membaca data/*.json)
js/main.js
```
