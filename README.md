# Kill All

Sparatutto verticale per smartphone, in HTML5. Gratis e offline dopo la prima apertura.

Link: https://wosact1-coder.github.io/kill-all/

- Partita a traguardo: 3 mondi (4 ondate + boss) e boss finale, circa 8-10 minuti
- Modalità infinita attivabile dalla schermata di scelta del soldato
- Record, classifica con i nomi e impostazioni salvati sul telefono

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

1. Carica nella radice del repository tutti i file della nuova versione: `index.html`, `sw.js` e i `pack-*.js` nuovi.
2. `sw.js` deve avere un numero di versione nuovo (per esempio `kill-all-v26` diventa `kill-all-v27`) e l'elenco esatto dei `pack-*.js`.
3. Sul telefono chiudi e riapri il gioco con internet attivo: prende la versione nuova.

## File

| File | A cosa serve |
|---|---|
| `index.html` | il codice del gioco |
| `pack-1...4-*.js` | tutte le immagini del gioco, servono tutti e quattro |
| `manifest.webmanifest` | nome, icona e schermo intero quando è installato |
| `sw.js` | funzionamento offline |
| `icons/` | icone dell'app |
| `.nojekyll` | dice a GitHub Pages di pubblicare i file così come sono |
