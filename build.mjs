// Multiverse Atlas — static site generator.
//   node build.mjs            → dist/  (deployable site, one page per title per language)
//   node build.mjs --preview  → preview/ (single-file SPA per language, for the Claude preview)
// Set SITE_URL to your domain:  SITE_URL=https://www.example.com node build.mjs
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { TITLES, CHRONO, SHORT_ROUTE, DOOMSDAY_DATE, DOOMSDAY_DATE_BR, LAST_VERIFIED } from "./data/titles.mjs";
import { LANGS, LANG_KEYS, IDX, ROUTES, BRAND, S, IMP, IMP_DESC, LANES, TYPES, STATUSES, ERAS, META, COPY, FAQ, SOURCES } from "./data/i18n.mjs";
import { CHARACTERS, TEAMS } from "./data/characters.mjs";
import { MODEL_KEYS, MODELS, UI, VCOLS, ORBIT, STORY, FAMILIES, GROUP_TO_FAMILY, CHAR_COPY } from "./data/ui.mjs";

const PREVIEW = process.argv.includes("--preview");
const SITE = (process.env.SITE_URL || "https://multiverse-atlas.vercel.app").replace(/\/$/, "");
const OUT = PREVIEW ? "preview" : "dist";
const ROOT = path.dirname(new URL(import.meta.url).pathname);

// ───────── helpers ─────────
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tr = (o, l) => (o && typeof o === "object" && !Array.isArray(o) ? o[l] : o);
const ix = (arr, l) => (Array.isArray(arr) ? arr[IDX[l]] : arr);
const write = (p, s) => { const f = path.join(ROOT, OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const hash = (s) => crypto.createHash("md5").update(s).digest("hex").slice(0, 8);
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const safeUrl = (u) => { if (!/^https:\/\/[^\s"'<>]+$/.test(u)) throw new Error("Unsafe source URL: " + u); return u; };

const EXTRA = {
  nextLabel: { en: "2027–2028 · Next", pt: "2027–2028 · Depois", es: "2027–2028 · Después" },
  convLabel: { en: "Convergence", pt: "Convergência", es: "Convergencia" },
  infinity: { en: "Infinity Saga", pt: "Saga do Infinito", es: "Saga del Infinito" },
  multiverse: { en: "Multiverse Saga", pt: "Saga do Multiverso", es: "Saga del Multiverso" },
  spiders: { en: "↓ three Spider-Men meet (2021)", pt: "↓ os três Homens-Aranha se encontram (2021)", es: "↓ los tres Spider-Man se encuentran (2021)" },
  joins: { en: "↑ joins the MCU (2024)", pt: "↑ entra no MCU (2024)", es: "↑ entra al MCU (2024)" },
  hubText: { en: "Villain: Doctor Doom (Robert Downey Jr.). Heroes from Earth-616, Earth-828 and the Fox X-Men films.", pt: "Vilão: Doutor Destino (Robert Downey Jr.). Heróis da Terra-616, da Terra-828 e dos X-Men da Fox.", es: "Villano: Doctor Doom (Robert Downey Jr.). Héroes de la Tierra-616, la Tierra-828 y los X-Men de Fox." },
  earthWord: { en: "Earth-", pt: "Terra-", es: "Tierra-" },
  mapAria: { en: "Interactive transit map of Marvel movies and series. Use arrow keys to move and plus or minus to zoom.", pt: "Mapa interativo dos filmes e séries da Marvel. Use as setas para mover e mais ou menos para zoom.", es: "Mapa interactivo de las películas y series de Marvel. Usa las flechas para moverte y más o menos para el zoom." },
  noscript: { en: "The interactive map needs JavaScript. Every title is listed below.", pt: "O mapa interativo precisa de JavaScript. Todos os títulos estão listados abaixo.", es: "El mapa interactivo necesita JavaScript. Todos los títulos están abajo." },
  groups: { all: S.filter_all, mcu: { en: "MCU", pt: "MCU", es: "MCU" }, xmen: { en: "X-Men & Deadpool", pt: "X-Men e Deadpool", es: "X-Men y Deadpool" }, spider: { en: "Spider-Man & Sony", pt: "Homem-Aranha e Sony", es: "Spider-Man y Sony" }, ff: { en: "Fantastic Four", pt: "Quarteto Fantástico", es: "Los 4 Fantásticos" }, anim: { en: "Animation", pt: "Animações", es: "Animación" } },
  groupColor: { all: "#eef0f8", mcu: "#e8b647", xmen: "#4f7cff", spider: "#e5484d", ff: "#ff8a3d", anim: "#c6b3ff" },
  inRoute: { en: "In the 9-title short route", pt: "Está na rota curta de 9 títulos", es: "Está en la ruta corta de 9 títulos" },
  position: { en: "of {n} in release order", pt: "de {n} na ordem de lançamento", es: "de {n} en orden de estreno" },
  embedOpen: { en: "Open the full atlas", pt: "Abrir o atlas completo", es: "Abrir el atlas completo" },
  routesFr: { en: ["MCU films", "X-Men (Fox)", "Spider-Man (Sony + MCU)", "Fantastic Four", "Deadpool", "Sony universe", "Animation"], pt: ["Filmes do MCU", "X-Men (Fox)", "Homem-Aranha (Sony + MCU)", "Quarteto Fantástico", "Deadpool", "Universo Sony", "Animações"], es: ["Películas del MCU", "X-Men (Fox)", "Spider-Man (Sony + MCU)", "Los 4 Fantásticos", "Deadpool", "Universo Sony", "Animación"] },
  outside: { en: "Outside the timeline or on another Earth", pt: "Fora da linha do tempo ou em outra Terra", es: "Fuera de la línea temporal o en otra Tierra" },
  afterBlip: { en: "After the Blip · approximate", pt: "Depois do Blip · aproximado", es: "Después del Blip · aproximado" },
  status_k: { en: "Status", pt: "Status", es: "Estado" },
  date_k: { en: "Date", pt: "Data", es: "Fecha" },
  prod_k: { en: "Production", pt: "Produção", es: "Producción" },
  uni_k: { en: "Universe", pt: "Universo", es: "Universo" },
  embedCode: { en: "Map embed", pt: "Incorporar o mapa", es: "Insertar el mapa" },
  all_titles_h: { en: "All titles", pt: "Todos os títulos", es: "Todos los títulos" },
  checklist_all: { en: "Watched overall", pt: "Assistidos no total", es: "Vistos en total" },
  reset_yes: { en: "Yes, clear", pt: "Sim, apagar", es: "Sí, borrar" },
  reset_no: { en: "Keep", pt: "Manter", es: "Conservar" },
};

// ───────── derived data ─────────
const DEF_STUDIO = { mcu: "Marvel Studios", mcus: "Marvel Studios", anim: "Marvel Studios Animation", xmen: "20th Century Fox", dp: "20th Century Fox", ff: "20th Century Fox", raimi: "Sony Pictures", webb: "Sony Pictures", sony: "Sony Pictures", sv: "Sony Pictures Animation" };
const DEF_EARTH = { mcu: "616", mcus: "616", xmen: "10005", dp: "10005", sv: "1610" };
const dkey = (t) => t.d || `${t.y}-06-30`;
const RELEASE = [...TITLES].sort((a, b) => (dkey(a) < dkey(b) ? -1 : dkey(a) > dkey(b) ? 1 : 0));
const RI = Object.fromEntries(RELEASE.map((t, i) => [t.id, i]));
const CI = Object.fromEntries(CHRONO.map((id, i) => [id, i]));
const BY = Object.fromEntries(TITLES.map((t) => [t.id, t]));
const PAST = (t) => t.imp !== "q" && dkey(t) <= LAST_VERIFIED;

function fmtDate(d, l, style) {
  const dt = new Date(d + "T12:00:00Z");
  const loc = { en: "en-GB", pt: "pt-BR", es: "es-419" }[l];
  const o = style === "short" ? { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" } : { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" };
  return new Intl.DateTimeFormat(loc, o).format(dt).replace(/\./g, "").replace(/ de /g, " ");
}
const locDate = (t, l) => (t.dloc && t.dloc[l]) || t.d || null;
const rawEarth = (t) => (t.earth !== undefined ? t.earth : DEF_EARTH[t.lane] || "");
function earthText(t, l) {
  const e = rawEarth(t);
  if (Array.isArray(e)) return ix(e, l);
  return e ? EXTRA.earthWord[l] + e : tr(LANES[t.lane].sub, l);
}
const MONTHS = { pt: { Jan: "jan", Feb: "fev", Mar: "mar", Apr: "abr", May: "mai", Jun: "jun", Jul: "jul", Aug: "ago", Sep: "set", Oct: "out", Nov: "nov", Dec: "dez" }, es: { Jan: "ene", Feb: "feb", Mar: "mar", Apr: "abr", May: "may", Jun: "jun", Jul: "jul", Aug: "ago", Sep: "sept", Oct: "oct", Nov: "nov", Dec: "dic" } };
const locMonths = (y, l) => (MONTHS[l] ? String(y).replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (m) => MONTHS[l][m]) : String(y));
function titleData(t, l) {
  const name = ix(t.t, l), dd = locDate(t, l);
  const alt = [...new Set(t.t.filter((x) => x !== name))];
  return {
    id: t.id, t: name, alt, type: t.type, y: t.y, d: t.d || null,
    dshort: dd ? fmtDate(dd, l, "short") : String(t.y), dlong: dd ? fmtDate(dd, l, "long") : String(t.y),
    lane: t.lane, imp: t.imp, earthTxt: earthText(t, l), phase: t.phase || null,
    studio: t.studio || DEF_STUDIO[t.lane], cast: ix(t.cast, l), foe: ix(t.foe, l), links: t.links || [],
    syn: ix(t.syn, l), why: ix(t.why, l), post: t.post ? ix(t.post, l) : null, ri: RI[t.id], ci: CI[t.id] ?? -1, hub: !!t.hub,
  };
}
const clientData = (l) => ({ titles: TITLES.map((t) => titleData(t, l)) });

// ───────── characters ─────────
const FAM_ORDER = Object.keys(FAMILIES);
const famOf = (c) => GROUP_TO_FAMILY[c.group] || "avengers";
const CH_BY = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));
const charApps = (c) => c.apps.filter((a) => BY[a.t]).sort((a, b) => RI[a.t] - RI[b.t]);
const CHARS_IN = {};
for (const c of CHARACTERS) for (const a of c.apps) (CHARS_IN[a.t] = CHARS_IN[a.t] || []).push({ c, a });
const ROLE_RANK = { lead: 0, support: 1, cameo: 2, post: 3 };
const normTxt = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const charName = (c, l) => tr(c.name, l);
const charHero = (c, l) => (c.hero ? tr(c.hero, l) : "");
const charSort = (l) => [...CHARACTERS].sort((a, b) => charName(a, l).localeCompare(charName(b, l), LANGS[l].html));
const initials = (s) => s.replace(/[^A-Za-zÀ-ÿ' -]/g, "").split(/[\s-]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
function charClient(c, l) {
  return {
    id: c.id, n: charName(c, l), h: charHero(c, l) || null, g: famOf(c), b: tr(c.blurb, l) || "",
    deb: c.debut && c.debut.issue ? `${c.debut.issue} (${c.debut.year})` : "", tm: teamNames(c, l),
    dd: { s: c.doomsday?.status || "none", note: c.doomsday?.note ? tr(c.doomsday.note, l) : "" },
    v: c.versions.map((v) => [v.actor, v.earth || "", v.medium || "live", v.note ? tr(v.note, l) : ""]),
    apps: charApps(c).map((a) => [a.t, a.v || 0, a.role, a.note ? tr(a.note, l) : ""]),
  };
}
const teamNames = (c, l) => (c.teams || []).map((k) => tr(TEAMS[k], l) || k);
const charsData = (l) => ({ chars: CHARACTERS.map((c) => charClient(c, l)) });

// ───────── URLs ─────────
const pagePath = (key, l) => {
  const pre = LANGS[l].prefix;
  if (key === "home") return pre + "/";
  return `${pre}/${ROUTES[key][l]}/`;
};
const titlePath = (id, l) => `${LANGS[l].prefix}/${ROUTES.title[l]}/${id}/`;
const charPath = (id, l) => `${LANGS[l].prefix}/${ROUTES.character[l]}/${id}/`;
const abs = (p) => SITE + p;
const HREF = {
  page: (key, l) => (PREVIEW ? `#${key}` : pagePath(key, l)),
  title: (id, l) => (PREVIEW ? `#t-${id}` : titlePath(id, l)),
  char: (id, l) => (PREVIEW ? `#c-${id}` : charPath(id, l)),
  lang: (l, key, id) => (PREVIEW ? `${l}.html` : id ? (key === "character" ? charPath(id, l) : titlePath(id, l)) : key === "embed" ? `${LANGS[l].prefix}/embed/` : pagePath(ROUTES[key] && key !== "title" && key !== "character" ? key : "home", l)),
};

// ───────── assets ─────────
const CSS_SRC = fs.readFileSync(path.join(ROOT, "src/styles.css"), "utf8");
const JS_SRC = fs.readFileSync(path.join(ROOT, "src/app.js"), "utf8");
const FONTS = [
  ["Big Shoulders Display", 700, "big-shoulders-display", "big-shoulders-display-latin-700-normal.woff2"],
  ["Big Shoulders Display", 800, "big-shoulders-display", "big-shoulders-display-latin-800-normal.woff2"],
  ["IBM Plex Sans", 400, "ibm-plex-sans", "ibm-plex-sans-latin-400-normal.woff2"],
  ["IBM Plex Sans", 500, "ibm-plex-sans", "ibm-plex-sans-latin-500-normal.woff2"],
  ["IBM Plex Sans", 600, "ibm-plex-sans", "ibm-plex-sans-latin-600-normal.woff2"],
  ["IBM Plex Sans", 700, "ibm-plex-sans", "ibm-plex-sans-latin-700-normal.woff2"],
  ["IBM Plex Mono", 500, "ibm-plex-mono", "ibm-plex-mono-latin-500-normal.woff2"],
  ["IBM Plex Mono", 600, "ibm-plex-mono", "ibm-plex-mono-latin-600-normal.woff2"],
  ["IBM Plex Mono", 700, "ibm-plex-mono", "ibm-plex-mono-latin-700-normal.woff2"],
];
const FONT_FACES = FONTS.map(([fam, w, , file]) => `@font-face{font-family:"${fam}";font-style:normal;font-weight:${w};font-display:swap;src:url(/assets/fonts/${file}) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2199,U+2212,U+2215,U+FEFF,U+FFFD}`).join("\n");
const SITE_CSS = FONT_FACES + "\n" + CSS_SRC;
// Runs before the map paints: shows the model chooser only to first-time visitors.
const BOOT_SRC = `(function(){var a=document.getElementById("atlas");if(!a)return;var s="choose";try{if(JSON.parse(localStorage.getItem("atlas:v1:model")))s="view"}catch(e){}if(/[?&]view=/.test(location.search))s="view";a.setAttribute("data-state",s)})();`;
const CSS_V = hash(SITE_CSS), JS_V = hash(JS_SRC), BOOT_V = hash(BOOT_SRC);

const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="#e8b647" stroke-width="2.5"/><ellipse cx="20" cy="20" rx="17" ry="7" fill="none" stroke="#2ec4d6" stroke-width="2" transform="rotate(-28 20 20)"/><ellipse cx="20" cy="20" rx="17" ry="7" fill="none" stroke="#e5484d" stroke-width="2" transform="rotate(32 20 20)"/><circle cx="20" cy="20" r="4.5" fill="#3fcf7e"/></svg>`;
const ICONS = {
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>`,
  fit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/></svg>`,
  open: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
};

// ───────── shared fragments ─────────
const NAV = ["home", "doomsday", "watch", "characters", "multiverse", "upcoming", "checklist", "about"];
const NAVKEY = { home: "nav_map", doomsday: "nav_doomsday", watch: "nav_watch", characters: "nav_characters", multiverse: "nav_multiverse", upcoming: "nav_upcoming", checklist: "nav_checklist", about: "nav_about" };
const impPill = (k, l, prefix = "") => `<span class="pill" style="--c:${IMP[k].color}"><i class="dot${k === "q" ? " hollow" : ""}" style="--c:${IMP[k].color}"></i>${esc(prefix)}${esc(IMP[k][l])}</span>`;
const dotI = (k) => `<i class="dot${k === "q" ? " hollow" : ""}" style="--c:${IMP[k].color}"></i>`;
const laneName = (t, l) => tr(LANES[t.lane], l);
const yearLabel = (t, l) => (t.d && t.y >= 2026 ? fmtDate(locDate(t, l), l, "short") : String(t.y));

function header(l, key, id) {
  const nav = NAV.map((k) => `<a href="${HREF.page(k, l)}"${k === key ? ' aria-current="page"' : ""}>${esc(S[NAVKEY[k]][l])}</a>`).join("");
  const langs = LANG_KEYS.map((x) => `<a href="${HREF.lang(x, key, id)}" hreflang="${LANGS[x].hreflang}" lang="${LANGS[x].html}" aria-current="${x === l}" title="${esc(LANGS[x].name)}">${LANGS[x].short}</a>`).join("");
  return `<a class="skip" href="#main">${esc(S.skip[l])}</a>
<header class="hdr"><div class="wrap hdr-in">
<a class="brand" href="${HREF.page("home", l)}">${LOGO}<b>${esc(BRAND[l])}</b></a>
<nav class="nav" id="nav" aria-label="${esc(S.menu[l])}">${nav}<div class="langs nav-langs" role="group" aria-label="${esc(S.language[l])}">${langs}</div></nav>
<a class="progress-chip" href="${HREF.page("checklist", l)}"><i></i><span></span></a>
<div class="langs hdr-langs" role="group" aria-label="${esc(S.language[l])}">${langs}</div>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">${esc(S.menu[l])}</button>
</div></header>
<div id="lang-banner" class="lang-banner" hidden><div class="wrap"><span></span><a href="#"></a><button type="button">${esc(S.dismiss[l])}</button></div></div>`;
}
function footer(l) {
  const links = NAV.map((k) => `<li><a href="${HREF.page(k, l)}">${esc(S[NAVKEY[k]][l])}</a></li>`).join("");
  const langs = LANG_KEYS.map((x) => `<li><a href="${HREF.lang(x, "home")}" hreflang="${LANGS[x].hreflang}">${esc(LANGS[x].name)}</a></li>`).join("");
  return `<footer class="ftr"><div class="wrap ftr-in">
<div><h2>${esc(BRAND[l])}</h2><p>${esc(S.tagline[l])}. ${esc(S.verified[l])} ${esc(fmtDate(LAST_VERIFIED, l, "long"))}.</p></div>
<div><h2>${esc(S.menu[l])}</h2><ul>${links}</ul></div>
<div><h2>${esc(S.language[l])}</h2><ul>${langs}</ul></div>
<p class="fine">${esc(S.disclaimer[l])}</p>
</div></footer>`;
}
function drawer(l) {
  return `<div id="scrim" class="scrim"></div>
<aside id="drawer" class="drawer" role="dialog" aria-modal="false" aria-labelledby="drawer-title" aria-hidden="true">
<div class="drawer-top"><button class="icon-btn" type="button" data-close aria-label="${esc(S.close[l])}">${ICONS.close}</button><span class="grow"></span>
<button class="icon-btn" type="button" data-share aria-label="${esc(S.share[l])}">${ICONS.share}</button>
<a class="icon-btn" data-full href="#" aria-label="${esc(S.open_page[l])}">${ICONS.open}</a></div>
<div class="drawer-body"></div></aside>
<div id="toast" class="toast" role="status" aria-live="polite"></div>`;
}
function countdownCard(l) {
  return `<div class="countdown" data-cd><div class="kicker">${esc(EXTRA.convLabel[l])}</div><div class="cd-title">${esc(S.countdown_title[l])}</div>
<div class="cd-nums"><div><b data-d>—</b><span>${esc(S.days[l])}</span></div><div><b data-h>—</b><span>${esc(S.hours[l])}</span></div><div><b data-m>—</b><span>${esc(S.minutes[l])}</span></div></div>
<div class="cd-date">${esc(S.date_us[l])}</div></div>`;
}
function card(t, l) {
  return `<a class="card" href="${HREF.title(t.id, l)}" data-id="${t.id}" style="--c:${LANES[t.lane].color}">
<span class="meta">${esc(yearLabel(t, l))} · ${esc(laneName(t, l))} · ${esc(TYPES[t.type][l])}</span>
<h3>${esc(ix(t.t, l))}</h3><p>${esc(ix(t.syn, l))}</p>
<span class="row">${impPill(t.imp, l)}<span class="seen">${ICONS.check.replace("<svg", '<svg width="14" height="14"')}${esc(STATUSES[0][l])}</span></span></a>`;
}
function routeList(l, withChecks = true) {
  return `<div class="route">${SHORT_ROUTE.map((id, i) => {
    const t = BY[id];
    return `<a href="${HREF.title(id, l)}" data-id="${id}"><span class="n">${i + 1}</span><span><b>${esc(ix(t.t, l))}</b><small>${esc(ix(t.why, l))}</small></span><span class="side">${withChecks ? `<span class="chk" aria-hidden="true">${ICONS.check}</span>` : `<span class="y">${t.y}</span>`}</span></a>`;
  }).join("")}</div>`;
}
function faqBlock(l, items = FAQ) {
  return `<div class="faq">${items.map((f) => `<details><summary>${esc(f.q[l])}</summary><p>${esc(f.a[l])}</p></details>`).join("")}</div>`;
}
function sectionHead(h, p, id) {
  return `<div class="section-head"><h2${id ? ` id="${id}"` : ""}>${esc(h)}</h2>${p ? `<p>${esc(p)}</p>` : ""}</div>`;
}
function pageHero(c, l, extra = "") {
  return `<section class="hero wrap"><div class="hero-grid"><div><div class="kicker">${esc(c.kicker[l])}</div><h1>${esc(c.h1[l])}</h1><p class="lede">${esc(c.lede[l])}</p></div>${extra}</div></section>`;
}

// Small pictograms for the six models (original drawings, no artwork).
const THUMBS = {
  vertical: `<svg viewBox="0 0 120 72" aria-hidden="true"><g stroke-width="4" stroke-linecap="round"><path d="M22 8v56" stroke="#E8B647"/><path d="M48 8v56" stroke="#2EC4D6"/><path d="M74 8v56" stroke="#E5484D"/><path d="M100 8v56" stroke="#4F7CFF"/></g><g fill="#070912" stroke-width="3"><circle cx="22" cy="20" r="5" stroke="#E8B647"/><circle cx="22" cy="44" r="5" stroke="#E8B647"/><circle cx="48" cy="32" r="5" stroke="#2EC4D6"/><circle cx="74" cy="14" r="5" stroke="#E5484D"/><circle cx="74" cy="52" r="5" stroke="#E5484D"/><circle cx="100" cy="26" r="5" stroke="#4F7CFF"/></g></svg>`,
  metro: `<svg viewBox="0 0 120 72" aria-hidden="true"><g stroke-width="4" stroke-linecap="round" fill="none"><path d="M6 18h60l14 14" stroke="#E5484D"/><path d="M6 36h74" stroke="#E8B647"/><path d="M6 54h60l14-14" stroke="#4F7CFF"/></g><rect x="82" y="14" width="30" height="44" rx="8" fill="#11261b" stroke="#3FCF7E" stroke-width="3"/><g fill="#070912" stroke-width="3"><circle cx="24" cy="18" r="5" stroke="#E5484D"/><circle cx="44" cy="36" r="5" stroke="#E8B647"/><circle cx="30" cy="54" r="5" stroke="#4F7CFF"/></g></svg>`,
  lanes: `<svg viewBox="0 0 120 72" aria-hidden="true"><g stroke-width="3" stroke-linecap="round"><path d="M28 16h86" stroke="#E8B647"/><path d="M28 36h86" stroke="#2EC4D6"/><path d="M28 56h86" stroke="#4F7CFF"/></g><g fill="#151b33" stroke-width="2"><rect x="4" y="9" width="18" height="14" rx="3" stroke="#E8B647"/><rect x="4" y="29" width="18" height="14" rx="3" stroke="#2EC4D6"/><rect x="4" y="49" width="18" height="14" rx="3" stroke="#4F7CFF"/><rect x="36" y="9" width="20" height="14" rx="3" stroke="#E8B647"/><rect x="66" y="9" width="20" height="14" rx="3" stroke="#E8B647"/><rect x="52" y="29" width="20" height="14" rx="3" stroke="#2EC4D6"/><rect x="88" y="49" width="20" height="14" rx="3" stroke="#4F7CFF"/></g></svg>`,
  orbit: `<svg viewBox="0 0 120 72" aria-hidden="true"><g fill="none" stroke="#323b60" stroke-dasharray="2 3"><circle cx="60" cy="36" r="32"/><circle cx="60" cy="36" r="21"/></g><g fill="none" stroke-width="2.5" opacity=".8"><path d="M60 4c22 4 30 20 20 32" stroke="#E8B647"/><path d="M28 40c4 18 22 26 30 12" stroke="#4F7CFF"/><path d="M86 56c-6 8-16 6-18-4" stroke="#E5484D"/></g><circle cx="60" cy="36" r="9" fill="#11261b" stroke="#3FCF7E" stroke-width="3"/><g fill="#E8B647"><circle cx="76" cy="12" r="3"/><circle cx="82" cy="28" r="3"/></g><circle cx="34" cy="56" r="3" fill="#4F7CFF"/><circle cx="84" cy="60" r="3" fill="#E5484D"/></svg>`,
  story: `<svg viewBox="0 0 120 72" aria-hidden="true"><rect x="4" y="6" width="56" height="60" rx="6" fill="#10152a" stroke="#323b60" stroke-width="2"/><g stroke-width="3" stroke-linecap="round"><path d="M12 26h40" stroke="#E8B647"/><path d="M12 42h40" stroke="#2EC4D6"/></g><circle cx="32" cy="26" r="5" fill="#E8B647"/><circle cx="24" cy="42" r="4" fill="#2EC4D6" opacity=".4"/><g fill="#151b33" stroke="#3FCF7E" stroke-width="2"><rect x="68" y="10" width="48" height="22" rx="4"/></g><g fill="#151b33" stroke="#323b60" stroke-width="2"><rect x="68" y="40" width="48" height="22" rx="4"/></g><g stroke="#c4c9de" stroke-width="2" stroke-linecap="round"><path d="M74 18h30M74 24h22"/></g></svg>`,
  eras: `<svg viewBox="0 0 120 72" aria-hidden="true"><g stroke-width="2" fill="#151b33"><rect x="6" y="6" width="32" height="18" rx="4" stroke="#323b60"/><rect x="44" y="6" width="32" height="18" rx="4" stroke="#323b60"/><rect x="82" y="6" width="32" height="18" rx="4" stroke="#323b60"/><rect x="6" y="28" width="32" height="18" rx="4" stroke="#323b60"/><rect x="44" y="28" width="32" height="18" rx="4" stroke="#E8B647"/><rect x="82" y="28" width="32" height="18" rx="4" stroke="#323b60"/><rect x="6" y="50" width="32" height="18" rx="4" stroke="#323b60"/><rect x="44" y="50" width="32" height="18" rx="4" stroke="#3FCF7E"/><rect x="82" y="50" width="32" height="18" rx="4" stroke="#323b60"/></g><g stroke-width="3"><path d="M50 40h8" stroke="#E8B647"/><path d="M58 40h8" stroke="#2EC4D6"/><path d="M66 40h4" stroke="#4F7CFF"/></g></svg>`,
};

// The transit map frame: a still preview on the page; a click opens it full screen (only there do wheel and drag move the map).
function metroFrame(l, embed = false) {
  return `<div id="map-frame" class="map-frame metro${embed ? " embed" : ""}">
<div class="fs-bar"><b>${esc(UI.fs_title[l])}</b><span class="fs-hint">${esc(UI.fs_hint[l])}</span><button class="btn" type="button" data-fs-close>${ICONS.close}<span>${esc(S.close[l])}</span></button></div>
<div id="map" class="map-viewport" tabindex="0" role="application" aria-label="${esc(EXTRA.mapAria[l])}">
<div class="map-world"></div>
<div class="map-jump"><button type="button" data-jump="start">2000</button><button type="button" data-jump="avengers-endgame">2019</button><button type="button" data-jump="doomsday">${esc(UI.hub_short[l])}</button></div>
<div class="map-controls"><button type="button" data-zoom="in" aria-label="${esc(S.zoom_in[l])}">${ICONS.plus}</button><button type="button" data-zoom="out" aria-label="${esc(S.zoom_out[l])}">${ICONS.minus}</button><button type="button" data-zoom="fit" aria-label="${esc(S.zoom_fit[l])}">${ICONS.fit}</button></div>
</div>
<button class="map-cover" type="button"><span class="cover-cta">${ICONS.fit}<span><b>${esc(UI.open_full[l])}</b><small>${esc(UI.open_full_sub[l])}</small></span></span></button>
</div>`;
}
function followSelect(l) {
  const by = {};
  for (const c of charSort(l)) (by[famOf(c)] = by[famOf(c)] || []).push(c);
  const groups = FAM_ORDER.filter((f) => by[f]).map((f) => `<optgroup label="${esc(FAMILIES[f][l])}">${by[f].map((c) => `<option value="${c.id}">${esc(charName(c, l))}${charHero(c, l) ? ` (${esc(charHero(c, l))})` : ""}</option>`).join("")}</optgroup>`).join("");
  return `<label class="follow"><span class="sr-only">${esc(UI.follow_label[l])}</span><select id="follow"><option value="">${esc(UI.follow_label[l])}…</option>${groups}</select></label>`;
}

// ───────── pages ─────────
function homeBody(l) {
  const c = COPY.home;
  const h1 = esc(c.h1[l]).replace(/(Marvel)/, "<em>$1</em>");
  const groups = Object.keys(EXTRA.groups).map((g, i) => `<button class="chip" type="button" data-group="${g}" aria-pressed="${i === 0}"><span class="sw" style="background:${EXTRA.groupColor[g]}"></span>${esc(EXTRA.groups[g][l])}</button>`).join("");
  const legend = Object.keys(IMP).map((k) => `<span>${dotI(k)}${esc(IMP[k][l])}</span>`).join("");
  const picks = MODEL_KEYS.map((k, i) => `<button type="button" class="pick" data-pick="${k}">${THUMBS[k]}<span class="pick-n"><b>${i + 1}</b>${esc(MODELS[k].full[l])}</span><span class="pick-d">${esc(MODELS[k].d[l])}</span>${MODELS[k].tag ? `<em>${esc(MODELS[k].tag[l])}</em>` : ""}</button>`).join("");
  const tabs = MODEL_KEYS.map((k, i) => `<button type="button" role="tab" id="tab-${k}" data-model="${k}" aria-selected="false" aria-controls="m-${k}" tabindex="${i ? -1 : 0}"><b>${i + 1}</b>${esc(MODELS[k].n[l])}</button>`).join("");
  const panels = MODEL_KEYS.map((k) => `<div class="mdl mdl-${k}" data-m="${k}" id="m-${k}" role="tabpanel" aria-labelledby="tab-${k}" tabindex="-1" hidden>${k === "metro" ? metroFrame(l) : ""}</div>`).join("");
  return `<section class="hero wrap"><div class="hero-grid"><div>
<div class="kicker">${esc(c.kicker[l])}</div><h1>${h1}</h1><p class="lede">${esc(c.lede[l])}</p>
<div class="ctas"><a class="btn primary" href="${HREF.page("doomsday", l)}">${esc(S.read_guide[l])}</a><a class="btn" href="#index">${esc(S.watch_all[l])}</a></div>
</div>${countdownCard(l)}</div></section>
<section id="atlas" class="atlas" data-state="boot" aria-labelledby="atlas-h">
${PREVIEW ? `<script>${BOOT_SRC}</script>` : `<script src="/assets/boot.js?v=${BOOT_V}"></script>`}
<div id="atlas-top" class="wrap"><h2 id="atlas-h" class="sr-only">${esc(S.tagline[l])}</h2></div>
<div id="chooser" class="wrap chooser"><div class="chooser-head"><h2>${esc(UI.choose_h[l])}</h2><p>${esc(UI.choose_p[l])}</p></div><div class="picks">${picks}</div></div>
<div class="wrap atlas-ui">
<div class="mtabs-row"><div class="mtabs" role="tablist" aria-label="${esc(UI.models_label[l])}">${tabs}</div><button type="button" class="linkbtn" data-choose>${esc(UI.see_all[l])}</button></div>
<div class="toolbar">
<label class="search"><span class="sr-only">${esc(S.search_label[l])}</span>${ICONS.search}<input id="q" type="search" placeholder="${esc(S.search[l])}" autocomplete="off"></label>
${followSelect(l)}
<label class="toggle" for="ess"><input id="ess" type="checkbox">${esc(S.filter_essential[l])}</label>
<label class="toggle" for="spoil"><input id="spoil" type="checkbox" checked>${esc(S.spoilers[l])}</label>
</div>
<div class="filters" role="group">${groups}</div>
<div id="follow-bar" class="follow-bar" hidden></div>
</div>
<div id="stage" class="stage">${panels}</div>
<noscript><div class="wrap"><p class="note">${esc(EXTRA.noscript[l])}</p></div></noscript>
<div class="wrap atlas-legend"><div class="legend">${legend}</div></div>
</section>
<section id="index" class="section wrap" aria-labelledby="index-h">
<div class="index-head"><h2 id="index-h" style="font:800 clamp(34px,4.6vw,56px)/.95 var(--display);text-transform:uppercase">${esc(c.explore_h[l])}</h2>
<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span id="count" class="count">${TITLES.length} ${esc(S.results[l])}</span>
<label><span class="sr-only">${esc(S.sort_release[l])}</span><select id="sort" class="sort"><option value="release">${esc(S.sort_release[l])}</option><option value="chrono">${esc(S.sort_chrono[l])}</option></select></label></div></div>
<div id="cards" class="cards">${RELEASE.map((t) => card(t, l)).join("")}</div>
<p id="empty" class="empty" hidden>${esc(S.no_results[l])}</p>
</section>
<section class="section wrap">${sectionHead(COPY.doomsday.route_h[l], COPY.doomsday.route_p[l])}${routeList(l)}</section>
<section class="section wrap">${sectionHead(c.rules_h[l])}<div class="grid-3">${c.rules.map((r) => `<div class="box"><h3>${esc(r.h[l])}</h3><p>${esc(r.p[l])}</p></div>`).join("")}</div></section>
<section class="section wrap">${sectionHead(c.faq_h[l])}${faqBlock(l)}</section>`;
}

function doomsdayBody(l) {
  const c = COPY.doomsday;
  const deeper = RELEASE.filter((t) => t.imp === "m" && PAST(t)).map((t) => card(t, l)).join("");
  return `${pageHero(c, l, countdownCard(l))}
<section class="wrap"><div class="facts-row">${c.facts.map((f) => `<div><span class="kicker">${esc(f.k[l])}</span><b>${esc(f.v[l])}</b><span>${esc(f.s[l])}</span></div>`).join("")}</div></section>
<section class="section wrap">${sectionHead(c.route_h[l], c.route_p[l])}${routeList(l)}<p class="note" style="margin-top:16px">${esc(c.route_bonus[l])}</p></section>
<section class="section wrap">${sectionHead(c.deeper_h[l])}<div class="cards">${deeper}</div></section>
<section class="section wrap">${sectionHead(c.doom_h[l])}<p style="max-width:72ch;color:var(--fg-2);font-size:18px">${esc(c.doom_p[l])}</p></section>
<section class="section wrap">${sectionHead(c.cast_h[l], c.cast_p[l])}
<div class="cast">${c.groups.map((g) => `<div class="box" style="--c:${g.color}">${g.u ? `<span class="u">${esc(EXTRA.earthWord[l])}${g.u}</span>` : ""}<h3>${esc(g.h[l])}</h3><ul>${g.m.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>`).join("")}</div>
<div class="grid-2" style="margin-top:16px"><div class="box" style="border:1.5px dashed #ffd84a"><h3>${esc(c.press_h[l])}</h3><ul>${c.press_m.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>
<div class="box" style="border:1.5px dashed #8a8fa8"><h3>${esc(c.expected_h[l])}</h3><ul>${c.expected_m[l].map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div></div></section>
<section class="section wrap">${sectionHead(c.truth_h[l])}<div class="truth">${c.truth.map((x) => `<div style="--c:${{ ok: "#3fcf7e", shown: "#2ec4d6", inf: "#ffd84a", theory: "#ff9838" }[x.k]}"><h3>${esc(x.h[l])}</h3><p>${esc(x.p[l])}</p></div>`).join("")}</div></section>
<section class="section wrap">${sectionHead(c.timeline_h[l])}<div class="tl">${c.timeline.map((x) => `<div><b>${esc(locMonths(x.y, l))}</b><span>${esc(x.t[l])}</span></div>`).join("")}</div></section>
<section class="section wrap">${sectionHead(c.unknown_h[l])}<div class="box"><ul>${c.unknown[l].map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></section>
<section class="section wrap">${sectionHead(COPY.home.faq_h[l])}${faqBlock(l)}</section>`;
}

function olistRelease(l) {
  return `<div class="olist">${RELEASE.map((t, i) => `<a href="${HREF.title(t.id, l)}" data-id="${t.id}"><span class="n">${String(i + 1).padStart(2, "0")}</span><span>${esc(ix(t.t, l))}</span><span class="y">${dotI(t.imp)}${esc(yearLabel(t, l))}</span></a>`).join("")}</div>`;
}
function olistChrono(l) {
  const endIdx = CHRONO.indexOf("avengers-endgame");
  const rows = CHRONO.map((id, i) => {
    const t = BY[id];
    const sep = i === endIdx + 1 ? `<div class="sep">${esc(EXTRA.afterBlip[l])}</div>` : "";
    return `${sep}<a href="${HREF.title(id, l)}" data-id="${id}"><span class="n">${String(i + 1).padStart(2, "0")}</span><span>${esc(ix(t.t, l))}</span><span class="y">${dotI(t.imp)}${t.y}</span></a>`;
  }).join("");
  const out = ["loki-season-1", "loki-season-2", "what-if", "deadpool-and-wolverine", "the-fantastic-four-first-steps"].map((id) => {
    const t = BY[id];
    return `<a href="${HREF.title(id, l)}" data-id="${id}"><span class="n">·</span><span>${esc(ix(t.t, l))}</span><span class="y">${dotI(t.imp)}${t.y}</span></a>`;
  }).join("");
  return `<div class="olist">${rows}<div class="sep" style="color:#a86bff">${esc(EXTRA.outside[l])}</div>${out}</div>`;
}
function watchBody(l) {
  const c = COPY.watch;
  const fr = [["mcu"], ["xmen"], ["raimi", "webb", "mcuSpider"], ["ff"], ["dp"], ["sony"], ["anim", "sv"]];
  const spiderMcu = ["captain-america-civil-war", "spider-man-homecoming", "spider-man-far-from-home", "spider-man-no-way-home", "spider-man-brand-new-day"];
  const lists = fr.map((lanes, i) => {
    let items = RELEASE.filter((t) => lanes.includes(t.lane) && PAST(t));
    if (lanes.includes("mcuSpider")) items = RELEASE.filter((t) => (["raimi", "webb"].includes(t.lane) || spiderMcu.includes(t.id)) && PAST(t));
    if (lanes[0] === "mcu") items = items.filter((t) => t.type === "film");
    return `<div class="box"><h3>${esc(EXTRA.routesFr[l][i])}</h3><ol>${items.map((t) => `<li><a href="${HREF.title(t.id, l)}">${esc(ix(t.t, l))}</a> <span class="mono" style="color:var(--muted);font-size:13px">${t.y}</span></li>`).join("")}</ol></div>`;
  }).join("");
  return `${pageHero(c, l)}
<section class="section wrap">${sectionHead(COPY.doomsday.route_h[l], COPY.doomsday.route_p[l])}${routeList(l)}</section>
<section class="section wrap"><div class="grid-2" style="align-items:start">
<div>${sectionHead(c.release_h[l])}${olistRelease(l)}</div>
<div>${sectionHead(c.chrono_h[l], c.chrono_p[l])}${olistChrono(l)}</div></div></section>
<section class="section wrap">${sectionHead(c.routes_h[l])}<div class="grid-3" style="align-items:start">${lists}</div></section>`;
}

function multiverseBody(l) {
  const c = COPY.multiverse;
  return `${pageHero(c, l)}
<section class="section wrap"><div class="steps">${c.steps.map((s) => `<div><h3>${esc(s.h[l])}</h3><p>${esc(s.p[l])}</p></div>`).join("")}</div></section>
<section class="section wrap">${sectionHead(c.terms_h[l])}<div class="grid-3">${c.terms.map((s) => `<div class="box"><h3>${esc(s.h[l])}</h3><p>${esc(s.p[l])}</p></div>`).join("")}</div></section>
<section class="section wrap">${sectionHead(c.earths_h[l])}<div class="earths">${c.earths.map((e) => `<div style="--c:${e.color}"><b>${esc(EXTRA.earthWord[l])}${e.n}</b><span>${esc(e.p[l])}</span></div>`).join("")}</div>
<p class="note" style="margin-top:18px">${esc(c.note[l])}</p></section>`;
}

function upcomingBody(l) {
  const c = COPY.upcoming;
  const colors = { confirmed: "#3fcf7e", production: "#2ec4d6", announced: "#e8b647" };
  const groups = c.groups.map((g) => `<div class="status-h" style="--c:${colors[g.k]}"><h3>${esc(g.h[l])}</h3><span>${esc(g.d[l])}</span></div>
<div class="table-wrap"><table class="table"><thead><tr><th>${esc(EXTRA.prod_k[l])}</th><th>${esc(EXTRA.date_k[l])}</th><th>${esc(EXTRA.status_k[l])}</th><th>${esc(EXTRA.uni_k[l])}</th><th>${esc(S.need[l])}</th></tr></thead><tbody>
${g.ids.map((id) => { const t = BY[id]; return `<tr><td><a href="${HREF.title(id, l)}" data-id="${id}">${esc(ix(t.t, l))}</a></td><td class="d">${esc(t.d ? fmtDate(locDate(t, l), l, "short") : String(t.y))}</td><td>${esc(g.st[id][l])}</td><td>${esc(laneName(t, l))}</td><td>${impPill(t.imp, l)}</td></tr>`; }).join("")}
</tbody></table></div>`).join("");
  return `${pageHero(c, l)}
<section class="section wrap">${groups}
<div class="status-h" style="--c:#8a8fa8"><h3>${esc(c.undated_h[l])}</h3></div><p class="note">${esc(c.undated_p[l])}</p>
<div class="status-h" style="--c:#ff9838"><h3>${esc(c.rumors_h[l])}</h3></div><div class="box" style="border:1.5px dashed #ff9838"><ul>${c.rumors[l].map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div></section>`;
}

function checklistBody(l) {
  const c = COPY.checklist;
  const rows = RELEASE.map((t) => `<div class="crow" data-sid="${t.id}" style="--c:${LANES[t.lane].color}"><div><a href="${HREF.title(t.id, l)}" data-id="${t.id}">${esc(ix(t.t, l))}</a>
<div class="meta"><span>${esc(yearLabel(t, l))}</span><span>${esc(laneName(t, l))}</span><span style="display:inline-flex;align-items:center;gap:6px">${dotI(t.imp)}${esc(IMP[t.imp][l])}</span></div></div>
<div class="sbtns">${STATUSES.map((s) => `<button class="sbtn" type="button" data-s="${s.k}" aria-pressed="false">${esc(s[l])}</button>`).join("")}</div></div>`).join("");
  return `${pageHero(c, l)}
<section class="wrap"><div class="ready">
<div class="meter" id="m-ess" style="--c:#ff5a5a"><span class="kicker">${esc(S.short_route[l])} · ${esc(c.ready[l])}</span><br><b>0/${SHORT_ROUTE.length}</b><div class="bar"><i></i></div></div>
<div class="meter" id="m-all"><span class="kicker">${esc(EXTRA.checklist_all[l])}</span><br><b>0/${TITLES.length}</b><div class="bar"><i></i></div></div>
</div>
<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding-block:18px"><span class="mono" style="color:var(--muted);font-size:13px">${esc(S.saved_local[l])}</span>
<button id="reset" class="btn" type="button">${esc(S.reset[l])}</button>
<span id="reset-confirm" hidden style="display:inline-flex;gap:8px;align-items:center"><span>${esc(S.reset_confirm[l])}</span><button class="btn" type="button" data-yes>${esc(EXTRA.reset_yes[l])}</button><button class="btn" type="button" data-no>${esc(EXTRA.reset_no[l])}</button></span></div></section>
<section class="wrap" style="padding-bottom:64px"><div id="clist" class="clist">${rows}</div></section>`;
}

function aboutBody(l) {
  const c = COPY.about;
  const code = `<iframe src="${SITE}${LANGS[l].prefix}/embed/" title="${BRAND[l]}" width="100%" height="560" style="border:0;border-radius:12px" loading="lazy"></iframe>\n<p><a href="${SITE}${pagePath("home", l)}">${BRAND[l]}</a></p>`;
  return `${pageHero(c, l)}
<section class="section wrap">${sectionHead(c.method_h[l])}<div class="box"><ul>${c.method[l].map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></section>
<section class="section wrap">${sectionHead(c.sources_h[l])}<div class="box"><ul>${SOURCES.map((s) => `<li><a href="${esc(safeUrl(s.url))}" rel="noopener noreferrer">${esc(s.name)}</a></li>`).join("")}</ul></div></section>
<section class="section wrap">${sectionHead(c.embed_h[l], c.embed_p[l])}<pre class="code">${esc(code)}</pre></section>
<section class="section wrap">${sectionHead(c.press_h[l])}<div class="box"><p>${esc(c.press_p[l])}</p></div></section>
<section class="section wrap">${sectionHead(c.contact_h[l])}<p class="note">${esc(c.contact_p[l])}</p></section>`;
}

function titleBody(t, l) {
  const d = titleData(t, l), i = RI[t.id], prev = RELEASE[i - 1], next = RELEASE[i + 1];
  const lane = LANES[t.lane];
  const links = (t.links || []).map((x) => BY[x]).filter(Boolean).map((x) => `<a href="${HREF.title(x.id, l)}"><i class="dot" style="--c:${LANES[x.lane].color}"></i>${esc(ix(x.t, l))}</a>`).join("");
  const facts = [[S.release[l], d.dlong], [S.type[l], TYPES[t.type][l]], [S.studio[l], d.studio], [S.universe[l], d.earthTxt], [S.phase[l], d.phase ? String(d.phase) : ""]]
    .filter((x) => x[1]).map((x) => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join("");
  const mapHref = PREVIEW ? `#t-${t.id}` : `${pagePath("home", l)}?t=${t.id}`;
  const inT = t.hub
    ? CHARACTERS.filter((c) => c.doomsday?.status === "confirmed").map((c) => ({ c, a: { role: "dd" } }))
    : (CHARS_IN[t.id] || []).slice();
  inT.sort((x, y) => (ROLE_RANK[x.a.role] ?? 4) - (ROLE_RANK[y.a.role] ?? 4) || charName(x.c, l).localeCompare(charName(y.c, l), LANGS[l].html));
  const charsBlk = inT.length ? `<div class="blk"><h2 class="kicker" style="margin-bottom:10px">${esc(t.hub ? UI.dd.confirmed[l] : UI.characters_here[l])}</h2><div class="links">${inT.map(({ c, a }) => `<a href="${HREF.char(c.id, l)}" data-cid="${c.id}"><i class="dot" style="--c:${FAMILIES[famOf(c)].color}"></i>${esc(charName(c, l))}${a.role !== "dd" && UI.roles[a.role] ? `<span class="role">${esc(UI.roles[a.role][l])}</span>` : ""}</a>`).join("")}</div></div>` : "";
  return `<div class="wrap"><nav class="crumbs" aria-label="breadcrumb"><a href="${HREF.page("home", l)}">${esc(S.breadcrumb_home[l])}</a><span>/</span><a href="${HREF.page("watch", l)}">${esc(S.nav_watch[l])}</a><span>/</span><span aria-current="page">${esc(d.t)}</span></nav>
<article class="tpage"><div class="main">
<div><div class="kicker" style="color:${lane.color}">${esc(tr(lane, l))} · ${esc(d.y)}</div><h1 style="margin-top:12px">${esc(d.t)}</h1>${d.alt.length ? `<div class="alt">${esc(d.alt.join(" · "))}</div>` : ""}
<div class="badges">${impPill(t.imp, l, S.need[l] + " ")}</div></div>
<dl class="facts">${facts}</dl>
<div class="blk"><h2 class="kicker" style="margin-bottom:8px">${esc(S.synopsis[l])}</h2><p style="font-size:19px;color:var(--fg)">${esc(d.syn)}</p></div>
<div class="blk"><h2 class="kicker" style="margin-bottom:8px">${esc(S.why[l])}</h2><p style="font-size:18px">${esc(d.why)}</p></div>
<div class="blk"><h2 class="kicker" style="margin-bottom:8px">${esc(S.heroes[l])}</h2><p>${esc(d.cast)}</p>${d.foe && d.foe !== "—" ? `<h2 class="kicker" style="margin:14px 0 8px">${esc(S.foe[l])}</h2><p>${esc(d.foe)}</p>` : ""}</div>
${charsBlk}
${d.post ? `<details class="spoil"><summary>${esc(S.post[l])} · ${esc(S.reveal[l])}</summary><p>${esc(d.post)}</p></details>` : ""}
${links ? `<div class="blk"><h2 class="kicker" style="margin-bottom:10px">${esc(S.connections[l])}</h2><div class="links">${links}</div></div>` : ""}
<div class="pager">${prev ? `<a class="btn" style="justify-content:flex-start;height:auto;padding:12px 14px;flex-direction:column;align-items:flex-start;gap:4px" href="${HREF.title(prev.id, l)}"><span class="kicker">${esc(S.prev[l])}</span>${esc(ix(prev.t, l))}</a>` : "<span></span>"}${next ? `<a class="btn" style="height:auto;padding:12px 14px;flex-direction:column;align-items:flex-end;gap:4px;text-align:right" href="${HREF.title(next.id, l)}"><span class="kicker">${esc(S.next[l])}</span>${esc(ix(next.t, l))}</a>` : ""}</div>
</div>
<aside class="side">
<div class="box" style="border-top:4px solid ${IMP[t.imp].color}"><span class="kicker">${esc(S.need[l])}</span><h3 style="margin-top:8px">${esc(IMP[t.imp][l])}</h3><p>${esc(IMP_DESC[t.imp][l])}</p>${SHORT_ROUTE.includes(t.id) ? `<p style="margin-top:10px;color:var(--fg)"><b>${esc(EXTRA.inRoute[l])}</b></p>` : ""}</div>
<div class="box"><span class="kicker">#${i + 1} ${esc(EXTRA.position[l].replace("{n}", TITLES.length))}</span><div class="status" data-sid="${t.id}" style="margin-top:12px">${STATUSES.map((s) => `<button type="button" data-s="${s.k}" aria-pressed="false">${esc(s[l])}</button>`).join("")}</div></div>
<a class="btn primary" href="${mapHref}">${esc(S.open_map_here[l])}</a>
<a class="btn" href="${HREF.page("doomsday", l)}">${esc(S.read_guide[l])}</a>
</aside></article></div>`;
}

function ddPill(c, l) {
  const st = c.doomsday?.status || "none", col = { confirmed: "#3fcf7e", reported: "#ffd84a", none: "#8a8fa8" }[st];
  return `<span class="pill pwrap" style="--c:${col}"><i class="dot" style="--c:${col}"></i>${esc(UI.dd_label[l])} ${esc(UI.dd[st][l])}</span>`;
}
function charCard(c, l) {
  const apps = charApps(c), fam = famOf(c), actors = [...new Set(c.versions.map((v) => v.actor).filter(Boolean))];
  const hay = normTxt([charName(c, "en"), charName(c, "pt"), charName(c, "es"), charHero(c, "en"), charHero(c, "pt"), charHero(c, "es"), actors.join(" ")].join(" "));
  return `<a class="ccard" href="${HREF.char(c.id, l)}" data-cid="${c.id}" data-fam="${fam}" data-dd="${c.doomsday?.status || "none"}" data-s="${esc(hay)}" style="--c:${FAMILIES[fam].color}">
<span class="cmono" aria-hidden="true">${esc(initials(charName(c, "en")))}</span><span class="cbody">${c.doomsday?.status === "confirmed" ? `<em class="ddb">${esc(UI.ddb[l])}</em>` : ""}<b>${esc(charName(c, l))}</b>${charHero(c, l) ? `<small>${esc(charHero(c, l))}</small>` : ""}<span class="cmeta">${apps.length} ${esc(apps.length === 1 ? UI.title_one[l] : S.results[l])}${actors.length ? ` · ${esc(actors.slice(0, 3).join(", "))}${actors.length > 3 ? "…" : ""}` : ""}</span></span></a>`;
}
function charactersBody(l) {
  const c = CHAR_COPY;
  const chips = `<button class="chip" type="button" data-fam="all" aria-pressed="true">${esc(S.filter_all[l])}</button>` + FAM_ORDER.filter((f) => CHARACTERS.some((x) => famOf(x) === f)).map((f) => `<button class="chip" type="button" data-fam="${f}" aria-pressed="false"><span class="sw" style="background:${FAMILIES[f].color}"></span>${esc(FAMILIES[f][l])}</button>`).join("");
  return `${pageHero(c, l)}
<section class="wrap" style="padding-bottom:64px">
<div class="toolbar"><label class="search"><span class="sr-only">${esc(S.search_label[l])}</span>${ICONS.search}<input id="cq" type="search" placeholder="${esc(c.search[l])}" autocomplete="off"></label>
<label class="toggle" for="cdd"><input id="cdd" type="checkbox">${esc(c.dd_only[l])}</label><span id="ccount" class="count mono">${CHARACTERS.length} ${esc(UI.characters_n[l])}</span></div>
<div class="filters cfilters" role="group">${chips}</div>
<div id="chars" class="ccards">${charSort(l).map((x) => charCard(x, l)).join("")}</div>
<p id="cempty" class="empty" hidden>${esc(c.empty[l])}</p>
<p class="note" style="margin-top:24px">${esc(c.method[l])}</p>
</section>`;
}
function characterBody(c, l) {
  const fam = famOf(c), apps = charApps(c), name = charName(c, l);
  const vers = c.versions.map((v) => `<li><b>${esc(v.actor || "—")}</b>${v.earth ? ` · ${esc(EXTRA.earthWord[l])}${esc(v.earth)}` : ""}${v.medium === "voice" && v.actor ? ` · ${esc(UI.voice[l])}` : ""}${v.note ? `<span class="cnote">${esc(tr(v.note, l))}</span>` : ""}</li>`).join("");
  const list = apps.map((a) => {
    const t = BY[a.t], v = c.versions[a.v || 0];
    return `<li><a href="${HREF.title(t.id, l)}"><b>${esc(ix(t.t, l))}</b></a><span class="cmeta">${esc(yearLabel(t, l))} · ${esc(UI.roles[a.role]?.[l] || a.role)}${c.versions.length > 1 && v?.actor ? ` · ${esc(v.actor)}` : ""}${a.note ? ` · ${esc(tr(a.note, l))}` : ""}</span></li>`;
  }).join("");
  const mapHref = PREVIEW ? "#home" : `${pagePath("home", l)}?follow=${c.id}`;
  return `<div class="wrap"><nav class="crumbs" aria-label="breadcrumb"><a href="${HREF.page("home", l)}">${esc(S.breadcrumb_home[l])}</a><span>/</span><a href="${HREF.page("characters", l)}">${esc(S.nav_characters[l])}</a><span>/</span><span aria-current="page">${esc(name)}</span></nav>
<article class="tpage cpage"><div class="main">
<div><div class="kicker" style="color:${FAMILIES[fam].color}">${esc(FAMILIES[fam][l])}</div><h1 style="margin-top:12px">${esc(name)}</h1>${charHero(c, l) ? `<div class="alt">${esc(charHero(c, l))}</div>` : ""}
<div class="badges">${ddPill(c, l)}<span class="pill" style="--c:#9198b8">${apps.length} ${esc(apps.length === 1 ? UI.title_one[l] : S.results[l])}</span></div></div>
${c.blurb ? `<div class="blk"><p style="font-size:19px;color:var(--fg)">${esc(tr(c.blurb, l))}</p></div>` : ""}
${c.doomsday?.note ? `<div class="blk"><h2 class="kicker" style="margin-bottom:8px">${esc(UI.dd_label[l])}</h2><p>${esc(tr(c.doomsday.note, l))}</p></div>` : ""}
<div class="blk"><h2 class="kicker" style="margin-bottom:12px">${esc(CHAR_COPY.watch_h[l].replace("{name}", name))}</h2><ol class="capps">${list}</ol></div>
</div>
<aside class="side">
<div class="box"><span class="kicker">${esc(UI.actors[l])}</span><ul class="cvers">${vers}</ul></div>
${c.debut?.issue ? `<div class="box"><span class="kicker">${esc(UI.debut[l])}</span><p style="margin-top:8px;color:var(--fg)">${esc(c.debut.issue)} (${c.debut.year})</p></div>` : ""}
${teamNames(c, l).length ? `<div class="box"><span class="kicker">${esc(UI.teams[l])}</span><p style="margin-top:8px;color:var(--fg)">${esc(teamNames(c, l).join(", "))}</p></div>` : ""}
<a class="btn primary" href="${mapHref}">${esc(CHAR_COPY.see_map[l])}</a>
<a class="btn" href="${HREF.page("characters", l)}">${esc(CHAR_COPY.all_link[l])}</a>
</aside></article></div>`;
}

function embedBody(l) {
  return `<div class="embed-bar"><a class="brand" href="${SITE}${pagePath("home", l)}" target="_blank" rel="noopener">${LOGO}<b>${esc(BRAND[l])}</b></a><a href="${SITE}${pagePath("home", l)}" target="_blank" rel="noopener">${esc(EXTRA.embedOpen[l])}</a></div>
${metroFrame(l, true)}`;
}

// ───────── structured data ─────────
const ORG = { "@type": "Organization", name: "Multiverse Atlas", url: SITE + "/" };
const AUTHOR = { "@type": "Person", name: "Jorge Andrade" };
function crumbsLd(items) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it[0], item: abs(it[1]) })) };
}
function faqLd(l) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q[l], acceptedAnswer: { "@type": "Answer", text: f.a[l] } })) };
}
function listLd(ids, l, name) {
  return { "@context": "https://schema.org", "@type": "ItemList", name, itemListOrder: "https://schema.org/ItemListOrderAscending", numberOfItems: ids.length, itemListElement: ids.map((id, i) => ({ "@type": "ListItem", position: i + 1, url: abs(titlePath(id, l)), name: ix(BY[id].t, l) })) };
}
function titleLd(t, l) {
  const d = titleData(t, l);
  const type = t.type === "film" ? "Movie" : t.type === "series" ? "TVSeries" : t.type === "animation" && /series|What If|'97|Neighborhood|Eyes|Zombies/i.test(t.t[0]) ? "TVSeries" : "Movie";
  const o = { "@context": "https://schema.org", "@type": type, name: d.t, alternateName: d.alt, description: d.syn, url: abs(titlePath(t.id, l)), inLanguage: l === "en" ? "en" : LANGS[l].hreflang, genre: ["Superhero", "Action"], productionCompany: { "@type": "Organization", name: d.studio }, image: abs(`/og/${l}/t-${t.id}.jpg`) };
  if (t.type === "series" || type === "TVSeries") o.startDate = locDate(t, l) || String(t.y); else o.datePublished = locDate(t, l) || String(t.y);
  if (t.id === "avengers-doomsday" || t.id === "avengers-secret-wars") o.director = [{ "@type": "Person", name: "Anthony Russo" }, { "@type": "Person", name: "Joe Russo" }];
  if (t.id === "avengers-doomsday") o.actor = ["Robert Downey Jr.", "Chris Hemsworth", "Pedro Pascal", "Anthony Mackie", "Vanessa Kirby", "Florence Pugh", "Sebastian Stan", "Letitia Wright", "Paul Rudd", "Simu Liu", "Patrick Stewart", "Ian McKellen", "Chris Evans", "Hayley Atwell"].map((n) => ({ "@type": "Person", name: n }));
  return o;
}

// ───────── document shell ─────────
function doc({ l, key, id, title, desc, path: p, alts, og, ld = [], body, bodyClass = "", robots = "index,follow,max-image-preview:large", ogType = "website" }) {
  const alt = LANG_KEYS.map((x) => `<link rel="alternate" hreflang="${LANGS[x].hreflang}" href="${abs(alts[x])}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${abs(alts.en)}">`;
  const altsAbs = Object.fromEntries(LANG_KEYS.map((x) => [x, alts[x]]));
  const conf = atlasConfig(l, key, altsAbs);
  return `<!doctype html>
<html lang="${LANGS[l].html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${abs(p)}">
${alt}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(BRAND[l])}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(p)}">
<meta property="og:image" content="${abs(og)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta property="og:locale" content="${LANGS[l].og}">
${LANG_KEYS.filter((x) => x !== l).map((x) => `<meta property="og:locale:alternate" content="${LANGS[x].og}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${abs(og)}">
<meta name="theme-color" content="#070912">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/assets/fonts/big-shoulders-display-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${CSS_V}">
${ld.map((o) => `<script type="application/ld+json">${json(o)}</script>`).join("\n")}
</head>
<body class="${bodyClass}">
${bodyClass === "embed-body" ? "" : header(l, key, id)}
<main id="main">${body}</main>
${bodyClass === "embed-body" ? "" : footer(l)}
${drawer(l)}
<script type="application/json" id="atlas-config">${json(conf)}</script>
<script src="/assets/app.js?v=${JS_V}" defer></script>
</body>
</html>`;
}
function atlasConfig(l, key, alts) {
  return {
    lang: l, mode: PREVIEW ? "preview" : "site", page: key, siteUrl: SITE,
    s: Object.fromEntries(Object.entries(S).map(([k, v]) => [k, v[l]])),
    imp: Object.fromEntries(Object.entries(IMP).map(([k, v]) => [k, { label: v[l], color: v.color }])),
    lanes: Object.fromEntries(Object.entries(LANES).map(([k, v]) => [k, { label: v[l], sub: v.sub[l], color: v.color }])),
    types: Object.fromEntries(Object.entries(TYPES).map(([k, v]) => [k, v[l]])),
    statuses: STATUSES.map((s) => ({ k: s.k, label: s[l] })),
    eras: ERAS.map((e) => ({ from: e.from, to: e.to, label: e.label[l] })),
    nextLabel: EXTRA.nextLabel[l], convLabel: EXTRA.convLabel[l], saga: { infinity: EXTRA.infinity[l], multiverse: EXTRA.multiverse[l] },
    tags: { spiders: EXTRA.spiders[l], joins: EXTRA.joins[l] }, hubText: EXTRA.hubText[l], earthWord: EXTRA.earthWord[l],
    short: SHORT_ROUTE, doomsday: l === "pt" ? DOOMSDAY_DATE_BR : DOOMSDAY_DATE,
    paths: { title: `${LANGS[l].prefix}/${ROUTES.title[l]}/`, character: `${LANGS[l].prefix}/${ROUTES.character[l]}/` },
    ui: Object.fromEntries(Object.entries(UI).map(([k, v]) => [k, v.en !== undefined ? v[l] : Object.fromEntries(Object.entries(v).map(([k2, v2]) => [k2, v2[l]]))])),
    vcols: Object.fromEntries(Object.entries(VCOLS).map(([k, v]) => [k, v[l]])),
    orbit: Object.fromEntries(Object.entries(ORBIT).map(([k, v]) => [k, v[l]])),
    story: STORY.map((x) => ({ h: x.h[l], p: x.p[l] })),
    fam: Object.fromEntries(Object.entries(FAMILIES).map(([k, v]) => [k, { label: v[l], color: v.color }])),
    alts: alts || {}, langNames: Object.fromEntries(LANG_KEYS.map((x) => [x, LANGS[x].name])),
    bannerText: Object.fromEntries(LANG_KEYS.map((x) => [x, S.lang_banner[x]])),
    ...(PREVIEW ? { data: { ...clientData(l), ...charsData(l) } } : { dataUrl: `/assets/data-${l}.json?v=${hash(json(clientData(l)))}`, charsUrl: `/assets/chars-${l}.json?v=${hash(json(charsData(l)))}` }),
  };
}

// ───────── site build ─────────
const OG_JOBS = [];
const ogFor = (l, slug, kicker, title, sub, color) => { OG_JOBS.push({ file: `og/${l}/${slug}.jpg`, l, kicker, title, sub, color, brand: BRAND[l] }); return `/og/${l}/${slug}.jpg`; };
const PAGES = {
  home: homeBody, doomsday: doomsdayBody, watch: watchBody, characters: charactersBody, multiverse: multiverseBody, upcoming: upcomingBody, checklist: checklistBody, about: aboutBody,
};
META.characters = { title: CHAR_COPY.meta_title, desc: CHAR_COPY.meta_desc };

function buildSite() {
  fs.rmSync(path.join(ROOT, OUT), { recursive: true, force: true });
  const urls = [];
  for (const l of LANG_KEYS) {
    write(`assets/data-${l}.json`, json(clientData(l)));
    write(`assets/chars-${l}.json`, json(charsData(l)));
    for (const key of Object.keys(PAGES)) {
      const p = pagePath(key, l), alts = Object.fromEntries(LANG_KEYS.map((x) => [x, pagePath(key, x)]));
      const title = META[key].title[l] + (key === "home" ? "" : ` · ${BRAND[l]}`);
      const og = ogFor(l, key, key === "home" ? S.tagline[l] : S[NAVKEY[key]][l], META[key].title[l], META[key].desc[l], key === "doomsday" ? "#3fcf7e" : "#e8b647");
      const ld = [];
      const crumbHome = [S.breadcrumb_home[l], pagePath("home", l)];
      if (key === "home") {
        ld.push({ "@context": "https://schema.org", "@type": "WebSite", name: BRAND[l], alternateName: Object.values(BRAND).filter((b) => b !== BRAND[l]), url: abs(p), inLanguage: LANGS[l].hreflang, description: META.home.desc[l], publisher: ORG, potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${abs(p)}?q={search_term_string}` }, "query-input": "required name=search_term_string" } });
        ld.push(faqLd(l));
      } else {
        ld.push(crumbsLd([crumbHome, [S[NAVKEY[key]][l], p]]));
      }
      if (key === "doomsday") {
        ld.push({ "@context": "https://schema.org", "@type": "Article", headline: META.doomsday.title[l], description: META.doomsday.desc[l], inLanguage: LANGS[l].hreflang, dateModified: LAST_VERIFIED, datePublished: LAST_VERIFIED, author: AUTHOR, publisher: ORG, mainEntityOfPage: abs(p), image: abs(og), about: { "@type": "Movie", name: ix(BY["avengers-doomsday"].t, l), datePublished: locDate(BY["avengers-doomsday"], l), url: abs(titlePath("avengers-doomsday", l)) } });
        ld.push(listLd(SHORT_ROUTE, l, COPY.doomsday.route_h[l]));
        ld.push(faqLd(l));
      }
      if (key === "watch") ld.push(listLd(RELEASE.map((t) => t.id), l, COPY.watch.release_h[l]));
      write(p.slice(1) + "index.html", doc({ l, key, title, desc: META[key].desc[l], path: p, alts, og, ld, body: PAGES[key](l) }));
      urls.push({ l, alts, pri: key === "home" ? "1.0" : key === "doomsday" ? "0.9" : "0.8" });
    }
    for (const t of TITLES) {
      const d = titleData(t, l), p = titlePath(t.id, l), alts = Object.fromEntries(LANG_KEYS.map((x) => [x, titlePath(t.id, x)]));
      const tmpl = { en: `${d.t} (${t.y}): Where It Fits in the Marvel Watch Order`, pt: `${d.t} (${t.y}): onde entra na ordem para assistir Marvel`, es: `${d.t} (${t.y}): dónde va en el orden para ver Marvel` }[l];
      const title = tmpl.length > 70 ? `${d.t} (${t.y}) · ${BRAND[l]}` : tmpl;
      const needTxt = `${S.need[l]} ${IMP[t.imp][l]}.`;
      let desc = `${d.syn} ${needTxt}`;
      if (desc.length > 158) desc = desc.slice(0, 155).replace(/\s+\S*$/, "") + "…";
      const og = ogFor(l, `t-${t.id}`, `${tr(LANES[t.lane], l)} · ${t.y}`, d.t, `${S.need[l]} ${IMP[t.imp][l]}`, LANES[t.lane].color);
      const ld = [titleLd(t, l), crumbsLd([[S.breadcrumb_home[l], pagePath("home", l)], [S.nav_watch[l], pagePath("watch", l)], [d.t, p]])];
      write(p.slice(1) + "index.html", doc({ l, key: "title", id: t.id, title, desc, path: p, alts, og, ld, body: titleBody(t, l), ogType: t.type === "film" ? "video.movie" : "video.tv_show" }));
      urls.push({ l, alts, pri: t.hub ? "0.9" : t.imp === "e" ? "0.7" : "0.6" });
    }
    for (const c of CHARACTERS) {
      const p = charPath(c.id, l), alts = Object.fromEntries(LANG_KEYS.map((x) => [x, charPath(c.id, x)]));
      const name = charName(c, l), apps = charApps(c);
      const title = CHAR_COPY.page_title[l].replace("{name}", name);
      let desc = CHAR_COPY.page_desc[l].replace("{name}", charHero(c, l) ? `${name} (${charHero(c, l)})` : name).replace("{n}", apps.length);
      if (desc.length > 160) desc = desc.slice(0, 157).replace(/\s+\S*$/, "") + "…";
      const fam = famOf(c);
      const og = ogFor(l, `c-${c.id}`, FAMILIES[fam][l], name, `${apps.length} ${apps.length === 1 ? UI.title_one[l] : S.results[l]} · ${UI.dd_label[l]} ${UI.dd[c.doomsday?.status || "none"][l]}`, FAMILIES[fam].color);
      const ld = [
        crumbsLd([[S.breadcrumb_home[l], pagePath("home", l)], [S.nav_characters[l], pagePath("characters", l)], [name, p]]),
        { "@context": "https://schema.org", "@type": "ItemList", name: CHAR_COPY.watch_h[l].replace("{name}", name), itemListOrder: "https://schema.org/ItemListOrderAscending", numberOfItems: apps.length, itemListElement: apps.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: abs(titlePath(a.t, l)), name: ix(BY[a.t].t, l) })) },
      ];
      write(p.slice(1) + "index.html", doc({ l, key: "character", id: c.id, title: title.length > 70 ? `${name} · ${BRAND[l]}` : title, desc, path: p, alts, og, ld, body: characterBody(c, l), ogType: "article" }));
      urls.push({ l, alts, pri: c.doomsday?.status === "confirmed" ? "0.7" : "0.6" });
    }
    // embed (noindex)
    const ep = `${LANGS[l].prefix}/embed/`;
    write(ep.slice(1) + "index.html", doc({ l, key: "embed", title: `${BRAND[l]} · Embed`, desc: META.home.desc[l], path: ep, alts: Object.fromEntries(LANG_KEYS.map((x) => [x, `${LANGS[x].prefix}/embed/`])), og: `/og/${l}/home.jpg`, body: embedBody(l), bodyClass: "embed-body", robots: "noindex,follow" }));
  }
  // 404
  write("404.html", doc({ l: "en", key: "404", title: `404 · ${BRAND.en}`, desc: S.not_found.en, path: "/404.html", alts: { en: "/", pt: "/pt/", es: "/es/" }, og: "/og/en/home.jpg", robots: "noindex",
    body: `<section class="hero wrap"><div class="kicker">404</div><h1 style="font:800 clamp(48px,8vw,100px)/.9 var(--display);text-transform:uppercase;margin-top:12px">${esc(S.not_found.en)}</h1><p class="lede">${LANG_KEYS.map((x) => `<a href="${pagePath("home", x)}">${esc(S.back_home[x])}</a>`).join(" · ")}</p></section>` }));
  // assets
  write(`assets/site.css`, SITE_CSS);
  write(`assets/app.js`, JS_SRC);
  write(`assets/boot.js`, BOOT_SRC + "\n");
  for (const [, , pkg, file] of FONTS) {
    const src = path.join(ROOT, "node_modules/@fontsource", pkg, "files", file);
    const dst = path.join(ROOT, OUT, "assets/fonts", file); fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(src, dst);
  }
  write("favicon.svg", LOGO.replace('<svg viewBox="0 0 40 40" aria-hidden="true">', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#070912"/>'));
  write("manifest.webmanifest", JSON.stringify({ name: BRAND.en, short_name: "Atlas", description: META.home.desc.en, start_url: "/", display: "standalone", background_color: "#070912", theme_color: "#070912", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }] }, null, 2));
  // sitemap
  const sm = urls.map((u) => [u.l].map((l) => `<url><loc>${abs(u.alts[l])}</loc><lastmod>${LAST_VERIFIED}</lastmod><priority>${u.pri}</priority>${LANG_KEYS.map((x) => `<xhtml:link rel="alternate" hreflang="${LANGS[x].hreflang}" href="${abs(u.alts[x])}"/>`).join("")}<xhtml:link rel="alternate" hreflang="x-default" href="${abs(u.alts.en)}"/></url>`).join("\n")).join("\n");
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sm}\n</urlset>\n`);
  write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  write("llms.txt", `# ${BRAND.en}\n\n> ${META.home.desc.en}\n\nFacts verified on ${LAST_VERIFIED}. Every claim is labeled confirmed, shown, inference or fan theory; rumors are never presented as facts. Available in English, Brazilian Portuguese and Spanish.\n\n## Key pages\n${LANG_KEYS.map((l) => Object.keys(PAGES).map((k) => `- [${META[k].title[l]}](${abs(pagePath(k, l))})`).join("\n")).join("\n")}\n\n## Titles\nOne page per title and language, e.g. ${abs(titlePath("avengers-doomsday", "en"))}. Full list: ${SITE}/sitemap.xml\n`);
  // Security headers. Every page refuses to be framed by other sites, except /embed/, which exists to be embedded.
  const csp = (frames) => ["default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "manifest-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", `frame-ancestors ${frames}`, "upgrade-insecure-requests"].join("; ");
  const BASE_HEADERS = [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Strict-Transport-Security", value: "max-age=31536000" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  ];
  const EMBED = LANG_KEYS.map((l) => `${LANGS[l].prefix}/embed/:path*`);
  write("vercel.json", JSON.stringify({ cleanUrls: false, trailingSlash: true, headers: [
    { source: "/assets/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    { source: "/og/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
    { source: `/((?!${LANG_KEYS.map((l) => `${LANGS[l].prefix.slice(1)}${LANGS[l].prefix ? "/" : ""}embed/`).join("|")}).*)`, headers: [...BASE_HEADERS, { key: "Content-Security-Policy", value: csp("'none'") }, { key: "X-Frame-Options", value: "DENY" }, { key: "Cross-Origin-Opener-Policy", value: "same-origin" }] },
    ...EMBED.map((source) => ({ source, headers: [...BASE_HEADERS, { key: "Content-Security-Policy", value: csp("*") }] })),
  ] }, null, 2));
  // Netlify cannot exclude a path from a rule, so its config has every header except the framing rules.
  write("netlify.toml", `[[headers]]\n  for = "/assets/*"\n  [headers.values]\n    Cache-Control = "public, max-age=31536000, immutable"\n\n[[headers]]\n  for = "/*"\n  [headers.values]\n${BASE_HEADERS.map((h) => `    ${h.key} = "${h.value}"`).join("\n")}\n    Content-Security-Policy = "${csp("*")}"\n`);
  fs.writeFileSync(path.join(ROOT, "og-jobs.json"), JSON.stringify({ jobs: OG_JOBS, dist: path.join(ROOT, OUT), fonts: path.join(ROOT, OUT, "assets/fonts") }));
  console.log(`site → ${OUT}/  pages: ${urls.length}  og jobs: ${OG_JOBS.length}  SITE_URL=${SITE}`);
}

// ───────── preview build (single-file SPA per language) ─────────
function buildPreview() {
  fs.rmSync(path.join(ROOT, OUT), { recursive: true, force: true });
  for (const l of LANG_KEYS) {
    const views = Object.keys(PAGES).map((k) => `<div data-view="${k}"${k === "home" ? "" : " hidden"}>${PAGES[k](l)}</div>`).join("\n");
    const conf = atlasConfig(l, "home", {});
    const css = CSS_SRC.replace(/:root \{/, ":root {");
    const head = `<title>${esc(BRAND[l])}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800&family=IBM+Plex+Mono:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap">
<style>${css}</style>`;
    const body = `${header(l, "home")}
<main id="main">${views}</main>
${footer(l)}
${drawer(l)}
<script type="application/json" id="atlas-config">${json(conf)}</script>
<script>${JS_SRC}</script>`;
    const full = `<!doctype html>\n<html lang="${LANGS[l].html}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n${head}\n</head>\n<body>\n${body}\n</body>\n</html>\n`;
    if (l === "pt") write("index.html", full);
    write(`${l}.html`, full);
  }
  console.log(`preview → ${OUT}/`);
}

PREVIEW ? buildPreview() : buildSite();
