"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroDashboard() {
  const reduce = useReducedMotion();
  const metrics = ["4.9 ★★★★★", "+43% consultas", "24/7 respuestas"];
  const tags = ["Web", "Marketing", "IA"];

  return (
    <motion.div
      data-parallax="hero-mockup"
      className="relative overflow-hidden rounded-[28px] border border-white/70 bg-white/90 p-4 shadow-[0_28px_72px_rgba(33,16,53,0.13)] backdrop-blur-xl sm:p-5 lg:-mt-4"
      initial={reduce ? false : { opacity: 0, y: 30, rotate: 0.8 }}
      animate={reduce ? undefined : { opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    >
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-turquoise/10 via-pink/5 to-plum/10" />
      <div className="relative rounded-[22px] border border-ink/10 bg-white p-4 shadow-[0_18px_48px_rgba(33,16,53,0.08)] sm:p-5">
        <div className="mb-6 flex items-center justify-between rounded-full border border-ink/10 bg-slate-50/75 px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-ink text-[10px] font-black text-white">
              D
            </span>
            <span className="text-xs font-black text-ink/70">Negocio local</span>
          </div>
          <div className="hidden items-center gap-1.5 sm:flex">
            {tags.map((tag) => (
              <span key={tag} className="rounded-full bg-white px-2.5 py-1 text-[11px] font-black text-ink/55 shadow-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-gradient-to-br from-white via-slate-50 to-turquoise/8 p-5 sm:p-6">
          <div className="grid gap-7 sm:grid-cols-[1fr_0.76fr] sm:items-center">
            <div className="min-w-0">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-plum/55">Presencia digital</p>
              <strong className="mt-3 block max-w-sm font-display text-3xl font-black leading-[1] text-ink sm:text-4xl">
                Web lista para captar clientes
              </strong>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-ink px-4 py-2 text-xs font-black text-white shadow-[0_12px_28px_rgba(33,16,53,0.18)]">
                  Reservar
                </span>
                <span className="rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-black text-ink shadow-sm">
                  WhatsApp
                </span>
              </div>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[160px]">
              <div className="absolute inset-2 rounded-full border border-plum/15" />
              <div className="absolute inset-6 rounded-full bg-gradient-to-br from-ink via-plum to-turquoise/75 shadow-[0_16px_38px_rgba(33,16,53,0.18)]" />
              <div className="absolute inset-12 rounded-full border border-white/25 bg-white/15 backdrop-blur" />
              <span className="absolute -left-3 top-8 rounded-2xl border border-white/75 bg-white/95 px-3 py-2 text-[11px] font-black text-ink shadow-[0_12px_26px_rgba(33,16,53,0.1)]">
                +43%
              </span>
              <span className="absolute bottom-1 right-1 rounded-2xl border border-white/75 bg-white/95 px-3 py-2 text-[11px] font-black text-ink shadow-[0_12px_26px_rgba(33,16,53,0.1)]">
                24/7
              </span>
              <div className="absolute right-4 top-5 grid size-8 place-items-center rounded-full bg-white text-xs font-black text-plum shadow-[0_12px_26px_rgba(33,16,53,0.1)]">
                IA
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric} className="rounded-2xl border border-ink/10 bg-white/90 p-3 shadow-sm">
              <span className="block text-center text-xs font-black text-ink sm:text-[13px]">{metric}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 sm:hidden">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full border border-ink/10 bg-slate-50 px-3 py-1.5 text-xs font-black text-ink/65">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
