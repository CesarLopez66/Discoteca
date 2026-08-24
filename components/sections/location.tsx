import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/button";

export function Location() {
  return (
    <section id="ubicacion" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="font-italic text-sm italic text-sage">Visitanos</p>
          <h2 className="mt-3 font-display text-4xl text-cream sm:text-5xl">
            Encontrá tu refugio
          </h2>

          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
              <div>
                <p className="text-sm font-medium text-cream">{site.address}</p>
                <p className="text-sm text-mist">
                  {site.city}, {site.country}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
              <div>
                <p className="text-sm font-medium text-cream">{site.phoneDisplay}</p>
                <p className="text-sm text-mist">Llamadas y WhatsApp</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
              <p className="text-sm font-medium text-cream">{site.email}</p>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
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
        </div>

        <div className="h-96 overflow-hidden rounded-3xl border border-border lg:h-full">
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
      </div>
    </section>
  );
}
