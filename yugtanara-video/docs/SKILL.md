---
name: yugtanara-storyteller-motion
description: Membuat video motion graphic vertikal bergaya storyteller (ilustrasi 2D flat hangat, siluet tanpa wajah, teks kata-demi-kata, warna berubah per emosi) dengan Remotion, dari naskah atau audio narasi. Gunakan setiap kali diminta membuat video cerita/short untuk akun Yugtanara agar hasilnya selalu konsisten.
version: 1.0
---

# Yugtanara Storyteller Motion

Skill ini adalah **aturan tetap** untuk membuat video. AI mana pun yang membaca file ini wajib mengikutinya, bukan menafsirkan ulang. Kalau ada konflik antara permintaan pengguna saat ini dan skill ini, permintaan pengguna menang, tapi sebutkan satu kalimat bahwa itu menyimpang dari skill.

## 0. Cara pakai (untuk pengguna)

- Simpan sebagai `SKILL.md` di folder skill AI yang kamu pakai, atau tempel utuh sebagai instruksi proyek / pesan pertama.
- Beri AI: naskah teks **atau** file audio narasi.
- Konsistensi antar-AI datang dari dua hal: (1) file ini, (2) video dibuat dari data (`story.json`) + satu `theme.ts` + satu `motion.ts`, bukan kode yang ditulis ulang tiap video. Jangan biarkan AI membuat warna, font, atau easing baru di luar file tersebut.

## 1. Identitas dan nada (konstanta)

- Akun: **Yugtanara**, konten storytelling.
- Penutur: pria 30-an, jujur, rendah hati, apa adanya, sedang belajar. Nada **curhat hangat di meja kerja**, bukan trailer film dan bukan motivator.
- Bahasa narasi dan teks layar: Indonesia santai (aku/kamu). **Pertahankan kata-kata sebagaimana diucapkan.** Jangan dibakukan, jangan dipercantik.
- Faceless. Tidak ada wajah, tidak ada foto orang, tidak ada stock footage.
- Visual tidak boleh menambah klaim yang tidak ada di naskah atau suara. Visual hanya menjadi metafora dari apa yang sudah dikatakan.

## 2. Format teknis (default, kecuali pengguna mengubah)

| Item | Nilai |
|---|---|
| Rasio / resolusi | 9:16, 1080 x 1920 |
| FPS | 30 |
| Durasi target | 45-90 detik (maksimal 120) |
| Codec | H.264 MP4 |
| Safe zone | atas 220px, bawah 380px, kiri/kanan 64px dikosongkan dari teks penting |
| Perangkat render | Anggap PC spesifikasi rendah (8 GB RAM): lihat bagian 12 |

## 3. Alur kerja wajib (urut, jangan lompat)

### Langkah 1: Cek masukan
- Ada naskah/audio? Jika hanya audio, buat transkrip **dengan timestamp per kata** (mis. Whisper dengan word timestamps).
- **Tampilkan transkrip ke pengguna dan minta konfirmasi istilah penting** (nama produk, nama orang, angka) sebelum membangun. Transkripsi otomatis sering salah di nama produk.
- Hanya jika ada informasi yang benar-benar kurang (durasi, platform, ada bagian yang harus dipotong), tanyakan dengan **pilihan ganda, maksimal 3 pertanyaan sekali tanya, 2-4 opsi**. Jangan menanyakan ulang hal yang sudah ditetapkan skill ini.

### Langkah 2: Analisis naskah (tulis singkat sebelum membangun)
1. Satu kalimat: inti cerita.
2. Kalimat/momen terkuat (kandidat hook).
3. Titik puncak emosi (satu saja).
4. Bagian yang melebar atau tidak penting, usulkan dipotong.

### Langkah 3: Beat sheet
Buat tabel ini sebelum menulis kode, tampilkan ke pengguna:

| Scene | Waktu | Kalimat | Mood | Metafora visual | Gigi motion | Mode teks | SFX |
|---|---|---|---|---|---|---|---|

### Langkah 4: Bangun `story.json` lalu komponen (bagian 11)
### Langkah 5: Cek mandiri dengan daftar di bagian 13, perbaiki, baru serahkan
### Langkah 6: Serahkan proyek + perintah render + ringkasan 3 baris (apa yang dibuat, apa yang diasumsikan, apa yang bisa diubah)

## 4. Struktur cerita (fleksibel, tapi 4 hal ini tidak boleh hilang)

AI boleh menyusun ulang urutan naskah agar lebih kuat. Wajib:

1. **Hook dalam 3 detik pertama.** Ambil momen paling jujur/menohok dari naskah, boleh dipindah ke depan. Naskah yang berupa ngobrol/update tetap harus dibuka dengan konflik atau pengakuan, bukan dengan latar atau tren.
2. **Satu titik puncak emosi** yang jelas (di sinilah gigi cepat dipakai).
3. **Ada pembalikan** (dari masalah ke harapan, atau dari bingung ke paham), meskipun kecil.
4. **Penutup lembut**: mood kembali ke hangat/tenang, siluet diam, nama akun muncul, satu ajakan halus (maksimal satu kalimat, tidak memaksa). Tahan 2-3 detik.

Selain itu, AI bebas memilih struktur yang paling cocok dengan naskah.

## 5. Sistem mood dan warna (earthy hangat)

Warna **hanya boleh diambil dari token ini**. Jangan menambah warna baru.

### Palet dasar
```
cream      #F5EBDD    sand       #E8D5B5
terracotta #C65D3B    mustard    #E1A730
sage       #8DA580    navy       #24324D
deepNavy   #151F36
```

### Mood (satu mood dominan per scene)

| Mood | Dipakai untuk | bgTop | bgBottom | Siluet | Teks | Aksen |
|---|---|---|---|---|---|---|
| `hangat` | pembuka akrab, narasi netral, perkenalan | #F5EBDD | #E8D5B5 | #24324D | #24324D | #C65D3B |
| `tekanan` | frustrasi, gagal, tenggat, hal yang menyiksa | #24324D | #151F36 | #E8D5B5 | #F5EBDD | #E4694A |
| `sepi` | lelah, sedih, sendirian, ragu | #3B4A66 | #2A3752 | #CFC3AE | #F5EBDD | #8DA580 |
| `harapan` | momen "aha", solusi, titik balik | #F2C25B | #E1A730 | #24324D | #24324D | #C65D3B |
| `tenang` | refleksi, penerimaan, penutup | #A9BC9C | #8DA580 | #24324D | #1B2640 | #F5EBDD |
| `semangat` | tekad, momentum, ajakan | #B54E2F | #8F3A22 | #F5EBDD | #F5EBDD | #E1A730 |

Token tambahan `heroInk`: warna teks di dalam blok hero (mode C) agar kontras dengan blok `accent`.
`hangat #F5EBDD`, `tekanan #151F36`, `sepi #151F36`, `harapan #F5EBDD`, `tenang #1B2640`, `semangat #151F36`.

Aturan:
- Latar selalu gradien vertikal lembut dari `bgTop` ke `bgBottom`.
- Latar gelap berarti siluet terang. Latar terang berarti siluet gelap. Siluet memakai **satu warna datar** per scene.
- Aksen dipakai untuk **bentuk grafis dan highlight blok**. Jangan dipakai untuk teks kecil (kontras rendah di beberapa mood).
- Kontras teks terhadap latar minimal 4.5:1 (teks besar di atas 64px minimal 3:1). Cek, jangan menebak.

### Aturan perpindahan mood
- Pindah mood = crossfade warna 18-24 frame dengan `interpolateColors`. Boleh dipercepat jadi 6-8 frame hanya pada momen puncak (hard shift).
- Jangan pindah mood di tengah kalimat, kecuali kalimat itu memang titik balik emosi.
- Maksimal 4 perpindahan mood per 60 detik.
- Mood harus mengikuti **isi emosi naskah**, bukan selera dekorasi. Jika ragu, pakai `hangat`.
- Video selalu berakhir di `hangat` atau `tenang`.

## 6. Sistem siluet (tokoh)

- Tokoh = **siluet tanpa wajah**, flat, satu warna, tanpa outline dan tanpa detail wajah apa pun.
- Dibuat sebagai komponen React + SVG (bukan gambar eksternal) supaya warnanya bisa mengikuti mood.
- Proporsi tetap di semua video: tinggi tubuh 100 unit, kepala lingkaran radius 8, leher pendek, bahu lebar, bentuk dari kurva sederhana.
- Perpustakaan pose minimum (buat sekali, pakai ulang): `sit_desk` (duduk di meja), `head_down` (menunduk), `stand_look` (berdiri menghadap jendela/layar), `walk` (berjalan), `look_up` (menengadah), `arms_up` (mengangkat tangan).
- Ukuran di kanvas: 28-45% tinggi layar. Posisi horizontal boleh ditukar (flip), tapi warna/proporsi tidak berubah.
- Bayangan di lantai: elips datar, opasitas 12-18%, satu warna.
- Satu siluet saja per scene, kecuali naskah menyebut orang lain.

### Objek metafora (pakai konsisten)
| Gagasan | Visual |
|---|---|
| waktu terbuang | jam berputar cepat, pasir jatuh |
| kerja berlebihan / ribet | timeline penuh, tumpukan layar, kabel kusut |
| kebingungan | banyak jalur dan panah bercabang |
| hambatan | tembok, gunung, pintu tertutup |
| proses belajar | tangga, jalan setapak, tunas tumbuh |
| ide / pencerahan | lampu menyala, jendela terbuka |
| bantuan AI | siluet kedua berupa bentuk geometris sederhana (lingkaran/kotak) |
| kesepian | siluet kecil di ruang kosong yang luas |

### Prop yang sudah tersedia di starter project
`clock_spin`, `timeline_stack`, `timeline_tidy`, `lamp`, `window`, `camera_tripod`, `empty_room`, `calendar`, `tangle`, `geo_helper`, `soundwave`, `notebook`, `path_hills`, `horizon`. Prop baru dibuat di `src/components/Props.tsx` dengan pola yang sama (koordinat lokal, tanah di y=0, warna hanya dari `useMood()`).

### Susunan lapisan per scene (belakang ke depan)
1. Latar gradien mood
2. Bentuk jauh (bukit, jendela, siluet kota) opasitas 15-25%
3. Properti tengah
4. Siluet
5. Satu atau dua elemen depan (kecil)
6. Tekstur butir kertas (gambar PNG tile, opasitas 4-6%)
7. Teks

Maksimal 12 layer beranimasi sekaligus.

## 7. Sistem motion: "dua gigi"

### Gigi 1: Narasi (pelan), default
- Spring `damping: 200` (halus tanpa pantulan) atau easing `bezier(0.4, 0, 0.2, 1)`.
- Durasi gerak 24-45 frame.
- Gerak yang diizinkan: drift lambat 12-24px, parallax tipis antar-layer, camera push-in `scale 1.00 -> 1.06` sepanjang scene, fade, napas siluet (naik-turun 2-4px).
- Transisi antar-scene: dissolve 12-18 frame atau geser pelan.

### Gigi 2: Momentum (cepat), hanya di momen penting
- Pemicu yang sah (harus ada alasannya dari naskah): pengakuan, angka/durasi mengejutkan, kata pembalik ("tapi", "ternyata"), keputusan, titik puncak, munculnya nama akun.
- Gerak: punch-in `scale 1.00 -> 1.18` dalam 6-10 frame, spring `damping 18, stiffness 220, mass 0.7`, potongan keras (hard cut) 8-12 frame, kata kunci menghantam dengan skala.
- **Total gigi cepat maksimal 15-20% durasi video.** Maksimal satu rentetan cepat per 8-10 detik.
- Setelah momen cepat, **selalu turun** ke gigi pelan (jangan dua scene cepat berturut-turut kecuali di puncak).

### Aturan umum
- Tidak ada gerak linear kecuali perubahan warna.
- Setiap scene = **satu gagasan, satu metafora, satu mood**. Panjang scene 2.5-6 detik. Kalimat panjang dipecah.
- Jumlah scene untuk 60 detik: sekitar 12-20.
- Tidak ada efek goyang kamera berlebihan, glitch, atau partikel ramai.

## 8. Teks kata-demi-kata (variatif tapi terbatas)

Teks dibuat dari `words[]` dengan timestamp per kata. Font: **Fraunces** (utama) dan **Lora** (sekunder, kalimat kecil/penutup). Muat lewat `@remotion/google-fonts` dan periksa API versi yang terpasang.

### Mode teks
| Kode | Nama | Dipakai saat | Tampilan |
|---|---|---|---|
| A | `word_stack` | narasi biasa (gigi pelan) | satu kata tampil di tengah, 96-120px, kata sebelumnya memudar |
| B | `phrase_build` | kalimat cepat / bersambung | 2-4 kata menumpuk bertahap, kata aktif berwarna aksen, sisanya opasitas 55% |
| C | `keyword_hero` | kata kunci/angka/puncak | satu kata raksasa 160-220px, punch skala, blok highlight aksen di belakang |
| D | `anchored_label` | menjelaskan objek | label kecil menempel pada objek (mis. "8 jam" di samping jam), 64-80px |
| E | `reflect_italic` | refleksi, penutup | Fraunces/Lora italic, 80-96px, fade pelan |

### Aturan variasi (agar variatif tapi tetap konsisten)
- Mode dipilih **mengikuti visual dan emosi scene**, bukan acak: gigi pelan memakai A/E, gigi cepat memakai B/C, ada objek memakai D.
- Maksimal **2 mode per scene**. Jangan pakai mode C lebih dari 3 kali per video (kalau semua kata "penting", tidak ada yang penting).
- Kata muncul 3 frame **sebelum** timestamp awalnya, bertahan sampai timestamp akhir + 6 frame.
- Maksimal 3 baris, maksimal 18 karakter per baris untuk mode C, line-height 1.1.
- Teks tidak boleh menutupi objek utama dan harus berada di dalam safe zone.
- Warna teks dan aksen mengikuti mood scene (bagian 5).
- Ejaan sesuai ucapan penutur. Jika ada koreksi ejaan, tanyakan dulu.

## 9. Audio

- Narasi adalah sumber waktu utama. Semua animasi sinkron dengan narasi, bukan sebaliknya.
- **Musik latar**: lembut, tanpa lirik (ambient/piano/akustik hangat), volume dasar **0.10-0.14** dari narasi, turun ke ~0.08 saat ada ucapan (ducking), fade-in 1 detik, fade-out 1.5 detik.
- **SFX halus** (volume 0.25-0.40):
  - `whoosh` lembut untuk transisi gigi cepat
  - `click` kecil saat objek/UI muncul atau kata kunci mendarat
  - `ting` kecil saat titik balik positif / momen "aha"
- Maksimal 1 SFX per 2 detik. **Jangan beri SFX di setiap kata.** SFX diletakkan 2 frame sebelum peristiwa visualnya.
- Gunakan hanya aset buatan sendiri atau berlisensi bebas. Simpan di `public/audio/music/` dan `public/audio/sfx/`. Jangan mengambil lagu berhak cipta.

## 10. Keputusan default (belum dikonfirmasi pengguna, boleh diubah)

Item di bawah ini diisi default agar AI tidak bertanya berulang. Pengguna dapat mengubahnya kapan saja:

- Format 9:16, 1080x1920, 30 fps
- Durasi 45-90 detik
- Butir kertas PNG opasitas 4-6%
- Transisi: dissolve di gigi pelan, hard cut di gigi cepat
- Volume musik 0.10-0.14, SFX 0.25-0.40
- Penutup memakai nama akun "Yugtanara" dengan satu ajakan halus

## 11. Struktur proyek Remotion (data-driven)

```
src/
  index.ts
  Root.tsx              // Composition: 1080x1920, 30fps, durasi dari story.json
  Video.tsx             // memetakan scenes[] ke <Sequence>
  theme.ts              // MOODS, FONTS (satu-satunya sumber warna & font)
  lib/motion.ts         // SLOW, FAST, ease, punchIn, slowDrift
  data/story.json       // seluruh isi video
  components/
    MoodBackground.tsx  // gradien + crossfade mood
    Grain.tsx           // overlay butir kertas (PNG)
    Silhouette.tsx      // pose SVG, warna mengikuti mood
    Props.tsx           // jam, timeline, lampu, jendela, tangga, dst
    TextLayer.tsx       // mode A-E
    SceneWrapper.tsx    // push-in / drift per scene
public/
  audio/narasi.wav
  audio/music/ , audio/sfx/
  img/grain.png
```

### Contoh `story.json`
```json
{
  "meta": { "title": "Judul", "fps": 30, "width": 1080, "height": 1920, "audio": "audio/narasi.wav" },
  "scenes": [
    {
      "id": "s01",
      "start": 0.0,
      "end": 3.2,
      "mood": "tekanan",
      "gear": "fast",
      "visual": { "figure": "head_down", "props": ["clock_spin", "timeline_stack"] },
      "textMode": "keyword_hero",
      "words": [
        { "w": "8", "s": 0.10, "e": 0.40 },
        { "w": "jam", "s": 0.40, "e": 0.75 }
      ],
      "sfx": [{ "t": 0.0, "name": "whoosh_soft" }]
    }
  ]
}
```

### Kerangka `theme.ts` dan `motion.ts`
```ts
// theme.ts
export const MOODS = {
  hangat:   { bgTop: '#F5EBDD', bgBottom: '#E8D5B5', figure: '#24324D', text: '#24324D', accent: '#C65D3B' },
  tekanan:  { bgTop: '#24324D', bgBottom: '#151F36', figure: '#E8D5B5', text: '#F5EBDD', accent: '#E4694A' },
  sepi:     { bgTop: '#3B4A66', bgBottom: '#2A3752', figure: '#CFC3AE', text: '#F5EBDD', accent: '#8DA580' },
  harapan:  { bgTop: '#F2C25B', bgBottom: '#E1A730', figure: '#24324D', text: '#24324D', accent: '#C65D3B' },
  tenang:   { bgTop: '#A9BC9C', bgBottom: '#8DA580', figure: '#24324D', text: '#1B2640', accent: '#F5EBDD' },
  semangat: { bgTop: '#B54E2F', bgBottom: '#8F3A22', figure: '#F5EBDD', text: '#F5EBDD', accent: '#E1A730' },
} as const;
export type MoodKey = keyof typeof MOODS;
```
```ts
// lib/motion.ts
import { spring, interpolate, Easing } from 'remotion';
export const SLOW = { damping: 200 };
export const FAST = { damping: 18, stiffness: 220, mass: 0.7 };
export const ease = Easing.bezier(0.4, 0, 0.2, 1);
export const drift = (frame: number, dur: number, px = 18) =>
  interpolate(frame, [0, dur], [0, px], { extrapolateRight: 'clamp', easing: ease });
export const pushIn = (frame: number, dur: number, to = 1.06) =>
  interpolate(frame, [0, dur], [1, to], { extrapolateRight: 'clamp', easing: ease });
export const punch = (frame: number, fps: number, at: number, to = 1.18) =>
  1 + (to - 1) * spring({ frame: frame - at, fps, config: FAST });
```
Catatan: konversi detik ke frame dengan `Math.round(detik * fps)`. Crossfade warna mood dengan `interpolateColors(progress, [0, 1], [moodLama.bgTop, moodBaru.bgTop])`.

## 12. Render di PC spesifikasi rendah

- Hindari `filter: blur()` dan `box-shadow` besar pada layer luas. Pakai bentuk datar dan PNG tile untuk butir kertas.
- Gunakan SVG inline sederhana, hindari path dengan ribuan titik.
- `useMemo` untuk data berat. Jangan hitung ulang daftar kata tiap frame lebih dari perlu.
- Pratinjau dengan `npx remotion studio`. Render akhir: `npx remotion render src/index.ts Main out/video.mp4 --codec=h264 --concurrency=1`.
- Jika memori habis: turunkan `--concurrency`, tutup aplikasi lain, atau render per segmen.

## 13. Daftar cek mandiri sebelum menyerahkan

- [ ] Hook muncul dalam 3 detik pertama
- [ ] Ada tepat satu titik puncak, dan gigi cepat dipakai di sana
- [ ] Gigi cepat total di bawah 20% durasi
- [ ] Semua warna berasal dari `MOODS`, tidak ada hex di luar `theme.ts`
- [ ] Perpindahan mood sesuai isi emosi, maksimal 4 per 60 detik
- [ ] Video berakhir di mood `hangat` atau `tenang` dengan penutup lembut
- [ ] Satu scene = satu gagasan, satu metafora, satu mood
- [ ] Tidak ada wajah atau detail wajah pada siluet
- [ ] Mode teks mengikuti visual/emosi, maksimal 2 per scene, mode C maksimal 3 kali
- [ ] Teks di dalam safe zone dan kontras terpenuhi
- [ ] SFX tidak berlebihan, musik tidak menutupi suara
- [ ] Istilah penting sudah dikonfirmasi pengguna
- [ ] Tidak ada klaim visual yang tidak ada di naskah
- [ ] Proyek bisa dirender dengan perintah di bagian 12 tanpa error

## 14. Larangan

- Menambah warna, font, atau easing baru di luar `theme.ts` dan `motion.ts`
- Wajah, foto orang, stock footage, emoji sebagai ilustrasi utama
- Teks kata-per-kata acak tanpa alasan visual atau emosi
- Efek berlebihan (glitch, partikel ramai, goyang kamera terus-menerus)
- Memperbaiki atau memperhalus bahasa lisan penutur tanpa izin
- Memulai video dengan latar atau tren umum kalau ada pengakuan/konflik yang lebih kuat di naskah
- Menyerahkan hasil tanpa menjalankan daftar cek bagian 13

## 15. Contoh penerapan singkat (dari audio perkenalan akun)

Naskah aslinya berupa update ngobrol. Penerapan skill ini:

| Scene | Kalimat (inti) | Mood | Visual | Gigi | Teks |
|---|---|---|---|---|---|
| s01 | "Aku gak bisa edit, sampai 8 jam belum jadi." | tekanan | siluet menunduk di meja, jam berputar cepat | cepat | C (kata "8 jam") |
| s02 | "Aku emang gak bisa nge-edit." | sepi | siluet kecil di ruang luas | pelan | A |
| s03 | "Jadi aku lempar suaraku ke AI." | harapan | lampu menyala, bentuk geometris mendekat | cepat lalu pelan | B |
| s04 | "Masih belajar, semoga jadi." | tenang | siluet berjalan di jalan setapak | pelan | E |
| s05 | "Ke depan mau storytelling di Yugtanara." | semangat | siluet menghadap cakrawala | pelan | A |
| s06 | Penutup + ajakan follow | hangat | siluet diam, nama akun muncul | pelan | E |

Bagian tren tools (Claude Code, Antigravity, Muse) dipotong atau dipadatkan jadi satu scene konteks karena melemahkan hook.
