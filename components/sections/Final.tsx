import Image from "next/image";
import { site, linkInstagram, linkWhatsApp } from "@/content/site";
import { CtaWhatsApp, WhatsAppIcon } from "@/components/ui";

export function CtaFinal() {
  return (
    <section className="relative overflow-hidden bg-navy-950 px-5 py-20 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(50% 60% at 50% 100%, rgba(230,184,92,.12), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-2xl">
        <h2 className="font-serif text-3xl text-white sm:text-4xl">
          O próximo bom negócio passa rápido. <span className="text-gold-gradient italic">Esteja preparado.</span>
        </h2>
        <p className="mt-4 text-mist">
          Mentoria com só 5 vagas por turma. Assessoria com poucos clientes por vez. Fale comigo e descubra qual caminho é o
          seu.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <CtaWhatsApp oferta="mentoria" variant="outline">
            Quero aprender
          </CtaWhatsApp>
          <CtaWhatsApp oferta="assessoria">Quero que façam por mim</CtaWhatsApp>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-gold-400/15 bg-navy-950 px-5 pb-24 pt-10 text-sm text-mist/70 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <Image src="/img/logo-msl.webp" alt="MSL Marcelo Lima" width={635} height={339} className="h-12 w-auto" />
        <p className="max-w-md text-center text-xs md:text-right">
          Os valores apresentados são exemplos ilustrativos e não constituem promessa de resultado. Valores reais variam por
          imóvel, edital e mercado.
        </p>
      </div>
      <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-2 text-xs md:flex-row">
        <p>
          © {new Date().getFullYear()} {site.nome} · Mentoria e Assessoria em Leilões
        </p>
        <a href={linkInstagram()} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
          Instagram
        </a>
      </div>
    </footer>
  );
}

/** Botão fixo do WhatsApp (mobile e desktop). */
export function WhatsAppFlutuante() {
  return (
    <a
      href={linkWhatsApp("geral")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Marcelo no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/40 transition hover:scale-105"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
