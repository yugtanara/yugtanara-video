# Yugtanara Video (Remotion)

Video storyteller vertikal 9:16 (1080x1920, 30 fps, ~62 detik) dari audio "Perkenalan Yugtanara".
Gaya mengikuti `docs/SKILL.md`. Seluruh isi video ada di **`src/data/story.json`**, jadi mengganti cerita tidak perlu menulis ulang kode.

## Render di GitHub (tanpa membebani PC)

1. Buat repo baru di GitHub, lalu unggah **seluruh isi folder ini** (termasuk `package-lock.json` dan `.github/`).
2. Buka tab **Actions** > **Render video** > **Run workflow**.
3. Tunggu selesai, lalu unduh `yugtanara-video` dari bagian **Artifacts**.

Tips: untuk pratinjau cepat isi `scale` = `0.5`. Setiap push ke `main` yang mengubah `src/` atau `public/` juga memicu render otomatis (hapus blok `push:` di `.github/workflows/render.yml` kalau tidak mau).

## Struktur

| Lokasi | Fungsi |
|---|---|
| `src/data/story.json` | scene, mood, kata + timestamp, visual, SFX |
| `src/theme.ts` | satu-satunya sumber warna & font |
| `src/lib/motion.ts` | gigi pelan (SLOW) dan cepat (FAST) |
| `src/components/` | Silhouette, Props, TextLayer, SceneView |
| `public/audio/narasi.mp3` | narasi (hook + cerita, sudah dipotong dari audio asli) |
| `public/audio/music`, `sfx` | musik latar dan SFX buatan sendiri (placeholder, boleh diganti) |

## Yang perlu kamu cek

- Kata bertanda `"check"` di `story.json` adalah kata yang transkripsinya kurang jelas. Dengarkan audionya lalu perbaiki `w` bila perlu. Satu kata (`"w": ""`) sengaja tidak ditampilkan karena tidak terdengar jelas.
- Timing kata adalah **perkiraan** (dibagi proporsional di antara jeda napas). Kalau ada kata yang terlambat/terlalu cepat, ubah `s` (mulai) dan `e` (selesai) dalam detik di `story.json`.
- Pratinjau lokal: `npm install` lalu `npm run dev`.

## Menggunakan cerita baru

Salin `story.json`, ganti `meta.audio`, isi `scenes` mengikuti aturan di `docs/SKILL.md` (satu scene = satu gagasan, satu mood, satu metafora).
