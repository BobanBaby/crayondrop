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
  currencies: {
    USD: { symbol: "$", code: "USD" },
    INR: { symbol: "₹", code: "INR" }
  }
};

window.PRODUCTS = [
  {
    id: "animals-coloring-pack",
    categories: ["kids", "animals"],
    title: {
      en: "Wild & Farm Animals Coloring",
      es: "Colorear Animales de Granja y Selva"
    },
    subtitle: {
      en: "60+ bold A4 coloring pages • Ages 3–6",
      es: "Más de 60 páginas A4 para colorear • 3–6 años"
    },
    price: { USD: 4.99, INR: 249 },
    oldPrice: { USD: 7.99, INR: 399 },
    cover: "assets/cover-animals.svg",
    banner: "assets/cover-animals.svg",
    hook: {
      en: "60+ adorable, bold-line animal coloring sheets—from friendly lions and elephants to cozy farm animals, formatted for crisp A4 printing.",
      es: "Más de 60 láminas de animales con líneas gruesas para colorear—desde leones y elefantes hasta animales de granja en formato A4."
    },
    forYouIf: {
      en: [
        "Your child (ages 3–6) loves lions, puppies, elephants, and farm animals",
        "You want bold, uncluttered outlines that are easy for little hands to color",
        "You want screen-free quiet time ready to print on A4 paper in seconds"
      ],
      es: [
        "Tu peque (3–6 años) ama los leones, perritos y animales de granja",
        "Quieres trazos gruesos y claros fáciles de colorear",
        "Quieres momentos tranquilos sin pantallas listos para imprimir en A4"
      ]
    },
    tags: {
      en: ["60+ A4 Pages", "Farm Animals", "Jungle Safari", "Ocean Friends", "Bold Outlines", "Crayon Friendly", "No Bleed", "Unlimited Reprints"],
      es: ["60+ Páginas A4", "Granja", "Selva", "Océano", "Líneas Gruesas", "Para Crayones", "Impresión Ilimitada"]
    },
    bonus: {
      en: "Includes 10 Printable Animal Mask Cut-Outs!",
      es: "¡Incluye 10 máscaras de animales recortables!"
    },
    reviews: [
      { author: "Maya R.", rating: "★★★★★", text: "The thick outlines are perfect for my 4-year-old. Prints super cleanly on A4 paper!" },
      { author: "Daniel K.", rating: "★★★★★", text: "We keep a stack in the car and at the dining table—instant quiet time." }
    ],
    pdfName: "PaperNest-Animals-Coloring-A4.pdf"
  },
  {
    id: "dinosaur-adventure-pack",
    categories: ["kids", "animals"],
    title: {
      en: "Dinosaur Adventure Coloring",
      es: "Colorear Dinosaurios"
    },
    subtitle: {
      en: "50+ friendly dino A4 pages • Ages 3–6",
      es: "Más de 50 páginas A4 de dinosaurios • 3–6 años"
    },
    price: { USD: 4.99, INR: 249 },
    oldPrice: { USD: 7.99, INR: 399 },
    cover: "assets/cover-dinos.svg",
    banner: "assets/cover-dinos.svg",
    hook: {
      en: "50+ cute, kid-friendly T-Rex, Triceratops, and volcano coloring pages designed to spark creativity without screens.",
      es: "Más de 50 dibujos adorables de T-Rex, Triceratops y volcanes para despertar la creatividad sin pantallas."
    },
    forYouIf: {
      en: [
        "You have a little dinosaur fan at home who never gets tired of T-Rex",
        "You need easy rainy-day or birthday party coloring sheets",
        "You want crisp black-and-white A4 pages that save printer ink"
      ],
      es: [
        "Tienes un fan de los dinosaurios en casa",
        "Necesitas dibujos rápidos para días de lluvia o fiestas",
        "Quieres páginas A4 en blanco y negro que ahorran tinta"
      ]
    },
    tags: {
      en: ["50+ A4 Pages", "T-Rex", "Triceratops", "Baby Dinos", "Volcanoes", "Ink-Friendly", "Ages 3–6"],
      es: ["50+ Páginas A4", "T-Rex", "Triceratops", "Bebés Dino", "Volcanes", "Ahorra Tinta", "3–6 Años"]
    },
    bonus: {
      en: "Includes a Printable Dino Name Tracing Mini-Book!",
      es: "¡Incluye un mini-libro imprimible de nombres de dinosaurios!"
    },
    reviews: [
      { author: "Priya S.", rating: "★★★★★", text: "Printed 15 sheets for my son's dino-themed birthday party—huge hit!" }
    ],
    pdfName: "PaperNest-Dinosaur-Coloring-A4.pdf"
  },
  {
    id: "vehicles-transport-pack",
    categories: ["kids", "abc-vehicles"],
    title: {
      en: "Trucks, Trains & Vehicles Pack",
      es: "Camiones, Trenes y Vehículos"
    },
    subtitle: {
      en: "50+ A4 coloring sheets • Ages 3–6",
      es: "Más de 50 hojas A4 para colorear • 3–6 años"
    },
    price: { USD: 4.99, INR: 249 },
    oldPrice: { USD: 7.99, INR: 399 },
    cover: "assets/cover-vehicles.svg",
    banner: "assets/cover-vehicles.svg",
    hook: {
      en: "Fire trucks, excavators, airplanes, rockets, and trains—50+ high-contrast A4 coloring pages for kids who love things that go.",
      es: "Camiones de bomberos, excavadoras, aviones, cohetes y trenes en más de 50 láminas A4 de alto contraste."
    },
    forYouIf: {
      en: [
        "Your child is obsessed with construction trucks, trains, or rockets",
        "You want travel-friendly printables for flights and restaurant waits",
        "You want to encourage fine-motor pencil grip through coloring"
      ],
      es: [
        "A tu peque le encantan los camiones, trenes o cohetes",
        "Quieres imprimibles fáciles para viajes y restaurantes",
        "Quieres fomentar el agarre del lápiz coloreando"
      ]
    },
    tags: {
      en: ["50+ A4 Pages", "Fire Trucks", "Excavators", "Trains", "Airplanes", "Space Rockets", "Bold Lines"],
      es: ["50+ Páginas A4", "Bomberos", "Excavadoras", "Trenes", "Aviones", "Cohetes", "Líneas Gruesas"]
    },
    bonus: {
      en: "Includes Printable Road & Track Coloring Mats!",
      es: "¡Incluye láminas de carreteras y vías para colorear!"
    },
    reviews: [
      { author: "Sophia L.", rating: "★★★★★", text: "My 3-year-old asks for the excavator page every single morning." }
    ],
    pdfName: "PaperNest-Vehicles-Coloring-A4.pdf"
  },
  {
    id: "abc-numbers-coloring",
    categories: ["kids", "abc-vehicles"],
    title: {
      en: "ABC & Numbers Coloring Book",
      es: "Libro de Colorear ABC y Números"
    },
    subtitle: {
      en: "65+ early learning A4 pages • Ages 3–6",
      es: "Más de 65 páginas A4 educativas • 3–6 años"
    },
    price: { USD: 5.99, INR: 299 },
    oldPrice: { USD: 8.99, INR: 449 },
    cover: "assets/cover-abc.svg",
    banner: "assets/cover-abc.svg",
    hook: {
      en: "Learn A–Z letters and numbers 1–20 through playful bubble-letter coloring, object matching, and gentle tracing.",
      es: "Aprende las letras A–Z y los números del 1 al 20 coloreando letras grandes, asociando objetos y trazando."
    },
    forYouIf: {
      en: [
        "Your child is starting preschool or kindergarten soon",
        "You want learning letters and numbers to feel like art time, not homework",
        "You want reusable A4 sheets you can print anytime"
      ],
      es: [
        "Tu peque empieza pronto el cole o preescolar",
        "Quieres que aprender letras y números sea divertido como pintar",
        "Quieres hojas A4 reutilizables para imprimir cuando quieras"
      ]
    },
    tags: {
      en: ["65+ A4 Pages", "Alphabet A–Z", "Numbers 1–20", "Bubble Letters", "Trace & Color", "Preschool Prep"],
      es: ["65+ Páginas A4", "Abecedario A–Z", "Números 1–20", "Letras Grandes", "Trazar y Colorear", "Preescolar"]
    },
    bonus: {
      en: "Includes Printable A–Z Wall Poster Flashcards!",
      es: "¡Incluye tarjetas imprimibles del abecedario A–Z!"
    },
    reviews: [
      { author: "Neha P.", rating: "★★★★★", text: "Such a gentle, fun way to practice letters without forcing drills." }
    ],
    pdfName: "PaperNest-ABC-Numbers-Coloring-A4.pdf"
  },
  {
    id: "kids-activity-mega-pack",
    categories: ["kids", "animals", "abc-vehicles"],
    title: {
      en: "150-Page Coloring & Activity Pack",
      es: "Mega Pack 150 Páginas de Colorear"
    },
    subtitle: {
      en: "150+ A4 pages • Kids bestseller",
      es: "Más de 150 páginas A4 • El más vendido"
    },
    price: { USD: 9.99, INR: 499 },
    oldPrice: { USD: 15.99, INR: 799 },
    cover: "assets/cover-mega.svg",
    banner: "assets/cover-mega.svg",
    hook: {
      en: "Our bestselling 150-page A4 collection combining animals, dinosaurs, vehicles, ABCs, numbers, mazes, and dot-to-dot puzzles.",
      es: "Nuestra colección más vendida de 150 páginas A4 con animales, dinosaurios, vehículos, abecedario, laberintos y unir puntos."
    },
    forYouIf: {
      en: [
        "You want months of screen-free creative play in one A4 PDF download",
        "You want variety—coloring, simple mazes, tracing, and dot-to-dot",
        "You want the best per-page value for siblings ages 3–6"
      ],
      es: [
        "Quieres meses de juego creativo sin pantallas en un solo PDF A4",
        "Quieres variedad: colorear, laberintos, trazos y unir puntos",
        "Buscas el mejor valor por página para hermanos de 3–6 años"
      ]
    },
    tags: {
      en: ["150 A4 Pages", "Animals", "Dinosaurs", "Vehicles", "ABC & 123", "Easy Mazes", "Dot-to-Dot", "Color by Number"],
      es: ["150 Páginas A4", "Animales", "Dinosaurios", "Vehículos", "ABC y 123", "Laberintos", "Unir Puntos", "Colorear por Número"]
    },
    bonus: {
      en: "Includes a Printable 'Super Artist' Certificate & Reward Badges!",
      es: "¡Incluye Diploma de 'Súper Artista' y pegatinas imprimibles!"
    },
    reviews: [
      { author: "Claire T.", rating: "★★★★★", text: "150 pages for ₹499 is unbeatable. We print 4–5 fresh sheets every weekend." },
      { author: "Arjun M.", rating: "★★★★★", text: "Clean bold lines, zero clutter, and works on our home A4 printer." }
    ],
    pdfName: "PaperNest-150-Page-Coloring-Mega-A4.pdf"
  },
  {
    id: "calm-mandala-adults",
    categories: ["adults"],
    title: {
      en: "Mindful Mandalas (Adults & Teens)",
      es: "Mandalas Anti-Estrés (Adultos)"
    },
    subtitle: {
      en: "80+ intricate A4 stress-relief pages",
      es: "Más de 80 mandalas A4 para relajarse"
    },
    price: { USD: 5.99, INR: 299 },
    oldPrice: { USD: 9.99, INR: 499 },
    cover: "assets/cover-mandala.svg",
    banner: "assets/cover-mandala.svg",
    hook: {
      en: "80+ calming geometric mandalas, florals, and botanical patterns on crisp A4 paper—perfect for evening relaxation or gifting.",
      es: "Más de 80 mandalas geométricos y flores en tamaño A4—perfecto para desconectar del teléfono y relajarse."
    },
    forYouIf: {
      en: [
        "You want to unwind without scrolling on your phone before bed",
        "You enjoy colored pencils, gel pens, or fine-liner art",
        "You want a thoughtful printable gift for teens, parents, or teachers"
      ],
      es: [
        "Quieres relajarte sin mirar el móvil antes de dormir",
        "Disfrutas pintando con lápices de colores o rotuladores finos",
        "Quieres un regalo imprimible para adultos, jóvenes o profes"
      ]
    },
    tags: {
      en: ["80+ A4 Pages", "Geometric Mandalas", "Floral Art", "Stress Relief", "Teens & Adults", "Single-Sided Print"],
      es: ["80+ Páginas A4", "Mandalas", "Arte Floral", "Anti-Estrés", "Adultos y Jóvenes", "Una Cara"]
    },
    bonus: {
      en: "Includes 12 Printable Positive Affirmation Bookmarks to Color!",
      es: "¡Incluye 12 marcapáginas con frases positivas para colorear!"
    },
    reviews: [
      { author: "Hannah W.", rating: "★★★★★", text: "My daughter colors her dino pages while I color these mandalas right next to her!" }
    ],
    pdfName: "PaperNest-Mindful-Mandalas-A4.pdf"
  }
];

window.ALL_PACKS_BUNDLE = {
  id: "complete-bundle",
  categories: ["kids", "animals", "abc-vehicles", "adults"],
  title: {
    en: "Complete 6-Pack Coloring Bundle",
    es: "Mega Bundle Completo (6 Packs)"
  },
  subtitle: {
    en: "All 6 A4 packs (450+ pages) • Save 35%",
    es: "Los 6 packs A4 (450+ páginas) • Ahorra 35%"
  },
  price: { USD: 24.99, INR: 1199 },
  oldPrice: { USD: 36.94, INR: 1844 },
  cover: "assets/cover-mega.svg",
  banner: "assets/cover-mega.svg",
  hook: {
    en: "Get instant access to all 6 PaperNest A4 coloring & activity packs—over 450 printable pages for both kids (ages 3–6) and adults.",
    es: "Accede al instante a los 6 packs A4 de PaperNest: más de 450 páginas imprimibles para niños (3–6 años) y adultos."
  },
  forYouIf: {
    en: [
      "You want an entire year of A4 coloring & activity pages ready to print anytime",
      "You want packs for both kids (animals, dinos, trucks, ABCs) and adults (mandalas)",
      "You want maximum 35% bundle savings instead of buying packs separately"
    ],
    es: [
      "Quieres todo un año de páginas A4 listas para imprimir cuando quieras",
      "Quieres packs para peques (animales, dinos, camiones, ABC) y adultos (mandalas)",
      "Quieres el máximo ahorro del 35% en el paquete completo"
    ]
  },
  tags: {
    en: ["All 6 Packs", "450+ A4 Pages", "Animals", "Dinosaurs", "Vehicles", "ABC & 123", "150-Page Pack", "Adult Mandalas", "Lifetime Reprints"],
    es: ["Los 6 Packs", "450+ Páginas A4", "Animales", "Dinosaurios", "Vehículos", "ABC y 123", "Pack 150p", "Mandalas", "Uso Ilimitado"]
  },
  bonus: {
    en: "Includes EVERY pack bonus + Printable Gift Envelope Templates!",
    es: "¡Incluye TODOS los bonos de cada pack!"
  },
  reviews: [
    { author: "Meera V.", rating: "★★★★★", text: "Bought the 6-pack bundle for our family—kids love the dinos & trucks and I love the mandalas." },
    { author: "Rachel D.", rating: "★★★★★", text: "Best value by far. Saved us so much time and money." }
  ],
  pdfName: "PaperNest-Complete-6-Pack-A4-Bundle.pdf"
};
