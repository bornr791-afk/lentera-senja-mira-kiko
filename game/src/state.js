// Lentera Senja — keadaan permainan: inventory, progres teka-teki, dialog.
// File ini hanya menyimpan keadaan, tidak menggambar apa pun.

import { START_ITEMS, OIL_ITEM } from './config.js';

export function createState() {
  return {
    inventory: START_ITEMS.map((item) => ({ ...item })),
    selectedItem: null, // id benda yang dipilih, atau null
    hasOil: false,
    lanternFilled: false,
    lanternLit: false,
    chestOpened: false,
    talkedToCat: false,
    dialogue: '',
    hint: '',
    won: false,
    moves: 0,
    hoveredHotspot: null,
    focusedHotspot: 0,
  };
}

export function hasItem(state, id) {
  return state.inventory.some((item) => item.id === id);
}

export function addItem(state, item) {
  if (hasItem(state, item.id)) return false;
  state.inventory.push({ ...item });
  return true;
}

export function selectItem(state, id) {
  state.selectedItem = state.selectedItem === id ? null : id;
  return state.selectedItem;
}

export function setDialogue(state, text) {
  state.dialogue = text;
  const status = document.getElementById('status');
  if (status) status.textContent = text;
}

export function oilItem() {
  return { ...OIL_ITEM };
}
