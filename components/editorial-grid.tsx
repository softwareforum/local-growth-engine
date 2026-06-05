import { Stagger, StaggerItem } from "@/components/motion";

type EditorialGridProps = {
  items: Array<{
    title: string;
    description: string;
  }>;
};

export function EditorialGrid({ items }: EditorialGridProps) {
  return (
    <Stagger className="section-shell grid gap-6 pb-20 md:grid-cols-3">
      {items.map((item, index) => (
        <StaggerItem key={item.title}>
          <article className="group relative min-h-[250px] overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_18px_55px_rgba(33,16,53,0.08)] transition duration-300 hover:-translate-y-1 hover:border-turquoise/50 hover:shadow-[0_26px_70px_rgba(33,16,53,0.14)]">
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-turquoise via-pink to-plum opacity-80" />
            <span className="grid size-11 place-items-center rounded-full border border-ink/10 bg-ink text-sm font-black text-white shadow-[0_12px_28px_rgba(33,16,53,0.18)]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className="mt-9 font-display text-3xl font-black leading-tight text-ink">{item.title}</h2>
            <p className="mt-4 font-medium leading-relaxed text-ink/70">{item.description}</p>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
