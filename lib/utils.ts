import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { levels } from "@/data/treatments";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export function levelInfo(level: 1 | 2 | 3) {
  return levels.find((l) => l.id === level) ?? levels[0];
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}
