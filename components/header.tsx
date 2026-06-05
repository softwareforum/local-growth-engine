"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/button";
import { navItems } from "@/lib/site-data";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-3 z-50 mx-auto mt-3 flex w-[min(1180px,calc(100%_-_24px))] items-center justify-between gap-4 rounded-full border-[3px] border-ink bg-white/88 px-4 py-3 shadow-[5px_5px_0_#211035] backdrop-blur-xl">
      <Link href="/" className="focus-ring inline-flex items-center gap-2 font-display text-lg font-black uppercase">
        <span className="text-3xl leading-none">🚀</span>
        <span>Despegamos</span>
      </Link>
      <nav className="hidden items-center gap-5 text-sm font-extrabold text-ink/75 lg:flex" aria-label="Principal">
        {navItems.slice(1).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`transition hover:text-pink ${pathname === item.href ? "text-pink" : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Button href="/contacto" className="min-h-10 px-4 text-sm">
        Empieza gratis ✦
      </Button>
    </header>
  );
}
