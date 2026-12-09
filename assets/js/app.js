import {
  SURAH_CATALOG,
  QARI_OPTIONS,
  ASMAUL_HUSNA,
  BACAAN_CATEGORIES,
  BACAAN_CATALOG
} from "../data/catalogs.js";

const STORAGE_KEY = "juz_amma_web_state_v1";

const ICONS = {
  book: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
  prayer: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  sparkles: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`,
  award: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  settings: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  bookmark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
  bookmarkFilled: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
  back: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  play: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  pause: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
  prev: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="19 20 9 12 19 4 19 20"/><rect x="5" y="4" width="2" height="16"/></svg>`,
  next: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 4 15 12 5 20 5 4"/><rect x="17" y="4" width="2" height="16"/></svg>`,
  repeat: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
  close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  copy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  download: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`
};

const defaultPersistedState = {
  settings: {
    theme: "light",
    arabicSize: 28,
    showLatin: true,
    showTranslation: true,
    qariId: "audio05"
  },
  bookmarks: [],
  hafalan: {},
  lastRead: { surahNumber: 78, ayahNumber: 1 }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultPersistedState);
    const parsed = JSON.parse(raw);
    return {
      settings: { ...defaultPersistedState.settings, ...(parsed.settings || {}) },
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      hafalan: parsed.hafalan && typeof parsed.hafalan === "object" ? parsed.hafalan : {},
      lastRead: parsed.lastRead || defaultPersistedState.lastRead
    };
  } catch {
    return structuredClone(defaultPersistedState);
  }
}

const persisted = loadState();
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  } catch {
    // Ignore storage quota errors
  }
}

const app = {
  tab: "home",
  activeSurah: null,
  surahSearch: "",
  surahFilter: "all",
  bacaanCategory: "Semua",
  bacaanSearch: "",
  asmaulSearch: "",
  asmaulMode: "grid",
  asmaulQuiz: null,
  hafalanMode: "tracker",
  sambungQuiz: null,
  juzData: new Map(),
  dataLoaded: false
};

const player = {
  audio: new Audio(),
  queue: [],
  index: -1,
  isPlaying: false,
  repeat: "off" // off | one | all
};

const topBar = document.getElementById("topBar");
const appMain = document.getElementById("appMain");
const bottomNav = document.getElementById("bottomNav");
const miniPlayer = document.getElementById("miniPlayer");
const playerTitle = document.getElementById("playerTitle");
const playerSub = document.getElementById("playerSub");
const btnPrevTrack = document.getElementById("btnPrevTrack");
const btnTogglePlay = document.getElementById("btnTogglePlay");
const btnNextTrack = document.getElementById("btnNextTrack");
const btnRepeatTrack = document.getElementById("btnRepeatTrack");
const btnClosePlayer = document.getElementById("btnClosePlayer");
const toastEl = document.getElementById("toast");

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function applyThemeAndTypography() {
  const mode = persisted.settings.theme;
  const resolved = mode === "system"
    ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : mode;
  document.documentElement.setAttribute("data-theme", resolved);
  document.documentElement.style.setProperty("--arabic-size", `${persisted.settings.arabicSize}px`);
}

function getSurahInfo(surahNumber) {
  return SURAH_CATALOG.find(s => s.number === surahNumber) || SURAH_CATALOG[0];
}

function getQariName(qariId) {
  return (QARI_OPTIONS.find(q => q.id === qariId) || QARI_OPTIONS[0]).name;
}

function isBookmarked(surahNumber, ayahNumber) {
  return persisted.bookmarks.some(b => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber);
}

function toggleBookmark(surahNumber, ayahNumber, arabicText, translation) {
  const idx = persisted.bookmarks.findIndex(b => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber);
  if (idx >= 0) {
    persisted.bookmarks.splice(idx, 1);
    showToast("Bookmark dihapus");
  } else {
    persisted.bookmarks.unshift({
      surahNumber,
      ayahNumber,
      arabicText,
      translation,
      savedAt: Date.now()
    });
    showToast("Ayat disimpan ke Bookmark");
  }
  saveState();
  render();
}

function setHafalanStatus(surahNumber, status) {
  persisted.hafalan[String(surahNumber)] = status;
  saveState();
  render();
}

function getHafalanStatus(surahNumber) {
  return persisted.hafalan[String(surahNumber)] || "belum";
}

function countHafalan() {
  let hafal = 0;
  let proses = 0;
  for (const s of SURAH_CATALOG) {
    const st = getHafalanStatus(s.number);
    if (st === "hafal") hafal++;
    else if (st === "proses") proses++;
  }
  return { hafal, proses, total: SURAH_CATALOG.length };
}

/* Audio Engine */
function updatePlayerBar() {
  const track = player.queue[player.index];
  if (!track) {
    miniPlayer.classList.add("hidden");
    return;
  }
  miniPlayer.classList.remove("hidden");
  playerTitle.textContent = track.title;
  playerSub.textContent = track.subtitle + (player.repeat !== "off" ? ` • Ulang: ${player.repeat === "one" ? "1x" : "Semua"}` : "");
  btnPrevTrack.innerHTML = ICONS.prev;
  btnTogglePlay.innerHTML = player.isPlaying ? ICONS.pause : ICONS.play;
  btnNextTrack.innerHTML = ICONS.next;
  btnRepeatTrack.innerHTML = ICONS.repeat;
  btnRepeatTrack.style.background = player.repeat !== "off" ? "rgba(229, 186, 103, 0.35)" : "rgba(255, 255, 255, 0.14)";
  btnClosePlayer.innerHTML = ICONS.close;
}

function playQueue(tracks, startIndex = 0) {
  if (!tracks.length) return;
  player.queue = tracks;
  player.index = Math.max(0, Math.min(startIndex, tracks.length - 1));
  startCurrentTrack();
}

function startCurrentTrack() {
  const track = player.queue[player.index];
  if (!track) return;
  player.audio.src = track.url;
  player.audio.play().then(() => {
    player.isPlaying = true;
    updatePlayerBar();
    highlightPlayingElement();
  }).catch(() => {
    if (track.fallbackUrl && player.audio.src !== track.fallbackUrl) {
      player.audio.src = track.fallbackUrl;
      player.audio.play().then(() => {
        player.isPlaying = true;
        updatePlayerBar();
        highlightPlayingElement();
      }).catch(() => {
        player.isPlaying = false;
        updatePlayerBar();
        showToast("Gagal memutar audio. Periksa koneksi internet.");
      });
    } else {
      player.isPlaying = false;
      updatePlayerBar();
      showToast("Gagal memutar audio.");
    }
  });
}

function highlightPlayingElement() {
  const track = player.queue[player.index];
  document.querySelectorAll(".playing").forEach(el => el.classList.remove("playing"));
  if (!track || !track.domKey) return;
  const el = document.querySelector(`[data-play-key="${track.domKey}"]`);
  if (el) {
    el.classList.add("playing");
    el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

player.audio.addEventListener("ended", () => {
  if (player.repeat === "one") {
    player.audio.currentTime = 0;
    player.audio.play();
    return;
  }
  if (player.index + 1 < player.queue.length) {
    player.index++;
    startCurrentTrack();
  } else if (player.repeat === "all" && player.queue.length > 0) {
    player.index = 0;
    startCurrentTrack();
  } else {
    player.isPlaying = false;
    updatePlayerBar();
  }
});

btnTogglePlay.addEventListener("click", () => {
  if (!player.queue.length) return;
  if (player.isPlaying) {
    player.audio.pause();
    player.isPlaying = false;
  } else {
    player.audio.play();
    player.isPlaying = true;
  }
  updatePlayerBar();
});

btnPrevTrack.addEventListener("click", () => {
  if (player.index > 0) {
    player.index--;
    startCurrentTrack();
  }
});

btnNextTrack.addEventListener("click", () => {
  if (player.index + 1 < player.queue.length) {
    player.index++;
    startCurrentTrack();
  }
});

btnRepeatTrack.addEventListener("click", () => {
  player.repeat = player.repeat === "off" ? "one" : player.repeat === "one" ? "all" : "off";
  updatePlayerBar();
  showToast(`Mode ulang: ${player.repeat === "off" ? "Mati" : player.repeat === "one" ? "Ulang 1 Ayat" : "Ulang Semua"}`);
});

btnClosePlayer.addEventListener("click", () => {
  player.audio.pause();
  player.queue = [];
  player.index = -1;
  player.isPlaying = false;
  document.querySelectorAll(".playing").forEach(el => el.classList.remove("playing"));
  updatePlayerBar();
});

function playSurahFromAyah(surahNumber, startAyahIndex = 0) {
  const surahInfo = getSurahInfo(surahNumber);
  const ayahs = app.juzData.get(surahNumber) || [];
  const qariId = persisted.settings.qariId;
  const qariName = getQariName(qariId);
  const tracks = ayahs.map(a => ({
    title: `${surahInfo.latinName} • Ayat ${a.ayahNumber}`,
    subtitle: qariName,
    url: a[qariId] || a.audio05,
    domKey: `ayah-${surahNumber}-${a.ayahNumber}`
  }));
  playQueue(tracks, startAyahIndex);
}

/* Navigation */
function openSurah(surahNumber, scrollToAyah = null) {
  app.activeSurah = surahNumber;
  persisted.lastRead = { surahNumber, ayahNumber: scrollToAyah || 1 };
  saveState();
  render();
  if (scrollToAyah) {
    requestAnimationFrame(() => {
      const target = document.querySelector(`[data-play-key="ayah-${surahNumber}-${scrollToAyah}"]`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function navigateTab(tab) {
  app.tab = tab;
  app.activeSurah = null;
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* Renderers */
function renderTopBar() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (app.activeSurah !== null) {
    const info = getSurahInfo(app.activeSurah);
    topBar.innerHTML = `
      <div class="brand-group">
        <button class="icon-btn" id="btnBackSurah" aria-label="Kembali">${ICONS.back}</button>
        <div>
          <h1 class="top-title">${info.latinName}</h1>
        </div>
      </div>
      <div class="top-actions">
        <button class="icon-btn" id="btnToggleThemeQuick" aria-label="Ganti Tema">${isDark ? ICONS.sun : ICONS.moon}</button>
      </div>
    `;
    document.getElementById("btnBackSurah").addEventListener("click", () => {
      app.activeSurah = null;
      render();
    });
  } else {
    const titles = {
      home: "Juz Amma Lengkap",
      bacaan: "Bacaan & Doa",
      asmaul: "Asmaul Husna",
      hafalan: "Hafalan & Kuis",
      bookmarks: "Ayat Tersimpan",
      settings: "Pengaturan"
    };
    topBar.innerHTML = `
      <div class="brand-group">
        <img src="assets/images/ic_juzamma_fg.png" alt="Logo Juz Amma" class="brand-logo" />
        <h1 class="top-title">${titles[app.tab] || "Juz Amma Lengkap"}</h1>
      </div>
      <div class="top-actions">
        <button class="icon-btn ${app.tab === "bookmarks" ? "active" : ""}" id="btnOpenBookmarks" aria-label="Bookmark">${ICONS.bookmark}</button>
        <button class="icon-btn" id="btnToggleThemeQuick" aria-label="Ganti Tema">${isDark ? ICONS.sun : ICONS.moon}</button>
      </div>
    `;
    document.getElementById("btnOpenBookmarks").addEventListener("click", () => {
      navigateTab(app.tab === "bookmarks" ? "home" : "bookmarks");
    });
  }

  document.getElementById("btnToggleThemeQuick").addEventListener("click", () => {
    const currentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
    persisted.settings.theme = currentlyDark ? "light" : "dark";
    saveState();
    applyThemeAndTypography();
    renderTopBar();
  });
}

function renderBottomNav() {
  const items = [
    { id: "home", label: "Surah", icon: ICONS.book },
    { id: "bacaan", label: "Bacaan", icon: ICONS.prayer },
    { id: "asmaul", label: "Asmaul", icon: ICONS.sparkles },
    { id: "hafalan", label: "Hafalan", icon: ICONS.award },
    { id: "settings", label: "Setelan", icon: ICONS.settings }
  ];
  bottomNav.innerHTML = items.map(it => `
    <button class="nav-item ${app.tab === it.id && app.activeSurah === null ? "active" : ""}" data-tab="${it.id}">
      <span class="nav-pill">${it.icon}</span>
      <span>${it.label}</span>
    </button>
  `).join("");
  bottomNav.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => navigateTab(btn.dataset.tab));
  });
}

function renderHome() {
  const lastInfo = getSurahInfo(persisted.lastRead.surahNumber);
  const { hafal, total } = countHafalan();
  const q = app.surahSearch.trim().toLowerCase();
  const filtered = SURAH_CATALOG.filter(s => {
    if (app.surahFilter === "makkiyah" && s.revelation !== "Makkiyah") return false;
    if (app.surahFilter === "madaniyah" && s.revelation !== "Madaniyah") return false;
    if (app.surahFilter === "pendek" && s.ayahCount > 10) return false;
    if (app.surahFilter === "hafal" && getHafalanStatus(s.number) !== "hafal") return false;
    if (q) {
      return (
        s.latinName.toLowerCase().includes(q) ||
        s.meaning.toLowerCase().includes(q) ||
        String(s.number) === q
      );
    }
    return true;
  });

  appMain.innerHTML = `
    <section class="hero-banner">
      <img src="assets/images/img_hero_banner.jpg" alt="Juz Amma Banner" />
      <div class="hero-content">
        <div class="hero-kicker">Juz 30 + Al-Fatihah</div>
        <h2 class="hero-title">Baca, Dengar &amp; Hafalkan Juz Amma</h2>
        <p class="hero-subtitle">38 Surah lengkap teks Arab, latin, terjemahan Indonesia, dan murottal 4 Qari.</p>
        <div class="hero-cta-row">
          <button class="btn btn-gold" id="btnResumeRead">Lanjut ${lastInfo.latinName}</button>
          <a class="btn btn-ghost-light" href="apk/base.apk" download="Juz-Amma-Lengkap.apk">${ICONS.download} Unduh APK</a>
        </div>
      </div>
    </section>

    <section class="summary-row">
      <button class="summary-card" id="sumLastRead">
        <div class="summary-label">Terakhir Dibaca</div>
        <div class="summary-value">${lastInfo.latinName}</div>
        <div class="summary-sub">Ayat ${persisted.lastRead.ayahNumber}</div>
      </button>
      <button class="summary-card" id="sumHafalan">
        <div class="summary-label">Hafalan</div>
        <div class="summary-value">${hafal}/${total}</div>
        <div class="summary-sub">${Math.round((hafal / total) * 100)}% Selesai</div>
      </button>
      <button class="summary-card" id="sumBookmarks">
        <div class="summary-label">Bookmark</div>
        <div class="summary-value">${persisted.bookmarks.length}</div>
        <div class="summary-sub">Ayat tersimpan</div>
      </button>
    </section>

    <div class="search-box">
      ${ICONS.search}
      <input type="search" class="search-input" id="surahSearchInput" placeholder="Cari surah (mis. Al-Ikhlas, An-Naba, 112)..." value="${app.surahSearch}" />
    </div>

    <div class="chip-row" id="surahFilterRow">
      ${[
        ["all", "Semua (38)"],
        ["pendek", "Surah Pendek (≤10 Ayat)"],
        ["makkiyah", "Makkiyah"],
        ["madaniyah", "Madaniyah"],
        ["hafal", "Sudah Hafal"]
      ].map(([id, label]) => `<button class="chip ${app.surahFilter === id ? "active" : ""}" data-filter="${id}">${label}</button>`).join("")}
    </div>

    <section class="surah-list">
      ${filtered.length ? filtered.map(s => {
        const st = getHafalanStatus(s.number);
        const badge = st === "hafal"
          ? `<span class="status-dot status-hafal">Hafal</span>`
          : st === "proses"
            ? `<span class="status-dot status-proses">Proses</span>`
            : "";
        return `
          <button class="surah-card" data-surah="${s.number}">
            <div class="surah-badge">${s.number}</div>
            <div class="surah-info">
              <div class="surah-name-row">
                <span class="surah-latin">${s.latinName}</span>
                ${badge}
              </div>
              <div class="surah-meta">${s.meaning} • ${s.revelation} • ${s.ayahCount} Ayat</div>
            </div>
            <div class="surah-arabic">${s.arabicName}</div>
          </button>
        `;
      }).join("") : `<div class="empty-state">Surah tidak ditemukan untuk kata kunci tersebut.</div>`}
    </section>
  `;

  document.getElementById("btnResumeRead").addEventListener("click", () => openSurah(persisted.lastRead.surahNumber, persisted.lastRead.ayahNumber));
  document.getElementById("sumLastRead").addEventListener("click", () => openSurah(persisted.lastRead.surahNumber, persisted.lastRead.ayahNumber));
  document.getElementById("sumHafalan").addEventListener("click", () => navigateTab("hafalan"));
  document.getElementById("sumBookmarks").addEventListener("click", () => navigateTab("bookmarks"));

  const searchInput = document.getElementById("surahSearchInput");
  searchInput.addEventListener("input", (e) => {
    app.surahSearch = e.target.value;
    renderHome();
    const el = document.getElementById("surahSearchInput");
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  });

  document.querySelectorAll("#surahFilterRow .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      app.surahFilter = chip.dataset.filter;
      renderHome();
    });
  });

  document.querySelectorAll(".surah-card").forEach(card => {
    card.addEventListener("click", () => openSurah(Number(card.dataset.surah)));
  });
}

function renderSurahDetail() {
  const info = getSurahInfo(app.activeSurah);
  const ayahs = app.juzData.get(info.number) || [];
  const status = getHafalanStatus(info.number);

  appMain.innerHTML = `
    <section class="surah-intro-card">
      <p class="surah-intro-arabic">${info.arabicName}</p>
      <h2 class="surah-intro-title">${info.latinName}</h2>
      <div class="surah-intro-meta">${info.meaning} • ${info.revelation} • ${info.ayahCount} Ayat</div>
      <p class="surah-intro-desc">${info.summary}</p>
      <div class="surah-intro-actions">
        <button class="btn btn-gold btn-sm" id="btnPlayFullSurah">${ICONS.play} Putar Full Surah</button>
        <button class="btn btn-ghost-light btn-sm" id="btnCycleHafalan">Status: ${status === "hafal" ? "Sudah Hafal" : status === "proses" ? "Sedang Dihafal" : "Belum Hafal"}</button>
      </div>
    </section>

    ${info.number !== 1 ? `<div class="bismillah-banner">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</div>` : ""}

    <section class="surah-list">
      ${ayahs.map((a, idx) => {
        const bm = isBookmarked(info.number, a.ayahNumber);
        return `
          <article class="ayah-card" data-play-key="ayah-${info.number}-${a.ayahNumber}">
            <div class="ayah-toolbar">
              <span class="ayah-num-pill">${info.number}:${a.ayahNumber}</span>
              <div class="ayah-actions">
                <button class="icon-btn btn-play-ayah" data-idx="${idx}" aria-label="Putar Ayat">${ICONS.play}</button>
                <button class="icon-btn ${bm ? "active" : ""} btn-bm-ayah" data-ayah="${a.ayahNumber}" aria-label="Bookmark">${bm ? ICONS.bookmarkFilled : ICONS.bookmark}</button>
                <button class="icon-btn btn-copy-ayah" data-idx="${idx}" aria-label="Salin Ayat">${ICONS.copy}</button>
              </div>
            </div>
            <p class="ayah-arabic">${a.arabicText}</p>
            ${persisted.settings.showLatin ? `<p class="ayah-latin">${a.latinText}</p>` : ""}
            ${persisted.settings.showTranslation ? `<p class="ayah-translation">${a.indonesianTranslation}</p>` : ""}
          </article>
        `;
      }).join("")}
    </section>
  `;

  document.getElementById("btnPlayFullSurah").addEventListener("click", () => playSurahFromAyah(info.number, 0));
  document.getElementById("btnCycleHafalan").addEventListener("click", () => {
    const next = status === "belum" ? "proses" : status === "proses" ? "hafal" : "belum";
    setHafalanStatus(info.number, next);
    showToast(`Status hafalan ${info.latinName}: ${next === "hafal" ? "Sudah Hafal" : next === "proses" ? "Sedang Dihafal" : "Belum Hafal"}`);
  });

  document.querySelectorAll(".btn-play-ayah").forEach(btn => {
    btn.addEventListener("click", () => playSurahFromAyah(info.number, Number(btn.dataset.idx)));
  });

  document.querySelectorAll(".btn-bm-ayah").forEach(btn => {
    btn.addEventListener("click", () => {
      const ayahNum = Number(btn.dataset.ayah);
      const item = ayahs.find(x => x.ayahNumber === ayahNum);
      if (item) toggleBookmark(info.number, ayahNum, item.arabicText, item.indonesianTranslation);
    });
  });

  document.querySelectorAll(".btn-copy-ayah").forEach(btn => {
    btn.addEventListener("click", async () => {
      const item = ayahs[Number(btn.dataset.idx)];
      if (!item) return;
      const text = `${info.latinName} (${info.number}:${item.ayahNumber})\n${item.arabicText}\n${item.latinText}\n"${item.indonesianTranslation}"`;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Ayat disalin ke clipboard");
      } catch {
        showToast("Gagal menyalin teks");
      }
    });
  });

  highlightPlayingElement();
}

function renderBacaan() {
  const q = app.bacaanSearch.trim().toLowerCase();
  const filtered = BACAAN_CATALOG.filter(b => {
    if (app.bacaanCategory !== "Semua" && b.category !== app.bacaanCategory) return false;
    if (q) {
      return b.title.toLowerCase().includes(q) || b.subtitle.toLowerCase().includes(q) || b.translation.toLowerCase().includes(q);
    }
    return true;
  });

  appMain.innerHTML = `
    <div class="search-box">
      ${ICONS.search}
      <input type="search" class="search-input" id="bacaanSearchInput" placeholder="Cari doa, dzikir, ayat kursi..." value="${app.bacaanSearch}" />
    </div>

    <div class="chip-row" id="bacaanCatRow">
      ${BACAAN_CATEGORIES.map(c => `<button class="chip ${app.bacaanCategory === c ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}
    </div>

    <section class="surah-list">
      ${filtered.map(b => `
        <article class="bacaan-card" data-play-key="bacaan-${b.id}">
          <div class="bacaan-header">
            <div>
              <span class="category-tag">${b.category}</span>
              <h3 class="bacaan-title">${b.title}</h3>
              <p class="bacaan-sub">${b.subtitle}</p>
            </div>
            <button class="icon-btn btn-play-bacaan" data-id="${b.id}" aria-label="Putar Audio">${ICONS.play}</button>
          </div>
          <p class="ayah-arabic">${b.arabic}</p>
          ${persisted.settings.showLatin ? `<p class="ayah-latin">${b.latin}</p>` : ""}
          ${persisted.settings.showTranslation ? `<p class="ayah-translation">${b.translation}</p>` : ""}
        </article>
      `).join("")}
    </section>
  `;

  const searchInput = document.getElementById("bacaanSearchInput");
  searchInput.addEventListener("input", e => {
    app.bacaanSearch = e.target.value;
    renderBacaan();
    const el = document.getElementById("bacaanSearchInput");
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  });

  document.querySelectorAll("#bacaanCatRow .chip").forEach(ch => {
    ch.addEventListener("click", () => {
      app.bacaanCategory = ch.dataset.cat;
      renderBacaan();
    });
  });

  document.querySelectorAll(".btn-play-bacaan").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = filtered.findIndex(x => x.id === btn.dataset.id);
      const tracks = filtered.map(b => ({
        title: b.title,
        subtitle: b.category,
        url: b.audioUrl,
        domKey: `bacaan-${b.id}`
      }));
      playQueue(tracks, idx >= 0 ? idx : 0);
    });
  });
}

function createAsmaulQuiz() {
  const target = ASMAUL_HUSNA[Math.floor(Math.random() * ASMAUL_HUSNA.length)];
  const pool = ASMAUL_HUSNA.filter(a => a.number !== target.number);
  const distractors = [];
  while (distractors.length < 3) {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!distractors.includes(pick)) distractors.push(pick);
  }
  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return {
    target,
    options,
    selected: null,
    score: app.asmaulQuiz ? app.asmaulQuiz.score : 0,
    total: app.asmaulQuiz ? app.asmaulQuiz.total : 0
  };
}

function renderAsmaul() {
  const q = app.asmaulSearch.trim().toLowerCase();
  const filtered = ASMAUL_HUSNA.filter(a => {
    if (!q) return true;
    return a.latin.toLowerCase().includes(q) || a.meaning.toLowerCase().includes(q) || String(a.number) === q;
  });

  if (app.asmaulMode === "quiz" && !app.asmaulQuiz) {
    app.asmaulQuiz = createAsmaulQuiz();
  }

  appMain.innerHTML = `
    <div class="seg-control">
      <button class="seg-btn ${app.asmaulMode !== "quiz" ? "active" : ""}" id="btnAsmaulListMode">99 Asmaul Husna</button>
      <button class="seg-btn ${app.asmaulMode === "quiz" ? "active" : ""}" id="btnAsmaulQuizMode">Kuis Asmaul Husna</button>
    </div>
    ${app.asmaulMode === "quiz" ? renderAsmaulQuizMarkup() : `
      <div style="display:flex; gap:8px; align-items:center;">
        <div class="search-box" style="flex:1;">
          ${ICONS.search}
          <input type="search" class="search-input" id="asmaulSearchInput" placeholder="Cari Asmaul Husna..." value="${app.asmaulSearch}" />
        </div>
        <button class="btn btn-primary" id="btnPlayAllAsmaul">${ICONS.play} Putar Semua</button>
      </div>
      <div class="asmaul-grid">
        ${filtered.map(a => `
          <div class="asmaul-card" data-play-key="asmaul-${a.number}" data-num="${a.number}">
            <div class="asmaul-num">#${a.number}</div>
            <div class="asmaul-ar">${a.arabic}</div>
            <div class="asmaul-latin">${a.latin}</div>
            <div class="asmaul-meaning">${a.meaning}</div>
          </div>
        `).join("")}
      </div>
    `}
  `;

  document.getElementById("btnAsmaulListMode").addEventListener("click", () => {
    app.asmaulMode = "grid";
    renderAsmaul();
  });
  document.getElementById("btnAsmaulQuizMode").addEventListener("click", () => {
    app.asmaulMode = "quiz";
    if (!app.asmaulQuiz) app.asmaulQuiz = createAsmaulQuiz();
    renderAsmaul();
  });

  if (app.asmaulMode === "quiz") {
    bindAsmaulQuizEvents();
    return;
  }

  const searchInput = document.getElementById("asmaulSearchInput");
  searchInput.addEventListener("input", e => {
    app.asmaulSearch = e.target.value;
    renderAsmaul();
    const el = document.getElementById("asmaulSearchInput");
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  });

  const buildTracks = () => ASMAUL_HUSNA.map(a => ({
    title: `${a.latin} (#${a.number})`,
    subtitle: a.meaning,
    url: a.audioUrl,
    fallbackUrl: a.fallbackAudioUrl,
    domKey: `asmaul-${a.number}`
  }));

  document.getElementById("btnPlayAllAsmaul").addEventListener("click", () => playQueue(buildTracks(), 0));
  document.querySelectorAll(".asmaul-card").forEach(card => {
    card.addEventListener("click", () => {
      const idx = Number(card.dataset.num) - 1;
      playQueue(buildTracks(), idx);
    });
  });
}

function renderAsmaulQuizMarkup() {
  const q = app.asmaulQuiz;
  return `
    <section class="quiz-card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <span class="category-tag">Tebak Arti Asmaul Husna</span>
        <strong style="font-size:0.86rem; color:var(--primary);">Skor: ${q.score} / ${q.total}</strong>
      </div>
      <div style="text-align:center; padding:16px 8px;">
        <div class="font-arabic" style="font-size:2.6rem; color:var(--primary);">${q.target.arabic}</div>
        <div style="font-weight:700; font-size:1.1rem; margin-top:4px;">${q.target.latin}</div>
      </div>
      ${q.options.map(opt => {
        let cls = "quiz-option left";
        if (q.selected !== null) {
          if (opt.number === q.target.number) cls += " correct";
          else if (opt.number === q.selected) cls += " wrong";
        }
        return `<button class="${cls}" data-opt="${opt.number}" ${q.selected !== null ? "disabled" : ""}>${opt.meaning}</button>`;
      }).join("")}
      ${q.selected !== null ? `
        <div style="margin-top:14px; display:flex; justify-content:flex-end;">
          <button class="btn btn-primary" id="btnNextAsmaulQ">Soal Berikutnya</button>
        </div>
      ` : ""}
    </section>
  `;
}

function bindAsmaulQuizEvents() {
  document.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      const picked = Number(btn.dataset.opt);
      app.asmaulQuiz.selected = picked;
      app.asmaulQuiz.total += 1;
      if (picked === app.asmaulQuiz.target.number) app.asmaulQuiz.score += 1;
      renderAsmaul();
    });
  });
  const nextBtn = document.getElementById("btnNextAsmaulQ");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      app.asmaulQuiz = createAsmaulQuiz();
      renderAsmaul();
    });
  }
}

/* Hafalan & Kuis Sambung Ayat */
function createSambungAyatQuiz() {
  const allSurahs = Array.from(app.juzData.entries()).filter(([, ayahs]) => ayahs.length >= 2);
  if (!allSurahs.length) return null;
  const [surahNum, ayahs] = allSurahs[Math.floor(Math.random() * allSurahs.length)];
  const promptIdx = Math.floor(Math.random() * (ayahs.length - 1));
  const promptAyah = ayahs[promptIdx];
  const answerAyah = ayahs[promptIdx + 1];

  const allOtherAyahs = [];
  for (const [, list] of allSurahs) {
    for (const a of list) {
      if (a.arabicText !== answerAyah.arabicText && a.arabicText !== promptAyah.arabicText) {
        allOtherAyahs.push(a);
      }
    }
  }
  const distractors = [];
  while (distractors.length < 3 && allOtherAyahs.length > 3) {
    const pick = allOtherAyahs[Math.floor(Math.random() * allOtherAyahs.length)];
    if (!distractors.includes(pick)) distractors.push(pick);
  }
  const options = [answerAyah, ...distractors].sort(() => Math.random() - 0.5);
  return {
    surahInfo: getSurahInfo(surahNum),
    promptAyah,
    answerAyah,
    options,
    selected: null,
    score: app.sambungQuiz ? app.sambungQuiz.score : 0,
    total: app.sambungQuiz ? app.sambungQuiz.total : 0
  };
}

function renderHafalan() {
  const { hafal, proses, total } = countHafalan();
  const pct = Math.round((hafal / total) * 100);
  if (app.hafalanMode === "quiz" && !app.sambungQuiz) {
    app.sambungQuiz = createSambungAyatQuiz();
  }

  appMain.innerHTML = `
    <section class="progress-panel">
      <div style="display:flex; justify-content:space-between; align-items:baseline;">
        <strong style="font-size:0.96rem;">Progres Hafalan Juz Amma</strong>
        <strong style="color:var(--primary); font-size:1rem;">${pct}%</strong>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div style="font-size:0.78rem; color:var(--on-surface-variant);">
        ${hafal} Hafal • ${proses} Sedang Dihafal • ${total - hafal - proses} Belum
      </div>
    </section>

    <div class="seg-control">
      <button class="seg-btn ${app.hafalanMode === "tracker" ? "active" : ""}" id="btnHafalanTracker">Tracker Surah</button>
      <button class="seg-btn ${app.hafalanMode === "quiz" ? "active" : ""}" id="btnHafalanQuiz">Kuis Sambung Ayat</button>
    </div>

    ${app.hafalanMode === "quiz" ? renderSambungQuizMarkup() : `
      <section class="surah-list">
        ${SURAH_CATALOG.map(s => {
          const st = getHafalanStatus(s.number);
          return `
            <div class="hafalan-item">
              <div style="min-width:0;">
                <div style="font-weight:700; font-size:0.92rem;">${s.number}. ${s.latinName}</div>
                <div style="font-size:0.75rem; color:var(--on-surface-variant);">${s.ayahCount} Ayat • ${s.meaning}</div>
              </div>
              <div class="status-pills">
                <button class="status-pill-btn ${st === "belum" ? "active-belum" : ""}" data-s="${s.number}" data-st="belum">Belum</button>
                <button class="status-pill-btn ${st === "proses" ? "active-proses" : ""}" data-s="${s.number}" data-st="proses">Proses</button>
                <button class="status-pill-btn ${st === "hafal" ? "active-hafal" : ""}" data-s="${s.number}" data-st="hafal">Hafal</button>
              </div>
            </div>
          `;
        }).join("")}
      </section>
    `}
  `;

  document.getElementById("btnHafalanTracker").addEventListener("click", () => {
    app.hafalanMode = "tracker";
    renderHafalan();
  });
  document.getElementById("btnHafalanQuiz").addEventListener("click", () => {
    app.hafalanMode = "quiz";
    if (!app.sambungQuiz) app.sambungQuiz = createSambungAyatQuiz();
    renderHafalan();
  });

  if (app.hafalanMode === "quiz") {
    bindSambungQuizEvents();
    return;
  }

  document.querySelectorAll(".status-pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setHafalanStatus(Number(btn.dataset.s), btn.dataset.st);
    });
  });
}

function renderSambungQuizMarkup() {
  const q = app.sambungQuiz;
  if (!q) return `<div class="empty-state">Memuat data kuis...</div>`;
  return `
    <section class="quiz-card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span class="category-tag">${q.surahInfo.latinName} • Ayat ${q.promptAyah.ayahNumber}</span>
        <strong style="font-size:0.86rem; color:var(--primary);">Skor: ${q.score} / ${q.total}</strong>
      </div>
      <p style="font-size:0.82rem; color:var(--on-surface-variant); margin:0 0 8px;">Lanjutan dari ayat berikut adalah:</p>
      <p class="ayah-arabic" style="padding:12px; border-radius:14px; background:var(--surface-low);">${q.promptAyah.arabicText}</p>
      ${q.options.map((opt, idx) => {
        let cls = "quiz-option";
        if (q.selected !== null) {
          if (opt.arabicText === q.answerAyah.arabicText) cls += " correct";
          else if (idx === q.selected) cls += " wrong";
        }
        return `<button class="${cls}" data-idx="${idx}" ${q.selected !== null ? "disabled" : ""}>
          <div class="font-arabic" style="font-size:1.35rem; line-height:1.9;">${opt.arabicText}</div>
        </button>`;
      }).join("")}
      ${q.selected !== null ? `
        <div style="margin-top:14px; display:flex; justify-content:flex-end;">
          <button class="btn btn-primary" id="btnNextSambungQ">Soal Berikutnya</button>
        </div>
      ` : ""}
    </section>
  `;
}

function bindSambungQuizEvents() {
  document.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.idx);
      const q = app.sambungQuiz;
      q.selected = idx;
      q.total += 1;
      if (q.options[idx].arabicText === q.answerAyah.arabicText) q.score += 1;
      renderHafalan();
    });
  });
  const nextBtn = document.getElementById("btnNextSambungQ");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      app.sambungQuiz = createSambungAyatQuiz();
      renderHafalan();
    });
  }
}

/* Bookmarks */
function renderBookmarks() {
  if (!persisted.bookmarks.length) {
    appMain.innerHTML = `<div class="empty-state">Belum ada ayat yang disimpan.<br/>Tap ikon bookmark pada ayat di halaman surah untuk menyimpannya.</div>`;
    return;
  }
  appMain.innerHTML = `
    <section class="surah-list">
      ${persisted.bookmarks.map(b => {
        const info = getSurahInfo(b.surahNumber);
        return `
          <article class="ayah-card">
            <div class="ayah-toolbar">
              <span class="ayah-num-pill">${info.latinName} • ${b.surahNumber}:${b.ayahNumber}</span>
              <div class="ayah-actions">
                <button class="btn btn-tonal btn-sm btn-go-bm" data-s="${b.surahNumber}" data-a="${b.ayahNumber}">Buka</button>
                <button class="icon-btn btn-del-bm" data-s="${b.surahNumber}" data-a="${b.ayahNumber}" aria-label="Hapus">${ICONS.close}</button>
              </div>
            </div>
            <p class="ayah-arabic">${b.arabicText}</p>
            <p class="ayah-translation">${b.translation}</p>
          </article>
        `;
      }).join("")}
    </section>
  `;

  document.querySelectorAll(".btn-go-bm").forEach(btn => {
    btn.addEventListener("click", () => openSurah(Number(btn.dataset.s), Number(btn.dataset.a)));
  });
  document.querySelectorAll(".btn-del-bm").forEach(btn => {
    btn.addEventListener("click", () => toggleBookmark(Number(btn.dataset.s), Number(btn.dataset.a), "", ""));
  });
}

/* Settings */
function renderSettings() {
  const st = persisted.settings;
  appMain.innerHTML = `
    <section class="settings-group">
      <h3>Tampilan &amp; Bacaan</h3>
      <div class="setting-row">
        <div>
          <div class="setting-label">Tema Aplikasi</div>
          <div class="setting-desc">Parchment (Terang) atau Obsidian (Gelap)</div>
        </div>
        <select class="styled-select" id="selTheme">
          <option value="light" ${st.theme === "light" ? "selected" : ""}>Terang</option>
          <option value="dark" ${st.theme === "dark" ? "selected" : ""}>Gelap</option>
          <option value="system" ${st.theme === "system" ? "selected" : ""}>Ikuti Sistem</option>
        </select>
      </div>

      <div>
        <div class="setting-row" style="margin-bottom:6px;">
          <div class="setting-label">Ukuran Teks Arab</div>
          <strong id="arabicSizeVal">${st.arabicSize}px</strong>
        </div>
        <input type="range" id="rngArabicSize" min="22" max="42" step="2" value="${st.arabicSize}" />
        <p class="ayah-arabic" style="margin-top:8px; padding:10px 14px; border-radius:12px; background:var(--surface-low);">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
      </div>

      <div class="setting-row">
        <div>
          <div class="setting-label">Tampilkan Transliterasi Latin</div>
          <div class="setting-desc">Panduan bacaan latin di bawah teks Arab</div>
        </div>
        <label class="switch">
          <input type="checkbox" id="chkLatin" ${st.showLatin ? "checked" : ""} />
          <span class="slider"></span>
        </label>
      </div>

      <div class="setting-row">
        <div>
          <div class="setting-label">Tampilkan Terjemahan Indonesia</div>
          <div class="setting-desc">Arti ayat dalam bahasa Indonesia</div>
        </div>
        <label class="switch">
          <input type="checkbox" id="chkTranslation" ${st.showTranslation ? "checked" : ""} />
          <span class="slider"></span>
        </label>
      </div>
    </section>

    <section class="settings-group">
      <h3>Audio Murottal</h3>
      <div class="setting-row">
        <div>
          <div class="setting-label">Pilihan Qari</div>
          <div class="setting-desc">Murottal per ayat &amp; full surah</div>
        </div>
        <select class="styled-select" id="selQari">
          ${QARI_OPTIONS.map(q => `<option value="${q.id}" ${st.qariId === q.id ? "selected" : ""}>${q.name}</option>`).join("")}
        </select>
      </div>
    </section>

    <section class="settings-group">
      <h3>Aplikasi Android (APK)</h3>
      <div class="setting-row">
        <div>
          <div class="setting-label">Juz Amma Lengkap (Android)</div>
          <div class="setting-desc">Unduh file APK asli untuk instalasi offline di HP Android</div>
        </div>
        <a class="btn btn-primary btn-sm" href="apk/base.apk" download="Juz-Amma-Lengkap.apk">${ICONS.download} Unduh APK</a>
      </div>
    </section>
  `;

  document.getElementById("selTheme").addEventListener("change", e => {
    persisted.settings.theme = e.target.value;
    saveState();
    applyThemeAndTypography();
    renderTopBar();
  });

  document.getElementById("rngArabicSize").addEventListener("input", e => {
    persisted.settings.arabicSize = Number(e.target.value);
    document.getElementById("arabicSizeVal").textContent = `${persisted.settings.arabicSize}px`;
    saveState();
    applyThemeAndTypography();
  });

  document.getElementById("chkLatin").addEventListener("change", e => {
    persisted.settings.showLatin = e.target.checked;
    saveState();
  });

  document.getElementById("chkTranslation").addEventListener("change", e => {
    persisted.settings.showTranslation = e.target.checked;
    saveState();
  });

  document.getElementById("selQari").addEventListener("change", e => {
    persisted.settings.qariId = e.target.value;
    saveState();
    showToast(`Qari diubah ke ${getQariName(e.target.value)}`);
  });
}

function render() {
  renderTopBar();
  renderBottomNav();
  if (app.activeSurah !== null) {
    renderSurahDetail();
    return;
  }
  switch (app.tab) {
    case "bacaan": renderBacaan(); break;
    case "asmaul": renderAsmaul(); break;
    case "hafalan": renderHafalan(); break;
    case "bookmarks": renderBookmarks(); break;
    case "settings": renderSettings(); break;
    default: renderHome(); break;
  }
}

async function init() {
  applyThemeAndTypography();
  render();
  try {
    const res = await fetch("assets/data/juz_amma.json");
    const list = await res.json();
    for (const item of list) {
      app.juzData.set(item.surahNumber, item.ayahs);
    }
    app.dataLoaded = true;
    if (app.activeSurah !== null || app.tab === "hafalan") render();
  } catch {
    showToast("Gagal memuat data Juz Amma");
  }
}

init();
