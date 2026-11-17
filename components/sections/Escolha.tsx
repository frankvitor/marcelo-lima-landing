import { mentoria, assessoria } from "@/content/ofertas";
import { CtaWhatsApp, Section, Heading } from "@/components/ui";

const cards = [
  { oferta: mentoria, destaque: false },
  { oferta: assessoria, destaque: true },
];

/** Os dois caminhos lado a lado: "quero aprender" x "quero que façam por mim". */
export default function Escolha() {
  return (
    <Section id="escolha" tone="base">
      <Heading eyebrow="Dois caminhos" sub="Escolha como você quer comprar o seu imóvel de leilão.">
        Você quer aprender ou quer que façam por você?
      </Heading>
      <div className="grid gap-6 md:grid-cols-2">
        {cards.map(({ oferta, destaque }) => (
          <article
            key={oferta.id}
            className={`flex flex-col rounded-2xl border p-7 sm:p-9 ${
              destaque ? "border-gold-400/50 bg-navy-800/70" : "border-mist/15 bg-navy-800/30"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
              “{oferta.rotuloEscolha}”
            </p>
            <h3 className="mt-3 font-serif text-2xl text-white sm:text-3xl">{oferta.nome}</h3>
            <p className="mt-3 text-mist">{oferta.resumo}</p>
            <p className="mt-6 font-serif text-4xl text-white">{oferta.preco}</p>
            <p className="mt-2 text-sm text-gold-300">{oferta.escassez}</p>
            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              <CtaWhatsApp oferta={oferta.id} variant={destaque ? "gold" : "outline"} className="flex-1">
                {oferta.ctaCurto}
              </CtaWhatsApp>
              <a
                href={`#${oferta.id}`}
                className="inline-flex min-h-12 items-center justify-center px-4 text-sm font-medium text-mist underline-offset-4 hover:text-white hover:underline"
              >
                Ver detalhes
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
