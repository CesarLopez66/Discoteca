export type BusinessHour = {
  days: string;
  hours: string;
};

export type ServiceZone = {
  id: string;
  name: string;
  description: string;
  image: string;
  capacity: string;
};

export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Solaz Spa & Bienestar",
  shortName: "Solaz",
  tagline: process.env.NEXT_PUBLIC_SITE_TAGLINE || "Tu ritual de calma",
  descriptionShort:
    "Un santuario urbano de bienestar donde el tiempo se detiene y el cuerpo respira.",
  descriptionLong:
    "Solaz nace de la idea de que el descanso no es un lujo, sino un ritual necesario. Combinamos técnicas ancestrales de masaje, rituales de aromaterapia y una arquitectura pensada para la calma, creando un refugio donde cada visita es una pausa consciente en medio de la ciudad.",
  city: process.env.NEXT_PUBLIC_CITY || "Buenos Aires",
  country: "Argentina",
  address: "Av. Libertador 4820, Palermo Chico",
  phone: "+54 11 4802 3391",
  phoneDisplay: "+54 11 4802-3391",
  whatsapp: "https://wa.me/5491148023391",
  email: "hola@solazspa.com.ar",
  rating: 4.9,
  reviewCount: 312,
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.376!2d-58.4173!3d-34.5631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDMzJzQ3LjEiUyA1OMKwMjUnMDIuMyJX!5e0!3m2!1ses!2sar!4v1700000000000",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
  hours: [
    { days: "Lunes a Viernes", hours: "9:00 – 21:00" },
    { days: "Sábados", hours: "10:00 – 20:00" },
    { days: "Domingos", hours: "10:00 – 18:00" },
  ] satisfies BusinessHour[],
  heroImage:
    "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1920&q=80",
  storyImages: [
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=80",
  ],
  locationImage:
    "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80",
  zones: [
    {
      id: "zen",
      name: "Sala Zen",
      description:
        "Ambiente interior íntimo con luz cálida y sonido de agua, ideal para masajes en pareja o en soledad.",
      image:
        "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=80",
      capacity: "1 a 2 personas",
    },
    {
      id: "terraza",
      name: "Terraza Jardín",
      description:
        "Espacio semicubierto rodeado de vegetación, pensado para rituales al aire libre en días templados.",
      image:
        "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
      capacity: "1 a 4 personas",
    },
    {
      id: "pareja",
      name: "Suite de Pareja",
      description:
        "Suite privada con bañera de hidromasaje, velas y música ambiental para una experiencia compartida.",
      image:
        "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=80",
      capacity: "2 personas",
    },
    {
      id: "hidro",
      name: "Sala de Hidroterapia",
      description:
        "Circuito de agua con jacuzzi, ducha escocesa y sauna seco para rituales de recuperación profunda.",
      image:
        "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1200&q=80",
      capacity: "1 a 6 personas",
    },
  ] satisfies ServiceZone[],
  timeSlots: [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:30",
    "14:30",
    "15:30",
    "16:30",
    "17:30",
    "18:30",
    "19:30",
  ],
  maxPartySize: 6,
  bookingWindowDays: 60,
};
