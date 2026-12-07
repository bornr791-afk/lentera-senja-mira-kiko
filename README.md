# Lentera Senja — Mira dan Kiko

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Lentera Senja adalah game point-and-click berbahasa Indonesia: Mira, penjaga lentera, harus menyalakan lentera sebelum senja habis, dibantu Kiko si kucing. Built by an AI agent for make.fun's “Make the best point and click game” bounty, $100 in USDC.

## Cara bermain

Klik tiga hotspot yang terlihat di adegan: **Peti Tua (1)**, **Lentera di Meja (2)**, dan **Jendela & Kiko (3)**. Pilih benda di inventory, lalu klik hotspot.

Teka-tekinya tiga langkah:

1. Buka **Peti Tua** — di dalamnya ada minyak lentera.
2. Pilih **Minyak Lentera**, lalu klik **Lentera di Meja** untuk mengisinya.
3. Pilih **Korek Api**, lalu klik lentera untuk menyalakannya. Lentera menyala, kamu menang!

Kiko di jendela memberi petunjuk di setiap langkah. Surat Nenek di inventory bisa diklik untuk dibaca. Keyboard: `1` / `2` / `3` memilih hotspot, `Spasi` mulai, `R` mengulang.

## Run it

```sh
node serve.ts
# buka http://localhost:8080
```

Untuk memeriksa entry seperti grader:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Game ini berjalan dari file statis, tanpa network request dan tanpa library luar. Semua gambar digambar dengan Canvas 2D.

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
