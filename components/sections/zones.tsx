import Image from "next/image";
import { site } from "@/data/site";

export function Zones() {
  return (
    <section className="bg-night py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-italic text-sm italic text-sage">Nuestros espacios</p>
          <h2 className="mt-3 font-display text-4xl text-cream sm:text-5xl">
            Cuatro ambientes, un mismo silencio
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {site.zones.map((zone) => (
            <div
              key={zone.id}
              className="group relative h-80 overflow-hidden rounded-3xl"
            >
              <Image
                src={zone.image}
                alt={zone.name}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="text-on-media absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl text-cream">{zone.name}</h3>
                <p className="mt-2 text-sm text-cream/85">{zone.description}</p>
                <p className="mt-3 text-xs uppercase tracking-widest text-sage">
                  {zone.capacity}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
