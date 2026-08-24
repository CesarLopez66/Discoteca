import { z } from "zod";

export const reservationSchema = z.object({
  date: z.string().min(1, "Elegí una fecha"),
  time: z.string().min(1, "Elegí un horario"),
  partySize: z
    .number({ invalid_type_error: "Indicá la cantidad de personas" })
    .min(1, "Mínimo 1 persona")
    .max(6, "Máximo 6 personas"),
  zoneId: z.string().min(1, "Elegí un espacio"),
  treatmentId: z.string().optional(),
  name: z.string().min(2, "Ingresá tu nombre completo"),
  email: z.string().email("Ingresá un email válido"),
  phone: z.string().min(6, "Ingresá un teléfono de contacto"),
  notes: z.string().max(400, "Máximo 400 caracteres").optional(),
});

export type ReservationInput = z.infer<typeof reservationSchema>;

export const subscribeSchema = z.object({
  email: z.string().email("Ingresá un email válido"),
});

export type SubscribeInput = z.infer<typeof subscribeSchema>;
