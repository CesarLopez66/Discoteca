import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function Location() {
  return (
    <section
      id="ubicacion"
      className="scroll-mt-24 mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <p className="font-italic text-sm italic text-sage">Visitanos</p>
          <h2 className="mt-3 font-display text-4xl text-cream sm:text-5xl">
            Encontrá tu refugio
          </h2>

          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-4">
              <span className="rounded-full border border-border p-2.5 text-sage">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-cream">{site.address}</p>
                <p className="text-sm text-mist">
                  {site.city}, {site.country}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="rounded-full border border-border p-2.5 text-sage">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-cream">{site.phoneDisplay}</p>
                <p className="text-sm text-mist">Llamadas y WhatsApp</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="rounded-full border border-border p-2.5 text-sage">
                <Mail className="h-4 w-4" />
              </span>
              <p className="text-sm font-medium text-cream">{site.email}</p>
            </div>

            <div className="flex items-start gap-4">
              <span className="rounded-full border border-border p-2.5 text-sage">
                <Clock className="h-4 w-4" />
              </span>
              <div className="space-y-1">
                {site.hours.map((h) => (
                  <p key={h.days} className="text-sm text-mist">
                    <span className="text-cream">{h.days}:</span> {h.hours}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10">
            <Button asChild variant="clay" size="lg">
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                Escribinos por WhatsApp
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="h-96 lg:h-full">
          <div className="h-full overflow-hidden rounded-3xl border border-border shadow-lift">
            <iframe
              src={site.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Mapa de ubicación de ${site.name}`}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
