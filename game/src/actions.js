// Lentera Senja — aturan main: apa yang terjadi saat hotspot atau benda diklik.
// Teka-teki tiga langkah: buka peti -> dapat minyak -> tuang ke lentera -> nyalakan dengan korek api.
import { LINES, HINTS, OIL_ITEM } from './config.js';
import { addItem, hasItem, selectItem, setDialogue } from './state.js';

export function clickHotspot(state, id) {
  state.moves += 1;
  if (id === 'chest') return clickChest(state);
  if (id === 'lantern') return clickLantern(state);
  if (id === 'window') return clickWindow(state);
  return state;
}

function clickChest(state) {
  if (state.chestOpened) {
    setDialogue(state, LINES.chestEmpty);
    state.hint = state.lanternFilled ? HINTS.needFire : HINTS.needOil;
    return state;
  }
  state.chestOpened = true;
  state.hasOil = true;
  addItem(state, OIL_ITEM);
  setDialogue(state, LINES.chestFound);
  state.hint = 'Minyak sudah di inventory. Pilih Minyak Lentera, lalu klik lentera.';
  return state;
}

function clickLantern(state) {
  if (state.lanternLit) {
    setDialogue(state, LINES.lanternDone);
    state.hint = HINTS.done;
    return state;
  }
  // Minyak dipilih, atau sudah ada di tangan: tuang dulu.
  if (!state.lanternFilled) {
    if (!state.hasOil) {
      setDialogue(state, LINES.lanternNoOil);
      state.hint = HINTS.needOil;
      return state;
    }
    state.lanternFilled = true;
    state.hasOil = false;
    state.inventory = state.inventory.filter((item) => item.id !== 'oil');
    state.selectedItem = null;
    setDialogue(state, LINES.lanternFilled);
    state.hint = HINTS.needFire;
    return state;
  }
  // Sudah berisi minyak: butuh api.
  if (state.selectedItem === 'flint') {
    state.lanternLit = true;
    state.won = true;
    state.selectedItem = null;
    setDialogue(state, LINES.lanternLit);
    state.hint = HINTS.done;
    return state;
  }
  setDialogue(state, LINES.lanternFilled);
  state.hint = HINTS.needFire;
  return state;
}

function clickWindow(state) {
  if (state.lanternLit) {
    setDialogue(state, LINES.catAfterLit);
    state.hint = HINTS.done;
  } else if (state.hasOil || state.lanternFilled) {
    setDialogue(state, LINES.catAfterOil);
    state.hint = state.lanternFilled ? HINTS.needFire : 'Pilih Minyak Lentera, lalu klik lentera.';
  } else {
    setDialogue(state, LINES.catFirst);
    state.hint = HINTS.needOil;
  }
  state.talkedToCat = true;
  return state;
}

export function clickInventory(state, id) {
  state.moves += 1;
  if (id === 'letter') {
    setDialogue(state, LINES.letterRead);
    return state;
  }
  if (id === 'oil') {
    selectItem(state, 'oil');
    setDialogue(state, 'Mira: “Minyak lentera. Tinggal tuang ke lentera di meja.”');
    state.hint = 'Minyak dipilih. Sekarang klik Lentera di Meja.';
    return state;
  }
  if (id === 'flint') {
    selectItem(state, 'flint');
    if (state.lanternFilled) {
      setDialogue(state, 'Mira: “Korek api sudah di tanganku. Klik lentera untuk menyalakannya.”');
      state.hint = HINTS.needFire;
    } else {
      setDialogue(state, 'Mira: “Korek api ini masih bisa menyala. Tapi lenteranya masih kering.”');
      state.hint = HINTS.needOil;
    }
    return state;
  }
  return state;
}

export function startDialogue(state) {
  setDialogue(state, LINES.intro);
  state.hint = HINTS.start;
  return state;
}
