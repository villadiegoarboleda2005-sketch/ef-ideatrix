// Interactive mission content for all 3 worlds

export interface LabHiddenObject {
  id: string;
  name: string;
  xPercent: number;
  yPercent: number;
  hint: string;
  concept: string;
  explanation: string;
  options: string[];
  correctOptionIndex: number;
}

export const SCIENCE_M1_OBJECTS: LabHiddenObject[] = [
  {
    id: 'microscopio',
    name: 'Microscopio',
    xPercent: 55,
    yPercent: 58,
    hint: 'Está sobre la mesa central del laboratorio junto al investigador.',
    concept: 'Observación de estructuras microscópicas',
    explanation:
      'El microscopio amplía objetos invisibles a simple vista, como células, bacterias y tejidos, permitiendo estudiar el mundo microscópico con rigor.',
    options: [
      'Amplía células y microorganismos invisibles al ojo humano',
      'Mide la distancia entre planetas lejanos',
      'Almacena energía eléctrica de paneles solares',
    ],
    correctOptionIndex: 0,
  },
  {
    id: 'adn',
    name: 'ADN',
    xPercent: 79,
    yPercent: 52,
    hint: 'Brilla en forma de doble hélice azul a la derecha.',
    concept: 'Información genética de los seres vivos',
    explanation:
      'El ADN (ácido desoxirribonucleico) guarda las instrucciones hereditarias que indican cómo se desarrolla y funciona cada organismo vivo.',
    options: [
      'Transporta combustible dentro de cohetes espaciales',
      'Contiene las instrucciones genéticas de los seres vivos',
      'Sirve para medir la temperatura de los océanos',
    ],
    correctOptionIndex: 1,
  },
  {
    id: 'telescopio',
    name: 'Telescopio',
    xPercent: 23,
    yPercent: 32,
    hint: 'Apunta hacia los planetas y anillos visibles tras la cúpula de cristal.',
    concept: 'Exploración del universo y cuerpos celestes',
    explanation:
      'El telescopio recoge luz y radiación del espacio para observar estrellas, planetas y galaxias, ampliando nuestra comprensión del cosmos.',
    options: [
      'Permite observar planetas, estrellas y galaxias distantes',
      'Mezcla sustancias químicas a alta presión',
      'Divide los átomos en partículas más pequeñas',
    ],
    correctOptionIndex: 0,
  },
  {
    id: 'atomo',
    name: 'Átomo y moléculas',
    xPercent: 14,
    yPercent: 64,
    hint: 'Flotan como estructuras conectadas en el espacio lateral del observatorio.',
    concept: 'Unidad básica de la materia',
    explanation:
      'Todo lo que nos rodea —el aire, el agua y nuestro cuerpo— está formado por átomos que se enlazan entre sí creando moléculas.',
    options: [
      'Es un dispositivo digital para programar robots',
      'Es la unidad fundamental que compone toda la materia',
      'Es un satélite natural que orbita la Tierra',
    ],
    correctOptionIndex: 1,
  },
  {
    id: 'probeta',
    name: 'Probeta',
    xPercent: 69,
    yPercent: 62,
    hint: 'Se encuentra en la estación de vidriería sobre el mesón junto a la hélice.',
    concept: 'Medición precisa de volúmenes líquidos',
    explanation:
      'La probeta graduada permite medir volúmenes exactos de líquidos durante experimentos químicos o biológicos para garantizar resultados reproducibles.',
    options: [
      'Mide con precisión el volumen de líquidos en ensayos',
      'Genera ondas de radio para comunicaciones',
      'Proyecta hologramas tridimensionales',
    ],
    correctOptionIndex: 0,
  },
];

export interface ScienceDetectiveCase {
  id: string;
  question: string;
  scenario: string;
  iconType: 'ice' | 'plant' | 'rainbow' | 'body';
  options: string[];
  correctIndex: number;
  explanation: string;
  hint: string;
}

export const SCIENCE_M2_CASES: ScienceDetectiveCase[] = [
  {
    id: 'case-ice',
    question: '¿Por qué se derrite el hielo cuando lo sacas del congelador?',
    scenario:
      'Dejas un cubo de hielo sobre la mesa de la cocina a temperatura ambiente y en pocos minutos se transforma en agua líquida.',
    iconType: 'ice',
    options: [
      'Porque absorbe energía térmica del ambiente y sus moléculas ganan movimiento',
      'Porque el aire destruye el agua y crea una sustancia diferente',
      'Porque el frío desaparece por efecto de la gravedad',
    ],
    correctIndex: 0,
    explanation:
      'La física térmica explica los cambios de estado: al absorber calor del entorno, las moléculas de agua vibran más rápido, rompen la estructura rígida del hielo y pasan a estado líquido.',
    hint: 'Piensa en la transferencia de calor entre el aire tibio y el hielo frío.',
  },
  {
    id: 'case-plant',
    question: '¿Cómo logran crecer las plantas si no comen alimentos sólidos como nosotros?',
    scenario:
      'Una plántula en el vivero del SENA recibe luz solar, agua en sus raíces y aire a través de sus hojas, aumentando de tamaño cada semana.',
    iconType: 'plant',
    options: [
      'Absorben tierra sólida entera por el tallo',
      'Transforman luz solar, agua y CO₂ en su propio alimento mediante la fotosíntesis',
      'Solo se inflan con el viento nocturno',
    ],
    correctIndex: 1,
    explanation:
      'Gracias a la biología y la química de la fotosíntesis, la clorofila en las hojas captura energía solar para convertir agua y dióxido de carbono en glucosa (energía) y oxígeno.',
    hint: 'Recuerda el proceso que ocurre en las hojas verdes cuando hay luz solar.',
  },
  {
    id: 'case-rainbow',
    question: '¿Por qué se forman los arcoíris después de llover cuando sale el sol?',
    scenario:
      'Al terminar una lluvia de tarde, miras en dirección opuesta al Sol y ves un arco luminoso multicolor en el cielo.',
    iconType: 'rainbow',
    options: [
      'Las nubes pintan el cielo con minerales disueltos',
      'La luz blanca del Sol se refracta, refleja y descompone en colores dentro de las gotas de lluvia',
      'El campo magnético terrestre emite luz de colores cuando llueve',
    ],
    correctIndex: 1,
    explanation:
      'La óptica explica este fenómeno: la luz blanca contiene todos los colores visibles; al entrar en millones de gotas de agua, cada longitud de onda se desvía en un ángulo distinto.',
    hint: 'Tiene que ver con cómo cambia de dirección la luz al atravesar gotas de agua.',
  },
  {
    id: 'case-body',
    question: '¿Cómo obtiene energía nuestro cuerpo cuando corremos o estudiamos?',
    scenario:
      'Al caminar rápido hacia tu taller, respiras más profundo y tu corazón late más aprisa.',
    iconType: 'body',
    options: [
      'Los músculos producen energía de la nada al moverse',
      'Los sistemas digestivo, respiratorio y circulatorio llevan nutrientes y oxígeno a las células',
      'Solo el cerebro almacena electricidad estática del aire',
    ],
    correctIndex: 1,
    explanation:
      'La fisiología muestra que nuestro cuerpo funciona en equipo: la digestión aporta glucosa, los pulmones captan oxígeno y la sangre los transporta hasta las células para producir energía útil.',
    hint: 'Fíjate en qué dos cosas aceleran al correr: respiración y latidos del corazón.',
  },
];

export interface VirtualExperiment {
  id: string;
  title: string;
  goal: string;
  reagents: {id: string; label: string; color: string}[];
  correctPair: [string, string];
  reactionTitle: string;
  reactionVisual: 'foam' | 'emulsion' | 'fermentation';
  reactionDescription: string;
  followUpQuestion: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const SCIENCE_M3_EXPERIMENTS: VirtualExperiment[] = [
  {
    id: 'exp-1',
    title: 'Ensayo 1: Efervescencia segura',
    goal: 'Combina un ácido doméstico y una base suave para generar gas CO₂ de forma controlada.',
    reagents: [
      {id: 'vinegar', label: 'Vinagre (ácido acético)', color: '#F59E0B'},
      {id: 'bicarbonate', label: 'Bicarbonato de sodio', color: '#E2E8F0'},
      {id: 'sand', label: 'Arena fina', color: '#94A3B8'},
      {id: 'sugar', label: 'Azúcar común', color: '#CBD5E1'},
    ],
    correctPair: ['vinegar', 'bicarbonate'],
    reactionTitle: 'Reacción ácido-base con liberación de CO₂',
    reactionVisual: 'foam',
    reactionDescription:
      'El matraz se llena de burbujas ascendentes: el ácido acético reacciona con el bicarbonato formando acetato de sodio, agua y gas dióxido de carbono.',
    followUpQuestion: '¿Qué demuestra este experimento sobre las reacciones químicas?',
    options: [
      'Que al combinarse dos sustancias específicas pueden transformarse en sustancias nuevas como un gas',
      'Que el vidrio del matraz produce burbujas por sí solo',
      'Que cualquier polvo mezclado con líquido siempre explota',
    ],
    correctAnswerIndex: 0,
    explanation:
      'En una reacción química los enlaces entre átomos se reorganizan para crear productos nuevos con propiedades distintas a las iniciales.',
  },
  {
    id: 'exp-2',
    title: 'Ensayo 2: El puente entre agua y grasa',
    goal: 'El agua y el aceite no se mezclan. Encuentra qué agente cotidiano logra unirlos en una emulsión.',
    reagents: [
      {id: 'water-oil', label: 'Agua + Aceite vegetal', color: '#38BDF8'},
      {id: 'soap', label: 'Jabón líquido', color: '#34D399'},
      {id: 'salt', label: 'Sal de mesa', color: '#F8FAFC'},
      {id: 'pebble', label: 'Grava limpia', color: '#64748B'},
    ],
    correctPair: ['water-oil', 'soap'],
    reactionTitle: 'Emulsión estable mediante tensioactivos',
    reactionVisual: 'emulsion',
    reactionDescription:
      'Al agitar suavemente, las gotas de aceite se rodean de moléculas de jabón y quedan suspendidas de manera uniforme en el agua.',
    followUpQuestion: '¿Por qué el jabón logra unir el agua y la grasa al lavar platos o manos?',
    options: [
      'Porque sus moléculas tienen un extremo afín al agua y otro afín a la grasa',
      'Porque vuelve el aceite más pesado que el hierro',
      'Porque congela el agua al instante',
    ],
    correctAnswerIndex: 0,
    explanation:
      'Esta propiedad química permite encapsular suciedad grasosa y arrastrarla con agua, principio esencial en higiene, alimentos y biotecnología.',
  },
  {
    id: 'exp-3',
    title: 'Ensayo 3: Energía biológica invisible',
    goal: 'Activa microorganismos benéficos (levadura) para producir gas en un bioensayo seguro.',
    reagents: [
      {id: 'yeast', label: 'Levadura + Agua tibia', color: '#A855F7'},
      {id: 'sugar-bio', label: 'Azúcar (glucosa)', color: '#FBBF24'},
      {id: 'stone', label: 'Piedra caliza', color: '#64748B'},
      {id: 'ice-cold', label: 'Hielo triturado', color: '#7DD3FC'},
    ],
    correctPair: ['yeast', 'sugar-bio'],
    reactionTitle: 'Fermentación biológica activa',
    reactionVisual: 'fermentation',
    reactionDescription:
      'El globo acoplado al cuello del matraz empieza a inflarse poco a poco: las levaduras consumen azúcar y liberan gas como resultado de su metabolismo.',
    followUpQuestion: '¿Por qué necesitamos levadura y azúcar para que el globo se infle?',
    options: [
      'Porque las levaduras son hongos vivos que metabolizan el azúcar y liberan CO₂',
      'Porque el agua tibia derrite el plástico del globo',
      'Porque el azúcar se evapora a temperatura ambiente',
    ],
    correctAnswerIndex: 0,
    explanation:
      'La fermentación es un proceso biológico real usado desde hace milenios para hacer pan y hoy clave en la biotecnología industrial.',
  },
];

export interface TrueFalseItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export const SCIENCE_M4_ITEMS: TrueFalseItem[] = [
  {
    id: 'tf-1',
    statement: 'La ciencia solo sirve para quienes trabajan con batas en laboratorios espaciales.',
    isTrue: false,
    explanation:
      'Falso. La ciencia está presente en la agricultura, la cocina, la medicina, la construcción y el cuidado ambiental de cualquier comunidad.',
  },
  {
    id: 'tf-2',
    statement: 'Un experimento científico bien diseñado busca que otros investigadores puedan repetirlo y comprobar sus resultados.',
    isTrue: true,
    explanation:
      'Verdadero. La reproducibilidad es una característica central de la ciencia: permite verificar resultados de manera objetiva.',
  },
  {
    id: 'tf-3',
    statement: 'Los rayos nunca caen dos veces en el mismo lugar.',
    isTrue: false,
    explanation:
      'Falso. Las descargas eléctricas siguen el camino de menor resistencia; edificios altos con pararrayos reciben múltiples impactos al año.',
  },
  {
    id: 'tf-4',
    statement: 'Las plantas liberan oxígeno durante la fotosíntesis, esencial para la respiración de muchos seres vivos.',
    isTrue: true,
    explanation:
      'Verdadero. Al producir su alimento usando luz solar, agua y CO₂, las plantas liberan oxígeno hacia la atmósfera.',
  },
  {
    id: 'tf-5',
    statement: 'Cuando una hipótesis científica no se cumple tras un experimento, el trabajo fue inútil.',
    isTrue: false,
    explanation:
      'Falso. Descartar una hipótesis equivocada aporta conocimiento valioso y acerca a los investigadores a la explicación correcta.',
  },
];

// ========================
// MUNDO 2: INVESTIGACIÓN
// ========================

export interface ProblemCase {
  id: string;
  context: string;
  clues: string[];
  question: string;
  options: {label: string; isCorrect: boolean; feedback: string}[];
}

export const RESEARCH_M1_CASES: ProblemCase[] = [
  {
    id: 'prob-water',
    context:
      'En una vereda cercana al centro de formación, varias familias reportan recibos costosos y cortes frecuentes en el servicio de agua durante las tardes.',
    clues: [
      'Llaves de lavaderos públicos goteando todo el día.',
      'Tuberías antiguas con humedad constante en el patio comunal.',
      'No existe medición por sectores ni hábitos claros de reutilización.',
    ],
    question: '¿Cuál es el problema real que debe investigarse?',
    options: [
      {
        label: 'La gente se queja demasiado en las reuniones comunales.',
        isCorrect: false,
        feedback: 'Esa es una opinión subjetiva, no un problema técnico o social investigable.',
      },
      {
        label: 'El alto desperdicio y pérdida de agua potable por fugas y ausencia de prácticas de ahorro en la comunidad.',
        isCorrect: true,
        feedback:
          'Correcto. Es concreto, observable, afecta a la comunidad y permite recolectar datos para proponer soluciones reales.',
      },
      {
        label: 'El color de las tuberías es muy feo.',
        isCorrect: false,
        feedback: 'El aspecto estético no explica los cortes ni las pérdidas de agua.',
      },
    ],
  },
  {
    id: 'prob-food',
    context:
      'En la cafetería de un centro SENA, al final de la jornada se desecha casi el 25 % de los alimentos preparados en el almuerzo.',
    clues: [
      'Las porciones servidas son iguales para todos sin opción de elegir tamaño.',
      'Algunos días asisten menos aprendices por salidas de campo sin aviso previo.',
    ],
    question: '¿Qué problema central orienta mejor una investigación?',
    options: [
      {
        label: 'Las causas del desperdicio de alimentos entre la planeación de porciones y la asistencia diaria.',
        isCorrect: true,
        feedback:
          'Excelente. Identifica variables claras (planeación, tamaño de porción y asistencia) que se pueden medir y mejorar.',
      },
      {
        label: 'Cambiar el color de las bandejas del comedor.',
        isCorrect: false,
        feedback: 'No ataca la causa del desperdicio de comida.',
      },
      {
        label: 'Cerrar la cafetería todos los viernes.',
        isCorrect: false,
        feedback: 'Es una medida drástica sin haber investigado las causas reales.',
      },
    ],
  },
];

export interface QuestionBuilderRound {
  id: string;
  problemTitle: string;
  instruction: string;
  slots: {
    starter: string[];
    variable: string[];
    context: string[];
  };
  correctCombo: [string, string, string];
  explanation: string;
}

export const RESEARCH_M2_ROUNDS: QuestionBuilderRound[] = [
  {
    id: 'qb-1',
    problemTitle: 'Problema: Desperdicio de agua en lavaderos y baños del centro formativo',
    instruction: 'Arma la pregunta de investigación más precisa, medible y útil eligiendo una pieza de cada columna.',
    slots: {
      starter: ['¿Cómo influye', '¿Por qué es malo', '¿Quién tiene la culpa de'],
      variable: [
        'la instalación de aireadores y campañas de uso responsable',
        'el mal humor de los usuarios',
        'el color del tanque',
      ],
      context: [
        'en la reducción del consumo mensual de agua en el centro SENA?',
        'en la opinión de mis amigos?',
        'en cualquier lugar del universo?',
      ],
    },
    correctCombo: [
      '¿Cómo influye',
      'la instalación de aireadores y campañas de uso responsable',
      'en la reducción del consumo mensual de agua en el centro SENA?',
    ],
    explanation:
      'Una pregunta de investigación sólida evita juicios personales, define una acción o variable concreta y delimita dónde y qué se medirá.',
  },
  {
    id: 'qb-2',
    problemTitle: 'Problema: Bajo rendimiento en lectura técnica de planos en primer trimestre',
    instruction: 'Selecciona los tres bloques que construyen una pregunta investigable y objetiva.',
    slots: {
      starter: ['¿Qué efecto tiene', '¿Será imposible entender', '¿Por qué nadie lee'],
      variable: [
        'el uso de modelos 3D interactivos durante las prácticas',
        'la mala suerte del lunes',
        'el tamaño del salón',
      ],
      context: [
        'en la comprensión de planos técnicos de los aprendices?',
        'en todas las carreras del país sin excepción?',
        'cuando llueve?',
      ],
    },
    correctCombo: [
      '¿Qué efecto tiene',
      'el uso de modelos 3D interactivos durante las prácticas',
      'en la comprensión de planos técnicos de los aprendices?',
    ],
    explanation:
      'Delimitar la población (aprendices), la estrategia (modelos 3D) y el resultado esperado (comprensión de planos) vuelve viable la investigación.',
  },
];

export interface SourceEvaluationItem {
  id: string;
  title: string;
  sourceAuthor: string;
  excerpt: string;
  isReliable: boolean;
  reason: string;
}

export const RESEARCH_M3_SOURCES: SourceEvaluationItem[] = [
  {
    id: 'src-1',
    title: 'Informe hídrico nacional 2025 — IDEAM',
    sourceAuthor: 'Instituto de Hidrología, Meteorología y Estudios Ambientales (IDEAM)',
    excerpt: 'Mediciones de caudales, precipitación y consumo doméstico con metodología técnica verificable.',
    isReliable: true,
    reason: 'Proviene de una entidad técnica oficial, con fecha clara y datos medidos con metodología transparente.',
  },
  {
    id: 'src-2',
    title: '¡INCREÍBLE! Bebe agua con sal y nunca volverás a enfermarte',
    sourceAuthor: 'Cadena viral anónima reenviada por mensajería',
    excerpt: 'Sin autor, sin estudios clínicos y promete curas milagrosas inmediatas.',
    isReliable: false,
    reason: 'No cita autores ni evidencia científica, usa lenguaje sensacionalista y hace promesas absolutas sin respaldo.',
  },
  {
    id: 'src-3',
    title: 'Artículo revisado por pares sobre bioplásticos de almidón de yuca',
    sourceAuthor: 'Revista Colombiana de Biotecnología · Universidad Nacional',
    excerpt: 'Describe materiales, ensayos de resistencia mecánica, tablas comparativas y referencias bibliográficas.',
    isReliable: true,
    reason: 'Publicación académica revisada por especialistas, con autores identificables, metodología y referencias comprobables.',
  },
  {
    id: 'src-4',
    title: 'Blog personal «TodoSecreto24»: Los paneles solares roban la luz del sol a las plantas',
    sourceAuthor: 'Usuario desconocido sin perfil profesional',
    excerpt: 'Afirmación sin mediciones ni citas que confunde la radiación solar disponible con energía retenida.',
    isReliable: false,
    reason: 'Carece de sustento científico, autoría verificable y presenta afirmaciones falsas sin pruebas.',
  },
  {
    id: 'src-5',
    title: 'Manual técnico de buenas prácticas de laboratorio SENA',
    sourceAuthor: 'Red de Conocimiento Ambiental y Biotecnología · SENA',
    excerpt: 'Guía institucional actualizada con protocolos de seguridad, calibración y manejo de residuos.',
    isReliable: true,
    reason: 'Fuente institucional especializada, con autoría clara y propósitos formativos y técnicos verificados.',
  },
];

export const RESEARCH_M4_STAGES = [
  {id: 'st-1', label: 'Observación', detail: 'Notar con atención un fenómeno o situación del entorno.'},
  {id: 'st-2', label: 'Identificación del problema', detail: 'Delimitar con claridad qué situación requiere solución o respuesta.'},
  {id: 'st-3', label: 'Formulación de preguntas', detail: 'Escribir preguntas precisas y medibles que guíen el estudio.'},
  {id: 'st-4', label: 'Búsqueda de información', detail: 'Consultar fuentes confiables y antecedentes del tema.'},
  {id: 'st-5', label: 'Recolección de datos', detail: 'Aplicar encuestas, mediciones, entrevistas o ensayos.'},
  {id: 'st-6', label: 'Análisis de resultados', detail: 'Organizar gráficos, comparar cifras e interpretar hallazgos.'},
  {id: 'st-7', label: 'Conclusiones', detail: 'Responder la pregunta inicial usando evidencia y proponer mejoras.'},
];

export const RESEARCH_M5_MYSTERY = {
  title: 'El misterio de las plántulas marchitas en la granja experimental',
  scenario:
    'En el invernadero sur de la isla, las hileras de tomate comenzaron a amarillear y marchitarse hace cinco días, mientras el invernadero norte sigue sano.',
  clues: [
    {
      id: 'clue-1',
      title: 'Pista 1 · Registro de clima',
      detail: 'La temperatura y horas de luz fueron idénticas en ambos invernaderos (22 °C promedio).',
    },
    {
      id: 'clue-2',
      title: 'Pista 2 · Muestra de hojas',
      detail: 'No se encontraron insectos, hongos ni manchas por plagas bajo el microscopio.',
    },
    {
      id: 'clue-3',
      title: 'Pista 3 · Sensor de suelo y pH',
      detail: 'El suelo del invernadero sur marca pH 4.1 (muy ácido) y exceso de sales tras el último abonado.',
    },
    {
      id: 'clue-4',
      title: 'Pista 4 · Bitácora de riego',
      detail: 'Por error se aplicó triple dosis de fertilizante químico al tanque que alimenta únicamente al invernadero sur.',
    },
  ],
  question: 'Con base en las cuatro pistas, ¿cuál es la conclusión investigativa correcta?',
  options: [
    {
      label: 'Falta luz solar en toda la isla durante esta semana.',
      isCorrect: false,
      feedback: 'La Pista 1 muestra que ambos invernaderos recibieron la misma luz y temperatura.',
    },
    {
      label: 'Una plaga invisible de insectos atacó las hojas del invernadero sur.',
      isCorrect: false,
      feedback: 'La Pista 2 descarta plagas u hongos tras la revisión microscópica.',
    },
    {
      label: 'La sobredosis de fertilizante acidificó el suelo (pH 4.1) y generó estrés salino en el invernadero sur.',
      isCorrect: true,
      feedback:
        'Conclusión impecable. Combina la Pista 3 (pH ácido y sales) con la Pista 4 (triple dosis exclusiva en el tanque sur), explicando por qué el norte sigue sano.',
    },
  ],
};

// ========================
// MUNDO 3: TECNOLOGÍA
// ========================

export interface InventionCard {
  id: string;
  name: string;
  era: string;
  visualKey: 'solar' | 'printer3d' | 'robotarm' | 'iot' | 'turbine';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const TECH_M1_INVENTIONS: InventionCard[] = [
  {
    id: 'inv-solar',
    name: 'Panel Fotovoltaico',
    era: 'Energía limpia',
    visualKey: 'solar',
    question: '¿Cuál es la función principal de un panel solar fotovoltaico?',
    options: [
      'Convertir directamente la radiación solar en energía eléctrica',
      'Purificar agua salada mediante imanes',
      'Transmitir señales de televisión satelital',
    ],
    correctIndex: 0,
    explanation:
      'Las celdas fotovoltaicas aprovechan el efecto fotoeléctrico en materiales semiconductores como el silicio para generar electricidad sin combustibles fósiles.',
  },
  {
    id: 'inv-3d',
    name: 'Impresora 3D',
    era: 'Manufactura aditiva',
    visualKey: 'printer3d',
    question: '¿Cómo fabrica piezas físicas una impresora 3D?',
    options: [
      'Tallando bloques gigantes de mármol con dinamita',
      'Depositando material capa por capa a partir de un diseño digital',
      'Fotocopiando objetos sobre papel térmico',
    ],
    correctIndex: 1,
    explanation:
      'La manufactura aditiva permite crear prototipos médicos, repuestos y piezas personalizadas con mínimo desperdicio de material.',
  },
  {
    id: 'inv-robot',
    name: 'Brazo Robótico Colaborativo',
    era: 'Automatización industrial',
    visualKey: 'robotarm',
    question: '¿Para qué se emplean brazos robóticos colaborativos (cobots) en talleres e industrias?',
    options: [
      'Para reemplazar por completo la creatividad humana',
      'Para asistir a personas en tareas repetitivas, peligrosas o de alta precisión',
      'Para generar viento artificial en cultivos',
    ],
    correctIndex: 1,
    explanation:
      'Los cobots integran sensores de fuerza para trabajar junto a técnicos y operarios con seguridad y precisión milimétrica.',
  },
  {
    id: 'inv-iot',
    name: 'Sensor IoT Agrícola',
    era: 'Internet de las Cosas',
    visualKey: 'iot',
    question: '¿Qué aporta un sensor conectado a internet (IoT) en un cultivo?',
    options: [
      'Mide humedad, temperatura o nutrientes en tiempo real para decidir cuándo regar',
      'Cambia el sabor de las frutas mediante ondas Wi-Fi',
      'Sustituye la fotosíntesis de las plantas',
    ],
    correctIndex: 0,
    explanation:
      'La agricultura de precisión usa datos en tiempo real para evitar desperdicio de agua y fertilizantes.',
  },
  {
    id: 'inv-turbine',
    name: 'Aerogenerador Eólico',
    era: 'Energía renovable',
    visualKey: 'turbine',
    question: '¿Cómo produce electricidad una turbina eólica moderna?',
    options: [
      'Almacena rayos de tormenta en sus aspas',
      'Transforma la energía cinética del viento en rotación mecánica y luego en electricidad',
      'Quema hidrógeno líquido dentro de la torre',
    ],
    correctIndex: 1,
    explanation:
      'El movimiento de las aspas acciona un generador eléctrico, aprovechando una fuente renovable abundante en zonas costeras y ventosas.',
  },
];

export interface TimelineRound {
  id: string;
  theme: string;
  correctOrder: {id: string; label: string; period: string; note: string}[];
}

export const TECH_M2_TIMELINES: TimelineRound[] = [
  {
    id: 'tl-comm',
    theme: 'Evolución de las comunicaciones humanas',
    correctOrder: [
      {id: 'c1', label: 'Imprenta de tipos móviles', period: 'Siglo XV', note: 'Permitió reproducir libros y conocimiento a gran escala.'},
      {id: 'c2', label: 'Telégrafo eléctrico', period: 'Siglo XIX', note: 'Llevó mensajes a distancia casi instantáneamente mediante pulsos.'},
      {id: 'c3', label: 'Internet y la Web', period: 'Finales del siglo XX', note: 'Interconectó redes globales para compartir datos multimedia.'},
      {id: 'c4', label: 'Inteligencia artificial generativa y redes 5G', period: 'Siglo XXI', note: 'Procesamiento masivo en tiempo real y asistencia inteligente.'},
    ],
  },
  {
    id: 'tl-mobility',
    theme: 'Evolución del transporte y la energía',
    correctOrder: [
      {id: 'm1', label: 'Rueda de madera y eje', period: 'Antigüedad', note: 'Redujo la fricción para transportar cargas pesadas.'},
      {id: 'm2', label: 'Locomotora a vapor', period: 'Revolución Industrial', note: 'Transformó energía térmica en movimiento continuo.'},
      {id: 'm3', label: 'Automóvil eléctrico moderno', period: 'Siglo XXI', note: 'Sustituye combustión por baterías recargables eficientes.'},
      {id: 'm4', label: 'Tren de levitación magnética (Maglev)', period: 'Alta velocidad actual', note: 'Elimina el rozamiento sobre rieles mediante campos magnéticos.'},
    ],
  },
];

export interface DailyTechCase {
  id: string;
  situation: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const TECH_M3_CASES: DailyTechCase[] = [
  {
    id: 'dt-1',
    situation: 'Al subir al sistema de transporte masivo de tu ciudad, acercas tu tarjeta al lector y la barrera se abre en menos de un segundo.',
    question: '¿Qué combinación tecnológica interviene en esa acción cotidiana?',
    options: [
      'Chip RFID/NFC sin contacto + software de validación de saldo en red',
      'Imanes permanentes de nevera sin ningún circuito',
      'Lectura óptica de huellas de zapatos',
    ],
    correctIndex: 0,
    explanation:
      'La tecnología NFC/RFID intercambia datos cifrados por proximidad y se conecta con bases de datos para debitar el pasaje al instante.',
  },
  {
    id: 'dt-2',
    situation: 'En una clínica rural, un médico general comparte una radiografía digital con un especialista a 400 kilómetros en cuestión de minutos.',
    question: '¿Qué impacto directo refleja la telemedicina?',
    options: [
      'Reduce barreras geográficas y agiliza diagnósticos oportunos para comunidades apartadas',
      'Reemplaza la necesidad de hospitales y médicos',
      'Solo sirve para enviar fotografías decorativas',
    ],
    correctIndex: 0,
    explanation:
      'Las redes digitales y la imagenología médica democratizan el acceso a diagnósticos especializados.',
  },
  {
    id: 'dt-3',
    situation: 'En un taller del SENA practicas soldadura o cableado eléctrico en un simulador antes de usar equipos reales de alta potencia.',
    question: '¿Por qué es valiosa la simulación tecnológica en la formación?',
    options: [
      'Permite entrenar habilidades de forma segura, medir errores y ahorrar insumos antes de pasar al taller real',
      'Evita que los aprendices necesiten aprender teoría',
      'Consume más materiales que las prácticas destructivas',
    ],
    correctIndex: 0,
    explanation:
      'Los simuladores reducen riesgos de accidentes y multiplican las horas de práctica sin desperdiciar materiales.',
  },
];

export interface GreenTechOption {
  id: string;
  name: string;
  description: string;
  isSustainable: boolean;
  impactDelta: number;
  feedback: string;
}

export const TECH_M4_GREEN_OPTIONS: GreenTechOption[] = [
  {
    id: 'gt-solar',
    name: 'Paneles solares en techos públicos',
    description: 'Generan electricidad limpia para escuelas, talleres y alumbrado urbano.',
    isSustainable: true,
    impactDelta: 20,
    feedback: 'Aporta energía renovable limpia reduciendo emisiones de carbono.',
  },
  {
    id: 'gt-coal',
    name: 'Planta generadora de carbón sin filtros',
    description: 'Produce energía rápida quemando combustibles fósiles altamente contaminantes.',
    isSustainable: false,
    impactDelta: -15,
    feedback: 'Aumenta los gases de efecto invernadero y la contaminación del aire urbano.',
  },
  {
    id: 'gt-ev',
    name: 'Flota de vehículos y buses eléctricos',
    description: 'Movilidad silenciosa con cero emisiones directas en las avenidas.',
    isSustainable: true,
    impactDelta: 20,
    feedback: 'Mejora la calidad del aire y reduce el ruido en la ciudad.',
  },
  {
    id: 'gt-recycle',
    name: 'Sistemas de reciclaje inteligente',
    description: 'Clasifican envases, metales y orgánicos mediante sensores ópticos para economía circular.',
    isSustainable: true,
    impactDelta: 20,
    feedback: 'Recupera materias primas valiosas y disminuye los rellenos sanitarios.',
  },
  {
    id: 'gt-irrigation',
    name: 'Riego automatizado por goteo',
    description: 'Entrega la cantidad exacta de agua en la raíz de parques y huertas urbanas.',
    isSustainable: true,
    impactDelta: 20,
    feedback: 'Evita evaporación innecesaria y cuida los recursos hídricos.',
  },
  {
    id: 'gt-plastic',
    name: 'Empaques desechables de un solo uso sin retorno',
    description: 'Aumentan el volumen diario de residuos plásticos no reciclables.',
    isSustainable: false,
    impactDelta: -15,
    feedback: 'Contamina ríos y suelos durante décadas sin generar valor circular.',
  },
  {
    id: 'gt-sensors',
    name: 'Sensores inteligentes para ahorrar agua',
    description: 'Detectan fugas en tiempo real y cierran válvulas automáticamente ante anomalías.',
    isSustainable: true,
    impactDelta: 20,
    feedback: 'Previene pérdidas ocultas en redes hidráulicas de edificios y comunidades.',
  },
];

export const TECH_M5_PROBLEMS = [
  {
    id: 'p-water',
    title: 'Acceso a agua segura en zonas rurales',
    context: 'Comunidades con fuentes hídricas turbias que requieren monitoreo y filtración económica.',
  },
  {
    id: 'p-waste',
    title: 'Gestión inteligente de residuos en el SENA',
    context: 'Separación y aprovechamiento real de plásticos, orgánicos y residuos electrónicos.',
  },
  {
    id: 'p-energy',
    title: 'Energía limpia para aulas o fincas alejadas',
    context: 'Suministro estable para equipos de estudio y bombeo agrícola sin depender de combustibles.',
  },
  {
    id: 'p-mobility',
    title: 'Movilidad segura para ciclistas y peatones',
    context: 'Reducción de accidentes nocturnos y rutas eficientes en ciudades congestionadas.',
  },
];

export const TECH_M5_BLOCKS = [
  {id: 'blk-sensors', label: 'Sensores ambientales IoT'},
  {id: 'blk-solar', label: 'Energía solar portátil'},
  {id: 'blk-ai', label: 'Analítica con Inteligencia Artificial'},
  {id: 'blk-app', label: 'Aplicación móvil comunitaria'},
  {id: 'blk-bio', label: 'Materiales biodegradables'},
  {id: 'blk-robot', label: 'Mecanismo robótico automatizado'},
];
