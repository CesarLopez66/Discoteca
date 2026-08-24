import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ReservationForm } from "@/components/reservation-form";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Reservar — ${site.name}`,
  description: "Reservá tu ritual de bienestar en Solaz Spa & Bienestar.",
};

export default function ReservaPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-italic text-sm italic text-sage">Reservá tu lugar</p>
            <h1 className="mt-3 font-display text-4xl text-cream sm:text-5xl">
              Tu pausa te espera
            </h1>
            <p className="mt-4 text-base text-mist">
              Completá el formulario y confirmamos tu ritual al instante. Esta
              es una demo: la reserva se simula localmente.
            </p>
          </div>

          <div className="mt-14">
            <Suspense fallback={null}>
              <ReservationForm />
            </Suspense>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
