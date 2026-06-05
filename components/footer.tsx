import Link from "next/link";
import { email, navItems, whatsappUrl } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t-[4px] border-ink bg-ink py-10 text-white">
      <div className="section-shell grid gap-8 md:grid-cols-[1fr_1.4fr_1fr] md:items-start">
        <Link href="/" className="inline-flex items-center gap-2 font-display text-xl font-black uppercase">
          <span className="text-3xl">🚀</span>
          <span>Despegamos</span>
        </Link>
        <nav className="grid grid-cols-2 gap-3 text-sm font-bold sm:grid-cols-4" aria-label="Footer">
          {navItems.slice(1).map((item) => (
            <Link key={item.href} href={item.href} className="text-white/75 transition hover:text-yellow">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm font-semibold text-white/75 md:text-right">
          <p>despegamos.es</p>
          <p>
            <a href={`mailto:${email}`} className="hover:text-yellow">
              {email}
            </a>
          </p>
          <p>
            <a href={whatsappUrl} className="hover:text-yellow">
              WhatsApp 605 557 999
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
