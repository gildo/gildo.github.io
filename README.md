# gildo.xyz

Blog statico. Lo costruisce GitHub Pages a ogni push su `master`, senza altri passaggi.

## Scrivere un articolo

Crea `_posts/AAAA-MM-GG-titolo-breve.md`:

```markdown
---
title: Il titolo
premio: Facoltativo. Compare a chi ha premuto tutte le note.
---
Una frase con una nota.[^nome] Il testo continua.

[^nome]: Il testo della nota, che può contenerne un'altra.[^altra]

    I paragrafi successivi della stessa nota vanno rientrati di quattro spazi.

[^altra]: Il testo della nota interna.
```

I numeri li mette la pagina: `[1]`, `[1.1]`, `[1.1.1]`. Il link diretto a una nota è `/titolo-breve/#fn:nome`.

Dentro una nota può andare HTML, rientrato di quattro spazi:

- gioco: `<div data-gioco="libero" data-nomi="nome:libero altro:preso"></div>`. Un gioco nuovo è un file `assets/gioco-NOME.js` che esporta una funzione che riceve quel `div`.
- immagine o GIF: `<img class="gif" src="/assets/img/NOME.gif" alt="…">`
- tre riquadri: `<div class="trittico">` con tre `<div>`
- testo diverso su telefono e computer: `<div class="sul-telefono">` e `<div class="sul-computer">`

## Vederlo in locale

`bundle install`, poi `bundle exec jekyll serve`.

Il carattere è [Recursive](https://github.com/arrowtype/recursive), licenza OFL.
