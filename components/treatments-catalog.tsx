"use client";

import { useMemo, useState } from "react";
import { categories, treatments, TreatmentCategory } from "@/data/treatments";
import { TreatmentCard } from "@/components/treatment-card";
import { cn } from "@/lib/utils";

export function TreatmentsCatalog() {
  const [active, setActive] = useState<TreatmentCategory | "todos">("todos");

  const filtered = useMemo(() => {
    if (active === "todos") return treatments;
    return treatments.filter((t) => t.category === active);
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setActive("todos")}
          className={cn(
            "rounded-full border px-5 py-2 text-sm transition-colors",
            active === "todos"
              ? "border-sage bg-sage text-ink"
              : "border-border text-cream/80 hover:border-sage/60 hover:text-sage"
          )}
        >
          Todos
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActive(category.id)}
            className={cn(
              "rounded-full border px-5 py-2 text-sm transition-colors",
              active === category.id
                ? "border-sage bg-sage text-ink"
                : "border-border text-cream/80 hover:border-sage/60 hover:text-sage"
            )}
          >
            {category.label}
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-mist">
        {filtered.length} tratamiento{filtered.length !== 1 && "s"} disponible
        {filtered.length !== 1 && "s"}
      </p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((treatment) => (
          <TreatmentCard key={treatment.id} treatment={treatment} />
        ))}
      </div>
    </div>
  );
}
