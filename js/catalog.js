/**
 * ============================================================================
 * STOREFRONT CONFIGURATION & CATALOG DATA
 * Edit this file to customize your brand, social links, products, and PDFs.
 * ============================================================================
 */

window.STORE_CONFIG = {
  brandHandle: "papernest_kids",
  brandName: "PaperNest Printables",
  copyrightYear: "2026",
  socialLinks: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
    youtube: "https://youtube.com/"
  },
  // Conversion rates / localized prices
  currencies: {
    USD: { symbol: "$", code: "USD" },
    INR: { symbol: "₹", code: "INR" }
  }
};

window.PRODUCTS = [
  {
    id: "winter-activity-pack",
    categories: ["ages-3-4", "ages-4-6", "crafts"],
    title: {
      en: "Winter Activity Pack",
      es: "Pack de Actividades de Invierno"
    },
    subtitle: {
      en: "80+ printable winter learning pages",
      es: "Más de 80 páginas imprimibles de invierno"
    },
    price: { USD: 8.99, INR: 499 },
    oldPrice: { USD: 12.99, INR: 799 },
    cover: "assets/cover-winter.svg",
    banner: "assets/banner-winter.svg",
    hook: {
      en: "Keep little hands busy indoors with 80+ cozy, screen-free winter puzzles, crafts, and early math games.",
      es: "Mantén las manitas ocupadas en casa con más de 80 juegos de invierno, manualidades y matemáticas sin pantallas."
    },
    forYouIf: {
      en: [
        "You want zero-prep rainy or snowy day activities ready in 2 minutes",
        "Your child (ages 3–6) loves snowmen, animals, and hands-on puzzles",
        "You want to build scissor skills, counting, and focus through play"
      ],
      es: [
        "Quieres actividades sin preparación listas en 2 minutos",
        "Tu peque (3–6 años) ama los muñecos de nieve y los animales",
        "Quieres desarrollar motricidad fina, conteo y concentración jugando"
      ]
    },
    tags: {
      en: ["Counting", "Mazes", "Scissor Skills", "Dot Markers", "Shadow Matching", "Snowman Craft", "Tracing Lines", "Color by Number", "Patterns", "Playdough Mats"],
      es: ["Conteo", "Laberintos", "Tijeras", "Puntos", "Sombras", "Muñeco de Nieve", "Trazos", "Colorear por Número", "Patrones", "Plastilina"]
    },
    bonus: {
      en: "Includes printable Snowflake Cut-Out Templates & Winter Reward Stickers!",
      es: "¡Incluye plantillas recortables de copos de nieve y pegatinas de premio!"
    },
    reviews: [
      { author: "Maya R.", rating: "★★★★★", text: "Saved our entire weekend! My 4-year-old did 12 pages in one sitting." },
      { author: "Daniel K.", rating: "★★★★★", text: "Super clean illustrations and prints great in both color and B&W." }
    ],
    pdfName: "Winter-Activity-Pack-Sample.pdf"
  },
  {
    id: "ispy-pack",
    categories: ["ages-3-4", "ages-4-6"],
    title: {
      en: "I SPY Pack",
      es: "Pack Veo Veo (I SPY)"
    },
    subtitle: {
      en: "25 themed Search & Find games",
      es: "25 juegos temáticos de Buscar y Encontrar"
    },
    price: { USD: 6.99, INR: 399 },
    oldPrice: { USD: 9.99, INR: 599 },
    cover: "assets/cover-ispy.svg",
    banner: "assets/banner-ispy.svg",
    hook: {
      en: "25 vibrant Seek & Find printable sheets that sharpen visual discrimination, counting, and patience.",
      es: "25 láminas vibrantes de Buscar y Encontrar que mejoran la atención visual, el conteo y la paciencia."
    },
    forYouIf: {
      en: [
        "You need quiet-time activities for restaurants, flights, or waiting rooms",
        "Your child loves spotting hidden objects and counting them",
        "You want reusable pages you can laminate for dry-erase markers"
      ],
      es: [
        "Necesitas actividades tranquilas para restaurantes o viajes",
        "A tu peque le encanta encontrar objetos escondidos y contarlos",
        "Quieres páginas reutilizables para plastificar"
      ]
    },
    tags: {
      en: ["Visual Scanning", "Counting 1–10", "Ocean Theme", "Space", "Dinosaurs", "Farm Animals", "Vehicles", "Forest", "Food", "Answer Keys"],
      es: ["Atención Visual", "Conteo 1–10", "Océano", "Espacio", "Dinosaurios", "Granja", "Vehículos", "Bosque", "Comida", "Soluciones"]
    },
    bonus: {
      en: "Includes a Travel Mini-Booklet format (2 games per page)!",
      es: "¡Incluye formato mini-libro de viaje (2 juegos por página)!"
    },
    reviews: [
      { author: "Priya S.", rating: "★★★★★", text: "Laminated 5 of these for a flight—best ₹399 I've ever spent." },
      { author: "Elena G.", rating: "★★★★★", text: "Bright, uncluttered, and genuinely fun for ages 3 to 7." }
    ],
    pdfName: "I-SPY-Activity-Pack-Sample.pdf"
  },
  {
    id: "number-games",
    categories: ["ages-4-6", "math"],
    title: {
      en: "Number Games",
      es: "Juegos de Números"
    },
    subtitle: {
      en: "36 printable early math games",
      es: "36 juegos imprimibles de matemáticas"
    },
    price: { USD: 8.95, INR: 499 },
    oldPrice: { USD: 11.95, INR: 699 },
    cover: "assets/cover-numbers.svg",
    banner: "assets/banner-numbers.svg",
    hook: {
      en: "Turn counting, number recognition, and simple addition into playful board games and puzzles.",
      es: "Convierte el conteo, el reconocimiento de números y las sumas en juegos de mesa divertidos."
    },
    forYouIf: {
      en: [
        "Your child resists boring math drills and learns better through games",
        "You want hands-on number sense from 1 to 20",
        "You want activities that work with dice, pompoms, or crayons"
      ],
      es: [
        "Tu peque se aburre con fichas tradicionales y aprende mejor jugando",
        "Quieres reforzar los números del 1 al 20 de forma práctica",
        "Quieres actividades compatibles con dados o lápices de colores"
      ]
    },
    tags: {
      en: ["Roll & Cover", "Number Tracing", "Ten Frames", "Count & Clip", "Missing Numbers", "Simple Addition", "Number Mazes", "Dominoes"],
      es: ["Tira y Cubre", "Trazos Numéricos", "Tableros de 10", "Contar y Pinzar", "Números Perdidos", "Sumas", "Laberintos", "Dominó"]
    },
    bonus: {
      en: "Includes Printable Paper Dice & Number Flashcards 1–20!",
      es: "¡Incluye dados recortables y tarjetas de números del 1 al 20!"
    },
    reviews: [
      { author: "Sophia L.", rating: "★★★★★", text: "My son finally enjoys counting! The Roll & Cover sheets are his favorite." }
    ],
    pdfName: "Number-Games-Sample.pdf"
  },
  {
    id: "braingym-activity",
    categories: ["ages-4-6", "math"],
    title: {
      en: "Brain Gym Activities",
      es: "Gimnasia Cerebral Infantil"
    },
    subtitle: {
      en: "60+ bilateral coordination & logic pages",
      es: "Más de 60 páginas de coordinación y lógica"
    },
    price: { USD: 7.99, INR: 499 },
    oldPrice: { USD: 11.99, INR: 749 },
    cover: "assets/cover-braingym.svg",
    banner: "assets/banner-braingym.svg",
    hook: {
      en: "Two-handed drawing, mirror tracing, and focus challenges designed to connect left & right brain hemispheres.",
      es: "Dibujo a dos manos, trazos en espejo y retos de concentración diseñados para estimular ambos hemisferios."
    },
    forYouIf: {
      en: [
        "You want to boost focus, hand-eye coordination, and pre-writing control",
        "Your child finishes regular coloring pages in 30 seconds",
        "You love Montessori-inspired cognitive exercises"
      ],
      es: [
        "Quieres mejorar la concentración y la coordinación ojo-mano",
        "Tu peque termina los dibujos normales en 30 segundos",
        "Te encantan los ejercicios cognitivos inspirados en Montessori"
      ]
    },
    tags: {
      en: ["Two-Hand Tracing", "Mirror Patterns", "Spot the Difference", "Logic Grids", "Symmetry", "Pathways", "Memory Match", "Focus Drills"],
      es: ["Trazo Bimanual", "Simetría", "Diferencias", "Lógica", "Espejo", "Caminos", "Memoria", "Concentración"]
    },
    bonus: {
      en: "Includes a 14-Day Brain Gym Morning Warmup Tracker!",
      es: "¡Incluye un calendario de calentamiento cerebral de 14 días!"
    },
    reviews: [
      { author: "Neha P.", rating: "★★★★★", text: "Even I had fun trying the two-hand symmetry sheets with my daughter!" }
    ],
    pdfName: "Brain-Gym-Activities-Sample.pdf"
  },
  {
    id: "preschool-activity",
    categories: ["ages-3-4", "ages-4-6", "math", "crafts"],
    title: {
      en: "Play & Learn Mega Pack",
      es: "Mega Pack Juega y Aprende"
    },
    subtitle: {
      en: "146-page complete preschool bundle",
      es: "Paquete completo de 146 páginas preescolares"
    },
    price: { USD: 16.99, INR: 1299 },
    oldPrice: { USD: 24.99, INR: 1899 },
    cover: "assets/cover-preschool.svg",
    banner: "assets/banner-preschool.svg",
    hook: {
      en: "Our bestselling 146-page all-in-one workbook covering shapes, colors, letters, numbers, scissors, and logic.",
      es: "Nuestro cuaderno más vendido de 146 páginas con formas, colores, letras, números, tijeras y lógica."
    },
    forYouIf: {
      en: [
        "You want months of structured, joyful screen-free learning in one download",
        "You are preparing your 3–6 year old for preschool or kindergarten",
        "You want the best per-page value across every core early-learning skill"
      ],
      es: [
        "Quieres meses de aprendizaje sin pantallas en una sola descarga",
        "Estás preparando a tu peque de 3–6 años para el cole",
        "Buscas el mejor valor por página en todas las áreas clave"
      ]
    },
    tags: {
      en: ["146 Pages", "Alphabet A–Z", "Shapes", "Colors", "Numbers 1–20", "Scissor Practice", "Dot Markers", "Mazes", "Sorting", "Playdough Mats", "Emotions", "Seasons"],
      es: ["146 Páginas", "Abecedario", "Formas", "Colores", "Números 1–20", "Recortables", "Puntos", "Laberintos", "Clasificación", "Plastilina", "Emociones", "Estaciones"]
    },
    bonus: {
      en: "Includes a Printable Certificate of Completion & Daily Routine Cards!",
      es: "¡Incluye Diploma Imprimible y Tarjetas de Rutina Diaria!"
    },
    reviews: [
      { author: "Claire T.", rating: "★★★★★", text: "146 pages for this price is unreal. We print 4–5 sheets every morning." },
      { author: "Arjun M.", rating: "★★★★★", text: "The layout is so calm and inviting—zero visual clutter." }
    ],
    pdfName: "Play-and-Learn-146-Pages-Sample.pdf"
  },
  {
    id: "science-book",
    categories: ["ages-4-6", "crafts"],
    title: {
      en: "Science Book",
      es: "Libro de Ciencia Divertida"
    },
    subtitle: {
      en: "30 exciting, kid-tested science experiments",
      es: "30 experimentos científicos probados para niños"
    },
    price: { USD: 7.99, INR: 499 },
    oldPrice: { USD: 12.99, INR: 799 },
    cover: "assets/cover-science.svg",
    banner: "assets/banner-science.svg",
    hook: {
      en: "30 safe, kitchen-table science experiments with step-by-step illustrated cards and printable lab observation sheets.",
      es: "30 experimentos seguros con cosas de casa, tarjetas ilustradas paso a paso y hojas de observación imprimibles."
    },
    forYouIf: {
      en: [
        "Your child asks 'Why?' a hundred times a day",
        "You want easy experiments using baking soda, water, paper, and cups",
        "You want illustrated step-by-step guides kids can follow visually"
      ],
      es: [
        "Tu peque pregunta '¿Por qué?' cien veces al día",
        "Quieres experimentos fáciles con ingredientes de cocina",
        "Quieres guías visuales paso a paso fáciles de seguir"
      ]
    },
    tags: {
      en: ["30 Experiments", "Kitchen Science", "Sink or Float", "Color Mixing", "Volcanoes", "Static Electricity", "Lab Notebook", "Illustrated Steps"],
      es: ["30 Experimentos", "Ciencia en Casa", "Flota o se Hunde", "Mezcla de Colores", "Volcanes", "Electricidad Estática", "Cuaderno de Lab", "Pasos Ilustrados"]
    },
    bonus: {
      en: "Includes a Printable 'Junior Scientist' Lab Badge & Observation Journal!",
      es: "¡Incluye carnet de 'Pequeño Científico' y diario de observación!"
    },
    reviews: [
      { author: "Hannah W.", rating: "★★★★★", text: "We did the rainbow walking water experiment today and my kids were mesmerized." }
    ],
    pdfName: "Science-Book-30-Experiments-Sample.pdf"
  }
];

window.ALL_PACKS_BUNDLE = {
  id: "complete-bundle",
  categories: ["ages-3-4", "ages-4-6", "math", "crafts"],
  title: {
    en: "Complete 6-Pack Mega Bundle",
    es: "Mega Bundle Completo (6 Packs)"
  },
  subtitle: {
    en: "All 6 printable packs (375+ pages) • Save 35%",
    es: "Los 6 packs imprimibles (375+ páginas) • Ahorra 35%"
  },
  price: { USD: 34.99, INR: 2299 },
  oldPrice: { USD: 57.90, INR: 3694 },
  cover: "assets/cover-preschool.svg",
  banner: "assets/cover-preschool.svg",
  hook: {
    en: "Get instant access to all 6 PaperNest printable packs—over 375 pages of math, winter fun, I SPY, brain gym, preschool basics, and 30 science experiments.",
    es: "Accede al instante a los 6 packs imprimibles de PaperNest: más de 375 páginas de juegos, ciencia y aprendizaje."
  },
  forYouIf: {
    en: [
      "You want an entire year of screen-free learning ready to print anytime",
      "You have kids between ages 3–6 with different interests",
      "You want the maximum 35% bundle savings instead of buying packs one by one"
    ],
    es: [
      "Quieres todo un año de actividades sin pantallas listas para imprimir",
      "Tienes peques de 3 a 6 años con diferentes intereses",
      "Quieres el máximo ahorro del 35% en el paquete completo"
    ]
  },
  tags: {
    en: ["All 6 Packs", "375+ Pages", "Winter Pack", "I SPY Pack", "Number Games", "Brain Gym", "146-Page Mega Pack", "Science Book", "Lifetime Reprints"],
    es: ["Los 6 Packs", "375+ Páginas", "Invierno", "Veo Veo", "Números", "Gimnasia Cerebral", "Mega Pack 146p", "Libro de Ciencia", "Uso Ilimitado"]
  },
  bonus: {
    en: "Includes EVERY pack bonus + Priority Access to seasonal updates!",
    es: "¡Incluye TODOS los bonos de cada pack!"
  },
  reviews: [
    { author: "Meera V.", rating: "★★★★★", text: "Bought the 6-pack bundle for our homeschooling shelf—we use something from it every single day." },
    { author: "Rachel D.", rating: "★★★★★", text: "Best value by far. Saved us so much time and money." }
  ],
  pdfName: "PaperNest-Complete-6-Pack-Bundle.pdf"
};
