import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/motion";
import { projects } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Proyectos y casos de DESPEGAMOS para negocios locales: veterinaria, estética y belleza.",
  alternates: { canonical: "/proyectos" }
};

export default function ProyectosPage() {
  return (
    <main>
      <PageHero
        eyebrow="Proyectos"
        title="Webs que ya están despegando"
        description="Casos locales con una presentación más clara, comercial y preparada para captar contactos."
      />
      <section className="section-shell grid gap-5 pb-16 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project} delay={index * 0.06}>
            <article className="rounded-brand border-[4px] border-ink bg-white p-5 shadow-brutal">
              <div className="mb-5 grid min-h-52 place-items-end rounded-2xl border-[3px] border-ink bg-gradient-to-br from-turquoise via-white to-pink p-5">
                <span className="rounded-full border-[3px] border-ink bg-white px-4 py-2 font-black">{project}</span>
              </div>
              <h2 className="font-display text-3xl font-black leading-none">{project}</h2>
              <p className="mt-4 font-semibold leading-relaxed text-ink/72">
                Diseño visual, estructura comercial y contacto directo desde el primer vistazo.
              </p>
            </article>
          </Reveal>
        ))}
      </section>
    </main>
  );
}
