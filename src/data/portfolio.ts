/**
 * Single source of truth for the content of the site.
 * Edit this file to update personal details, projects, skills or education.
 */
import type { Education, FeaturedProject, Localized, Profile, Repository, SkillGroup } from './types';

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
  bio: [
    {
      en: 'I’m passionate about building useful software from start to finish, from applications and tools to complete web platforms. University and my personal projects have let me work with many languages and architectures, which helps me adapt quickly to any tech stack.',
      es: 'Me apasiona construir software útil de principio a fin, desde aplicaciones y herramientas hasta plataformas web completas. Mi paso por la universidad y mis proyectos personales me han permitido trabajar con múltiples lenguajes y arquitecturas, lo que me facilita adaptarme rápido a cualquier stack tecnológico.',
    },
    {
      en: 'Versatile, resourceful and focused on writing clean, efficient code.',
      es: 'Versátil, resolutivo y enfocado en escribir código limpio y eficaz.',
    },
  ],
  availability: {
    en: 'Open to junior developer roles',
    es: 'Disponible para puestos de desarrollo junior',
  },
  email: 'megollaexposito@gmail.com',
  contactFormKey: 'ea670017-82a0-4f56-8572-d378871a0f48',
  githubUrl: GITHUB,
  linkedinUrl: 'https://www.linkedin.com/in/samuel-megolla-973818455/',
  cvPath: 'cv.pdf',
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'nexus-erp',
    title: { en: 'Nexus ERP', es: 'Nexus ERP' },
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
    stack: ['TypeScript', 'Express', 'React', 'PostgreSQL', 'Prisma', 'Docker'],
    repoUrl: `${GITHUB}/nexus-erp-inventory`,
    demoUrl: 'https://nexus-erp-inventory.vercel.app',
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
    title: { en: 'Itinera', es: 'Itinera' },
    year: 2026,
    origin: 'personal',
    categories: ['full-stack'],
    summary: {
      en: 'Collaborative trip planner with a drag-and-drop itinerary, a live map and budget tracking.',
      es: 'Planificador de viajes colaborativo con itinerario drag & drop, mapa en vivo y control de presupuesto.',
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
    demoUrl: 'https://itinera-sooty.vercel.app',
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
    title: { en: 'CodeCanvas', es: 'CodeCanvas' },
    year: 2026,
    origin: 'personal',
    categories: ['full-stack'],
    summary: {
      en: 'Social network for code snippets and UI components, with a Monaco editor and previews that run as you type.',
      es: 'Red social de fragmentos de código y componentes de UI, con editor Monaco y vista previa al instante.',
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
    demoUrl: 'https://codecanvas-gamma.vercel.app',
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
    slug: 'pulse',
    title: { en: 'Pulse', es: 'Pulse' },
    year: 2026,
    origin: 'personal',
    categories: ['full-stack'],
    summary: {
      en: 'URL shortener with live click analytics. Redirects are served from Redis, and every click is recorded in the background.',
      es: 'Acortador de URL con analítica en vivo. Redis sirve las redirecciones y los clics se guardan en segundo plano.',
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
    slug: 'gesture-physics',
    title: { en: 'Gesture Physics', es: 'Gesture Physics' },
    year: 2026,
    origin: 'personal',
    categories: ['ai'],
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
    slug: 'flow-shop-ga',
    title: { en: 'Genetic Algorithm', es: 'Algoritmo genético' },
    year: 2026,
    origin: 'coursework',
    categories: ['ai', 'university'],
    summary: {
      en: 'Genetic algorithm in C++ that decides the order of jobs in a factory so that they all finish as early as possible.',
      es: 'Algoritmo genético en C++ que decide el orden de los trabajos de una fábrica para que todos terminen cuanto antes.',
    },
    demonstrates: {
      en: 'Combinatorial optimization, interchangeable operators and experiments on 120 benchmark instances.',
      es: 'Optimización combinatoria, operadores intercambiables y experimentos con 120 instancias de referencia.',
    },
    overview: {
      en: 'Every job goes through the same machines in the same order, and with 20 jobs there are already more than two quintillion possible sequences. The algorithm starts from one good solution built with the NEH heuristic and many random ones, and improves them over 50,000 evaluations.',
      es: 'Todos los trabajos pasan por las mismas máquinas en el mismo orden, y con 20 trabajos ya hay más de dos trillones de secuencias posibles. El algoritmo parte de una buena solución creada con la heurística NEH y de muchas aleatorias, y las mejora a lo largo de 50 000 evaluaciones.',
    },
    highlights: [
      {
        en: 'The best of 10 runs beats the NEH heuristic in 115 of the 120 Taillard instances and equals it in the other 5.',
        es: 'La mejor de 10 ejecuciones supera a la heurística NEH en 115 de las 120 instancias de Taillard y la iguala en las otras 5.',
      },
      {
        en: 'Tournament selection, order crossover and shift or swap mutation, with elitism to keep the best solution.',
        es: 'Selección por torneo, cruce por orden y mutación por inserción o intercambio, con elitismo para conservar la mejor solución.',
      },
      {
        en: 'Selection, crossover and mutation sit behind interfaces, so each one can be replaced without touching the algorithm.',
        es: 'Selección, cruce y mutación están detrás de interfaces, así que se puede cambiar cada una sin tocar el algoritmo.',
      },
      {
        en: 'The seed is a parameter, and Python scripts run all the experiments and draw the convergence curves.',
        es: 'La semilla es un parámetro, y unos scripts en Python ejecutan todos los experimentos y dibujan las curvas de convergencia.',
      },
    ],
    stack: ['C++17', 'CMake', 'Python', 'Matplotlib'],
    repoUrl: `${GITHUB}/p02_Algoritmo_Genetico_PFSP`,
    runLocally: `git clone ${GITHUB}/p02_Algoritmo_Genetico_PFSP.git\ncd p02_Algoritmo_Genetico_PFSP\ncmake -S . -B build\ncmake --build build\n./build/pfsp_ga instances/tai20_5_0.fsp`,
    cover: { kind: 'schedule' },
  },
  {
    slug: 'ftp-server',
    title: { en: 'FTP Server', es: 'Servidor FTP' },
    year: 2026,
    origin: 'coursework',
    categories: ['systems', 'university'],
    summary: {
      en: 'Concurrent FTP server in C++17 on top of POSIX sockets. It works with real clients such as curl and FileZilla.',
      es: 'Servidor FTP concurrente en C++17 sobre sockets POSIX. Funciona con clientes reales como curl o FileZilla.',
    },
    demonstrates: {
      en: 'Network programming, threads, secure path handling and integration tests in CI.',
      es: 'Programación en red, hilos, control seguro de rutas y tests de integración en CI.',
    },
    overview: {
      en: 'FTP uses one connection for commands and another for each file or listing. The server handles every client in its own thread and supports active and passive mode. It started as a networking assignment in 2024, and in 2026 I revised it to fix bugs and add tests.',
      es: 'FTP usa una conexión para las órdenes y otra para cada fichero o listado. El servidor atiende a cada cliente en su propio hilo y admite modo activo y pasivo. Nació en 2024 como práctica de redes, y en 2026 lo revisé para corregir errores y añadir pruebas.',
    },
    highlights: [
      {
        en: 'Clients cannot leave the shared folder through "..", absolute paths or symbolic links.',
        es: 'Los clientes no pueden salir de la carpeta compartida con «..», rutas absolutas ni enlaces simbólicos.',
      },
      {
        en: 'PORT only accepts the address of the client itself, which prevents FTP bounce attacks.',
        es: 'PORT solo acepta la dirección del propio cliente, lo que evita ataques de FTP bounce.',
      },
      {
        en: '14 integration tests use a real FTP client to check transfers, permissions and simultaneous users.',
        es: '14 tests de integración usan un cliente FTP real para comprobar transferencias, permisos y usuarios simultáneos.',
      },
      {
        en: 'GitHub Actions builds the server and runs the tests on every push.',
        es: 'GitHub Actions compila el servidor y ejecuta las pruebas en cada push.',
      },
    ],
    stack: ['C++17', 'POSIX sockets', 'Threads', 'Make', 'Python', 'GitHub Actions'],
    repoUrl: `${GITHUB}/redes_shocket`,
    runLocally: `git clone ${GITHUB}/redes_shocket.git\ncd redes_shocket\nmake\n./ftp_server -d . -u demo -P demo`,
    cover: { kind: 'ftp-session' },
  },
  {
    slug: 'a-star',
    title: { en: 'A* Pathfinding', es: 'Búsqueda A*' },
    year: 2026,
    origin: 'coursework',
    categories: ['ai', 'university'],
    summary: {
      en: 'Finds the cheapest route between two cells of a map with obstacles and different terrain costs.',
      es: 'Encuentra la ruta más barata entre dos celdas de un mapa con obstáculos y terrenos de distinto coste.',
    },
    demonstrates: {
      en: 'Heuristic search, priority queues and a guarantee that the route is optimal.',
      es: 'Búsqueda heurística, colas de prioridad y garantía de que la ruta es óptima.',
    },
    overview: {
      en: 'A* always explores the most promising cell: the one with the lowest sum of the cost so far and the estimated cost to the goal. The picture shows one of the maps in the repository. The route avoids the walls and the expensive terrain and costs 38.',
      es: 'A* explora siempre la celda más prometedora: la que menos suma entre el coste acumulado y el coste estimado hasta el destino. La imagen muestra uno de los mapas del repositorio. La ruta evita los muros y el terreno caro y cuesta 38.',
    },
    highlights: [
      {
        en: 'The estimate never exceeds the real cost, so the first route found is the best one.',
        es: 'La estimación nunca supera el coste real, así que la primera ruta encontrada es la mejor.',
      },
      {
        en: 'It reports every generated and inspected cell, which shows how much work the heuristic saves.',
        es: 'Muestra todas las celdas generadas e inspeccionadas, y así se ve cuánto trabajo ahorra la heurística.',
      },
      {
        en: 'A second version picks the next cell at random, to compare its results with those of A*.',
        es: 'Una segunda versión elige la siguiente celda al azar, para comparar sus resultados con los de A*.',
      },
    ],
    stack: ['C++11', 'STL', 'Make'],
    repoUrl: `${GITHUB}/p01_AStar`,
    runLocally: `git clone ${GITHUB}/p01_AStar.git\ncd p01_AStar/p01_AStar_ORIGINAL\nmake\n./bin/main`,
    cover: { kind: 'path' },
  },
  {
    slug: 'aes-cbc',
    title: { en: 'AES-CBC Encryption', es: 'Cifrado AES-CBC' },
    year: 2026,
    origin: 'coursework',
    categories: ['systems', 'university'],
    summary: {
      en: 'AES-128 in CBC mode written from scratch in C++, without cryptography libraries.',
      es: 'AES-128 en modo CBC escrito desde cero en C++, sin bibliotecas de criptografía.',
    },
    demonstrates: {
      en: 'Applied cryptography, finite field arithmetic and checks against NIST test vectors.',
      es: 'Criptografía aplicada, aritmética en cuerpos finitos y comprobación con vectores de prueba del NIST.',
    },
    overview: {
      en: 'AES encrypts blocks of 16 bytes, and on its own it turns equal blocks into equal results. CBC mode mixes each block with the previous encrypted one, so repeated text normally leaves no visible pattern.',
      es: 'AES cifra bloques de 16 bytes y, por sí solo, convierte bloques iguales en resultados iguales. El modo CBC mezcla cada bloque con el cifrado anterior, así que el texto repetido normalmente no deja un patrón visible.',
    },
    highlights: [
      {
        en: 'It implements the key expansion and the four operations of each AES round.',
        es: 'Implementa la expansión de clave y las cuatro operaciones de cada ronda de AES.',
      },
      {
        en: 'The output matches the example published in NIST SP 800-38A.',
        es: 'La salida coincide con el ejemplo publicado en NIST SP 800-38A.',
      },
      {
        en: 'It is a learning exercise: it encrypts but does not decrypt, and it is not meant to protect real data.',
        es: 'Es un ejercicio de aprendizaje: cifra pero no descifra, y no está pensado para proteger datos reales.',
      },
    ],
    stack: ['C++17', 'AES-128', 'GF(2⁸)'],
    repoUrl: `${GITHUB}/p07_cifradoEnBloque`,
    runLocally: `git clone ${GITHUB}/p07_cifradoEnBloque.git\ncd p07_cifradoEnBloque\ng++ -std=c++17 -o cbc p07_cifradoEnBloque_ORIGINAL/main.cpp\n./cbc`,
    cover: { kind: 'cbc' },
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
    group: 'web',
    repoUrl: `${GITHUB}/uptime-monitor`,
    inProgress: true,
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
    group: 'web',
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
    group: 'web',
    repoUrl: `${GITHUB}/redes-quiz-app`,
    demoUrl: 'https://samuelmegollaexposito.github.io/redes-quiz-app/',
  },
  {
    name: 'p04_Expresiones_Regulares',
    title: { en: 'HTML Analyzer', es: 'Analizador de HTML' },
    description: {
      en: 'Reads an HTML file with regular expressions and reports its structure, tags, attributes and comments.',
      es: 'Lee un archivo HTML con expresiones regulares e informa de su estructura, etiquetas, atributos y comentarios.',
    },
    year: 2026,
    language: 'C++',
    group: 'algorithms',
    repoUrl: `${GITHUB}/p04_Expresiones_Regulares`,
  },
  {
    name: 'p06_Simulador_DFA',
    title: { en: 'DFA Simulator', es: 'Simulador de autómatas' },
    description: {
      en: 'Loads a deterministic finite automaton from a file and shows, step by step, whether it accepts each string.',
      es: 'Carga un autómata finito determinista de un fichero y muestra paso a paso si acepta cada cadena.',
    },
    year: 2026,
    language: 'C++',
    group: 'algorithms',
    repoUrl: `${GITHUB}/p06_Simulador_DFA`,
  },
  {
    name: 'p08_DFA_a_Gramatica_Regular',
    title: { en: 'DFA to Regular Grammar', es: 'De autómata a gramática' },
    description: {
      en: 'Converts a deterministic finite automaton into an equivalent regular grammar.',
      es: 'Convierte un autómata finito determinista en una gramática regular equivalente.',
    },
    year: 2026,
    language: 'C++',
    group: 'algorithms',
    repoUrl: `${GITHUB}/p08_DFA_a_Gramatica_Regular`,
  },
  {
    name: 'p03_chacha20',
    title: { en: 'ChaCha20', es: 'ChaCha20' },
    description: {
      en: 'Block generator of the ChaCha20 stream cipher, checked against the RFC 8439 example.',
      es: 'Generador de bloques del cifrado en flujo ChaCha20, comprobado con el ejemplo del RFC 8439.',
    },
    year: 2026,
    language: 'C++',
    group: 'security',
    repoUrl: `${GITHUB}/p03_chacha20`,
  },
  {
    name: 'p06_RIJNDAEL',
    title: { en: 'AES-128 Step by Step', es: 'AES-128 paso a paso' },
    description: {
      en: 'Encrypts one block with Rijndael and prints the subkey and the state of every round.',
      es: 'Cifra un bloque con Rijndael y muestra la subclave y el estado de cada ronda.',
    },
    year: 2026,
    language: 'C++',
    group: 'security',
    repoUrl: `${GITHUB}/p06_RIJNDAEL`,
  },
  {
    name: 'p08_deffie',
    title: { en: 'Diffie-Hellman', es: 'Diffie-Hellman' },
    description: {
      en: 'Key exchange between two people, with a trace of the fast modular exponentiation.',
      es: 'Intercambio de claves entre dos personas, con la traza de la exponenciación modular rápida.',
    },
    year: 2026,
    language: 'C++',
    group: 'security',
    repoUrl: `${GITHUB}/p08_deffie`,
  },
  {
    name: 'p04_SSI_LAGPS',
    title: { en: 'GPS Codes', es: 'Códigos GPS' },
    description: {
      en: 'Generates the C/A code of GPS satellites with two shift registers.',
      es: 'Genera el código C/A de los satélites GPS con dos registros de desplazamiento.',
    },
    year: 2026,
    language: 'C++',
    group: 'security',
    repoUrl: `${GITHUB}/p04_SSI_LAGPS`,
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
    group: 'security',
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
    group: 'security',
    repoUrl: `${GITHUB}/p01_SSI_vernam`,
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
    { en: 'Artificial Intelligence', es: 'Inteligencia Artificial' },
    { en: 'Computability and Algorithms', es: 'Computabilidad y Algoritmia' },
    { en: 'Computer Systems Development', es: 'Desarrollo de Sistemas Informáticos' },
    { en: 'Computer Systems Security', es: 'Seguridad en Sistemas Informáticos' },
    { en: 'Computer Networks', es: 'Redes de Computadores' },
  ],
};

export const aboutParagraphs: Localized[] = [
  {
    en: 'I’m Samuel. I live in Tenerife and I’m in the final year of my Computer Engineering degree at Universidad de La Laguna, where I started programming and developing in 2022.',
    es: 'Soy Samuel, vivo en Tenerife y estoy en el último curso de Ingeniería Informática en la Universidad de La Laguna, donde empecé a programar y desarrollar en 2022.',
  },
  {
    en: 'When I develop, I look beyond whether the code works. I enjoy understanding the full life cycle of a product: structuring the data well, taking care of the user experience, and ensuring quality through testing and version control. I adapt easily to collaborative environments and agile methodologies.',
    es: 'A la hora de desarrollar, no me quedo solo en que el código funcione: disfruto entendiendo el ciclo completo de un producto: estructurar bien los datos, cuidar la experiencia de usuario y asegurar la calidad mediante testing y control de versiones. Me adapto con facilidad a entornos colaborativos y metodologías ágiles.',
  },
  {
    en: 'I’m now looking for opportunities as a junior developer where I can contribute this technical foundation, keep learning good practices alongside an experienced team and take on real problems.',
    es: 'Ahora busco oportunidades profesionales como desarrollador junior donde pueda aportar esta base técnica, seguir aprendiendo buenas prácticas junto a un equipo con experiencia y enfrentarme a problemas reales.',
  },
];
