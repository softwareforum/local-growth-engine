import { Button } from "@/components/button";
import { Reveal } from "@/components/motion";
import { whatsappUrl } from "@/lib/site-data";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ title, description }: PageHeroProps) {
  return (
    <section className="section-shell grid gap-8 py-14 md:grid-cols-[1fr_0.45fr] md:items-end lg:py-18">
      <Reveal>
        <h1 className="max-w-4xl font-display text-5xl font-black leading-[1.02] text-ink md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-xl font-medium leading-relaxed text-ink/70">{description}</p>
      </Reveal>
      <Reveal className="grid gap-3 rounded-[28px] border border-ink/10 bg-white/80 p-4 shadow-[0_22px_60px_rgba(33,16,53,0.1)] backdrop-blur">
        <Button href="/contacto">Reserva consultoría gratis</Button>
        <Button href={whatsappUrl} variant="secondary">
          WhatsApp
        </Button>
      </Reveal>
    </section>
  );
}
