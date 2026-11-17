import { simulacao } from "@/content/compartilhado";
import { Section, Heading } from "@/components/ui";

const cor = {
  neutro: "text-white",
  custo: "text-mist",
  total: "text-white font-semibold",
  receita: "text-mint font-semibold",
} as const;

export default function Simulacao() {
  return (
    <Section id="simulacao" tone="alt">
      <Heading eyebrow="Simulação" sub={simulacao.subtitulo}>
        {simulacao.titulo}
      </Heading>
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[1.3fr_1fr]">
        <dl className="divide-y divide-mist/10 rounded-2xl border border-mist/15 bg-navy-900/70 px-6">
          {simulacao.linhas.map((l) => (
            <div
              key={l.rotulo}
              className={`flex items-baseline justify-between gap-4 py-4 text-sm sm:text-base ${
                l.tipo === "total" ? "border-t-2 !border-gold-400/40" : ""
              }`}
            >
              <dt className={l.tipo === "total" || l.tipo === "receita" ? "text-white" : "text-mist"}>{l.rotulo}</dt>
              <dd className={`whitespace-nowrap tabular-nums ${cor[l.tipo as keyof typeof cor]}`}>{l.valor}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-gold-400/50 bg-gradient-to-b from-navy-800 to-navy-900 p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">{simulacao.resultado.rotulo}</p>
          <p className="text-gold-gradient mt-3 font-serif text-5xl sm:text-6xl">{simulacao.resultado.valor}</p>
          <p className="mt-2 text-mist">{simulacao.resultado.legenda}</p>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-4xl text-center text-xs text-mist/70">{simulacao.aviso}</p>
    </Section>
  );
}
