import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://despegamos.es"),
  title: {
    default: "DESPEGAMOS | Agencia digital con marketing, web e IA",
    template: "%s | DESPEGAMOS"
  },
  description:
    "DESPEGAMOS ayuda a negocios locales a crecer con diseño web, marketing digital, estrategia, inteligencia artificial y automatización.",
  openGraph: {
    title: "DESPEGAMOS",
    description: "Marketing + IA para negocios locales que quieren crecer.",
    url: "https://despegamos.es",
    siteName: "DESPEGAMOS",
    locale: "es_ES",
    type: "website"
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
