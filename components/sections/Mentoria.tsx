import { mentoria } from "@/content/ofertas";
import { Section, Heading, NumberBadge } from "@/components/ui";
import { ParaQuem, Investimento } from "./blocos";

/** Bloco completo da Mentoria. Pode virar uma página própria (app/mentoria/page.tsx) sem mudanças. */
export default function Mentoria() {
  return (
    <Section id="mentoria" tone="base">
      <Heading eyebrow={`${mentoria.nome} · “${mentoria.rotuloEscolha}”`} sub={mentoria.resumo}>
        {mentoria.entregaveisTitulo}
      </Heading>

      <div className="grid gap-4 sm:grid-cols-2">
        {mentoria.entregaveis.map((e, i) => (
          <div key={e.titulo} className="flex gap-4 rounded-xl border border-mist/10 bg-navy-800/40 p-6">
            <NumberBadge n={i + 1} />
            <div>
              <h3 className="font-semibold text-white">{e.titulo}</h3>
              <p className="mt-1 text-sm text-mist">{e.texto}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <ParaQuem titulo="Esta mentoria é para você?" sim={mentoria.paraQuem} nao={mentoria.naoPara} />
      </div>

      <div className="mt-16">
        <Investimento
          oferta="mentoria"
          nome={mentoria.nome}
          preco={mentoria.preco}
          escassez={mentoria.escassez}
          comparativos={mentoria.comparativos}
          cta={mentoria.ctaVaga}
        />
      </div>
    </Section>
  );
}
