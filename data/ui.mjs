// Multiverse Atlas — strings for the six map models, the story chapters and the character pages.
// Every string object is { en, pt, es }. PT is Brazilian Portuguese; ES is Latin American Spanish.

export const MODEL_KEYS = ["vertical", "metro", "lanes", "orbit", "story", "eras"];

export const MODELS = {
  vertical: {
    n: { en: "Vertical", pt: "Vertical", es: "Vertical" },
    full: { en: "Vertical timeline", pt: "Linha do tempo vertical", es: "Línea de tiempo vertical" },
    d: { en: "Scroll down and time moves forward. Four lines side by side; one column on phones.", pt: "Role a página e o tempo avança. Quatro linhas lado a lado; uma coluna no celular.", es: "Desplázate y el tiempo avanza. Cuatro líneas lado a lado; una columna en el celular." },
    tag: { en: "Best on phones", pt: "Melhor no celular", es: "Mejor en el celular" },
  },
  metro: {
    n: { en: "Transit map", pt: "Metrô", es: "Metro" },
    full: { en: "Full transit map", pt: "Mapa de metrô completo", es: "Mapa de metro completo" },
    d: { en: "The complete subway-style map with every connection. It opens full screen, with zoom.", pt: "O mapa completo em estilo metrô, com todas as conexões. Abre em tela cheia, com zoom.", es: "El mapa completo estilo metro, con todas las conexiones. Se abre en pantalla completa, con zoom." },
    tag: { en: "Best on computers", pt: "Melhor no computador", es: "Mejor en la computadora" },
  },
  lanes: {
    n: { en: "Lanes", pt: "Raias", es: "Carriles" },
    full: { en: "Franchise lanes", pt: "Raias por franquia", es: "Carriles por franquicia" },
    d: { en: "One line per franchise, side by side in time. Swipe or scroll sideways.", pt: "Uma linha por franquia, lado a lado no tempo. Deslize para os lados.", es: "Una línea por franquicia, lado a lado en el tiempo. Desliza hacia los lados." },
  },
  orbit: {
    n: { en: "Orbit", pt: "Órbita", es: "Órbita" },
    full: { en: "Multiverse orbit", pt: "Órbita do multiverso", es: "Órbita del multiverso" },
    d: { en: "Doomsday at the center. Each studio is a spiral arm; the closer to the center, the newer.", pt: "Vingadores: Doutor Destino no centro. Cada estúdio é um braço da espiral; quanto mais perto do centro, mais recente.", es: "Doomsday en el centro. Cada estudio es un brazo de la espiral; cuanto más cerca del centro, más reciente." },
  },
  story: {
    n: { en: "Story", pt: "História", es: "Historia" },
    full: { en: "Story mode", pt: "Modo história", es: "Modo historia" },
    d: { en: "A guided read in nine chapters. The map follows the text as you scroll.", pt: "Uma leitura guiada em nove capítulos. O mapa acompanha o texto enquanto você rola.", es: "Una lectura guiada en nueve capítulos. El mapa acompaña el texto mientras te desplazas." },
    tag: { en: "Best for beginners", pt: "Melhor para iniciantes", es: "Mejor para principiantes" },
  },
  eras: {
    n: { en: "Eras", pt: "Eras", es: "Eras" },
    full: { en: "Eras in blocks", pt: "Eras em blocos", es: "Eras en bloques" },
    d: { en: "Nine summary blocks. Tap one to see its titles in big cards.", pt: "Nove blocos-resumo. Toque em um para ver os títulos em cartões grandes.", es: "Nueve bloques resumen. Toca uno para ver sus títulos en tarjetas grandes." },
  },
};

// Strings used by the browser app (sent per language in the page config).
export const UI = {
  choose_h: { en: "How do you want to see the map?", pt: "Como você quer ver o mapa?", es: "¿Cómo quieres ver el mapa?" },
  choose_p: { en: "Six ways to read the same titles. Pick one; you can switch any time from the tabs above the map.", pt: "Seis jeitos de ler os mesmos títulos. Escolha um; dá para trocar quando quiser nas abas acima do mapa.", es: "Seis formas de leer los mismos títulos. Elige una; puedes cambiar cuando quieras en las pestañas sobre el mapa." },
  models_label: { en: "Map view", pt: "Modelo do mapa", es: "Modelo del mapa" },
  see_all: { en: "Compare the 6", pt: "Comparar os 6", es: "Comparar los 6" },
  go_to: { en: "Go to", pt: "Ir para", es: "Ir a" },
  ddb: { en: "In Doomsday", pt: "Em Doutor Destino", es: "En Doomsday" },
  all_lines: { en: "All lines, by year", pt: "Todas as linhas, por ano", es: "Todas las líneas, por año" },
  hub_short: { en: "Doomsday", pt: "Doutor Destino", es: "Doomsday" },
  hub_date: { en: "18 Dec 2026 (US)", pt: "16 dez 2026 no Brasil", es: "18 dic 2026 (EE. UU.)" },
  hub_kicker: { en: "The meeting point", pt: "O ponto de encontro", es: "El punto de encuentro" },
  franchise: { en: "Franchise", pt: "Franquia", es: "Franquicia" },
  lanes_aria: { en: "Lanes map. Scroll sideways to move through time.", pt: "Mapa em raias. Role para os lados para avançar no tempo.", es: "Mapa en carriles. Desplázate hacia los lados para avanzar en el tiempo." },
  orbit_aria: { en: "Orbit map: Avengers: Doomsday at the center, titles in spiral arms by studio.", pt: "Mapa em órbita: Vingadores: Doutor Destino no centro e os títulos em braços de espiral por estúdio.", es: "Mapa en órbita: Avengers: Doomsday en el centro y los títulos en brazos de espiral por estudio." },
  orbit_center_k: { en: "AVENGERS", pt: "VINGADORES", es: "AVENGERS" },
  orbit_l1h: { en: "Center:", pt: "Centro:", es: "Centro:" },
  orbit_l1: { en: "Avengers: Doomsday.", pt: "Vingadores: Doutor Destino.", es: "Avengers: Doomsday." },
  orbit_l2h: { en: "Distance from the center:", pt: "Distância do centro:", es: "Distancia al centro:" },
  orbit_l2: { en: "release date. The rings mark 2000, 2008, 2013, 2016, 2021, 2023 and 2025.", pt: "data de lançamento. Os anéis marcam 2000, 2008, 2013, 2016, 2021, 2023 e 2025.", es: "fecha de estreno. Los anillos marcan 2000, 2008, 2013, 2016, 2021, 2023 y 2025." },
  orbit_l3h: { en: "Gold ring:", pt: "Anel dourado:", es: "Anillo dorado:" },
  orbit_l3: { en: "what comes after, 2027 and 2028.", pt: "o que vem depois, 2027 e 2028.", es: "lo que viene después, 2027 y 2028." },
  orbit_note: { en: "Names are shown only for the essentials. Tap any dot to open the title.", pt: "Os nomes aparecem só nos essenciais. Toque em qualquer ponto para abrir o título.", es: "Los nombres aparecen solo en los esenciales. Toca cualquier punto para abrir el título." },
  chapter: { en: "Chapter {i} of {n}", pt: "Capítulo {i} de {n}", es: "Capítulo {i} de {n}" },
  story_aria: { en: "Map that follows the story chapters", pt: "Mapa que acompanha os capítulos da história", es: "Mapa que acompaña los capítulos de la historia" },
  title_one: { en: "title", pt: "título", es: "título" },
  none_here: { en: "no titles", pt: "nenhum título", es: "ningún título" },
  open: { en: "Open", pt: "Abrir", es: "Abrir" },
  all_eras: { en: "All eras", pt: "Todas as eras", es: "Todas las eras" },
  following: { en: "Following", pt: "Seguindo", es: "Siguiendo" },
  see_profile: { en: "See profile", pt: "Ver ficha", es: "Ver ficha" },
  stop: { en: "Stop following", pt: "Parar de seguir", es: "Dejar de seguir" },
  characters_here: { en: "Characters in this title", pt: "Personagens neste título", es: "Personajes en este título" },
  character: { en: "Character", pt: "Personagem", es: "Personaje" },
  voice: { en: "voice", pt: "voz", es: "voz" },
  roles: {
    lead: { en: "lead", pt: "protagonista", es: "protagonista" },
    support: { en: "supporting role", pt: "coadjuvante", es: "papel secundario" },
    cameo: { en: "cameo", pt: "participação rápida", es: "cameo" },
    post: { en: "post-credits scene", pt: "cena pós-créditos", es: "escena poscréditos" },
  },
  dd_label: { en: "In Avengers: Doomsday:", pt: "Em Vingadores: Doutor Destino:", es: "En Avengers: Doomsday:" },
  dd: {
    confirmed: { en: "confirmed by Marvel", pt: "confirmado pela Marvel", es: "confirmado por Marvel" },
    reported: { en: "reported by the press, not official", pt: "noticiado pela imprensa, sem confirmação oficial", es: "reportado por la prensa, sin confirmación oficial" },
    none: { en: "not announced", pt: "não anunciado", es: "no anunciado" },
  },
  actors: { en: "Actors and versions", pt: "Atores e versões", es: "Actores y versiones" },
  appearances: { en: "Appearances, in release order", pt: "Aparições, na ordem de lançamento", es: "Apariciones, en orden de estreno" },
  debut: { en: "First comic appearance", pt: "Primeira aparição nos quadrinhos", es: "Primera aparición en cómics" },
  teams: { en: "Teams", pt: "Equipes", es: "Equipos" },
  follow_on_map: { en: "Follow on the map", pt: "Seguir no mapa", es: "Seguir en el mapa" },
  characters_n: { en: "characters", pt: "personagens", es: "personajes" },
  follow_label: { en: "Follow a character", pt: "Siga um personagem", es: "Sigue a un personaje" },
  follow_none: { en: "No one", pt: "Ninguém", es: "Nadie" },
  open_full: { en: "Open the full map", pt: "Abrir o mapa completo", es: "Abrir el mapa completo" },
  open_full_sub: { en: "Full screen with zoom. The page keeps scrolling normally.", pt: "Tela cheia com zoom. A página continua rolando normalmente.", es: "Pantalla completa con zoom. La página sigue desplazándose con normalidad." },
  fs_title: { en: "Full map", pt: "Mapa completo", es: "Mapa completo" },
  fs_hint: { en: "Drag to move · scroll or pinch to zoom · Esc closes", pt: "Arraste para mover · roda ou pinça para zoom · Esc fecha", es: "Arrastra para mover · rueda o pellizco para zoom · Esc cierra" },
};

// Column names (vertical model) and sector names (orbit model).
export const VCOLS = {
  mcu: { en: "MCU · Films", pt: "MCU · Filmes", es: "MCU · Películas" },
  tv: { en: "MCU · Series & animation", pt: "MCU · Séries e animações", es: "MCU · Series y animación" },
  spider: { en: "Spider-Man · Sony", pt: "Homem-Aranha · Sony", es: "Spider-Man · Sony" },
  fox: { en: "Fox → MCU · X-Men, Fantastic Four, Deadpool", pt: "Fox → MCU · X-Men, Quarteto, Deadpool", es: "Fox → MCU · X-Men, 4 Fantásticos, Deadpool" },
};
export const ORBIT = {
  mcu: { en: "MCU · Films", pt: "MCU · Filmes", es: "MCU · Películas" },
  mcus: { en: "MCU · Series", pt: "MCU · Séries", es: "MCU · Series" },
  anim: { en: "Animation", pt: "Animações", es: "Animación" },
  spider: { en: "Spider-Man · Sony", pt: "Homem-Aranha · Sony", es: "Spider-Man · Sony" },
  fox: { en: "Fox · X-Men, FF, Deadpool", pt: "Fox · X-Men, Quarteto, Deadpool", es: "Fox · X-Men, 4F, Deadpool" },
};

// Story mode: one chapter per era, in the same order as the eras (7 eras, then Doomsday, then "after").
export const STORY = [
  { h: { en: "Before the MCU", pt: "Antes do MCU", es: "Antes del MCU" },
    p: { en: "X-Men (2000) and Sam Raimi's Spider-Man (2002) proved that Marvel heroes could fill theaters. Each studio kept its own characters: Fox had the X-Men and the Fantastic Four, Sony had Spider-Man. Fox's X-Men come back in Doomsday.",
         pt: "X-Men (2000) e o Homem-Aranha de Sam Raimi (2002) mostraram que heróis da Marvel lotavam cinemas. Cada estúdio tinha seus personagens: a Fox ficou com X-Men e Quarteto Fantástico, a Sony com o Aranha. Os X-Men da Fox voltam em Vingadores: Doutor Destino.",
         es: "X-Men (2000) y el Spider-Man de Sam Raimi (2002) demostraron que los héroes de Marvel llenaban cines. Cada estudio tenía sus personajes: Fox, los X-Men y los 4 Fantásticos; Sony, a Spider-Man. Los X-Men de Fox regresan en Doomsday." } },
  { h: { en: "Phase 1: the team assembles", pt: "Fase 1: a equipe se forma", es: "Fase 1: se forma el equipo" },
    p: { en: "Iron Man (2008) launches the MCU, and its post-credits scene promises a team. Each film introduces a hero until The Avengers (2012) brings them together. At the end, Thanos appears for the first time.",
         pt: "Homem de Ferro (2008) abre o MCU, e a cena pós-créditos promete uma equipe. Cada filme apresenta um herói até Os Vingadores (2012) reunir todos. No fim, Thanos aparece pela primeira vez.",
         es: "Iron Man (2008) inaugura el MCU y su escena poscréditos promete un equipo. Cada película presenta a un héroe hasta que Los Vengadores (2012) los reúne. Al final, Thanos aparece por primera vez." } },
  { h: { en: "Phase 2: the Infinity Stones", pt: "Fase 2: as Joias do Infinito", es: "Fase 2: las Gemas del Infinito" },
    p: { en: "The films scatter the Infinity Stones across the cosmos. The Winter Soldier brings down S.H.I.E.L.D., and Age of Ultron adds Wanda and Vision to the team.",
         pt: "Os filmes espalham as Joias do Infinito pelo cosmos. O Soldado Invernal derruba a S.H.I.E.L.D., e Era de Ultron traz Wanda e o Visão para a equipe.",
         es: "Las películas reparten las Gemas del Infinito por el cosmos. El Soldado del Invierno derriba a S.H.I.E.L.D. y Era de Ultrón suma a Wanda y Visión al equipo." } },
  { h: { en: "Phase 3: from Civil War to Endgame", pt: "Fase 3: da Guerra Civil ao Ultimato", es: "Fase 3: de Civil War a Endgame" },
    p: { en: "Civil War splits the Avengers. Thanos gathers the Stones in Infinity War, and Endgame closes the Infinity Saga. At Fox, Logan (2017) says goodbye to Hugh Jackman's Wolverine, until he returns in 2024.",
         pt: "Guerra Civil racha os Vingadores. Thanos reúne as Joias em Guerra Infinita, e Ultimato fecha a Saga do Infinito. Na Fox, Logan (2017) se despede do Wolverine de Hugh Jackman, até ele voltar em 2024.",
         es: "Civil War divide a los Vengadores. Thanos reúne las Gemas en Infinity War y Endgame cierra la Saga del Infinito. En Fox, Logan (2017) despide al Wolverine de Hugh Jackman, hasta que regresa en 2024." } },
  { h: { en: "Phase 4: the multiverse opens", pt: "Fase 4: o multiverso se abre", es: "Fase 4: se abre el multiverso" },
    p: { en: "Loki sets the branching timeline free. No Way Home brings back Tobey Maguire's and Andrew Garfield's Spider-Men. Doctor Strange in the Multiverse of Madness travels through other realities.",
         pt: "Loki libera a linha do tempo ramificada. Sem Volta para Casa traz de volta os Aranhas de Tobey Maguire e Andrew Garfield. Doutor Estranho no Multiverso da Loucura viaja por outras realidades.",
         es: "Loki libera la línea temporal ramificada. Sin camino a casa trae de vuelta a los Spider-Man de Tobey Maguire y Andrew Garfield. Doctor Strange en el multiverso de la locura viaja por otras realidades." } },
  { h: { en: "Phase 5: the TVA and the mutants", pt: "Fase 5: a TVA e os mutantes", es: "Fase 5: la TVA y los mutantes" },
    p: { en: "Loki takes his place at the Tree of Time at the end of season 2. Deadpool & Wolverine brings Fox characters into the MCU. After Jonathan Majors was dropped, Marvel replaced Kang with Doctor Doom as the main villain.",
         pt: "Loki assume seu lugar na Árvore do Tempo no fim da 2ª temporada. Deadpool & Wolverine leva personagens da Fox para dentro do MCU. Depois da saída de Jonathan Majors, a Marvel trocou Kang pelo Doutor Destino como grande vilão.",
         es: "Loki ocupa su lugar en el Árbol del Tiempo al final de la temporada 2. Deadpool & Wolverine lleva personajes de Fox al MCU. Tras la salida de Jonathan Majors, Marvel reemplazó a Kang por el Doctor Doom como gran villano." } },
  { h: { en: "Phases 5–6: the pieces meet", pt: "Fases 5 e 6: as peças se encontram", es: "Fases 5 y 6: las piezas se juntan" },
    p: { en: "Thunderbolts* forms the New Avengers. The Fantastic Four: First Steps comes from Earth-828, and its post-credits scene shows a figure in Doom's mask near little Franklin. In September 2026, Avengers: Endgame Encore added new scenes that, according to the Russo brothers, lead into Doomsday.",
         pt: "Thunderbolts* forma os Novos Vingadores. Quarteto Fantástico: Primeiros Passos vem da Terra-828, e a cena pós-créditos mostra uma figura com a máscara do Destino perto do pequeno Franklin. Em setembro de 2026, a versão Encore de Ultimato ganhou cenas novas que, segundo os irmãos Russo, levam a Vingadores: Doutor Destino.",
         es: "Thunderbolts* forma a los Nuevos Vengadores. Los 4 Fantásticos: Primeros pasos viene de la Tierra-828 y su escena poscréditos muestra una figura con la máscara de Doom cerca del pequeño Franklin. En septiembre de 2026, Endgame Bonus (Encore en inglés) sumó escenas nuevas que, según los hermanos Russo, llevan a Doomsday." } },
  { h: { en: "18 December 2026: Doomsday", pt: "16 de dezembro de 2026 — Vingadores: Doutor Destino", es: "Diciembre de 2026: Doomsday" },
    p: { en: "Heroes from three universes, including the MCU's Earth-616, the Fantastic Four of Earth-828 and Fox's X-Men, face Robert Downey Jr.'s Doctor Doom. Directed by Anthony and Joe Russo. It opens on 18 December in the US and on 16 December in the UK and Brazil.",
         pt: "Heróis de três universos, entre eles a Terra-616 do MCU, o Quarteto Fantástico da Terra-828 e os X-Men da Fox, enfrentam o Doutor Destino de Robert Downey Jr. Direção de Anthony e Joe Russo. Estreia em 16 de dezembro no Brasil e em 18 de dezembro nos EUA.",
         es: "Héroes de tres universos, entre ellos la Tierra-616 del MCU, los 4 Fantásticos de la Tierra-828 y los X-Men de Fox, enfrentan al Doctor Doom de Robert Downey Jr. Dirigen Anthony y Joe Russo. Se estrena el 18 de diciembre en EE. UU.; la fecha varía según el país." } },
  { h: { en: "After: Secret Wars", pt: "Depois: Guerras Secretas", es: "Después: Secret Wars" },
    p: { en: "Avengers: Secret Wars, set for 17 December 2027, closes the Multiverse Saga. Beyond the Spider-Verse arrives in June 2027, and X-Men, Ghost Rider and Black Panther 3 are dated for 2028.",
         pt: "Vingadores: Guerras Secretas, marcado para 17 de dezembro de 2027, fecha a Saga do Multiverso. Além do Aranhaverso chega em junho de 2027, e X-Men, Motoqueiro Fantasma e Pantera Negra 3 têm data em 2028.",
         es: "Avengers: Secret Wars, previsto para el 17 de diciembre de 2027, cierra la Saga del Multiverso. Beyond the Spider-Verse llega en junio de 2027, y X-Men, Ghost Rider y Pantera Negra 3 tienen fecha en 2028." } },
];

// Character families: used for filters, colors and the "follow" menu.
export const FAMILIES = {
  avengers: { en: "Avengers & heroes", pt: "Vingadores e heróis", es: "Vengadores y héroes", color: "#2EC4D6" },
  cosmic: { en: "Cosmic & Asgard", pt: "Cósmicos e Asgard", es: "Cósmicos y Asgard", color: "#C6B3FF" },
  mystic: { en: "Magic & multiverse", pt: "Magia e multiverso", es: "Magia y multiverso", color: "#A86BFF" },
  wakanda: { en: "Wakanda & Talokan", pt: "Wakanda e Talokan", es: "Wakanda y Talokan", color: "#8E6BEF" },
  street: { en: "Thunderbolts & street heroes", pt: "Thunderbolts e heróis de rua", es: "Thunderbolts y héroes urbanos", color: "#FF9838" },
  ff: { en: "Fantastic Four", pt: "Quarteto Fantástico", es: "Los 4 Fantásticos", color: "#FF8A3D" },
  spider: { en: "Spider-Man & Sony", pt: "Homem-Aranha e Sony", es: "Spider-Man y Sony", color: "#E5484D" },
  xmen: { en: "X-Men & Deadpool", pt: "X-Men e Deadpool", es: "X-Men y Deadpool", color: "#4F7CFF" },
  villain: { en: "Villains", pt: "Vilões", es: "Villanos", color: "#FF5A5A" },
};
export const GROUP_TO_FAMILY = {
  avengers: "avengers", shield: "avengers", quantum: "avengers", heroes: "avengers",
  asgard: "cosmic", guardians: "cosmic", cosmic: "cosmic",
  mystic: "mystic", tva: "mystic", westview: "mystic",
  wakanda: "wakanda", thunderbolts: "street", street: "street", ff: "ff",
  spider: "spider", sony: "spider", spiderverse: "spider",
  xmen: "xmen", deadpool: "xmen", villain: "villain",
};

// Character pages and the characters index.
export const CHAR_COPY = {
  nav: { en: "Characters", pt: "Personagens", es: "Personajes" },
  kicker: { en: "Who is who, in every universe", pt: "Quem é quem, em cada universo", es: "Quién es quién, en cada universo" },
  h1: { en: "Marvel characters", pt: "Personagens da Marvel", es: "Personajes de Marvel" },
  lede: { en: "Every main and recurring character across the MCU, Fox, Sony and animation: who played them, in which titles they appear, in order, and whether they are in Avengers: Doomsday.", pt: "Os principais personagens e os que voltam em mais de um título no MCU, na Fox, na Sony e nas animações: quem interpretou, em quais títulos aparecem, em ordem, e se estão em Vingadores: Doutor Destino.", es: "Los personajes principales y recurrentes del MCU, Fox, Sony y la animación: quién los interpretó, en qué títulos aparecen, en orden, y si están en Avengers: Doomsday." },
  search: { en: "Search a character or actor…", pt: "Buscar personagem ou ator…", es: "Buscar personaje o actor…" },
  dd_only: { en: "In Avengers: Doomsday", pt: "Em Vingadores: Doutor Destino", es: "En Avengers: Doomsday" },
  empty: { en: "No character matches these filters.", pt: "Nenhum personagem com esses filtros.", es: "Ningún personaje con estos filtros." },
  method: { en: "Appearances count live-action and animated titles from this site. Archive footage, photos and mentions are not counted. Doomsday status is “confirmed” only when Marvel announced it.", pt: "As aparições contam títulos live-action e animados deste site. Imagens de arquivo, fotos e menções não contam. A situação em Vingadores: Doutor Destino só é “confirmada” quando a Marvel anunciou.", es: "Las apariciones cuentan títulos de acción real y animados de este sitio. No cuentan imágenes de archivo, fotos ni menciones. El estado en Doomsday es “confirmado” solo si Marvel lo anunció." },
  page_title: { en: "{name}: Every Marvel Movie and Series in Order", pt: "{name}: todos os filmes e séries em ordem", es: "{name}: todas sus películas y series en orden" },
  page_desc: { en: "{name} appears in {n} Marvel titles on this map. Actors, versions, the order to watch them and the status in Avengers: Doomsday.", pt: "{name} aparece em {n} títulos da Marvel deste mapa. Atores, versões, a ordem para assistir e a situação em Vingadores: Doutor Destino.", es: "{name} aparece en {n} títulos de Marvel de este mapa. Actores, versiones, el orden para verlos y su estado en Avengers: Doomsday." },
  meta_title: { en: "Marvel Characters: Every Appearance, Actor and Version", pt: "Personagens da Marvel: aparições, atores e versões", es: "Personajes de Marvel: apariciones, actores y versiones" },
  meta_desc: { en: "Loki, Wolverine, Peter Parker, Doctor Doom and more: every Marvel character's appearances in order, actors by universe and who is confirmed in Avengers: Doomsday.", pt: "Loki, Wolverine, Peter Parker, Doutor Destino e mais: as aparições de cada personagem em ordem, os atores por universo e quem está confirmado em Vingadores: Doutor Destino.", es: "Loki, Wolverine, Peter Parker, Doctor Doom y más: las apariciones de cada personaje en orden, los actores por universo y quién está confirmado en Avengers: Doomsday." },
  watch_h: { en: "Where {name} appears, in order", pt: "Onde {name} aparece, em ordem", es: "Dónde aparece {name}, en orden" },
  see_map: { en: "Follow on the map", pt: "Seguir no mapa", es: "Seguir en el mapa" },
  all_link: { en: "All characters", pt: "Todos os personagens", es: "Todos los personajes" },
};
