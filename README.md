# Portfolio replica ("sky card")

Replika desain dan interaksi portofolio dayeon.design, ditulis ulang dari nol dengan konten placeholder.

## Menjalankan

```bash
cd portfolio-replica
python3 -m http.server 8000
# buka http://localhost:8000
```

## Mengganti konten

Semua isi pribadi ada di **`js/config.js`**: nama, logo, peran, kota, zona waktu jam, email, link footer,
teks About, pengalaman, skill, dan 6 proyek.

- Gambar proyek: taruh file di `images/works/`, lalu daftarkan di `images: [{ src, alt }]` pada proyeknya. `board` adalah warna latar kartu, `did` adalah daftar "What I did" di halaman studi kasus.
- Form kontak: isi `formEndpoint` (mis. URL Formspree) agar pesan benar-benar terkirim; kalau kosong, pesan hanya disimulasikan.
- Avatar: SVG di fungsi `faceSVG()` pada `js/main.js` (bagian dengan class `iris` adalah pupil yang mengikuti kursor).
- Font: Inter Tight dari Google Fonts (`--font` di `css/style.css`).

## Struktur

```
index.html          Home: avatar, gelembung loading → welcome, ikon proyek ala Finder
about.html          About: kepala sticky, pengalaman, skill, resume
works.html          Grid proyek
contact.html        Thread ala iMessage
works/project.html  Studi kasus di jendela browser (?p=slug)
css/style.css
js/config.js        ← edit ini
js/main.js
```
