// Lentera Senja — data adegan, hotspot, dan dialog.
// Semua teks di sini berbahasa Indonesia, asli untuk game ini.

export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;

export const TITLE = 'Lentera Senja';
export const SUBTITLE = 'Mira dan Kiko — nyalakan lentera sebelum senja habis';

// Tiga hotspot yang terlihat dan bisa diklik. Koordinat dalam ruang 1280x720.
export const HOTSPOTS = [
  {
    id: 'chest',
    label: 'Peti Tua',
    key: '1',
    x: 120, y: 430, w: 210, h: 170,
    hint: 'Peti kayu nenek — mungkin ada minyak di dalamnya.',
  },
  {
    id: 'lantern',
    label: 'Lentera di Meja',
    key: '2',
    x: 560, y: 330, w: 170, h: 210,
    hint: 'Lentera itu padam. Butuh minyak, lalu api.',
  },
  {
    id: 'window',
    label: 'Jendela & Kiko',
    key: '3',
    x: 950, y: 130, w: 230, h: 260,
    hint: 'Kiko si kucing duduk di jendela. Ia selalu tahu sesuatu.',
  },
];

export const START_ITEMS = [
  { id: 'flint', name: 'Korek Api', emoji: '🔥', desc: 'Korek api kecil peninggalan nenek.' },
  { id: 'letter', name: 'Surat Nenek', emoji: '✉️', desc: 'Surat yang mengingatkan Mira soal lentera.' },
];

export const OIL_ITEM = { id: 'oil', name: 'Minyak Lentera', emoji: '🛢️', desc: 'Minyak dari peti tua. Cukup untuk satu malam.' };

export const LINES = {
  intro: 'Mira: “Lentera ini padam... Aku harus menyalakannya sebelum senja habis.”',
  chestLocked: 'Mira: “Peti ini berat. Tapi tutupnya tidak dikunci — ayo buka.”',
  chestFound: 'Mira: “Ada minyak lentera di sini! Nenek memang selalu menyimpannya di peti.”',
  chestEmpty: 'Mira: “Petinya sudah kosong. Minyaknya sudah di tanganku.”',
  lanternNoOil: 'Mira: “Lenteranya kering. Aku butuh minyak dulu.”',
  lanternFilled: 'Mira: “Minyak sudah terisi. Sekarang butuh api.”',
  lanternLit: 'Mira: “Menyala! Cahayanya hangat seperti dulu... Terima kasih, Nek.”',
  lanternDone: 'Mira: “Lentera sudah menyala. Senja jadi tidak menakutkan lagi.”',
  catFirst: 'Kiko: “Meong! (Petinya bau minyak, Mira. Coba buka peti tua itu.)”',
  catAfterOil: 'Kiko: “Meong! (Minyaknya sudah dapat. Tuang ke lentera, lalu nyalakan.)”',
  catAfterLit: 'Kiko: “Meong! (Lihat, cahayanya sampai ke laut. Kamu berhasil.)”',
  letterRead: 'Surat Nenek: “Sayang, lentera menyala kalau minyak dan api bertemu. Jangan takut gelap.”',
  useWrong: 'Mira: “Benda itu tidak cocok di sini.”',
  win: 'Lentera menyala! Senja pun hangat kembali. Tekan R untuk bermain lagi.',
};

export const HINTS = {
  start: 'Klik Peti Tua (1), Lentera (2), atau Jendela (3). Pilih benda di inventory, lalu klik hotspot.',
  needOil: 'Kamu butuh minyak. Buka Peti Tua dulu.',
  needFire: 'Lentera sudah berisi minyak. Pilih Korek Api, lalu klik lentera.',
  done: 'Lentera menyala. Kamu menang! Tekan R untuk mengulang.',
};
