// Lentera Senja — menggambar adegan: kamar penjaga lentera saat senja.
// Semua gambar digambar dengan Canvas 2D, tanpa file gambar luar dan tanpa internet.
import { GAME_WIDTH, GAME_HEIGHT, HOTSPOTS, TITLE, SUBTITLE, LINES } from './config.js';

const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function drawIcon(ctx, id, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  if (id === 'flint') {
    ctx.fillStyle = '#8d99ae';
    ctx.beginPath(); ctx.moveTo(-s * 0.5, s * 0.3); ctx.lineTo(0, -s * 0.5); ctx.lineTo(s * 0.5, s * 0.3); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.moveTo(0, -s * 0.9); ctx.lineTo(s * 0.22, -s * 0.25); ctx.lineTo(-s * 0.18, -s * 0.25); ctx.closePath(); ctx.fill();
  } else if (id === 'letter') {
    ctx.fillStyle = '#f4f1de';
    rr(ctx, -s * 0.55, -s * 0.4, s * 1.1, s * 0.8, 4); ctx.fill();
    ctx.strokeStyle = '#b08968'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-s * 0.55, -s * 0.4); ctx.lineTo(0, s * 0.1); ctx.lineTo(s * 0.55, -s * 0.4); ctx.stroke();
    ctx.fillStyle = '#e07a5f'; ctx.beginPath(); ctx.arc(0, s * 0.05, s * 0.14, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'oil') {
    ctx.fillStyle = '#3a6ea5';
    rr(ctx, -s * 0.32, -s * 0.2, s * 0.64, s * 0.62, 6); ctx.fill();
    ctx.fillStyle = '#2b4c6f'; ctx.fillRect(-s * 0.18, -s * 0.5, s * 0.36, s * 0.32);
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(0, s * 0.1, s * 0.16, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawCat(ctx, x, y, t) {
  const bob = Math.sin(t * 1.4) * 2;
  ctx.save(); ctx.translate(x, y + bob);
  ctx.fillStyle = '#e07a2f';
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 24, 0, 0, Math.PI * 2); ctx.fill(); // badan
  ctx.beginPath(); ctx.arc(26, -26, 20, 0, Math.PI * 2); ctx.fill(); // kepala
  ctx.beginPath(); ctx.moveTo(12, -40); ctx.lineTo(16, -56); ctx.lineTo(26, -42); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(30, -42); ctx.lineTo(40, -56); ctx.lineTo(44, -40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f7ede2';
  ctx.beginPath(); ctx.ellipse(-8, 8, 20, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2b2d42'; ctx.beginPath(); ctx.arc(32, -28, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2b2d42'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-34, -6); ctx.quadraticCurveTo(-58, -18, -50, -34); ctx.stroke(); // ekor
  ctx.restore();
}

function drawMira(ctx, x, y, t, lit) {
  const bob = Math.sin(t * 1.8) * 2;
  ctx.save(); ctx.translate(x, y + bob);
  // bayangan
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(0, 2, 52, 10, 0, 0, Math.PI * 2); ctx.fill();
  // gaun
  ctx.fillStyle = '#2a9d8f';
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-40, -90, -16, -96); ctx.lineTo(16, -96); ctx.quadraticCurveTo(40, -90, 34, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f4a261'; ctx.fillRect(-16, -118, 32, 26); // lengan / bahu
  // kepala + rambut
  ctx.fillStyle = '#f7c8a0'; ctx.beginPath(); ctx.arc(0, -138, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3d2b2b';
  ctx.beginPath(); ctx.arc(0, -142, 26, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-24, -128, 8, 22, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(24, -128, 8, 22, -0.3, 0, Math.PI * 2); ctx.fill();
  // mata
  ctx.fillStyle = '#2b2d42';
  ctx.beginPath(); ctx.arc(-9, -138, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(9, -138, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#b23a48'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -130, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // syal merah
  ctx.fillStyle = '#e63946';
  ctx.fillRect(-26, -118, 52, 12);
  ctx.beginPath(); ctx.moveTo(14, -108); ctx.lineTo(30, -72); ctx.lineTo(20, -70); ctx.lineTo(10, -108); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawLantern(ctx, x, y, lit, t) {
  ctx.save(); ctx.translate(x, y);
  if (lit) {
    const glow = ctx.createRadialGradient(0, -40, 6, 0, -40, 150);
    glow.addColorStop(0, 'rgba(255,209,102,0.55)');
    glow.addColorStop(1, 'rgba(255,209,102,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, -40, 150, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#6d4c41'; ctx.fillRect(-34, 28, 68, 10); // alas
  ctx.fillStyle = '#2b2d42'; ctx.fillRect(-28, -58, 56, 86); // badan
  ctx.fillStyle = lit ? '#ffe66d' : '#e9c46a'; // kaca: kuning hangat, menyala saat lit
  ctx.fillRect(-20, -50, 40, 70);
  ctx.strokeStyle = '#2b2d42'; ctx.lineWidth = 3;
  ctx.strokeRect(-28, -58, 56, 86);
  ctx.beginPath(); ctx.moveTo(-20, -50); ctx.lineTo(-20, 20); ctx.moveTo(0, -50); ctx.lineTo(0, 20); ctx.moveTo(20, -50); ctx.lineTo(20, 20); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -78, 9, Math.PI, 0); ctx.stroke(); // gagang
  ctx.beginPath(); ctx.moveTo(-28, -58); ctx.lineTo(0, -78); ctx.lineTo(28, -58); ctx.closePath();
  ctx.fillStyle = '#2b2d42'; ctx.fill();
  if (lit) {
    const flick = Math.sin(t * 9) * 3;
    ctx.fillStyle = '#ff9f1c';
    ctx.beginPath(); ctx.ellipse(0, -18 + flick * 0.3, 9, 16 + flick, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath(); ctx.ellipse(0, -14, 4.5, 9, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(canvas.clientWidth * dpr) || 1280;
    canvas.height = Math.floor(canvas.clientHeight * dpr) || 720;
  }
  window.addEventListener('resize', resize);
  resize();

  function draw(state, screen, t) {
    const scale = Math.min(canvas.width / GAME_WIDTH, canvas.height / GAME_HEIGHT);
    const ox = (canvas.width - GAME_WIDTH * scale) / 2;
    const oy = (canvas.height - GAME_HEIGHT * scale) / 2;
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
    drawScene(state, screen, t);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  function drawScene(state, screen, t) {
    // Dinding + lantai
    const wall = ctx.createLinearGradient(0, 0, 0, 720);
    wall.addColorStop(0, '#2d1b3d'); wall.addColorStop(0.55, '#4a2b4d'); wall.addColorStop(1, '#6d3b3a');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, 1280, 720);
    ctx.fillStyle = '#5a3a28'; ctx.fillRect(0, 590, 1280, 130);
    ctx.fillStyle = '#6d4a2f';
    for (let i = 0; i < 6; i += 1) ctx.fillRect(0, 596 + i * 22, 1280, 3);
    // Karpet
    ctx.fillStyle = '#8e3b46'; rr(ctx, 380, 560, 520, 90, 18); ctx.fill();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; rr(ctx, 396, 572, 488, 66, 12); ctx.stroke();
    // Jendela senja + laut
    ctx.save();
    rr(ctx, 950, 130, 230, 260, 90); ctx.clip();
    const sky = ctx.createLinearGradient(0, 130, 0, 390);
    sky.addColorStop(0, '#2b2d6b'); sky.addColorStop(0.5, '#e07a5f'); sky.addColorStop(1, '#f4a261');
    ctx.fillStyle = sky; ctx.fillRect(950, 130, 230, 260);
    ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.arc(1010, 190, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    for (const [sx, sy] of [[1120, 160], [1150, 200], [990, 230], [1090, 150]]) { ctx.beginPath(); ctx.arc(sx, sy, 2, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#274156'; ctx.fillRect(950, 310, 230, 80);
    ctx.fillStyle = '#f4a261'; ctx.fillRect(950, 308, 230, 4);
    ctx.fillStyle = '#1d3557'; // kapal
    ctx.beginPath(); ctx.moveTo(1000, 330); ctx.lineTo(1120, 330); ctx.lineTo(1100, 348); ctx.lineTo(1020, 348); ctx.closePath(); ctx.fill();
    ctx.fillRect(1052, 300, 6, 30); ctx.fillRect(1068, 310, 6, 20);
    ctx.restore();
    ctx.strokeStyle = '#2b2118'; ctx.lineWidth = 10; rr(ctx, 950, 130, 230, 260, 90); ctx.stroke();
    ctx.strokeStyle = '#2b2118'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(1065, 130); ctx.lineTo(1065, 390); ctx.moveTo(950, 260); ctx.lineTo(1180, 260); ctx.stroke();
    drawCat(ctx, 1005, 382, t);
    // Rak buku kiri atas + jam
    ctx.fillStyle = '#3a2a1a'; ctx.fillRect(90, 120, 300, 16);
    const bookColors = ['#e63946', '#2a9d8f', '#e9c46a', '#4361ee', '#f4a261'];
    bookColors.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(100 + i * 34, 78, 26, 42); });
    ctx.fillStyle = '#f4f1de'; ctx.beginPath(); ctx.arc(430, 100, 26, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2b2d42'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(430, 100, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(430, 100); ctx.lineTo(430, 82); ctx.moveTo(430, 100); ctx.lineTo(444, 106); ctx.stroke();
    // Peti tua
    ctx.save(); ctx.translate(120, 430);
    ctx.fillStyle = '#7a4a21'; rr(ctx, 0, 50, 210, 120, 10); ctx.fill();
    ctx.fillStyle = '#9c6644';
    if (state.chestOpened) {
      // Tutup terangkat sedikit di atas peti, isinya yang bercahaya terlihat.
      ctx.save(); ctx.translate(105, 8); ctx.rotate(-0.18);
      rr(ctx, -105, -20, 210, 40, 10); ctx.fill(); ctx.restore();
      ctx.fillStyle = 'rgba(255,209,102,0.55)';
      ctx.beginPath(); ctx.ellipse(105, 48, 70, 14, 0, 0, Math.PI * 2); ctx.fill();
    } else { rr(ctx, 0, 6, 210, 50, 10); ctx.fill(); }
    ctx.fillStyle = '#3d2b2b'; ctx.fillRect(0, 44, 210, 8);
    ctx.fillStyle = '#ffd166'; ctx.fillRect(96, 58, 18, 34);
    ctx.fillStyle = '#2b2d42'; ctx.beginPath(); ctx.arc(105, 78, 5, 0, Math.PI * 2); ctx.fill();
    if (state.chestOpened && state.hasOil) {
      ctx.fillStyle = 'rgba(255,209,102,0.5)'; ctx.beginPath(); ctx.arc(105, 40, 26, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    // Meja + lentera
    ctx.fillStyle = '#5a3a28'; ctx.fillRect(520, 520, 260, 18); ctx.fillRect(540, 538, 18, 56); ctx.fillRect(742, 538, 18, 56);
    ctx.fillStyle = '#7a4a21'; ctx.fillRect(520, 512, 260, 12);
    drawLantern(ctx, 645, 500, state.lanternLit, t);
    // Surat / buku di meja
    ctx.fillStyle = '#f4f1de'; ctx.save(); ctx.translate(730, 505); ctx.rotate(0.12); ctx.fillRect(-24, -14, 48, 28); ctx.restore();
    // Mira
    drawMira(ctx, 830, 600, t, state.lanternLit);
    // Kunang-kunang
    ctx.fillStyle = 'rgba(255,230,109,0.9)';
    const flies = [[200, 240], [480, 180], [700, 150], [880, 220], [1220, 300], [340, 320]];
    flies.forEach(([fx, fy], i) => {
      const fy2 = fy + Math.sin(t * 1.2 + i * 1.7) * 10;
      ctx.beginPath(); ctx.arc(fx, fy2, 3, 0, Math.PI * 2); ctx.fill();
    });
    // Penanda hotspot: cincin berdenyut + label
    HOTSPOTS.forEach((spot, index) => {
      const hovered = state.hoveredHotspot === spot.id || state.focusedHotspot === index;
      const pulse = 0.55 + Math.sin(t * 3 + index) * 0.25;
      ctx.save();
      ctx.strokeStyle = hovered ? '#ffd166' : `rgba(255,209,102,${pulse})`;
      ctx.lineWidth = hovered ? 4 : 3;
      ctx.setLineDash([10, 8]);
      rr(ctx, spot.x, spot.y, spot.w, spot.h, 18); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(20,12,28,0.85)';
      rr(ctx, spot.x + 8, spot.y + 8, 158, 30, 15); ctx.fill();
      ctx.fillStyle = '#ffd166';
      ctx.font = 'bold 15px ' + FONT; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(`${spot.key} · ${spot.label}`, spot.x + 18, spot.y + 24);
      ctx.restore();
    });
    // Bar atas
    ctx.fillStyle = 'rgba(20,12,28,0.72)'; ctx.fillRect(0, 0, 1280, 52);
    ctx.fillStyle = '#f4f1de'; ctx.font = 'bold 22px ' + FONT; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(TITLE, 24, 27);
    ctx.fillStyle = '#ffd166'; ctx.font = '15px ' + FONT;
    ctx.fillText(SUBTITLE, 190, 28);
    ctx.textAlign = 'right';
    const steps = [
      state.chestOpened ? '✓ Peti' : '○ Peti',
      state.lanternFilled ? '✓ Minyak' : '○ Minyak',
      state.lanternLit ? '✓ Nyala' : '○ Nyala',
    ].join('   ');
    ctx.fillStyle = '#f4f1de'; ctx.fillText(steps, 1256, 27);
    ctx.textAlign = 'left';
    // Kotak dialog + inventory
    ctx.fillStyle = 'rgba(20,12,28,0.88)'; rr(ctx, 24, 612, 760, 88, 14); ctx.fill();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2; rr(ctx, 24, 612, 760, 88, 14); ctx.stroke();
    ctx.fillStyle = '#ffe66d'; ctx.font = 'bold 14px ' + FONT;
    ctx.fillText('Petunjuk: ' + (state.hint || 'Klik sebuah hotspot.'), 40, 632);
    ctx.fillStyle = '#f4f1de'; ctx.font = '17px ' + FONT;
    const dlg = state.dialogue || LINES.intro;
    wrapText(ctx, dlg, 720).slice(0, 2).forEach((line, i) => ctx.fillText(line, 40, 656 + i * 22));
    // Inventory: 2 benda awal, minyak hilang setelah dituang
    ctx.fillStyle = 'rgba(20,12,28,0.88)'; rr(ctx, 800, 612, 456, 88, 14); ctx.fill();
    ctx.strokeStyle = '#2a9d8f'; ctx.lineWidth = 2; rr(ctx, 800, 612, 456, 88, 14); ctx.stroke();
    ctx.fillStyle = '#f4f1de'; ctx.font = 'bold 14px ' + FONT;
    ctx.fillText('INVENTORY', 820, 632);
    state.inventory.forEach((item, i) => {
      const x = 820 + i * 150;
      const selected = state.selectedItem === item.id;
      ctx.fillStyle = selected ? '#ffd166' : 'rgba(255,255,255,0.12)';
      rr(ctx, x, 642, 138, 46, 10); ctx.fill();
      if (selected) { ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; rr(ctx, x, 642, 138, 46, 10); ctx.stroke(); }
      drawIcon(ctx, item.id, x + 24, 665, 26);
      ctx.fillStyle = selected ? '#2b2d42' : '#f4f1de';
      let size = 13;
      ctx.font = `bold ${size}px ` + FONT;
      while (size > 10 && ctx.measureText(item.name).width > 88) { size -= 1; ctx.font = `bold ${size}px ` + FONT; }
      ctx.fillText(item.name, x + 44, 666);
    });
    if (screen === 'title') {
      ctx.fillStyle = 'rgba(20,12,28,0.78)'; ctx.fillRect(0, 0, 1280, 720);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 64px ' + FONT;
      ctx.fillText(TITLE, 640, 250);
      ctx.fillStyle = '#f4f1de'; ctx.font = '26px ' + FONT;
      ctx.fillText(SUBTITLE, 640, 300);
      ctx.font = '19px ' + FONT;
      ctx.fillText('Mira harus menyalakan lentera sebelum senja habis.', 640, 350);
      ctx.fillText('Klik Peti Tua, Lentera, dan Jendela. Pilih benda di inventory, lalu klik hotspot.', 640, 382);
      ctx.fillStyle = '#2a9d8f'; rr(ctx, 490, 420, 300, 58, 29); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 22px ' + FONT;
      ctx.fillText('MULAI BERMAIN', 640, 450);
      ctx.fillStyle = '#c9c2d6'; ctx.font = '16px ' + FONT;
      ctx.fillText('Klik / Spasi untuk mulai  ·  1 / 2 / 3 pilih hotspot  ·  R untuk mengulang', 640, 510);
      ctx.textAlign = 'left';
    }
    if (screen === 'won') {
      ctx.fillStyle = 'rgba(255,183,3,0.16)'; ctx.fillRect(0, 0, 1280, 720);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 44px ' + FONT;
      ctx.fillText('LENTERA MENYALA!', 640, 185);
      ctx.fillStyle = '#ffffff'; ctx.font = '22px ' + FONT;
      ctx.fillText(LINES.win, 640, 225);
      ctx.font = '17px ' + FONT; ctx.fillStyle = '#ffe66d';
      ctx.fillText('Tekan R atau klik untuk bermain lagi.', 640, 258);
      ctx.textAlign = 'left';
    }
  }
  return { draw, resize };
}
