import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={site.heroImage}
          alt={site.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
        <div className="absolute inset-0 bg-spice-radial" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-start px-6 pt-24">
        <div className="mb-6 flex items-center gap-2 rounded-full border border-border bg-ink/50 px-4 py-2 backdrop-blur-sm">
          <div className="flex items-center gap-1 text-amber">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-amber" />
            ))}
          </div>
          <span className="text-xs text-mist">
            {site.rating} · {site.reviewCount} reseñas
          </span>
        </div>

        <p className="font-italic mb-4 text-lg italic text-sage text-on-media">
          {site.tagline}
        </p>
        <h1 className="text-on-media max-w-3xl font-display text-5xl leading-[1.05] text-cream sm:text-6xl lg:text-7xl">
          {site.name}
        </h1>
        <p className="text-on-media mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
          {site.descriptionShort}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button asChild variant="sage" size="lg">
            <Link href="/reserva">Reservar mi ritual</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/tratamientos">Ver tratamientos</Link>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 animate-float-slow sm:block">
        <div className="h-10 w-6 rounded-full border border-cream/40 p-1">
          <div className="h-2 w-1 rounded-full bg-cream/70" />
        </div>
      </div>
    </section>
  );
}
