import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export function Testimonials() {
  return (
    <section className="bg-night py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="font-italic text-sm italic text-sage">Testimonios</p>
          <h2 className="mt-3 font-display text-4xl text-cream sm:text-5xl">
            Palabras de quienes ya hicieron su pausa
          </h2>
        </Reveal>

        <RevealGroup className="mt-16 grid gap-6 sm:grid-cols-2" stagger={0.1}>
          {testimonials.map((testimonial) => (
            <RevealItem key={testimonial.id}>
              <div className="relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-card/40 p-8 transition-colors duration-500 hover:border-sage/30">
                <Quote className="h-8 w-8 text-sage/40" />
                <p className="flex-1 text-base leading-relaxed text-cream/90">
                  “{testimonial.quote}”
                </p>
                <div className="flex items-center gap-1 text-amber">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber" />
                  ))}
                </div>
                <div className="flex items-center gap-3 border-t border-border pt-4">
                  <div className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-sage/30">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-cream">{testimonial.name}</p>
                    <p className="text-xs text-mist">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
