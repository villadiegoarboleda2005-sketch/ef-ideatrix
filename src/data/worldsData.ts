import {BadgeDefinition, LeaderboardEntry, MissionMeta, WorldId} from '../types/game';
import {GAME_IMAGES} from './assets';

export interface WorldConfig {
  id: WorldId;
  order: number;
  title: string;
  subtitle: string;
  crystalName: string;
  crystalId: 'blue' | 'purple' | 'yellow';
  crystalColorHex: string;
  accentTextClass: string;
  accentBgClass: string;
  accentBorderClass: string;
  image: string;
  objective: string;
  guardianGreeting: string;
  badgeId: string;
}

export const WORLDS: WorldConfig[] = [
  {
    id: 'science',
    order: 1,
    title: 'El Universo de la Ciencia',
    subtitle: 'Laboratorios orbitales, moléculas y experimentos vivos',
    crystalName: 'Cristal Azul de la Ciencia',
    crystalId: 'blue',
    crystalColorHex: '#38BDF8',
    accentTextClass: 'text-sky-400',
    accentBgClass: 'bg-sky-500',
    accentBorderClass: 'border-sky-500/40',
    image: GAME_IMAGES.worldScience,
    objective:
      'Comprender qué es la ciencia, sus características fundamentales y cómo explica los fenómenos de nuestra vida cotidiana.',
    guardianGreeting:
      'Bienvenido al Laboratorio Orbital. Observa, formula hipótesis y pon a prueba tus sentidos para reactivar el Cristal Azul.',
    badgeId: 'badge-science-explorer',
  },
  {
    id: 'research',
    order: 2,
    title: 'La Isla de la Investigación',
    subtitle: 'Bibliotecas flotantes, mapas antiguos y pistas ocultas',
    crystalName: 'Cristal Morado de la Investigación',
    crystalId: 'purple',
    crystalColorHex: '#A855F7',
    accentTextClass: 'text-purple-400',
    accentBgClass: 'bg-purple-500',
    accentBorderClass: 'border-purple-500/40',
    image: GAME_IMAGES.worldResearch,
    objective:
      'Dominar qué es investigar y aplicar paso a paso las etapas básicas del proceso investigativo para resolver problemas reales.',
    guardianGreeting:
      'Has llegado a la Isla de la Investigación. Aquí cada pregunta bien hecha abre una puerta y cada fuente confiable te acerca a la verdad.',
    badgeId: 'badge-research-master',
  },
  {
    id: 'technology',
    order: 3,
    title: 'La Ciudad del Futuro',
    subtitle: 'Energía limpia, movilidad inteligente e innovación social',
    crystalName: 'Cristal Amarillo de la Tecnología',
    crystalId: 'yellow',
    crystalColorHex: '#FBBF24',
    accentTextClass: 'text-amber-400',
    accentBgClass: 'bg-amber-500',
    accentBorderClass: 'border-amber-500/40',
    image: GAME_IMAGES.worldTechnology,
    objective:
      'Comprender qué es la tecnología, cómo evoluciona históricamente y cómo diseñar soluciones sostenibles que transformen la sociedad.',
    guardianGreeting:
      'Explora los distritos sostenibles de la Ciudad del Futuro. Descubre inventos clave, protege el planeta y diseña el mañana.',
    badgeId: 'badge-tech-architect',
  },
];

export const MISSIONS: MissionMeta[] = [
  // MUNDO 1: CIENCIA
  {
    id: 'science-1',
    worldId: 'science',
    order: 1,
    title: 'Descubre la Ciencia',
    subtitle: 'Encuentra los 5 instrumentos ocultos en el laboratorio y relaciónalos con su función',
    mechanicLabel: 'Exploración de escena',
    pointsReward: 150,
    coinsReward: 40,
    xpReward: 120,
    idexIntro:
      'Toca los cinco objetos científicos escondidos dentro del laboratorio orbital. Después conecta cada objeto con lo que permite estudiar.',
    idexFact:
      'Dato curioso: El primer microscopio compuesto surgió a finales del siglo XVI y abrió un mundo invisible de células y microorganismos.',
  },
  {
    id: 'science-2',
    worldId: 'science',
    order: 2,
    title: 'Detectives Científicos',
    subtitle: 'Analiza fenómenos cotidianos e identifica la explicación científica real',
    mechanicLabel: 'Casos cotidianos',
    pointsReward: 160,
    coinsReward: 45,
    xpReward: 130,
    idexIntro:
      'La ciencia no vive solo en laboratorios: está en la cocina, en la lluvia y dentro de tu cuerpo. Resuelve estos cuatro enigmas cotidianos.',
    idexFact:
      'Dato curioso: El arcoíris aparece cuando cada gota de lluvia actúa como un diminuto prisma que separa la luz blanca del Sol en colores.',
  },
  {
    id: 'science-3',
    worldId: 'science',
    order: 3,
    title: 'Experimento Secreto',
    subtitle: 'Combina reactivos seguros en el banco virtual, observa la reacción y responde',
    mechanicLabel: 'Laboratorio virtual',
    pointsReward: 180,
    coinsReward: 55,
    xpReward: 150,
    idexIntro:
      'Vamos a experimentar sin riesgos. Selecciona los ingredientes correctos en cada ensayo, observa qué sucede en el matraz y explica el fenómeno.',
    idexFact:
      'Dato curioso: Al mezclar vinagre y bicarbonato se libera dióxido de carbono (CO₂), el mismo gas responsable de las burbujas en bebidas gaseosas.',
  },
  {
    id: 'science-4',
    worldId: 'science',
    order: 4,
    title: 'Verdadero o Falso',
    subtitle: 'Distingue afirmaciones científicas reales de mitos populares',
    mechanicLabel: 'Desafío relámpago',
    pointsReward: 140,
    coinsReward: 40,
    xpReward: 110,
    idexIntro:
      'En ciencia toda afirmación necesita evidencia. Evalúa estas cinco declaraciones y descubre la explicación detrás de cada una.',
    idexFact:
      'Dato curioso: La ciencia es autocorrectiva: cuando aparecen nuevas pruebas más precisas, los modelos científicos se actualizan.',
  },

  // MUNDO 2: INVESTIGACIÓN
  {
    id: 'research-1',
    worldId: 'research',
    order: 1,
    title: 'Encuentra el Problema',
    subtitle: 'Diferencia la situación raíz investigable de síntomas o simples opiniones',
    mechanicLabel: 'Diagnóstico de campo',
    pointsReward: 150,
    coinsReward: 45,
    xpReward: 120,
    idexIntro:
      'Toda buena investigación nace de observar un problema concreto. Lee cada caso comunitario o del SENA y señala qué debe investigarse realmente.',
    idexFact:
      'Dato curioso: Definir mal un problema hace que se gaste tiempo resolviendo síntomas en lugar de causas.',
  },
  {
    id: 'research-2',
    worldId: 'research',
    order: 2,
    title: 'Construye la Pregunta',
    subtitle: 'Formula preguntas de investigación claras, medibles y enfocadas',
    mechanicLabel: 'Constructor lógico',
    pointsReward: 160,
    coinsReward: 45,
    xpReward: 130,
    idexIntro:
      'Una pregunta de investigación es la brújula del proyecto. Combina las piezas correctas o elige la formulación precisa para guiar el estudio.',
    idexFact:
      'Dato curioso: Las preguntas que empiezan con «¿Cómo influye...?» o «¿Qué factores determinan...?» facilitan medir variables reales.',
  },
  {
    id: 'research-3',
    worldId: 'research',
    order: 3,
    title: 'Busca las Pistas',
    subtitle: 'Evalúa fuentes de información para separar datos confiables de rumores',
    mechanicLabel: 'Filtro de confiabilidad',
    pointsReward: 170,
    coinsReward: 50,
    xpReward: 140,
    idexIntro:
      'No todo lo que circula en internet sirve para investigar. Clasifica cada fuente revisando si tiene autoría, evidencia y respaldo técnico.',
    idexFact:
      'Dato curioso: Verificar quién publica, cuándo se publicó y en qué datos se apoya reduce drásticamente errores en proyectos formativos.',
  },
  {
    id: 'research-4',
    worldId: 'research',
    order: 4,
    title: 'Organiza la Investigación',
    subtitle: 'Ordena las siete etapas fundamentales del proceso investigativo',
    mechanicLabel: 'Secuencia lógica',
    pointsReward: 180,
    coinsReward: 55,
    xpReward: 150,
    idexIntro:
      'Las piezas de la ruta investigativa quedaron mezcladas por la tormenta. Ordénalas desde la observación inicial hasta las conclusiones.',
    idexFact:
      'Dato curioso: Aunque el proceso sigue un orden lógico, en la práctica un investigador puede volver a buscar datos si descubre algo inesperado.',
  },
  {
    id: 'research-5',
    worldId: 'research',
    order: 5,
    title: 'Resuelve el Misterio',
    subtitle: 'Cruza cuatro pistas de campo para emitir una conclusión basada en evidencia',
    mechanicLabel: 'Caso deductivo',
    pointsReward: 200,
    coinsReward: 65,
    xpReward: 170,
    idexIntro:
      'En la granja experimental de la isla las plántulas se están marchitando. Inspecciona todas las tarjetas de evidencia y deduce la causa real.',
    idexFact:
      'Dato curioso: Triangular varias evidencias (suelo, agua, clima y hojas) evita conclusiones apresuradas.',
  },

  // MUNDO 3: TECNOLOGÍA
  {
    id: 'tech-1',
    worldId: 'technology',
    order: 1,
    title: 'Identifica el Invento',
    subtitle: 'Reconoce dispositivos innovadores y explica qué problema humano resuelven',
    mechanicLabel: 'Galería tecnológica',
    pointsReward: 150,
    coinsReward: 45,
    xpReward: 120,
    idexIntro:
      'Cada invento nace para ampliar nuestras capacidades o resolver una necesidad. Relaciona estos cinco desarrollos con su función principal.',
    idexFact:
      'Dato curioso: Tecnología no es solo electrónica: una polea, un sistema de riego o una vacuna también son creaciones tecnológicas.',
  },
  {
    id: 'tech-2',
    worldId: 'technology',
    order: 2,
    title: 'Del Pasado al Futuro',
    subtitle: 'Ordena cronológicamente los hitos que transformaron la historia tecnológica',
    mechanicLabel: 'Línea temporal',
    pointsReward: 170,
    coinsReward: 50,
    xpReward: 140,
    idexIntro:
      'Cada tecnología se apoya sobre los inventos anteriores. Ordena estas secuencias desde el avance más antiguo hasta el más reciente.',
    idexFact:
      'Dato curioso: La imprenta multiplicó el conocimiento escrito siglos antes de que el telégrafo y luego internet conectaran el planeta en segundos.',
  },
  {
    id: 'tech-3',
    worldId: 'technology',
    order: 3,
    title: 'Tecnología en la Vida Cotidiana',
    subtitle: 'Descubre cómo interactúan hardware, software y sensores en tareas diarias',
    mechanicLabel: 'Análisis cotidiano',
    pointsReward: 160,
    coinsReward: 45,
    xpReward: 130,
    idexIntro:
      'Observa estas situaciones diarias en el hogar, el transporte y la formación técnica, e identifica qué tecnología hace posible cada resultado.',
    idexFact:
      'Dato curioso: Un teléfono inteligente actual reúne decenas de sensores —acelerómetro, giroscopio, GPS y luz— trabajando juntos.',
  },
  {
    id: 'tech-4',
    worldId: 'technology',
    order: 4,
    title: 'Salva el Planeta',
    subtitle: 'Selecciona tecnologías limpias para llevar la sostenibilidad de la ciudad al 100%',
    mechanicLabel: 'Estrategia sostenible',
    pointsReward: 190,
    coinsReward: 60,
    xpReward: 160,
    idexIntro:
      'El equilibrio ambiental de la ciudad depende de tus decisiones. Activa únicamente las tecnologías que ahorran agua, energía y reducen emisiones.',
    idexFact:
      'Dato curioso: El riego automatizado con sensores de humedad puede reducir el consumo de agua agrícola entre un 30 % y un 50 %.',
  },
  {
    id: 'tech-5',
    worldId: 'technology',
    order: 5,
    title: 'Inventa el Futuro',
    subtitle: 'Diseña una solución tecnológica propia frente a un reto real de tu entorno',
    mechanicLabel: 'Taller de diseño',
    pointsReward: 210,
    coinsReward: 70,
    xpReward: 180,
    idexIntro:
      'Llegó tu turno como creador. Escoge un reto comunitario, combina bloques tecnológicos, ponle nombre a tu prototipo y explica su impacto.',
    idexFact:
      'Dato curioso: Muchos proyectos exitosos de aprendices SENA comenzaron como un boceto simple pensado para ayudar a su municipio.',
  },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'badge-science-explorer',
    title: 'Explorador Científico',
    kind: 'badge',
    description: 'Completaste las cuatro misiones de El Universo de la Ciencia y restauraste el Cristal Azul.',
    worldId: 'science',
  },
  {
    id: 'badge-research-master',
    title: 'Investigador de Élite',
    kind: 'badge',
    description: 'Superaste todas las misiones de La Isla de la Investigación y restauraste el Cristal Morado.',
    worldId: 'research',
  },
  {
    id: 'badge-tech-architect',
    title: 'Arquitecto del Futuro',
    kind: 'badge',
    description: 'Conquistaste La Ciudad del Futuro y restauraste el Cristal Amarillo.',
    worldId: 'technology',
  },
  {
    id: 'recognition-tri-crystal',
    title: 'Guardián de IDEATRIX',
    kind: 'recognition',
    description: 'Restauraste los tres cristales del conocimiento devolviendo el equilibrio al mundo.',
  },
  {
    id: 'medal-creativity',
    title: 'Medalla de Creatividad',
    kind: 'medal',
    description: 'Generaste y compartiste una propuesta original en el Laboratorio de la Imaginación.',
  },
  {
    id: 'recognition-analyst',
    title: 'Analista del Mañana',
    kind: 'recognition',
    description: 'Completaste los tres desafíos de lectura crítica en Noticias del Futuro.',
  },
  {
    id: 'medal-team-champion',
    title: 'Campeón del Conocimiento',
    kind: 'medal',
    description: 'Participaste y ganaste un encuentro en la Batalla del Conocimiento.',
  },
];

export const SAMPLE_LEADERBOARD: LeaderboardEntry[] = [
  {
    id: 'sample-1',
    name: 'Equipo BioTech 284',
    type: 'team',
    center: 'Centro de Biotecnología Industrial',
    points: 2140,
    crystals: 3,
    level: 5,
    isSample: true,
  },
  {
    id: 'sample-2',
    name: 'Camila Rincón',
    type: 'individual',
    center: 'Centro de Electricidad y Automatización',
    points: 1890,
    crystals: 3,
    level: 4,
    isSample: true,
  },
  {
    id: 'sample-3',
    name: 'Escuadrón InnovaLab',
    type: 'team',
    center: 'Centro de Diseño e Innovación Tecnológica',
    points: 1420,
    crystals: 2,
    level: 4,
    isSample: true,
  },
  {
    id: 'sample-4',
    name: 'Mateo Salcedo',
    type: 'individual',
    center: 'Centro Agroindustrial',
    points: 960,
    crystals: 1,
    level: 3,
    isSample: true,
  },
];

export function calculateLevelFromXp(xp: number): {level: number; currentXpInLevel: number; nextLevelXp: number} {
  const step = 300;
  const level = Math.floor(xp / step) + 1;
  const currentXpInLevel = xp % step;
  return {level, currentXpInLevel, nextLevelXp: step};
}
