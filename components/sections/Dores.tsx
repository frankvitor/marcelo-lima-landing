import { dores } from "@/content/compartilhado";
import { Section, Heading } from "@/components/ui";

export default function Dores() {
  return (
    <Section id="dores" tone="alt">
      <Heading eyebrow="O problema">{dores.titulo}</Heading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dores.itens.map((d) => (
          <div key={d.titulo} className="rounded-xl border border-mist/10 bg-navy-900/60 p-6">
            <div className="mb-4 h-0.5 w-10 bg-gold-400" />
            <h3 className="font-serif text-xl text-white">{d.titulo}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{d.texto}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-2xl text-center font-serif text-xl italic text-gold-300 sm:text-2xl">
        {dores.fechamento}
      </p>
    </Section>
  );
}
