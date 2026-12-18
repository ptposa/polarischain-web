/**
 * Single client entry for the page. Each module looks for its own markup and
 * does nothing when it is absent.
 */
import { initDive } from '../lib/dive';
import { initPathDiscovery } from '../lib/path-discovery';
import { initFederationWheel } from '../lib/federation-wheel';

initFederationWheel();
initDive();

/**
 * Formulas and symbols are written as plain text; a variable is a single
 * letter (or the anchor names TP, tp) and is set in italic, while names of
 * functions (src, life, Sel) stay upright. Values in <code>, and words of prose
 * inside a formula (.eqt), are left alone.
 */
function italiciseVariables(): void {
  const re = /(?<![A-Za-z\u0370-\u03ff])(TP|tp|[A-Za-z]|[\u03b1-\u03c9\u2113])(?![A-Za-z\u0370-\u03ff])/g;
  document.querySelectorAll<HTMLElement>('.eq__body, .m, .math, .where dt').forEach((box) => {
    const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const p = (n as Text).parentElement;
      if (p && !p.closest('code, i, .eqt')) nodes.push(n as Text);
    }
    for (const t of nodes) {
      if (!re.test(t.data)) continue;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0;
      for (const m of t.data.matchAll(re)) {
        frag.append(t.data.slice(last, m.index));
        const i = document.createElement('i');
        i.textContent = m[0];
        frag.append(i);
        last = (m.index ?? 0) + m[0].length;
      }
      frag.append(t.data.slice(last));
      t.replaceWith(frag);
    }
  });
}
italiciseVariables();
initPathDiscovery();

/**
 * Margin notes are pinned beside their paragraph on wide screens. A note
 * taller than its paragraph runs on beside the text that follows, which is
 * fine while the margin there is free. Only when something below takes the
 * margin too (another note, a wide figure) is the paragraph lengthened, and
 * just enough to keep the note clear of it.
 */
const NOTE_AIR = 10;

/** Top of the first element after `host` that enters the band of `note`. */
function marginObstacle(host: HTMLElement, note: HTMLElement): number | null {
  const n = note.getBoundingClientRect();
  const floor = host.getBoundingClientRect().bottom;
  const limit = n.bottom + NOTE_AIR;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
  walker.currentNode = host;
  // Skip the paragraph and its note, then read on in document order.
  let el: Node | null = walker.nextSibling() ?? null;
  for (let up: Node | null = host; !el && up; up = up.parentNode) {
    walker.currentNode = up;
    el = walker.nextSibling();
  }
  for (; el; el = walker.nextNode()) {
    const r = (el as Element).getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (r.top >= limit) return null; // past the note: the margin was free
    if (r.bottom > floor && r.right > n.left && r.left < n.right) return r.top;
  }
  return null;
}

function fitMarginNotes(): void {
  const notes = Array.from(document.querySelectorAll<HTMLElement>('.sn'));
  notes.forEach((note) => note.parentElement && (note.parentElement.style.minHeight = ''));
  // In document order, so a paragraph lengthened above moves the ones below.
  for (const note of notes) {
    const host = note.parentElement;
    if (!host || getComputedStyle(note).position !== 'absolute') continue;
    const h = host.getBoundingClientRect();
    const overrun = note.getBoundingClientRect().bottom + NOTE_AIR - h.bottom;
    if (overrun <= 0) continue;
    const top = marginObstacle(host, note);
    if (top === null) continue;
    const shift = note.getBoundingClientRect().bottom + NOTE_AIR - top;
    if (shift > 0) host.style.minHeight = `${h.height + shift}px`;
  }
}
fitMarginNotes();
window.addEventListener('resize', fitMarginNotes);
void document.fonts?.ready.then(fitMarginNotes);
