"use client";

import { useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarCheck, PartyPopper, Clock, Users, MapPin } from "lucide-react";
import { reservationSchema, ReservationInput } from "@/lib/validations/reservation";
import { site } from "@/data/site";
import { treatments } from "@/data/treatments";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDuration, formatPrice } from "@/lib/utils";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function maxDateISO() {
  const d = new Date();
  d.setDate(d.getDate() + site.bookingWindowDays);
  return d.toISOString().split("T")[0];
}

export function ReservationForm() {
  const searchParams = useSearchParams();
  const preselectedTreatment = searchParams.get("tratamiento") ?? undefined;

  const [confirmation, setConfirmation] = useState<
    (ReservationInput & { code: string }) | null
  >(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm<ReservationInput>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      treatmentId: preselectedTreatment,
      partySize: 1,
    },
  });

  const watched = watch();
  const selectedTreatment = treatments.find((t) => t.id === watched.treatmentId);
  const selectedZone = site.zones.find((z) => z.id === watched.zoneId);

  async function onSubmit(values: ReservationInput) {
    setSubmitting(true);
    // Reserva simulada: no hay backend real, solo se emula la latencia y
    // se genera un código de confirmación local.
    await new Promise((resolve) => setTimeout(resolve, 1100));
    const code = `SLZ-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({ ...values, code });
    setSubmitting(false);
  }

  if (confirmation) {
    const zone = site.zones.find((z) => z.id === confirmation.zoneId);
    const treatment = treatments.find((t) => t.id === confirmation.treatmentId);

    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-sage/30 bg-sage/5 p-8 sm:p-10">
        <div className="flex items-center gap-3 text-sage">
          <PartyPopper className="h-6 w-6" />
          <p className="text-xs font-medium uppercase tracking-[0.18em]">
            Reserva confirmada (simulada)
          </p>
        </div>
        <h2 className="mt-4 font-display text-3xl text-cream">
          ¡Gracias, {confirmation.name.split(" ")[0]}!
        </h2>
        <p className="mt-2 text-sm text-mist">
          Guardá tu código de reserva. Este sitio es una demo: no se envió
          ningún email ni se conectó a un backend real.
        </p>

        <div className="mt-8 grid gap-4 rounded-2xl border border-border bg-ink/50 p-6 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-widest text-mist">Código</p>
            <p className="mt-1 font-display text-xl text-sage">{confirmation.code}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-mist">Fecha y hora</p>
            <p className="mt-1 text-sm text-cream">
              {confirmation.date} · {confirmation.time}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-mist">Espacio</p>
            <p className="mt-1 text-sm text-cream">{zone?.name ?? "—"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-mist">Personas</p>
            <p className="mt-1 text-sm text-cream">{confirmation.partySize}</p>
          </div>
          {treatment && (
            <div className="sm:col-span-2">
              <p className="text-xs uppercase tracking-widest text-mist">Tratamiento</p>
              <p className="mt-1 text-sm text-cream">
                {treatment.name} · {formatPrice(treatment.price)}
              </p>
            </div>
          )}
          <div className="sm:col-span-2">
            <p className="text-xs uppercase tracking-widest text-mist">Contacto</p>
            <p className="mt-1 text-sm text-cream">
              {confirmation.email} · {confirmation.phone}
            </p>
          </div>
        </div>

        <Button
          className="mt-8"
          variant="outline"
          onClick={() => {
            reset();
            setConfirmation(null);
          }}
        >
          Hacer otra reserva
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5 lg:items-start">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-8 lg:col-span-3"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="date">Fecha</Label>
            <Input
              id="date"
              type="date"
              min={todayISO()}
              max={maxDateISO()}
              {...register("date")}
            />
            {errors.date && <p className="text-xs text-clay">{errors.date.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Horario</Label>
            <Controller
              control={control}
              name="time"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Elegí un horario" />
                  </SelectTrigger>
                  <SelectContent>
                    {site.timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.time && <p className="text-xs text-clay">{errors.time.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Personas</Label>
            <Controller
              control={control}
              name="partySize"
              render={({ field }) => (
                <Select
                  value={field.value ? String(field.value) : undefined}
                  onValueChange={(v) => field.onChange(Number(v))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Cantidad" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: site.maxPartySize }).map((_, i) => (
                      <SelectItem key={i + 1} value={String(i + 1)}>
                        {i + 1} {i === 0 ? "persona" : "personas"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.partySize && (
              <p className="text-xs text-clay">{errors.partySize.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Espacio</Label>
            <Controller
              control={control}
              name="zoneId"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Elegí un espacio" />
                  </SelectTrigger>
                  <SelectContent>
                    {site.zones.map((zone) => (
                      <SelectItem key={zone.id} value={zone.id}>
                        {zone.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.zoneId && <p className="text-xs text-clay">{errors.zoneId.message}</p>}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label>Tratamiento (opcional)</Label>
            <Controller
              control={control}
              name="treatmentId"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sin preferencia" />
                  </SelectTrigger>
                  <SelectContent>
                    {treatments.map((treatment) => (
                      <SelectItem key={treatment.id} value={treatment.id}>
                        {treatment.name} — {formatPrice(treatment.price)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        </div>

        <div className="gold-line" />

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre completo</Label>
            <Input id="name" placeholder="María López" {...register("name")} />
            {errors.name && <p className="text-xs text-clay">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="maria@email.com"
              {...register("email")}
            />
            {errors.email && <p className="text-xs text-clay">{errors.email.message}</p>}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="phone">Teléfono</Label>
            <Input id="phone" placeholder="+54 9 11 ..." {...register("phone")} />
            {errors.phone && <p className="text-xs text-clay">{errors.phone.message}</p>}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="notes">Notas (opcional)</Label>
            <Textarea
              id="notes"
              placeholder="Alergias, preferencias, ocasión especial..."
              {...register("notes")}
            />
            {errors.notes && <p className="text-xs text-clay">{errors.notes.message}</p>}
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          disabled={submitting}
        >
          <CalendarCheck className="h-4 w-4" />
          {submitting ? "Confirmando..." : "Confirmar reserva"}
        </Button>
      </form>

      <div className="lg:sticky lg:top-28 lg:col-span-2">
        <div className="overflow-hidden rounded-3xl border border-border bg-card/40">
          {selectedTreatment ? (
            <div className="relative h-40 w-full">
              <Image
                src={selectedTreatment.image}
                alt={selectedTreatment.name}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
            </div>
          ) : (
            <div className="flex h-40 w-full items-center justify-center bg-gradient-to-br from-sage/10 to-clay/10">
              <p className="font-italic text-sm italic text-mist">
                Tu ritual, a tu medida
              </p>
            </div>
          )}

          <div className="p-6">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-mist">
              Resumen de tu reserva
            </p>
            <h3 className="mt-2 font-display text-2xl text-cream">
              {selectedTreatment ? selectedTreatment.name : "Sin tratamiento elegido"}
            </h3>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-center justify-between text-mist">
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-sage" /> Fecha y horario
                </span>
                <span className="text-cream">
                  {watched.date || "—"}
                  {watched.time ? ` · ${watched.time}` : ""}
                </span>
              </div>
              <div className="flex items-center justify-between text-mist">
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-sage" /> Espacio
                </span>
                <span className="text-cream">{selectedZone?.name ?? "—"}</span>
              </div>
              <div className="flex items-center justify-between text-mist">
                <span className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-sage" /> Personas
                </span>
                <span className="text-cream">{watched.partySize ?? "—"}</span>
              </div>
            </div>

            {selectedTreatment && (
              <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
                <div>
                  <p className="text-xs text-mist">Duración estimada</p>
                  <p className="text-sm text-cream">
                    {formatDuration(selectedTreatment.duration)}
                  </p>
                </div>
                <p className="font-display text-2xl text-sage">
                  {formatPrice(selectedTreatment.price)}
                </p>
              </div>
            )}

            <p className="mt-6 text-xs leading-relaxed text-mist">
              Esta es una simulación: al confirmar no se realiza ningún cargo
              ni se envía información a un servidor real.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
