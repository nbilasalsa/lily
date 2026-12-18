# 🌷 Pink Lily Bouquet

Halaman web interaktif bernuansa gelap yang menampilkan **buket bunga lily pink berbasis ASCII** lengkap dengan animasi kupu-kupu, teks *hand-lettering*, dan musik latar dibuat khusus sebagai ucapan semangat untuk nisa **sempro**.

---

## ✨ Fitur

- **Buket Lily ASCII Berlapis**: membuat 23 bunga lily pink dengan 3 tingkat kedalaman di tengah serta 2 batang bunga di sisi kiri dan kanan yang tumbuh dan mekar perlahan.
- **Teks Lettering ASCII**: Tulisan *"semangat nis sempro-nyaa!"* bergaya *Dancing Script* yang melengkung lembut ke bawah dengan efek gelombang dan kilau (*shimmer*).
- **Kupu-Kupu & Ekor Bercahaya**: 14 kupu-kupu soft pink mengitari buket utama dan 2 kupu-kupu biru yang terbang bebas menggunakan fisika *steering* dan *gliding* alami.
- **Efek Interaktif**: Mengikuti gerakan kursor (paralaks halus), percikan bintang saat layar diklik, serta kelopak bunga yang melayang di latar belakang.
- **Musik Latar**: Audio latar otomatis dicoba diputar saat halaman dibuka (atau menyala otomatis pada interaksi pertama pengguna), dilengkapi tombol *mute/unmute* dan *replay*.

---

## 🛠️ Tech Stack

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)
- HTML5 Canvas API

---

## 📂 Struktur Project

```text
lily/
├── public/
│   └── Cause You Have To.mpeg   # File musik latar
├── src/
│   ├── components/
│   │   └── PinkLilyBouquet.jsx  # Komponen utama animasi canvas & audio
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json