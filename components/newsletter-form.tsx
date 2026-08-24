"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { subscribeSchema, SubscribeInput } from "@/lib/validations/reservation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SubscribeInput>({
    resolver: zodResolver(subscribeSchema),
  });

  async function onSubmit() {
    setStatus("loading");
    // Simulación de envío: no hay backend real conectado.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("done");
    reset();
    setTimeout(() => setStatus("idle"), 4000);
  }

  if (status === "done") {
    return (
      <div className="flex items-center gap-2 text-sm text-sage">
        <Check className="h-4 w-4" />
        ¡Listo! Te vamos a escribir pronto.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <Input
          type="email"
          placeholder="tu@email.com"
          {...register("email")}
          className="bg-ink/60"
        />
        <Button type="submit" size="sm" disabled={status === "loading"}>
          {status === "loading" ? "..." : "Sumarme"}
        </Button>
      </div>
      {errors.email && (
        <p className="text-xs text-clay">{errors.email.message}</p>
      )}
    </form>
  );
}
