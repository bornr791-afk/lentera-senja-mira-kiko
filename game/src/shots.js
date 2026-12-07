// Lentera Senja — adegan screenshot: setiap adegan memainkan aturan asli
// dari keadaan baru, jadi gambarnya adalah gambar game yang sebenarnya,
// dan selalu sama untuk seed yang sama.
import { createState } from './state.js';
import { clickHotspot, clickInventory, startDialogue } from './actions.js';

export function stageShot(name, state) {
  const fresh = createState();
  Object.assign(state, fresh);
  startDialogue(state);
  if (name === 'play') {
    // Tengah permainan: peti sudah dibuka, minyak sudah dituang ke lentera,
    // korek api dipilih — tinggal klik lentera untuk menyalakannya.
    clickHotspot(state, 'chest');
    clickInventory(state, 'oil');
    clickHotspot(state, 'lantern');
    clickInventory(state, 'flint');
    state.dialogue = 'Mira: “Minyak sudah terisi. Sekarang butuh api.”';
    state.hint = 'Lentera sudah berisi minyak. Pilih Korek Api, lalu klik lentera.';
    return { screen: 'play' };
  }
  if (name === 'mid') {
    // Peti baru dibuka, minyak baru didapat.
    clickHotspot(state, 'chest');
    return { screen: 'play' };
  }
  if (name === 'end') {
    clickHotspot(state, 'chest');
    clickInventory(state, 'oil');
    clickHotspot(state, 'lantern');
    clickInventory(state, 'flint');
    clickHotspot(state, 'lantern');
    return { screen: 'won' };
  }
  return { screen: 'title' };
}
