/**
 * Single source of truth for the content of the site.
 * Edit this file to update personal details, projects, skills or education.
 */
import type { Education, FeaturedProject, HeroBlock, Localized, Profile, Repository, SkillGroup } from './types';

const GITHUB = 'https://github.com/SamuelMegollaExposito';

export const profile: Profile = {
  name: 'Samuel Megolla Expósito',
  role: {
    en: 'Final-year Computer Engineering Student at ULL',
    es: 'Estudiante de último curso de Ingeniería Informática en la ULL',
  },
  location: {
    en: 'San Cristóbal de La Laguna, Spain',
    es: 'San Cristóbal de La Laguna, España',
  },
  bio: {
    en: 'I love programming. I build web applications from start to finish, and I enjoy trying out different technologies to learn how they work. These days I mostly write TypeScript.',
    es: 'Me encanta programar. Hago aplicaciones y webs de principio a fin, y me gusta trastear con distintas tecnologías para aprender cómo funcionan. Ahora mismo escribo sobre todo TypeScript.',
  },
  availability: {
    en: 'Open to junior developer roles',
    es: 'Disponible para puestos de desarrollo junior',
  },
  email: 'megollaexposito@gmail.com',
  githubUrl: GITHUB,
  linkedinUrl: 'https://www.linkedin.com/in/samuel-megolla-973818455/',
  cvPath: 'cv.pdf',
};

/** Blocks of the interactive pile at the top of the page. About a dozen fit well. */
export const heroBlocks: HeroBlock[] = [
  { label: 'TypeScript', size: 'lg', tone: 'accent' },
  { label: 'React', size: 'lg', tone: 'ink' },
  { label: 'PostgreSQL', size: 'lg', tone: 'soft' },
  { label: 'C++', size: 'lg', tone: 'ink' },
  { label: 'Docker', size: 'md', tone: 'accent' },
  { label: 'Node.js', size: 'md', tone: 'soft' },
  { label: 'Python', size: 'lg', tone: 'soft' },
  { label: 'Redis', size: 'md', tone: 'accent' },
  { label: 'Fastify', size: 'md', tone: 'ink' },
  { label: 'Prisma', size: 'sm', tone: 'soft' },
  { label: 'Linux', size: 'md', tone: 'soft' },
  { label: 'Git', size: 'md', tone: 'ink' },
  { label: 'Tailwind', size: 'sm', tone: 'accent' },
  { label: 'SQL', size: 'sm', tone: 'ink' },
];

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'pulse',
    title: 'Pulse',
    year: 2026,
    origin: 'personal',
    categories: ['full-stack'],
    summary: {
      en: 'URL shortener with live click analytics. Redirects are served from Redis, and every click is recorded in the background.',
      es: 'Acortador de URL con analítica de clics en vivo. Las redirecciones se sirven desde Redis y cada clic se registra en segundo plano.',
    },
    demonstrates: {
      en: 'Low-latency API design, distributed rate limiting and event-driven processing.',
      es: 'Diseño de API de baja latencia, rate limiting distribuido y procesamiento por eventos.',
    },
    overview: {
      en: 'Analytics should never slow down a redirect. Pulse answers from a Redis cache, pushes the click to a Redis Stream and returns. A separate worker groups those events and writes them to PostgreSQL, where a React dashboard reads them.',
      es: 'La analítica nunca debería ralentizar una redirección. Pulse responde desde una caché en Redis, envía el clic a un Redis Stream y termina. Un worker aparte agrupa esos eventos y los guarda en PostgreSQL, de donde los lee un panel en React.',
    },
    highlights: [
      {
        en: 'Short codes come from a database sequence scrambled with a Feistel network, so they never collide and cannot be guessed in order.',
        es: 'Los códigos cortos salen de una secuencia de base de datos mezclada con una red de Feistel: nunca colisionan y no se pueden adivinar en orden.',
      },
      {
        en: 'The rate limiter is a sliding window written in Lua, which keeps it atomic across API replicas.',
        es: 'El rate limiter es una ventana deslizante escrita en Lua, lo que lo mantiene atómico entre réplicas de la API.',
      },
      {
        en: 'If the cache or the limiter fails, requests fall back to PostgreSQL and redirects keep working.',
        es: 'Si falla la caché o el limitador, las peticiones recurren a PostgreSQL y las redirecciones siguen funcionando.',
      },
      {
        en: 'IP addresses are truncated and hashed before they are stored.',
        es: 'Las direcciones IP se truncan y pasan por una función hash antes de guardarse.',
      },
      {
        en: '90 automated tests, including integration tests against PostgreSQL and Redis.',
        es: '90 tests automáticos, incluidos tests de integración con PostgreSQL y Redis.',
      },
    ],
    stack: ['TypeScript', 'Fastify', 'React', 'PostgreSQL', 'Redis', 'Prisma', 'Docker'],
    repoUrl: `${GITHUB}/pulse-url-shortener`,
    runLocally: `git clone ${GITHUB}/pulse-url-shortener.git\ncd pulse-url-shortener\ndocker compose up --build`,
    cover: {
      kind: 'image',
      src: 'projects/pulse-dashboard.webp',
      alt: {
        en: 'Pulse dashboard with click totals, a traffic chart, top links and referrers',
        es: 'Panel de Pulse con totales de clics, gráfica de tráfico, enlaces y referencias principales',
      },
    },
    gallery: [
      {
        src: 'projects/pulse-link.webp',
        alt: {
          en: 'Analytics page of a single short link in Pulse',
          es: 'Página de analítica de un enlace corto en Pulse',
        },
      },
    ],
  },
  {
    slug: 'nexus-erp',
    title: 'Nexus ERP',
    year: 2026,
    origin: 'personal',
    categories: ['full-stack'],
    summary: {
      en: 'Inventory and order management for an electronics distributor, with role-based access and PDF invoices.',
      es: 'Gestión de inventario y pedidos para una distribuidora de electrónica, con acceso por roles y facturas en PDF.',
    },
    demonstrates: {
      en: 'ACID transactions, row-level locking and business rules enforced by the database.',
      es: 'Transacciones ACID, bloqueo de filas y reglas de negocio garantizadas por la base de datos.',
    },
    overview: {
      en: 'Two sales reps can try to sell the last unit at the same moment. Nexus locks the product rows while an order is confirmed, so either every line is deducted or nothing changes.',
      es: 'Dos comerciales pueden intentar vender la última unidad a la vez. Nexus bloquea las filas de los productos mientras se confirma un pedido, así que o se descuentan todas las líneas o no cambia nada.',
    },
    highlights: [
      {
        en: 'Integration tests fire 8 concurrent confirmations at one product and check that stock never goes negative.',
        es: 'Los tests de integración lanzan 8 confirmaciones simultáneas sobre un producto y comprueban que el stock nunca queda en negativo.',
      },
      {
        en: 'Stock movements are append-only, enforced by a database trigger, with user, reason and resulting stock.',
        es: 'Los movimientos de stock solo admiten inserciones, garantizado por un trigger, con usuario, motivo y stock resultante.',
      },
      {
        en: 'Amounts are calculated in integer cents to avoid floating-point drift.',
        es: 'Los importes se calculan en céntimos enteros para evitar errores de coma flotante.',
      },
      {
        en: 'Three roles (administrator, warehouse, sales) are enforced by the API and reflected in the interface.',
        es: 'La API aplica tres roles (administración, almacén y ventas) y la interfaz los refleja.',
      },
      {
        en: 'Low-stock alerts are sorted by severity and suggest a reorder quantity.',
        es: 'Las alertas de stock bajo se ordenan por gravedad y sugieren una cantidad de reposición.',
      },
    ],
    stack: ['TypeScript', 'Express', 'React', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Docker'],
    repoUrl: `${GITHUB}/nexus-erp-inventory`,
    runLocally: `git clone ${GITHUB}/nexus-erp-inventory.git\ncd nexus-erp-inventory\ndocker compose up --build`,
    cover: {
      kind: 'image',
      src: 'projects/nexus-dashboard.webp',
      alt: {
        en: 'Nexus ERP dashboard with inventory value, revenue chart and stock by category',
        es: 'Panel de Nexus ERP con valor de inventario, gráfica de ingresos y stock por categoría',
      },
    },
    gallery: [
      {
        src: 'projects/nexus-orders.webp',
        alt: {
          en: 'Nexus ERP order list with draft, confirmed and cancelled orders',
          es: 'Lista de pedidos de Nexus ERP con borradores, confirmados y cancelados',
        },
      },
    ],
  },
  {
    slug: 'itinera',
    title: 'Itinera',
    year: 2026,
    origin: 'personal',
    categories: ['full-stack'],
    summary: {
      en: 'Collaborative trip planner with a drag-and-drop itinerary, a live map and a budget that compares plan and reality.',
      es: 'Planificador de viajes colaborativo con itinerario drag & drop, mapa en vivo y un presupuesto que compara lo previsto con lo real.',
    },
    demonstrates: {
      en: 'Rich interfaces with optimistic updates, collaboration permissions and consistent transactions.',
      es: 'Interfaces ricas con actualizaciones optimistas, permisos de colaboración y transacciones consistentes.',
    },
    overview: {
      en: 'Itinera mixes a planning tool with a social network. You build a trip day by day, invite people as editors or viewers, and copy any public trip into your own account to adapt it.',
      es: 'Itinera mezcla una herramienta de planificación con una red social. Preparas un viaje día a día, invitas a otras personas a editar o solo a ver, y copias cualquier viaje público en tu cuenta para adaptarlo.',
    },
    highlights: [
      {
        en: 'Activities can be reordered or moved between days with mouse, touch or keyboard.',
        es: 'Las actividades se reordenan o se mueven entre días con ratón, pantalla táctil o teclado.',
      },
      {
        en: 'Copying a trip reads one consistent snapshot and writes every day and activity in a single transaction.',
        es: 'Al copiar un viaje se lee una instantánea consistente y se escriben todos los días y actividades en una sola transacción.',
      },
      {
        en: 'The feed is cached in Redis with versioned keys, so refreshing every page takes one increment.',
        es: 'El feed se guarda en Redis con claves versionadas, así que renovar todas las páginas cuesta un solo incremento.',
      },
      {
        en: '81 tests across backend and frontend, run in GitHub Actions.',
        es: '81 tests entre backend y frontend, ejecutados en GitHub Actions.',
      },
    ],
    stack: ['TypeScript', 'React', 'Fastify', 'PostgreSQL', 'Redis', 'Leaflet', 'Docker'],
    repoUrl: `${GITHUB}/itinera`,
    runLocally: `git clone ${GITHUB}/itinera.git\ncd itinera\ndocker compose up --build`,
    cover: {
      kind: 'image',
      src: 'projects/itinera-builder.webp',
      alt: {
        en: 'Itinera day plan for Lisbon beside a map with numbered stops. Map data © OpenStreetMap contributors',
        es: 'Plan de un día en Lisboa en Itinera junto a un mapa con paradas numeradas. Datos del mapa © colaboradores de OpenStreetMap',
      },
    },
    gallery: [
      {
        src: 'projects/itinera-budget.webp',
        alt: {
          en: 'Itinera budget dashboard in dark mode',
          es: 'Panel de presupuesto de Itinera en modo oscuro',
        },
      },
    ],
  },
  {
    slug: 'codecanvas',
    title: 'CodeCanvas',
    year: 2026,
    origin: 'personal',
    categories: ['full-stack'],
    summary: {
      en: 'Social network for code snippets and UI components, with a Monaco editor and previews that run as you type.',
      es: 'Red social de fragmentos de código y componentes de UI, con editor Monaco y vistas previas que se ejecutan mientras escribes.',
    },
    demonstrates: {
      en: 'Safe execution of untrusted code, full-text search in PostgreSQL and version history.',
      es: 'Ejecución segura de código no confiable, búsqueda de texto completo en PostgreSQL e historial de versiones.',
    },
    overview: {
      en: 'Running code written by strangers inside your own page is risky. CodeCanvas isolates every preview in a sandboxed frame with no access to the session, no network requests and a strict content policy.',
      es: 'Ejecutar código de desconocidos dentro de tu propia página es arriesgado. CodeCanvas aísla cada vista previa en un marco sin acceso a la sesión, sin peticiones de red y con una política de contenido estricta.',
    },
    highlights: [
      {
        en: 'Console output crosses the sandbox through a bridge that checks the source and shape of each message.',
        es: 'La consola sale del sandbox por un puente que valida el origen y la forma de cada mensaje.',
      },
      {
        en: 'Every save creates an immutable version. Restoring one adds a new version and never rewrites history.',
        es: 'Cada guardado crea una versión inmutable. Restaurar una añade otra nueva y nunca reescribe el historial.',
      },
      {
        en: 'Search uses a weighted PostgreSQL index and tolerates typos.',
        es: 'La búsqueda usa un índice ponderado de PostgreSQL y tolera erratas.',
      },
      {
        en: 'A test injects a failure halfway through a fork and checks that no partial copy is left behind.',
        es: 'Un test provoca un fallo a mitad de un fork y comprueba que no queda ninguna copia parcial.',
      },
    ],
    stack: ['TypeScript', 'React', 'Fastify', 'PostgreSQL', 'Redis', 'Monaco', 'Docker'],
    repoUrl: `${GITHUB}/codecanvas-estudio`,
    runLocally: `git clone ${GITHUB}/codecanvas-estudio.git\ncd codecanvas-estudio\ndocker compose up --build`,
    cover: {
      kind: 'image',
      src: 'projects/codecanvas-explore.webp',
      alt: {
        en: 'CodeCanvas gallery with code snippets and live component previews',
        es: 'Galería de CodeCanvas con fragmentos de código y vistas previas de componentes',
      },
    },
    gallery: [
      {
        src: 'projects/codecanvas-snippet.webp',
        alt: {
          en: 'CodeCanvas snippet page with live preview and version history',
          es: 'Página de un fragmento en CodeCanvas con vista previa e historial de versiones',
        },
      },
    ],
  },
  {
    slug: 'gesture-physics',
    title: 'Gesture Physics',
    year: 2026,
    origin: 'personal',
    categories: ['systems'],
    summary: {
      en: 'Two webcam games played with bare hands: a web-swinging physics sandbox and a pseudo-3D highway racer.',
      es: 'Dos juegos con webcam que se controlan con las manos: un sandbox de físicas con telarañas y una carrera en pseudo-3D.',
    },
    demonstrates: {
      en: 'Real-time computer vision, signal smoothing and 2D rigid-body physics.',
      es: 'Visión por computador en tiempo real, suavizado de señal y físicas 2D de cuerpos rígidos.',
    },
    overview: {
      en: 'MediaPipe finds 21 points on each hand. The game turns them into a position, an angle and a gesture, and feeds those into a Pymunk simulation.',
      es: 'MediaPipe localiza 21 puntos en cada mano. El juego los convierte en posición, ángulo y gesto, y con ellos alimenta una simulación en Pymunk.',
    },
    highlights: [
      {
        en: 'Four gestures (move, shoot, swing, grab) are told apart from finger extension and pinch distance.',
        es: 'Cuatro gestos (mover, disparar, balancearse, agarrar) se distinguen por la extensión de los dedos y la distancia de pinza.',
      },
      {
        en: 'An exponential moving average removes hand tremor and always turns angles the short way round.',
        es: 'Una media móvil exponencial elimina el temblor de la mano y gira los ángulos siempre por el camino más corto.',
      },
      {
        en: 'Webs are damped springs, and a pinch attaches a joint to the nearest object so it can be thrown.',
        es: 'Las telarañas son resortes amortiguados, y la pinza engancha el objeto más cercano para poder lanzarlo.',
      },
    ],
    stack: ['Python', 'MediaPipe', 'OpenCV', 'Pymunk', 'Pygame', 'NumPy'],
    repoUrl: `${GITHUB}/Reconocimiento-de-gestos-y-motor-de-f-sicas-2D`,
    cover: { kind: 'hand' },
  },
  {
    slug: 'html-analyzer',
    title: 'HTML Analyzer',
    year: 2026,
    origin: 'coursework',
    categories: ['systems', 'university'],
    summary: {
      en: 'Command-line tool in C++17 that reads an HTML file and reports its structure, tags, attributes and comments.',
      es: 'Herramienta de línea de comandos en C++17 que lee un archivo HTML e informa de su estructura, etiquetas, atributos y comentarios.',
    },
    demonstrates: {
      en: 'Object-oriented C++, regular expressions and text processing with the standard library.',
      es: 'C++ orientado a objetos, expresiones regulares y procesamiento de texto con la biblioteca estándar.',
    },
    overview: {
      en: 'Coursework for Computability and Algorithms. The analyzer uses regular expressions with capture groups to extract each element, and maps every match back to its line in the source file.',
      es: 'Práctica de Computabilidad y Algoritmia. El analizador usa expresiones regulares con grupos de captura para extraer cada elemento y relaciona cada coincidencia con su línea en el archivo original.',
    },
    highlights: [
      {
        en: 'Parsing, data structures and report writing are kept separate, with no external libraries.',
        es: 'El análisis, las estructuras de datos y el informe están separados, sin bibliotecas externas.',
      },
      {
        en: 'Multi-line comments are reported with their start and end line.',
        es: 'Los comentarios de varias líneas se muestran con su línea inicial y final.',
      },
      {
        en: 'Built with Make and compiled with -Wall -Wextra.',
        es: 'Se construye con Make y se compila con -Wall -Wextra.',
      },
    ],
    stack: ['C++17', 'STL', 'std::regex', 'Make'],
    repoUrl: `${GITHUB}/p04_Expresiones_Regulares`,
    cover: { kind: 'html-report' },
  },
];

export const repositories: Repository[] = [
  {
    name: 'uptime-monitor',
    title: { en: 'Uptime Monitor', es: 'Monitor de disponibilidad' },
    description: {
      en: 'Self-hosted uptime monitor. The PostgreSQL schema and a custom SQL migration runner are done; the API and dashboard come next.',
      es: 'Monitor de disponibilidad autoalojado. El esquema de PostgreSQL y un sistema propio de migraciones SQL están listos; faltan la API y el panel.',
    },
    year: 2026,
    language: 'TypeScript',
    categories: ['full-stack'],
    repoUrl: `${GITHUB}/uptime-monitor`,
    inProgress: true,
  },
  {
    name: 'p02_Cadenas_Y_Lenguajes',
    title: { en: 'Strings and Languages', es: 'Cadenas y lenguajes' },
    description: {
      en: 'Classes for symbols, alphabets, strings and formal languages.',
      es: 'Clases para símbolos, alfabetos, cadenas y lenguajes formales.',
    },
    year: 2026,
    language: 'C++',
    categories: ['systems', 'university'],
    repoUrl: `${GITHUB}/p02_Cadenas_Y_Lenguajes`,
  },
  {
    name: 'p01_GradeManager_CyA',
    title: { en: 'Grade Manager', es: 'Gestor de calificaciones' },
    description: {
      en: 'Student grades loaded from a file and managed with associative containers.',
      es: 'Calificaciones cargadas desde archivo y gestionadas con contenedores asociativos.',
    },
    year: 2026,
    language: 'C++',
    categories: ['systems', 'university'],
    repoUrl: `${GITHUB}/p01_GradeManager_CyA`,
  },
  {
    name: 'DSI_junio2025-api',
    title: { en: 'Library REST API', es: 'API REST de biblioteca' },
    description: {
      en: 'REST API for books and readers with Express and MongoDB, with tests and a CI workflow.',
      es: 'API REST de libros y lectores con Express y MongoDB, con tests y un workflow de CI.',
    },
    year: 2026,
    language: 'TypeScript',
    categories: ['full-stack', 'university'],
    repoUrl: `${GITHUB}/DSI_junio2025-api`,
  },
  {
    name: 'redes-quiz-app',
    title: { en: 'Networks Quiz', es: 'Quiz de redes' },
    description: {
      en: 'Study app for computer networks, with true-or-false questions and explanations.',
      es: 'App para estudiar redes de computadores, con preguntas de verdadero o falso y explicaciones.',
    },
    year: 2026,
    language: 'TypeScript',
    categories: ['university'],
    repoUrl: `${GITHUB}/redes-quiz-app`,
    demoUrl: 'https://samuelmegollaexposito.github.io/redes-quiz-app/',
  },
  {
    name: 'p02_SSI_vigenere',
    title: { en: 'Vigenère Cipher', es: 'Cifrado de Vigenère' },
    description: {
      en: 'Vigenère cipher written for a computer security course.',
      es: 'Cifrado de Vigenère para una asignatura de seguridad informática.',
    },
    year: 2026,
    language: 'C++',
    categories: ['systems', 'university'],
    repoUrl: `${GITHUB}/p02_SSI_vigenere`,
  },
  {
    name: 'p01_SSI_vernam',
    title: { en: 'Vernam Cipher', es: 'Cifrado de Vernam' },
    description: {
      en: 'Vernam cipher with a randomly generated key.',
      es: 'Cifrado de Vernam con clave generada aleatoriamente.',
    },
    year: 2026,
    language: 'C++',
    categories: ['systems', 'university'],
    repoUrl: `${GITHUB}/p01_SSI_vernam`,
  },
  {
    name: '10',
    title: { en: 'Files and Text', es: 'Ficheros y texto' },
    description: {
      en: 'First-year exercises on files: text encryption, word ordering and vowel rotation.',
      es: 'Ejercicios de primero sobre ficheros: cifrado de texto, ordenación de palabras y rotación de vocales.',
    },
    year: 2022,
    language: 'C++',
    categories: ['systems', 'university'],
    repoUrl: `${GITHUB}/10`,
  },
  {
    name: 'Practia06',
    title: { en: 'Conditionals and Loops', es: 'Alternativas e iteraciones' },
    description: {
      en: 'Some of my first C++ programs, from my first semester.',
      es: 'Algunos de mis primeros programas en C++, del primer cuatrimestre.',
    },
    year: 2022,
    language: 'C++',
    categories: ['systems', 'university'],
    repoUrl: `${GITHUB}/Practia06`,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: { en: 'Languages', es: 'Lenguajes' },
    skills: ['TypeScript', 'C++', 'C', 'C#', 'Python', 'Ruby', 'Bash', 'SQL', 'HTML & CSS'],
  },
  {
    id: 'web',
    title: { en: 'Web & Backend', es: 'Web y backend' },
    skills: ['React', 'Node.js', 'Fastify', 'Express', 'Prisma', 'Zod', 'TanStack Query', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'data',
    title: { en: 'Databases & DevOps', es: 'Bases de datos y DevOps' },
    skills: ['PostgreSQL', 'Redis', 'MySQL', 'MongoDB', 'Docker', 'GitHub Actions', 'nginx'],
  },
  {
    id: 'tools',
    title: { en: 'Tools', es: 'Herramientas' },
    skills: ['Git & GitHub', 'Linux', 'CMake & Make', 'Vitest', 'VS Code', 'Figma', 'Unity'],
  },
];

export const education: Education = {
  degree: { en: "Bachelor's Degree in Computer Engineering", es: 'Grado en Ingeniería Informática' },
  school: { en: 'Universidad de La Laguna (ULL)', es: 'Universidad de La Laguna (ULL)' },
  period: { en: '2022 to present', es: '2022 – actualidad' },
  coursework: [
    { en: 'Computability and Algorithms', es: 'Computabilidad y Algoritmia' },
    { en: 'Computer Systems Development', es: 'Desarrollo de Sistemas Informáticos' },
    { en: 'Computer Systems Security', es: 'Seguridad en Sistemas Informáticos' },
    { en: 'Computer Networks', es: 'Redes de Computadores' },
  ],
};

export const aboutParagraphs: Localized[] = [
  {
    en: 'I’m Samuel. I live in Tenerife and I’m in the final year of my Computer Engineering degree at Universidad de La Laguna, where I started out with C++ in 2022.',
    es: 'Soy Samuel, vivo en Tenerife y estoy en el último curso de Ingeniería Informática en la Universidad de La Laguna, donde empecé con C++ en 2022.',
  },
  {
    en: 'What I enjoy most is making things: applications, websites, or experiments like a game you control by moving your hands in front of a webcam. I also like the work around the code, from understanding the problem to designing the database and checking that everything works.',
    es: 'Lo que más me gusta es crear cosas: aplicaciones, webs o experimentos como un juego que se controla moviendo las manos delante de la webcam. También disfruto de lo que rodea al código, desde entender el problema hasta diseñar la base de datos y comprobar que todo funciona.',
  },
  {
    en: 'I like tinkering with different technologies and learning as I go, which is why my projects range from Redis queues to computer vision. Now I’m looking for my first job as a developer, and I’m keen to learn from people with more experience.',
    es: 'Me gusta trastear con tecnologías distintas y aprender sobre la marcha, por eso en mis proyectos hay desde colas con Redis hasta visión por computador. Ahora busco mi primer trabajo como desarrollador y tengo ganas de aprender de gente con más experiencia.',
  },
];
