"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/button";
import { whatsappUrl } from "@/lib/site-data";

export function ContactForm() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [message, setMessage] = useState("");

  const waHref = useMemo(() => {
    const text = `Hola, soy ${name || "[nombre]"} de ${business || "[negocio]"}. ${message || "Quiero una consultoría gratis con DESPEGAMOS."}`;
    return `${whatsappUrl}?text=${encodeURIComponent(text)}`;
  }, [business, message, name]);

  return (
    <form
      className="rounded-[28px] border border-ink/10 bg-white/90 p-6 shadow-[0_22px_60px_rgba(33,16,53,0.1)] backdrop-blur"
      action={`mailto:hola@despegamos.es`}
      method="post"
    >
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-extrabold text-ink/80">
          Nombre
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="focus-ring rounded-2xl border border-ink/10 bg-slate-50/80 px-4 py-3 font-semibold text-ink shadow-inner outline-none transition duration-200 placeholder:text-ink/35 hover:border-turquoise/45 focus:border-turquoise/70 focus:bg-white"
            name="name"
            placeholder="Tu nombre"
          />
        </label>
        <label className="grid gap-2 text-sm font-extrabold text-ink/80">
          Negocio
          <input
            value={business}
            onChange={(event) => setBusiness(event.target.value)}
            className="focus-ring rounded-2xl border border-ink/10 bg-slate-50/80 px-4 py-3 font-semibold text-ink shadow-inner outline-none transition duration-200 placeholder:text-ink/35 hover:border-turquoise/45 focus:border-turquoise/70 focus:bg-white"
            name="business"
            placeholder="Nombre de tu negocio"
          />
        </label>
        <label className="grid gap-2 text-sm font-extrabold text-ink/80">
          Qué necesitas
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="focus-ring min-h-32 resize-none rounded-2xl border border-ink/10 bg-slate-50/80 px-4 py-3 font-semibold text-ink shadow-inner outline-none transition duration-200 placeholder:text-ink/35 hover:border-turquoise/45 focus:border-turquoise/70 focus:bg-white"
            name="message"
            placeholder="Web, marketing, IA, auditoría..."
          />
        </label>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Button href={waHref} variant="secondary">
          WhatsApp
        </Button>
        <button
          type="submit"
          className="focus-ring min-h-12 rounded-full border border-transparent bg-ink px-5 text-sm font-extrabold text-white shadow-[0_18px_45px_rgba(33,16,53,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-plum"
        >
          Enviar email
        </button>
      </div>
    </form>
  );
}
