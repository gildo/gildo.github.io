// Trasforma le note a piè di pagina di kramdown in note che si aprono sul posto.
// Nel markdown si scrive testo[^nome] e poi [^nome]: la nota. Le note possono contenere note.
const DURATA = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320;
const radice = document.querySelector('[data-note]');
const elenco = document.querySelector('.footnotes');

if (radice && elenco) {
  const testi = new Map();
  for (const li of elenco.querySelectorAll('li[id^="fn:"]')) {
    li.querySelectorAll('.reversefootnote').forEach(a => a.remove());
    li.querySelectorAll('p').forEach(p => { if (!p.textContent.trim() && !p.children.length) p.remove(); });
    testi.set(li.id, li);
  }
  elenco.remove();

  const apri = new Map(); // id della nota -> funzione che la apre, creata quando il suo rimando esiste
  const madre = new Map(); // id della nota -> id della nota che la contiene
  for (const [id, li] of testi)
    for (const a of li.querySelectorAll('a.footnote')) madre.set(decodeURIComponent(a.hash.slice(1)), id);

  const lette = new Set();
  const conto = document.querySelector('[data-conto]');
  const premio = document.querySelector('[data-premio]');
  const aggiornaConto = () => {
    if (!conto) return;
    conto.hidden = false;
    const n = lette.size, tot = testi.size;
    conto.textContent = `Note premute: ${n} su ${tot}`;
    if (premio && n === tot) premio.hidden = false;
  };

  const collega = (contenitore, livello, prefisso) => {
    contenitore.dataset.livello = Math.min(livello, 4);
    [...contenitore.querySelectorAll('a.footnote')].forEach((a, i) => {
      const id = decodeURIComponent(a.hash.slice(1));
      const numero = prefisso + (i + 1);
      const sup = a.closest('sup') || a;

      const rif = document.createElement('button');
      rif.type = 'button';
      rif.className = 'rif';
      rif.setAttribute('aria-expanded', 'false');
      rif.setAttribute('aria-label', `Nota ${numero}`);
      rif.innerHTML = `<i>[</i>${numero}<i>]</i>`;
      const tieni = document.createElement('span');
      tieni.className = 'tieni';
      tieni.append('\u2060', rif);
      sup.replaceWith(tieni);

      let nota, attesa;
      const crea = () => {
        nota = document.createElement('div');
        nota.className = 'nota';
        nota.hidden = true;
        nota.id = `nota-${numero.replaceAll('.', '-')}`;
        nota.setAttribute('role', 'note');
        const corpo = document.createElement('div');
        corpo.className = 'corpo';
        corpo.append(...testi.get(id).cloneNode(true).childNodes);
        const chiudi = document.createElement('button');
        chiudi.type = 'button';
        chiudi.className = 'chiudi';
        chiudi.setAttribute('aria-label', `Chiudi la nota ${numero}`);
        chiudi.onclick = () => muovi(false);
        corpo.prepend(chiudi);
        const taglio = document.createElement('div');
        taglio.className = 'taglio';
        taglio.append(corpo);
        nota.append(taglio);
        collega(corpo, livello + 1, `${numero}.`);
        nota.addEventListener('keydown', e => {
          if (e.key === 'Escape') { e.stopPropagation(); muovi(false); }
        });
        rif.setAttribute('aria-controls', nota.id);
        tieni.after(nota);
        for (const el of corpo.querySelectorAll('[data-gioco]'))
          import(`./gioco-${el.dataset.gioco}.js`).then(m => m.default(el));
      };
      const muovi = aprila => {
        if (!nota) crea();
        clearTimeout(attesa);
        rif.setAttribute('aria-expanded', aprila);
        if (aprila) {
          nota.hidden = false;
          nota.offsetHeight; // fa partire l'animazione da chiusa
          nota.classList.add('aperta');
          rif.classList.add('letta');
          lette.add(id);
          aggiornaConto();
        } else {
          nota.classList.remove('aperta');
          attesa = setTimeout(() => { nota.hidden = true; }, DURATA);
          // Chiudendo una nota lunga il rimando può essere finito fuori dallo schermo.
          if (rif.getBoundingClientRect().top < 0) rif.scrollIntoView({ block: 'center' });
          if (nota.contains(document.activeElement)) rif.focus({ preventScroll: true });
        }
      };
      rif.onclick = () => muovi(rif.getAttribute('aria-expanded') !== 'true');
      apri.set(id, () => { muovi(true); return rif; });
    });
  };

  collega(radice, 0, '');
  aggiornaConto();

  // gildo.xyz/articolo/#fn:nome apre quella nota, anche se è dentro un'altra.
  const daIndirizzo = () => {
    let id = decodeURIComponent(location.hash.slice(1));
    if (!testi.has(id)) return;
    const strada = [];
    for (; id; id = madre.get(id)) strada.unshift(id);
    let rif;
    for (const passo of strada) rif = apri.get(passo)?.();
    rif?.scrollIntoView({ block: 'center' });
  };
  addEventListener('hashchange', daIndirizzo);
  daIndirizzo();
}
