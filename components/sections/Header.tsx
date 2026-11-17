import Image from "next/image";
import { CtaWhatsApp } from "@/components/ui";

const links = [
  { href: "#mentoria", label: "Mentoria" },
  { href: "#assessoria", label: "Assessoria" },
  { href: "#simulacao", label: "Simulação" },
  { href: "#faq", label: "Dúvidas" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gold-400/15 bg-navy-900/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#topo" aria-label="Marcelo Lima, início" className="shrink-0">
          <Image src="/img/logo-msl.webp" alt="MSL Marcelo Lima" width={635} height={339} className="h-11 w-auto" priority />
        </a>
        <nav className="hidden items-center gap-7 text-sm text-mist md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-gold-300">
              {l.label}
            </a>
          ))}
        </nav>
        <CtaWhatsApp className="!min-h-10 !px-4 !py-2 !text-xs sm:!text-sm">Diagnóstico grátis</CtaWhatsApp>
      </div>
    </header>
  );
}
