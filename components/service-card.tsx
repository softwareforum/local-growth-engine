import Link from "next/link";
import { StaggerItem } from "@/components/motion";

type ServiceCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  index: number;
};

export function ServiceCard({ eyebrow, title, description, href, index }: ServiceCardProps) {
  return (
    <StaggerItem>
      <Link
        href={href}
        className="group relative block min-h-[280px] overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_18px_55px_rgba(33,16,53,0.08)] transition duration-300 hover:-translate-y-1 hover:border-turquoise/50 hover:shadow-[0_26px_70px_rgba(33,16,53,0.14)]"
      >
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-turquoise via-pink to-plum opacity-80" />
        <div className="mb-12 flex items-center justify-between gap-4">
          <span className="grid size-11 place-items-center rounded-full border border-ink/10 bg-ink text-sm font-black text-white shadow-[0_12px_28px_rgba(33,16,53,0.18)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="rounded-full bg-turquoise/10 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-plum">
            {eyebrow}
          </span>
        </div>
        <h3 className="font-display text-2xl font-black leading-tight text-ink md:text-3xl">{title}</h3>
        <p className="mt-5 font-medium leading-relaxed text-ink/70">{description}</p>
        <span className="mt-8 inline-flex items-center text-sm font-extrabold text-plum transition group-hover:translate-x-1 group-hover:text-pink">
          Ver servicio
          <span className="ml-2" aria-hidden="true">
            -&gt;
          </span>
        </span>
      </Link>
    </StaggerItem>
  );
}
