import Image from "next/image";
import { hero } from "@/content/compartilhado";
import { CtaWhatsApp } from "@/components/ui";

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-navy-950 px-5 pb-16 pt-12 sm:pb-24 sm:pt-20">
      {/* fundo: brilhos em azul e dourado, inspirados na capa dos slides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 85% 10%, rgba(22,59,120,.75), transparent 70%), radial-gradient(50% 40% at 0% 100%, rgba(11,42,92,.9), transparent 70%), radial-gradient(30% 20% at 100% 100%, rgba(230,184,92,.12), transparent 70%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-300">
            {hero.selo}
          </p>
          <h1 className="font-serif text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            {hero.titulo} <span className="text-gold-gradient italic">{hero.tituloDestaque}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">{hero.subtitulo}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaWhatsApp>{hero.ctaPrincipal}</CtaWhatsApp>
            <a
              href="#escolha"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-mist/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-gold-400/60 sm:text-base"
            >
              {hero.ctaSecundario}
            </a>
          </div>
          <p className="mt-8 flex items-start gap-3 text-sm text-mist/80">
            <span className="mt-2 h-px w-8 shrink-0 bg-gold-400" />
            {hero.credencial}
          </p>
        </div>
        <div className="relative mx-auto hidden w-full max-w-sm md:block">
          <div className="gold-line mb-8" />
          <Image src="/img/logo-msl.webp" alt="" width={635} height={339} className="w-full" priority />
          <div className="gold-line mt-8" />
        </div>
      </div>
    </section>
  );
}
