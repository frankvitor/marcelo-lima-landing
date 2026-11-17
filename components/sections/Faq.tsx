import { faq } from "@/content/faq";
import { Section, Heading } from "@/components/ui";

export default function Faq() {
  return (
    <Section id="faq" tone="alt">
      <Heading eyebrow="Dúvidas">{faq.titulo}</Heading>
      <div className="mx-auto max-w-3xl divide-y divide-mist/10 rounded-2xl border border-mist/15 bg-navy-900/60">
        {faq.itens.map((item) => (
          <details key={item.pergunta} className="group px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium text-white">
              {item.pergunta}
              <span className="text-xl text-gold-400 transition group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-mist">{item.resposta}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
