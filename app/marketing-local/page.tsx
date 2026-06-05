import type { Metadata } from "next";
import { EditorialGrid } from "@/components/editorial-grid";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Marketing Local",
  description: "Marketing local para negocios que quieren captar más clientes con estrategia, embudos y presencia digital.",
  alternates: { canonical: "/marketing-local" }
};

export default function MarketingLocalPage() {
  return (
    <main>
      <PageHero
        eyebrow="Marketing Local"
        title="Estrategia de crecimiento para negocios de proximidad"
        description="Ordenamos tu presencia digital, tus mensajes, tus ofertas y tus canales para que el marketing tenga dirección."
      />
      <EditorialGrid
        items={[
          {
            title: "Auditoría digital",
            description: "Revisamos web, reputación, competencia y oportunidades para saber qué priorizar."
          },
          {
            title: "Embudos de conversión",
            description: "Creamos caminos claros desde la visita hasta el contacto, la reserva o la venta."
          },
          {
            title: "Campañas con sentido",
            description: "Acciones conectadas a objetivos concretos, no piezas sueltas que no se hablan entre sí."
          }
        ]}
      />
    </main>
  );
}
