import { Button } from "@/components/button";
import { Stagger, StaggerItem } from "@/components/motion";
import { offers } from "@/lib/site-data";

export function Offers() {
  return (
    <section className="section-shell py-16">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="mx-auto mb-4 inline-flex rounded-full border-[3px] border-ink bg-yellow px-3 py-2 text-sm font-black shadow-[3px_3px_0_#211035]">
          🎁 Planes especiales
        </p>
        <h2 className="font-display text-4xl font-black leading-none md:text-5xl">Elige tu punto de partida</h2>
        <p className="mt-4 text-lg font-semibold text-ink/75">
          Sin compromisos a largo plazo. Empieza donde puedas y escala cuando quieras.
        </p>
      </div>
      <Stagger className="mx-auto grid w-[min(860px,100%)] gap-6 md:grid-cols-2">
        {offers.map((offer) => (
          <StaggerItem key={offer.title}>
            <article
              className={`relative flex min-h-[430px] flex-col rounded-brand border-[4px] border-ink p-6 shadow-brutal ${
                offer.dark ? "bg-plum text-white shadow-[8px_8px_0_#ff4fa3]" : "bg-white shadow-[8px_8px_0_#8f67ff]"
              }`}
            >
              {offer.badge ? (
                <span className="absolute right-5 top-[-20px] rounded-full border-[3px] border-ink bg-pink px-4 py-2 text-sm font-black text-ink shadow-[4px_4px_0_#211035]">
                  🔥 {offer.badge}
                </span>
              ) : null}
              <span className="mb-5 grid size-12 place-items-center rounded-2xl border-[3px] border-ink bg-turquoise text-2xl shadow-[3px_3px_0_#211035]">
                {offer.icon}
              </span>
              <h3 className="font-display text-2xl font-black leading-none">{offer.title}</h3>
              <p className={`mt-4 text-sm font-semibold leading-relaxed ${offer.dark ? "text-white/82" : "text-ink/72"}`}>
                {offer.description}
              </p>
              <ul className="mt-5 grid gap-2 pl-5 text-sm font-extrabold marker:text-turquoise">
                {offer.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <div className="mb-4 flex flex-wrap items-baseline gap-2">
                  <strong className={`font-display text-5xl font-black ${offer.dark ? "text-yellow" : ""}`}>
                    {offer.price}
                  </strong>
                  {offer.oldPrice ? <del className="font-black text-white/50">{offer.oldPrice}</del> : null}
                  <span className={`text-xs font-bold ${offer.dark ? "text-white/75" : "text-ink/70"}`}>{offer.note}</span>
                </div>
                <Button href="/contacto" variant={offer.dark ? "secondary" : "light"} className="w-full">
                  {offer.dark ? "La quiero 🚀" : "La quiero gratis ✦"}
                </Button>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
