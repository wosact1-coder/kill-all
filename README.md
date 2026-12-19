# Kill All

Sparatutto verticale per smartphone, in HTML5. Gratis e offline dopo la prima apertura.

Link: https://wosact1-coder.github.io/kill-all/

- Partita a traguardo: 3 mondi (4 ondate + boss) e boss finale, circa 8-10 minuti
- Modalità infinita attivabile dalla schermata di scelta del soldato
- Record e impostazioni salvati sul telefono

## Pubblicazione su GitHub Pages

1. Carica tutti i file di questa cartella nella radice del repository (anche `.nojekyll` e la cartella `icons`).
2. Su GitHub apri **Settings → Pages**.
3. In **Build and deployment** scegli **Source: Deploy from a branch**, poi **Branch: main** e cartella **/(root)**, e premi **Save**.
4. Dopo 1-2 minuti il gioco è online su `https://wosact1-coder.github.io/kill-all/`.

## Installarlo sul telefono (Android)

1. Apri il link con Chrome.
2. Menu ⋮ → **Aggiungi a schermata Home** (o **Installa app**).
3. Si apre a schermo intero come un'app e funziona anche senza internet.

## Aggiornare il gioco

1. Sostituisci `index.html` con la nuova versione.
2. In `sw.js` cambia `silly-soldiers-v1` in `silly-soldiers-v2` (e così via a ogni aggiornamento).
3. Sul telefono chiudi e riapri il gioco con internet attivo: prende la versione nuova.

## File

| File | A cosa serve |
|---|---|
| `index.html` | il gioco completo |
| `manifest.webmanifest` | nome, icona e schermo intero quando è installato |
| `sw.js` | funzionamento offline |
| `icons/` | icone dell'app |
| `.nojekyll` | dice a GitHub Pages di pubblicare i file così come sono |
