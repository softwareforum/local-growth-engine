import type { Metadata } from "next";
import { Button } from "@/components/button";
import { HeroDashboard } from "@/components/hero-dashboard";
import { HomeScrollEffects } from "@/components/home-scroll-effects";
import { Offers } from "@/components/offers";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services, whatsappUrl } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Haz despegar tu negocio con DESPEGAMOS: estrategia de marketing, webs sin límites y automatizaciones con inteligencia artificial.",
  alternates: { canonical: "/" }
};

const serviceCopyByHref = {
  "/diseno-web": {
    title: "Páginas web sin límites",
    eyebrow: "Diseño Web",
    description: "Webs completas, visuales y pensadas para convertir visitas en contactos reales."
  },
  "/marketing-local": {
    title: "Estrategia de crecimiento y marketing",
    eyebrow: "Marketing Local",
    description: "Ordenamos canales, mensajes, campañas y embudos para que cada acción tenga sentido."
  },
  "/automatizacion-ia": {
    title: "Automatizaciones con IA",
    eyebrow: "Automatización e IA",
    description:
      "Automatizamos respuestas, procesos y seguimiento para que el negocio avance incluso cuando estás ocupado."
  }
};

const premiumServices = services.map((service) => ({
  ...service,
  ...(serviceCopyByHref[service.href as keyof typeof serviceCopyByHref] ?? {})
}));

const processSteps = [
  {
    title: "Analizamos tu negocio",
    description: "Revisamos tu presencia digital, competencia local, mensajes y puntos de fuga antes de proponer nada."
  },
  {
    title: "Diseñamos una propuesta",
    description: "Ordenamos una estrategia clara: web, captación, automatización y próximos pasos con prioridad."
  },
  {
    title: "Personalizamos la web",
    description: "Creamos una presencia digital alineada con tu marca, tus servicios y la forma real de vender."
  },
  {
    title: "La dejamos funcionando",
    description: "Publicamos, conectamos contacto y WhatsApp, y dejamos una base preparada para crecer."
  }
];

const localTrust = [
  "Pensado para negocios locales de Galicia",
  "Mensajes claros para clientes de tu zona",
  "Contacto directo por WhatsApp desde el primer vistazo",
  "Estrategia simple, medible y sin letra pequeña"
];

const projectNames = ["Centro Veterinario Pontevedra", "Rosé Estética", "NOIR Estética", "Esmeralda Belleza"];

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <HomeScrollEffects />

      <section
        data-home-hero
        className="section-shell grid min-h-[calc(100vh-88px)] items-start gap-12 pb-20 pt-10 md:pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:pt-12"
      >
        <Reveal className="lg:-mt-6">
          <h1 className="max-w-4xl font-display text-5xl font-black leading-[1.02] sm:text-6xl md:text-7xl">
            <span className="block text-ink">Tu negocio ya hace las cosas bien.</span>
            <span className="mt-2 block text-plum/55">Ahora toca que internet también lo sepa.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink/70 md:text-xl">
            Diseño web, automatización, inteligencia artificial y marketing local para negocios que quieren crecer sin
            complicarse.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/contacto" className="w-full sm:w-auto">
              Solicitar propuesta
            </Button>
            <Button href="#proceso" variant="secondary" className="w-full sm:w-auto">
              Ver cómo trabajamos
            </Button>
          </div>
          <div className="mt-4 grid gap-2 text-sm font-bold text-ink/70 sm:flex sm:flex-wrap">
            {["Sin permanencia", "Auditoría inicial", "Enfoque local"].map((item) => (
              <span key={item} className="rounded-full border border-ink/10 bg-white/76 px-4 py-2 shadow-sm">
                {item}
              </span>
            ))}
          </div>
        </Reveal>
        <HeroDashboard />
      </section>

      <section className="border-y border-ink/10 bg-ink py-4 text-white">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-8 font-display text-xl font-black text-white/90 md:text-3xl">
          {[
            "Automatizaciones",
            "Estrategia de crecimiento",
            "Auditoría gratis",
            "Leads en piloto automático",
            "Marketing con IA",
            "Webs sin límites",
            "Embudos de conversión"
          ]
            .concat([
              "Automatizaciones",
              "Estrategia de crecimiento",
              "Auditoría gratis",
              "Leads en piloto automático",
              "Marketing con IA",
              "Webs sin límites",
              "Embudos de conversión"
            ])
            .map((item, index) => (
              <span key={`${item}-${index}`} className="whitespace-nowrap">
                {item} <span className="text-turquoise">/</span>
              </span>
            ))}
        </div>
      </section>

      <section className="section-shell py-20">
        <SectionHeading
          eyebrow="Servicios"
          title="Tres palancas para crecer con orden"
          description="No vendemos piezas sueltas. Construimos una base digital completa para que tu negocio se vea mejor, comunique mejor y capte mejor."
        />
        <div data-scroll-accent className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-turquoise/80 to-transparent" />
        <Stagger className="grid gap-6 md:grid-cols-3">
          {premiumServices.map((service, index) => (
            <ServiceCard key={service.title} {...service} index={index} />
          ))}
        </Stagger>
      </section>

      <section id="proceso" className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Proceso"
            title="De una idea dispersa a una presencia digital funcionando"
            description="Trabajamos con un proceso directo para avanzar rápido sin perder criterio estratégico."
          />
          <Stagger className="grid gap-4 md:grid-cols-4">
            {processSteps.map((step, index) => (
              <StaggerItem key={step.title}>
                <article className="h-full rounded-2xl border border-ink/10 bg-gradient-to-b from-white to-slate-50 p-5 shadow-[0_18px_50px_rgba(33,16,53,0.07)]">
                  <span className="grid size-10 place-items-center rounded-full bg-ink text-sm font-black text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-8 font-display text-2xl font-black leading-tight text-ink">{step.title}</h3>
                  <p className="mt-4 text-sm font-medium leading-relaxed text-ink/70">{step.description}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-shell py-20">
        <div className="grid gap-8 rounded-[28px] bg-ink p-6 text-white shadow-[0_34px_90px_rgba(33,16,53,0.2)] md:grid-cols-[0.92fr_1.08fr] md:p-8 lg:p-10">
          <Reveal>
            <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-turquoise">
              Confianza local
            </p>
            <h2 className="font-display text-4xl font-black leading-tight md:text-5xl">
              Entendemos cómo compran los clientes de Galicia
            </h2>
            <p className="mt-5 max-w-2xl font-medium leading-relaxed text-white/70">
              Una web bonita no basta. Tu presencia digital tiene que explicar rápido qué haces, dónde estás, por qué
              confiar en ti y cómo contactar sin fricción.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contacto" variant="dark" className="w-full sm:w-auto">
                Pedir auditoría gratis
              </Button>
              <Button href={whatsappUrl} variant="secondary" className="w-full sm:w-auto">
                WhatsApp
              </Button>
            </div>
          </Reveal>
          <Stagger className="grid content-start gap-3">
            {localTrust.map((item) => (
              <StaggerItem key={item}>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 font-bold text-white/80">
                  {item}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-shell py-20">
        <SectionHeading
          eyebrow="Proyectos"
          title="Negocios locales con una presencia digital más clara"
          description="Trabajos orientados a explicar mejor, generar confianza y facilitar el contacto desde el primer vistazo."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {projectNames.map((project, index) => (
            <Reveal key={project} delay={index * 0.05}>
              <article className="grid h-full gap-5 rounded-2xl border border-ink/10 bg-white p-5 shadow-[0_18px_55px_rgba(33,16,53,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(33,16,53,0.13)] sm:grid-cols-[0.85fr_1fr]">
                <div className="grid min-h-40 place-items-end rounded-xl bg-gradient-to-br from-ink via-plum to-turquoise/80 p-4">
                  <span className="rounded-full bg-white px-3 py-2 text-sm font-black text-ink">{project}</span>
                </div>
                <div className="self-center">
                  <h3 className="font-display text-2xl font-black leading-tight text-ink md:text-3xl">{project}</h3>
                  <p className="mt-4 font-medium leading-relaxed text-ink/70">
                    Presencia digital cuidada, estructura comercial y contacto directo desde el primer vistazo.
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-ink via-plum to-ink py-20 text-white">
        <div className="section-shell grid gap-8 md:grid-cols-[1fr_280px] md:items-center">
          <Reveal>
            <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-turquoise">
              Consultoría estratégica
            </p>
            <h2 className="max-w-4xl font-display text-4xl font-black leading-tight md:text-5xl">
              Primero entendemos tu negocio. Después diseñamos el plan.
            </h2>
            <p className="mt-5 max-w-3xl font-medium leading-relaxed text-white/70">
              La primera sesión es gratuita: 15 minutos para revisar tu punto de partida, detectar bloqueos y ordenar
              los próximos pasos. Después, la consultoría estratégica tiene un coste de 100 €/hora.
            </p>
          </Reveal>
          <Reveal className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-[0_22px_60px_rgba(0,0,0,0.2)] backdrop-blur">
            <span className="font-bold text-white/70">Primera sesión</span>
            <strong className="block font-display text-5xl font-black text-white">Gratis</strong>
            <small className="font-bold text-turquoise">15 minutos</small>
            <hr className="my-4 border-white/10" />
            <span className="font-bold text-white/70">Después</span>
            <strong className="block font-display text-3xl font-black text-white">100 €/hora</strong>
          </Reveal>
        </div>
      </section>

      <Offers />

      <section className="section-shell pb-20 pt-6">
        <div className="grid gap-8 rounded-[28px] border border-ink/10 bg-white p-6 shadow-[0_24px_70px_rgba(33,16,53,0.1)] md:grid-cols-[1fr_340px] md:items-center md:p-8">
          <Reveal>
            <p className="eyebrow mb-4">De regalo, totalmente gratis</p>
            <h2 className="max-w-3xl font-display text-4xl font-black leading-tight text-ink md:text-5xl">
              Auditoría de tu marca digital + estrategia de marketing personalizada
            </h2>
            <p className="mt-5 max-w-2xl font-medium leading-relaxed text-ink/70">
              Analizamos tu presencia online, tu competencia y tu reputación. Te entregamos un plan de marketing
              personalizado para tu negocio.
            </p>
          </Reveal>
          <Reveal>
            <Button href="/contacto" className="w-full">
              Quiero mi auditoría gratis
            </Button>
            <p className="mt-3 text-center text-sm font-extrabold text-ink/60">Sin compromiso ni pago</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
