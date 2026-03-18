export interface Philosopher {
  id: number;
  name: string;
  birthYear: number | null;
  deathYear: number | null;
  era: string;
  imageUrl: string;
  concepts: string[];
  books: string[];
}

export const eras = [
  { id: 'presocraticos', name: 'Presocráticos', color: 'from-amber-700 to-amber-900' },
  { id: 'sofistas', name: 'Sofistas', color: 'from-orange-700 to-orange-900' },
  { id: 'clasicos', name: 'Clásicos Griegos', color: 'from-yellow-700 to-yellow-900' },
  { id: 'helenisticos', name: 'Helenísticos y Romanos', color: 'from-lime-700 to-lime-900' },
  { id: 'medievales', name: 'Medievales', color: 'from-emerald-700 to-emerald-900' },
  { id: 'renacentistas', name: 'Renacentistas', color: 'from-teal-700 to-teal-900' },
  { id: 'cientificos', name: 'Científicos Revolucionarios', color: 'from-cyan-700 to-cyan-900' },
  { id: 'modernos', name: 'Modernos', color: 'from-sky-700 to-sky-900' },
  { id: 'ilustracion', name: 'Ilustración', color: 'from-blue-700 to-blue-900' },
  { id: 'siglo19', name: 'Siglo XIX', color: 'from-violet-700 to-violet-900' },
  { id: 'contemporaneos', name: 'Contemporáneos', color: 'from-purple-700 to-purple-900' },
];

export function formatYear(year: number | null): string {
  if (year === null) return '?';
  if (year < 0) return `${Math.abs(year)} a.C.`;
  return `${year} d.C.`;
}

export function searchPhilosophers(query: string): Philosopher[] {
  const lowerQuery = query.toLowerCase();
  return philosophers.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.concepts.some(c => c.toLowerCase().includes(lowerQuery)) ||
    p.books.some(b => b.toLowerCase().includes(lowerQuery))
  );
}

export const philosophers: Philosopher[] = [
  // ==================== PRESOCRÁTICOS (ordenados por nacimiento) ====================
  {
    id: 1,
    name: "Tales de Mileto",
    birthYear: -624,
    deathYear: -546,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_1.jpg",
    concepts: ["El agua como principio originario (arché)", "Todo está lleno de dioses", "Predicción del eclipse de sol del 585 a.C."],
    books: ["No dejó escritos", "Fragmentos testimoniales", "Referencias en Aristóteles"]
  },
  {
    id: 2,
    name: "Anaximandro de Mileto",
    birthYear: -610,
    deathYear: -546,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_2.jpg",
    concepts: ["El ápeiron como principio infinito", "Primera cosmología sistemática", "Teoría de la evolución de las especies"],
    books: ["Sobre la naturaleza", "Mapa del mundo habitado", "Fragmentos supervivientes"]
  },
  {
    id: 3,
    name: "Anaxímenes de Mileto",
    birthYear: -585,
    deathYear: -528,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_3.jpg",
    concepts: ["El aire como principio fundamental", "Procesos de rarefacción y condensación", "El alma como aire"],
    books: ["Sobre la naturaleza", "Fragmentos en Doxógrafos", "Citado por Aecio"]
  },
  {
    id: 4,
    name: "Jenófanes de Colofón",
    birthYear: -570,
    deathYear: -475,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_4.jpg",
    concepts: ["Crítica al antropomorfismo religioso", "Un di único y esférico", "Epistemología falibilista"],
    books: ["Silos", "Elegías", "Fragmentos poéticos"]
  },
  {
    id: 5,
    name: "Pitágoras",
    birthYear: -570,
    deathYear: -495,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_5.jpg",
    concepts: ["Los números como esencia de la realidad", "Metempsicosis o transmigración de almas", "Armonía de las esferas celestes"],
    books: ["Versos de oro", "Carmen aureum", "Tradiciones pitagóricas"]
  },
  {
    id: 6,
    name: "Heráclito de Éfeso",
    birthYear: -535,
    deathYear: -475,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_6.jpg",
    concepts: ["El devenir universal: todo fluye", "El fuego como arché", "Unidad de los contrarios"],
    books: ["Sobre la naturaleza", "El libro oscuro", "Fragmentos heraclíteos"]
  },
  {
    id: 7,
    name: "Parménides de Elea",
    birthYear: -515,
    deathYear: -450,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_7.jpg",
    concepts: ["El ser es y el no-ser no es", "Inmovilidad del ser verdadero", "Vía de la verdad vs. vía de la opinión"],
    books: ["Sobre la naturaleza", "Poema didáctico", "Proemio"]
  },
  {
    id: 8,
    name: "Anaxágoras de Clazomene",
    birthYear: -500,
    deathYear: -428,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_8.jpg",
    concepts: ["El Nous o Inteligencia cósmica", "Las homeomerías o semillas", "Todo está en todo"],
    books: ["Sobre la naturaleza", "Fragmentos", "Citado por Simplicio"]
  },
  {
    id: 9,
    name: "Leucipo de Mileto",
    birthYear: -500,
    deathYear: -440,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_9.jpg",
    concepts: ["Fundador del atomismo", "El vacío existe", "Átomos y movimiento"],
    books: ["Gran cosmología", "Sobre la mente", "Fragmentos transmitidos"]
  },
  {
    id: 10,
    name: "Meliso de Samos",
    birthYear: -500,
    deathYear: -430,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_10.jpg",
    concepts: ["El ser es infinito e inmutable", "Argumentación racional pura", "Refutación del vacío"],
    books: ["Sobre la naturaleza o sobre el ser", "Fragmentos doxográficos", "Testimonios aristotélicos"]
  },
  {
    id: 11,
    name: "Empédocles de Acragante",
    birthYear: -490,
    deathYear: -430,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_11.jpg",
    concepts: ["Teoría de los cuatro elementos", "Amor y Odio como fuerzas cósmicas", "Ciclos cósmicos"],
    books: ["Sobre la naturaleza", "Purificaciones", "Fragmentos poéticos"]
  },
  {
    id: 12,
    name: "Zenón de Elea",
    birthYear: -490,
    deathYear: -430,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_12.jpg",
    concepts: ["Paradojas del movimiento", "Aquiles y la tortuga", "La flecha en vuelo"],
    books: ["Argumentos contra el pluralismo", "Fragmentos en Parménides de Platón", "Paradojas preserved by Simplicius"]
  },
  {
    id: 13,
    name: "Demócrito de Abdera",
    birthYear: -460,
    deathYear: -370,
    era: "presocraticos",
    imageUrl: "/filosofos/filosofo_13.jpg",
    concepts: ["Teoría atómica completa", "Mecanicismo universal", "Ética del placer moderado"],
    books: ["Pequeña cosmología", "Ética", "Tratados físicos"]
  },

  // ==================== SOFISTAS (ordenados por nacimiento) ====================
  {
    id: 14,
    name: "Protágoras de Abdera",
    birthYear: -490,
    deathYear: -420,
    era: "sofistas",
    imageUrl: "/filosofos/filosofo_14.jpg",
    concepts: ["El hombre es la medida de todas las cosas", "Relativismo epistemológico", "Arte de la retórica"],
    books: ["Verdad o Refutaciones", "Sobre la naturaleza", "Arte de la erística"]
  },
  {
    id: 15,
    name: "Gorgias de Leontinos",
    birthYear: -483,
    deathYear: -375,
    era: "sofistas",
    imageUrl: "/filosofos/filosofo_15.jpg",
    concepts: ["Nihilismo ontológico", "Poder persuasivo del lenguaje", "La nada existe"],
    books: ["Sobre la naturaleza o el no-ser", "Elogio de Helena", "Defensa de Palamedes"]
  },
  {
    id: 16,
    name: "Antifonte",
    birthYear: -480,
    deathYear: -411,
    era: "sofistas",
    imageUrl: "/filosofos/filosofo_16.jpg",
    concepts: ["Conveniencia vs. naturaleza", "Igualdad natural de los hombres", "Armonía del yo"],
    books: ["Sobre la verdad", "Sobre la concordia", "Discursos judiciales"]
  },
  {
    id: 17,
    name: "Aspasia de Mileto",
    birthYear: -470,
    deathYear: -400,
    era: "sofistas",
    imageUrl: "/filosofos/filosofo_17.jpg",
    concepts: ["Retórica y educación femenina", "Influencia política en Pericles", "Maestra de elocuencia"],
    books: ["Discursos (atribuidos)", "Epitafio de Pericles", "Testimonios platónicos"]
  },
  {
    id: 18,
    name: "Pródico de Ceos",
    birthYear: -465,
    deathYear: -395,
    era: "sofistas",
    imageUrl: "/filosofos/filosofo_18.jpg",
    concepts: ["Distinción semántica precisa", "El mito de Hércules en la encrucijada", "Ética de la elección"],
    books: ["Sobre la naturaleza", "Horas o Estaciones", "Sobre la elección de Hércules"]
  },
  {
    id: 19,
    name: "Hipias de Élide",
    birthYear: -460,
    deathYear: -399,
    era: "sofistas",
    imageUrl: "/filosofos/filosofo_19.jpg",
    concepts: ["Enciclopedismo universal", "Memoria natural", "Ética de la naturaleza"],
    books: ["Lista de vencedores olímpicos", "Nomenclatura de pueblos", "Tratados diversos"]
  },
  {
    id: 20,
    name: "Critias",
    birthYear: -460,
    deathYear: -403,
    era: "sofistas",
    imageUrl: "/filosofos/filosofo_20.png",
    concepts: ["Origen convencional de la religión", "Invención de los dioses", "Poder y temor"],
    books: ["Sisifo", "Constitución de los lacedemonios", "Elegías"]
  },
  {
    id: 21,
    name: "Trasímaco de Calcedonia",
    birthYear: -459,
    deathYear: -400,
    era: "sofistas",
    imageUrl: "/filosofos/filosofo_21.jpg",
    concepts: ["La justicia es lo que conviene al más fuerte", "Crimen perfecto", "Crítica moral convencionalista"],
    books: ["Discursos retóricos", "Alegorías", "Fragmentos"]
  },
  {
    id: 22,
    name: "Calicles",
    birthYear: -450,
    deathYear: -390,
    era: "sofistas",
    imageUrl: "/filosofos/filosofo_22.png",
    concepts: ["Derecho natural del más fuerte", "Crítica a la democracia", "Superhombre moral"],
    books: ["Solo conocido por Platón", "Gorgias de Platón", "Testimonios indirectos"]
  },

  // ==================== CLÁSICOS GRIEGOS (ordenados por nacimiento) ====================
  {
    id: 23,
    name: "Sócrates",
    birthYear: -470,
    deathYear: -399,
    era: "clasicos",
    imageUrl: "/filosofos/filosofo_23.jpg",
    concepts: ["Conócete a ti mismo", "Mayéutica o arte de parir ideas", "La virtud es conocimiento"],
    books: ["No escribió nada", "Apología de Sócrates (Platón)", "Memorables (Jenofonte)"]
  },
  {
    id: 24,
    name: "Platón",
    birthYear: -427,
    deathYear: -347,
    era: "clasicos",
    imageUrl: "/filosofos/filosofo_24.jpg",
    concepts: ["Teoría de las Ideas o Formas", "Mito de la caverna", "El amor como ascenso dialéctico"],
    books: ["La República", "El Banquete", "Fedón"]
  },
  {
    id: 25,
    name: "Aristóteles",
    birthYear: -384,
    deathYear: -322,
    era: "clasicos",
    imageUrl: "/filosofos/filosofo_25.jpg",
    concepts: ["Lógica como órgano del saber", "El acto y la potencia", "Ética de la virtud como término medio"],
    books: ["Metafísica", "Ética a Nicómaco", "Política"]
  },

  // ==================== HELENÍSTICOS Y ROMANOS (ordenados por nacimiento) ====================
  {
    id: 26,
    name: "Pirrón de Elis",
    birthYear: -360,
    deathYear: -270,
    era: "helenisticos",
    imageUrl: "/filosofos/filosofo_26.jpg",
    concepts: ["Escepticismo pirrónico", "Suspensión del juicio (epoché)", "Ataraxia como ideal de vida"],
    books: ["No escribió nada", "Testimonios de Sexto Empírico", "Fragmentos doxográficos"]
  },
  {
    id: 27,
    name: "Epicuro",
    birthYear: -341,
    deathYear: -270,
    era: "helenisticos",
    imageUrl: "/filosofos/filosofo_27.jpg",
    concepts: ["El placer como bien supremo", "Tetrafármaco contra el miedo", "Atomicismo y clinamen"],
    books: ["Carta a Meneceo", "Máximas capitales", "Sobre la naturaleza"]
  },
  {
    id: 28,
    name: "Zenón de Citio",
    birthYear: -334,
    deathYear: -262,
    era: "helenisticos",
    imageUrl: "/filosofos/filosofo_28.jpg",
    concepts: ["Fundador del estoicismo", "Vivir conforme a la naturaleza", "Apatía y ataraxia"],
    books: ["Sobre la naturaleza", "República", "Fragmentos"]
  },
  {
    id: 129,
    name: "Cicerón",
    birthYear: -106,
    deathYear: -43,
    era: "helenisticos",
    imageUrl: "/filosofos/filosofo_129.png",
    concepts: ["Síntesis de filosofías griegas", "El orador ideal", "Defensa de la República"],
    books: ["Sobre los deberes", "Disputas tusculanas", "Sobre la naturaleza de los dioses"]
  },
  {
    id: 29,
    name: "Séneca",
    birthYear: -4,
    deathYear: 65,
    era: "helenisticos",
    imageUrl: "/filosofos/filosofo_29.jpg",
    concepts: ["Estoicismo romano", "La vida como preparación para la muerte", "Sabiduría práctica"],
    books: ["Cartas a Lucilio", "De la brevedad de la vida", "Meditaciones"]
  },
  {
    id: 30,
    name: "Epícteto",
    birthYear: 50,
    deathYear: 135,
    era: "helenisticos",
    imageUrl: "/filosofos/filosofo_30.jpg",
    concepts: ["Distingue lo que depende de ti", "Estoicismo como arte de vivir", "Libertad interior"],
    books: ["Manual (Enquiridión)", "Disertaciones", "Fragmentos"]
  },
  {
    id: 31,
    name: "Marco Aurelio",
    birthYear: 121,
    deathYear: 180,
    era: "helenisticos",
    imageUrl: "/filosofos/filosofo_31.jpg",
    concepts: ["Estoicismo imperial", "El deber y la virtud", "Reflexiones sobre la muerte"],
    books: ["Meditaciones", "Pensamientos para sí mismo", "Escritos estoicos"]
  },
  {
    id: 32,
    name: "Plotino",
    birthYear: 204,
    deathYear: 270,
    era: "helenisticos",
    imageUrl: "/filosofos/filosofo_32.jpg",
    concepts: ["El Uno como principio supremo", "Emanación de la realidad", "Éxtasis o unión mística"],
    books: ["Eneadas", "Tratados de filosofía", "Comentarios a Platón"]
  },
  {
    id: 33,
    name: "Boecio",
    birthYear: 480,
    deathYear: 524,
    era: "helenisticos",
    imageUrl: "/filosofos/filosofo_33.jpg",
    concepts: ["Consolación de la filosofía", "Tradición clásica medieval", "Definición de eternidad"],
    books: ["La consolación de la filosofía", "Comentarios a Aristóteles", "Tratados teológicos"]
  },

  // ==================== MEDIEVALES (ordenados por nacimiento) ====================
  {
    id: 34,
    name: "San Agustín de Hipona",
    birthYear: 354,
    deathYear: 430,
    era: "medievales",
    imageUrl: "/filosofos/filosofo_34.jpg",
    concepts: ["La ciudad de Dios vs. ciudad terrena", "El tiempo y la memoria", "Confesiones del alma"],
    books: ["Las confesiones", "La ciudad de Dios", "Sobre la Trinidad"]
  },
  {
    id: 128,
    name: "Hipatia de Alejandría",
    birthYear: 355,
    deathYear: 415,
    era: "medievales",
    imageUrl: "/filosofos/filosofo_128.jpg",
    concepts: ["Filosofía neoplatónica", "Matemáticas y astronomía", "Mártir del conocimiento"],
    books: ["Comentarios a Diofanto", "Comentarios a Apolonio", "El astrolabio (atribuido)"]
  },
  {
    id: 35,
    name: "Al-Farabi",
    birthYear: 872,
    deathYear: 950,
    era: "medievales",
    imageUrl: "/filosofos/filosofo_35.jpg",
    concepts: ["Segundo maestro después de Aristóteles", "Filosofía política islámica", "Síntesis de Platón y Aristóteles"],
    books: ["La ciudad virtuosa", "Las opiniones de los habitantes de la ciudad virtuosa", "Catálogo de las ciencias"]
  },
  {
    id: 36,
    name: "Avicena",
    birthYear: 980,
    deathYear: 1037,
    era: "medievales",
    imageUrl: "/filosofos/filosofo_36.jpg",
    concepts: ["El ser necesario y contingente", "El hombre volante", "Medicina y filosofía unidas"],
    books: ["El canon de medicina", "El libro de la curación", "El libro del conocimiento"]
  },
  {
    id: 37,
    name: "Pedro Abelardo",
    birthYear: 1079,
    deathYear: 1142,
    era: "medievales",
    imageUrl: "/filosofos/filosofo_37.jpg",
    concepts: ["Nominalismo moderado", "Ética de la intención", "El sí y el no"],
    books: ["Sic et Non", "Historia de mis calamidades", "Ética o conócete a ti mismo"]
  },
  {
    id: 38,
    name: "Averroes",
    birthYear: 1126,
    deathYear: 1198,
    era: "medievales",
    imageUrl: "/filosofos/filosofo_38.jpg",
    concepts: ["Unidad del intelecto activo", "Doble verdad filosófica y teológica", "Comentarista de Aristóteles"],
    books: ["Comentarios a Aristóteles", "La incoherencia de la incoherencia", "Tratados decisivos"]
  },
  {
    id: 39,
    name: "Tomás de Aquino",
    birthYear: 1225,
    deathYear: 1274,
    era: "medievales",
    imageUrl: "/filosofos/filosofo_39.jpg",
    concepts: ["Síntesis fe y razón", "Cinco vías de demostración de Dios", "Ley natural y eterna"],
    books: ["Suma Teológica", "Suma contra gentiles", "Cuestiones disputadas"]
  },
  {
    id: 40,
    name: "Duns Escoto",
    birthYear: 1266,
    deathYear: 1308,
    era: "medievales",
    imageUrl: "/filosofos/filosofo_40.jpg",
    concepts: ["Doctor sutil", "Haecceidad o principium individuationis", "Voluntarismo y libertad divina"],
    books: ["Ordinatio", "Reportationes", "Comentario a las Sentencias"]
  },
  {
    id: 41,
    name: "Guillermo de Ockham",
    birthYear: 1287,
    deathYear: 1347,
    era: "medievales",
    imageUrl: "/filosofos/filosofo_41.jpg",
    concepts: ["Navaja de Ockham", "Nominalismo radical", "Separación de fe y razón"],
    books: ["Comentario a las Sentencias", "Suma de lógica", "Quodlibeta"]
  },

  // ==================== RENACENTISTAS (ordenados por nacimiento) ====================
  {
    id: 42,
    name: "Nicolás de Cusa",
    birthYear: 1401,
    deathYear: 1464,
    era: "renacentistas",
    imageUrl: "/filosofos/filosofo_42.jpg",
    concepts: ["La docta ignorancia", "Coincidencia de opuestos", "El universo como infinitud"],
    books: ["La docta ignorancia", "La visión de Dios", "Sobre la paz de la fe"]
  },
  {
    id: 130,
    name: "Nicolás Maquiavelo",
    birthYear: 1469,
    deathYear: 1527,
    era: "renacentistas",
    imageUrl: "/filosofos/filosofo_130.jpg",
    concepts: ["El Príncipe y el arte de gobernar", "Realismo político", "El fin justifica los medios"],
    books: ["El Príncipe", "Discursos sobre la primera década de Tito Livio", "El arte de la guerra"]
  },
  {
    id: 43,
    name: "Giordano Bruno",
    birthYear: 1548,
    deathYear: 1600,
    era: "renacentistas",
    imageUrl: "/filosofos/filosofo_43.jpg",
    concepts: ["Infinitud del universo", "Mundos múltiples", "Dios como naturaleza"],
    books: ["De la causa, principio y uno", "Del infinito universo y mundos", "La cena de las cenizas"]
  },

  // ==================== CIENTÍFICOS REVOLUCIONARIOS (ordenados por nacimiento) ====================
  {
    id: 44,
    name: "Francis Bacon",
    birthYear: 1561,
    deathYear: 1626,
    era: "cientificos",
    imageUrl: "/filosofos/filosofo_44.jpg",
    concepts: ["Método inductivo", "Idolos del entendimiento", "Saber es poder"],
    books: ["Novum Organum", "La gran restauración", "Nueva Atlántida"]
  },
  {
    id: 45,
    name: "Galileo Galilei",
    birthYear: 1564,
    deathYear: 1642,
    era: "cientificos",
    imageUrl: "/filosofos/filosofo_45.jpg",
    concepts: ["Método científico experimental", "Heliocentrismo demostrado", "El libro de la naturaleza"],
    books: ["Diálogo sobre los dos máximos sistemas", "El ensayador", "Cartas sobre las manchas solares"]
  },
  {
    id: 46,
    name: "Johannes Kepler",
    birthYear: 1571,
    deathYear: 1630,
    era: "cientificos",
    imageUrl: "/filosofos/filosofo_46.jpg",
    concepts: ["Leyes del movimiento planetario", "Armonía del universo", "La naturaleza en lenguaje matemático"],
    books: ["Astronomía nova", "La armonía del mundo", "Epítome de Copérnico"]
  },
  {
    id: 47,
    name: "Thomas Hobbes",
    birthYear: 1588,
    deathYear: 1679,
    era: "cientificos",
    imageUrl: "/filosofos/filosofo_47.jpg",
    concepts: ["El hombre es un lobo para el hombre", "Contrato social y Estado absoluto", "Materialismo mecanicista"],
    books: ["Leviatán", "De Cive", "Elementos de la ley"]
  },
  {
    id: 48,
    name: "René Descartes",
    birthYear: 1596,
    deathYear: 1650,
    era: "cientificos",
    imageUrl: "/filosofos/filosofo_48.jpg",
    concepts: ["Pienso, luego existo", "Duda metódica", "Dualismo mente-cuerpo"],
    books: ["Discurso del método", "Meditaciones metafísicas", "Principios de filosofía"]
  },
  {
    id: 131,
    name: "Elisabeth de Bohemia",
    birthYear: 1618,
    deathYear: 1680,
    era: "cientificos",
    imageUrl: "/filosofos/filosofo_131.jpg",
    concepts: ["Crítica al interaccionismo cartesiano", "El problema mente-cuerpo", "Correspondencia filosófica"],
    books: ["Correspondencia con Descartes", "Cartas filosóficas", "Escritos sobre la libertad"]
  },
  {
    id: 49,
    name: "Blaise Pascal",
    birthYear: 1623,
    deathYear: 1662,
    era: "cientificos",
    imageUrl: "/filosofos/filosofo_49.jpg",
    concepts: ["El corazón tiene razones", "Apuesta de Pascal", "Condición humana trágica"],
    books: ["Pensamientos", "Provinciales", "Tratados científicos"]
  },
  {
    id: 50,
    name: "Baruch Spinoza",
    birthYear: 1632,
    deathYear: 1677,
    era: "cientificos",
    imageUrl: "/filosofos/filosofo_50.jpg",
    concepts: ["Dios o la naturaleza (Deus sive Natura)", "Determinismo universal", "Ética geométrica"],
    books: ["Ética demostrada según el orden geométrico", "Tratado teológico-político", "Tratado sobre la reforma del entendimiento"]
  },
  {
    id: 51,
    name: "Nicolas Malebranche",
    birthYear: 1638,
    deathYear: 1715,
    era: "cientificos",
    imageUrl: "/filosofos/filosofo_51.jpg",
    concepts: ["Ocasionalismo", "Visión en Dios", "Las causas ocasionales"],
    books: ["La búsqueda de la verdad", "Tratado de la naturaleza y la gracia", "Conversaciones cristianas"]
  },
  {
    id: 52,
    name: "Gottfried Wilhelm Leibniz",
    birthYear: 1646,
    deathYear: 1716,
    era: "cientificos",
    imageUrl: "/filosofos/filosofo_52.jpg",
    concepts: ["Mónadas como sustancias simples", "Mejor de los mundos posibles", "Principio de razón suficiente"],
    books: ["Monadología", "Teodicea", "Nuevos ensayos sobre el entendimiento humano"]
  },

  // ==================== MODERNOS (ordenados por nacimiento) ====================
  {
    id: 53,
    name: "John Locke",
    birthYear: 1632,
    deathYear: 1704,
    era: "modernos",
    imageUrl: "/filosofos/filosofo_53.jpg",
    concepts: ["Tabula rasa", "Derechos naturales", "Contrato social liberal"],
    books: ["Ensayo sobre el entendimiento humano", "Dos tratados sobre el gobierno civil", "Carta sobre la tolerancia"]
  },
  {
    id: 54,
    name: "Isaac Newton",
    birthYear: 1643,
    deathYear: 1727,
    era: "modernos",
    imageUrl: "/filosofos/filosofo_54.jpg",
    concepts: ["Leyes del movimiento", "Gravitación universal", "Sistema del mundo"],
    books: ["Principios matemáticos de filosofía natural", "Óptica", "Arithmetica universalis"]
  },
  {
    id: 55,
    name: "Pierre Bayle",
    birthYear: 1647,
    deathYear: 1706,
    era: "modernos",
    imageUrl: "/filosofos/filosofo_55.jpg",
    concepts: ["Escepticismo ilustrado", "Diccionario histórico y crítico", "Tolerancia religiosa"],
    books: ["Diccionario histórico y crítico", "Cometa filosófico", "Comentario filosófico"]
  },
  {
    id: 56,
    name: "George Berkeley",
    birthYear: 1685,
    deathYear: 1753,
    era: "modernos",
    imageUrl: "/filosofos/filosofo_56.jpg",
    concepts: ["Inmaterialismo: ser es ser percibido", "Idealismo subjetivo", "Crítica al materialismo"],
    books: ["Tratado sobre los principios del conocimiento humano", "Tres diálogos entre Hylas y Philonous", "Alcifrón"]
  },
  {
    id: 57,
    name: "David Hume",
    birthYear: 1711,
    deathYear: 1776,
    era: "modernos",
    imageUrl: "/filosofos/filosofo_57.jpg",
    concepts: ["Problema de la inducción", "Escepticismo sobre la causalidad", "La razón es esclava de las pasiones"],
    books: ["Tratado de la naturaleza humana", "Investigación sobre el entendimiento humano", "Diálogos sobre la religión natural"]
  },

  // ==================== ILUSTRACIÓN (ordenados por nacimiento) ====================
  {
    id: 58,
    name: "Montesquieu",
    birthYear: 1689,
    deathYear: 1755,
    era: "ilustracion",
    imageUrl: "/filosofos/filosofo_58.jpg",
    concepts: ["Separación de poderes", "Espíritu de las leyes", "Teoría del clima"],
    books: ["El espíritu de las leyes", "Cartas persas", "Consideraciones sobre las causas de la grandeza"]
  },
  {
    id: 59,
    name: "Jean-Jacques Rousseau",
    birthYear: 1712,
    deathYear: 1778,
    era: "ilustracion",
    imageUrl: "/filosofos/filosofo_59.jpg",
    concepts: ["El buen salvaje", "Voluntad general", "El hombre nace libre pero está encadenado"],
    books: ["El contrato social", "Emilio o De la educación", "Discurso sobre el origen de la desigualdad"]
  },
  {
    id: 60,
    name: "Immanuel Kant",
    birthYear: 1724,
    deathYear: 1804,
    era: "ilustracion",
    imageUrl: "/filosofos/filosofo_60.jpg",
    concepts: ["Crítica de la razón pura", "Imperativo categórico", "Sapere aude (atrévete a pensar)"],
    books: ["Crítica de la razón pura", "Crítica de la razón práctica", "Fundamentación de la metafísica de las costumbres"]
  },
  {
    id: 61,
    name: "Jeremy Bentham",
    birthYear: 1748,
    deathYear: 1832,
    era: "ilustracion",
    imageUrl: "/filosofos/filosofo_61.jpg",
    concepts: ["Utilitarismo: el mayor bien para el mayor número", "Panóptico como modelo penitenciario", "Cálculo de felicidad"],
    books: ["Introducción a los principios de la moral y la legislación", "Tratados de legislación civil y penal", "Fragmento sobre el gobierno"]
  },
  {
    id: 62,
    name: "Mary Wollstonecraft",
    birthYear: 1759,
    deathYear: 1797,
    era: "ilustracion",
    imageUrl: "/filosofos/filosofo_62.jpg",
    concepts: ["Derechos de la mujer", "Educación igualitaria", "Crítica a Rousseau sobre las mujeres"],
    books: ["Vindicación de los derechos de la mujer", "Vindicación de los derechos del hombre", "Cartas escritas en Suecia"]
  },

  // ==================== SIGLO XIX (ordenados por nacimiento) ====================
  {
    id: 63,
    name: "Friedrich Schleiermacher",
    birthYear: 1768,
    deathYear: 1834,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_63.jpg",
    concepts: ["Hermenéutica moderna", "El sentimiento de dependencia absoluta", "Teología liberal"],
    books: ["Hermenéutica", "Discursos sobre la religión", "Monólogos"]
  },
  {
    id: 64,
    name: "G. W. F. Hegel",
    birthYear: 1770,
    deathYear: 1831,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_64.jpg",
    concepts: ["Dialéctica: tesis-antítesis-síntesis", "El espíritu absoluto", "La razón en la historia"],
    books: ["Fenomenología del espíritu", "Ciencia de la lógica", "Filosofía del derecho"]
  },
  {
    id: 65,
    name: "Arthur Schopenhauer",
    birthYear: 1788,
    deathYear: 1860,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_65.jpg",
    concepts: ["El mundo como voluntad y representación", "Pesimismo filosófico", "La negación de la voluntad de vivir"],
    books: ["El mundo como voluntad y representación", "Parerga y paralipómena", "Sobre los cuatro dolores"]
  },
  {
    id: 66,
    name: "Auguste Comte",
    birthYear: 1798,
    deathYear: 1857,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_66.jpg",
    concepts: ["Positivismo", "Ley de los tres estados", "Sociología como ciencia"],
    books: ["Curso de filosofía positiva", "Sistema de política positiva", "Catecismo positivista"]
  },
  {
    id: 67,
    name: "John Stuart Mill",
    birthYear: 1806,
    deathYear: 1873,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_67.jpg",
    concepts: ["Utilitarismo cualitativo", "Libertad individual", "El daño a otros como límite"],
    books: ["Sobre la libertad", "El utilitarismo", "Sistema de lógica"]
  },
  {
    id: 68,
    name: "Søren Kierkegaard",
    birthYear: 1813,
    deathYear: 1855,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_68.jpg",
    concepts: ["Existencialismo cristiano", "Los estadios de la existencia", "Angustia y desesperación"],
    books: ["El concepto de la angustia", "Temor y temblor", "O lo uno o lo otro"]
  },
  {
    id: 69,
    name: "Karl Marx",
    birthYear: 1818,
    deathYear: 1883,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_69.jpg",
    concepts: ["Materialismo histórico", "Plusvalía y explotación", "Lucha de clases"],
    books: ["El capital", "Manifiesto comunista", "Manuscritos económico-filosóficos"]
  },
  {
    id: 70,
    name: "Friedrich Engels",
    birthYear: 1820,
    deathYear: 1895,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_70.jpg",
    concepts: ["Socialismo científico", "Situación de la clase obrera", "Dialéctica de la naturaleza"],
    books: ["La situación de la clase obrera en Inglaterra", "Anti-Dühring", "El origen de la familia"]
  },
  {
    id: 71,
    name: "Herbert Spencer",
    birthYear: 1820,
    deathYear: 1903,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_71.jpg",
    concepts: ["Darwinismo social", "La supervivencia del más apto", "Filosofía sintética"],
    books: ["Primeros principios", "Principios de psicología", "El individuo contra el Estado"]
  },
  {
    id: 72,
    name: "Wilhelm Dilthey",
    birthYear: 1833,
    deathYear: 1911,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_72.jpg",
    concepts: ["Ciencias del espíritu vs. ciencias de la naturaleza", "Comprensión hermenéutica", "Vivencia y expresión"],
    books: ["Introducción a las ciencias del espíritu", "El mundo histórico", "Hermenéutica de las ciencias humanas"]
  },
  {
    id: 132,
    name: "Charles Sanders Peirce",
    birthYear: 1839,
    deathYear: 1914,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_132.jpg",
    concepts: ["Fundador del pragmatismo", "Semiótica", "La abducción como método científico"],
    books: ["Collected Papers", "El fijación de la creencia", "Cómo hacer nuestras ideas claras"]
  },
  {
    id: 73,
    name: "Friedrich Nietzsche",
    birthYear: 1844,
    deathYear: 1900,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_73.jpg",
    concepts: ["Dios ha muerto", "El superhombre (Übermensch)", "Voluntad de poder"],
    books: ["Así habló Zaratustra", "Más allá del bien y del mal", "La genealogía de la moral"]
  },
  {
    id: 133,
    name: "Gottlob Frege",
    birthYear: 1848,
    deathYear: 1925,
    era: "siglo19",
    imageUrl: "/filosofos/filosofo_133.jpg",
    concepts: ["Fundador de la lógica moderna", "Sentido y referencia", "Logicismo"],
    books: ["Conceptografía", "Los fundamentos de la aritmética", "Sentido y referencia"]
  },

  // ==================== CONTEMPORÁNEOS (ordenados por nacimiento) ====================
  {
    id: 74,
    name: "John Dewey",
    birthYear: 1859,
    deathYear: 1952,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_74.jpg",
    concepts: ["Pragmatismo instrumental", "Educación democrática", "Experiencia y naturaleza"],
    books: ["Democracia y educación", "Experiencia y naturaleza", "La búsqueda de la certeza"]
  },
  {
    id: 75,
    name: "Edmund Husserl",
    birthYear: 1859,
    deathYear: 1938,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_75.jpg",
    concepts: ["Fenomenología trascendental", "Epokhé o reducción fenomenológica", "Intencionalidad de la conciencia"],
    books: ["Ideas relativas a una fenomenología pura", "Investigaciones lógicas", "La crisis de las ciencias europeas"]
  },
  {
    id: 76,
    name: "Rosa Luxemburg",
    birthYear: 1871,
    deathYear: 1919,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_76.jpg",
    concepts: ["Crítica al capitalismo imperialista", "Democracia socialista radical", "Huelga de masas"],
    books: ["Reforma o revolución", "La acumulación del capital", "Huelga de masas, partido y sindicatos"]
  },
  {
    id: 77,
    name: "Bertrand Russell",
    birthYear: 1872,
    deathYear: 1970,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_77.jpg",
    concepts: ["Logicismo y fundación de las matemáticas", "Atomismo lógico", "Pacifismo y racionalismo"],
    books: ["Principia Mathematica", "Los problemas de la filosofía", "Historia de la filosofía occidental"]
  },
  {
    id: 134,
    name: "G. E. Moore",
    birthYear: 1873,
    deathYear: 1958,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_134.jpg",
    concepts: ["Fundador de la filosofía analítica", "Realismo del sentido común", "Paradoja del análisis"],
    books: ["Principia Ethica", "Defensa del sentido común", "Ensayos éticos"]
  },
  {
    id: 78,
    name: "Karl Jaspers",
    birthYear: 1883,
    deathYear: 1969,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_78.jpg",
    concepts: ["Situaciones límite", "Existencia y trascendencia", "Filosofía de la existencia"],
    books: ["Filosofía de la existencia", "Psicología de las concepciones del mundo", "La situación espiritual de nuestro tiempo"]
  },
  {
    id: 79,
    name: "José Ortega y Gasset",
    birthYear: 1883,
    deathYear: 1955,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_79.jpg",
    concepts: ["Yo soy yo y mi circunstancia", "Raciovitalismo", "La rebelión de las masas"],
    books: ["La rebelión de las masas", "Meditaciones del Quijote", "¿Qué es filosofía?"]
  },
  {
    id: 80,
    name: "Georg Lukács",
    birthYear: 1885,
    deathYear: 1971,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_80.jpg",
    concepts: ["Teoría del reflejo", "Reificación y conciencia de clase", "Realismo socialista"],
    books: ["Historia y conciencia de clase", "El alma y las formas", "La novela histórica"]
  },
  {
    id: 81,
    name: "Gabriel Marcel",
    birthYear: 1889,
    deathYear: 1973,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_81.gif",
    concepts: ["Existencialismo cristiano", "Ser y tener", "Misterio y problema"],
    books: ["Ser y tener", "Homo viator", "El misterio del ser"]
  },
  {
    id: 82,
    name: "Ludwig Wittgenstein",
    birthYear: 1889,
    deathYear: 1951,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_82.jpg",
    concepts: ["Dos fases: imagen vs. juegos de lenguaje", "Lo que no se puede decir", "Gramática filosófica"],
    books: ["Tractatus Logico-Philosophicus", "Investigaciones filosóficas", "Cuadernos azul y marrón"]
  },
  {
    id: 83,
    name: "Martin Heidegger",
    birthYear: 1889,
    deathYear: 1976,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_83.jpg",
    concepts: ["Ser y tiempo", "El Dasein o ser-ahí", "La técnica como modo de desvelamiento"],
    books: ["Ser y tiempo", "Carta sobre el humanismo", "El origen de la obra de arte"]
  },
  {
    id: 84,
    name: "Rudolf Carnap",
    birthYear: 1891,
    deathYear: 1970,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_84.jpg",
    concepts: ["Empirismo lógico del Círculo de Viena", "Eliminación de la metafísica", "Sintaxis lógica del lenguaje"],
    books: ["La construcción lógica del mundo", "La sintaxis lógica del lenguaje", "Fundamentos lógicos de la probabilidad"]
  },
  {
    id: 85,
    name: "Antonio Gramsci",
    birthYear: 1891,
    deathYear: 1937,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_85.jpg",
    concepts: ["Hegemonía cultural", "Intelectuales orgánicos", "Bloque histórico"],
    books: ["Cuadernos de la cárcel", "Cartas desde la cárcel", "Escritos políticos"]
  },
  {
    id: 86,
    name: "Walter Benjamin",
    birthYear: 1892,
    deathYear: 1940,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_86.jpg",
    concepts: ["Aura y reproducción técnica", "Materialismo histórico melancólico", "El ángel de la historia"],
    books: ["La obra de arte en la época de su reproductibilidad técnica", "Tesis sobre la filosofía de la historia", "El libro de los pasajes"]
  },
  {
    id: 87,
    name: "Max Horkheimer",
    birthYear: 1895,
    deathYear: 1973,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_87.jpg",
    concepts: ["Teoría crítica", "Razón instrumental vs. razón objetiva", "Autoridad y familia"],
    books: ["Teoría tradicional y teoría crítica", "Dialéctica de la Ilustración", "Crítica de la razón instrumental"]
  },
  {
    id: 88,
    name: "Herbert Marcuse",
    birthYear: 1898,
    deathYear: 1979,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_88.jpg",
    concepts: ["El hombre unidimensional", "Gran rechazo", "Sociedad represiva"],
    books: ["El hombre unidimensional", "Eros y civilización", "El final de la utopía"]
  },
  {
    id: 89,
    name: "Hans-Georg Gadamer",
    birthYear: 1900,
    deathYear: 2002,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_89.jpg",
    concepts: ["Hermenéutica filosófica", "Fusión de horizontes", "Verdad y método"],
    books: ["Verdad y método", "El problema de la conciencia histórica", "La actualidad de lo bello"]
  },
  {
    id: 90,
    name: "José Gaos",
    birthYear: 1900,
    deathYear: 1969,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_90.jpg",
    concepts: ["Filosofía del mexicano", "Tradición y traducción filosófica", "El pensamiento hispanoamericano"],
    books: ["El pensamiento hispanoamericano", "Sobre Ortega y Gasset", "De la filosofía"]
  },
  {
    id: 91,
    name: "Juan David García Bacca",
    birthYear: 1901,
    deathYear: 1992,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_91.jpg",
    concepts: ["Metafísica de la expresión", "Filosofía de la ciencia", "Traductor de clásicos"],
    books: ["Introducción a la filosofía de la ciencia", "Elementos de filosofía de las ciencias", "Antropología filosófica"]
  },
  {
    id: 92,
    name: "Karl Popper",
    birthYear: 1902,
    deathYear: 1994,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_92.jpg",
    concepts: ["Falsacionismo", "Sociedad abierta", "El problema de la demarcación"],
    books: ["La lógica de la investigación científica", "La sociedad abierta y sus enemigos", "Conjeturas y refutaciones"]
  },
  {
    id: 93,
    name: "Theodor Adorno",
    birthYear: 1903,
    deathYear: 1969,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_93.jpg",
    concepts: ["Dialéctica negativa", "Industria cultural", "Crítica de la razón instrumental"],
    books: ["Dialéctica de la Ilustración", "Dialéctica negativa", "Minima moralia"]
  },
  {
    id: 94,
    name: "María Zambrano",
    birthYear: 1904,
    deathYear: 1991,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_94.jpg",
    concepts: ["Razón poética", "La formación del hombre", "Filosofía del exilio"],
    books: ["Filosofía y poesía", "La agonía de Europa", "El hombre y lo divino"]
  },
  {
    id: 95,
    name: "Jean-Paul Sartre",
    birthYear: 1905,
    deathYear: 1980,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_95.jpg",
    concepts: ["La existencia precede a la esencia", "El ser y la nada", "Compromiso existencialista"],
    books: ["El ser y la nada", "La náusea", "El existencialismo es un humanismo"]
  },
  {
    id: 96,
    name: "Carl Gustav Hempel",
    birthYear: 1905,
    deathYear: 1997,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_96.jpg",
    concepts: ["Modelo nomológico-deductivo", "Paradoja del cuervo", "Explicación científica"],
    books: ["Aspectos de la explicación científica", "Fundamentos de la formación de conceptos", "Filosofía de la ciencia natural"]
  },
  {
    id: 97,
    name: "Emmanuel Levinas",
    birthYear: 1906,
    deathYear: 1995,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_97.jpg",
    concepts: ["Ética como primera filosofía", "El rostro del otro", "Alteridad y responsabilidad"],
    books: ["Totalidad e infinito", "De otro modo que ser", "Ética e infinito"]
  },
  {
    id: 98,
    name: "Hannah Arendt",
    birthYear: 1906,
    deathYear: 1975,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_98.jpg",
    concepts: ["La banalidad del mal", "Vita activa", "Condición humana"],
    books: ["La condición humana", "Eichmann en Jerusalén", "Los orígenes del totalitarismo"]
  },
  {
    id: 99,
    name: "Simone de Beauvoir",
    birthYear: 1908,
    deathYear: 1986,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_99.jpg",
    concepts: ["No se nace mujer, se llega a serlo", "El segundo sexo", "Existencialismo feminista"],
    books: ["El segundo sexo", "La invitada", "Memorias de una joven formal"]
  },
  {
    id: 135,
    name: "Simone Weil",
    birthYear: 1909,
    deathYear: 1943,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_135.jpg",
    concepts: ["La gravedad y la gracia", "Atención filosófica", "Mística y compromiso social"],
    books: ["La gravedad y la gracia", "La condición obrera", "Aguardando a Dios"]
  },
  {
    id: 100,
    name: "W. V. O. Quine",
    birthYear: 1908,
    deathYear: 2000,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_100.jpg",
    concepts: ["Indeterminación de la traducción", "Holismo semántico", "Naturalismo epistemológico"],
    books: ["Desde un punto de vista lógico", "Palabra y objeto", "La búsqueda de la verdad"]
  },
  {
    id: 101,
    name: "José Ferrater Mora",
    birthYear: 1912,
    deathYear: 1991,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_101.jpg",
    concepts: ["Integracionismo filosófico", "Diccionario de filosofía", "El ser y la muerte"],
    books: ["Diccionario de filosofía", "El ser y la muerte", "Las formas de la vida"]
  },
  {
    id: 102,
    name: "Albert Camus",
    birthYear: 1913,
    deathYear: 1960,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_102.jpg",
    concepts: ["El absurdo existencial", "El mito de Sísifo", "El hombre rebelde"],
    books: ["El extranjero", "El mito de Sísifo", "El hombre rebelde"]
  },
  {
    id: 103,
    name: "Paul Ricoeur",
    birthYear: 1913,
    deathYear: 2005,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_103.jpg",
    concepts: ["Hermenéutica del sí mismo", "Narratividad e identidad", "El sí mismo como otro"],
    books: ["El sí mismo como otro", "Tiempo y narración", "Freud: una interpretación de la cultura"]
  },
  {
    id: 104,
    name: "Louis Althusser",
    birthYear: 1918,
    deathYear: 1990,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_104.jpg",
    concepts: ["Marxismo estructuralista", "Aparatos ideológicos del Estado", "La revolución teórica de Marx"],
    books: ["La revolución teórica de Marx", "Ideología y aparatos ideológicos de Estado", "Para leer El Capital"]
  },
  {
    id: 136,
    name: "Elizabeth Anscombe",
    birthYear: 1919,
    deathYear: 2001,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_136.jpg",
    concepts: ["Intencionalidad", "Ética de la virtud moderna", "Crítica al consecuencialismo"],
    books: ["Intención", "La filosofía analítica moderna", "Ética de la virtud"]
  },
  {
    id: 105,
    name: "John Rawls",
    birthYear: 1921,
    deathYear: 2002,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_105.jpg",
    concepts: ["Teoría de la justicia", "Posición original y velo de ignorancia", "Justicia como equidad"],
    books: ["Teoría de la justicia", "El liberalismo político", "Justicia como equidad"]
  },
  {
    id: 106,
    name: "Karl-Otto Apel",
    birthYear: 1922,
    deathYear: 2017,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_106.jpg",
    concepts: ["Pragmática trascendental", "Ética del discurso", "Comunidad de comunicación"],
    books: ["La transformación de la filosofía", "Estudios éticos", "La arquitectónica de la razón"]
  },
  {
    id: 116,
    name: "Thomas Kuhn",
    birthYear: 1922,
    deathYear: 1996,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_116.jpg",
    concepts: ["Paradigma científico", "Revoluciones científicas", "Inconmensurabilidad"],
    books: ["La estructura de las revoluciones científicas", "La tensión esencial", "Segundos pensamientos sobre paradigmas"]
  },
  {
    id: 107,
    name: "Paul Feyerabend",
    birthYear: 1924,
    deathYear: 1994,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_107.jpg",
    concepts: ["Anarquismo epistemológico", "Contra el método", "Anything goes"],
    books: ["Contra el método", "Adiós a la razón", "La ciencia en una sociedad libre"]
  },
  {
    id: 108,
    name: "Gilles Deleuze",
    birthYear: 1925,
    deathYear: 1995,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_108.jpg",
    concepts: ["Rizoma", "Diferencia y repetición", "Filosofía de la inmanencia"],
    books: ["Mil mesetas", "Diferencia y repetición", "El Anti-Edipo"]
  },
  {
    id: 109,
    name: "Michel Foucault",
    birthYear: 1926,
    deathYear: 1984,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_109.jpg",
    concepts: ["Arqueología del saber", "Poder y saber", "Vigilar y castigar"],
    books: ["Las palabras y las cosas", "Vigilar y castigar", "Historia de la sexualidad"]
  },
  {
    id: 110,
    name: "Noam Chomsky",
    birthYear: 1928,
    deathYear: null,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_110.jpg",
    concepts: ["Gramática generativa", "Estructuras sintácticas", "Crítica al behaviorismo"],
    books: ["Estructuras sintácticas", "Aspectos de la teoría de la sintaxis", "El lenguaje y el entendimiento"]
  },
  {
    id: 111,
    name: "Jürgen Habermas",
    birthYear: 1929,
    deathYear: null,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_111.jpg",
    concepts: ["Teoría de la acción comunicativa", "Razón comunicativa", "Espacio público"],
    books: ["Teoría de la acción comunicativa", "Facticidad y validez", "Historia y crítica de la opinión pública"]
  },
  {
    id: 112,
    name: "Jacques Derrida",
    birthYear: 1930,
    deathYear: 2004,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_112.jpg",
    concepts: ["Deconstrucción", "Différance", "El fin de la metafísica"],
    books: ["De la gramatología", "La voz y el fenómeno", "La escritura y la diferencia"]
  },
  {
    id: 114,
    name: "Richard Rorty",
    birthYear: 1931,
    deathYear: 2007,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_115.jpg",
    concepts: ["Pragmatismo neopragmatista", "La filosofía y el espejo de la naturaleza", "Ironía liberal"],
    books: ["La filosofía y el espejo de la naturaleza", "Contingencia, ironía y solidaridad", "El logro de América"]
  },
  {
    id: 115,
    name: "Charles Taylor",
    birthYear: 1931,
    deathYear: null,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_113.jpg",
    concepts: ["Fuentes del yo", "El yo moderno", "Multiculturalismo"],
    books: ["Fuentes del yo", "La ética de la autenticidad", "El secularismo"]
  },
  {
    id: 121,
    name: "John Searle",
    birthYear: 1932,
    deathYear: null,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_114.jpg",
    concepts: ["Actos de habla", "El cuarto chino", "Intencionalidad"],
    books: ["Actos de habla", "Mentes, cerebros y ciencia", "El redescubrimiento de la mente"]
  },
  {
    id: 118,
    name: "Robert Nozick",
    birthYear: 1938,
    deathYear: 2002,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_119.jpg",
    concepts: ["Anarquía, Estado y utopía", "Estado mínimo", "Justicia de titularidad"],
    books: ["Anarquía, Estado y utopía", "Explicaciones filosóficas", "La vida examinada"]
  },
  {
    id: 124,
    name: "Jacques Rancière",
    birthYear: 1940,
    deathYear: null,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_118.jpg",
    concepts: ["El reparto de lo sensible", "Política de la estética", "El maestro ignorante"],
    books: ["El reparto de lo sensible", "El maestro ignorante", "Política de la literatura"]
  },
  {
    id: 119,
    name: "David Lewis",
    birthYear: 1941,
    deathYear: 2001,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_116.jpg",
    concepts: ["Realismo modal", "Mundos posibles", "Convención"],
    books: ["Convención", "El dilema del prisionero", "Sobre la pluralidad de mundos"]
  },
  {
    id: 120,
    name: "Daniel Dennett",
    birthYear: 1942,
    deathYear: 2024,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_117.jpg",
    concepts: ["Intencionalidad", "Consciencia explicada", "Darwinismo neural"],
    books: ["La explicación de la consciencia", "La attitud intencional", "La idea peligrosa de Darwin"]
  },
  {
    id: 117,
    name: "Martha Nussbaum",
    birthYear: 1947,
    deathYear: null,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_123.jpg",
    concepts: ["Capacidades humanas", "Justicia poética", "El cultivo de la humanidad"],
    books: ["Las mujeres y el desarrollo humano", "Crear capacidades", "El cultivo de la humanidad"]
  },
  {
    id: 122,
    name: "Peter Sloterdijk",
    birthYear: 1947,
    deathYear: null,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_122.jpg",
    concepts: ["Esferas", "El desprestigio de la razón", "Antropotécnica"],
    books: ["Esferas", "Crítica de la razón cínica", "Si Europa despierta"]
  },
  {
    id: 123,
    name: "Slavoj Žižek",
    birthYear: 1949,
    deathYear: null,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_121.jpg",
    concepts: ["El Sublime Objeto de la Ideología", "Lacan y Hegel", "Ideología hoy"],
    books: ["El sublime objeto de la ideología", "Mirando al sesgo", "Menos que nada"]
  },
  {
    id: 126,
    name: "Judith Butler",
    birthYear: 1956,
    deathYear: null,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_127.jpg",
    concepts: ["Género como actuación", "Teoría queer", "Cuerpos que importan"],
    books: ["El género en disputa", "Cuerpos que importan", "Marcos de guerra"]
  },
  {
    id: 125,
    name: "Byung-Chul Han",
    birthYear: 1959,
    deathYear: null,
    era: "contemporaneos",
    imageUrl: "/filosofos/filosofo_126.jpg",
    concepts: ["La sociedad del cansancio", "La sociedad de la transparencia", "La agonía del Eros"],
    books: ["La sociedad del cansancio", "La sociedad de la transparencia", "La agonía del Eros"]
  },
];
