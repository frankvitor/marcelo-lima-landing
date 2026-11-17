import { diagnostico } from "@/content/compartilhado";
import { linkInstagram } from "@/content/site";
import { Section, Heading, NumberBadge, CtaWhatsApp } from "@/components/ui";

export default function Diagnostico() {
  return (
    <Section id="diagnostico" tone="base">
      <Heading eyebrow="Sem compromisso" sub={diagnostico.subtitulo}>
        {diagnostico.titulo}
      </Heading>
      <ol className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
        {diagnostico.passos.map((p, i) => (
          <li key={p.titulo} className="rounded-xl border border-mist/10 bg-navy-800/40 p-6">
            <NumberBadge n={i + 1} />
            <h3 className="mt-4 font-semibold text-white">{p.titulo}</h3>
            <p className="mt-1 text-sm text-mist">{p.texto}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <CtaWhatsApp>Chamar no WhatsApp</CtaWhatsApp>
        <a
          href={linkInstagram()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-mist/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-gold-400/60 sm:text-base"
        >
          Mandar direct no Instagram
        </a>
      </div>
    </Section>
  );
}
