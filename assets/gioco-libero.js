// Libero o preso? Uso: <div data-gioco="libero" data-nomi="nome:libero altro:preso"></div>
export default el => {
  const nomi = el.dataset.nomi.trim().split(/\s+/).map(v => v.split(':'));
  let giro, giuste;
  el.classList.add('gioco');
  el.innerHTML = '<p class="punti"></p><p class="nome"></p><div class="tasti"></div><p class="esito" aria-live="polite"></p>';
  const [punti, nome, tasti, esito] = el.children;
  const metti = (...voci) => tasti.replaceChildren(...voci.map(([testo, fai]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = testo; b.onclick = fai;
    return b;
  }));
  const chiedi = () => {
    punti.textContent = `${giro + 1} di ${nomi.length}`;
    nome.textContent = `${nomi[giro][0]}.com`;
    esito.textContent = '';
    metti(['Libero', () => rispondi('libero')], ['Preso', () => rispondi('preso')]);
  };
  const rispondi = scelta => {
    const vero = nomi[giro][1];
    if (scelta === vero) giuste++;
    esito.textContent = `${scelta === vero ? 'Giusto' : 'Sbagliato'}: è ${vero}.`;
    giro++;
    metti(giro < nomi.length ? ['Avanti', () => { chiedi(); tasti.firstChild.focus(); }] : ['Risultato', fine]);
    tasti.firstChild.focus();
  };
  const fine = () => {
    punti.textContent = 'Risultato';
    nome.textContent = `${giuste} su ${nomi.length}`;
    esito.textContent = '';
    metti(['Rigioca', () => { inizia(); tasti.firstChild.focus(); }]);
    tasti.firstChild.focus();
  };
  const inizia = () => { giro = giuste = 0; chiedi(); };
  inizia();
};
