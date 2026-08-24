import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { NewsletterForm } from "@/components/newsletter-form";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-night">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo markSize={36} showTagline />
            <p className="mt-4 text-sm leading-relaxed text-mist">
              {site.descriptionShort}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border p-2 text-cream/80 transition-colors hover:border-sage/60 hover:text-sage"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden>
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
                </svg>
              </a>
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border p-2 text-cream/80 transition-colors hover:border-sage/60 hover:text-sage"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden>
                  <path
                    d="M14 9h2.5V6H14c-1.93 0-3.5 1.57-3.5 3.5V11H8v3h2.5v6h3v-6H16l.5-3h-3V9.6c0-.33.27-.6.5-.6Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-mist">
              Explorar
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-cream/85">
              <Link href="/" className="hover:text-sage">Inicio</Link>
              <Link href="/tratamientos" className="hover:text-sage">Tratamientos</Link>
              <Link href="/reserva" className="hover:text-sage">Reservar</Link>
              <Link href="/#ubicacion" className="hover:text-sage">Ubicación</Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-mist">
              Contacto
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-cream/85">
              <p>{site.address}</p>
              <p>{site.phoneDisplay}</p>
              <p>{site.email}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-mist">
              Newsletter
            </p>
            <p className="mt-4 text-sm text-mist">
              Recibí novedades y beneficios exclusivos.
            </p>
            <div className="mt-4">
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-mist sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
          </p>
          <p>Sitio de demostración — funcionalidad simulada, sin backend real.</p>
        </div>
      </div>
    </footer>
  );
}
