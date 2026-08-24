"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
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
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex max-w-6xl flex-col items-start px-6 pt-24"
      >
        <motion.div
          variants={item}
          className="mb-6 flex items-center gap-2 rounded-full border border-border bg-ink/50 px-4 py-2 backdrop-blur-sm"
        >
          <div className="flex items-center gap-1 text-amber">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-amber" />
            ))}
          </div>
          <span className="text-xs text-mist">
            {site.rating} · {site.reviewCount} reseñas
          </span>
        </motion.div>

        <motion.p
          variants={item}
          className="font-italic mb-4 text-lg italic text-sage text-on-media"
        >
          {site.tagline}
        </motion.p>
        <motion.h1
          variants={item}
          className="text-on-media max-w-3xl font-display text-5xl leading-[1.05] text-cream sm:text-6xl lg:text-7xl"
        >
          {site.name}
        </motion.h1>
        <motion.p
          variants={item}
          className="text-on-media mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg"
        >
          {site.descriptionShort}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button asChild variant="sage" size="lg">
            <Link href="/reserva">Reservar mi ritual</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/tratamientos">Ver tratamientos</Link>
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 animate-float-slow sm:block"
      >
        <div className="h-10 w-6 rounded-full border border-cream/40 p-1">
          <div className="h-2 w-1 rounded-full bg-cream/70" />
        </div>
      </motion.div>
    </section>
  );
}
