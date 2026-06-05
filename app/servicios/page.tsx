import type { Metadata } from "next";
import { EditorialGrid } from "@/components/editorial-grid";
import { PageHero } from "@/components/page-hero";
import { Offers } from "@/components/offers";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Servicios de DESPEGAMOS: diseño web, marketing local, estrategia digital y automatizaciones con IA.",
  alternates: { canonical: "/servicios" }
};

export default function ServiciosPage() {
  return (
    <main>
      <PageHero
        eyebrow="Servicios"
        title="El sistema completo para que tu negocio crezca"
        description="Unimos web, estrategia, marketing e inteligencia artificial para construir una presencia digital clara, útil y orientada a resultados."
      />
      <EditorialGrid items={services} />
      <Offers />
    </main>
  );
}
