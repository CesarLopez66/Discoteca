import Link from "next/link";
import Image from "next/image";
import { Treatment } from "@/data/treatments";
import { Badge } from "@/components/ui/badge";
import { formatDuration, formatPrice, levelInfo } from "@/lib/utils";

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  const level = levelInfo(treatment.level);

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card/40 transition-all duration-500 hover:-translate-y-1 hover:border-sage/40 hover:shadow-lift">
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={treatment.image}
          alt={treatment.name}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/90 to-transparent" />
        <div className="absolute right-4 top-4">
          <Badge>{level.emoji} {level.label}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <h3 className="font-display text-2xl text-cream">{treatment.name}</h3>
          {treatment.originName && (
            <p className="font-italic text-sm italic text-sage">
              {treatment.originName}
            </p>
          )}
        </div>

        <p className="flex-1 text-sm leading-relaxed text-mist">
          {treatment.descriptionShort}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {treatment.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-border pt-4">
          <div>
            <p className="font-display text-xl text-cream">
              {formatPrice(treatment.price)}
            </p>
            <p className="text-xs text-mist">{formatDuration(treatment.duration)}</p>
          </div>
          <Link
            href={`/reserva?tratamiento=${treatment.id}`}
            className="rounded-full border border-sage/40 px-4 py-2 text-xs font-medium tracking-wide text-sage transition-colors hover:bg-sage hover:text-ink"
          >
            Reservar
          </Link>
        </div>
      </div>
    </div>
  );
}
