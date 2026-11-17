/** Blocos reaproveitados pelas seções de Mentoria e Assessoria. */
import type { Oferta } from "@/content/site";
import { Check, Cross, CtaWhatsApp } from "@/components/ui";

export function ParaQuem({
  titulo,
  sim,
  nao,
}: {
  titulo: string;
  sim: readonly string[];
  nao: readonly string[];
}) {
  return (
    <div>
      <h3 className="mb-6 text-center font-serif text-2xl text-white sm:text-3xl">{titulo}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-mint/25 bg-mint/[0.04] p-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-mint">É para quem</p>
          <ul className="space-y-3">
            {sim.map((s) => (
              <li key={s} className="flex gap-3 text-white">
                <Check />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-coral/25 bg-coral/[0.04] p-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-coral">Não é para quem</p>
          <ul className="space-y-3">
            {nao.map((s) => (
              <li key={s} className="flex gap-3 text-mist">
                <Cross />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function Investimento({
  oferta,
  nome,
  preco,
  escassez,
  comparativos,
  cta,
}: {
  oferta: Oferta;
  nome: string;
  preco: string;
  escassez: string;
  comparativos: readonly { titulo: string; texto: string }[];
  cta: string;
}) {
  return (
    <div className="grid overflow-hidden rounded-2xl border border-gold-400/40 bg-navy-900/80 md:grid-cols-[1fr_1.2fr]">
      <div className="flex flex-col items-center justify-center border-b border-gold-400/20 p-8 text-center md:border-b-0 md:border-r">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Seu investimento</p>
        <p className="mt-3 text-mist">{nome}</p>
        <p className="mt-2 font-serif text-5xl text-white sm:text-6xl">{preco}</p>
        <p className="mt-4 max-w-xs text-sm text-gold-300">{escassez}</p>
      </div>
      <div className="flex flex-col justify-center gap-5 p-8">
        {comparativos.map((c) => (
          <div key={c.titulo}>
            <p className="font-semibold text-white">{c.titulo}</p>
            <p className="mt-1 text-sm text-mist">{c.texto}</p>
          </div>
        ))}
        <CtaWhatsApp oferta={oferta} className="mt-2">
          {cta} →
        </CtaWhatsApp>
      </div>
    </div>
  );
}
