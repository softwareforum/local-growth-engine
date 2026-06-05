import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta con DESPEGAMOS para reservar una consultoría gratis o pedir una auditoría digital.",
  alternates: { canonical: "/contacto" }
};

export default function ContactoPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contacto"
        title="¿Listo para despegar?"
        description="Cuéntanos en qué punto está tu negocio y vemos juntos el mejor punto de partida."
      />
      <section className="section-shell grid gap-8 pb-20 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative overflow-hidden rounded-[28px] border border-ink/10 bg-white p-6 shadow-[0_22px_60px_rgba(33,16,53,0.1)]">
          <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-turquoise via-pink to-plum opacity-80" />
          <p className="eyebrow mb-5">Primera sesión</p>
          <h2 className="font-display text-4xl font-black leading-tight text-ink">Consultoría gratis</h2>
          <p className="mt-5 font-medium leading-relaxed text-ink/70">
            Primera sesión gratuita de 15 minutos. Después, la consultoría estratégica tiene un coste de 100 €/hora.
          </p>
          <p className="mt-6 rounded-2xl border border-turquoise/25 bg-turquoise/10 p-4 font-black text-ink shadow-[0_14px_35px_rgba(22,215,210,0.12)]">
            WhatsApp: 605 557 999
          </p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
