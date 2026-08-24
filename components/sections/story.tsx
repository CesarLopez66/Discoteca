import Image from "next/image";
import { site } from "@/data/site";
import { Reveal } from "@/components/motion/reveal";

export function Story() {
  return (
    <section
      id="historia"
      className="scroll-mt-24 mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="font-italic text-sm italic text-sage">Nuestra historia</p>
          <h2 className="mt-3 font-display text-4xl text-cream sm:text-5xl">
            Un ritual, no un lujo
          </h2>
          <p className="mt-6 text-base leading-relaxed text-mist">
            {site.descriptionLong}
          </p>
          <div className="gold-line my-8" />
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="font-display text-3xl text-sage">12+</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-mist">
                Años de experiencia
              </p>
            </div>
            <div>
              <p className="font-display text-3xl text-sage">18</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-mist">
                Rituales y tratamientos
              </p>
            </div>
            <div>
              <p className="font-display text-3xl text-sage">4</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-mist">
                Espacios exclusivos
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-2 gap-4">
            <div className="arch-frame group relative col-span-2 h-64 overflow-hidden">
              <Image
                src={site.storyImages[0]}
                alt="Solaz Spa"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="group relative h-48 overflow-hidden rounded-2xl">
              <Image
                src={site.storyImages[1]}
                alt="Solaz Spa"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="group relative h-48 overflow-hidden rounded-2xl">
              <Image
                src={site.storyImages[2]}
                alt="Solaz Spa"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
