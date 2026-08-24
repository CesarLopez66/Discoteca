import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { TreatmentsCatalog } from "@/components/treatments-catalog";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Tratamientos — ${site.name}`,
  description: "Explorá todos los masajes, rituales y tratamientos de Solaz Spa & Bienestar.",
};

export default function TratamientosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-italic text-sm italic text-sage">Catálogo completo</p>
            <h1 className="mt-3 font-display text-4xl text-cream sm:text-5xl">
              Tratamientos & Rituales
            </h1>
            <p className="mt-4 text-base text-mist">
              Elegí el ritual que tu cuerpo necesita hoy. Filtrá por categoría y
              reservá en minutos.
            </p>
          </div>

          <div className="mt-14">
            <TreatmentsCatalog />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
