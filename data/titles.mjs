// Multiverse Atlas — title database (single source of truth).
// Text arrays are always [en, pt-BR, es]. Facts verified on 2026-11-27.
// lane: mcu | mcus | anim | ff | xmen | dp | raimi | webb | sony | sv
// imp:  e essential · m very important · r recommended · c complementary · o optional · u other universe · q upcoming/unconfirmed

export const TITLES = [
  // ───────────── MCU · Infinity Saga ─────────────
  { id: "iron-man", t: ["Iron Man", "Homem de Ferro", "Iron Man: El hombre de hierro"], type: "film", y: 2008, d: "2008-05-02", lane: "mcu", phase: 1, imp: "m",
    cast: "Tony Stark (Robert Downey Jr.), Pepper Potts, James Rhodes", foe: "Obadiah Stane", links: ["the-avengers", "avengers-doomsday"],
    syn: ["Billionaire weapons maker Tony Stark is kidnapped, builds an armored suit to escape and decides to change his life.",
          "O bilionário fabricante de armas Tony Stark é sequestrado, constrói uma armadura para fugir e decide mudar de vida.",
          "El millonario fabricante de armas Tony Stark es secuestrado, construye una armadura para escapar y decide cambiar su vida."],
    why: ["It launched the MCU. Robert Downey Jr. returns in Avengers: Doomsday as a different character: Doctor Doom.",
          "Inaugurou o MCU. Robert Downey Jr. volta em Vingadores: Doutor Destino como outro personagem: o Doutor Destino.",
          "Inauguró el MCU. Robert Downey Jr. regresa en Avengers: Doomsday como otro personaje: el Doctor Doom."],
    post: ["Nick Fury tells Tony about the Avengers Initiative.", "Nick Fury fala a Tony sobre a Iniciativa Vingadores.", "Nick Fury le habla a Tony de la Iniciativa Vengadores."] },

  { id: "the-incredible-hulk", t: ["The Incredible Hulk", "O Incrível Hulk", "El increíble Hulk"], type: "film", y: 2008, d: "2008-06-13", lane: "mcu", phase: 1, imp: "c",
    cast: "Bruce Banner (Edward Norton)", foe: ["Emil Blonsky / Abomination", "Emil Blonsky / Abominável", "Emil Blonsky / Abominación"], links: ["captain-america-brave-new-world"],
    syn: ["On the run from the army, Bruce Banner searches for a cure for the condition that turns him into the Hulk.",
          "Fugindo do exército, Bruce Banner procura uma cura para a condição que o transforma no Hulk.",
          "Huyendo del ejército, Bruce Banner busca una cura para la condición que lo convierte en Hulk."],
    why: ["General Ross and Samuel Sterns come back in Captain America: Brave New World (2025).",
          "O general Ross e Samuel Sterns voltam em Capitão América: Admirável Mundo Novo (2025).",
          "El general Ross y Samuel Sterns regresan en Capitán América: Un nuevo mundo (2025)."],
    post: ["In the final scene, Tony Stark talks to General Ross about putting a team together.", "Na cena final, Tony Stark conversa com o general Ross sobre montar uma equipe.", "En la escena final, Tony Stark habla con el general Ross sobre formar un equipo."] },

  { id: "iron-man-2", t: ["Iron Man 2", "Homem de Ferro 2", "Iron Man 2"], type: "film", y: 2010, d: "2010-05-07", lane: "mcu", phase: 1, imp: "o",
    cast: ["Tony Stark, James Rhodes, Natasha Romanoff (Scarlett Johansson, debut)", "Tony Stark, James Rhodes, Natasha Romanoff (Scarlett Johansson, estreia)", "Tony Stark, James Rhodes, Natasha Romanoff (Scarlett Johansson, debut)"], foe: "Ivan Vanko, Justin Hammer", links: ["thor"],
    syn: ["Tony faces government pressure, a Russian rival and the reactor that keeps him alive while slowly poisoning him.",
          "Tony enfrenta o governo, um rival russo e o reator que o mantém vivo enquanto o envenena aos poucos.",
          "Tony enfrenta al gobierno, a un rival ruso y al reactor que lo mantiene vivo mientras lo envenena poco a poco."],
    why: ["Introduces Black Widow. Very little of it matters for Doomsday.", "Apresenta a Viúva Negra. Quase nada aqui pesa para Vingadores: Doutor Destino.", "Presenta a la Viuda Negra. Casi nada aquí importa para Doomsday."],
    post: ["Agent Coulson finds Thor's hammer in a crater in New Mexico.", "O agente Coulson encontra o martelo de Thor numa cratera no Novo México.", "El agente Coulson encuentra el martillo de Thor en un cráter de Nuevo México."] },

  { id: "thor", t: ["Thor", "Thor", "Thor"], type: "film", y: 2011, d: "2011-05-06", lane: "mcu", phase: 1, imp: "r",
    cast: "Thor (Chris Hemsworth), Jane Foster (Natalie Portman)", foe: "Loki (Tom Hiddleston)", links: ["the-avengers", "loki-season-1"],
    syn: ["Asgard's arrogant prince is banished to Earth and must prove he is worthy of his hammer.",
          "O arrogante príncipe de Asgard é banido para a Terra e precisa provar que merece seu martelo.",
          "El arrogante príncipe de Asgard es desterrado a la Tierra y debe demostrar que es digno de su martillo."],
    why: ["Thor and Loki are both in the Avengers: Doomsday cast.", "Thor e Loki estão no elenco de Vingadores: Doutor Destino.", "Thor y Loki están en el reparto de Avengers: Doomsday."],
    post: ["Nick Fury shows Dr. Selvig the Tesseract while Loki secretly controls Selvig.", "Nick Fury mostra o Tesseract ao dr. Selvig — que está sendo controlado por Loki.", "Nick Fury le muestra el Teseracto al Dr. Selvig, controlado en secreto por Loki."] },

  { id: "captain-america-the-first-avenger", t: ["Captain America: The First Avenger", "Capitão América: O Primeiro Vingador", "Capitán América: El primer vengador"], type: "film", y: 2011, d: "2011-07-22", lane: "mcu", phase: 1, imp: "m",
    cast: "Steve Rogers (Chris Evans), Peggy Carter (Hayley Atwell), Bucky Barnes (Sebastian Stan)", foe: ["Red Skull and HYDRA", "Caveira Vermelha e a HIDRA", "Cráneo Rojo y HYDRA"], links: ["captain-america-the-winter-soldier", "avengers-endgame"],
    syn: ["During World War II, a frail young man becomes a super-soldier, fights HYDRA and ends up frozen until the present day.",
          "Na Segunda Guerra, um jovem frágil vira supersoldado, enfrenta a HIDRA e acaba congelado até os dias de hoje.",
          "En la Segunda Guerra Mundial, un joven frágil se convierte en supersoldado, combate a HYDRA y queda congelado hasta el presente."],
    why: ["Chris Evans returns as Steve Rogers in Avengers: Doomsday.", "Chris Evans volta como Steve Rogers em Vingadores: Doutor Destino.", "Chris Evans regresa como Steve Rogers en Avengers: Doomsday."],
    post: ["A teaser for The Avengers.", "Um teaser de Os Vingadores.", "Un adelanto de Los Vengadores."] },

  { id: "the-avengers", t: ["The Avengers", "Os Vingadores", "Los Vengadores"], type: "film", y: 2012, d: "2012-05-04", lane: "mcu", phase: 1, imp: "e",
    cast: ["Iron Man, Captain America, Thor, Hulk (Mark Ruffalo), Black Widow, Hawkeye (Jeremy Renner)", "Homem de Ferro, Capitão América, Thor, Hulk (Mark Ruffalo), Viúva Negra, Gavião Arqueiro (Jeremy Renner)", "Iron Man, Capitán América, Thor, Hulk (Mark Ruffalo), Viuda Negra, Ojo de Halcón (Jeremy Renner)"], foe: ["Loki and the Chitauri", "Loki e os chitauri", "Loki y los chitauri"], links: ["avengers-endgame", "loki-season-1"],
    syn: ["Nick Fury assembles Earth's heroes to stop Loki from using the Tesseract to invade the planet: the Battle of New York.",
          "Nick Fury reúne os heróis da Terra para impedir que Loki use o Tesseract para invadir o planeta: a Batalha de Nova York.",
          "Nick Fury reúne a los héroes de la Tierra para impedir que Loki use el Teseracto para invadir el planeta: la Batalla de Nueva York."],
    why: ["The team is born — and the 2012 Loki seen here is the variant who stars in Loki and is confirmed for Doomsday.",
          "O time nasce — e o Loki de 2012 deste filme é a variante que protagoniza a série Loki e está confirmada em Vingadores: Doutor Destino.",
          "Nace el equipo, y el Loki de 2012 de esta película es la variante que protagoniza la serie Loki y está confirmada en Doomsday."],
    post: ["Thanos appears for the first time (mid-credits); the team eats shawarma (end).", "Thanos aparece pela primeira vez (meio dos créditos); o time come shawarma (fim).", "Thanos aparece por primera vez (mitad de los créditos); el equipo come shawarma (final)."] },

  { id: "iron-man-3", t: ["Iron Man 3", "Homem de Ferro 3", "Iron Man 3"], type: "film", y: 2013, d: "2013-05-03", lane: "mcu", phase: 2, imp: "o",
    cast: "Tony Stark, Pepper Potts", foe: "Aldrich Killian", links: ["shang-chi"],
    syn: ["Shaken after New York, Tony loses his home and has to reinvent himself without the armor.",
          "Abalado depois de Nova York, Tony perde a casa e precisa se reinventar sem a armadura.",
          "Afectado tras Nueva York, Tony pierde su casa y debe reinventarse sin la armadura."],
    why: ["The real Mandarin only shows up later, in Shang-Chi.", "O verdadeiro Mandarim só aparece depois, em Shang-Chi.", "El verdadero Mandarín solo aparece después, en Shang-Chi."],
    post: ["Tony tells the whole story to a sleepy Bruce Banner.", "Tony conta toda a história a um Bruce Banner sonolento.", "Tony le cuenta toda la historia a un Bruce Banner adormilado."] },

  { id: "thor-the-dark-world", t: ["Thor: The Dark World", "Thor: O Mundo Sombrio", "Thor: Un mundo oscuro"], type: "film", y: 2013, d: "2013-11-08", lane: "mcu", phase: 2, imp: "o",
    cast: "Thor, Jane Foster, Loki", foe: "Malekith", links: ["avengers-infinity-war"],
    syn: ["Dark elves want to use the Aether to plunge the universe into darkness.", "Elfos negros querem usar o Éter para mergulhar o universo na escuridão.", "Los elfos oscuros quieren usar el Éter para sumir el universo en la oscuridad."],
    why: ["The Aether is the Reality Stone; otherwise optional.", "O Éter é a Joia da Realidade; fora isso, opcional.", "El Éter es la Gema de la Realidad; por lo demás, opcional."],
    post: ["The Aether is handed to the Collector (mid); Thor returns to Jane (end).", "O Éter é entregue ao Colecionador (meio); Thor volta para Jane (fim).", "El Éter es entregado al Coleccionista (mitad); Thor vuelve con Jane (final)."] },

  { id: "captain-america-the-winter-soldier", t: ["Captain America: The Winter Soldier", "Capitão América 2: O Soldado Invernal", "Capitán América y el Soldado del Invierno"], type: "film", y: 2014, d: "2014-04-04", lane: "mcu", phase: 2, imp: "m",
    cast: "Steve Rogers, Natasha Romanoff, Sam Wilson (Anthony Mackie)", foe: ["Alexander Pierce, HYDRA, the Winter Soldier", "Alexander Pierce, a HIDRA e o Soldado Invernal", "Alexander Pierce, HYDRA y el Soldado del Invierno"], links: ["captain-america-civil-war", "the-falcon-and-the-winter-soldier"],
    syn: ["Steve discovers HYDRA has taken over S.H.I.E.L.D. — and that the assassin hunting him is a brainwashed Bucky.",
          "Steve descobre que a HIDRA tomou a S.H.I.E.L.D. — e que o assassino que o persegue é Bucky, sob lavagem cerebral.",
          "Steve descubre que HYDRA se apoderó de S.H.I.E.L.D. y que el asesino que lo persigue es Bucky, con el cerebro lavado."],
    why: ["Sam (now Captain America) and Bucky are both in Doomsday.", "Sam (hoje Capitão América) e Bucky estão em Vingadores: Doutor Destino.", "Sam (hoy Capitán América) y Bucky están en Doomsday."],
    post: ["Loki's scepter and the twins Wanda and Pietro (mid); Bucky visits the Captain America exhibit (end).", "O cetro de Loki e os gêmeos Wanda e Pietro (meio); Bucky visita a exposição do Capitão (fim).", "El cetro de Loki y los gemelos Wanda y Pietro (mitad); Bucky visita la exposición del Capitán (final)."] },

  { id: "guardians-of-the-galaxy", t: ["Guardians of the Galaxy", "Guardiões da Galáxia", "Guardianes de la Galaxia"], type: "film", y: 2014, d: "2014-08-01", lane: "mcu", phase: 2, imp: "r",
    cast: "Peter Quill, Gamora, Drax, Rocket, Groot", foe: ["Ronan the Accuser", "Ronan, o Acusador", "Ronan el Acusador"], links: ["avengers-infinity-war"],
    syn: ["A band of misfits teams up to protect an orb that hides an Infinity Stone.", "Um grupo de desajustados se une para proteger uma esfera que guarda uma Joia do Infinito.", "Un grupo de inadaptados se une para proteger un orbe que oculta una Gema del Infinito."],
    why: ["Explains the Infinity Stones and who Thanos is.", "Explica as Joias do Infinito e quem é Thanos.", "Explica las Gemas del Infinito y quién es Thanos."],
    post: ["The Collector and Howard the Duck.", "O Colecionador e Howard, o Pato.", "El Coleccionista y Howard el Pato."] },

  { id: "avengers-age-of-ultron", t: ["Avengers: Age of Ultron", "Vingadores: Era de Ultron", "Avengers: Era de Ultrón"], type: "film", y: 2015, d: "2015-05-01", lane: "mcu", phase: 2, imp: "m",
    cast: ["The Avengers; Wanda Maximoff and Vision debut", "Os Vingadores; estreiam Wanda Maximoff e Visão", "Los Vengadores; debutan Wanda Maximoff y Visión"], foe: ["Ultron (James Spader)", "Ultron (James Spader)", "Ultrón (James Spader)"], links: ["wandavision", "visionquest", "captain-america-civil-war"],
    syn: ["An artificial intelligence built to protect the world decides humanity must go.", "Uma inteligência artificial criada para proteger o mundo conclui que a humanidade deve desaparecer.", "Una inteligencia artificial creada para proteger el mundo decide que la humanidad debe desaparecer."],
    why: ["Origin of Wanda and Vision; Ultron returns in VisionQuest (2026).", "Origem de Wanda e Visão; Ultron volta em VisionQuest (2026).", "Origen de Wanda y Visión; Ultrón regresa en VisionQuest (2026)."],
    post: ["Thanos takes the Infinity Gauntlet and decides to act himself.", "Thanos pega a Manopla do Infinito e decide agir pessoalmente.", "Thanos toma el Guantelete del Infinito y decide actuar él mismo."] },

  { id: "ant-man", t: ["Ant-Man", "Homem-Formiga", "Ant-Man: El hombre hormiga"], type: "film", y: 2015, d: "2015-07-17", lane: "mcu", phase: 2, imp: "r",
    cast: "Scott Lang (Paul Rudd), Hank Pym, Hope van Dyne", foe: ["Darren Cross / Yellowjacket", "Darren Cross / Jaqueta Amarela", "Darren Cross / Chaqueta Amarilla"], links: ["avengers-endgame", "ant-man-and-the-wasp-quantumania"],
    syn: ["An ex-thief gets a suit that shrinks him and helps Hank Pym protect his technology.", "Um ex-ladrão recebe um traje que encolhe e ajuda Hank Pym a proteger sua tecnologia.", "Un exladrón recibe un traje que lo encoge y ayuda a Hank Pym a proteger su tecnología."],
    why: ["Introduces the Quantum Realm — key to Endgame. Scott Lang is in Doomsday.", "Apresenta o Reino Quântico, chave de Ultimato. Scott Lang está em Vingadores: Doutor Destino.", "Presenta el Reino Cuántico, clave de Endgame. Scott Lang está en Doomsday."],
    post: ["Hope gets the Wasp suit (mid); Steve and Sam find Bucky (end).", "Hope ganha o traje da Vespa (meio); Steve e Sam encontram Bucky (fim).", "Hope recibe el traje de la Avispa (mitad); Steve y Sam encuentran a Bucky (final)."] },

  { id: "captain-america-civil-war", t: ["Captain America: Civil War", "Capitão América: Guerra Civil", "Capitán América: Civil War"], type: "film", y: 2016, d: "2016-05-06", lane: "mcu", phase: 3, imp: "e",
    cast: ["Steve Rogers, Tony Stark and most Avengers; Black Panther and Tom Holland's Spider-Man debut", "Steve Rogers, Tony Stark e quase todos os Vingadores; estreiam o Pantera Negra e o Homem-Aranha de Tom Holland", "Steve Rogers, Tony Stark y casi todos los Vengadores; debutan Pantera Negra y el Spider-Man de Tom Holland"], foe: "Helmut Zemo", links: ["black-panther", "spider-man-homecoming", "avengers-infinity-war"],
    syn: ["A UN accord to control superheroes splits the Avengers into two sides.", "Um acordo da ONU para controlar os heróis divide os Vingadores em dois lados.", "Un acuerdo de la ONU para controlar a los héroes divide a los Vengadores en dos bandos."],
    why: ["The team breaks apart until Endgame; it also introduces T'Challa and the MCU's Peter Parker.", "O time se separa até Ultimato; também apresenta T'Challa e o Peter Parker do MCU.", "El equipo se separa hasta Endgame; además presenta a T'Challa y al Peter Parker del MCU."],
    post: ["Bucky goes back into cryo in Wakanda (mid); Peter tests his Spider-Signal (end).", "Bucky volta à criogenia em Wakanda (meio); Peter testa o sinal do Aranha (fim).", "Bucky vuelve a la criogenia en Wakanda (mitad); Peter prueba su señal arácnida (final)."] },

  { id: "doctor-strange", t: ["Doctor Strange", "Doutor Estranho", "Doctor Strange: Hechicero supremo"], type: "film", y: 2016, d: "2016-11-04", lane: "mcu", phase: 3, imp: "r",
    cast: ["Stephen Strange (Benedict Cumberbatch), Wong, the Ancient One", "Stephen Strange (Benedict Cumberbatch), Wong, a Anciã", "Stephen Strange (Benedict Cumberbatch), Wong, la Anciana"], foe: "Kaecilius, Dormammu", links: ["spider-man-no-way-home", "doctor-strange-in-the-multiverse-of-madness"],
    syn: ["An arrogant surgeon loses the use of his hands and discovers magic.", "Um cirurgião arrogante perde os movimentos das mãos e descobre a magia.", "Un cirujano arrogante pierde la movilidad de sus manos y descubre la magia."],
    why: ["Magic, the Time Stone and other dimensions. Strange's role in Doomsday has not been confirmed.", "Magia, a Joia do Tempo e outras dimensões. A presença de Strange em Vingadores: Doutor Destino não foi confirmada.", "Magia, la Gema del Tiempo y otras dimensiones. La presencia de Strange en Doomsday no está confirmada."],
    post: ["Strange meets Thor (mid); Mordo starts stripping sorcerers of their power (end).", "Strange recebe Thor (meio); Mordo começa a tirar poderes de feiticeiros (fim).", "Strange recibe a Thor (mitad); Mordo empieza a quitarles el poder a los hechiceros (final)."] },

  { id: "guardians-of-the-galaxy-vol-2", t: ["Guardians of the Galaxy Vol. 2", "Guardiões da Galáxia Vol. 2", "Guardianes de la Galaxia Vol. 2"], type: "film", y: 2017, d: "2017-05-05", lane: "mcu", phase: 3, imp: "c",
    cast: ["The Guardians", "Os Guardiões", "Los Guardianes"], foe: "Ego", links: ["guardians-of-the-galaxy-vol-3"],
    syn: ["Peter Quill meets his father — a cosmic being with dangerous plans.", "Peter Quill conhece o pai — um ser cósmico com planos perigosos.", "Peter Quill conoce a su padre, un ser cósmico con planes peligrosos."],
    why: ["Optional on the road to Doomsday.", "Opcional no caminho até Vingadores: Doutor Destino.", "Opcional en el camino a Doomsday."],
    post: ["Five scenes; one teases Adam Warlock.", "Cinco cenas; uma anuncia Adam Warlock.", "Cinco escenas; una anuncia a Adam Warlock."] },

  { id: "spider-man-homecoming", t: ["Spider-Man: Homecoming", "Homem-Aranha: De Volta ao Lar", "Spider-Man: De regreso a casa"], type: "film", y: 2017, d: "2017-07-07", lane: "mcu", phase: 3, imp: "r", studio: "Sony / Marvel Studios",
    cast: "Peter Parker (Tom Holland), Tony Stark", foe: ["Vulture (Adrian Toomes)", "Abutre (Adrian Toomes)", "Buitre (Adrian Toomes)"], links: ["spider-man-far-from-home", "morbius"],
    syn: ["Peter tries to prove to Tony Stark that he is ready to be an Avenger.", "Peter tenta provar a Tony Stark que está pronto para ser um Vingador.", "Peter intenta demostrarle a Tony Stark que está listo para ser un Vengador."],
    why: ["The MCU's Spider-Man, co-produced by Sony and Marvel Studios.", "O Homem-Aranha do MCU, coproduzido por Sony e Marvel Studios.", "El Spider-Man del MCU, coproducido por Sony y Marvel Studios."],
    post: ["Toomes meets Mac Gargan in prison (mid); Captain America on patience (end).", "Toomes encontra Mac Gargan na prisão (meio); o Capitão fala sobre paciência (fim).", "Toomes conoce a Mac Gargan en prisión (mitad); el Capitán habla de la paciencia (final)."] },

  { id: "thor-ragnarok", t: ["Thor: Ragnarok", "Thor: Ragnarok", "Thor: Ragnarok"], type: "film", y: 2017, d: "2017-11-03", lane: "mcu", phase: 3, imp: "r",
    cast: ["Thor, Loki, Hulk, Valkyrie", "Thor, Loki, Hulk, Valquíria", "Thor, Loki, Hulk, Valquiria"], foe: "Hela", links: ["avengers-infinity-war"],
    syn: ["Without his hammer and stranded on a junk planet, Thor must save Asgard from its doom.", "Sem o martelo e preso num planeta-lixão, Thor precisa salvar Asgard do fim.", "Sin su martillo y atrapado en un planeta basurero, Thor debe salvar a Asgard de su fin."],
    why: ["Leads straight into Avengers: Infinity War.", "Leva direto a Vingadores: Guerra Infinita.", "Lleva directo a Avengers: Infinity War."],
    post: ["Thanos's ship intercepts the Asgardians (mid); the Grandmaster (end).", "A nave de Thanos intercepta os asgardianos (meio); o Grão-Mestre (fim).", "La nave de Thanos intercepta a los asgardianos (mitad); el Gran Maestro (final)."] },

  { id: "black-panther", t: ["Black Panther", "Pantera Negra", "Pantera Negra"], type: "film", y: 2018, d: "2018-02-16", lane: "mcu", phase: 3, imp: "m",
    cast: "T'Challa (Chadwick Boseman), Shuri (Letitia Wright), M'Baku (Winston Duke), Okoye, Nakia", foe: "Erik Killmonger", links: ["avengers-infinity-war", "black-panther-wakanda-forever"],
    syn: ["Newly crowned, T'Challa faces a rival who wants to turn Wakanda's power against the world.", "Recém-coroado, T'Challa enfrenta um rival que quer usar o poder de Wakanda contra o mundo.", "Recién coronado, T'Challa enfrenta a un rival que quiere usar el poder de Wakanda contra el mundo."],
    why: ["Shuri and M'Baku are in Doomsday.", "Shuri e M'Baku estão em Vingadores: Doutor Destino.", "Shuri y M'Baku están en Doomsday."],
    post: ["T'Challa speaks at the UN (mid); Bucky recovers in Wakanda (end).", "T'Challa discursa na ONU (meio); Bucky se recupera em Wakanda (fim).", "T'Challa habla en la ONU (mitad); Bucky se recupera en Wakanda (final)."] },

  { id: "avengers-infinity-war", t: ["Avengers: Infinity War", "Vingadores: Guerra Infinita", "Avengers: Infinity War"], type: "film", y: 2018, d: "2018-04-27", lane: "mcu", phase: 3, imp: "e",
    cast: ["Almost every hero in the MCU", "Quase todos os heróis do MCU", "Casi todos los héroes del MCU"], foe: "Thanos (Josh Brolin)", links: ["avengers-endgame", "captain-marvel"],
    syn: ["Thanos gathers the six Infinity Stones and, with a snap of his fingers, wipes out half of all life.", "Thanos reúne as seis Joias do Infinito e, com um estalar de dedos, apaga metade da vida do universo.", "Thanos reúne las seis Gemas del Infinito y, con un chasquido, borra la mitad de la vida del universo."],
    why: ["The biggest event in the MCU before the multiverse.", "O maior evento do MCU antes do multiverso.", "El mayor evento del MCU antes del multiverso."],
    post: ["Nick Fury pages Captain Marvel as he fades away.", "Nick Fury desaparece enquanto envia um sinal para a Capitã Marvel.", "Nick Fury envía una señal a la Capitana Marvel mientras desaparece."] },

  { id: "ant-man-and-the-wasp", t: ["Ant-Man and the Wasp", "Homem-Formiga e a Vespa", "Ant-Man y la Avispa"], type: "film", y: 2018, d: "2018-07-06", lane: "mcu", phase: 3, imp: "r",
    cast: ["Scott Lang, Hope van Dyne (Wasp), Hank Pym, Janet van Dyne", "Scott Lang, Hope van Dyne (Vespa), Hank Pym, Janet van Dyne", "Scott Lang, Hope van Dyne (Avispa), Hank Pym, Janet van Dyne"], foe: ["Ghost (Ava Starr, Hannah John-Kamen)", "Fantasma (Ava Starr, Hannah John-Kamen)", "Ghost (Ava Starr, Hannah John-Kamen)"], links: ["avengers-endgame", "thunderbolts"],
    syn: ["The team tries to rescue Janet, trapped for decades in the Quantum Realm.", "A equipe tenta resgatar Janet, presa há décadas no Reino Quântico.", "El equipo intenta rescatar a Janet, atrapada durante décadas en el Reino Cuántico."],
    why: ["Ghost later joins the Thunderbolts and is in Doomsday.", "A Fantasma depois entra para os Thunderbolts e está em Vingadores: Doutor Destino.", "Ghost luego se une a los Thunderbolts y está en Doomsday."],
    post: ["The Snap happens while Scott is in the Quantum Realm.", "O Estalo acontece enquanto Scott está no Reino Quântico.", "El chasquido ocurre mientras Scott está en el Reino Cuántico."] },

  { id: "captain-marvel", t: ["Captain Marvel", "Capitã Marvel", "Capitana Marvel"], type: "film", y: 2019, d: "2019-03-08", lane: "mcu", phase: 3, imp: "c",
    cast: ["Carol Danvers (Brie Larson), a young Nick Fury", "Carol Danvers (Brie Larson), um jovem Nick Fury", "Carol Danvers (Brie Larson), un joven Nick Fury"], foe: "Yon-Rogg (Kree)", links: ["avengers-endgame", "the-marvels"],
    syn: ["In 1995, a Kree warrior discovers she was once an Air Force pilot on Earth.", "Em 1995, uma guerreira Kree descobre que era uma piloto da Força Aérea na Terra.", "En 1995, una guerrera Kree descubre que fue piloto de la Fuerza Aérea en la Tierra."],
    why: ["Optional on the road to Doomsday.", "Opcional no caminho até Vingadores: Doutor Destino.", "Opcional en el camino a Doomsday."],
    post: ["Carol arrives at Avengers HQ (mid); Goose coughs up the Tesseract (end).", "Carol chega ao QG dos Vingadores (meio); o gato Goose devolve o Tesseract (fim).", "Carol llega al cuartel de los Vengadores (mitad); el gato Goose escupe el Teseracto (final)."] },

  { id: "avengers-endgame", t: ["Avengers: Endgame", "Vingadores: Ultimato", "Avengers: Endgame"], type: "film", y: 2019, d: "2019-04-26", lane: "mcu", phase: 3, imp: "e",
    cast: ["The original Avengers", "Os Vingadores originais", "Los Vengadores originales"], foe: ["Thanos (the 2014 version)", "Thanos (a versão de 2014)", "Thanos (la versión de 2014)"], links: ["avengers-endgame-encore", "loki-season-1", "the-falcon-and-the-winter-soldier", "spider-man-far-from-home"],
    syn: ["Five years after the Snap, the survivors travel through time to recover the Stones. Tony sacrifices himself; Steve passes the shield to Sam.",
          "Cinco anos após o Estalo, os sobreviventes viajam no tempo para recuperar as Joias. Tony se sacrifica; Steve passa o escudo a Sam.",
          "Cinco años después del chasquido, los sobrevivientes viajan en el tiempo para recuperar las Gemas. Tony se sacrifica; Steve le entrega el escudo a Sam."],
    why: ["During the time heist, the 2012 Loki escapes with the Tesseract — the thread that opens the multiverse. The 2026 Encore cut adds four new scenes that lead into Doomsday.", "No assalto no tempo, o Loki de 2012 foge com o Tesseract — o fio que abre o multiverso. A versão Encore, de 2026, acrescenta quatro cenas que levam a Vingadores: Doutor Destino.", "En el atraco en el tiempo, el Loki de 2012 escapa con el Teseracto: el hilo que abre el multiverso. La versión de 2026, Endgame Bonus, suma cuatro escenas que llevan a Doomsday."],
    post: ["No scene — only the sound of armor being forged.", "Não há cena — só o som de uma armadura sendo forjada.", "No hay escena: solo el sonido de una armadura siendo forjada."] },

  { id: "spider-man-far-from-home", t: ["Spider-Man: Far From Home", "Homem-Aranha: Longe de Casa", "Spider-Man: Lejos de casa"], type: "film", y: 2019, d: "2019-07-02", lane: "mcu", phase: 3, imp: "r", studio: "Sony / Marvel Studios",
    cast: "Peter Parker, MJ (Zendaya), Nick Fury", foe: "Mysterio (Quentin Beck)", links: ["spider-man-no-way-home"],
    syn: ["On a school trip to Europe, Peter meets a “hero” who claims to come from another Earth.", "Numa viagem à Europa, Peter conhece um “herói” que diz vir de outra Terra.", "En un viaje escolar a Europa, Peter conoce a un “héroe” que dice venir de otra Tierra."],
    why: ["Leads straight into No Way Home.", "Leva direto a Sem Volta para Casa.", "Lleva directo a Sin camino a casa."],
    post: ["Mysterio reveals Peter's identity to the world (mid); “Fury” was a Skrull (end).", "Mysterio revela ao mundo a identidade de Peter (meio); “Fury” era um Skrull (fim).", "Mysterio revela al mundo la identidad de Peter (mitad); “Fury” era un Skrull (final)."] },

  // ───────────── MCU · Multiverse Saga ─────────────
  { id: "wandavision", t: ["WandaVision", "WandaVision", "WandaVision"], type: "series", y: 2021, d: "2021-01-15", lane: "mcus", phase: 4, imp: "r",
    cast: "Wanda Maximoff (Elizabeth Olsen), Vision (Paul Bettany)", foe: "Agatha Harkness", links: ["doctor-strange-in-the-multiverse-of-madness", "agatha-all-along", "visionquest"],
    syn: ["Wanda and Vision live in a perfect sitcom — a reality created by Wanda's grief.", "Wanda e Visão vivem numa sitcom perfeita — uma realidade criada pela dor de Wanda.", "Wanda y Visión viven en una comedia perfecta: una realidad creada por el duelo de Wanda."],
    why: ["Wanda becomes the Scarlet Witch, and a “White Vision” walks away — the setup for VisionQuest.", "Wanda vira a Feiticeira Escarlate e um “Visão Branco” vai embora — a base de VisionQuest.", "Wanda se convierte en la Bruja Escarlata y un “Visión Blanco” se marcha: la base de VisionQuest."],
    post: ["Wanda studies the Darkhold and hears her children.", "Wanda estuda o Darkhold e ouve os filhos.", "Wanda estudia el Darkhold y oye a sus hijos."] },

  { id: "the-falcon-and-the-winter-soldier", t: ["The Falcon and the Winter Soldier", "Falcão e o Soldado Invernal", "Falcon y el Soldado del Invierno"], type: "series", y: 2021, d: "2021-03-19", lane: "mcus", phase: 4, imp: "m",
    cast: "Sam Wilson, Bucky Barnes", foe: ["The Flag Smashers; John Walker", "Os Apátridas; John Walker", "Los Flag Smashers; John Walker"], links: ["captain-america-brave-new-world", "thunderbolts"],
    syn: ["Sam hesitates to take up the shield while the government names a new Captain America: John Walker.", "Sam hesita em assumir o escudo enquanto o governo nomeia outro Capitão América: John Walker.", "Sam duda en tomar el escudo mientras el gobierno nombra a otro Capitán América: John Walker."],
    why: ["Sam becomes Captain America and Walker becomes U.S. Agent — both are in Doomsday.", "Sam vira o Capitão América e Walker, o Agente Americano — os dois estão em Vingadores: Doutor Destino.", "Sam se convierte en Capitán América y Walker en U.S. Agent; ambos están en Doomsday."],
    post: ["Sharon Carter is revealed as the Power Broker.", "Sharon Carter é revelada como a Mercadora do Poder.", "Sharon Carter es revelada como la Power Broker."] },

  { id: "loki-season-1", t: ["Loki — Season 1", "Loki — Temporada 1", "Loki — Temporada 1"], type: "series", y: 2021, d: "2021-06-09", lane: "mcus", phase: 4, imp: "e",
    cast: ["Loki (the 2012 variant), Mobius, Sylvie", "Loki (a variante de 2012), Mobius, Sylvie", "Loki (la variante de 2012), Mobius, Sylvie"], foe: ["He Who Remains", "Aquele Que Permanece", "El que permanece"], links: ["loki-season-2", "deadpool-and-wolverine", "avengers-doomsday"],
    syn: ["Arrested by the TVA after escaping with the Tesseract, Loki learns the agency prunes timelines to protect a single “Sacred Timeline”.", "Preso pela TVA após fugir com o Tesseract, Loki descobre que a agência poda linhas do tempo para proteger uma única “Linha do Tempo Sagrada”.", "Arrestado por la TVA tras escapar con el Teseracto, Loki descubre que la agencia poda líneas temporales para proteger una única “Línea Temporal Sagrada”."],
    why: ["The MCU's official lesson on variants, the TVA and the multiverse.", "A aula oficial do MCU sobre variantes, a TVA e o multiverso.", "La lección oficial del MCU sobre variantes, la TVA y el multiverso."],
    post: ["Only a note that Loki will return.", "Só o aviso de que Loki voltará.", "Solo un aviso de que Loki volverá."] },

  { id: "black-widow", t: ["Black Widow", "Viúva Negra", "Viuda Negra"], type: "film", y: 2021, d: "2021-07-09", lane: "mcu", phase: 4, imp: "m",
    cast: ["Natasha Romanoff, Yelena Belova (Florence Pugh), Alexei / Red Guardian (David Harbour)", "Natasha Romanoff, Yelena Belova (Florence Pugh), Alexei / Guardião Vermelho (David Harbour)", "Natasha Romanoff, Yelena Belova (Florence Pugh), Alexei / Guardián Rojo (David Harbour)"], foe: ["Dreykov, Taskmaster", "Dreykov, Treinadora", "Dreykov, Taskmaster"], links: ["hawkeye", "thunderbolts"],
    syn: ["Between Civil War and Infinity War, Natasha reunites with her “family” of Russian spies to bring down the Red Room.", "Entre Guerra Civil e Guerra Infinita, Natasha reencontra sua “família” de espiões russos para derrubar a Sala Vermelha.", "Entre Civil War e Infinity War, Natasha se reúne con su “familia” de espías rusos para derribar el Cuarto Rojo."],
    why: ["Introduces Yelena and Alexei, both New Avengers in Doomsday.", "Apresenta Yelena e Alexei, ambos Novos Vingadores em Vingadores: Doutor Destino.", "Presenta a Yelena y Alexei, ambos Nuevos Vengadores en Doomsday."],
    post: ["Valentina tells Yelena that Clint Barton is to blame for Natasha's death.", "Valentina diz a Yelena que Clint Barton é o culpado pela morte de Natasha.", "Valentina le dice a Yelena que Clint Barton es el culpable de la muerte de Natasha."] },

  { id: "shang-chi", t: ["Shang-Chi and the Legend of the Ten Rings", "Shang-Chi e a Lenda dos Dez Anéis", "Shang-Chi y la leyenda de los Diez Anillos"], type: "film", y: 2021, d: "2021-09-03", lane: "mcu", phase: 4, imp: "r",
    cast: "Shang-Chi (Simu Liu), Katy, Xialing", foe: "Wenwu", links: ["avengers-doomsday"],
    syn: ["A young man who fled his father, leader of the Ten Rings, is pulled back into his family's past.", "Um jovem que fugiu do pai, líder dos Dez Anéis, é puxado de volta para o passado da família.", "Un joven que huyó de su padre, líder de los Diez Anillos, vuelve a verse arrastrado al pasado de su familia."],
    why: ["Shang-Chi is on the Avengers team in Doomsday.", "Shang-Chi está no time dos Vingadores em Vingadores: Doutor Destino.", "Shang-Chi está en el equipo de los Vengadores en Doomsday."],
    post: ["The rings send out a mysterious signal (mid); Xialing takes over the organization (end).", "Os anéis emitem um sinal misterioso (meio); Xialing assume a organização (fim).", "Los anillos emiten una señal misteriosa (mitad); Xialing toma el control de la organización (final)."] },

  { id: "eternals", t: ["Eternals", "Eternos", "Eternals"], type: "film", y: 2021, d: "2021-11-05", lane: "mcu", phase: 4, imp: "c",
    cast: ["Sersi, Ikaris and the Eternals", "Sersi, Ikaris e os Eternos", "Sersi, Ikaris y los Eternos"], foe: ["The Deviants, Arishem", "Os Deviantes, Arishem", "Los Desviantes, Arishem"], links: ["captain-america-brave-new-world"],
    syn: ["Immortal beings hidden on Earth for millennia learn the truth about their mission.", "Seres imortais escondidos na Terra há milênios descobrem a verdade sobre sua missão.", "Seres inmortales ocultos en la Tierra durante milenios descubren la verdad sobre su misión."],
    why: ["The Celestial's body becomes the source of adamantium in Brave New World.", "O corpo do Celestial vira a fonte do adamantium em Admirável Mundo Novo.", "El cuerpo del Celestial se vuelve la fuente del adamantium en Un nuevo mundo."],
    post: ["Eros and Pip appear (mid); Dane Whitman and Blade's voice (end).", "Eros e Pip surgem (meio); Dane Whitman e a voz de Blade (fim).", "Aparecen Eros y Pip (mitad); Dane Whitman y la voz de Blade (final)."] },

  { id: "hawkeye", t: ["Hawkeye", "Gavião Arqueiro", "Ojo de Halcón"], type: "series", y: 2021, d: "2021-11-24", lane: "mcus", phase: 4, imp: "c",
    cast: "Clint Barton, Kate Bishop (Hailee Steinfeld), Yelena", foe: ["Kingpin (Vincent D'Onofrio)", "Rei do Crime (Vincent D'Onofrio)", "Kingpin (Vincent D'Onofrio)"], links: ["echo", "daredevil-born-again"],
    syn: ["At Christmas in New York, Clint mentors Kate Bishop while facing the mob.", "No Natal em Nova York, Clint treina Kate Bishop enquanto enfrenta a máfia.", "En Navidad en Nueva York, Clint entrena a Kate Bishop mientras enfrenta a la mafia."],
    why: ["Optional on the road to Doomsday.", "Opcional no caminho até Vingadores: Doutor Destino.", "Opcional en el camino a Doomsday."],
    post: ["A full musical number.", "Um número musical completo.", "Un número musical completo."] },

  { id: "spider-man-no-way-home", t: ["Spider-Man: No Way Home", "Homem-Aranha: Sem Volta para Casa", "Spider-Man: Sin camino a casa"], type: "film", y: 2021, d: "2021-12-17", lane: "mcu", phase: 4, imp: "e", studio: "Sony / Marvel Studios",
    cast: ["Peter Parker, MJ, Ned, Doctor Strange — plus Tobey Maguire's and Andrew Garfield's Spider-Men", "Peter Parker, MJ, Ned, Doutor Estranho — e os Homens-Aranha de Tobey Maguire e Andrew Garfield", "Peter Parker, MJ, Ned, Doctor Strange y los Spider-Man de Tobey Maguire y Andrew Garfield"], foe: ["Green Goblin, Doc Ock, Electro, Sandman and the Lizard", "Duende Verde, Doutor Octopus, Electro, Homem-Areia e Lagarto", "Duende Verde, Doctor Octopus, Electro, Hombre de Arena y el Lagarto"], links: ["spider-man-2002", "the-amazing-spider-man", "venom-let-there-be-carnage", "spider-man-brand-new-day"],
    syn: ["With his identity exposed, Peter asks Doctor Strange for a spell. It goes wrong and pulls villains — and two other Spider-Men — from other universes.", "Com a identidade revelada, Peter pede um feitiço ao Doutor Estranho. O feitiço dá errado e puxa vilões — e outros dois Homens-Aranha — de outros universos.", "Con su identidad expuesta, Peter le pide un hechizo a Doctor Strange. Sale mal y atrae villanos, y a otros dos Spider-Man, de otros universos."],
    why: ["Proof that films from different studios can meet. To fix it, Strange makes the world forget Peter Parker.", "Prova de que filmes de estúdios diferentes podem se cruzar. Para consertar, Strange faz o mundo esquecer Peter Parker.", "La prueba de que películas de distintos estudios pueden cruzarse. Para arreglarlo, Strange hace que el mundo olvide a Peter Parker."],
    post: ["Eddie Brock returns home but leaves a piece of the symbiote behind (mid); a Multiverse of Madness trailer (end).", "Eddie Brock volta para casa, mas deixa um pedaço do simbionte (meio); trailer de Multiverso da Loucura (fim).", "Eddie Brock regresa a su universo pero deja un trozo del simbionte (mitad); tráiler de Multiverso de la locura (final)."] },

  { id: "moon-knight", t: ["Moon Knight", "Cavaleiro da Lua", "Moon Knight"], type: "series", y: 2022, d: "2022-03-30", lane: "mcus", phase: 4, imp: "o",
    cast: "Marc Spector / Steven Grant (Oscar Isaac)", foe: "Arthur Harrow", links: [],
    syn: ["A man with dissociative identity disorder is drawn into a war between Egyptian gods.", "Um homem com transtorno dissociativo de identidade é arrastado para uma guerra entre deuses egípcios.", "Un hombre con trastorno de identidad disociativo es arrastrado a una guerra entre dioses egipcios."],
    why: ["Standalone; no announced link to Doomsday.", "Isolada; sem ligação anunciada com Vingadores: Doutor Destino.", "Independiente; sin vínculo anunciado con Doomsday."], post: null },

  { id: "doctor-strange-in-the-multiverse-of-madness", t: ["Doctor Strange in the Multiverse of Madness", "Doutor Estranho no Multiverso da Loucura", "Doctor Strange en el multiverso de la locura"], type: "film", y: 2022, d: "2022-05-06", lane: "mcu", phase: 4, imp: "m",
    cast: "Stephen Strange, Wong, America Chavez", foe: ["Wanda Maximoff, the Scarlet Witch", "Wanda Maximoff, a Feiticeira Escarlate", "Wanda Maximoff, la Bruja Escarlata"], links: ["wandavision", "avengers-secret-wars"],
    syn: ["Strange protects a girl who can travel between universes from a Wanda obsessed with finding her sons.", "Strange protege uma garota capaz de saltar entre universos de uma Wanda obcecada em reencontrar os filhos.", "Strange protege a una chica capaz de viajar entre universos de una Wanda obsesionada con encontrar a sus hijos."],
    why: ["Introduces incursions and Earth-838's Illuminati — with a Reed Richards and a Professor X played by Patrick Stewart.", "Apresenta as incursões e os Illuminati da Terra-838 — com um Reed Richards e um Professor X vivido por Patrick Stewart.", "Presenta las incursiones y a los Illuminati de la Tierra-838, con un Reed Richards y un Profesor X interpretado por Patrick Stewart."],
    post: ["Clea recruits Strange to stop an incursion (mid); a final gag (end).", "Clea chama Strange para impedir uma incursão (meio); uma piada final (fim).", "Clea recluta a Strange para detener una incursión (mitad); un chiste final (final)."] },

  { id: "ms-marvel", t: ["Ms. Marvel", "Ms. Marvel", "Ms. Marvel"], type: "series", y: 2022, d: "2022-06-08", lane: "mcus", phase: 4, imp: "c",
    cast: "Kamala Khan (Iman Vellani)", foe: ["The ClanDestines, Damage Control", "Os Clandestinos, Controle de Danos", "Los ClanDestinos, Control de Daños"], links: ["the-marvels"],
    syn: ["A teenage fan of Captain Marvel gains powers from a family bangle.", "Uma adolescente fã da Capitã Marvel ganha poderes de um bracelete de família.", "Una adolescente fan de la Capitana Marvel obtiene poderes de un brazalete familiar."],
    why: ["It says Kamala has a “mutation” — the MCU's first clear nod to mutants.", "A série diz que Kamala tem uma “mutação” — o primeiro aceno claro do MCU aos mutantes.", "La serie dice que Kamala tiene una “mutación”: el primer guiño claro del MCU a los mutantes."],
    post: ["Kamala swaps places with Carol Danvers.", "Kamala troca de lugar com Carol Danvers.", "Kamala intercambia lugar con Carol Danvers."] },

  { id: "thor-love-and-thunder", t: ["Thor: Love and Thunder", "Thor: Amor e Trovão", "Thor: Amor y trueno"], type: "film", y: 2022, d: "2022-07-08", lane: "mcu", phase: 4, imp: "r",
    cast: ["Thor, Jane Foster (Mighty Thor), Valkyrie", "Thor, Jane Foster (Poderosa Thor), Valquíria", "Thor, Jane Foster (Poderosa Thor), Valquiria"], foe: ["Gorr the God Butcher", "Gorr, o Carniceiro dos Deuses", "Gorr, el Carnicero de Dioses"], links: ["avengers-doomsday"],
    syn: ["Thor faces a killer of gods and reunites with Jane, who now wields his hammer.", "Thor enfrenta um assassino de deuses e reencontra Jane, que agora empunha o martelo.", "Thor enfrenta a un asesino de dioses y se reencuentra con Jane, que ahora empuña su martillo."],
    why: ["Thor adopts Love, who appears in Doomsday cast lists — this is the Thor who arrives there.", "Thor adota Love, que aparece em listas de elenco de Vingadores: Doutor Destino — é este o Thor que chega lá.", "Thor adopta a Love, que aparece en listas del reparto de Doomsday: este es el Thor que llega allí."],
    post: ["Zeus sends Hercules after Thor (mid); Jane arrives in Valhalla (end).", "Zeus envia Hércules atrás de Thor (meio); Jane chega a Valhalla (fim).", "Zeus envía a Hércules tras Thor (mitad); Jane llega al Valhalla (final)."] },

  { id: "she-hulk", t: ["She-Hulk: Attorney at Law", "Mulher-Hulk: Defensora de Heróis", "She-Hulk: Abogada Hulka"], type: "series", y: 2022, d: "2022-08-18", lane: "mcus", phase: 4, imp: "o",
    cast: "Jennifer Walters (Tatiana Maslany)", foe: "Intelligencia", links: ["daredevil-born-again"],
    syn: ["Bruce Banner's cousin balances her career as a lawyer with life as a Hulk.", "A prima de Bruce Banner equilibra a carreira de advogada com a vida de Hulk.", "La prima de Bruce Banner equilibra su carrera de abogada con su vida como Hulka."],
    why: ["A comedy on the side; optional.", "Uma comédia à parte; opcional.", "Una comedia aparte; opcional."], post: null },

  { id: "werewolf-by-night", t: ["Werewolf by Night", "Lobisomem na Noite", "Hombre Lobo por la noche"], type: "special", y: 2022, d: "2022-10-07", lane: "mcus", phase: 4, imp: "o",
    cast: "Jack Russell, Elsa Bloodstone", foe: "Verussa Bloodstone", links: [],
    syn: ["Monster hunters compete for a powerful relic in a black-and-white horror special.", "Caçadores de monstros disputam uma relíquia poderosa num especial de terror em preto e branco.", "Cazadores de monstruos compiten por una reliquia poderosa en un especial de terror en blanco y negro."],
    why: ["Standalone special.", "Especial isolado.", "Especial independiente."], post: null },

  { id: "black-panther-wakanda-forever", t: ["Black Panther: Wakanda Forever", "Pantera Negra: Wakanda Para Sempre", "Pantera Negra: Wakanda por siempre"], type: "film", y: 2022, d: "2022-11-11", lane: "mcu", phase: 4, imp: "m",
    cast: ["Shuri, Queen Ramonda, Okoye, M'Baku", "Shuri, rainha Ramonda, Okoye, M'Baku", "Shuri, la reina Ramonda, Okoye, M'Baku"], foe: ["Namor (Tenoch Huerta Mejía) and Talokan", "Namor (Tenoch Huerta Mejía) e Talokan", "Namor (Tenoch Huerta Mejía) y Talokan"], links: ["avengers-doomsday", "black-panther-3"],
    syn: ["After T'Challa's death, Wakanda faces a hidden underwater nation, and Shuri becomes the new Black Panther.", "Após a morte de T'Challa, Wakanda enfrenta uma nação submarina escondida, e Shuri se torna a nova Pantera Negra.", "Tras la muerte de T'Challa, Wakanda enfrenta a una nación submarina oculta, y Shuri se convierte en la nueva Pantera Negra."],
    why: ["Shuri, M'Baku and Namor make up Doomsday's Wakandan group.", "Shuri, M'Baku e Namor formam o grupo de Wakanda em Vingadores: Doutor Destino.", "Shuri, M'Baku y Namor forman el grupo de Wakanda en Doomsday."],
    post: ["Nakia introduces Shuri to T'Challa's son (mid).", "Nakia apresenta a Shuri o filho de T'Challa (meio).", "Nakia le presenta a Shuri al hijo de T'Challa (mitad)."] },

  { id: "guardians-holiday-special", t: ["The Guardians of the Galaxy Holiday Special", "Guardiões da Galáxia: Especial de Festas", "Guardianes de la Galaxia: Especial felices fiestas"], type: "special", y: 2022, d: "2022-11-25", lane: "mcus", phase: 4, imp: "o",
    cast: ["The Guardians", "Os Guardiões", "Los Guardianes"], foe: "—", links: ["guardians-of-the-galaxy-vol-3"],
    syn: ["The Guardians try to give Peter Quill the perfect Christmas.", "Os Guardiões tentam dar a Peter Quill o Natal perfeito.", "Los Guardianes intentan darle a Peter Quill la Navidad perfecta."],
    why: ["A short holiday treat; optional.", "Um curta de fim de ano; opcional.", "Un corto navideño; opcional."], post: null },

  { id: "ant-man-and-the-wasp-quantumania", t: ["Ant-Man and the Wasp: Quantumania", "Homem-Formiga e a Vespa: Quantumania", "Ant-Man and the Wasp: Quantumanía"], type: "film", y: 2023, d: "2023-02-17", lane: "mcu", phase: 5, imp: "r",
    cast: "Scott Lang, Hope, Cassie Lang (Kathryn Newton), Hank, Janet", foe: ["Kang the Conqueror (Jonathan Majors)", "Kang, o Conquistador (Jonathan Majors)", "Kang el Conquistador (Jonathan Majors)"], links: ["loki-season-2", "avengers-doomsday"],
    syn: ["The family is pulled into the Quantum Realm, where Kang lives in exile.", "A família é sugada para o Reino Quântico, onde Kang vive exilado.", "La familia es arrastrada al Reino Cuántico, donde Kang vive exiliado."],
    why: ["Kang was meant to be the saga's main villain. After Majors was fired in December 2023, Marvel replaced “The Kang Dynasty” with Doomsday.", "Kang seria o grande vilão da saga. Após a demissão de Majors em dezembro de 2023, a Marvel trocou “A Dinastia Kang” por Vingadores: Doutor Destino.", "Kang iba a ser el gran villano de la saga. Tras el despido de Majors en diciembre de 2023, Marvel reemplazó “The Kang Dynasty” por Doomsday."],
    post: ["A Council of Kangs gathers (mid); Loki and Mobius watch Victor Timely (end).", "Um Conselho de Kangs se reúne (meio); Loki e Mobius observam Victor Timely (fim).", "Se reúne un Consejo de Kangs (mitad); Loki y Mobius observan a Victor Timely (final)."] },

  { id: "guardians-of-the-galaxy-vol-3", t: ["Guardians of the Galaxy Vol. 3", "Guardiões da Galáxia Vol. 3", "Guardianes de la Galaxia Vol. 3"], type: "film", y: 2023, d: "2023-05-05", lane: "mcu", phase: 5, imp: "c",
    cast: ["The Guardians, with a focus on Rocket", "Os Guardiões, com foco em Rocket", "Los Guardianes, con foco en Rocket"], foe: ["The High Evolutionary", "O Alto Evolucionário", "El Alto Evolucionador"], links: [],
    syn: ["To save Rocket, the team confronts the scientist who created him.", "Para salvar Rocket, a equipe enfrenta o cientista que o criou.", "Para salvar a Rocket, el equipo enfrenta al científico que lo creó."],
    why: ["Closes James Gunn's trilogy; optional for Doomsday.", "Fecha a trilogia de James Gunn; opcional para Vingadores: Doutor Destino.", "Cierra la trilogía de James Gunn; opcional para Doomsday."],
    post: ["A new Guardians lineup (mid); “The Legendary Star-Lord will return” (end).", "Uma nova formação dos Guardiões (meio); “O Lendário Senhor das Estrelas voltará” (fim).", "Una nueva formación de los Guardianes (mitad); “El legendario Star-Lord volverá” (final)."] },

  { id: "secret-invasion", t: ["Secret Invasion", "Invasão Secreta", "Invasión secreta"], type: "series", y: 2023, d: "2023-06-21", lane: "mcus", phase: 5, imp: "o",
    cast: "Nick Fury (Samuel L. Jackson), Talos, G'iah", foe: "Gravik", links: ["the-marvels"],
    syn: ["Nick Fury returns to Earth to stop a Skrull faction infiltrating humanity.", "Nick Fury volta à Terra para deter uma facção Skrull infiltrada na humanidade.", "Nick Fury regresa a la Tierra para detener a una facción Skrull infiltrada en la humanidad."],
    why: ["Optional for Doomsday.", "Opcional para Vingadores: Doutor Destino.", "Opcional para Doomsday."], post: null },

  { id: "loki-season-2", t: ["Loki — Season 2", "Loki — Temporada 2", "Loki — Temporada 2"], type: "series", y: 2023, d: "2023-10-05", lane: "mcus", phase: 5, imp: "m",
    cast: "Loki, Mobius, Sylvie, Ouroboros", foe: ["The collapse of the TVA; Victor Timely", "O colapso da TVA; Victor Timely", "El colapso de la TVA; Victor Timely"], links: ["deadpool-and-wolverine", "avengers-doomsday"],
    syn: ["Loki starts slipping through time as the machine that sustains the TVA nears collapse.", "Loki começa a escorregar pelo tempo enquanto a máquina que sustenta a TVA ameaça explodir.", "Loki empieza a deslizarse por el tiempo mientras la máquina que sostiene la TVA amenaza con colapsar."],
    why: ["Loki ends up holding the branches of the multiverse together — the state of things before Doomsday.", "Loki acaba segurando, sozinho, os galhos do multiverso — o estado das coisas antes de Vingadores: Doutor Destino.", "Loki termina sosteniendo, solo, las ramas del multiverso: así están las cosas antes de Doomsday."],
    post: null },

  { id: "the-marvels", t: ["The Marvels", "As Marvels", "The Marvels"], type: "film", y: 2023, d: "2023-11-10", lane: "mcu", phase: 5, imp: "r",
    cast: "Carol Danvers, Monica Rambeau, Kamala Khan", foe: "Dar-Benn (Kree)", links: ["x-men-the-last-stand", "avengers-doomsday"],
    syn: ["Three heroes swap places whenever they use their powers at the same time.", "Três heroínas trocam de lugar sempre que usam os poderes ao mesmo tempo.", "Tres heroínas intercambian lugares cada vez que usan sus poderes a la vez."],
    why: ["The first visible link between the Fox X-Men and the MCU — Kelsey Grammer is in Doomsday.", "O primeiro elo visível entre os X-Men da Fox e o MCU — Kelsey Grammer está em Vingadores: Doutor Destino.", "El primer vínculo visible entre los X-Men de Fox y el MCU: Kelsey Grammer está en Doomsday."],
    post: ["Stranded in another universe, Monica meets Kelsey Grammer's Beast (mid).", "Presa em outro universo, Monica encontra o Fera de Kelsey Grammer (meio).", "Atrapada en otro universo, Monica se encuentra con la Bestia de Kelsey Grammer (mitad)."] },

  { id: "echo", t: ["Echo", "Eco", "Echo"], type: "series", y: 2024, d: "2024-01-09", lane: "mcus", phase: 5, imp: "o",
    cast: "Maya Lopez (Alaqua Cox)", foe: ["Kingpin", "Rei do Crime", "Kingpin"], links: ["daredevil-born-again"],
    syn: ["Maya Lopez returns home and confronts her past with Kingpin.", "Maya Lopez volta para casa e enfrenta o passado com o Rei do Crime.", "Maya Lopez vuelve a casa y enfrenta su pasado con Kingpin."],
    why: ["Optional; connects to Daredevil: Born Again.", "Opcional; liga com Demolidor: Renascido.", "Opcional; conecta con Daredevil: Born Again."], post: null },

  { id: "deadpool-and-wolverine", t: ["Deadpool & Wolverine", "Deadpool & Wolverine", "Deadpool & Wolverine"], type: "film", y: 2024, d: "2024-07-26", lane: "dp", phase: 5, imp: "e", earth: "10005", studio: "Marvel Studios",
    cast: ["Deadpool (Ryan Reynolds), a Wolverine variant (Hugh Jackman)", "Deadpool (Ryan Reynolds), uma variante de Wolverine (Hugh Jackman)", "Deadpool (Ryan Reynolds), una variante de Wolverine (Hugh Jackman)"], foe: ["Cassandra Nova; Paradox of the TVA", "Cassandra Nova; Paradox, da TVA", "Cassandra Nova; Paradox, de la TVA"], links: ["logan", "deadpool-2", "loki-season-2", "avengers-doomsday"],
    syn: ["The TVA tells Deadpool his universe — the Fox X-Men's — has been dying since Logan's death. He recruits a Wolverine from another Earth to save it.", "A TVA avisa Deadpool que seu universo — o dos X-Men da Fox — está morrendo desde a morte de Logan. Ele recruta um Wolverine de outra Terra para salvá-lo.", "La TVA le dice a Deadpool que su universo, el de los X-Men de Fox, muere desde la muerte de Logan. Él recluta a un Wolverine de otra Tierra para salvarlo."],
    why: ["Names Earth-10005 (Fox) and Earth-616 (MCU) on screen. Gambit (Channing Tatum) returns in Doomsday.", "Diz em cena os nomes Terra-10005 (Fox) e Terra-616 (MCU). Gambit (Channing Tatum) volta em Vingadores: Doutor Destino.", "Nombra en pantalla la Tierra-10005 (Fox) y la Tierra-616 (MCU). Gambito (Channing Tatum) regresa en Doomsday."],
    post: ["A comedic scene with Chris Evans's Johnny Storm.", "Uma cena cômica com o Johnny Storm de Chris Evans.", "Una escena cómica con el Johnny Storm de Chris Evans."] },

  { id: "agatha-all-along", t: ["Agatha All Along", "Agatha Desde Sempre", "Agatha All Along"], type: "series", y: 2024, d: "2024-09-18", lane: "mcus", phase: 5, imp: "o",
    cast: "Agatha Harkness (Kathryn Hahn), Billy", foe: ["Rio Vidal (Death)", "Rio Vidal (a Morte)", "Rio Vidal (la Muerte)"], links: ["wandavision"],
    syn: ["Agatha walks the mysterious Witches' Road with a coven of witches.", "Agatha percorre a misteriosa Estrada das Bruxas com um grupo de feiticeiras.", "Agatha recorre el misterioso Camino de las Brujas con un aquelarre."],
    why: ["Wanda's son Billy is reborn in another body; optional.", "Billy, filho de Wanda, renasce em outro corpo; opcional.", "Billy, hijo de Wanda, renace en otro cuerpo; opcional."], post: null },

  { id: "captain-america-brave-new-world", t: ["Captain America: Brave New World", "Capitão América: Admirável Mundo Novo", "Capitán América: Un nuevo mundo"], type: "film", y: 2025, d: "2025-02-14", lane: "mcu", phase: 5, imp: "r",
    cast: ["Sam Wilson (Captain America), Joaquin Torres (Danny Ramirez)", "Sam Wilson (Capitão América), Joaquin Torres (Danny Ramirez)", "Sam Wilson (Capitán América), Joaquin Torres (Danny Ramirez)"], foe: ["Samuel Sterns; President Ross / Red Hulk (Harrison Ford)", "Samuel Sterns; o presidente Ross / Hulk Vermelho (Harrison Ford)", "Samuel Sterns; el presidente Ross / Hulk Rojo (Harrison Ford)"], links: ["the-incredible-hulk", "eternals", "avengers-doomsday"],
    syn: ["Sam is caught in a conspiracy around the adamantium found in the Celestial's body.", "Sam vira peça de uma conspiração em torno do adamantium encontrado no corpo do Celestial.", "Sam queda atrapado en una conspiración en torno al adamantium hallado en el cuerpo del Celestial."],
    why: ["Sam leads the Avengers in Doomsday, and Torres is there too.", "Sam lidera os Vingadores em Vingadores: Doutor Destino, e Torres também está lá.", "Sam lidera a los Vengadores en Doomsday, y Torres también está."],
    post: ["Sterns warns Sam that other worlds exist and that a threat is coming.", "Sterns avisa Sam de que existem outros mundos e que uma ameaça está chegando.", "Sterns le advierte a Sam que existen otros mundos y que se acerca una amenaza."] },

  { id: "daredevil-born-again", t: ["Daredevil: Born Again", "Demolidor: Renascido", "Daredevil: Born Again"], type: "series", y: 2025, d: "2025-03-04", lane: "mcus", phase: 5, imp: "c",
    cast: "Matt Murdock (Charlie Cox)", foe: ["Wilson Fisk, now mayor of New York", "Wilson Fisk, agora prefeito de Nova York", "Wilson Fisk, ahora alcalde de Nueva York"], links: ["daredevil-born-again-season-3"],
    syn: ["Blind lawyer Matt Murdock faces Wilson Fisk, now mayor of New York. Season 2 ran from 24 March to 5 May 2026.", "O advogado cego Matt Murdock enfrenta Wilson Fisk, agora prefeito de Nova York. A temporada 2 foi de 24 de março a 5 de maio de 2026.", "El abogado ciego Matt Murdock enfrenta a Wilson Fisk, ahora alcalde de Nueva York. La temporada 2 se emitió del 24 de marzo al 5 de mayo de 2026."],
    why: ["Street-level and separate from the multiverse; no announced Doomsday link.", "Herói de rua, longe do multiverso; sem ligação anunciada com Vingadores: Doutor Destino.", "Héroe callejero, lejos del multiverso; sin vínculo anunciado con Doomsday."], post: null },

  { id: "thunderbolts", t: ["Thunderbolts*", "Thunderbolts*", "Thunderbolts*"], type: "film", y: 2025, d: "2025-05-02", lane: "mcu", phase: 5, imp: "e",
    cast: ["Yelena Belova, Bucky Barnes, Red Guardian, Ghost, John Walker, Bob / Sentry (Lewis Pullman)", "Yelena Belova, Bucky Barnes, Guardião Vermelho, Fantasma, John Walker, Bob / Sentinela (Lewis Pullman)", "Yelena Belova, Bucky Barnes, Guardián Rojo, Ghost, John Walker, Bob / Sentry (Lewis Pullman)"], foe: ["Valentina Allegra de Fontaine; the Void", "Valentina Allegra de Fontaine; o Vácuo", "Valentina Allegra de Fontaine; el Vacío"], links: ["black-widow", "the-falcon-and-the-winter-soldier", "the-fantastic-four-first-steps", "avengers-doomsday"],
    syn: ["Disposable antiheroes fall into a trap and have to learn to work as a team.", "Anti-heróis descartáveis caem numa armadilha e precisam aprender a funcionar como equipe.", "Antihéroes desechables caen en una trampa y deben aprender a trabajar en equipo."],
    why: ["Six of its members are in Doomsday; press reports say Doomsday is set 14 months later.", "Seis membros estão em Vingadores: Doutor Destino, que, segundo a imprensa, se passa 14 meses depois.", "Seis de sus miembros están en Doomsday; según la prensa, Doomsday ocurre 14 meses después."],
    post: ["Fourteen months later, the New Avengers argue with Sam over the team's name — and the Fantastic Four's ship enters Earth's atmosphere.", "Catorze meses depois, os Novos Vingadores brigam com Sam pelo nome do time — e a nave do Quarteto Fantástico entra na atmosfera.", "Catorce meses después, los Nuevos Vengadores discuten con Sam por el nombre del equipo, y la nave de los 4 Fantásticos entra en la atmósfera."] },

  { id: "ironheart", t: ["Ironheart", "Coração de Ferro", "Ironheart"], type: "series", y: 2025, d: "2025-06-24", lane: "mcus", phase: 5, imp: "o",
    cast: "Riri Williams (Dominique Thorne)", foe: ["The Hood; Mephisto", "O Capuz; Mefisto", "The Hood; Mefisto"], links: ["black-panther-wakanda-forever"],
    syn: ["A young genius builds her own armor and gets entangled with a criminal crew.", "Uma jovem gênia constrói a própria armadura e se envolve com um grupo criminoso.", "Una joven genio construye su propia armadura y se involucra con una banda criminal."],
    why: ["Introduces Mephisto; optional.", "Apresenta Mefisto; opcional.", "Presenta a Mefisto; opcional."], post: null },

  { id: "the-fantastic-four-first-steps", t: ["The Fantastic Four: First Steps", "Quarteto Fantástico: Primeiros Passos", "Los 4 Fantásticos: Primeros pasos"], type: "film", y: 2025, d: "2025-07-25", lane: "ff", phase: 6, imp: "e", earth: "828", studio: "Marvel Studios",
    cast: "Reed Richards (Pedro Pascal), Sue Storm (Vanessa Kirby), Johnny Storm (Joseph Quinn), Ben Grimm (Ebon Moss-Bachrach)", foe: ["Galactus (Ralph Ineson) and the Silver Surfer (Julia Garner)", "Galactus (Ralph Ineson) e a Surfista Prateada (Julia Garner)", "Galactus (Ralph Ineson) y Silver Surfer (Julia Garner)"], links: ["thunderbolts", "avengers-doomsday"],
    syn: ["On a retro-futuristic Earth inspired by the 1960s, the Fantastic Four face Galactus while Reed and Sue await their son Franklin.", "Numa Terra retrofuturista inspirada nos anos 1960, o Quarteto enfrenta Galactus enquanto Reed e Sue esperam o filho Franklin.", "En una Tierra retrofuturista inspirada en los años sesenta, los 4 Fantásticos enfrentan a Galactus mientras Reed y Sue esperan a su hijo Franklin."],
    why: ["This is not the MCU's Earth: it is Earth-828. Doom and the Four are at the heart of Doomsday.", "Não é a Terra do MCU: é a Terra-828. Destino e o Quarteto são o centro de Vingadores: Doutor Destino.", "No es la Tierra del MCU: es la Tierra-828. Doom y los Cuatro son el centro de Doomsday."],
    post: ["Years later, a figure in Doom's mask and cloak approaches young Franklin, face unseen (mid).", "Anos depois, uma figura com a máscara e o manto do Destino se aproxima do pequeno Franklin, sem mostrar o rosto (meio).", "Años después, una figura con la máscara y la capa de Doom se acerca al pequeño Franklin, sin mostrar el rostro (mitad)."] },

  { id: "wonder-man", t: ["Wonder Man", "Wonder Man", "Wonder Man"], type: "series", y: 2026, d: "2026-01-27", lane: "mcus", phase: 6, imp: "o",
    cast: "Simon Williams (Yahya Abdul-Mateen II), Trevor Slattery (Ben Kingsley)", foe: "—", links: ["iron-man-3", "shang-chi"],
    syn: ["An actor chasing a superhero role in Hollywood hides that he has powers.", "Um ator em busca de um papel de super-herói em Hollywood esconde que tem poderes.", "Un actor que busca un papel de superhéroe en Hollywood oculta que tiene poderes."],
    why: ["Mostly standalone.", "Quase isolada.", "Casi independiente."], post: null },

  { id: "spider-man-brand-new-day", t: ["Spider-Man: Brand New Day", "Homem-Aranha: Um Novo Dia", "Spider-Man: Un nuevo día"], type: "film", y: 2026, d: "2026-07-31", lane: "mcu", phase: 6, imp: "r", studio: "Sony / Marvel Studios",
    cast: "Peter Parker (Tom Holland), MJ (Zendaya), Ned (Jacob Batalon), Jean Grey (Sadie Sink), Bruce Banner (Mark Ruffalo), Frank Castle (Jon Bernthal)", foe: ["Bill Metzger (Tramell Tillman), head of Damage Control; Scorpion; Tombstone", "Bill Metzger (Tramell Tillman), chefe do Controle de Danos; Escorpião; Tombstone", "Bill Metzger (Tramell Tillman), jefe de Control de Daños; Escorpión; Tombstone"], links: ["spider-man-no-way-home", "x-men-2028"],
    syn: ["Years after the No Way Home spell erased him from everyone's memory, Peter fights crime alone in New York until a mysterious telepath, Damage Control and the Punisher pull him into a city-wide crisis. Directed by Destin Daniel Cretton.", "Anos depois de o feitiço de Sem Volta para Casa apagá-lo da memória de todos, Peter combate o crime sozinho em Nova York, até que uma telepata misteriosa, o Controle de Danos e o Justiceiro o arrastam para uma crise na cidade inteira. Direção de Destin Daniel Cretton.", "Años después de que el hechizo de Sin camino a casa lo borrara de la memoria de todos, Peter combate el crimen solo en Nueva York, hasta que una telépata misteriosa, Control de Daños y el Castigador lo arrastran a una crisis en toda la ciudad. Dirigida por Destin Daniel Cretton."],
    why: ["It introduces the MCU's Jean Grey (Sadie Sink), who returns in X-Men (2028). Marvel has not linked it to Doomsday.", "Apresenta a Jean Grey do MCU (Sadie Sink), que volta em X-Men (2028). A Marvel não ligou o filme a Vingadores: Doutor Destino.", "Presenta a la Jean Grey del MCU (Sadie Sink), que regresa en X-Men (2028). Marvel no lo vinculó con Doomsday."],
    post: ["One post-credits scene: Ned's tracker loses Peter in New York, zooms out and finds his signal in deep space. The closing card says Spider-Man will return.", "Uma cena pós-créditos: o rastreador de Ned perde Peter em Nova York, se afasta e encontra o sinal dele no espaço profundo. O letreiro final avisa que o Homem-Aranha vai voltar.", "Una escena poscréditos: el rastreador de Ned pierde a Peter en Nueva York, se aleja y encuentra su señal en el espacio profundo. El letrero final avisa que Spider-Man regresará."] },

  { id: "visionquest", t: ["VisionQuest", "VisionQuest", "VisionQuest"], type: "series", y: 2026, d: "2026-10-13", lane: "mcus", phase: 6, imp: "m",
    cast: ["Vision (Paul Bettany), Tommy (Ruaridh Mollica); Ultron (James Spader) returns", "Visão (Paul Bettany), Tommy (Ruaridh Mollica); Ultron (James Spader) volta", "Visión (Paul Bettany), Tommy (Ruaridh Mollica); regresa Ultrón (James Spader)"], foe: ["Ultron and the bounty hunter Paladin", "Ultron e o caçador de recompensas Paladin", "Ultrón y el cazarrecompensas Paladin"], links: ["wandavision", "avengers-age-of-ultron", "doctor-strange-in-the-multiverse-of-madness", "avengers-doomsday"],
    syn: ["With a bounty on his head, a rebuilt Vision must confront his nature and resist Ultron's influence to survive. Eight episodes, from 13 October to 10 November 2026.", "Com a cabeça a prêmio, um Visão reconstruído precisa encarar a própria natureza e resistir à influência de Ultron para sobreviver. Oito episódios, de 13 de outubro a 10 de novembro de 2026.", "Con una recompensa por su cabeza, un Visión reconstruido debe enfrentar su naturaleza y resistir la influencia de Ultrón para sobrevivir. Ocho episodios, del 13 de octubre al 10 de noviembre de 2026."],
    why: ["Closes the story that began in WandaVision. The finale's post-credits scene points to Doomsday, although Marvel has not officially explained the link.", "Fecha a história iniciada em WandaVision. A cena pós-créditos do último episódio aponta para Vingadores: Doutor Destino, mas a Marvel não explicou oficialmente a ligação.", "Cierra la historia que empezó en WandaVision. La escena poscréditos del final apunta a Doomsday, aunque Marvel no explicó oficialmente el vínculo."],
    post: ["In the finale's post-credits scene, Doctor Doom finds Wanda's body at Mount Wundagore and wakes her with his magic.", "Na cena pós-créditos do último episódio, o Doutor Destino encontra o corpo de Wanda no Monte Wundagore e a desperta com sua magia.", "En la escena poscréditos del final, el Doctor Doom encuentra el cuerpo de Wanda en el monte Wundagore y la despierta con su magia."] },


  { id: "avengers-endgame-encore", t: ["Avengers: Endgame Encore", "Vingadores: Ultimato Encore", "Avengers: Endgame Bonus"], type: "film", y: 2026, d: "2026-09-25", dloc: {"pt": "2026-09-24", "es": "2026-09-24"}, lane: "mcu", imp: "m",
    cast: ["The original Avengers; new scenes with Steve, Peggy, Loki, Bruce Banner and the TVA", "Os Vingadores originais; cenas novas com Steve, Peggy, Loki, Bruce Banner e a TVA", "Los Vengadores originales; escenas nuevas con Steve, Peggy, Loki, Bruce Banner y la TVA"], foe: ["Thanos (the 2014 version)", "Thanos (a versão de 2014)", "Thanos (la versión de 2014)"], links: ["avengers-endgame", "loki-season-2", "avengers-doomsday"],
    syn: ["A 2026 re-release of Endgame with a new color grade and about four minutes of new scenes. In US theaters from 25 September 2026 and on Disney+ since 13 November 2026.", "Relançamento de Ultimato em 2026, com nova correção de cor e cerca de quatro minutos de cenas novas. Chegou aos cinemas do Brasil em 24 de setembro de 2026 e está no Disney+ desde 13 de novembro.", "Reestreno de Endgame en 2026, con nueva corrección de color y unos cuatro minutos de escenas nuevas. En América Latina se llama Bonus (en inglés, Encore). Llegó a los cines el 24 de septiembre de 2026 y está en Disney+ desde el 13 de noviembre."],
    why: ["The Russo brothers present the new scenes as a bridge to Doomsday. If you are rewatching Endgame, this is the version to pick.", "Os irmãos Russo apresentam as cenas novas como uma ponte para Vingadores: Doutor Destino. Se for rever Ultimato, prefira esta versão.", "Los hermanos Russo presentan las escenas nuevas como un puente hacia Doomsday. Si vas a volver a ver Endgame, elige esta versión."],
    post: ["New ending: Loki knocks on Steve and Peggy's door and offers to help them. Credits scenes: Doctor Doom comes for Bruce Banner; at the TVA, Mobius and Miss Minutes watch two Earths about to collide; Doom forges his mask.", "Novo final: Loki bate à porta de Steve e Peggy e oferece ajuda. Cenas nos créditos: o Doutor Destino vem buscar Bruce Banner; na TVA, Mobius e a Senhorita Minutos veem duas Terras prestes a colidir; Destino forja sua máscara.", "Nuevo final: Loki toca a la puerta de Steve y Peggy y les ofrece ayuda. Escenas en los créditos: el Doctor Doom viene por Bruce Banner; en la TVA, Mobius y la Señorita Minutos ven dos Tierras a punto de chocar; Doom forja su máscara."] },
  { id: "avengers-doomsday", t: ["Avengers: Doomsday", "Vingadores: Doutor Destino", "Avengers: Doomsday"], type: "film", y: 2026, d: "2026-12-18", dloc: {"pt": "2026-12-16"}, lane: "mcu", phase: 6, imp: "e", hub: true, earth: ["Earth-616 · Earth-828 · the Fox X-Men", "Terra-616 · Terra-828 · os X-Men da Fox", "Tierra-616 · Tierra-828 · los X-Men de Fox"],
    cast: ["Avengers, New Avengers, Wakandans, the Fantastic Four and the X-Men", "Vingadores, Novos Vingadores, wakandanos, o Quarteto Fantástico e os X-Men", "Vengadores, Nuevos Vengadores, wakandianos, los 4 Fantásticos y los X-Men"], foe: ["Doctor Doom (Robert Downey Jr.)", "Doutor Destino (Robert Downey Jr.)", "Doctor Doom (Robert Downey Jr.)"], links: ["avengers-endgame-encore", "thunderbolts", "the-fantastic-four-first-steps", "deadpool-and-wolverine", "avengers-secret-wars"],
    syn: ["Marvel's synopsis: heroes from three distinct universes are set on a deadly collision course and face an existential threat unlike anything they have encountered. The villain is Doctor Doom (Robert Downey Jr.). Directed by Anthony and Joe Russo.", "Sinopse oficial: heróis queridos de três universos distintos serão lançados em rota de colisão mortal e enfrentarão uma ameaça existencial como nenhuma que já encontraram. O vilão é o Doutor Destino (Robert Downey Jr.). Direção de Anthony e Joe Russo.", "Según Marvel, héroes de tres universos distintos quedan en rumbo de colisión mortal y enfrentan una amenaza existencial sin precedentes. El villano es el Doctor Doom (Robert Downey Jr.). Dirigen Anthony y Joe Russo."],
    why: ["The convergence point of the Multiverse Saga. It opens on 18 December 2026 in the US and on 16 December in the UK and Brazil.", "O ponto de convergência da Saga do Multiverso. No Brasil, estreia em 16 de dezembro de 2026, dois dias antes dos EUA. O título original é Avengers: Doomsday.", "El punto de convergencia de la Saga del Multiverso. Se estrena el 18 de diciembre de 2026 en EE. UU.; la fecha varía según el país."],
    post: null },

  { id: "avengers-secret-wars", t: ["Avengers: Secret Wars", "Vingadores: Guerras Secretas", "Avengers: Secret Wars"], type: "film", y: 2027, d: "2027-12-17", lane: "mcu", phase: 6, imp: "q",
    cast: ["Not announced", "Não anunciado", "No anunciado"], foe: "—", links: ["avengers-doomsday", "doctor-strange-in-the-multiverse-of-madness"],
    syn: ["The final chapter of the Multiverse Saga, again directed by the Russo brothers. No official synopsis yet.", "O capítulo final da Saga do Multiverso, de novo com direção dos irmãos Russo. Ainda sem sinopse oficial.", "El capítulo final de la Saga del Multiverso, otra vez dirigido por los hermanos Russo. Aún sin sinopsis oficial."],
    why: ["Named after two comic sagas (1984 and 2015) — an inspiration, not a script.", "Leva o nome de duas sagas dos quadrinhos (1984 e 2015) — inspiração, não roteiro.", "Lleva el nombre de dos sagas de cómic (1984 y 2015): una inspiración, no un guion."], post: null },

  { id: "daredevil-born-again-season-3", t: ["Daredevil: Born Again — Season 3", "Demolidor: Renascido — Temporada 3", "Daredevil: Born Again — Temporada 3"], type: "series", y: 2027, lane: "mcus", phase: 6, imp: "q",
    cast: "Matt Murdock (Charlie Cox)", foe: "—", links: ["daredevil-born-again"],
    syn: ["The final season, planned for 2027 on Disney+. Marvel has not announced a date.", "A temporada final, prevista para 2027 no Disney+. A Marvel ainda não anunciou a data.", "La temporada final, prevista para 2027 en Disney+. Marvel aún no anunció la fecha."],
    why: ["Street-level; no announced Doomsday link.", "Herói de rua; sem ligação anunciada com Vingadores: Doutor Destino.", "Héroe callejero; sin vínculo anunciado con Doomsday."], post: null },

  { id: "x-men-2028", t: ["X-Men (2028)", "X-Men (2028)", "X-Men (2028)"], type: "film", y: 2028, d: "2028-05-05", lane: "mcu", imp: "q",
    cast: ["Sadie Sink (Jean Grey), Kit Connor (Cyclops), Samara Weaving (Emma Frost), Christopher Abbott (Charles Xavier), Inde Navarrette (Rogue), Maya Boyd (Storm); Adam Driver as Mister Sinister", "Sadie Sink (Jean Grey), Kit Connor (Ciclope), Samara Weaving (Emma Frost), Christopher Abbott (Charles Xavier), Inde Navarrette (Vampira), Maya Boyd (Tempestade); Adam Driver como Senhor Sinistro", "Sadie Sink (Jean Grey), Kit Connor (Cíclope), Samara Weaving (Emma Frost), Christopher Abbott (Charles Xavier), Inde Navarrette (Pícara), Maya Boyd (Tormenta); Adam Driver como Mister Sinister"], foe: "—", links: ["spider-man-brand-new-day", "avengers-secret-wars"],
    syn: ["Marvel Studios' X-Men film, dated for 5 May 2028 and directed by Jake Schreier. The core cast was presented at D23 on 14 August 2026.", "O filme dos X-Men da Marvel Studios, marcado para 5 de maio de 2028, com direção de Jake Schreier. O elenco principal foi apresentado na D23 em 14 de agosto de 2026.", "La película de los X-Men de Marvel Studios, fechada para el 5 de mayo de 2028, dirigida por Jake Schreier. El reparto principal se presentó en la D23 el 14 de agosto de 2026."],
    why: ["Sadie Sink's Jean Grey first appears in Spider-Man: Brand New Day. How mutants fit the MCU has not been explained.", "A Jean Grey de Sadie Sink aparece primeiro em Homem-Aranha: Um Novo Dia. Ainda não foi explicado como os mutantes entram no MCU.", "La Jean Grey de Sadie Sink aparece primero en Spider-Man: Un nuevo día. Aún no se explicó cómo encajan los mutantes en el MCU."], post: null },

  { id: "ghost-rider-2028", t: ["Ghost Rider (2028)", "Motoqueiro Fantasma (2028)", "Ghost Rider: El vengador fantasma (2028)"], type: "film", y: 2028, d: "2028-07-28", lane: "mcu", imp: "q",
    cast: ["Ryan Gosling; directed by Shawn Levy", "Ryan Gosling; direção de Shawn Levy", "Ryan Gosling; dirige Shawn Levy"], foe: "—", links: [],
    syn: ["Announced by Kevin Feige at Comic-Con on 25 July 2026, with Ryan Gosling in the lead and Shawn Levy directing. Dated for 28 July 2028.", "Anunciado por Kevin Feige na Comic-Con em 25 de julho de 2026, com Ryan Gosling no papel principal e direção de Shawn Levy. Marcado para 28 de julho de 2028.", "Anunciada por Kevin Feige en la Comic-Con el 25 de julio de 2026, con Ryan Gosling como protagonista y dirección de Shawn Levy. Fechada para el 28 de julio de 2028."],
    why: ["Its place in the saga has not been announced.", "Seu lugar na saga não foi anunciado.", "Su lugar en la saga no se ha anunciado."], post: null },

  { id: "black-panther-3", t: ["Black Panther 3", "Pantera Negra 3", "Pantera Negra 3"], type: "film", y: 2028, d: "2028-12-15", lane: "mcu", imp: "q",
    cast: ["David Jonsson as T'Challa's son; Ryan Coogler directs", "David Jonsson como o filho de T'Challa; direção de Ryan Coogler", "David Jonsson como el hijo de T'Challa; dirige Ryan Coogler"], foe: "—", links: ["black-panther-wakanda-forever", "black-panther"],
    syn: ["The third Black Panther film, dated for 15 December 2028. Announced at Comic-Con in July 2026: David Jonsson plays the grown-up son of T'Challa, and Ryan Coogler directs.", "O terceiro Pantera Negra, marcado para 15 de dezembro de 2028. Anunciado na Comic-Con em julho de 2026: David Jonsson vive o filho adulto de T'Challa, e Ryan Coogler dirige.", "La tercera Pantera Negra, fechada para el 15 de diciembre de 2028. Anunciada en la Comic-Con en julio de 2026: David Jonsson interpreta al hijo adulto de T'Challa y dirige Ryan Coogler."],
    why: ["Continues the story of Shuri and Wakanda after Doomsday and Secret Wars.", "Continua a história de Shuri e Wakanda depois de Vingadores: Doutor Destino e Guerras Secretas.", "Continúa la historia de Shuri y Wakanda después de Doomsday y Secret Wars."], post: null },

  // ───────────── Fox · X-Men (Earth-10005) ─────────────
  { id: "x-men", t: ["X-Men", "X-Men: O Filme", "X-Men"], type: "film", y: 2000, lane: "xmen", imp: "m",
    cast: ["Wolverine (Hugh Jackman), Rogue, Professor X (Patrick Stewart), Cyclops (James Marsden), Jean Grey, Storm", "Wolverine (Hugh Jackman), Vampira, Professor X (Patrick Stewart), Ciclope (James Marsden), Jean Grey, Tempestade", "Wolverine (Hugh Jackman), Pícara, Profesor X (Patrick Stewart), Cíclope (James Marsden), Jean Grey, Tormenta"], foe: ["Magneto (Ian McKellen) and the Brotherhood, with Mystique (Rebecca Romijn)", "Magneto (Ian McKellen) e a Irmandade, com Mística (Rebecca Romijn)", "Magneto (Ian McKellen) y la Hermandad, con Mística (Rebecca Romijn)"], links: ["x2", "avengers-doomsday"],
    syn: ["Wolverine and young Rogue find Xavier's school while Magneto plots to turn world leaders into mutants.", "Wolverine e a jovem Vampira encontram a escola de Xavier enquanto Magneto planeja transformar líderes mundiais em mutantes.", "Wolverine y la joven Pícara encuentran la escuela de Xavier mientras Magneto planea convertir a los líderes mundiales en mutantes."],
    why: ["Introduces most of the mutant cast confirmed for Doomsday.", "Apresenta quase todo o elenco mutante confirmado em Vingadores: Doutor Destino.", "Presenta a casi todo el reparto mutante confirmado en Doomsday."], post: null },

  { id: "x2", t: ["X2", "X-Men 2", "X-Men 2"], type: "film", y: 2003, lane: "xmen", imp: "r",
    cast: ["The X-Men; Nightcrawler (Alan Cumming) debuts", "Os X-Men; estreia o Noturno (Alan Cumming)", "Los X-Men; debuta Rondador Nocturno (Alan Cumming)"], foe: "William Stryker", links: ["x-men-the-last-stand"],
    syn: ["A military man attacks Xavier's school, forcing the X-Men and Magneto into an alliance.", "Um militar ataca a escola de Xavier e obriga X-Men e Magneto a se aliarem.", "Un militar ataca la escuela de Xavier y obliga a los X-Men y a Magneto a aliarse."],
    why: ["Nightcrawler is in Doomsday.", "Noturno está em Vingadores: Doutor Destino.", "Rondador Nocturno está en Doomsday."], post: null },

  { id: "x-men-the-last-stand", t: ["X-Men: The Last Stand", "X-Men: O Confronto Final", "X-Men: La batalla final"], type: "film", y: 2006, lane: "xmen", imp: "r",
    cast: ["The X-Men; Kelsey Grammer's Beast debuts", "Os X-Men; estreia o Fera de Kelsey Grammer", "Los X-Men; debuta la Bestia de Kelsey Grammer"], foe: ["Magneto and Jean Grey as the Phoenix", "Magneto e Jean Grey como Fênix", "Magneto y Jean Grey como Fénix"], links: ["the-marvels", "x-men-days-of-future-past"],
    syn: ["A mutant “cure” divides the world just as Jean returns as the Phoenix.", "Uma “cura” para os mutantes divide o mundo enquanto Jean volta como Fênix.", "Una “cura” para los mutantes divide al mundo mientras Jean regresa como Fénix."],
    why: ["Grammer's Beast returns in Doomsday.", "O Fera de Grammer volta em Vingadores: Doutor Destino.", "La Bestia de Grammer regresa en Doomsday."],
    post: ["Xavier's consciousness survives in another body.", "A consciência de Xavier sobrevive em outro corpo.", "La conciencia de Xavier sobrevive en otro cuerpo."] },

  { id: "x-men-origins-wolverine", t: ["X-Men Origins: Wolverine", "X-Men Origens: Wolverine", "X-Men orígenes: Wolverine"], type: "film", y: 2009, lane: "xmen", imp: "o",
    cast: "Logan", foe: ["Stryker, Sabretooth and “Weapon XI”", "Stryker, Dentes-de-Sabre e a “Arma XI”", "Stryker, Dientes de Sable y el “Arma XI”"], links: ["deadpool-2"],
    syn: ["The origin of Logan and his adamantium skeleton.", "A origem de Logan e de seu esqueleto de adamantium.", "El origen de Logan y de su esqueleto de adamantium."],
    why: ["Optional — later mocked in the Deadpool films.", "Opcional — depois vira piada nos filmes do Deadpool.", "Opcional; luego es objeto de burla en las películas de Deadpool."],
    post: ["Logan drinking in Japan; a hint that “Weapon XI” survived.", "Logan bebendo no Japão; uma pista de que a “Arma XI” sobreviveu.", "Logan bebiendo en Japón; una pista de que el “Arma XI” sobrevivió."] },

  { id: "x-men-first-class", t: ["X-Men: First Class", "X-Men: Primeira Classe", "X-Men: Primera generación"], type: "film", y: 2011, lane: "xmen", imp: "c",
    cast: "Charles Xavier (James McAvoy), Erik Lehnsherr (Michael Fassbender), Raven, Hank", foe: "Sebastian Shaw", links: ["x-men-days-of-future-past"],
    syn: ["During the 1962 Cuban Missile Crisis, Charles and Erik's friendship is born — and broken.", "Na crise dos mísseis de 1962, a amizade entre Charles e Erik nasce — e se rompe.", "Durante la crisis de los misiles de 1962, nace y se rompe la amistad entre Charles y Erik."],
    why: ["The emotional origin of Xavier and Magneto.", "A origem emocional de Xavier e Magneto.", "El origen emocional de Xavier y Magneto."], post: null },

  { id: "the-wolverine", t: ["The Wolverine", "Wolverine: Imortal", "Wolverine: Inmortal"], type: "film", y: 2013, lane: "xmen", imp: "o",
    cast: "Logan", foe: ["Viper and the Silver Samurai", "Víbora e o Samurai de Prata", "Víbora y el Samurái de Plata"], links: ["x-men-days-of-future-past"],
    syn: ["After The Last Stand, Logan travels to Japan and temporarily loses his healing factor.", "Depois do Confronto Final, Logan vai ao Japão e perde temporariamente o fator de cura.", "Después de La batalla final, Logan viaja a Japón y pierde temporalmente su factor de curación."],
    why: ["Optional.", "Opcional.", "Opcional."],
    post: ["Xavier and Magneto approach Logan — a tease of Days of Future Past.", "Xavier e Magneto procuram Logan — anúncio de Dias de um Futuro Esquecido.", "Xavier y Magneto buscan a Logan: anuncio de Días del futuro pasado."] },

  { id: "x-men-days-of-future-past", t: ["X-Men: Days of Future Past", "X-Men: Dias de um Futuro Esquecido", "X-Men: Días del futuro pasado"], type: "film", y: 2014, lane: "xmen", imp: "m",
    cast: ["Both X-Men casts", "Os dois elencos dos X-Men", "Los dos repartos de X-Men"], foe: ["Bolivar Trask and the Sentinels", "Bolivar Trask e os Sentinelas", "Bolivar Trask y los Centinelas"], links: ["x-men-apocalypse", "logan"],
    syn: ["In a future ruled by mutant-hunting robots, Logan's mind is sent back to 1973 to stop the event that created them.", "Num futuro dominado por robôs caçadores de mutantes, a mente de Logan volta a 1973 para impedir o evento que os criou.", "En un futuro dominado por robots cazadores de mutantes, la mente de Logan vuelve a 1973 para impedir el evento que los creó."],
    why: ["It rewrites the timeline and erases The Last Stand — the best lesson on timelines before Loki.", "Reescreve a linha do tempo e apaga O Confronto Final — a melhor aula sobre linhas do tempo antes de Loki.", "Reescribe la línea temporal y borra La batalla final: la mejor lección sobre líneas temporales antes de Loki."],
    post: ["Apocalypse in ancient Egypt.", "Apocalipse no Egito antigo.", "Apocalipsis en el antiguo Egipto."] },

  { id: "x-men-apocalypse", t: ["X-Men: Apocalypse", "X-Men: Apocalipse", "X-Men: Apocalipsis"], type: "film", y: 2016, lane: "xmen", imp: "c",
    cast: ["The young cast; teenage Cyclops, Jean and Storm", "O elenco jovem; Ciclope, Jean e Tempestade adolescentes", "El reparto joven; Cíclope, Jean y Tormenta adolescentes"], foe: ["Apocalypse (Oscar Isaac)", "Apocalipse (Oscar Isaac)", "Apocalipsis (Oscar Isaac)"], links: ["dark-phoenix"],
    syn: ["The first mutant awakens in 1983 and recruits followers to remake the world.", "O primeiro mutante desperta em 1983 e recruta seguidores para refazer o mundo.", "El primer mutante despierta en 1983 y recluta seguidores para rehacer el mundo."],
    why: ["Optional for Doomsday.", "Opcional para Vingadores: Doutor Destino.", "Opcional para Doomsday."],
    post: ["Essex Corp. agents collect Wolverine's blood.", "Agentes da Essex Corp. recolhem sangue do Wolverine.", "Agentes de Essex Corp. recogen sangre de Wolverine."] },

  { id: "logan", t: ["Logan", "Logan", "Logan"], type: "film", y: 2017, lane: "xmen", imp: "c",
    cast: "Logan, Charles Xavier (Patrick Stewart), Laura (X-23)", foe: ["Donald Pierce and X-24", "Donald Pierce e X-24", "Donald Pierce y X-24"], links: ["deadpool-and-wolverine"],
    syn: ["In 2029, an aging Logan cares for an ailing Xavier and protects a girl with powers like his own.", "Em 2029, um Logan envelhecido cuida de um Xavier doente e protege uma menina com poderes iguais aos seus.", "En 2029, un Logan envejecido cuida de un Xavier enfermo y protege a una niña con poderes como los suyos."],
    why: ["Deadpool & Wolverine treats Logan's death as the anchor of Earth-10005. Patrick Stewart returns in Doomsday — Marvel has not explained how.", "Deadpool & Wolverine trata a morte de Logan como a âncora da Terra-10005. Patrick Stewart volta em Vingadores: Doutor Destino — a Marvel não explicou como.", "Deadpool & Wolverine trata la muerte de Logan como el ancla de la Tierra-10005. Patrick Stewart regresa en Doomsday; Marvel no ha explicado cómo."], post: null },

  { id: "dark-phoenix", t: ["Dark Phoenix", "X-Men: Fênix Negra", "X-Men: Dark Phoenix"], type: "film", y: 2019, lane: "xmen", imp: "o",
    cast: ["The young cast, centred on Jean Grey", "O elenco jovem, com foco em Jean Grey", "El reparto joven, centrado en Jean Grey"], foe: "Vuk", links: [],
    syn: ["A cosmic force takes over Jean Grey during a space mission in 1992.", "Uma força cósmica toma Jean Grey durante uma missão no espaço, em 1992.", "Una fuerza cósmica se apodera de Jean Grey durante una misión espacial en 1992."],
    why: ["Optional.", "Opcional.", "Opcional."], post: null },

  { id: "the-new-mutants", t: ["The New Mutants", "Os Novos Mutantes", "Los nuevos mutantes"], type: "film", y: 2020, lane: "xmen", imp: "o",
    cast: ["Five young mutants", "Cinco jovens mutantes", "Cinco jóvenes mutantes"], foe: ["The Demon Bear; Essex Corp.", "O Urso Demônio; Essex Corp.", "El Oso Demonio; Essex Corp."], links: [],
    syn: ["Young mutants held in a secret hospital confront their worst fears.", "Jovens mutantes presos num hospital secreto enfrentam os próprios medos.", "Jóvenes mutantes recluidos en un hospital secreto enfrentan sus peores miedos."],
    why: ["No link to Doomsday.", "Nenhuma ligação com Vingadores: Doutor Destino.", "Ningún vínculo con Doomsday."], post: null },

  // ───────────── Deadpool (Fox) ─────────────
  { id: "deadpool", t: ["Deadpool", "Deadpool", "Deadpool"], type: "film", y: 2016, lane: "dp", imp: "c", earth: "10005",
    cast: ["Wade Wilson (Ryan Reynolds), Vanessa, Colossus, Negasonic Teenage Warhead", "Wade Wilson (Ryan Reynolds), Vanessa, Colossus, Míssil Adolescente Megassônico", "Wade Wilson (Ryan Reynolds), Vanessa, Coloso, Negasonic Teenage Warhead"], foe: "Ajax", links: ["deadpool-2"],
    syn: ["A mercenary with cancer undergoes an experiment that makes him nearly immortal — and scarred — and goes after revenge.", "Um mercenário com câncer passa por um experimento que o deixa quase imortal — e desfigurado — e parte atrás de vingança.", "Un mercenario con cáncer se somete a un experimento que lo vuelve casi inmortal, y desfigurado, y busca venganza."],
    why: ["Sets up his fourth-wall humor and his place in the Fox X-Men world.", "Estabelece o humor que quebra a quarta parede e o lugar dele no mundo dos X-Men da Fox.", "Establece su humor que rompe la cuarta pared y su lugar en el mundo de los X-Men de Fox."],
    post: ["In a bathrobe, Deadpool announces Cable for the sequel.", "De roupão, Deadpool anuncia Cable para a continuação.", "En bata, Deadpool anuncia a Cable para la secuela."] },

  { id: "deadpool-2", t: ["Deadpool 2", "Deadpool 2", "Deadpool 2"], type: "film", y: 2018, lane: "dp", imp: "c", earth: "10005",
    cast: "Wade Wilson, Cable (Josh Brolin), Domino, X-Force", foe: ["Cable, then Juggernaut", "Cable e depois o Fanático", "Cable y luego Juggernaut"], links: ["deadpool-and-wolverine"],
    syn: ["A soldier from the future comes to kill a young mutant, and Deadpool decides to protect him.", "Um soldado do futuro vem matar um jovem mutante, e Deadpool decide protegê-lo.", "Un soldado del futuro viene a matar a un joven mutante, y Deadpool decide protegerlo."],
    why: ["Time travel and multiverse jokes set up Deadpool & Wolverine.", "Viagem no tempo e piadas de multiverso preparam Deadpool & Wolverine.", "Los viajes en el tiempo y las bromas sobre el multiverso preparan Deadpool & Wolverine."],
    post: ["Deadpool uses Cable's time device to “fix” the franchise's mistakes — including his Origins version (mid).", "Deadpool usa a máquina do tempo de Cable para “corrigir” erros da franquia — incluindo sua versão de Origens (meio).", "Deadpool usa el dispositivo de Cable para “corregir” errores de la franquicia, incluida su versión de Orígenes (mitad)."] },

  // ───────────── Fantastic Four (Fox) ─────────────
  { id: "fantastic-four-2005", t: ["Fantastic Four (2005)", "Quarteto Fantástico (2005)", "Los 4 Fantásticos (2005)"], type: "film", y: 2005, lane: "ff", imp: "u", earth: "", studio: "20th Century Fox",
    cast: "Ioan Gruffudd, Jessica Alba, Chris Evans, Michael Chiklis", foe: "Victor von Doom (Julian McMahon)", links: ["fantastic-four-rise-of-the-silver-surfer"],
    syn: ["A cosmic storm gives powers to four astronauts — and to the mission's backer, Victor.", "Uma tempestade cósmica dá poderes a quatro astronautas — e ao investidor da missão, Victor.", "Una tormenta cósmica da poderes a cuatro astronautas, y al financiador de la misión, Victor."],
    why: ["Fun fact: Chris Evans played the Human Torch before Captain America.", "Curiosidade: Chris Evans foi o Tocha Humana antes de ser o Capitão América.", "Dato curioso: Chris Evans fue la Antorcha Humana antes que el Capitán América."], post: null },

  { id: "fantastic-four-rise-of-the-silver-surfer", t: ["Fantastic Four: Rise of the Silver Surfer", "Quarteto Fantástico e o Surfista Prateado", "Los 4 Fantásticos y Silver Surfer"], type: "film", y: 2007, lane: "ff", imp: "u", earth: "", studio: "20th Century Fox",
    cast: ["The 2005 cast", "O elenco de 2005", "El reparto de 2005"], foe: ["The Silver Surfer, Galactus (shown as a cosmic cloud) and Doom", "O Surfista Prateado, Galactus (como nuvem cósmica) e Destino", "Silver Surfer, Galactus (como nube cósmica) y Doom"], links: [],
    syn: ["The Silver Surfer heralds Galactus just as Reed and Sue try to get married.", "O Surfista Prateado anuncia Galactus justo quando Reed e Sue tentam se casar.", "Silver Surfer anuncia a Galactus justo cuando Reed y Sue intentan casarse."],
    why: ["Optional.", "Opcional.", "Opcional."],
    post: ["The Surfer's board shows he survived.", "A prancha do Surfista mostra que ele sobreviveu.", "La tabla de Silver Surfer muestra que sobrevivió."] },

  { id: "fantastic-four-2015", t: ["Fantastic Four (2015)", "Quarteto Fantástico (2015)", "Cuatro Fantásticos (2015)"], type: "film", y: 2015, lane: "ff", imp: "u", earth: "", studio: "20th Century Fox",
    cast: "Miles Teller, Kate Mara, Michael B. Jordan, Jamie Bell", foe: "Victor von Doom (Toby Kebbell)", links: [],
    syn: ["Young scientists travel to another dimension and return transformed.", "Jovens cientistas viajam a outra dimensão e voltam transformados.", "Jóvenes científicos viajan a otra dimensión y regresan transformados."],
    why: ["A reboot with no link to Doomsday.", "Um reboot sem ligação com Vingadores: Doutor Destino.", "Un reinicio sin vínculo con Doomsday."], post: null },

  // ───────────── Spider-Man · Raimi & Webb (Sony) ─────────────
  { id: "spider-man-2002", t: ["Spider-Man (2002)", "Homem-Aranha (2002)", "El Hombre Araña (2002)"], type: "film", y: 2002, lane: "raimi", imp: "r",
    cast: "Peter Parker (Tobey Maguire), Mary Jane (Kirsten Dunst), Harry Osborn", foe: ["Green Goblin (Willem Dafoe)", "Duende Verde (Willem Dafoe)", "Duende Verde (Willem Dafoe)"], links: ["spider-man-2", "spider-man-no-way-home"],
    syn: ["Bitten by a spider, Peter loses Uncle Ben and learns that power demands responsibility.", "Picado por uma aranha, Peter perde o tio Ben e aprende que poder exige responsabilidade.", "Tras la picadura de una araña, Peter pierde al tío Ben y aprende que el poder exige responsabilidad."],
    why: ["Dafoe's Green Goblin returns in No Way Home.", "O Duende Verde de Dafoe volta em Sem Volta para Casa.", "El Duende Verde de Dafoe regresa en Sin camino a casa."], post: null },

  { id: "spider-man-2", t: ["Spider-Man 2", "Homem-Aranha 2", "El Hombre Araña 2"], type: "film", y: 2004, lane: "raimi", imp: "r",
    cast: ["Peter Parker, Mary Jane, Aunt May", "Peter Parker, Mary Jane, tia May", "Peter Parker, Mary Jane, la tía May"], foe: ["Doctor Octopus (Alfred Molina)", "Doutor Octopus (Alfred Molina)", "Doctor Octopus (Alfred Molina)"], links: ["spider-man-3", "spider-man-no-way-home"],
    syn: ["Exhausted by his double life, Peter nearly gives up being a hero.", "Exausto da vida dupla, Peter quase desiste de ser herói.", "Agotado por su doble vida, Peter casi deja de ser héroe."],
    why: ["Molina's Doc Ock returns in No Way Home.", "O Octopus de Molina volta em Sem Volta para Casa.", "El Doctor Octopus de Molina regresa en Sin camino a casa."], post: null },

  { id: "spider-man-3", t: ["Spider-Man 3", "Homem-Aranha 3", "El Hombre Araña 3"], type: "film", y: 2007, lane: "raimi", imp: "c",
    cast: "Peter Parker, Mary Jane, Harry Osborn", foe: ["Sandman, Venom (Topher Grace) and the New Goblin", "Homem-Areia, Venom (Topher Grace) e o Novo Duende", "Hombre de Arena, Venom (Topher Grace) y el Nuevo Duende"], links: ["spider-man-no-way-home"],
    syn: ["An alien symbiote amplifies Peter's dark side.", "Um simbionte alienígena amplifica o lado sombrio de Peter.", "Un simbionte alienígena amplifica el lado oscuro de Peter."],
    why: ["Sandman returns in No Way Home.", "O Homem-Areia volta em Sem Volta para Casa.", "El Hombre de Arena regresa en Sin camino a casa."], post: null },

  { id: "the-amazing-spider-man", t: ["The Amazing Spider-Man", "O Espetacular Homem-Aranha", "El Sorprendente Hombre Araña"], type: "film", y: 2012, lane: "webb", imp: "r",
    cast: "Peter Parker (Andrew Garfield), Gwen Stacy (Emma Stone)", foe: ["The Lizard (Rhys Ifans)", "Lagarto (Rhys Ifans)", "El Lagarto (Rhys Ifans)"], links: ["the-amazing-spider-man-2", "spider-man-no-way-home"],
    syn: ["Peter investigates his parents' disappearance and accidentally helps create a monster.", "Peter investiga o sumiço dos pais e, sem querer, ajuda a criar um monstro.", "Peter investiga la desaparición de sus padres y, sin querer, ayuda a crear un monstruo."],
    why: ["The Lizard returns in No Way Home.", "O Lagarto volta em Sem Volta para Casa.", "El Lagarto regresa en Sin camino a casa."],
    post: ["A mysterious man visits Dr. Connors in prison.", "Um homem misterioso visita o dr. Connors na prisão.", "Un hombre misterioso visita al Dr. Connors en prisión."] },

  { id: "the-amazing-spider-man-2", t: ["The Amazing Spider-Man 2", "O Espetacular Homem-Aranha 2: A Ameaça de Electro", "El Sorprendente Hombre Araña 2: La amenaza de Electro"], type: "film", y: 2014, lane: "webb", imp: "r",
    cast: "Peter Parker, Gwen Stacy", foe: ["Electro (Jamie Foxx) and the Green Goblin (Dane DeHaan)", "Electro (Jamie Foxx) e o Duende Verde (Dane DeHaan)", "Electro (Jamie Foxx) y el Duende Verde (Dane DeHaan)"], links: ["spider-man-no-way-home"],
    syn: ["Peter faces two villains and the greatest loss of his life.", "Peter enfrenta dois vilões e a maior perda da sua vida.", "Peter enfrenta a dos villanos y la mayor pérdida de su vida."],
    why: ["Electro returns in No Way Home — and this film's grief pays off there.", "Electro volta em Sem Volta para Casa — e a dor deste filme pesa lá.", "Electro regresa en Sin camino a casa, y el dolor de esta película pesa allí."],
    post: ["A clip from X-Men: Days of Future Past (mid).", "Um trecho de X-Men: Dias de um Futuro Esquecido (meio).", "Un fragmento de X-Men: Días del futuro pasado (mitad)."] },

  // ───────────── Sony's Spider-Man Universe ─────────────
  { id: "venom", t: ["Venom", "Venom", "Venom"], type: "film", y: 2018, lane: "sony", imp: "c",
    cast: "Eddie Brock / Venom (Tom Hardy)", foe: ["Carlton Drake / Riot", "Carlton Drake / Motim", "Carlton Drake / Riot"], links: ["venom-let-there-be-carnage"],
    syn: ["A reporter bonds with a hungry alien symbiote.", "Um repórter se une a um simbionte alienígena faminto.", "Un reportero se une a un hambriento simbionte alienígena."],
    why: ["Starts Sony's universe of Spider-Man villains — without Spider-Man.", "Começa o universo da Sony com vilões do Homem-Aranha — sem o herói.", "Inicia el universo de Sony con villanos de Spider-Man, sin el héroe."],
    post: ["Cletus Kasady in prison (mid); a Spider-Verse clip (end).", "Cletus Kasady na prisão (meio); um trecho do Aranhaverso (fim).", "Cletus Kasady en prisión (mitad); un fragmento de Spider-Verse (final)."] },

  { id: "venom-let-there-be-carnage", t: ["Venom: Let There Be Carnage", "Venom: Tempo de Carnificina", "Venom: Carnage liberado"], type: "film", y: 2021, lane: "sony", imp: "c",
    cast: "Eddie Brock / Venom", foe: "Carnage (Woody Harrelson)", links: ["spider-man-no-way-home"],
    syn: ["A serial killer gets an even more violent symbiote.", "Um assassino em série ganha um simbionte ainda mais violento.", "Un asesino en serie obtiene un simbionte aún más violento."],
    why: ["Its post-credits scene connects to No Way Home.", "A cena pós-créditos liga com Sem Volta para Casa.", "Su escena poscréditos conecta con Sin camino a casa."],
    post: ["Eddie and Venom are pulled into the MCU and see Peter Parker on TV (mid).", "Eddie e Venom são puxados para o MCU e veem Peter Parker na TV (meio).", "Eddie y Venom son arrastrados al MCU y ven a Peter Parker en la televisión (mitad)."] },

  { id: "morbius", t: ["Morbius", "Morbius", "Morbius"], type: "film", y: 2022, lane: "sony", imp: "o",
    cast: "Michael Morbius (Jared Leto)", foe: "Milo", links: ["spider-man-homecoming"],
    syn: ["A scientist trying to cure his own illness becomes a vampire-like creature.", "Um cientista tenta curar a própria doença e vira uma criatura vampiresca.", "Un científico que intenta curar su enfermedad se convierte en una criatura vampírica."],
    why: ["No link to Doomsday.", "Nenhuma ligação com Vingadores: Doutor Destino.", "Ningún vínculo con Doomsday."],
    post: ["Adrian Toomes, the MCU's Vulture, appears in this universe — without a clear explanation.", "Adrian Toomes, o Abutre do MCU, surge nesse universo — sem explicação clara.", "Adrian Toomes, el Buitre del MCU, aparece en este universo sin una explicación clara."] },

  { id: "madame-web", t: ["Madame Web", "Madame Teia", "Madame Web"], type: "film", y: 2024, lane: "sony", imp: "o",
    cast: "Cassandra Webb (Dakota Johnson)", foe: "Ezekiel Sims", links: [],
    syn: ["A paramedic begins to see the future and protects three young women.", "Uma paramédica começa a ver o futuro e protege três jovens.", "Una paramédica empieza a ver el futuro y protege a tres jóvenes."],
    why: ["No link to Doomsday.", "Nenhuma ligação com Vingadores: Doutor Destino.", "Ningún vínculo con Doomsday."], post: null },

  { id: "venom-the-last-dance", t: ["Venom: The Last Dance", "Venom: A Última Rodada", "Venom: El último baile"], type: "film", y: 2024, lane: "sony", imp: "o",
    cast: "Eddie Brock / Venom", foe: ["Knull, creator of the symbiotes", "Knull, criador dos simbiontes", "Knull, creador de los simbiontes"], links: [],
    syn: ["Back in their own universe, Eddie and Venom are hunted from both sides.", "De volta ao próprio universo, Eddie e Venom são caçados pelos dois lados.", "De vuelta en su universo, Eddie y Venom son perseguidos por ambos bandos."],
    why: ["Closes the Venom trilogy.", "Encerra a trilogia Venom.", "Cierra la trilogía de Venom."],
    post: ["A trace of symbiote survives.", "Um vestígio de simbionte sobrevive.", "Un rastro de simbionte sobrevive."] },

  { id: "kraven-the-hunter", t: ["Kraven the Hunter", "Kraven, o Caçador", "Kraven el cazador"], type: "film", y: 2024, lane: "sony", imp: "o",
    cast: "Sergei Kravinoff (Aaron Taylor-Johnson)", foe: ["Rhino", "Rino", "Rhino"], links: [],
    syn: ["The origin of the most feared hunter in Spider-Man comics.", "A origem do caçador mais temido dos quadrinhos do Homem-Aranha.", "El origen del cazador más temido de los cómics de Spider-Man."],
    why: ["Press reports say Sony ended this universe after Kraven.", "A imprensa relatou que a Sony encerrou esse universo depois de Kraven.", "La prensa informó que Sony cerró este universo después de Kraven."], post: null },

  { id: "spider-noir", t: ["Spider-Noir", "Spider-Noir", "Spider-Noir"], type: "series", y: 2026, d: "2026-05-25", lane: "sony", imp: "o", studio: "Sony Pictures Television",
    cast: "Ben Reilly / The Spider (Nicolas Cage)", foe: "—", links: ["spider-man-into-the-spider-verse"],
    syn: ["A hard-boiled Spider-Man, Ben Reilly, works as a private eye in 1930s New York; it can be watched in black-and-white or color. Eight episodes: on MGM+ in the US from 25 May 2026 and on Prime Video worldwide from 27 May.", "Um Homem-Aranha durão, Ben Reilly, trabalha como detetive na Nova York dos anos 1930; dá para assistir em preto e branco ou em cores. Oito episódios: no MGM+ nos EUA desde 25 de maio de 2026 e no Prime Video, inclusive no Brasil, desde 27 de maio.", "Un Spider-Man rudo, Ben Reilly, trabaja como detective en la Nueva York de los años treinta; se puede ver en blanco y negro o en color. Ocho episodios: en MGM+ en EE. UU. desde el 25 de mayo de 2026 y en Prime Video desde el 27 de mayo."],
    why: ["A live-action series outside the MCU. Trade press reported in September 2026 that it will not return for a second season.", "Série em live-action fora do MCU. A imprensa especializada noticiou em setembro de 2026 que ela não terá segunda temporada.", "Serie de acción real fuera del MCU. La prensa especializada informó en septiembre de 2026 que no tendrá segunda temporada."],
    post: null },

  // ───────────── Spider-Verse (Sony Animation) ─────────────
  { id: "spider-man-into-the-spider-verse", t: ["Spider-Man: Into the Spider-Verse", "Homem-Aranha no Aranhaverso", "Spider-Man: Un nuevo universo"], type: "animation", y: 2018, lane: "sv", imp: "u", earth: "1610",
    cast: "Miles Morales", foe: ["Kingpin", "Rei do Crime", "Kingpin"], links: ["spider-man-across-the-spider-verse"],
    syn: ["A Brooklyn teenager becomes Spider-Man and meets Spider-People from other universes.", "Um adolescente do Brooklyn vira Homem-Aranha e conhece Aranhas de outros universos.", "Un adolescente de Brooklyn se convierte en Spider-Man y conoce a arañas de otros universos."],
    why: ["The clearest explanation of the multiverse in film — and an Oscar winner.", "A explicação mais didática de multiverso do cinema — e vencedor do Oscar.", "La explicación más clara del multiverso en el cine, y ganadora del Óscar."],
    post: ["Miguel O'Hara, Spider-Man 2099, visits the Earth of the 1967 cartoon.", "Miguel O'Hara, o Aranha 2099, visita a Terra do desenho de 1967.", "Miguel O'Hara, Spider-Man 2099, visita la Tierra de la caricatura de 1967."] },

  { id: "spider-man-across-the-spider-verse", t: ["Spider-Man: Across the Spider-Verse", "Homem-Aranha: Através do Aranhaverso", "Spider-Man: A través del Spider-Verso"], type: "animation", y: 2023, lane: "sv", imp: "u", earth: "1610",
    cast: "Miles Morales, Gwen Stacy, Miguel O'Hara", foe: ["The Spot", "O Mancha", "La Mancha"], links: ["spider-man-beyond-the-spider-verse"],
    syn: ["Miles discovers the Spider-Society and the idea of “canon events” every Spider-Man must live through.", "Miles descobre a Sociedade Aranha e a ideia de “eventos canônicos” que todo Aranha precisa viver.", "Miles descubre la Sociedad Araña y la idea de los “eventos canónicos” que todo Spider-Man debe vivir."],
    why: ["Ends on a cliffhanger that concludes in 2027.", "Termina em suspense, resolvido em 2027.", "Termina en suspenso, que se resuelve en 2027."], post: null },

  { id: "spider-man-beyond-the-spider-verse", t: ["Spider-Man: Beyond the Spider-Verse", "Homem-Aranha: Além do Aranhaverso", "Spider-Man: Beyond the Spider-Verse"], type: "animation", y: 2027, d: "2027-06-18", lane: "sv", imp: "q", earth: "1610",
    cast: "Miles Morales", foe: "—", links: [],
    syn: ["The conclusion of Miles Morales's trilogy. Sony moved it up a week, to 18 June 2027.", "A conclusão da trilogia de Miles Morales. A Sony antecipou a estreia em uma semana, para 18 de junho de 2027.", "La conclusión de la trilogía de Miles Morales. Sony adelantó el estreno una semana, al 18 de junio de 2027."],
    why: ["Not connected to the MCU.", "Sem ligação com o MCU.", "Sin vínculo con el MCU."], post: null },

  // ───────────── Animation ─────────────
  { id: "what-if", t: ["What If...?", "What If...?", "¿Qué pasaría si...?"], type: "animation", y: 2021, d: "2021-08-11", lane: "anim", imp: "c",
    cast: ["The Watcher (Jeffrey Wright) and alternate versions of MCU heroes", "O Vigia (Jeffrey Wright) e versões alternativas dos heróis do MCU", "El Vigilante (Jeffrey Wright) y versiones alternativas de los héroes del MCU"], foe: ["Varies", "Varia", "Varía"], links: ["marvel-zombies"],
    syn: ["The Watcher shows alternate versions of MCU stories across three seasons (2021–2024).", "O Vigia mostra versões alternativas de histórias do MCU em três temporadas (2021–2024).", "El Vigilante muestra versiones alternativas de historias del MCU en tres temporadas (2021–2024)."],
    why: ["A tour of alternate realities; not required for Doomsday.", "Um passeio por realidades alternativas; não é obrigatório para Vingadores: Doutor Destino.", "Un paseo por realidades alternativas; no es obligatorio para Doomsday."], post: null },

  { id: "x-men-97", t: ["X-Men '97", "X-Men '97", "X-Men '97"], type: "animation", y: 2024, d: "2024-03-20", lane: "anim", imp: "u",
    cast: ["The animated X-Men of the 1990s", "Os X-Men animados dos anos 1990", "Los X-Men animados de los noventa"], foe: ["Varies", "Varia", "Varía"], links: [],
    syn: ["Continues the 1990s animated series. Season 2 ran from 1 July to 12 August 2026.", "Continua a série animada dos anos 1990. A temporada 2 foi de 1º de julho a 12 de agosto de 2026.", "Continúa la serie animada de los noventa. La temporada 2 se emitió del 1 de julio al 12 de agosto de 2026."],
    why: ["A separate continuity with no link to Doomsday.", "Outra continuidade, sem ligação com Vingadores: Doutor Destino.", "Otra continuidad, sin vínculo con Doomsday."], post: null },


  { id: "x-men-97-season-3", t: ["X-Men '97 — Season 3", "X-Men '97 — Temporada 3", "X-Men '97 — Temporada 3"], type: "animation", y: 2027, lane: "anim", imp: "q",
    cast: ["The animated X-Men of the 1990s", "Os X-Men animados dos anos 1990", "Los X-Men animados de los noventa"], foe: ["Not announced", "Não anunciado", "No anunciado"], links: ["x-men-97"],
    syn: ["Marvel Animation has slated the third season for 2027, without an exact date.", "A Marvel Animation prevê a terceira temporada para 2027, ainda sem data exata.", "Marvel Animation prevé la tercera temporada para 2027, aún sin fecha exacta."],
    why: ["A separate continuity with no link to Doomsday.", "Outra continuidade, sem ligação com Vingadores: Doutor Destino.", "Otra continuidad, sin vínculo con Doomsday."],
    post: null },
  { id: "your-friendly-neighborhood-spider-man", t: ["Your Friendly Neighborhood Spider-Man", "Seu Amigão da Vizinhança: Homem-Aranha", "Tu amigable vecino Spider-Man"], type: "animation", y: 2025, d: "2025-01-29", lane: "anim", imp: "o",
    cast: ["Peter Parker (animated)", "Peter Parker (animado)", "Peter Parker (animado)"], foe: ["Varies", "Varia", "Varía"], links: [],
    syn: ["An animated, alternate-reality take on Peter Parker's first year as Spider-Man.", "Uma versão animada, em realidade alternativa, do primeiro ano de Peter Parker como Homem-Aranha.", "Una versión animada, en una realidad alternativa, del primer año de Peter Parker como Spider-Man."],
    why: ["Optional.", "Opcional.", "Opcional."], post: null },


  { id: "your-friendly-neighborhood-spider-man-season-2", t: ["Your Friendly Neighborhood Spider-Man — Season 2", "Seu Amigão da Vizinhança: Homem-Aranha — Temporada 2", "Tu amigable vecino Spider-Man — Temporada 2"], type: "animation", y: 2027, d: "2027-01-13", lane: "anim", imp: "q",
    cast: ["Peter Parker (animated)", "Peter Parker (animado)", "Peter Parker (animado)"], foe: ["Not announced", "Não anunciado", "No anunciado"], links: ["your-friendly-neighborhood-spider-man"],
    syn: ["The animated series returns on 13 January 2027, as announced at New York Comic Con in October 2026.", "A série animada volta em 13 de janeiro de 2027, como anunciado na New York Comic Con em outubro de 2026.", "La serie animada regresa el 13 de enero de 2027, según se anunció en la New York Comic Con en octubre de 2026."],
    why: ["Optional; an alternate-reality take on Peter Parker.", "Opcional; uma versão de Peter Parker em realidade alternativa.", "Opcional; una versión de Peter Parker en una realidad alternativa."],
    post: null },
  { id: "eyes-of-wakanda", t: ["Eyes of Wakanda", "Olhos de Wakanda", "Ojos de Wakanda"], type: "animation", y: 2025, d: "2025-08-01", lane: "anim", imp: "o",
    cast: ["Wakandan warriors through history", "Guerreiros de Wakanda ao longo da história", "Guerreros de Wakanda a lo largo de la historia"], foe: ["Varies", "Varia", "Varía"], links: ["black-panther"],
    syn: ["Wakandan warriors go on secret missions across history to recover vibranium artifacts.", "Guerreiros de Wakanda cumprem missões secretas ao longo da história para recuperar artefatos de vibranium.", "Guerreros de Wakanda cumplen misiones secretas a lo largo de la historia para recuperar artefactos de vibranium."],
    why: ["Optional.", "Opcional.", "Opcional."], post: null },

  { id: "marvel-zombies", t: ["Marvel Zombies", "Marvel Zombies", "Marvel Zombies"], type: "animation", y: 2025, d: "2025-09-24", lane: "anim", imp: "o",
    cast: ["Survivors in a zombie reality", "Sobreviventes numa realidade zumbi", "Sobrevivientes en una realidad zombi"], foe: ["Zombified heroes", "Heróis zumbificados", "Héroes zombificados"], links: ["what-if"],
    syn: ["Heroes turned into zombies in a reality first seen in What If...?.", "Heróis transformados em zumbis numa realidade vista primeiro em What If...?.", "Héroes convertidos en zombis en una realidad vista primero en ¿Qué pasaría si...?."],
    why: ["Optional.", "Opcional.", "Opcional."], post: null },
];

// Chronological order of MCU events (Disney+ timeline for Phases 1–3; approximate after the Blip).
export const CHRONO = [
  "captain-america-the-first-avenger", "captain-marvel", "iron-man", "iron-man-2", "the-incredible-hulk", "thor", "the-avengers",
  "iron-man-3", "thor-the-dark-world", "captain-america-the-winter-soldier", "guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2",
  "avengers-age-of-ultron", "ant-man", "captain-america-civil-war", "black-widow", "black-panther", "spider-man-homecoming",
  "doctor-strange", "thor-ragnarok", "ant-man-and-the-wasp", "avengers-infinity-war", "avengers-endgame",
  "wandavision", "the-falcon-and-the-winter-soldier", "shang-chi", "eternals", "spider-man-far-from-home", "spider-man-no-way-home",
  "hawkeye", "doctor-strange-in-the-multiverse-of-madness", "ms-marvel", "thor-love-and-thunder", "black-panther-wakanda-forever",
  "ant-man-and-the-wasp-quantumania", "guardians-of-the-galaxy-vol-3", "the-marvels", "captain-america-brave-new-world",
  "thunderbolts", "spider-man-brand-new-day", "avengers-doomsday"
];

// The short route: everything marked essential before Doomsday.
export const SHORT_ROUTE = [
  "the-avengers", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "loki-season-1",
  "spider-man-no-way-home", "deadpool-and-wolverine", "thunderbolts", "the-fantastic-four-first-steps"
];

export const DOOMSDAY_DATE = "2026-12-18T00:00:00";
export const DOOMSDAY_DATE_BR = "2026-12-16T00:00:00";
export const LAST_VERIFIED = "2026-11-27";
