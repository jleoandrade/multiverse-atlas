// Builds data/characters.mjs from the researched JSON files (research/chars_c*.json), applying the editorial fixes below.
// Usage: node tools/chars.mjs [research-dir]   (default: ./research)
import fs from "node:fs";
import path from "node:path";

const ROOT = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const DIR = process.argv[2] || path.join(ROOT, "research");
const raw = ["chars_c1.json", "chars_c2.json", "chars_c3.json"].flatMap((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")));
const tx = (en, pt, es) => ({ en, pt, es });
const ENC = "avengers-endgame-encore";

// ── editorial fixes ──
const REMOVE_APPS = [
  ["peter-parker", "iron-man-2"], ["peter-parker", "madame-web"], ["peter-parker", "x-men-97"], // implied or uncredited only
  ["sandman", "spider-noir"], // reported only
];
const ENCORE_NEW = { // characters seen in the new Encore scenes (new ending or credits scenes)
  "steve-rogers": ["cameo", tx("New ending of the Encore cut", "Novo final de Ultimato Encore", "Nuevo final de Endgame Bonus")],
  "peggy-carter": ["cameo", tx("New ending of the Encore cut", "Novo final de Ultimato Encore", "Nuevo final de Endgame Bonus")],
  "loki": ["cameo", tx("New ending of the Encore cut", "Novo final de Ultimato Encore", "Nuevo final de Endgame Bonus")],
  "bruce-banner": ["post", null], "doctor-doom": ["post", null], "mobius": ["post", null], "miss-minutes": ["post", null],
};
const DD_OVERRIDE = {
  "cassie-lang": { status: "confirmed", note: tx("Confirmed at CinemaCon in April 2026 and in Disney's Comic-Con cast list; seen in the final trailer.", "Confirmada na CinemaCon em abril de 2026 e na lista de elenco da Disney na Comic-Con; aparece no trailer final.", "Confirmada en la CinemaCon en abril de 2026 y en la lista de reparto de Disney en la Comic-Con; aparece en el tráiler final."), source: null },
  "stephen-strange": { status: "reported", note: tx("Benedict Cumberbatch said in mid-2025 that Strange was not in the film, then in late 2025 that he would appear. Marvel has not announced him.", "Benedict Cumberbatch disse em meados de 2025 que Estranho não estaria no filme e, no fim de 2025, que vai aparecer. A Marvel não o anunciou.", "Benedict Cumberbatch dijo a mediados de 2025 que Strange no estaría en la película y, a fines de 2025, que sí aparecerá. Marvel no lo anunció."), source: null },
  "bruce-banner": { status: "reported", note: tx("Doom comes for him in the Encore scene, and Joe Russo said Banner is involved in Doom's story, but Marvel has not confirmed Mark Ruffalo.", "Destino vem buscá-lo na cena de Ultimato Encore, e Joe Russo disse que Banner está envolvido na história do Destino, mas a Marvel não confirmou Mark Ruffalo.", "Doom viene por él en la escena de Endgame Bonus y Joe Russo dijo que Banner está involucrado en la historia de Doom, pero Marvel no confirmó a Mark Ruffalo."), source: null },
  "natasha-romanoff": { status: "none", note: tx("Not announced by Marvel; Yelena is the Black Widow in the cast.", "Não anunciada pela Marvel; no elenco, a Viúva Negra é Yelena.", "No anunciada por Marvel; en el reparto, la Viuda Negra es Yelena."), source: null },
  "logan": { status: "none", note: tx("Hugh Jackman reportedly has an additional-writing credit, but Marvel has not announced him.", "Hugh Jackman teria crédito de material adicional de roteiro, mas a Marvel não o anunciou.", "Hugh Jackman tendría crédito de material adicional de guion, pero Marvel no lo anunció."), source: null },
  "deadpool": { status: "reported", note: tx("Conflicting press reports; Ryan Reynolds reportedly has an additional-writing credit. Not confirmed by Marvel.", "Relatos conflitantes na imprensa; Ryan Reynolds teria crédito de material adicional de roteiro. Sem confirmação da Marvel.", "Reportes contradictorios en la prensa; Ryan Reynolds tendría crédito de material adicional de guion. Sin confirmación de Marvel."), source: null },
  "kate-bishop": { status: "reported", note: tx("Identified by the press in the final trailer; not announced by Marvel.", "Identificada pela imprensa no trailer final; não anunciada pela Marvel.", "Identificada por la prensa en el tráiler final; no anunciada por Marvel."), source: null },
};
const TEAM_KEY = {
  "avengers": "avengers", "Avengers": "avengers", "New Avengers": "new-avengers", "new-avengers": "new-avengers", "shield": "shield", "S.H.I.E.L.D.": "shield",
  "asgard": "asgard", "Asgard": "asgard", "guardians": "guardians", "TVA": "tva", "Thunderbolts*": "thunderbolts", "thunderbolts": "thunderbolts",
  "X-Men": "xmen", "Brotherhood of Mutants": "brotherhood", "masters-of-the-mystic-arts": "mystic-arts", "Fantastic Four": "ff", "Red Room": "red-room",
  "Spider-Society": "spider-society", "X-Force": "x-force", "ssr": "ssr", "Ten Rings": "ten-rings", "The Marvels": "marvels", "ravagers": "ravagers",
  "dora-milaje": "dora-milaje", "black-order": "black-order", "Illuminati": "illuminati", "Talokan": "talokan", "Eternals": "eternals", "hydra": "hydra",
  "S.W.O.R.D.": "sword", "valkyrior": "valkyrior", "revengers": "revengers", "Heralds of Galactus": "heralds", "Council of Kangs": "kangs",
};
export const TEAMS_OUT = {
  avengers: tx("Avengers", "Vingadores", "Vengadores"), "new-avengers": tx("New Avengers", "Novos Vingadores", "Nuevos Vengadores"), shield: tx("S.H.I.E.L.D.", "S.H.I.E.L.D.", "S.H.I.E.L.D."),
  asgard: tx("Asgard", "Asgard", "Asgard"), guardians: tx("Guardians of the Galaxy", "Guardiões da Galáxia", "Guardianes de la Galaxia"), tva: tx("TVA", "TVA", "TVA"),
  thunderbolts: tx("Thunderbolts*", "Thunderbolts*", "Thunderbolts*"), xmen: tx("X-Men", "X-Men", "X-Men"), brotherhood: tx("Brotherhood of Mutants", "Irmandade de Mutantes", "Hermandad de Mutantes"),
  "mystic-arts": tx("Masters of the Mystic Arts", "Mestres das Artes Místicas", "Maestros de las Artes Místicas"), ff: tx("Fantastic Four", "Quarteto Fantástico", "Los 4 Fantásticos"),
  "red-room": tx("Red Room", "Sala Vermelha", "Cuarto Rojo"), "spider-society": tx("Spider-Society", "Sociedade Aranha", "Sociedad Araña"), "x-force": tx("X-Force", "X-Force", "X-Force"),
  ssr: tx("SSR", "SSR", "SSR"), "ten-rings": tx("Ten Rings", "Dez Anéis", "Diez Anillos"), marvels: tx("The Marvels", "As Marvels", "Las Marvels"), ravagers: tx("Ravagers", "Saqueadores", "Devastadores"),
  "dora-milaje": tx("Dora Milaje", "Dora Milaje", "Dora Milaje"), "black-order": tx("Black Order", "Ordem Negra", "Orden Negra"), illuminati: tx("Illuminati", "Illuminati", "Illuminati"),
  talokan: tx("Talokan", "Talokan", "Talokan"), eternals: tx("Eternals", "Eternos", "Eternos"), hydra: tx("Hydra", "Hydra", "Hydra"), sword: tx("S.W.O.R.D.", "S.W.O.R.D.", "S.W.O.R.D."),
  valkyrior: tx("Valkyrior", "Valquírias", "Valquirias"), revengers: tx("Revengers", "Revingadores", "Revengadores"), heralds: tx("Heralds of Galactus", "Arautos de Galactus", "Heraldos de Galactus"),
  kangs: tx("Council of Kangs", "Conselho dos Kangs", "Consejo de los Kang"),
};

const SPOILER = /doom|destino|revive|wundagore/i;
const out = [];
for (const c0 of raw) {
  const c = JSON.parse(JSON.stringify(c0));
  // remove apps
  c.apps = c.apps.filter((a) => !REMOVE_APPS.some(([id, t]) => id === c.id && id && t === a.t));
  // Encore: rows the research put on the 2019 film only because of the 2026 re-release move to the Encore title
  for (const a of c.apps) {
    if (a.t === "avengers-endgame" && a.note && /encore/i.test(JSON.stringify(a.note))) {
      if (["mobius", "miss-minutes", "doctor-doom"].includes(c.id)) a.t = ENC; else a.note = null;
    }
  }
  if (ENCORE_NEW[c.id] && !c.apps.some((a) => a.t === ENC)) {
    const base = c.apps.find((a) => a.t === "avengers-endgame");
    const v = c.id === "doctor-doom" ? c.versions.findIndex((x) => /Downey/.test(x.actor || "")) : base ? base.v : 0;
    c.apps.push({ t: ENC, v: Math.max(0, v), role: ENCORE_NEW[c.id][0], note: ENCORE_NEW[c.id][1] });
  }
  for (const a of c.apps) if (a.t === ENC) { a.role = ENCORE_NEW[c.id] ? ENCORE_NEW[c.id][0] : a.role; a.note = ENCORE_NEW[c.id] ? ENCORE_NEW[c.id][1] : null; }
  // verified corrections (fact-check, 27 Nov 2026)
  if (c.id === "vision") for (const a of c.apps) if (a.t === "what-if") a.note = tx("Season 1", "1ª temporada", "1.ª temporada");
  if (c.id === "daredevil" && !c.apps.some((a) => a.t === "your-friendly-neighborhood-spider-man")) {
    c.versions.push({ actor: "Charlie Cox", earth: null, medium: "voice", note: tx("Animated version in Your Friendly Neighborhood Spider-Man", "Versão animada de Seu Amigão da Vizinhança: Homem-Aranha", "Versión animada de Tu amigable vecino Spider-Man") });
    c.apps.push({ t: "your-friendly-neighborhood-spider-man", v: c.versions.length - 1, role: "support", note: tx("Guest in season 1, including episode 6", "Participa da 1ª temporada, inclusive do episódio 6", "Aparece en la 1.ª temporada, incluido el episodio 6") });
  }
  // keep post-credits notes spoiler-free
  for (const a of c.apps) if (a.role === "post" && a.note && SPOILER.test(JSON.stringify(a.note))) a.note = null;
  // drop versions no longer used and re-index
  const used = [...new Set(c.apps.map((a) => a.v || 0))].sort((a, b) => a - b);
  const remap = Object.fromEntries(used.map((v, i) => [v, i]));
  c.versions = used.map((v) => c.versions[v]);
  for (const a of c.apps) a.v = remap[a.v || 0];
  if (DD_OVERRIDE[c.id]) c.doomsday = DD_OVERRIDE[c.id];
  c.teams = [...new Set((c.teams || []).map((t) => TEAM_KEY[t]).filter(Boolean))];
  out.push({
    id: c.id, name: c.name, hero: c.hero && c.hero.en ? c.hero : null, group: c.group, teams: c.teams, debut: c.debut || null,
    versions: c.versions.map((v) => ({ actor: v.actor || null, earth: v.earth || null, medium: v.medium === "voice" ? "voice" : "live", note: v.note && v.note.en ? v.note : null })),
    apps: c.apps.map((a) => ({ t: a.t, v: a.v, role: a.role, note: a.note && a.note.en ? a.note : null })),
    doomsday: { status: c.doomsday?.status || "none", note: c.doomsday?.note && c.doomsday.note.en ? c.doomsday.note : null, source: c.doomsday?.source || null },
    blurb: c.blurb,
  });
}
const header = `// Multiverse Atlas — character database. GENERATED by tools/chars.mjs from the research files; edit there and regenerate.
// apps: appearances on this site's titles (archive footage, photos and mentions excluded). doomsday.status: confirmed (Marvel) | reported (press) | none.
`;
fs.writeFileSync(path.join(ROOT, "data/characters.mjs"), header + "export const CHARACTERS = " + JSON.stringify(out, null, 1) + ";\nexport const TEAMS = " + JSON.stringify(TEAMS_OUT, null, 1) + ";\n");
console.log("characters:", out.length, "appearances:", out.reduce((n, c) => n + c.apps.length, 0), "confirmed in Doomsday:", out.filter((c) => c.doomsday.status === "confirmed").length);
