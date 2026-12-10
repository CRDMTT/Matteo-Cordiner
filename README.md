# Matteo Cordiner — Videomaker

Portfolio statico realizzato con HTML, CSS e JavaScript. Non richiede build o dipendenze.

## File principali

- `index.html`: contenuti e struttura della pagina.
- `style.css`: layout responsive e stile.
- `script.js`: menu, filtri portfolio, player Vimeo custom e link contatti.
- `config.js`: recapiti, video e URL Vimeo del video hero.
- `.nojekyll`: evita l'elaborazione Jekyll da parte di GitHub Pages.
- `media/hero.mp4`: percorso previsto per il video di sfondo (da aggiungere).

## Aggiornare i video

Modifica `VIDEOS` in `config.js`. Per ciascun video inserisci l'ID Vimeo, la categoria (`motorsport`, `matrimoni` o `brand`) e il titolo da mostrare. Per i video non in elenco, inserisci anche l'hash Vimeo.

Il progetto attualmente configurato è "RALLY DI ROMA - HIGHLIGHTS_2". Le miniature vengono caricate da Vimeo; al clic si apre il player con controlli custom, senza i controlli Vimeo.

Il video indicato in `SITE.heroVideo` viene riprodotto nell'hero come video di sfondo, in loop, senza audio e senza controlli. L'iframe non è interattivo. Puoi usare anche un percorso a un file video locale.

## Pubblicazione con GitHub Pages

La pagina di ingresso è `index.html` nella cartella principale. Quando Pages è disponibile, seleziona nelle impostazioni della repository **Settings → Pages → Deploy from a branch**, poi `main` e `/ (root)`.

La repository è pubblica e GitHub Pages pubblica il sito da `main` / root. L'indirizzo attuale è https://crdmtt.github.io/Matteo-Cordiner/. Anche il codice sorgente è visibile a tutti.

## Dominio personalizzato

Quando hai scelto il dominio:

1. Inseriscilo in **Settings → Pages → Custom domain**.
2. Configura i record DNS indicati da GitHub presso il gestore del dominio.
3. Dopo la verifica DNS, abilita **Enforce HTTPS**.

Non aggiungere un file `CNAME` finché il dominio non è stato scelto.
