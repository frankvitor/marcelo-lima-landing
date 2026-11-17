import { erros } from "@/content/compartilhado";
import { Section, Heading } from "@/components/ui";

export default function Erros() {
  return (
    <Section id="erros" tone="base">
      <Heading eyebrow="Atenção">{erros.titulo}</Heading>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <ol className="grid gap-4 sm:grid-cols-2">
          {erros.itens.map((e, i) => (
            <li key={e.titulo} className="rounded-xl border border-coral/20 bg-coral/[0.04] p-6">
              <span className="font-serif text-3xl text-coral">{i + 1}.</span>
              <h3 className="mt-2 font-semibold text-white">{e.titulo}</h3>
              <p className="mt-1 text-sm leading-relaxed text-mist">{e.texto}</p>
            </li>
          ))}
        </ol>
        <aside className="rounded-2xl border border-gold-400/30 bg-navy-800/60 p-8 text-center">
          <p className="font-serif text-lg text-white">{erros.alerta.titulo}</p>
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-mist/80">Só 10% de erro</p>
          <p className="mt-1 font-serif text-5xl text-coral">{erros.alerta.destaque}</p>
          <p className="mt-2 text-sm text-mist">{erros.alerta.legenda}</p>
          <p className="mt-6 text-xs text-mist/60">{erros.alerta.nota}</p>
        </aside>
      </div>
    </Section>
  );
}
