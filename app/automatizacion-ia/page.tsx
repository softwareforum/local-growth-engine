import type { Metadata } from "next";
import { EditorialGrid } from "@/components/editorial-grid";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Automatización e IA",
  description: "Automatizaciones con inteligencia artificial para responder, organizar y hacer seguimiento de clientes.",
  alternates: { canonical: "/automatizacion-ia" }
};

export default function AutomatizacionIaPage() {
  return (
    <main>
      <PageHero
        eyebrow="Automatización e IA"
        title="Procesos más ligeros, respuestas más rápidas y seguimiento constante"
        description="Aplicamos inteligencia artificial y automatización donde tiene sentido: atención, captación, seguimiento y tareas repetitivas."
      />
      <EditorialGrid
        items={[
          {
            title: "Respuestas 24/7",
            description: "Flujos conectables a WhatsApp, email o formularios para atender mejor sin saturar al equipo."
          },
          {
            title: "Leads ordenados",
            description: "Captación, clasificación y seguimiento para que ninguna oportunidad se pierda por falta de tiempo."
          },
          {
            title: "Operativa simple",
            description: "Automatizaciones útiles, comprensibles y diseñadas para negocios locales, no sistemas imposibles."
          }
        ]}
      />
    </main>
  );
}
