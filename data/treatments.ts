export type TreatmentCategory =
  | "masajes"
  | "faciales"
  | "corporales"
  | "rituales"
  | "manos-pies"
  | "bienestar";

export type IntensityLevel = 1 | 2 | 3;

export type TreatmentTag =
  | "aromaterapia"
  | "piedras-calientes"
  | "organico"
  | "embarazo-friendly"
  | "parejas"
  | "express"
  | "exfoliante"
  | "anti-stress";

export type Treatment = {
  id: string;
  name: string;
  originName?: string;
  descriptionShort: string;
  descriptionLong: string;
  price: number;
  duration: number;
  category: TreatmentCategory;
  level: IntensityLevel;
  tags: TreatmentTag[];
  contraindications: string[];
  recommendedWith?: string;
  featured?: boolean;
  image: string;
};

export const categories: { id: TreatmentCategory; label: string }[] = [
  { id: "masajes", label: "Masajes" },
  { id: "faciales", label: "Faciales" },
  { id: "corporales", label: "Corporales" },
  { id: "rituales", label: "Rituales" },
  { id: "manos-pies", label: "Manos & Pies" },
  { id: "bienestar", label: "Bienestar" },
];

export const tags: { id: TreatmentTag; label: string }[] = [
  { id: "aromaterapia", label: "Aromaterapia" },
  { id: "piedras-calientes", label: "Piedras calientes" },
  { id: "organico", label: "Orgánico" },
  { id: "embarazo-friendly", label: "Apto embarazo" },
  { id: "parejas", label: "Para parejas" },
  { id: "express", label: "Express" },
  { id: "exfoliante", label: "Exfoliante" },
  { id: "anti-stress", label: "Anti-stress" },
];

export const levels: { id: IntensityLevel; label: string; emoji: string }[] = [
  { id: 1, label: "Suave", emoji: "🌿" },
  { id: 2, label: "Media", emoji: "🌿🌿" },
  { id: 3, label: "Intensa", emoji: "🌿🌿🌿" },
];

export const treatments: Treatment[] = [
  {
    id: "abhyanga-ayurvedico",
    name: "Masaje Ayurvédico",
    originName: "Abhyanga",
    descriptionShort:
      "Masaje tradicional con aceites tibios que equilibra cuerpo y mente.",
    descriptionLong:
      "Un ritual milenario originario de la India donde aceites tibios de sésamo infusionados en hierbas se aplican con movimientos largos y envolventes. Restaura la energía vital y deja la piel profundamente nutrida.",
    price: 28000,
    duration: 75,
    category: "masajes",
    level: 2,
    tags: ["aromaterapia", "organico", "anti-stress"],
    contraindications: ["Embarazo primer trimestre", "Piel con heridas abiertas"],
    recommendedWith: "Ritual de té de hierbas post-masaje",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "lomi-lomi-hawaiano",
    name: "Masaje Hawaiano",
    originName: "Lomi Lomi",
    descriptionShort:
      "Técnica de antebrazos con movimientos fluidos que imitan el oleaje.",
    descriptionLong:
      "Originario de Hawái, este masaje utiliza antebrazos y manos en movimientos continuos y rítmicos que imitan las olas del mar, liberando tensión profunda sin interrumpir el flujo.",
    price: 26000,
    duration: 60,
    category: "masajes",
    level: 2,
    tags: ["aromaterapia", "anti-stress"],
    contraindications: ["Presión arterial muy baja"],
    recommendedWith: "Aceite esencial de monoi",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "piedras-calientes",
    name: "Masaje con Piedras Calientes",
    originName: "Hot Stone",
    descriptionShort:
      "Piedras volcánicas tibias que relajan los músculos en profundidad.",
    descriptionLong:
      "Piedras de basalto calentadas a temperatura controlada se deslizan sobre el cuerpo, dilatando los vasos sanguíneos y liberando contracturas de forma profunda y duradera.",
    price: 30000,
    duration: 75,
    category: "masajes",
    level: 3,
    tags: ["piedras-calientes", "anti-stress"],
    contraindications: ["Embarazo", "Diabetes no controlada", "Venas varicosas"],
    featured: false,
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "shiatsu",
    name: "Masaje Shiatsu",
    originName: "Shiatsu",
    descriptionShort: "Presión con dedos y palmas sobre puntos energéticos.",
    descriptionLong:
      "Técnica japonesa que trabaja sobre los meridianos energéticos del cuerpo con presión de dedos, palmas y codos, realizada sobre futón con ropa cómoda, sin aceites.",
    price: 24000,
    duration: 50,
    category: "masajes",
    level: 3,
    tags: ["anti-stress"],
    contraindications: ["Fracturas recientes", "Embarazo avanzado"],
    image:
      "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "facial-oro-24k",
    name: "Facial de Oro 24K",
    descriptionShort: "Tratamiento iluminador con láminas de oro comestible.",
    descriptionLong:
      "Limpieza profunda, exfoliación enzimática y mascarilla con láminas de oro de 24 quilates que estimulan la producción de colágeno y devuelven luminosidad inmediata.",
    price: 32000,
    duration: 60,
    category: "faciales",
    level: 1,
    tags: ["organico"],
    contraindications: ["Alergia al oro coloidal", "Rosácea activa"],
    recommendedWith: "Sérum de vitamina C",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1620733723572-11c53f73a416?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "facial-hidratante",
    name: "Facial Hidratación Profunda",
    descriptionShort: "Ácido hialurónico y mascarilla de colágeno vegetal.",
    descriptionLong:
      "Ideal para pieles deshidratadas o cansadas: doble limpieza, exfoliación suave, masaje de drenaje facial y mascarilla de colágeno vegetal con ácido hialurónico.",
    price: 22000,
    duration: 50,
    category: "faciales",
    level: 1,
    tags: ["organico", "embarazo-friendly"],
    contraindications: ["Ninguna relevante"],
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "facial-express",
    name: "Facial Express",
    descriptionShort: "Limpieza rápida ideal antes de un evento.",
    descriptionLong:
      "Limpieza, tónico y mascarilla exprés de 30 minutos pensada para quienes necesitan un refresh rápido de piel antes de una salida o reunión importante.",
    price: 14000,
    duration: 30,
    category: "faciales",
    level: 1,
    tags: ["express", "embarazo-friendly"],
    contraindications: ["Ninguna relevante"],
    image:
      "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "exfoliacion-corporal",
    name: "Exfoliación Corporal de Sal Marina",
    descriptionShort: "Remueve células muertas y deja la piel renovada.",
    descriptionLong:
      "Exfoliación de cuerpo completo con sales marinas y aceites esenciales que remueve células muertas, mejora la circulación y prepara la piel para tratamientos posteriores.",
    price: 20000,
    duration: 45,
    category: "corporales",
    level: 2,
    tags: ["exfoliante", "organico"],
    contraindications: ["Piel con heridas abiertas", "Quemaduras solares recientes"],
    recommendedWith: "Envoltura corporal hidratante",
    image:
      "https://images.unsplash.com/photo-1596178060810-72660ee8d3fc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "envoltura-chocolate",
    name: "Envoltura de Chocolate y Cacao",
    descriptionShort: "Envoltura nutritiva rica en antioxidantes.",
    descriptionLong:
      "Envoltura corporal con manteca de cacao y chocolate orgánico, rica en antioxidantes, que nutre profundamente y deja un aroma dulce y reconfortante en la piel.",
    price: 26000,
    duration: 60,
    category: "corporales",
    level: 1,
    tags: ["organico", "anti-stress"],
    contraindications: ["Alergia al cacao"],
    featured: true,
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "drenaje-linfatico",
    name: "Drenaje Linfático Corporal",
    descriptionShort: "Técnica suave que estimula el sistema linfático.",
    descriptionLong:
      "Movimientos suaves y rítmicos que estimulan el sistema linfático, reducen la retención de líquidos y aportan una sensación de ligereza inmediata.",
    price: 25000,
    duration: 60,
    category: "corporales",
    level: 1,
    tags: ["embarazo-friendly", "anti-stress"],
    contraindications: ["Trombosis activa", "Insuficiencia cardíaca"],
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "ritual-aromaterapia",
    name: "Ritual de Aromaterapia",
    descriptionShort: "Viaje sensorial con aceites esenciales a medida.",
    descriptionLong:
      "Diseñamos una mezcla de aceites esenciales según tu estado de ánimo del día y la aplicamos en un masaje completo acompañado de música binaural y aromas de sándalo.",
    price: 27000,
    duration: 70,
    category: "rituales",
    level: 1,
    tags: ["aromaterapia", "anti-stress", "organico"],
    contraindications: ["Asma severa", "Alergias respiratorias"],
    featured: true,
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "ritual-parejas",
    name: "Ritual en Pareja",
    descriptionShort: "Masaje simultáneo en nuestra Suite de Pareja.",
    descriptionLong:
      "Una experiencia compartida en nuestra Suite de Pareja: masaje simultáneo, copa de espumante sin alcohol y bañera de hidromasaje con pétalos y velas.",
    price: 52000,
    duration: 90,
    category: "rituales",
    level: 1,
    tags: ["parejas", "aromaterapia"],
    contraindications: ["Ninguna relevante"],
    recommendedWith: "Copa de espumante de cortesía",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "ritual-hidroterapia",
    name: "Circuito de Hidroterapia",
    descriptionShort: "Jacuzzi, ducha escocesa y sauna en un mismo ritual.",
    descriptionLong:
      "Un recorrido de 90 minutos por nuestro circuito de agua: jacuzzi con hidromasaje, ducha escocesa de contraste térmico y sauna seco finlandés.",
    price: 24000,
    duration: 90,
    category: "rituales",
    level: 2,
    tags: ["anti-stress"],
    contraindications: ["Hipertensión no controlada", "Embarazo"],
    image:
      "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "manicura-spa",
    name: "Manicura Spa",
    descriptionShort: "Cuidado completo de manos con exfoliación e hidratación.",
    descriptionLong:
      "Limado, cutícula, exfoliación con azúcar morena, máscara hidratante y masaje de manos y antebrazos, finalizado con esmaltado tradicional o semipermanente.",
    price: 12000,
    duration: 45,
    category: "manos-pies",
    level: 1,
    tags: ["express"],
    contraindications: ["Ninguna relevante"],
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "pedicura-spa",
    name: "Pedicura Spa",
    descriptionShort: "Ritual completo de pies con piedra pómez y masaje.",
    descriptionLong:
      "Baño de pies con sales aromáticas, exfoliación con piedra pómez, tratamiento de cutículas y masaje reflexológico de pies y piernas.",
    price: 14000,
    duration: 55,
    category: "manos-pies",
    level: 1,
    tags: ["exfoliante"],
    contraindications: ["Heridas abiertas en pies"],
    image:
      "https://images.unsplash.com/photo-1610992015732-2449b0dd2b8f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "yoga-restaurativo",
    name: "Yoga Restaurativo Guiado",
    descriptionShort: "Sesión grupal de yoga suave con props de apoyo.",
    descriptionLong:
      "Clase guiada de yoga restaurativo con bloques, mantas y bolsters, enfocada en posturas de apertura y respiración consciente. Ideal para cerrar cualquier ritual.",
    price: 10000,
    duration: 45,
    category: "bienestar",
    level: 1,
    tags: ["anti-stress", "embarazo-friendly"],
    contraindications: ["Ninguna relevante"],
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "meditacion-sonora",
    name: "Meditación de Cuencos Tibetanos",
    descriptionShort: "Baño de sonido con cuencos y gongs.",
    descriptionLong:
      "Sesión de sonoterapia con cuencos tibetanos y gongs que induce un estado meditativo profundo, ideal para cerrar la jornada o antes de dormir.",
    price: 11000,
    duration: 40,
    category: "bienestar",
    level: 1,
    tags: ["anti-stress", "embarazo-friendly"],
    contraindications: ["Ninguna relevante"],
    image:
      "https://images.unsplash.com/photo-1591291621164-2c6367723315?auto=format&fit=crop&w=1200&q=80",
  },
];
