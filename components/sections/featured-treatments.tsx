import Link from "next/link";
import { treatments } from "@/data/treatments";
import { TreatmentCard } from "@/components/treatment-card";
import { Button } from "@/components/ui/button";

export function FeaturedTreatments() {
  const featured = treatments.filter((t) => t.featured).slice(0, 6);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="font-italic text-sm italic text-sage">Tratamientos destacados</p>
        <h2 className="max-w-2xl font-display text-4xl text-cream sm:text-5xl">
          Rituales pensados para cada estado de ánimo
        </h2>
      </div>

      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((treatment) => (
          <TreatmentCard key={treatment.id} treatment={treatment} />
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <Button asChild variant="outline" size="lg">
          <Link href="/tratamientos">Ver todos los tratamientos</Link>
        </Button>
      </div>
    </section>
  );
}
