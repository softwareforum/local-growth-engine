import type { Metadata } from "next";
import { EditorialGrid } from "@/components/editorial-grid";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Sobre Nosotros",
  description: "DESPEGAMOS es una agencia creativa tecnológica para negocios locales que quieren crecer con claridad.",
  alternates: { canonical: "/sobre-nosotros" }
};

export default function SobreNosotrosPage() {
  return (
    <main>
      <PageHero
        eyebrow="Sobre Nosotros"
        title="Una agencia cercana para negocios que quieren crecer de verdad"
        description="DESPEGAMOS combina estrategia, diseño, marketing e IA con una forma de trabajar clara, directa y orientada a resultados."
      />
      <EditorialGrid
        items={[
          {
            title: "Sin humo",
            description: "Explicamos qué hacemos, por qué lo hacemos y cómo se conecta con el crecimiento del negocio."
          },
          {
            title: "Sin plantillas",
            description: "Cada negocio necesita una estructura, un mensaje y un sistema que encaje con su realidad."
          },
          {
            title: "Con resultados",
            description: "Priorizamos claridad comercial, captación y procesos que ayuden a vender mejor."
          }
        ]}
      />
    </main>
  );
}
