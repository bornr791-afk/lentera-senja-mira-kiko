// Lentera Senja — boot dan loop utama.
// ?shot=start|play|mid|end (dengan &seed=1) menampilkan adegan itu, menggambar
// dua kali, lalu menandai window.__shotReady untuk screenshot.
// Tanpa ?shot, game berjalan normal: klik hotspot / inventory, keyboard 1/2/3,
// Spasi untuk mulai, R untuk mengulang.
import { GAME_WIDTH, GAME_HEIGHT, HOTSPOTS } from './config.js';
import { createState } from './state.js';
import { clickHotspot, clickInventory, startDialogue } from './actions.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const state = createState();
const renderer = createRenderer(canvas);

function announce(text) {
  if (status) status.textContent = text;
}

function inventorySlotAt(x, y) {
  // Slot inventory digambar di render.js: mulai x=820, lebar 138, jarak 150, y=642..688.
  if (y < 642 || y > 688) return null;
  for (let i = 0; i < state.inventory.length; i += 1) {
    const sx = 820 + i * 150;
    if (x >= sx && x <= sx + 138) return state.inventory[i].id;
  }
  return null;
}

function toLogical(event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / GAME_WIDTH, rect.height / GAME_HEIGHT);
  const ox = (rect.width - GAME_WIDTH * scale) / 2;
  const oy = (rect.height - GAME_HEIGHT * scale) / 2;
  return {
    x: (event.clientX - rect.left - ox) / scale,
    y: (event.clientY - rect.top - oy) / scale,
  };
}

function runShot(name) {
  const scene = stageShot(name, state);
  let painted = 0;
  function paint(now) {
    renderer.draw(state, scene.screen, (now || 0) / 1000);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let screen = 'title';
  startDialogue(state);

  function startGame() {
    Object.assign(state, createState());
    startDialogue(state);
    screen = 'play';
    announce(state.dialogue);
  }

  function restart() {
    startGame();
  }

  canvas.addEventListener('pointermove', (event) => {
    const p = toLogical(event);
    const hit = HOTSPOTS.find((s) => p.x >= s.x && p.x <= s.x + s.w && p.y >= s.y && p.y <= s.y + s.h);
    state.hoveredHotspot = hit ? hit.id : null;
    canvas.style.cursor = hit || inventorySlotAt(p.x, p.y) ? 'pointer' : 'default';
  });

  canvas.addEventListener('pointerdown', (event) => {
    const p = toLogical(event);
    if (screen === 'title') { startGame(); return; }
    if (screen === 'won') { restart(); return; }
    const slot = inventorySlotAt(p.x, p.y);
    if (slot) { clickInventory(state, slot); announce(state.dialogue); return; }
    const hit = HOTSPOTS.find((s) => p.x >= s.x && p.x <= s.x + s.w && p.y >= s.y && p.y <= s.y + s.h);
    if (hit) {
      clickHotspot(state, hit.id);
      announce(state.dialogue);
      if (state.won) screen = 'won';
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space' || event.code === 'Enter') {
      if (screen === 'title' || screen === 'won') { event.preventDefault(); startGame(); }
    } else if (event.code === 'KeyR') {
      restart();
    } else if (screen === 'play' && ['Digit1', 'Digit2', 'Digit3'].includes(event.code)) {
      const index = Number(event.code.slice(-1)) - 1;
      state.focusedHotspot = index;
      clickHotspot(state, HOTSPOTS[index].id);
      announce(state.dialogue);
      if (state.won) screen = 'won';
    } else if (screen === 'play' && event.code === 'Tab') {
      event.preventDefault();
      state.focusedHotspot = (state.focusedHotspot + 1) % HOTSPOTS.length;
    }
  });

  function frame(now) {
    requestAnimationFrame(frame);
    renderer.draw(state, screen, now / 1000);
  }
  announce('Lentera Senja. Tekan Spasi atau klik untuk mulai.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
