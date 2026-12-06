# Penalti Terakhir Si Kiper Mungil (Remotion + @remotion/three)

Video 9:16 (1080x1920, 30 fps, 52 dtk, 8 scene) dengan karakter voxel Bayu, Raka, Dimas, Sari.

## Jalankan
npm install
npm run dev        # preview di Remotion Studio
npm run render     # hasil: out/penalti.mp4
npx remotion still src/index.ts PenaltiTerakhir out/cek.png --frame=360

Tanpa GPU: ganti --gl=angle menjadi --gl=swangle (lebih lambat tapi jalan di server).

## Struktur
src/characters.tsx  spesifikasi 4 karakter + wajah + pose (lengan, kaki, kepala, ekspresi)
src/world.tsx       lapangan, gawang, pohon jambu, rumah, bola, debu
src/scenes.tsx      8 scene: animasi karakter, bola, kamera per detik
src/anim.tsx        kamera, subtitle (LINES = naskah + waktu muncul)
src/Video.tsx       urutan scene dan durasi

## Belum ada
Audio (dialog, sorak, musik, peluit) - tambahkan di editor atau lewat <Audio src={staticFile(...)} />.
