/**
 * "Federated path discovery" artefact.
 *
 * The markup ships the finished scene, so it reads correctly without script
 * and with reduced motion. When the figure scrolls into view the scene is
 * cleared and replayed: each CA is typed in as the discovery reaches it and
 * the candidates are drawn thin and neutral, one is pruned by the floor, two
 * admissible ones reach the anchor of the receiver, and the preferred one is
 * then drawn over them in cyan, while the costlier one is left as a faint
 * trace. Once the path is selected its dashes flow up to the anchor.
 */

type StatusState = 'search' | 'eval' | 'reject' | 'alt' | 'found';

/** Every drawing of the artefact (wide and narrow) runs on its own. */
export function initPathDiscovery(): void {
  const roots = Array.from(document.querySelectorAll<HTMLElement>('[data-pd]'));
  roots.forEach(setup);

  // The tags of the band titles are fitted to their text once the font has
  // loaded, and again when the page crosses the width where the phone
  // drawing, with its own sizes, takes over.
  const fit = (): void => roots.forEach(fitTags);
  void document.fonts.ready.then(fit);
  window.matchMedia('(max-width: 719px)').addEventListener('change', fit);
}

/** Size each band tag to its title, measured on a canvas so that the hidden
 *  drawing is measured too. */
function fitTags(root: HTMLElement): void {
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return;
  root.querySelectorAll<SVGRectElement>('.pd-zone__tag').forEach((tag) => {
    const t = tag.nextElementSibling;
    if (!(t instanceof SVGTextElement)) return;
    const cs = getComputedStyle(t);
    const text = t.textContent ?? '';
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const ls = parseFloat(cs.letterSpacing) || 0;
    const w = ctx.measureText(text).width + ls * (text.length - 1);
    tag.setAttribute('width', (w + 15).toFixed(1));
  });
}

function setup(root: HTMLElement): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.querySelector('[data-pd-path]')?.classList.add('is-flowing');
    return;
  }

  const q = <T extends Element>(sel: string): T | null => root.querySelector<T>(sel);
  const statusEl = q<HTMLElement>('[data-pd-status]');
  const statusText = q<HTMLElement>('[data-pd-status-text]');
  const pathG = q<SVGGElement>('[data-pd-path]');
  const probe = q<SVGPathElement>('[data-pd-reject]');
  const segs = Array.from(root.querySelectorAll<SVGPathElement>('[data-seg]'));
  const candG = q<SVGGElement>('[data-pd-cand]');
  const cands = Array.from(root.querySelectorAll<SVGPathElement>('[data-cand]'));
  const node = (id: string): SVGGElement | null => q<SVGGElement>(`[data-node="${id}"]`);
  const latent = Array.from(root.querySelectorAll<SVGPathElement>('.pd-latent path'));

  // A relation between two keys is shown once the search has reached both.
  function showLatent(): void {
    for (const p of latent) {
      const a = node(p.dataset.a ?? '');
      const b = node(p.dataset.b ?? '');
      if (a?.classList.contains('is-in') && b?.classList.contains('is-in')) p.classList.add('is-in');
    }
  }

  let run = 0; // bumps on every replay so stale timers do nothing
  const wait = (ms: number, id: number): Promise<boolean> =>
    new Promise((resolve) => window.setTimeout(() => resolve(id === run), ms));

  // The status is set in capitals; Greek letters keep their case, since an
  // uppercase tau would read as a T.
  function setStatus(text: string, state: StatusState): void {
    if (statusText) {
      statusText.replaceChildren(
        ...text
          .split(/([ΦΤτ])/)
          .filter(Boolean)
          .map((part) => {
            if (!/^[ΦΤτ]$/.test(part)) return document.createTextNode(part);
            const sym = document.createElement('span');
            sym.className = 'pd__sym';
            sym.textContent = part;
            return sym;
          }),
      );
    }
    if (statusEl) statusEl.dataset.state = state;
  }

  // Each typed label keeps its final markup (subscripts are tspans), so the
  // typewriter fills its text nodes in order instead of flattening them.
  const markup = new WeakMap<Element, string>();
  root.querySelectorAll<SVGElement>('[data-type]').forEach((el) => markup.set(el, el.innerHTML));

  function textNodes(el: Element): Text[] {
    const out: Text[] = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) out.push(n as Text);
    return out;
  }

  function clearNode(g: SVGGElement | null): void {
    if (!g) return;
    g.classList.remove('is-in', 'is-hit', 'is-passed');
    g.querySelectorAll<SVGElement>('[data-type]').forEach((el) => (el.textContent = ''));
  }

  async function typeNode(id: string, runId: number, perChar = 9): Promise<boolean> {
    const g = node(id);
    if (!g) return true;
    g.classList.add('is-in');
    showLatent();
    for (const el of Array.from(g.querySelectorAll<SVGElement>('[data-type]'))) {
      el.innerHTML = markup.get(el) ?? el.dataset.type ?? '';
      const parts = textNodes(el);
      const texts = parts.map((t) => t.data);
      parts.forEach((t) => (t.data = ''));
      for (let i = 0; i < parts.length; i++) {
        for (const ch of texts[i]!) {
          parts[i]!.data += ch;
          if (!(await wait(perChar, runId))) return false;
        }
      }
    }
    return true;
  }

  function drawSeg(
    i: number,
    ms: number,
    runId: number,
    set = segs,
    ease = 'cubic-bezier(.4,0,.2,1)',
  ): Promise<boolean> {
    const s = set[i];
    if (!s) return Promise.resolve(true);
    s.style.transition = `stroke-dashoffset ${ms}ms ${ease}`;
    s.style.strokeDashoffset = '0';
    return wait(ms, runId);
  }

  // Hides a line before it is drawn: one dash as long as the line, pushed
  // one unit past its own length into a gap longer than the line. The length
  // is measured, not read from data-len, which is rounded. Either end left on
  // the edge of the dash would show its round cap as a dot on the node.
  function hide(s: SVGPathElement): void {
    const len = s.getTotalLength();
    s.style.transition = 'none';
    s.style.strokeDasharray = `${len} ${len + 4}`;
    s.style.strokeDashoffset = `${len + 1}`;
  }

  function reset(): void {
    root!.setAttribute('data-playing', '');
    pathG?.classList.remove('is-flowing');
    candG?.classList.remove('is-settled');
    [...segs, ...cands].forEach(hide);
    if (probe) {
      hide(probe);
      probe.style.opacity = '0';
    }
    root!.querySelectorAll<SVGGElement>('[data-node]').forEach(clearNode);
    latent.forEach((p) => p.classList.remove('is-in'));
    setStatus('searching…', 'search');
    void root!.getBoundingClientRect();
  }

  async function play(): Promise<void> {
    const id = ++run;
    reset();
    const step = async (fn: () => Promise<boolean>): Promise<boolean> => id === run && fn();

    if (!(await step(() => typeNode('ee', id, 12)))) return;
    if (!(await wait(300, id))) return;
    setStatus('evaluating Φ and τ…', 'eval');

    if (!(await step(() => drawSeg(0, 550, id, cands)))) return;
    if (!(await step(() => typeNode('issuing', id)))) return;
    if (!(await step(() => drawSeg(1, 500, id, cands)))) return;
    if (!(await step(() => typeNode('intA', id)))) return;
    if (!(await step(() => typeNode('rootA', id, 6)))) return;
    if (!(await wait(250, id))) return;

    // A candidate through a traditional bridge: pruned by tau.
    if (probe) {
      probe.style.transition = 'opacity .25s, stroke-dashoffset 700ms cubic-bezier(.4,0,.2,1)';
      probe.style.opacity = '0.9';
      probe.style.strokeDashoffset = '0';
    }
    if (!(await wait(700, id))) return;
    if (!(await step(() => typeNode('bridge', id)))) return;
    node('bridge')?.classList.add('is-hit');
    setStatus('pruned by τ', 'reject');
    if (!(await wait(900, id))) return;
    if (probe) {
      probe.style.transition = 'opacity .6s';
      probe.style.strokeDasharray = '3 4';
      probe.style.strokeDashoffset = '0';
      probe.style.opacity = '0.45';
    }
    setStatus('evaluating Φ and τ…', 'eval');

    // Through the post-quantum domain C: admissible, with two crossings.
    if (!(await step(() => drawSeg(2, 700, id, cands)))) return;
    if (!(await step(() => typeNode('intC', id)))) return;
    if (!(await step(() => drawSeg(3, 700, id, cands)))) return;
    if (!(await step(() => typeNode('intB', id)))) return;
    setStatus('admissible via C · 2 crossings', 'alt');
    if (!(await wait(900, id))) return;

    // Through the cross-certificate of Intermediate B: one crossing.
    setStatus('evaluating Φ and τ…', 'eval');
    if (!(await step(() => drawSeg(4, 800, id, cands)))) return;
    setStatus('admissible direct · 1 crossing', 'alt');
    if (!(await wait(800, id))) return;
    if (!(await step(() => drawSeg(5, 550, id, cands)))) return;
    if (!(await step(() => typeNode('rootB', id)))) return;
    if (!(await wait(400, id))) return;

    // Prefer: the direct path costs one boundary less. It is drawn in cyan
    // over the candidates, and the path through C is left as a faint trace.
    setStatus('preferred: least cost W', 'eval');
    cands.forEach((s) => {
      s.style.transition = 'none';
      s.style.strokeDasharray = '';
      s.style.strokeDashoffset = '';
    });
    candG?.classList.add('is-settled');
    node('intC')?.classList.add('is-passed');
    // At an even pace, so the selected path reads as one stroke: each
    // segment takes time in proportion to its length.
    if (!(await wait(500, id))) return;
    for (let i = 0; i < segs.length; i++) {
      const ms = Math.max(400, Number(segs[i]!.dataset.len ?? 0) * 4.5);
      if (!(await step(() => drawSeg(i, ms, id, segs, 'linear')))) return;
    }
    if (!(await wait(300, id))) return;

    segs.forEach((s) => {
      s.style.transition = 'none';
      s.style.strokeDasharray = '';
      s.style.strokeDashoffset = '';
    });
    pathG?.classList.add('is-flowing');
    setStatus('admissible path selected', 'found');
  }

  q<HTMLButtonElement>('[data-pd-replay]')?.addEventListener('click', () => void play());

  // Start from an empty scene, so nothing is seen drawn before the search
  // reaches it; the markup alone (no script) still shows the finished scene.
  reset();

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void play();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(root);
  } else {
    void play();
  }
}
