export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Marina Costa",
    role: "Cliente frecuente",
    quote:
      "Entrar a Solaz es como apretar un botón de pausa en la ciudad. El masaje ayurvédico cambió mi forma de descansar los domingos.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "2",
    name: "Julián Ferreyra",
    role: "Ritual en pareja",
    quote:
      "Fuimos a celebrar nuestro aniversario a la Suite de Pareja y fue exactamente lo que necesitábamos. Atención impecable de principio a fin.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "3",
    name: "Camila Rossi",
    role: "Facial de Oro 24K",
    quote:
      "Mi piel nunca lució tan luminosa. El equipo te explica cada paso y el ambiente es de una calma que se siente apenas entrás.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "4",
    name: "Nicolás Duarte",
    role: "Circuito de Hidroterapia",
    quote:
      "Voy después de cada maratón de trabajo. El circuito de agua es adictivo y el staff siempre atento a cómo te sentís.",
    rating: 4,
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
  },
];
