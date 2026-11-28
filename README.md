# El nostre Nadal · Calendari d'advent

Un calendari d'advent romàntic, fet amb HTML, CSS i JavaScript pur. Sense serveis de pagament, sense base de dades i sense instal·lar res: s'obre directament al navegador i es pot publicar en qualsevol hosting estàtic gratuït.

---

## 1. Com veure'l ara mateix

Fes doble clic a `index.html`.

> Si el navegador posa alguna pega amb els fitxers locals, obre una terminal a la carpeta del projecte i executa:
>
> ```bash
> python -m http.server 8080
> ```
>
> Després entra a `http://localhost:8080`.

---

## 2. Mode de previsualització (secret)

El calendari real s'obre dia a dia. Per provar les 24 finestres abans de publicar:

```
index.html?preview=LA_TEVA_CLAU
```

- La clau es defineix a `js/config.js` (no la mateixa que apareix aquí).
- **Canvia-la abans de publicar** i no la comparteixis amb ella.
- El mode queda actiu mentre la pestanya estigui oberta. En tancar-la, desapareix.
- Des de la barra inferior pots saltar al final, reiniciar el progrés guardat o sortir del mode.
- Amb una finestra oberta, les fletxes `←` i `→` del teclat canvien de dia (només en mode de previsualització).
- Al mòbil, pots arrossegar el full del modal cap avall per tancar-lo quan el contingut és a dalt de tot.
- A `js/config.js` es desa només un resum xifrat (hash) de la clau, no la clau en text pla.
- Per generar el hash d'una clau nova, obre `tools/genera-clau.html` al navegador.

> Nota honesta: com que és una web estàtica, això és una protecció “amagada”, no una seguretat absoluta. Un expert podria inspeccionar el codi, però la clau no hi és i ningú no hi arribarà per casualitat.

---

## 3. Què has de personalitzar

### a) La configuració general

Fitxer: `js/config.js`

- `herName`: el nom de la teva nòvia.
- `title` i `subtitle`: títol i subtítol de la portada.
- `year`: l'any del calendari (per defecte 2026).
- `previewKeyHash`: el resum SHA-256 de la clau del mode de previsualització (no la clau en text pla).
- `ambientMusic`: ruta opcional a un MP3 de `assets/audio/`. Si hi és, apareix un botó de música a la cantonada superior dreta. Si ho deixes buit, el botó no es mostra.
- `finale`: el missatge que apareix quan s'obren les 24 finestres.

### b) El contingut de cada dia

Fitxer: `content/dia-01.js` … `content/dia-24.js`

Cada dia és un objecte amb aquesta forma:

```js
window.ADVENT_DAYS[5] = {
  title: "Títol de la finestra",
  note: "Una frase curta sota el títol (opcional)",
  blocks: [
    { type: "letter", title: "...", text: "...", signature: "..." }
  ]
};
```

Pots combinar tants blocs com vulguis dins d'un dia. Els tipus disponibles són:

| Tipus | Per a què serveix |
|---|---|
| `letter` | Cartes i textos llargs. |
| `photo` | Fotografies amb marc polaroid. |
| `video` | Vídeo local o incrustat de YouTube. |
| `song` | Cançó amb enllaç i/o àudio local. |
| `voucher` | Vals per fer activitats junts. |
| `gift` | Regal amb caixa animada que s'obre. |
| `scratch` | Paper daurat que es ratlla amb el dit. |
| `flip` | Tria una carta entre tres. |
| `stars` | Estrelles que s'encenen amb missatges. |

### c) Fotos, vídeos i àudio

- `assets/images/`: fotos (`dia-02.jpg`, `dia-06.jpg`, etc.).
- `assets/videos/`: vídeos (`dia-09.mp4`, `dia-19.mp4`).
- `assets/audio/`: música de fons o notes de veu.
  Per activar la música de fons, desa un fitxer (per exemple `nadala.mp3`) en aquesta carpeta i escriu la ruta a `ambientMusic` de `js/config.js`:
  ```js
  ambientMusic: "assets/audio/nadala.mp3",
  ```
  El navegador només la reproduirà quan ella premi el botó de música: és una limitació dels navegadors mòbils, no un error.

Cada carpeta té un `LLEGIU-ME.txt` amb consells de mida i format. Si un fitxer no existeix, la web mostra un marc bonic amb la ruta on hauria d'anar: no es trenca res.

---

## 4. Com funciona el desbloqueig

- La finestra 1 s'obre l'**1 de desembre de 2026 a les 00:00**.
- La finestra 24, el **24 de desembre**.
- Es calcula amb la zona horària `Europe/Madrid` (configurable).
- Les finestres obertes es guarden al `localStorage` del navegador i continuen disponibles.
- El progrés es veu a la barra de la portada.
- En obrir les 24, apareix la secció final amb confeti.

---

## 5. Estructura del projecte

```
CalendariAdvent/
├── index.html
├── css/
│   ├── base.css        → variables, fons, portada, progrés
│   ├── calendar.css    → graella i les 24 variants de finestra
│   └── modal.css       → finestra oberta i tots els blocs
├── js/
│   ├── config.js       → configuració general  ← EDITA AQUÍ
│   ├── app.js          → lògica, dates, modal, interaccions
│   └── snow.js         → neu animada
├── content/
│   ├── dia-01.js       → contingut del dia 1  ← EDITA AQUÍ
│   └── … dia-24.js
└── assets/
    ├── images/         → fotos i favicon
    ├── videos/         → vídeos
    └── audio/          → música
```

---

## 6. Publicar-la gratis

Opcions senzilles, totes gratuïtes:

1. **Netlify Drop** – obre [app.netlify.com/drop](https://app.netlify.com/drop) i arrossega la carpeta `CalendariAdvent`. Et dona una adreça `https://…netlify.app` a l'instant.
2. **GitHub Pages** – puja el projecte a un repositori i activa Pages a *Settings → Pages*.
3. **Vercel** – importa el repositori o arrossega la carpeta.

No cal compilar res: és HTML, CSS i JavaScript.

---

## 7. Consells finals

- Prova-ho al mòbil amb el mode de previsualització abans de publicar.
- Comprimeix les fotos (per exemple amb [squoosh.app](https://squoosh.app)) perquè carreguin ràpid.
- Si canvia el nom o una data, revisa `js/config.js`.
- Les tipografies venen de Google Fonts (gratuït). Si vols que funcioni sense internet, canvia-les per fonts del sistema a `css/base.css`.

Fet amb amor. Bon Nadal. ✦
