/* =========================================================
   Calendari d'advent · lògica principal
   ---------------------------------------------------------
   - Desbloqueja cada dia segons la data (zona horària)
   - Recorda les finestres obertes a localStorage
   - Mode de previsualització amb clau secreta
   - Construeix la finestra modal i les seves interaccions
   ========================================================= */

(() => {
  "use strict";

  const CFG = window.ADVENT_CONFIG || {};
  const TOTAL = 24;
  const YEAR = Number(CFG.year) || 2026;
  const TIMEZONE = CFG.timezone || "Europe/Madrid";
  const STORE = `advent-${YEAR}`;

  /* -------------------------------------------------------
     ACCÉS: pantalla de contrasenya abans del calendari
     ------------------------------------------------------- */
  const ACCESS_PASSWORD = "Elmeuregal";
  const ACCESS_SESSION_KEY = `${STORE}-access`;

  /* Icones SVG en línia (hereten el color del text) */
  const ICONS = {
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.4l2.6 6.2 6.7.6-5.1 4.4 1.5 6.6L12 17.9l-5.7 3.3 1.5-6.6L2.7 10.2l6.7-.6L12 3.4z"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-8.2-5.3-8.2-11.2A4.7 4.7 0 0 1 12 6.5a4.7 4.7 0 0 1 8.2 3.3C20.2 15.7 12 21 12 21z"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2a5.2 5.2 0 0 0-5.2 5.2v4.1L5 15.6h14l-1.8-3.1V8.4A5.2 5.2 0 0 0 12 3.2z"/><path d="M9.4 18.4a2.7 2.7 0 0 0 5.2 0"/></svg>`,
    snow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M12 2.8v18.4M3.9 7.4l16.2 9.2M20.1 7.4L3.9 16.6"/><path d="M12 6.4l-2-2M12 6.4l2-2M12 17.6l-2 2M12 17.6l2 2M6.9 9.4l-2.6-.7M6.9 9.4l-.7-2.6M17.1 14.6l2.6.7M17.1 14.6l.7 2.6M17.1 9.4l2.6-.7M17.1 9.4l.7-2.6M6.9 14.6l-2.6.7M6.9 14.6l-.7 2.6"/></svg>`,
    candle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11h6v9H9z"/><path d="M12 11V8.6"/><path d="M12 2.8c1.6 1.7 2.1 2.8 2.1 3.8A2.1 2.1 0 0 1 12 8.6a2.1 2.1 0 0 1-2.1-2c0-1 .5-2.1 2.1-3.8z"/></svg>`,
    gift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="M3.8 8.4h16.4v3.2H3.8zM5.2 11.6h13.6v8.6H5.2zM12 8.4v11.8"/><path d="M12 8.4C10.4 5.6 9.1 4.3 7.6 4.3a2 2 0 0 0 0 4.1H12zM12 8.4c1.6-2.8 2.9-4.1 4.4-4.1a2 2 0 0 1 0 4.1H12z"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.6A8.6 8.6 0 0 1 9.4 4a8.6 8.6 0 1 0 10.6 10.6z"/></svg>`,
    holly: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="M12 13.2c-2.8-4-6.6-3.7-7.7-1.3-.8 1.8 1 3.7 3.1 3.6-2.1 1-2.1 3.4-.2 4 1.8.6 3.6-1 4.8-3.3z"/><path d="M12 13.2c2.8-4 6.6-3.7 7.7-1.3.8 1.8-1 3.7-3.1 3.6 2.1 1 2.1 3.4.2 4-1.8.6-3.6-1-4.8-3.3z"/><circle cx="12" cy="14.6" r="1.5"/><circle cx="9.3" cy="16.4" r="1.2"/><circle cx="14.7" cy="16.4" r="1.2"/></svg>`,
    bauble: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M12 3.4v2.2"/><circle cx="12" cy="13" r="7.2"/><path d="M9.2 9.8a4.6 4.6 0 0 1 3-1.9"/></svg>`,
    ribbon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9.2c-1.4-2.5-3-3.9-4.7-3.9a2.5 2.5 0 0 0 0 5H12zM12 9.2c1.4-2.5 3-3.9 4.7-3.9a2.5 2.5 0 0 1 0 5H12z"/><path d="M12 9.2v3.2"/><path d="M8.2 20.4l3.8-8 3.8 8"/><path d="M8.2 20.4h7.6"/></svg>`,
    key: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="4.2"/><path d="M11.1 11.1L20 20M17 17l2-2M14 14l2-2"/></svg>`,
    envelope: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><rect x="3.4" y="5.6" width="17.2" height="12.8" rx="1.4"/><path d="M4 6.4l8 6.4 8-6.4"/></svg>`,
    music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6.5l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.4l10 6.6-10 6.6z"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><rect x="5.2" y="10.2" width="13.6" height="9.6" rx="2"/><path d="M8.4 10.2V7.6a3.6 3.6 0 0 1 7.2 0v2.6"/></svg>`
  };

  const ORNAMENTS = [
    "star", "heart", "bell", "snow", "candle", "gift", "moon", "holly",
    "bauble", "ribbon", "key", "envelope", "star", "snow", "heart", "bell",
    "candle", "moon", "holly", "gift", "bauble", "star", "ribbon", "key"
  ];

  const state = {
    opened: [],
    preview: false,
    activeDay: null,
    lastFocus: null,
    celebrated: false
  };

  const el = {};

  /* ---------- Utilitats ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, "0");

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));
  }

  function withName(text) {
    return String(text == null ? "" : text).replace(/\{name\}/g, CFG.herName || "");
  }

  function paragraphs(text) {
    return String(text == null ? "" : text)
      .split(/\n{2,}/)
      .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
      .join("");
  }

  /* ---------- Dates ---------- */
  function todayISO() {
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).formatToParts(new Date());
      const get = (type) => (parts.find((p) => p.type === type) || {}).value;
      return `${get("year")}-${get("month")}-${get("day")}`;
    } catch (err) {
      return new Date().toISOString().slice(0, 10);
    }
  }

  const dayISO = (day) => `${YEAR}-12-${pad(day)}`;
  const isUnlocked = (day) => state.preview || todayISO() >= dayISO(day);

  function daysUntil(day) {
    const now = todayISO().split("-").map(Number);
    const target = [YEAR, 12, day];
    const diff = Date.UTC(target[0], target[1] - 1, target[2]) - Date.UTC(now[0], now[1] - 1, now[2]);
    return Math.max(0, Math.round(diff / 86400000));
  }

  function dateLabel(day) {
    try {
      return new Intl.DateTimeFormat("ca-ES", {
        day: "numeric",
        month: "long",
        timeZone: "UTC"
      }).format(new Date(Date.UTC(YEAR, 11, day)));
    } catch (err) {
      return `${day} de desembre`;
    }
  }

  function updateCountdown() {
    const node = $("#countdown");
    if (!node) return;
    const today = todayISO();
    const start = `${YEAR}-12-01`;
    const end = `${YEAR}-12-24`;

    if (today < start) {
      const left = daysUntil(1);
      node.textContent = left <= 1
        ? "La primera finestra s'obre demà a mitjanit"
        : `La primera finestra s'obre d'aquí a ${left} dies`;
    } else if (today <= end) {
      const day = Number(today.slice(8, 10));
      if (day === 1) node.textContent = "Avui s'obre la primera finestra";
      else if (day === 24) node.textContent = "Avui s'obre l'última finestra · Bon Nadal";
      else node.textContent = `Avui s'obre la finestra ${day} · en queden ${24 - day}`;
    } else {
      node.textContent = "El calendari ja és complet";
    }
  }

  /* ---------- Contingut ---------- */
  function getDay(day) {
    const all = window.ADVENT_DAYS || {};
    const custom = all[day];
    const fallback = {
      title: "Una sorpresa per a tu",
      blocks: [{
        type: "letter",
        title: "Aquesta finestra s'està preparant",
        text: "Encara hi estic treballant. Torna-hi d'aquí a una estona."
      }]
    };
    const data = Object.assign({}, fallback, custom || {});
    data.blocks = Array.isArray(data.blocks) && data.blocks.length ? data.blocks : fallback.blocks;
    return data;
  }

  /* ---------- Estat ---------- */
  async function sha256(text) {
    if (!(window.crypto && window.crypto.subtle)) return null;
    try {
      const data = new TextEncoder().encode(text);
      const buffer = await window.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(buffer))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
    } catch (err) {
      return null;
    }
  }

  async function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(`${STORE}-opened`) || "[]");
      state.opened = Array.isArray(saved)
        ? [...new Set(saved.map(Number).filter((n) => n >= 1 && n <= TOTAL))]
        : [];
    } catch (err) {
      state.opened = [];
    }

    try {
      state.celebrated = localStorage.getItem(`${STORE}-celebrated`) === "1";
    } catch (err) {
      state.celebrated = false;
    }

    try {
      const url = new URL(window.location.href);
      const key = url.searchParams.get("preview");
      if (key && CFG.previewKeyHash) {
        const hash = await sha256(key);
        if (hash && hash === String(CFG.previewKeyHash).toLowerCase()) {
          sessionStorage.setItem(`${STORE}-preview`, "1");
          url.searchParams.delete("preview");
          const clean = url.pathname + (url.searchParams.toString() ? `?${url.searchParams}` : "") + url.hash;
          try { history.replaceState(null, "", clean); } catch (err) { /* file:// */ }
        }
      }
      state.preview = sessionStorage.getItem(`${STORE}-preview`) === "1";
    } catch (err) {
      state.preview = false;
    }
  }

  function saveOpened() {
    try {
      localStorage.setItem(`${STORE}-opened`, JSON.stringify([...state.opened].sort((a, b) => a - b)));
    } catch (err) { /* mode privat */ }
  }

  function markOpened(day) {
    if (!state.opened.includes(day)) {
      state.opened.push(day);
      saveOpened();
    }
  }

  /* ---------- Portada ---------- */
  function applyCopy() {
    const name = CFG.herName || "tu";
    $("#heroName").textContent = name;

    const title = (CFG.title || "El nostre Nadal").trim();
    const words = title.split(/\s+/);
    const last = words.pop() || "";
    $("#heroTitle").innerHTML = `${esc(words.join(" "))} <em>${esc(last)}</em>`;
    $("#heroSubtitle").textContent = CFG.subtitle || "";
    $("#footerYear").textContent = YEAR;
    document.title = `${title} · Calendari d'advent`;

    const finale = CFG.finale || {};
    $("#finaleTitle").textContent = withName(finale.title || "Bon Nadal, {name}");
    $("#finaleText").innerHTML = paragraphs(withName(finale.text || ""));
    $("#finaleSign").textContent = withName(finale.signature || "");
  }

  function createStars() {
    const layer = $("#bgStars");
    if (!layer) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 48; i += 1) {
      const star = document.createElement("span");
      const size = Math.random() * 2.4 + 1;
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.setProperty("--size", `${size.toFixed(1)}px`);
      star.style.setProperty("--dur", `${(Math.random() * 5 + 3).toFixed(1)}s`);
      star.style.setProperty("--delay", `${(Math.random() * 6).toFixed(1)}s`);
      frag.appendChild(star);
    }
    layer.appendChild(frag);
  }

  /* ---------- Finestres ---------- */
  function buildDoors() {
    const grid = $("#doors");
    const frag = document.createDocumentFragment();

    for (let day = 1; day <= TOTAL; day += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `door door--v${day}`;
      button.dataset.day = String(day);
      button.style.setProperty("--i", String(day - 1));
      button.innerHTML = `
        <span class="door__inner">
          <span class="door__pattern" aria-hidden="true"></span>
          <span class="door__frame" aria-hidden="true"></span>
          <span class="door__orn" aria-hidden="true">${ICONS[ORNAMENTS[day - 1]] || ICONS.star}</span>
          <span class="door__num" aria-hidden="true">${pad(day)}</span>
          <span class="door__badge" aria-hidden="true"></span>
        </span>`;
      frag.appendChild(button);
    }

    grid.appendChild(frag);
  }

  function refreshDoors() {
    $$(".door").forEach((button) => {
      const day = Number(button.dataset.day);
      const unlocked = isUnlocked(day);
      const opened = state.opened.includes(day);
      button.classList.toggle("is-unlocked", unlocked);
      button.classList.toggle("is-locked", !unlocked);
      button.classList.toggle("is-opened", opened);
      button.setAttribute("aria-disabled", String(!unlocked));
      button.setAttribute(
        "aria-label",
        `Finestra ${day}. ${getDay(day).title}${opened ? " · ja oberta" : !unlocked ? " · bloquejada" : ""}`
      );
      const badge = $(".door__badge", button);
      badge.innerHTML = opened ? ICONS.heart : !unlocked ? ICONS.lock : "";
    });

    updateProgress();
  }

  function updateProgress() {
    const count = state.opened.length;
    const bar = $("#progressBar");
    const label = $("#progressLabel");
    const countEl = $("#progressCount");
    if (bar) bar.style.width = `${(count / TOTAL) * 100}%`;
    if (countEl) countEl.textContent = `${count} / ${TOTAL}`;
    if (label) {
      label.textContent = count === 0
        ? "Encara no has obert cap finestra"
        : count === TOTAL
          ? "Les vint-i-quatre finestres són obertes"
          : `${count} de 24 records descoberts`;
    }

    maybeShowFinale();

    if (count === TOTAL && !state.celebrated && !state.preview) {
      state.celebrated = true;
      try { localStorage.setItem(`${STORE}-celebrated`, "1"); } catch (err) { /* ignore */ }
      setTimeout(celebrate, 700);
    }
  }

  function maybeShowFinale() {
    const finale = $("#finale");
    if (!finale) return;
    const all = state.opened.length === TOTAL;
    finale.hidden = !(all || state.preview);
    const note = $("#finalePreviewNote");
    if (note) note.hidden = !state.preview;
  }

  function doorEl(day) {
    return $(`.door[data-day="${day}"]`);
  }

  function lockedFeedback(button, day) {
    button.classList.remove("is-shaking");
    void button.offsetWidth;
    button.classList.add("is-shaking");
    setTimeout(() => button.classList.remove("is-shaking"), 600);

    const left = daysUntil(day);
    let msg;
    if (left === 0) msg = "Aquesta finestra s'obre d'aquí a molt poques hores ✨";
    else if (left === 1) msg = "Encara falta un dia. Torna demà a mitjanit ✨";
    else msg = `Encara falten ${left} dies per obrir aquesta finestra ✨`;
    toast(msg);
  }

  /* ---------- Obrir una finestra ---------- */
  function openDay(day, options = {}) {
    const opts = Object.assign({ animate: true }, options);
    if (!isUnlocked(day)) {
      lockedFeedback(doorEl(day), day);
      return;
    }

    if (!state.preview) markOpened(day);
    refreshDoors();

    const button = doorEl(day);
    if (button && opts.animate) {
      button.classList.add("is-opening");
      sparkleBurst(button);
      setTimeout(() => button.classList.remove("is-opening"), 850);
    }

    const delay = opts.animate ? 300 : 0;
    setTimeout(() => {
      renderModal(day);
      showModal();
    }, delay);
  }

  function renderModal(day) {
    const data = getDay(day);
    state.activeDay = day;

    $("#modalKicker").textContent = `Finestra ${pad(day)} · ${dateLabel(day)}`;
    $("#modalTitle").textContent = data.title || "";
    $("#modalNote").textContent = data.note || "";
    $("#modalNote").hidden = !data.note;
    $("#modalGhost").textContent = pad(day);
    $("#modalBody").innerHTML = data.blocks.map((block) => renderBlock(block, day)).join("");
    $("#modalFootInfo").textContent = `Finestra ${day} de ${TOTAL}`;
    $("#previewNav").hidden = !state.preview;
    $("#prevDay").disabled = day <= 1;
    $("#nextDay").disabled = day >= TOTAL;

    $("#modalScroll").scrollTop = 0;
    bindBlocks();
  }

  function showModal() {
    state.lastFocus = document.activeElement;
    el.modal.hidden = false;
    document.body.classList.add("is-locked");
    requestAnimationFrame(() => {
      el.modal.classList.add("is-visible");
      setTimeout(() => {
        initScratchCards();
        el.closeBtn.focus({ preventScroll: true });
      }, 120);
    });
  }

  function closeModal() {
    if (!el.modal || el.modal.hidden) return;
    el.modal.classList.remove("is-visible");
    $$("video, audio", el.modal).forEach((media) => {
      try { media.pause(); } catch (err) { /* ignore */ }
    });
    document.body.classList.remove("is-locked");
    setTimeout(() => {
      el.modal.hidden = true;
      $("#modalBody").innerHTML = "";
      state.activeDay = null;
    }, 340);
    if (state.lastFocus && typeof state.lastFocus.focus === "function") {
      setTimeout(() => state.lastFocus.focus({ preventScroll: true }), 60);
    }
  }

  /* ---------- Blocs ---------- */
  function renderBlock(block) {
    switch (block.type) {
      case "photo": return renderPhoto(block);
      case "video": return renderVideo(block);
      case "song": return renderSong(block);
      case "voucher": return renderVoucher(block);
      case "gift": return renderGift(block);
      case "scratch": return renderScratch(block);
      case "flip": return renderFlip(block);
      case "stars": return renderStars(block);
      case "letter":
      default: return renderLetter(block);
    }
  }

  function renderLetter(b) {
    return `
      <article class="block letter">
        <span class="letter__corner letter__corner--tl" aria-hidden="true"></span>
        <span class="letter__corner letter__corner--tr" aria-hidden="true"></span>
        <span class="letter__corner letter__corner--bl" aria-hidden="true"></span>
        <span class="letter__corner letter__corner--br" aria-hidden="true"></span>
        ${b.title ? `<h3 class="letter__title">${withName(b.title)}</h3>` : ""}
        <div class="letter__body">${paragraphs(withName(b.text))}</div>
        ${b.signature ? `<p class="letter__sign">${withName(b.signature)}</p>` : ""}
        ${b.ps ? `<p class="letter__ps">${withName(b.ps)}</p>` : ""}
      </article>`;
  }

  function renderPhoto(b) {
    const src = b.src || "";
    const alt = b.alt || b.caption || "La nostra foto";
    return `
      <figure class="block photo">
        <div class="photo__frame">
          <span class="photo__tape photo__tape--l" aria-hidden="true"></span>
          <span class="photo__tape photo__tape--r" aria-hidden="true"></span>
          <div class="photo__media">
            <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" data-photo>
            <div class="photo__fallback" hidden>
              <span class="photo__icon">${ICONS.heart}</span>
              <p>Aquí hi anirà la nostra foto</p>
              <code>${esc(src || "assets/images/dia-XX.jpg")}</code>
            </div>
          </div>
          ${b.caption ? `<figcaption>${withName(b.caption)}</figcaption>` : ""}
        </div>
      </figure>`;
  }

  function renderVideo(b) {
    const src = b.src || "";
    const poster = b.poster ? ` poster="${esc(b.poster)}"` : "";
    const media = b.embed
      ? `<iframe src="${esc(b.embed)}" title="${esc(b.title || "Vídeo")}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
      : `<video controls playsinline preload="metadata" src="${esc(src)}"${poster} data-video></video>
         <div class="video__fallback" hidden>
           <span class="video__play">${ICONS.play}</span>
           <p>Aquí hi anirà el nostre vídeo</p>
           <code>${esc(src || "assets/videos/dia-XX.mp4")}</code>
         </div>`;

    return `
      <figure class="block video">
        <div class="video__frame">${media}</div>
        ${b.caption ? `<figcaption>${withName(b.caption)}</figcaption>` : ""}
      </figure>`;
  }

  function renderSong(b) {
    const hasAudio = Boolean(b.audio);
    return `
      <section class="block song">
        <div class="song__vinyl" aria-hidden="true"></div>
        <div class="song__info">
          <p class="song__eyebrow">${esc(b.eyebrow || "La nostra cançó")}</p>
          <h3 class="song__title">${withName(b.title || "")}</h3>
          ${b.artist ? `<p class="song__artist">${esc(b.artist)}</p>` : ""}
          ${b.note ? `<p class="song__note">${withName(b.note)}</p>` : ""}
          <div class="song__actions">
            ${b.url ? `<a class="btn btn--gold" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${ICONS.play} ${esc(b.urlLabel || "Escoltar-la")}</a>` : ""}
            ${hasAudio ? `<button class="btn btn--ghost" type="button" data-audio-toggle>${ICONS.play}<span>Reproduir aquí</span></button><audio preload="none" src="${esc(b.audio)}"></audio>` : ""}
          </div>
        </div>
      </section>`;
  }

  function renderVoucher(b) {
    return `
      <section class="block voucher">
        <p class="voucher__eyebrow">${esc(b.eyebrow || "Val d'amor")}</p>
        <h3 class="voucher__title">${withName(b.title || "")}</h3>
        ${b.description ? `<p class="voucher__desc">${withName(b.description)}</p>` : ""}
        <div class="voucher__dash" aria-hidden="true"></div>
        <div class="voucher__meta">
          ${b.valid ? `<p><span>Vàlid</span>${withName(b.valid)}</p>` : ""}
          ${b.code ? `<p><span>Codi</span><code>${esc(b.code)}</code></p>` : ""}
        </div>
        <button class="btn voucher__btn" type="button" data-voucher>Guardar aquest val</button>
        <span class="voucher__stamp" aria-hidden="true">Reservat</span>
      </section>`;
  }

  function renderGift(b) {
    return `
      <section class="block gift">
        <p class="gift__hint">${esc(b.hint || "Toca el regal per obrir-lo")}</p>
        <button class="giftbox" type="button" data-gift aria-expanded="false" aria-label="Obrir el regal">
          <span class="giftbox__glow" aria-hidden="true"></span>
          <span class="giftbox__lid"><span class="giftbox__bow"></span></span>
          <span class="giftbox__body"></span>
        </button>
        <div class="gift__reveal" hidden>
          <p class="gift__eyebrow">${esc(b.eyebrow || "Sorpresa")}</p>
          <h3>${withName(b.title || "")}</h3>
          <div class="gift__text">${paragraphs(withName(b.text))}</div>
          ${b.signature ? `<p class="gift__sign">${withName(b.signature)}</p>` : ""}
        </div>
      </section>`;
  }

  function renderScratch(b) {
    return `
      <section class="block scratch-block">
        <div class="scratch" data-scratch>
          <div class="scratch__reveal">
            <span class="scratch__icon">${ICONS.star}</span>
            <p class="scratch__label">${esc(b.label || "Sorpresa amagada")}</p>
            <p class="scratch__text">${withName(b.hidden || b.text || "")}</p>
          </div>
          <canvas class="scratch__canvas" aria-hidden="true"></canvas>
        </div>
        <p class="scratch__hint">${esc(b.hint || "Ratlla amb el dit o el ratolí...")}</p>
        <button class="btn btn--ghost" type="button" data-scratch-reveal>Descobrir-ho igualment</button>
      </section>`;
  }

  function renderFlip(b) {
    const cards = Array.isArray(b.cards) ? b.cards : [];
    const numerals = ["I", "II", "III", "IV", "V"];
    return `
      <section class="block flip" data-flip>
        <p class="flip__hint">${esc(b.hint || "Tria una carta. Només una.")}</p>
        <div class="flip__cards">
          ${cards.map((card, i) => `
            <button class="flipcard" type="button" data-flip-card="${i}" data-message="${esc(withName(card.message || ""))}" aria-label="Carta ${numerals[i] || i + 1}">
              <span class="flipcard__inner">
                <span class="flipcard__face flipcard__face--front"><span>${["✦", "❋", "✧", "❖", "✶"][i % 5]}</span><small>${numerals[i] || i + 1}</small></span>
                <span class="flipcard__face flipcard__face--back"><span>${withName(card.label || "")}</span></span>
              </span>
            </button>`).join("")}
        </div>
        <div class="flip__result" hidden>
          <p class="flip__result-label">${esc(b.resultLabel || "La teva carta")}</p>
          <p class="flip__result-text"></p>
          <button class="link-btn" type="button" data-flip-reset>Torna a triar</button>
        </div>
      </section>`;
  }

  function renderStars(b) {
    const stars = Array.isArray(b.stars) ? b.stars : [];
    return `
      <section class="block stars" data-stars data-placeholder="${esc(b.placeholder || "Hi ha desitjos amagats...")}" data-complete="${esc(b.complete || "Has encès tot el cel.")}">
        <p class="stars__hint">${esc(b.hint || "Toca cada estrella per encendre-la")}</p>
        <div class="stars__sky">
          ${stars.map((star, i) => `
            <button class="stars__star" type="button" data-star="${i}" data-message="${esc(withName(star.text || ""))}" aria-pressed="false" aria-label="${esc(star.label || `Estrella ${i + 1}`)}">${ICONS.star}</button>`).join("")}
        </div>
        <p class="stars__message" aria-live="polite">${esc(b.placeholder || "Hi ha desitjos amagats...")}</p>
        <p class="stars__count"><span>0</span> / ${stars.length} estrelles enceses</p>
      </section>`;
  }

  /* ---------- Interaccions dels blocs ---------- */
  function bindBlocks() {
    const body = $("#modalBody");

    /* Fotos */
    $$("[data-photo]", body).forEach((img) => {
      const fail = () => {
        img.hidden = true;
        const fallback = img.parentElement.querySelector(".photo__fallback");
        if (fallback) fallback.hidden = false;
      };
      img.addEventListener("error", fail);
      if (img.complete && img.naturalWidth === 0) fail();
      img.addEventListener("click", () => {
        if (!img.hidden) openLightbox(img.getAttribute("src"), img.alt);
      });
    });

    /* Vídeos */
    $$("[data-video]", body).forEach((video) => {
      const fail = () => {
        video.hidden = true;
        const fallback = video.parentElement.querySelector(".video__fallback");
        if (fallback) fallback.hidden = false;
      };
      video.addEventListener("error", fail);
      if (video.error) fail();
      setTimeout(() => { if (video.error) fail(); }, 700);
    });

    /* Àudio */
    $$("[data-audio-toggle]", body).forEach((button) => {
      const audio = button.parentElement.querySelector("audio");
      const song = button.closest(".song");
      const label = button.querySelector("span");
      if (!audio) return;
      button.addEventListener("click", async () => {
        if (audio.paused) {
          try {
            await audio.play();
            button.classList.add("is-playing");
            if (song) song.classList.add("is-playing");
            if (label) label.textContent = "Pausar";
          } catch (err) {
            toast("No s'ha pogut reproduir l'àudio. Revisa el fitxer.");
          }
        } else {
          audio.pause();
        }
      });
      audio.addEventListener("pause", () => {
        button.classList.remove("is-playing");
        if (song) song.classList.remove("is-playing");
        if (label) label.textContent = "Reproduir aquí";
      });
      audio.addEventListener("play", () => {
        button.classList.add("is-playing");
        if (song) song.classList.add("is-playing");
        if (label) label.textContent = "Pausar";
      });
    });

    /* Vals */
    $$("[data-voucher]", body).forEach((button) => {
      button.addEventListener("click", () => {
        const card = button.closest(".voucher");
        const stamped = card.classList.toggle("is-stamped");
        button.textContent = stamped ? "Val guardat ♥" : "Guardar aquest val";
        if (stamped) sparkleBurst(button);
      });
    });

    /* Regals */
    $$("[data-gift]", body).forEach((button) => {
      button.addEventListener("click", () => {
        if (button.classList.contains("is-open")) return;
        button.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
        const reveal = button.closest(".gift").querySelector(".gift__reveal");
        if (reveal) {
          reveal.hidden = false;
          requestAnimationFrame(() => reveal.classList.add("is-visible"));
        }
        sparkleBurst(button);
      });
    });

    /* Rasca i descobreix */
    $$("[data-scratch-reveal]", body).forEach((button) => {
      button.addEventListener("click", () => {
        const scratch = button.closest(".scratch-block").querySelector("[data-scratch]");
        if (scratch && typeof scratch._reveal === "function") scratch._reveal();
      });
    });

    /* Cartes */
    $$("[data-flip]", body).forEach((root) => {
      const cards = $$("[data-flip-card]", root);
      const result = $(".flip__result", root);
      const text = $(".flip__result-text", root);
      let chosen = false;

      cards.forEach((card) => {
        card.addEventListener("click", () => {
          if (chosen) return;
          chosen = true;
          card.classList.add("is-flipped");
          cards.forEach((other) => { if (other !== card) other.classList.add("is-dimmed"); });
          if (text) text.textContent = card.dataset.message || "";
          if (result) {
            result.hidden = false;
            requestAnimationFrame(() => result.classList.add("is-visible"));
          }
        });
      });

      const reset = $("[data-flip-reset]", root);
      if (reset) {
        reset.addEventListener("click", () => {
          chosen = false;
          cards.forEach((card) => card.classList.remove("is-flipped", "is-dimmed"));
          if (result) {
            result.hidden = true;
            result.classList.remove("is-visible");
          }
        });
      }
    });

    /* Estrelles */
    $$("[data-stars]", body).forEach((root) => {
      const buttons = $$("[data-star]", root);
      const message = $(".stars__message", root);
      const counter = $(".stars__count span", root);

      buttons.forEach((button) => {
        button.addEventListener("click", () => {
          const lit = button.classList.toggle("is-lit");
          button.setAttribute("aria-pressed", String(lit));
          if (lit && message) message.textContent = button.dataset.message || "";
          const total = buttons.filter((b) => b.classList.contains("is-lit")).length;
          if (counter) counter.textContent = String(total);
          if (total === buttons.length && buttons.length > 0) {
            if (message) message.textContent = root.dataset.complete || "";
            sparkleBurst(button);
          } else if (!lit && message && total === 0) {
            message.textContent = root.dataset.placeholder || "";
          }
        });
      });
    });
  }

  /* ---------- Rasca (canvas) ---------- */
  function initScratchCards() {
    $$("[data-scratch]").forEach((root) => {
      if (root.dataset.ready === "1") return;
      const canvas = root.querySelector("canvas");
      if (!canvas) return;

      const rect = root.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 40) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;

      /* Full metàl·lic daurat */
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, "#f7e7be");
      gradient.addColorStop(0.4, "#ddb86f");
      gradient.addColorStop(0.62, "#c79f55");
      gradient.addColorStop(1, "#efd59a");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(255,255,255,0.35)";
      for (let x = 12; x < w; x += 26) {
        for (let y = 12; y < h; y += 26) {
          ctx.beginPath();
          ctx.arc(x, y, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.fillStyle = "rgba(74, 18, 32, 0.62)";
      ctx.font = "italic 600 19px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Ratlla'm", w / 2, h / 2 - 6);
      ctx.font = "500 10px Arial, sans-serif";
      ctx.fillStyle = "rgba(74, 18, 32, 0.45)";
      ctx.fillText("✦  ✦  ✦", w / 2, h / 2 + 20);

      let drawing = false;
      let last = null;
      let revealed = false;

      const pos = (event) => {
        const r = canvas.getBoundingClientRect();
        return { x: event.clientX - r.left, y: event.clientY - r.top };
      };

      const draw = (event) => {
        const point = pos(event);
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = Math.max(26, w * 0.09);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (last) {
          ctx.beginPath();
          ctx.moveTo(last.x, last.y);
          ctx.lineTo(point.x, point.y);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(point.x, point.y, ctx.lineWidth / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        last = point;
      };

      const reveal = () => {
        if (revealed) return;
        revealed = true;
        root.classList.add("is-revealed");
        canvas.style.pointerEvents = "none";
        sparkleBurst(root);
      };
      root._reveal = reveal;

      const checkProgress = () => {
        if (revealed) return;
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let clear = 0;
        let total = 0;
        for (let i = 3; i < data.length; i += 4 * 32) {
          total += 1;
          if (data[i] < 40) clear += 1;
        }
        if (total > 0 && clear / total > 0.48) reveal();
      };

      canvas.addEventListener("pointerdown", (event) => {
        drawing = true;
        last = null;
        try { canvas.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
        draw(event);
      });
      canvas.addEventListener("pointermove", (event) => {
        if (drawing) draw(event);
      });
      ["pointerup", "pointercancel", "pointerleave"].forEach((type) => {
        canvas.addEventListener(type, () => {
          if (!drawing) return;
          drawing = false;
          last = null;
          checkProgress();
        });
      });

      root.dataset.ready = "1";
    });
  }

  /* ---------- Lightbox ---------- */
  function openLightbox(src, alt) {
    const box = $("#lightbox");
    const img = $("#lightboxImg");
    if (!box || !img || !src) return;
    img.src = src;
    img.alt = alt || "";
    box.hidden = false;
    document.body.classList.add("is-locked");
  }

  function closeLightbox() {
    const box = $("#lightbox");
    if (!box || box.hidden) return;
    box.hidden = true;
    $("#lightboxImg").removeAttribute("src");
    if (el.modal.hidden) document.body.classList.remove("is-locked");
  }

  /* ---------- Efectes ---------- */
  function sparkleBurst(target) {
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const layer = document.createElement("div");
    layer.className = "burst";
    layer.style.left = `${rect.left + rect.width / 2}px`;
    layer.style.top = `${rect.top + rect.height / 2}px`;

    for (let i = 0; i < 16; i += 1) {
      const dot = document.createElement("span");
      const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.4;
      const distance = 35 + Math.random() * 75;
      dot.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
      dot.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
      dot.style.setProperty("--d", `${Math.random() * 0.18}s`);
      dot.style.setProperty("--s", `${3 + Math.random() * 4}px`);
      layer.appendChild(dot);
    }

    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 1300);
  }

  function celebrate() {
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    const colors = ["#efd59a", "#f3d2d8", "#c79f55", "#fff5e7", "#832540"];

    for (let i = 0; i < 80; i += 1) {
      const piece = document.createElement("i");
      piece.style.setProperty("--left", `${Math.random() * 100}%`);
      piece.style.setProperty("--w", `${4 + Math.random() * 6}px`);
      piece.style.setProperty("--h", `${7 + Math.random() * 9}px`);
      piece.style.setProperty("--r", Math.random() > 0.5 ? "50%" : "2px");
      piece.style.setProperty("--c", colors[Math.floor(Math.random() * colors.length)]);
      piece.style.setProperty("--dur", `${3 + Math.random() * 2.5}s`);
      piece.style.setProperty("--delay", `${Math.random() * 1.2}s`);
      piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
      piece.style.setProperty("--spin", `${360 + Math.random() * 720}deg`);
      layer.appendChild(piece);
    }

    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 6500);
    toast("Has obert les vint-i-quatre finestres ✨ Bon Nadal!");
  }

  let toastTimer = null;
  function toast(message) {
    const node = $("#toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove("is-visible"), 3400);
  }

  /* ---------- Música de fons opcional ---------- */
  function setupAmbientMusic() {
    const src = CFG.ambientMusic;
    if (!src) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "music-toggle";
    button.setAttribute("aria-label", "Activar la música de fons");
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = ICONS.music;
    document.body.appendChild(button);

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.32;
    audio.preload = "none";

    button.addEventListener("click", async () => {
      if (!audio.paused) {
        audio.pause();
        return;
      }
      try {
        await audio.play();
      } catch (err) {
        toast("No s'ha pogut reproduir la música. Revisa el fitxer.");
      }
    });

    audio.addEventListener("play", () => {
      button.classList.add("is-playing");
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", "Aturar la música de fons");
    });

    audio.addEventListener("pause", () => {
      button.classList.remove("is-playing");
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", "Activar la música de fons");
    });

    audio.addEventListener("error", () => {
      button.remove();
      toast("No s'ha trobat el fitxer de música de fons.");
    });
  }

  /* ---------- Previsualització ---------- */
  function setupPreview() {
    const bar = $("#previewBar");
    if (!bar) return;
    bar.hidden = !state.preview;
    document.body.classList.toggle("has-preview", state.preview);

    const exit = $("#previewExit");
    if (exit) {
      exit.addEventListener("click", () => {
        state.preview = false;
        try { sessionStorage.removeItem(`${STORE}-preview`); } catch (err) { /* ignore */ }
        bar.hidden = true;
        document.body.classList.remove("has-preview");
        closeModal();
        refreshDoors();
        toast("Has sortit del mode de previsualització");
      });
    }

    const showFinale = $("#previewFinale");
    if (showFinale) {
      showFinale.addEventListener("click", () => {
        const finale = $("#finale");
        if (finale) {
          finale.hidden = false;
          finale.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    }

    const reset = $("#previewReset");
    if (reset) {
      let armed = false;
      let timer = null;
      reset.addEventListener("click", () => {
        if (!armed) {
          armed = true;
          reset.textContent = "Segur?";
          reset.classList.add("is-armed");
          toast("Torna a clicar per esborrar el progrés guardat");
          clearTimeout(timer);
          timer = setTimeout(() => {
            armed = false;
            reset.textContent = "Reiniciar";
            reset.classList.remove("is-armed");
          }, 3200);
          return;
        }

        clearTimeout(timer);
        armed = false;
        reset.textContent = "Reiniciar";
        reset.classList.remove("is-armed");
        state.opened = [];
        state.celebrated = false;
        saveOpened();
        try { localStorage.removeItem(`${STORE}-celebrated`); } catch (err) { /* ignore */ }
        refreshDoors();
        toast("Progrés reiniciat. Les finestres obertes tornen a estar per descobrir.");
      });
    }
  }

  /* ---------- Esdeveniments globals ---------- */
  function bindGlobal() {
    $("#doors").addEventListener("click", (event) => {
      const button = event.target.closest(".door");
      if (!button) return;
      const day = Number(button.dataset.day);
      if (!isUnlocked(day)) {
        lockedFeedback(button, day);
        return;
      }
      openDay(day);
    });

    el.closeBtn.addEventListener("click", closeModal);
    $$("[data-close-modal]").forEach((node) => node.addEventListener("click", closeModal));

    $("#lightbox").addEventListener("click", (event) => {
      if (event.target.id === "lightbox" || event.target.classList.contains("lightbox__close")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!$("#lightbox").hidden) closeLightbox();
        else closeModal();
      }
      if (event.key === "Tab" && !el.modal.hidden) trapFocus(event);
      if (!state.preview || el.modal.hidden || !$("#lightbox").hidden) return;
      if (event.key === "ArrowRight" && state.activeDay < TOTAL) {
        event.preventDefault();
        renderModal(state.activeDay + 1);
      } else if (event.key === "ArrowLeft" && state.activeDay > 1) {
        event.preventDefault();
        renderModal(state.activeDay - 1);
      }
    });

    /* Gest mòbil: arrossegar el full cap avall el tanca, però només
       quan el contingut ja és a dalt de tot (per no trencar el scroll). */
    const panel = $(".modal__panel", el.modal);
    let swipe = null;
    if (panel) {
      panel.addEventListener("touchstart", (event) => {
        if (event.touches.length !== 1) { swipe = null; return; }
        const touch = event.touches[0];
        swipe = {
          x: touch.clientX,
          y: touch.clientY,
          atTop: $("#modalScroll").scrollTop <= 0
        };
      }, { passive: true });

      panel.addEventListener("touchend", (event) => {
        if (!swipe) return;
        const touch = event.changedTouches[0];
        const dy = touch.clientY - swipe.y;
        const dx = Math.abs(touch.clientX - swipe.x);
        const shouldClose = swipe.atTop && dy > 90 && dx < 60;
        swipe = null;
        if (shouldClose) closeModal();
      }, { passive: true });
    }

    $("#prevDay").addEventListener("click", () => {
      if (state.activeDay > 1) renderModal(state.activeDay - 1);
    });
    $("#nextDay").addEventListener("click", () => {
      if (state.activeDay < TOTAL) renderModal(state.activeDay + 1);
    });

    $("#replayFinale").addEventListener("click", () => {
      const finale = $("#finale");
      if (finale) finale.hidden = true;
      openDay(TOTAL);
    });
  }

  function trapFocus(event) {
    const focusable = $$(
      'button:not([disabled]), [href], video, audio, iframe, [tabindex]:not([tabindex="-1"])',
      el.modal
    ).filter((node) => !node.hidden && node.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- Canvi de dia ---------- */
  function watchDateChanges() {
    let last = todayISO();
    setInterval(() => {
      const now = todayISO();
      if (now === last) return;
      last = now;
      refreshDoors();
      updateCountdown();
      if (now >= `${YEAR}-12-01` && now <= `${YEAR}-12-24`) {
        toast("S'ha obert una finestra nova ✨");
      }
    }, 60000);
  }

  /* ---------- Accés: pantalla de contrasenya ---------- */
  function hasAccessGrant() {
    try {
      return sessionStorage.getItem(ACCESS_SESSION_KEY) === "1";
    } catch (err) { return false; }
  }

  function grantAccess() {
    try { sessionStorage.setItem(ACCESS_SESSION_KEY, "1"); } catch (err) { /* ignore */ }
  }

  function showAccessGate() {
    if (!el.accessScreen) return;
    el.accessScreen.hidden = false;
    document.body.classList.add("is-locked");
    const input = el.accessInput;
    if (input) {
      setTimeout(() => {
        if (el.accessScreen && !el.accessScreen.hidden) {
          input.focus({ preventScroll: true });
        }
      }, 80);
    }
  }

  function hideAccessGate() {
    if (!el.accessScreen) return;
    el.accessScreen.hidden = true;
    document.body.classList.remove("is-locked");
  }

  function setupAccessGate() {
    const form = el.accessForm;
    const input = el.accessInput;
    const error = el.accessError;
    if (!form || !input) return;

    const submitAccess = () => {
      if (input.value === ACCESS_PASSWORD) {
        grantAccess();
        hideAccessGate();
      } else {
        if (error) error.hidden = false;
        input.focus({ preventScroll: true });
      }
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitAccess();
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        submitAccess();
      }
    });
  }

  function maybeShowAccessGate() {
    const locked = !state.preview && !hasAccessGrant();
    if (el.accessScreen) {
      el.accessScreen.hidden = !locked;
    }
    if (locked) {
      showAccessGate();
    } else {
      hideAccessGate();
    }
  }

  /* ---------- Inici ---------- */
  function init() {
    el.modal = $("#modal");
    el.closeBtn = $("#modalClose");
    el.accessScreen = $("#accessScreen");
    el.accessForm = $("#accessForm");
    el.accessInput = $("#accessPassword");
    el.accessError = $("#accessError");

    loadState().then(() => {
      applyCopy();
      createStars();
      buildDoors();
      refreshDoors();
      updateCountdown();
      setupPreview();
      setupAmbientMusic();
      bindGlobal();
      setupAccessGate();
      maybeShowAccessGate();
      watchDateChanges();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
