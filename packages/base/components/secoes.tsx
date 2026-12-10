/**
 * Seções de landing page reaproveitadas pelos dois sites.
 * Nenhuma seção conhece "mentoria" ou "assessoria": o texto chega por props,
 * vindo de apps/<site>/content/pagina.ts.
 */
import Image from "next/image";
import { Section, Heading, Eyebrow, Cta, Check, Cross, NumberBadge, WhatsAppIcon } from "./ui";
import { simulacao } from "../content/simulacao";
import { marcelo } from "../content/marcelo";

type Item = { titulo: string; texto: string };

/* ------------------------------------------------------------------ */
/* Faixa de aviso (só em npm run dev)                                  */
/* ------------------------------------------------------------------ */

export function AvisoPlaceholders({ itens }: { itens: readonly string[] }) {
  if (process.env.NODE_ENV !== "development" || itens.length === 0) return null;
  return (
    <details className="bg-yellow-300 px-5 py-2 text-sm text-black">
      <summary className="cursor-pointer font-semibold">
        Modo dev: {itens.length} placeholder(s) para preencher antes de publicar (clique para ver)
      </summary>
      <ul className="mt-2 list-disc pl-6">
        {itens.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/* Topo: faixa de urgência + cabeçalho só com logo e CTA (sem menu)     */
/* ------------------------------------------------------------------ */

export function Topo({ aviso, href, cta }: { aviso: string; href: string; cta: string }) {
  return (
    <>
      <div className="bg-gold-400 px-5 py-2 text-center text-xs font-semibold text-navy-950 sm:text-sm">
        <span className="pulso mr-2 inline-block h-2 w-2 rounded-full bg-navy-950 align-middle" />
        {aviso}
      </div>
      <header className="sticky top-0 z-40 border-b border-gold-400/15 bg-navy-950/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Image src="/img/logo-msl.webp" alt="MSL Marcelo Lima" width={635} height={339} className="h-11 w-auto" priority />
          <Cta href={href} size="sm">
            {cta}
          </Cta>
        </div>
      </header>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero: promessa + CTA acima da dobra + cartão da oferta ao lado      */
/* ------------------------------------------------------------------ */

export function Hero({
  selo,
  titulo,
  destaque,
  subtitulo,
  cta,
  href,
  microcopy,
  provas,
  lateral,
}: {
  selo: string;
  titulo: string;
  destaque: string;
  subtitulo: string;
  cta: string;
  href: string;
  microcopy: string;
  provas: readonly string[];
  lateral: React.ReactNode;
}) {
  return (
    <section className="bg-hero relative overflow-hidden px-5 pb-16 pt-10 sm:pb-24 sm:pt-16">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-300">
            {selo}
          </p>
          <h1 className="font-serif text-[2.4rem] leading-[1.08] text-white sm:text-5xl lg:text-[3.6rem]">
            {titulo} <span className="text-gold-gradient italic">{destaque}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">{subtitulo}</p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <Cta href={href} size="lg" className="w-full sm:w-auto">
              {cta}
            </Cta>
            <p className="pl-1 text-xs text-mist/70 sm:text-sm">{microcopy}</p>
          </div>
          <ul className="mt-8 grid gap-3 border-t border-mist/10 pt-6 sm:grid-cols-3">
            {provas.map((p) => (
              <li key={p} className="flex gap-2 text-sm text-white">
                <Check className="h-5 w-5 text-gold-400" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">{lateral}</div>
      </div>
    </section>
  );
}

/** Cartão ao lado do título no hero: resume a oferta em uma olhada. */
export function CartaoHero({
  rotulo,
  titulo,
  itens,
  rodape,
}: {
  rotulo: string;
  titulo: string;
  itens: readonly Item[];
  rodape: React.ReactNode;
}) {
  return (
    <div className="glow-gold relative rounded-2xl bg-gradient-to-b from-navy-800/90 to-navy-950/95 p-6 backdrop-blur sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">{rotulo}</p>
      <p className="mt-2 font-serif text-2xl text-white">{titulo}</p>
      <div className="gold-line my-5" />
      <ol className="space-y-4">
        {itens.map((it, i) => (
          <li key={it.titulo} className="flex gap-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-400/15 font-serif text-sm text-gold-300">
              {i + 1}
            </span>
            <div>
              <p className="font-semibold leading-snug text-white">{it.titulo}</p>
              <p className="text-sm text-mist/90">{it.texto}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 border-t border-mist/10 pt-5">{rodape}</div>
    </div>
  );
}

/** Indicador de vagas (bolinhas). */
export function Vagas({ total, texto }: { total: number; texto: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className="h-3 w-3 rounded-full border border-gold-400 bg-gold-400/80" />
        ))}
      </div>
      <p className="text-sm font-medium text-gold-300">{texto}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dor                                                                 */
/* ------------------------------------------------------------------ */

export function Dores({
  eyebrow,
  titulo,
  itens,
  fechamento,
}: {
  eyebrow: string;
  titulo: string;
  itens: readonly Item[];
  fechamento: string;
}) {
  return (
    <Section tone="base">
      <Heading eyebrow={eyebrow}>{titulo}</Heading>
      <div className="grid gap-4 md:grid-cols-3">
        {itens.map((d) => (
          <div key={d.titulo} className="rounded-xl border border-mist/10 bg-navy-800/40 p-6">
            <div className="mb-4 h-0.5 w-10 bg-gold-400" />
            <h3 className="font-serif text-xl text-white">{d.titulo}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{d.texto}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-2xl text-center font-serif text-xl italic text-gold-300 sm:text-2xl">
        {fechamento}
      </p>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Riscos: erros comuns + alerta do custo de errar                     */
/* ------------------------------------------------------------------ */

export function Riscos({
  eyebrow,
  titulo,
  itens,
  alerta,
}: {
  eyebrow: string;
  titulo: string;
  itens: readonly Item[];
  alerta: { titulo: string; destaque: string; legenda: string; nota: string };
}) {
  return (
    <Section tone="alt">
      <Heading eyebrow={eyebrow}>{titulo}</Heading>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <ol className={`grid gap-4 ${itens.length > 2 ? "sm:grid-cols-2" : ""}`}>
          {itens.map((e, i) => (
            <li key={e.titulo} className="rounded-xl border border-coral/20 bg-coral/[0.05] p-6">
              <span className="font-serif text-3xl text-coral">{i + 1}.</span>
              <h3 className="mt-2 font-semibold text-white">{e.titulo}</h3>
              <p className="mt-1 text-sm leading-relaxed text-mist">{e.texto}</p>
            </li>
          ))}
        </ol>
        <aside className="rounded-2xl border border-coral/30 bg-navy-950/60 p-8 text-center">
          <p className="font-serif text-lg text-white">{alerta.titulo}</p>
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-mist/80">Só 10% de erro</p>
          <p className="mt-1 font-serif text-5xl text-coral sm:text-6xl">{alerta.destaque}</p>
          <p className="mt-2 text-sm text-mist">{alerta.legenda}</p>
          <p className="mt-6 text-xs text-mist/60">{alerta.nota}</p>
        </aside>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Faixa de CTA no meio da página                                      */
/* ------------------------------------------------------------------ */

export function CtaMeio({ texto, cta, href }: { texto: string; cta: string; href: string }) {
  return (
    <section className="border-y border-gold-400/20 bg-navy-950 px-5 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
        <p className="font-serif text-xl text-white sm:text-2xl">{texto}</p>
        <Cta href={href} className="w-full shrink-0 md:w-auto">
          {cta}
        </Cta>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Passos numerados (entregáveis, processo, diagnóstico)               */
/* ------------------------------------------------------------------ */

export function Passos({
  eyebrow,
  titulo,
  sub,
  itens,
  tone = "base",
  linha = false,
}: {
  eyebrow: string;
  titulo: string;
  sub?: string;
  itens: readonly Item[];
  tone?: "base" | "alt" | "deep";
  /** true = linha do tempo horizontal (bom para processo em etapas) */
  linha?: boolean;
}) {
  const cols =
    itens.length >= 5 ? "lg:grid-cols-5" : itens.length === 4 ? "sm:grid-cols-2" : "md:grid-cols-3";
  return (
    <Section tone={tone}>
      <Heading eyebrow={eyebrow} sub={sub}>
        {titulo}
      </Heading>
      <ol className={`relative grid gap-4 ${cols}`}>
        {linha && (
          <span aria-hidden="true" className="gold-line absolute left-0 right-0 top-[2.6rem] hidden lg:block" />
        )}
        {itens.map((p, i) => (
          <li
            key={p.titulo}
            className={`relative flex gap-4 rounded-xl border border-mist/10 bg-navy-800/40 p-6 ${
              linha ? "lg:flex-col lg:gap-3" : ""
            }`}
          >
            <NumberBadge n={i + 1} />
            <div>
              <h3 className="font-semibold text-white">{p.titulo}</h3>
              <p className="mt-1 text-sm leading-relaxed text-mist">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Comparação lado a lado                                              */
/* ------------------------------------------------------------------ */

export function Comparacao({
  eyebrow,
  titulo,
  sem,
  com,
}: {
  eyebrow: string;
  titulo: string;
  sem: { rotulo: string; itens: readonly string[] };
  com: { rotulo: string; itens: readonly string[] };
}) {
  return (
    <Section tone="alt">
      <Heading eyebrow={eyebrow}>{titulo}</Heading>
      <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-mist/15 bg-navy-950/40 p-7">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-mist/80">{sem.rotulo}</p>
          <ul className="space-y-4">
            {sem.itens.map((s) => (
              <li key={s} className="flex gap-3 text-mist">
                <Cross />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="glow-gold rounded-2xl bg-navy-800/70 p-7">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">{com.rotulo}</p>
          <ul className="space-y-4">
            {com.itens.map((s) => (
              <li key={s} className="flex gap-3 text-white">
                <Check />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Simulação de números                                                */
/* ------------------------------------------------------------------ */

const corLinha = {
  neutro: "text-white",
  custo: "text-mist",
  total: "text-white font-semibold",
  receita: "text-mint font-semibold",
} as const;

export function Simulacao({ eyebrow = "Prova nos números" }: { eyebrow?: string }) {
  return (
    <Section tone="base">
      <Heading eyebrow={eyebrow} sub={simulacao.subtitulo}>
        {simulacao.titulo}
      </Heading>
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[1.3fr_1fr]">
        <dl className="divide-y divide-mist/10 rounded-2xl border border-mist/15 bg-navy-950/50 px-6">
          {simulacao.linhas.map((l) => (
            <div
              key={l.rotulo}
              className={`flex items-baseline justify-between gap-4 py-4 text-sm sm:text-base ${
                l.tipo === "total" ? "border-t-2 !border-gold-400/40" : ""
              }`}
            >
              <dt className={l.tipo === "total" || l.tipo === "receita" ? "text-white" : "text-mist"}>{l.rotulo}</dt>
              <dd className={`whitespace-nowrap tabular-nums ${corLinha[l.tipo]}`}>{l.valor}</dd>
            </div>
          ))}
        </dl>
        <div className="glow-gold flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-navy-800 to-navy-900 p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">{simulacao.resultado.rotulo}</p>
          <p className="text-gold-gradient mt-3 font-serif text-5xl sm:text-6xl">{simulacao.resultado.valor}</p>
          <p className="mt-2 text-mist">{simulacao.resultado.legenda}</p>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-4xl text-center text-xs text-mist/70">{simulacao.aviso}</p>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* É para você? / Não é para você                                       */
/* ------------------------------------------------------------------ */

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
    <Section tone="alt">
      <Heading eyebrow="Seja sincero com você">{titulo}</Heading>
      <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-mint/25 bg-mint/[0.05] p-7">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-mint">É para você se</p>
          <ul className="space-y-4">
            {sim.map((s) => (
              <li key={s} className="flex gap-3 text-white">
                <Check />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-coral/25 bg-coral/[0.05] p-7">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-coral">Não é para você se</p>
          <ul className="space-y-4">
            {nao.map((s) => (
              <li key={s} className="flex gap-3 text-mist">
                <Cross />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Quem é o Marcelo                                                    */
/* ------------------------------------------------------------------ */

export function Sobre({ titulo, paragrafos }: { titulo: string; paragrafos: readonly string[] }) {
  return (
    <Section tone="deep">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-gold-400/30 bg-navy-800">
          {marcelo.foto ? (
            <Image src={marcelo.foto} alt={marcelo.nome} fill className="object-cover" sizes="(min-width: 768px) 24rem, 100vw" />
          ) : (
            // PLACEHOLDER: substituir pela foto do Marcelo (ver packages/base/content/marcelo.ts)
            <div className="flex h-full flex-col items-center justify-center gap-6 p-10">
              <Image src="/img/logo-msl.webp" alt="" width={635} height={339} className="w-3/4 opacity-90" />
            </div>
          )}
        </div>
        <div>
          <Eyebrow>{titulo}</Eyebrow>
          <h2 className="font-serif text-3xl text-white sm:text-4xl">{marcelo.nome}</h2>
          <p className="mt-2 text-gold-300">{marcelo.credencial}</p>
          <div className="gold-line my-6 max-w-xs" />
          <div className="space-y-4 leading-relaxed text-mist">
            {paragrafos.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Depoimentos (escondidos até ter depoimentos reais)                  */
/* ------------------------------------------------------------------ */

export function Depoimentos({
  mostrar,
  titulo,
  itens,
}: {
  mostrar: boolean;
  titulo: string;
  itens: readonly { nome: string; contexto: string; texto: string }[];
}) {
  if (!mostrar) return null;
  return (
    <Section tone="base">
      <Heading eyebrow="Depoimentos">{titulo}</Heading>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {itens.map((d) => (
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

/* ------------------------------------------------------------------ */
/* Oferta e preço                                                      */
/* ------------------------------------------------------------------ */

export function Preco({
  id = "investimento",
  nome,
  preco,
  inclui,
  escassez,
  comparativos,
  cta,
  href,
  nota,
  vagas,
}: {
  id?: string;
  nome: string;
  preco: string;
  inclui: readonly string[];
  escassez: string;
  comparativos: readonly Item[];
  cta: string;
  href: string;
  nota: string;
  vagas?: number;
}) {
  return (
    <Section id={id} tone="base" className="relative overflow-hidden">
      <Heading eyebrow="Seu investimento">Tudo o que está incluído</Heading>
      <div className="glow-gold mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-navy-950/70 md:grid-cols-[1.1fr_1fr]">
        <div className="p-8 sm:p-10">
          <p className="font-serif text-2xl text-white">{nome}</p>
          <ul className="mt-6 space-y-4">
            {inclui.map((i) => (
              <li key={i} className="flex gap-3 text-white">
                <Check className="h-5 w-5 text-gold-400" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-4 border-t border-mist/10 pt-6">
            {comparativos.map((c) => (
              <div key={c.titulo}>
                <p className="text-sm font-semibold text-gold-300">{c.titulo}</p>
                <p className="mt-0.5 text-sm text-mist">{c.texto}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 border-t border-gold-400/20 bg-gradient-to-b from-navy-800 to-navy-900 p-8 text-center sm:p-10 md:border-l md:border-t-0">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Investimento</p>
          <p className="font-serif text-6xl text-white sm:text-7xl">{preco}</p>
          {vagas ? <Vagas total={vagas} texto={escassez} /> : <p className="text-sm font-medium text-gold-300">{escassez}</p>}
          <Cta href={href} size="lg" className="mt-2 w-full">
            {cta}
          </Cta>
          <p className="text-xs text-mist/70">{nota}</p>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function Faq({ itens }: { itens: readonly { pergunta: string; resposta: string }[] }) {
  return (
    <Section tone="alt" narrow>
      <Heading eyebrow="Dúvidas">Perguntas frequentes</Heading>
      <div className="divide-y divide-mist/10 rounded-2xl border border-mist/15 bg-navy-950/40">
        {itens.map((item) => (
          <details key={item.pergunta} className="group px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium text-white">
              {item.pergunta}
              <span className="text-2xl leading-none text-gold-400 transition group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-mist">{item.resposta}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Fechamento, rodapé e CTA fixo                                       */
/* ------------------------------------------------------------------ */

export function CtaFinal({
  titulo,
  destaque,
  texto,
  cta,
  href,
  instagram,
}: {
  titulo: string;
  destaque: string;
  texto: string;
  cta: string;
  href: string;
  instagram: string;
}) {
  return (
    <section className="bg-hero relative overflow-hidden px-5 py-20 text-center sm:py-28">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-2xl">
        <h2 className="font-serif text-3xl leading-tight text-white sm:text-5xl">
          {titulo} <span className="text-gold-gradient italic">{destaque}</span>
        </h2>
        <p className="mt-5 text-mist sm:text-lg">{texto}</p>
        <div className="mt-9 flex flex-col items-center gap-4">
          <Cta href={href} size="lg" className="w-full sm:w-auto">
            {cta}
          </Cta>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-mist underline-offset-4 hover:text-gold-300 hover:underline"
          >
            Prefere o Instagram? Mande um direct
          </a>
        </div>
      </div>
    </section>
  );
}

export function Rodape({ nome, instagram }: { nome: string; instagram: string }) {
  return (
    <footer className="border-t border-gold-400/15 bg-navy-950 px-5 pb-28 pt-10 text-sm text-mist/70 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <Image src="/img/logo-msl.webp" alt="MSL Marcelo Lima" width={635} height={339} className="h-12 w-auto" />
        <p className="max-w-md text-center text-xs md:text-right">
          Os valores apresentados são exemplos ilustrativos e não constituem promessa de resultado. Valores reais variam
          por imóvel, edital e mercado.
        </p>
      </div>
      <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-2 text-xs md:flex-row">
        <p>
          © {new Date().getFullYear()} Marcelo Lima · {nome}
        </p>
        <a href={instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
          Instagram
        </a>
      </div>
    </footer>
  );
}

/** Celular: barra fixa no rodapé da tela com o CTA. Computador: botão redondo do WhatsApp. */
export function CtaFixo({ href, rotulo, cta }: { href: string; rotulo: string; cta: string }) {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-3 border-t border-gold-400/30 bg-navy-950/95 px-4 py-3 backdrop-blur md:hidden">
        <p className="flex-1 text-xs leading-tight text-mist">{rotulo}</p>
        <Cta href={href} size="sm" className="shrink-0">
          {cta}
        </Cta>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com o Marcelo no WhatsApp"
        className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/40 transition hover:scale-105 md:flex"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
