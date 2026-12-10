import {BattleQuestion, ImaginationCategory, NewsArticle, SharedIdea} from '../types/game';

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'news-jwst-exoplanets',
    title: 'El telescopio espacial James Webb detecta moléculas de carbono en atmósferas de exoplanetas',
    date: '2025-04',
    source: 'NASA / Agencia Espacial Europea (Dato científico verificado)',
    category: 'Descubrimientos científicos',
    verificationType: 'verified',
    summary:
      'Mediante espectroscopía infrarroja, el telescopio James Webb analizó la luz de estrellas al atravesar atmósferas de exoplanetas lejanos, identificando vapor de agua, metano y dióxido de carbono para evaluar su química atmosférica.',
    linkUrl: 'https://science.nasa.gov/mission/webb/',
    challenge: {
      mainTopicQuestion: '¿De qué trata principalmente esta noticia científica verificada?',
      mainTopicOptions: [
        'Del análisis químico de atmósferas en planetas fuera del sistema solar mediante luz infrarroja',
        'De la construcción de hoteles turísticos en la superficie de Marte',
        'De la desactivación definitiva de todos los telescopios espaciales',
      ],
      mainTopicCorrectIndex: 0,
      mainTopicExplanation:
        'La espectroscopía infrarroja del telescopio James Webb permite identificar qué gases componen la atmósfera de exoplanetas sin viajar hasta ellos.',
      knowledgeQuestion: '¿Qué combinación de conocimientos hace posible este hallazgo?',
      knowledgeOptions: [
        'Óptica espacial, química molecular y análisis espectral de la luz',
        'Carpintería tradicional y geología submarina',
        'Pintura al óleo y acústica musical',
      ],
      knowledgeCorrectIndex: 0,
      knowledgeExplanation:
        'Cada molécula absorbe longitudes de onda específicas de la luz; combinar física óptica, astronomía y química revela la firma de cada gas.',
      impactPrompt:
        '¿Cómo crees que estudiar otros planetas ayuda a comprender mejor la atmósfera y el clima de la Tierra?',
    },
  },
  {
    id: 'news-solar-storage',
    title: 'La capacidad global de energía solar y almacenamiento en baterías supera nuevos hitos de crecimiento',
    date: '2025-09',
    source: 'Agencia Internacional de Energía (IEA · Resumen verificado)',
    category: 'Medioambiente',
    verificationType: 'verified',
    summary:
      'Informes energéticos internacionales documentan que la energía solar fotovoltaica lidera la nueva capacidad eléctrica instalada en el mundo, acompañada de baterías de gran escala que guardan electricidad para las horas sin sol.',
    linkUrl: 'https://www.iea.org/',
    challenge: {
      mainTopicQuestion: '¿Cuál es el avance central que reporta este informe?',
      mainTopicOptions: [
        'La expansión acelerada de energía solar combinada con baterías para estabilizar redes eléctricas limpias',
        'El regreso obligatorio a lámparas de kerosene en ciudades',
        'La prohibición mundial de los paneles fotovoltaicos',
      ],
      mainTopicCorrectIndex: 0,
      mainTopicExplanation:
        'El almacenamiento en baterías resuelve la intermitencia del sol y permite aprovechar energía renovable también durante la noche.',
      knowledgeQuestion: '¿Qué áreas tecnológicas impulsan esta transición energética?',
      knowledgeOptions: [
        'Materiales semiconductores, electroquímica de baterías y redes eléctricas inteligentes',
        'Imprenta mecánica y telégrafo de cables de cobre',
        'Excavación manual de carbón mineral',
      ],
      knowledgeCorrectIndex: 0,
      knowledgeExplanation:
        'La unión de celdas solares eficientes, almacenamiento electroquímico y software de gestión de red hace viable la descarbonización.',
      impactPrompt:
        'Imagina cómo cambiaría un centro SENA o una vereda colombiana si generara y almacenara su propia energía solar.',
    },
  },
  {
    id: 'news-fictional-water-drone',
    title: 'Escenario futuro: Drones bioinspirados siembran manglares y limpian microplásticos en estuarios',
    date: 'Escenario 2032',
    source: 'Simulación educativa IDEATRIX (Escenario ficticio de entrenamiento)',
    category: 'Inventos innovadores',
    verificationType: 'fictional',
    summary:
      'En este escenario ficticio de entrenamiento, aprendices de mecatrónica y gestión ambiental diseñan un dron anfibio ligero que detecta microplásticos flotantes con sensores ópticos y deposita cápsulas biodegradables con semillas de mangle.',
    challenge: {
      mainTopicQuestion: '¿Qué problema ambiental busca atender este escenario ficticio?',
      mainTopicOptions: [
        'La contaminación por microplásticos y la pérdida de ecosistemas de manglar',
        'El tráfico aéreo de aviones comerciales en Europa',
        'La falta de videojuegos en centros comerciales',
      ],
      mainTopicCorrectIndex: 0,
      mainTopicExplanation:
        'El escenario integra restauración ecológica de manglares con monitoreo y recolección de microplásticos.',
      knowledgeQuestion: '¿Qué saberes científicos y tecnológicos se combinan en esta propuesta?',
      knowledgeOptions: [
        'Biología marina, sensores ópticos, robótica autónoma y materiales biodegradables',
        'Astrología antigua y alquimia',
        'Soldadura pesada sin diseño previo',
      ],
      knowledgeCorrectIndex: 0,
      knowledgeExplanation:
        'Unir ecología (manglares) con mecatrónica y sensórica ambiental representa un ejemplo claro de innovación interdisciplinaria.',
      impactPrompt:
        'Si pudieras agregar una mejora a este dron en tu región, ¿qué función le añadirías y a quién beneficiaría?',
    },
  },
  {
    id: 'news-fictional-ai-agro',
    title: 'Escenario futuro: Red comunitaria de IA alerta heladas y plagas en huertas escolares con 48 horas de ventaja',
    date: 'Escenario 2030',
    source: 'Simulación educativa IDEATRIX (Escenario ficticio de entrenamiento)',
    category: 'Inteligencia artificial',
    verificationType: 'fictional',
    summary:
      'En este relato de simulación, pequeños agricultores y centros de formación conectan estaciones meteorológicas de bajo costo a un modelo de inteligencia artificial que envía alertas tempranas por voz en español y lenguas locales.',
    challenge: {
      mainTopicQuestion: '¿Qué función cumple la inteligencia artificial en este escenario?',
      mainTopicOptions: [
        'Analizar datos climáticos locales para anticipar riesgos agrícolas y enviar alertas comprensibles',
        'Reemplazar por completo el trabajo y conocimiento del campesino',
        'Controlar la lluvia mediante satélites láser',
      ],
      mainTopicCorrectIndex: 0,
      mainTopicExplanation:
        'La IA apoya la toma de decisiones analizando patrones climáticos locales y traduciendo los datos en alertas útiles.',
      knowledgeQuestion: '¿Por qué es importante incluir mensajes de voz y enfoque comunitario?',
      knowledgeOptions: [
        'Porque hace la tecnología accesible, inclusiva y fácil de usar en zonas rurales',
        'Porque consume más electricidad innecesariamente',
        'Porque evita medir variables reales del suelo',
      ],
      knowledgeCorrectIndex: 0,
      knowledgeExplanation:
        'La innovación tecnológica logra mayor impacto social cuando se adapta al idioma, contexto y conectividad real de las personas.',
      impactPrompt:
        '¿Qué otro problema rural o urbano podría prevenirse con alertas tempranas basadas en datos locales?',
    },
  },
];

export interface ImaginationChallengeConfig {
  id: ImaginationCategory;
  title: string;
  subtitle: string;
  fosterPrinciple: string;
  instructions: string;
  durationSeconds: number;
  prompts: string[];
}

export const IMAGINATION_CHALLENGES: ImaginationChallengeConfig[] = [
  {
    id: 'combine_words',
    title: 'Une dos palabras y crea un invento',
    subtitle: 'Combina conceptos que normalmente no van juntos para despertar ideas originales.',
    fosterPrinciple: 'Jack Foster enseña que una idea es simplemente una nueva combinación de elementos viejos.',
    instructions:
      'Gira o elige una pareja de palabras aparentemente opuestas, activa el temporizador y describe qué invento útil nace al fusionarlas.',
    durationSeconds: 120,
    prompts: [
      'Bicicleta + Purificador de agua',
      'Mochila escolar + Panel solar flexible',
      'Semáforo urbano + Sensor de calidad del aire',
      'Guante de taller + Traductor de señas',
      'Maceta doméstica + Alerta de humedad inteligente',
    ],
  },
  {
    id: 'disappear_object',
    title: '¿Qué pasaría si desapareciera un objeto cotidiano?',
    subtitle: 'Imagina alternativas creativas cuando desaparece algo que damos por sentado.',
    fosterPrinciple: 'Cuestionar lo obvio rompe la rutina mental y abre caminos hacia innovaciones disruptivas.',
    instructions:
      'Escoge un objeto cotidiano desaparecido, piensa qué necesidades quedarían sin cubrir y propón una solución diferente para resolverlas.',
    durationSeconds: 120,
    prompts: [
      'Desaparecen todos los refrigeradores del planeta',
      'Desaparecen las botellas plásticas desechables',
      'Desaparecen los semáforos de las intersecciones',
      'Desaparecen los cables eléctricos visibles',
    ],
  },
  {
    id: 'new_uses',
    title: 'Encuentra nuevos usos para objetos comunes',
    subtitle: 'Entrena la flexibilidad mental transformando residuos o herramientas cotidianas.',
    fosterPrinciple: 'Mirar un objeto conocido con ojos de aprendiz curioso revela decenas de funciones ocultas.',
    instructions:
      'Elige uno de los objetos comunes y propón al menos tres usos innovadores, sostenibles o técnicos distintos al uso original.',
    durationSeconds: 90,
    prompts: [
      'Una llanta usada de bicicleta',
      'Un tubo de PVC sobrante de obra',
      'Una botella de vidrio retornable',
      'Una caja de cartón resistente',
    ],
  },
  {
    id: 'lateral_solution',
    title: 'Soluciona un problema de una manera diferente',
    subtitle: 'Evita la respuesta obvia y replantea el problema desde otro ángulo.',
    fosterPrinciple: 'Si cambias la forma de preguntar un problema, cambias radicalmente las soluciones posibles.',
    instructions:
      'Lee el reto cotidiano y diseña una solución fuera de lo común que sea económica, práctica y amigable con las personas.',
    durationSeconds: 120,
    prompts: [
      'Reducir el ruido en un taller de aprendizaje sin aislar a los aprendices',
      'Motivar a toda una comunidad a separar correctamente los residuos orgánicos',
      'Mantener frescos los alimentos de una tienda rural sin conexión eléctrica constante',
    ],
  },
  {
    id: 'humanity_invention',
    title: 'Diseña un invento para ayudar a la humanidad',
    subtitle: 'Pon la ciencia, la investigación y la tecnología al servicio del bienestar común.',
    fosterPrinciple: 'Las ideas más poderosas nacen del deseo genuino de resolver una necesidad humana real.',
    instructions:
      'Selecciona una causa social o ambiental, ponle nombre a tu invento, explica cómo funciona y describe a quiénes ayudaría primero.',
    durationSeconds: 150,
    prompts: [
      'Acceso a aprendizaje práctico para jóvenes en zonas sin internet estable',
      'Detección temprana de incendios forestales en reservas naturales',
      'Asistencia accesible para adultos mayores que viven solos',
    ],
  },
];

export const INITIAL_SHARED_IDEAS: SharedIdea[] = [
  {
    id: 'idea-seed-1',
    authorName: 'Equipo BioSENA',
    mode: 'team',
    category: 'combine_words',
    promptTitle: 'Bicicleta + Purificador de agua',
    ideaTitle: 'HidroBici Rural',
    ideaDescription:
      'Una bicicleta estática o de transporte cuya dinamo alimenta un filtro de microfiltración y luz UV para purificar 20 litros de agua mientras se pedalea.',
    createdAt: '2026-02-18',
  },
  {
    id: 'idea-seed-2',
    authorName: 'Valentina Mora',
    mode: 'individual',
    category: 'new_uses',
    promptTitle: 'Un tubo de PVC sobrante de obra',
    ideaTitle: 'Torre Hidropónica Vertical',
    ideaDescription:
      'Perforar tubos sobrantes para crear cultivos verticales de aromáticas en patios pequeños con recirculación cerrada de agua.',
    createdAt: '2026-02-20',
  },
];

export const BATTLE_QUESTIONS: BattleQuestion[] = [
  {
    id: 'bq-1',
    area: 'Ciencia',
    question: '¿Qué instrumento científico permitió descubrir las células y los microorganismos?',
    options: ['El microscopio', 'El barómetro', 'La brújula', 'El altímetro'],
    correctIndex: 0,
    explanation: 'El microscopio amplía estructuras invisibles al ojo humano, revelando células, bacterias y tejidos.',
  },
  {
    id: 'bq-2',
    area: 'Ciencia',
    question: '¿Qué gas liberan las plantas durante la fotosíntesis?',
    options: ['Monóxido de carbono', 'Oxígeno', 'Helio', 'Nitrógeno líquido'],
    correctIndex: 1,
    explanation: 'Las plantas transforman agua, CO₂ y luz solar en glucosa y liberan oxígeno a la atmósfera.',
  },
  {
    id: 'bq-3',
    area: 'Ciencia',
    question: '¿Cuál es la unidad básica que forma toda la materia conocida?',
    options: ['El kilovatio', 'El átomo', 'El píxel', 'El voltio'],
    correctIndex: 1,
    explanation: 'Los átomos se enlazan entre sí para formar moléculas y todos los materiales sólidos, líquidos y gaseosos.',
  },
  {
    id: 'bq-4',
    area: 'Ciencia',
    question: 'Cuando un cubo de hielo pasa a agua líquida, ¿qué ocurre con sus moléculas?',
    options: [
      'Se destruyen y cambian de elemento químico',
      'Absorben calor y aumentan su movimiento rompiendo la red rígida',
      'Se vuelven más pesadas que el hierro',
      'Desaparecen en el aire',
    ],
    correctIndex: 1,
    explanation: 'Es un cambio de estado físico: la sustancia sigue siendo H₂O, pero gana energía térmica.',
  },
  {
    id: 'bq-5',
    area: 'Ciencia',
    question: '¿Por qué un experimento científico debe poder repetirse por otros investigadores?',
    options: [
      'Para gastar más reactivos de laboratorio',
      'Para verificar que los resultados son reales y reproducibles',
      'Porque es obligatorio hacerlo tres veces al año',
      'Para ocultar los errores de medición',
    ],
    correctIndex: 1,
    explanation: 'La reproducibilidad distingue la evidencia científica comprobable de una coincidencia.',
  },
  {
    id: 'bq-6',
    area: 'Investigación',
    question: '¿Cuál es el primer paso habitual al iniciar una investigación?',
    options: [
      'Redactar las conclusiones finales',
      'Observar el entorno e identificar una situación problema',
      'Comprar equipos costosos sin objetivo',
      'Publicar un titular llamativo',
    ],
    correctIndex: 1,
    explanation: 'Toda investigación parte de observar con atención y delimitar el problema que queremos comprender o resolver.',
  },
  {
    id: 'bq-7',
    area: 'Investigación',
    question: '¿Qué característica hace que una fuente de información sea confiable?',
    options: [
      'Tener muchos emojis y letras mayúsculas',
      'Contar con autoría clara, fecha, metodología y evidencia verificable',
      'Ser reenviada por al menos diez contactos',
      'Prometer resultados milagrosos sin datos',
    ],
    correctIndex: 1,
    explanation: 'La autoría, la evidencia empírica y la revisión técnica garantizan la calidad de una fuente.',
  },
  {
    id: 'bq-8',
    area: 'Investigación',
    question: '¿Qué etapa sigue inmediatamente después de recolectar datos en una investigación?',
    options: [
      'Olvidar la pregunta inicial',
      'Analizar e interpretar los resultados obtenidos',
      'Volver a inventar las respuestas',
      'Cerrar el cuaderno de campo',
    ],
    correctIndex: 1,
    explanation: 'Recolectar datos solo cobra sentido cuando se organizan, comparan y analizan para responder la pregunta.',
  },
  {
    id: 'bq-9',
    area: 'Investigación',
    question: '¿Cuál de estas preguntas está mejor formulada para investigar en un centro SENA?',
    options: [
      '¿Por qué el lunes es tan aburrido?',
      '¿Cómo influye la separación en la fuente en la reducción de residuos plásticos en el centro durante un trimestre?',
      '¿Quién tiene la culpa de todo?',
      '¿Es mejor el azul que el verde?',
    ],
    correctIndex: 1,
    explanation: 'Tiene variable clara, población definida, indicador medible y horizonte temporal.',
  },
  {
    id: 'bq-10',
    area: 'Investigación',
    question: '¿Para qué sirve triangular pistas o evidencias de distintas fuentes?',
    options: [
      'Para confirmar conclusiones con mayor certeza y evitar sesgos',
      'Para dibujar figuras geométricas en el informe',
      'Para hacer más largo el documento sin contenido',
      'Para eliminar los datos numéricos',
    ],
    correctIndex: 0,
    explanation: 'Cruzar mediciones, registros y observación directa fortalece la validez de una conclusión.',
  },
  {
    id: 'bq-11',
    area: 'Tecnología',
    question: '¿Qué tecnología permite fabricar piezas físicas capa por capa desde un modelo digital?',
    options: ['Impresión 3D', 'Telégrafo óptico', 'Radio AM', 'Prensa hidráulica manual'],
    correctIndex: 0,
    explanation: 'La manufactura aditiva (impresión 3D) acelera el prototipado rápido en ingeniería, salud y diseño.',
  },
  {
    id: 'bq-12',
    area: 'Tecnología',
    question: '¿Qué ventaja clave aporta el riego automatizado con sensores de humedad?',
    options: [
      'Inunda el terreno todos los días a la misma hora',
      'Suministra agua únicamente cuando el suelo la necesita, evitando desperdicio',
      'Elimina la necesidad de luz solar',
      'Convierte el agua dulce en salada',
    ],
    correctIndex: 1,
    explanation: 'Medir la humedad del suelo optimiza el recurso hídrico y mejora la salud del cultivo.',
  },
  {
    id: 'bq-13',
    area: 'Tecnología',
    question: '¿Cuál es el orden histórico correcto de estos avances tecnológicos?',
    options: [
      'Internet → Imprenta → Telégrafo',
      'Imprenta → Telégrafo → Internet',
      'Telégrafo → Imprenta → Internet',
      'Internet → Telégrafo → Imprenta',
    ],
    correctIndex: 1,
    explanation: 'La imprenta data del siglo XV, el telégrafo del siglo XIX e internet de finales del siglo XX.',
  },
  {
    id: 'bq-14',
    area: 'Tecnología',
    question: '¿Qué transforma un panel solar fotovoltaico en electricidad?',
    options: ['El viento marino', 'La radiación luminosa del Sol', 'El vapor subterráneo', 'Las ondas de radio'],
    correctIndex: 1,
    explanation: 'El efecto fotoeléctrico convierte fotones de luz solar en corriente eléctrica directa.',
  },
  {
    id: 'bq-15',
    area: 'Tecnología',
    question: '¿Qué principio resume mejor el propósito ético de la tecnología sostenible?',
    options: [
      'Crear dispositivos desechables cada seis meses',
      'Resolver necesidades humanas cuidando los recursos del planeta y las futuras generaciones',
      'Reemplazar por completo la interacción humana',
      'Consumir la mayor energía posible',
    ],
    correctIndex: 1,
    explanation: 'La innovación responsable busca eficiencia, inclusión social y sostenibilidad ambiental.',
  },
];

export interface CollaborativeCase {
  id: string;
  title: string;
  area: string;
  challenge: string;
  roles: {role: string; task: string}[];
  guidingQuestions: string[];
}

export const COLLABORATIVE_CASES: CollaborativeCase[] = [
  {
    id: 'collab-water',
    title: 'Reto Colaborativo: Taller Cero Desperdicio Hídrico',
    area: 'Ciencia + Investigación + Tecnología',
    challenge:
      'En su centro de formación se pierden cientos de litros semanales entre lavaderos, jardines y grifos sin control. En equipo diseñen una intervención completa.',
    roles: [
      {role: 'Científico/a', task: 'Explica el ciclo del agua y cómo medir caudal y evaporación.'},
      {role: 'Investigador/a', task: 'Define el problema, la pregunta de investigación y las fuentes de medición.'},
      {role: 'Tecnólogo/a', task: 'Propone sensores, aireadores o sistema de captación de lluvia.'},
      {role: 'Vocero/a', task: 'Redacta la propuesta final del equipo para presentarla al grupo.'},
    ],
    guidingQuestions: [
      '¿Qué dato medirían durante la primera semana?',
      '¿Qué tecnología accesible implementarían primero?',
      '¿Cómo involucrarían a otros aprendices SENA?',
    ],
  },
  {
    id: 'collab-energy',
    title: 'Reto Colaborativo: Punto de Carga Solar Comunitario',
    area: 'Tecnología + Sostenibilidad',
    challenge:
      'Una zona de descanso al aire libre necesita iluminación nocturna y puntos de carga para portátiles sin recargar la red eléctrica tradicional.',
    roles: [
      {role: 'Científico/a', task: 'Calcula horas de radiación solar y eficiencia energética.'},
      {role: 'Investigador/a', task: 'Encuesta necesidades reales de uso de los aprendices.'},
      {role: 'Tecnólogo/a', task: 'Selecciona paneles, baterías seguras y protecciones eléctricas.'},
      {role: 'Vocero/a', task: 'Sintetiza beneficios ambientales y presupuesto estimado.'},
    ],
    guidingQuestions: [
      '¿Dónde ubicarían los paneles para evitar sombras?',
      '¿Qué medidas de seguridad eléctrica incluirían?',
      '¿Cómo medirían el ahorro energético al mes?',
    ],
  },
];
