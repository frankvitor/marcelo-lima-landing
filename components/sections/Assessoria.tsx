import { assessoria } from "@/content/ofertas";
import { Section, Heading, NumberBadge, Check, Cross } from "@/components/ui";
import { ParaQuem, Investimento } from "./blocos";

/** Bloco completo da Assessoria. Pode virar uma página própria (app/assessoria/page.tsx) sem mudanças. */
export default function Assessoria() {
  const { comparacao } = assessoria;
  return (
    <Section id="assessoria" tone="alt">
      <Heading eyebrow={`${assessoria.nome} · “${assessoria.rotuloEscolha}”`} sub={assessoria.resumo}>
        {comparacao.titulo}
      </Heading>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-mist/15 bg-navy-900/50 p-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-mist/80">Sozinho</p>
          <ul className="space-y-3">
            {comparacao.sozinho.map((s) => (
              <li key={s} className="flex gap-3 text-mist">
                <Cross />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-gold-400/40 bg-navy-800/70 p-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Com assessoria</p>
          <ul className="space-y-3">
            {comparacao.comAssessoria.map((s) => (
              <li key={s} className="flex gap-3 text-white">
                <Check />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="mb-8 mt-16 text-center font-serif text-2xl text-white sm:text-3xl">{assessoria.processoTitulo}</h3>
      <ol className="relative grid gap-4 md:grid-cols-5">
        {assessoria.processo.map((p, i) => (
          <li key={p.titulo} className="flex gap-4 rounded-xl border border-mist/10 bg-navy-900/60 p-5 md:flex-col md:gap-3">
            <NumberBadge n={i + 1} />
            <div>
              <h4 className="font-semibold text-white">{p.titulo}</h4>
              <p className="mt-1 text-sm text-mist">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-16">
        <ParaQuem titulo="Esta assessoria é para você?" sim={assessoria.paraQuem} nao={assessoria.naoPara} />
      </div>

      <div className="mt-16">
        <Investimento
          oferta="assessoria"
          nome={assessoria.nome}
          preco={assessoria.preco}
          escassez={assessoria.escassez}
          comparativos={assessoria.comparativos}
          cta={assessoria.ctaVaga}
        />
      </div>
    </Section>
  );
}
