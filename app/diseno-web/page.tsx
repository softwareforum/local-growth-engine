import type { Metadata } from "next";
import { EditorialGrid } from "@/components/editorial-grid";
import { PageHero } from "@/components/page-hero";
import { Offers } from "@/components/offers";

export const metadata: Metadata = {
  title: "Diseño Web",
  description: "Diseño web premium para negocios locales: webs sin límites, personalizadas y preparadas para convertir.",
  alternates: { canonical: "/diseno-web" }
};

export default function DisenoWebPage() {
  return (
    <main>
      <PageHero
        eyebrow="Diseño Web"
        title="Webs sin límites, claras y hechas para vender mejor"
        description="Creamos webs personalizadas para negocios locales que necesitan presencia, confianza y una vía directa para convertir visitas en contactos."
      />
      <EditorialGrid
        items={[
          {
            title: "Diseño personalizado",
            description: "Una web adaptada al negocio, a sus servicios y a la forma en la que sus clientes deciden."
          },
          {
            title: "Sin plantillas",
            description: "Estructura visual propia, jerarquía clara y una experiencia más premium sin perder cercanía."
          },
          {
            title: "Conversión real",
            description: "Formularios, WhatsApp, llamadas a la acción y contenidos pensados para captar oportunidades."
          }
        ]}
      />
      <Offers />
    </main>
  );
}
