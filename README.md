# AI Pin

Sito statico (GitHub Pages) del progetto AI pin: un ciottolo da 41 x 50 x 23 mm con schermo AMOLED tondo,
che sta in mano e in piedi sul tavolo, legge le notifiche del telefono per un assistente AI e ha un interruttore
fisico che toglie la corrente a microfono e fotocamera.

- `index.html`: il progetto, i requisiti, le scelte e i costi, con i render.
- `3d.html`: il modello 3D (three.js, in `lib/`), con i modi Pezzi, Sul tavolo e UI dritta.
- `lista.html`, `mappa.html`: cosa comprare e dove a Huaqiangbei (Shenzhen).
- `assemblaggio.html`, `firmware.html`: montaggio e software. `mercato.html`: la ricerca di mercato.
- `pin.js`: la geometria e i pezzi, unica fonte per 3D, sezioni e tabelle. `ui.css`, `ui.js`: grafica e navigazione comuni.
- `img/render-*.jpg`: render Blender (Cycles) della stessa geometria; ambienti e oggetti CC0 di Poly Haven, mano MakeHuman (CC0) via MPFB.
