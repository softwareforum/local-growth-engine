import { Reveal } from "@/components/motion";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
};

export function SectionHeading({ eyebrow, title, description, center = false }: SectionHeadingProps) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p
        className={`eyebrow mb-4 ${
          center ? "mx-auto" : ""
        }`}
      >
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-black leading-[1.02] text-ink md:text-6xl">{title}</h2>
      {description ? <p className="mt-5 text-lg font-medium leading-relaxed text-ink/70">{description}</p> : null}
    </Reveal>
  );
}
