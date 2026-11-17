import { depoimentos } from "@/content/depoimentos";
import { Section, Heading } from "@/components/ui";

/** Só aparece quando content/depoimentos.ts → mostrar = true. */
export default function Depoimentos() {
  if (!depoimentos.mostrar) return null;
  return (
    <Section id="depoimentos" tone="base">
      <Heading eyebrow="Depoimentos">{depoimentos.titulo}</Heading>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {depoimentos.itens.map((d) => (
          <figure key={d.nome} className="rounded-xl border border-mist/10 bg-navy-800/40 p-6">
            <blockquote className="font-serif text-lg italic text-white">“{d.texto}”</blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="font-semibold text-gold-300">{d.nome}</span>
              <span className="text-mist"> · {d.contexto}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
