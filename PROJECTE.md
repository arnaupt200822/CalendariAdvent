# PROJECTE · Calendari d'advent “El nostre Nadal”

> Document de traspàs per continuar el projecte en una altra sessió sense perdre context.
> **És un document intern: no el publiquis amb la web.** Conté detalls tècnics i de seguretat.
> Última actualització: **22 de novembre de 2026**.

---

## 1. Resum

Web estàtica d'un calendari d'advent romàntic per a la núvia del propietari. Té 24 finestres, una per dia de l'1 al 24 de desembre de 2026, amb desbloqueig automàtic per data, progrés guardat al navegador i un mode de previsualització secret per provar-ho tot abans de publicar.

- **Tecnologia:** HTML + CSS + JavaScript purs. Sense build, sense frameworks, sense backend, sense serveis de pagament.
- **Idioma:** català.
- **Estat:** funcional i provat en navegador d'escriptori i amb emulació mòbil. Falta personalitzar el contingut real i fer les proves finals en dispositius.
- **Objectiu immediat:** substituir placeholders (nom, fotos, vídeos, textos) i publicar en un hosting estàtic gratuït.

---

## 2. Estat actual

### Funciona

- Portada amb títol, subtítol, garlanda de llums, neu, estrelles i progrés.
- Comptador dinàmic sota el calendari: dies que falten per a la primera finestra, quina s'obre avui o si el calendari ja és complet.
- 24 finestres amb dissenys diferents (color, forma, patró i ornament).
- Desbloqueig automàtic segons la data a `Europe/Madrid`.
- Finestres futures bloquejades amb candau, sacsejada i missatge de dies restants.
- Finestres obertes accessibles sempre i recordades amb `localStorage`.
- Finestra modal amb animació d'obertura 3D i contingut per blocs.
- 9 tipus de contingut: carta, foto, vídeo, cançó, val, regal, rasca, cartes i estrelles.
- Mode de previsualització amb clau secreta xifrada (SHA-256), navegació entre dies, accés al final i **reinici del progrés** amb confirmació.
- Navegació amb fletxes `←`/`→` en preview i gest de tancar el modal arrossegant cap avall al mòbil.
- Botó opcional de música de fons (apareix només si `ambientMusic` té una ruta).
- Missatge final amb confeti en obrir les 24 finestres.
- Lightbox per ampliar fotos.
- Disseny responsive: 3 columnes al mòbil, 4 a partir de 480 px i 6 a partir de 720 px, amb ajustos específics fins a 320 px.
- Respecta `prefers-reduced-motion` i atura la neu quan la pestanya no és visible.
- Accessibilitat bàsica: focus visible, `aria-label`, `aria-pressed`, `aria-live`, trampa de focus al modal, `Esc` per tancar.
- Metaetiquetes bàsiques per compartir l'enllaç (`description`, `theme-color`, Open Graph i Twitter Card).

### Pendent

- Personalitzar el contingut real (nom, textos, fotos, vídeos i enllaços).
- Acabar de polir alguns detalls visuals (llista a la secció 10).
- Provar en iPhone/Safari i Android reals.
- Publicar la web.

---

## 3. Estructura de fitxers

```
CalendariAdvent/
├── index.html                 → estructura de la pàgina i càrrega de scripts
├── README.md                  → guia d'ús i publicació per al propietari
├── PROJECTE.md                → aquest document de traspàs
├── css/
│   ├── base.css               → variables, reset, fons, portada, progrés, toast, preview, lightbox
│   ├── calendar.css           → graella, finestres, 24 variants, partícules i confeti
│   └── modal.css              → modal i estils de tots els blocs de contingut
├── js/
│   ├── config.js              → configuració general (nom, títol, any, hash de preview, final)
│   ├── app.js                 → tota la lògica: dates, estat, render, interaccions, efectes
│   └── snow.js                → neu animada en canvas
├── content/
│   ├── dia-01.js              → contingut del dia 1
│   ├── …
│   └── dia-24.js              → contingut del dia 24
├── tools/
│   └── genera-clau.html       → eina local per generar el hash SHA-256 d'una clau nova
└── assets/
    ├── images/                → fotos reals + favicon.svg + LLEGIU-ME.txt
    ├── videos/                → vídeos + LLEGIU-ME.txt
    └── audio/                 → àudios + LLEGIU-ME.txt
```

No hi ha cap dependència instal·lada ni `package.json`. Els scripts de contingut es carreguen amb etiquetes `<script>` clàssiques perquè funcioni també amb `file://`.

---

## 4. Configuració i personalització

### `js/config.js`

| Camp | Funció |
|---|---|
| `herName` | Nom de la núvia. S'usa a la portada i als textos amb `{name}`. |
| `title` | Títol de la portada. L'última paraula es pinta en daurat i cursiva. |
| `subtitle` | Subtítol romàntic. |
| `year` | Any del calendari. Per defecte `2026`. |
| `timezone` | Zona horària per al canvi de dia. Per defecte `Europe/Madrid`. |
| `previewKeyHash` | Hash SHA-256 de la clau de previsualització. **No hi ha la clau en text pla.** |
| `ambientMusic` | Ruta opcional a un MP3. Si hi és, es mostra un botó flotant de música; si és buit, no apareix cap botó. |
| `finale` | Títol, text i signatura del missatge final. |

### `content/dia-XX.js`

Cada dia és un objecte:

```js
window.ADVENT_DAYS = window.ADVENT_DAYS || {};
window.ADVENT_DAYS[5] = {
  title: "Títol de la finestra",
  note: "Frase curta opcional sota el títol",
  blocks: [
    { type: "letter", title: "...", text: "...", signature: "..." }
  ]
};
```

Es poden combinar diversos blocs dins del mateix dia. L'ordre de l'array és l'ordre de la finestra.

### Tipus de bloc suportats

| `type` | Camps principals | Comportament |
|---|---|---|
| `letter` | `title`, `text`, `signature`, `ps` | Carta amb paper, cantonades daurades i capitular. |
| `photo` | `src`, `alt`, `caption` | Marc polaroid, cinta adhesiva i zoom en clicar. |
| `video` | `src`, `poster`, `caption` o `embed` | Vídeo local o iframe de YouTube. |
| `song` | `title`, `artist`, `note`, `url`, `urlLabel`, `audio` | Targeta amb vinil; enllaç extern i/o reproductor local. |
| `voucher` | `title`, `description`, `valid`, `code` | Val daurat amb segell “Reservat” interactiu. |
| `gift` | `hint`, `title`, `text`, `signature` | Caixa de regal que s'obre amb animació. |
| `scratch` | `hidden`, `hint`, `label` | Paper daurat que es ratlla amb canvas. |
| `flip` | `hint`, `cards[{label,message}]`, `resultLabel` | Tria una de tres cartes. |
| `stars` | `stars[{label,text}]`, `placeholder`, `complete` | Estrelles que s'encenen amb missatges. |

### Mitjans

- Fotos: `assets/images/dia-02.jpg`, `dia-06.jpg`, `dia-12.jpg`, `dia-17.jpg`, `dia-24.jpg`.
- Vídeos: `assets/videos/dia-09.mp4`, `dia-19.mp4`.
- Si un fitxer no existeix, es mostra un marc bonic amb la ruta on hauria d'anar. **No es trenca res.**

---

## 5. Mode de previsualització i seguretat

- URL: `index.html?preview=LA_TEVA_CLAU`.
- La clau actual **no es documenta aquí a propòsit**, per si aquest fitxer s'acaba penjant per error. Si no la recordes, genera'n una de nova amb `tools/genera-clau.html`.
- A `js/config.js` només es desa el hash SHA-256:
  `7d83cb186235911ca3d94a343a984fd7dc53a263e7b32fe7a84e9585150db058`.
- En validar-la, es guarda un flag a `sessionStorage` (`advent-2026-preview`) i s'elimina el paràmetre de la URL amb `history.replaceState`.
- En tancar la pestanya, el mode desapareix.
- Des de la barra inferior es pot sortir del mode o saltar al missatge final.
- En mode preview **no es marquen les finestres com a obertes**: el progrés real no es contamina.
- Per canviar la clau: obrir `tools/genera-clau.html`, escriure la clau nova, copiar el hash i enganxar-lo a `previewKeyHash`.
- **Limitació honesta:** és una web estàtica. El hash no revela la clau, però un expert podria inspeccionar el codi. És una protecció “amagada”, no seguretat criptogràfica forta.

---

## 6. Decisions de disseny

### Paleta

- Vi profund: `#2e0a12`, `#3f0e1a`, `#521424`, `#6b1c30`, `#832540`.
- Rosa pàl·lid: `#fff3f4`, `#fbe6e9`, `#f3d2d8`, `#e7b4bf`.
- Crema: `#fffbf3`, `#fff5e7`, `#f6e7d3`, `#ead5b8`.
- Daurat: `#f7e7be`, `#efd59a`, `#ddb86f`, `#c79f55`, `#a8813c`.
- Tinta: `#3b1420`, `#6a3a44`.

### Tipografia

- **Cormorant Garamond** per a títols, cartes i textos llargs.
- **Jost** per a interfície, etiquetes i botons.
- **Great Vibes** per a signatures i subtítols manuscrits.
- Carregades des de Google Fonts (gratuït). Hi ha fallback a Georgia/system si no hi ha internet.

### Finestres

- 24 variants CSS (`door--v1` … `door--v24`) amb combinacions de:
  - forma (arc, cercle, oval, quadrat arrodonit, squircle),
  - fons (vi, rosa, crema, daurat, pruna),
  - patró (punts, ratlles, quadrícula, estels, neu, raigs),
  - marc i ornament (12 icones SVG en línia).
- El dia 24 té una variant daurada especial amb glow animat.
- Les finestres disponibles tenen una brillantor que les recorre suaument.
- Les bloquejades es desaturen i mostren candau; en clicar sacsegen i surt un toast.

### Modal

- Al mòbil: full inferior (`bottom sheet`) amb cantonades superiors arrodonides i `safe-area-inset`.
- A escriptori: targeta centrada de fins a 620 px.
- Fons crema amb text vi, no fosc, perquè les cartes llargues es llegeixin bé.
- Barra superior sticky amb el número de dia i el botó de tancar.
- Número fantasma gran darrere del títol.

### Efectes

- Neu en canvas amb flocs blancs i daurats, densitat adaptativa i `devicePixelRatio`.
- Estrelles de fons generades per JS amb parpelleig.
- Garlanda SVG amb bombetes animades.
- Partícules en obrir una finestra i en interactuar amb vals/regals.
- Confeti en completar les 24 finestres.
- Tot respecta `prefers-reduced-motion`.

---

## 7. Detalls tècnics importants

### Dates i desbloqueig

- `todayISO()` obté la data actual a `Europe/Madrid` amb `Intl.DateTimeFormat`.
- `dayISO(day)` retorna `2026-12-DD`.
- Una finestra s'obre si `todayISO() >= dayISO(day)`.
- Comparació de strings ISO (`YYYY-MM-DD`), sense problemes de mesos.
- `daysUntil(day)` calcula els dies restants per al missatge de bloqueig.
- Si la data del dispositiu és incorrecta, el desbloqueig també ho serà. No hi ha servidor.

### Persistència

- `localStorage` clau `advent-2026-opened`: array de dies oberts.
- `localStorage` clau `advent-2026-celebrated`: `"1"` si ja s'ha llançat el confeti final.
- `sessionStorage` clau `advent-2026-preview`: mode preview actiu.
- El progrés és per navegador/dispositiu; no se sincronitza entre mòbil i ordinador.

### Ordre de càrrega

1. `js/config.js`
2. `content/dia-01.js` … `content/dia-24.js`
3. `js/snow.js`
4. `js/app.js`

`app.js` s'inicialitza en `DOMContentLoaded` (o immediatament si el DOM ja està llest) i fa `await loadState()` abans de construir les finestres.

### Z-index

| Capa | z-index |
|---|---|
| Fons `.bg` | 0 |
| Contingut | 3 |
| Neu | 40 |
| Barra preview | 100 |
| Modal | 120 |
| Toast | 200 |
| Lightbox | 210 |

La barra de preview queda **per sota** del modal a propòsit, perquè no tapi les cartes.

### Funcions clau de `app.js`

- `loadState()` → llegeix progrés, flag de confeti i valida el hash de preview.
- `buildDoors()` / `refreshDoors()` → crea i actualitza les 24 finestres.
- `openDay(day)` → marca oberta (excepte preview), anima i obre el modal.
- `renderModal(day)` → capçalera + blocs + navegació preview.
- `renderBlock(block)` → switch pels 9 tipus.
- `bindBlocks()` → enllaça fotos, vídeos, àudio, vals, regals, rasca, cartes i estrelles.
- `initScratchCards()` → pinta el canvas daurat i gestiona el ratllat.
- `updateCountdown()` → escriu el missatge dinàmic de la propera finestra.
- `setupAmbientMusic()` → crea el botó de música si `ambientMusic` té ruta.
- `setupPreview()` → barra de preview, sortida, salt al final i reinici amb doble clic.
- `watchDateChanges()` → revisa la data cada minut i refresca les finestres si canvia el dia.
- `sparkleBurst()` / `celebrate()` / `toast()` → efectes i missatges.

### Correccions ja aplicades

- `[hidden] { display: none !important; }` a `base.css` — imprescindible perquè el modal, el lightbox i la barra de preview no es mostrin en carregar.
- El bloc `flip` necessita l'atribut `data-flip` a la `<section>` perquè `bindBlocks()` hi enllaci els esdeveniments.
- El fons del `body` **no** fa servir `background-attachment: fixed` (provocava problemes en captures llargues i pot ser problemàtic a iOS). Els resplendors són a `.bg`, que és `position: fixed`.
- La barra de preview té z-index 100 i un layout propi al mòbil (text a dalt, botons a baix).
- Quan el preview és actiu, `body.has-preview` reserva espai inferior perquè la barra no tapi l'última fila ni el missatge final.
- A 400 px o menys, l'etiqueta de progrés pot fer dues línies i la píndola es fa més quadrada; a 320 px ja no es trunca.
- El revers de les cartes girades té marc doble, ombra i un petit estel per donar-li presència.
- El subtítol fa servir `text-wrap: balance` per evitar línies òrfenes.
- El toast de canvi de dia només apareix si la data nova cau entre l'1 i el 24 de desembre.

---

## 8. Proves realitzades

### Sintaxi

Tots els fitxers JS passen `node --check`:

- `js/app.js`, `js/config.js`, `js/snow.js`
- `content/dia-01.js` … `dia-24.js`

### Navegador (Chrome headless + DevTools Protocol)

Provat amb emulació mòbil real (`390 × 844`, deviceScaleFactor 2) i escriptori (`1280 × 900`):

| Prova | Resultat |
|---|---|
| Mode normal (sense clau) | 0 finestres desbloquejades, 24 bloquejades, sense barra preview, final amagat. |
| Clic en finestra bloquejada | No obre modal; toast amb dies restants; sacsejada. |
| Clau incorrecta | 0 finestres desbloquejades. |
| Clau correcta | 24 finestres desbloquejades, barra preview visible, final visible. |
| Obertura dia 2 | Modal obert, 2 blocs, fallback de foto visible. |
| Dia 4 · val | Segell “Reservat” i text “Val guardat ♥” en clicar. |
| Dia 5 · rasca | Canvas inicialitzat (698×436 px) i revelat correctament. |
| Dia 8 · estrelles | 5/5 enceses i missatge final. |
| Dia 11 · regal | Caixa oberta, revelat visible. |
| Dia 13 · cartes | 1 carta girada, resultat visible amb el missatge. |
| Dia 24 | 3 blocs, modal correcte. |
| Navegació preview | “Següent” passa al dia 2 i actualitza kicker. |
| Sortir de preview | Torna a 0 desbloquejades i amaga el final. |
| Desbordament horitzontal | `scrollWidth` igual a l'amplada en 320, 360, 390, 768 i 1280 px. |
| Errors de consola | Cap error JS. Només 404 esperats de fotos que encara no existeixen. |

### Segona ronda (millores de poliment)

| Prova | Resultat |
|---|---|
| Les 24 finestres obertes en preview | Totes obren el modal, totes tenen títol, blocs i contingut; cap falla. |
| Alçades dels modals | Entre 448 i 1424 px de contingut; el scroll intern funciona. |
| Cartes girades | 1 carta girada, resultat visible i ombra interior al revers. |
| Reiniciar progrés | Primer clic demana confirmació (“Segur?”), segon clic buida el progrés i mostra toast. |
| Comptador | “La primera finestra s'obre d'aquí a 9 dies” el 22/11/2026. |
| Amplades 320/360/768/1280 | 3 columnes a mòbil, 6 a partir de 768; sense desbordament. |
| Etiqueta de progrés a 320 px | Ja no es trunca; una línia amb la mida reduïda. |
| Espai de la barra de preview | `body` reserva 110 px; el footer queda 12 px per sobre de la barra al final del scroll. |
| Botó de música | Apareix quan `ambientMusic` té ruta i desapareix si no n'hi ha. |
| Fletxes en preview | `→` passa del dia 5 al 6, `←` torna al 5; amb el modal tancat o en mode normal no fan res. |
| Gest de tancar | Arrossegar cap avall amb el contingut a dalt tanca el modal; amb scroll previ no el tanca. |
| Auditoria del DOM | 24 dies carregats (1–24), 9 tipus de bloc presents, cap ID duplicat, `lang="ca"` i viewport correcte. |
| Moviment reduït | Neu desactivada i contingut complet. |
| Mode normal | 0 desbloquejades, 24 bloquejades, sense barra i final amagat. |

S'han revisat visualment captures de: portada mòbil (390 i 320), portada escriptori, modal del dia 1, cartes girades, final amb barra de preview i peu de pàgina. El disseny es veu correcte.

> Els scripts de prova CDP eren a `C:\Users\User\AppData\Local\Temp\opencode\` i no formen part del projecte. Si cal, es poden tornar a crear.

---

## 9. Com continuar en una nova sessió

1. Llegir aquest fitxer i `js/config.js`.
2. Obrir `index.html` directament o amb:
   ```bash
   python -m http.server 8080
   ```
3. Provar amb:
   ```
   http://localhost:8080/?preview=LA_TEVA_CLAU
   ```
4. Per canviar textos: editar `content/dia-XX.js`.
5. Per canviar l'aspecte general: `css/base.css` i `css/calendar.css`.
6. Per canviar blocs o comportament: `js/app.js`.
7. Abans de publicar: canviar el nom, afegir mitjans, generar una clau nova i revisar el README.

---

## 10. Tasques pendents

### Prioritat alta (abans de publicar)

- [ ] **Personalitzar el contingut real**: nom a `config.js`, totes les cartes i textos dels 24 dies.
- [ ] **Afegir fotos reals** a `assets/images/` (dia-02, 06, 12, 17, 24) i ajustar rutes/peus de foto.
- [ ] **Afegir vídeos reals** a `assets/videos/` (dia-09, 19) o canviar-los per `embed` de YouTube.
- [ ] **Revisar els 24 dies** un per un en preview (n'hi ha 8 revisats visualment; la resta només per codi).
- [ ] **Canviar la clau de preview** amb `tools/genera-clau.html` i actualitzar `previewKeyHash`.
- [ ] **Provar en mòbil real** (iPhone/Safari i Android/Chrome): neu, canvas, modals, so, scroll.
- [ ] **Publicar** (Netlify Drop, GitHub Pages o Vercel) i provar l'URL pública.

### Prioritat mitjana (poliment)

- [ ] Afegir una imatge `og:image` real (1200×630 px) i la seva metaetiqueta; ara hi ha `og:title` i `og:description`, però no imatge.
- [ ] Comprimir les fotos i vídeos abans de publicar.
- [ ] Revisar contrasts i navegació amb teclat en tots els blocs.
- [ ] Revisar visualment els dies que encara no s'han mirat amb atenció (n'hi ha 8 revisats a fons; la resta s'han validat per estructura i contingut).

### Opcional

- [ ] Control de volum per a la música de fons.
- [ ] Més jocs interactius (memory, endevina la foto…).
- [ ] PWA per instal·lar-la al mòbil i veure-la sense internet.
- [ ] Animació de neu més elaborada o efecte de parallax.
- [ ] Comptador enrere amb hores i minuts per a la propera finestra.

---

## 11. Limitacions conegudes

- **Sense backend:** el progrés es guarda al navegador de cada dispositiu. Si ella obre la web al mòbil i després a l'ordinador, veurà progrés diferent.
- **Depèn del rellotge del dispositiu:** si el mòbil té la data mal posada, el desbloqueig falla.
- **Preview no és seguretat absoluta:** el hash amaga la clau, però el codi és públic.
- **Google Fonts:** si no hi ha internet, es fan servir fonts del sistema; el disseny aguanta, però perd part de l'encant.
- **Mitjans absents:** mostren un marc elegant amb la ruta, no un error lleig.
- **Els vídeos locals** han de ser MP4 compatibles amb iOS/Android; els molt grans fan la pàgina lenta.
- **Mode preview i progrés:** obrir dies en preview no compta com a progrés real (és intencionat).

---

## 12. Publicació recomanada

1. Comprimir fotos i vídeos.
2. Canviar nom, textos i clau.
3. Provar en local amb preview.
4. **No pujar** `PROJECTE.md`, `tools/` ni els fitxers `LLEGIU-ME.txt` si no es volen fer públics (no fan mal, però són informació interna).
5. Arrossegar la carpeta `CalendariAdvent` a [Netlify Drop](https://app.netlify.com/drop).
6. Obrir l'URL resultant al mòbil i comprovar:
   - que la portada carrega bé,
   - que les finestres futures estan bloquejades,
   - que el preview funciona amb la clau,
   - que les fotos i vídeos es veuen.
6. Enviar l'enllaç a la núvia el dia 1 de desembre (o abans, si es vol que el vegi bloquejat).

---

**Nota final:** el projecte ja és una experiència completa, no una plantilla de quadrats. El que queda és sobretot contingut personal i poliment final. ✦
