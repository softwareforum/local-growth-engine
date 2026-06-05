import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "light";
  className?: string;
};

const variants = {
  primary: "border-transparent bg-ink text-white shadow-[0_18px_45px_rgba(33,16,53,0.22)] hover:bg-plum",
  secondary:
    "border-turquoise/25 bg-white text-ink shadow-[0_16px_38px_rgba(22,215,210,0.16)] hover:border-turquoise/60 hover:bg-turquoise/10",
  dark: "border-white/15 bg-white text-ink shadow-[0_18px_45px_rgba(0,0,0,0.22)] hover:bg-turquoise",
  light: "border-ink/10 bg-white text-ink shadow-[0_14px_35px_rgba(33,16,53,0.12)] hover:border-plum/25"
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center rounded-full border px-6 text-sm font-extrabold transition duration-300 hover:-translate-y-0.5 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
