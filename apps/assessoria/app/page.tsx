/**
 * Landing page da ASSESSORIA. Uma oferta, um objetivo: levar ao diagnóstico gratuito.
 * Os textos ficam em content/pagina.ts. Aqui fica só a ordem das seções.
 */
import { linkWhatsApp, linkInstagram } from "@msl/base/contato";
import { CartaoHero } from "@msl/base/secoes";
import * as S from "@msl/base/secoes";
import * as c from "@/content/pagina";

export default function Page() {
  const wa = linkWhatsApp(c.site.mensagemWhatsApp);
  return (
    <>
      <S.AvisoPlaceholders itens={c.placeholdersPendentes} />
      <S.Topo aviso={c.topo.aviso} href={wa} cta={c.topo.cta} />
      <main>
        {/* 1. Promessa + CTA acima da dobra */}
        <S.Hero
          {...c.hero}
          href={wa}
          lateral={
            <CartaoHero
              rotulo={c.hero.cartao.rotulo}
              titulo={c.hero.cartao.titulo}
              itens={c.processo.itens}
              rodape={<p className="font-serif text-lg italic text-gold-300">{c.hero.cartao.rodape}</p>}
            />
          }
        />
        {/* 2. Dor */}
        <S.Dores {...c.dores} />
        {/* 3. Sozinho x com assessoria */}
        <S.Comparacao {...c.comparacao} />
        {/* 4. Solução: como funciona */}
        <S.Passos {...c.processo} linha />
        <S.CtaMeio {...c.ctaMeio} href={wa} />
        {/* 5. O custo de errar */}
        <S.Riscos {...c.riscos} />
        {/* 6. Prova nos números */}
        <S.Simulacao />
        {/* 7. Qualificação */}
        <S.ParaQuem {...c.paraQuem} />
        {/* 8. Autoridade */}
        <S.Sobre {...c.sobre} />
        <S.Depoimentos {...c.depoimentos} />
        {/* 9. Oferta, preço e escassez */}
        <S.Preco {...c.preco} href={wa} />
        {/* 10. Como dar o próximo passo */}
        <S.Passos {...c.diagnostico} tone="deep" />
        {/* 11. Objeções */}
        <S.Faq itens={c.faq} />
        {/* 12. Fechamento */}
        <S.CtaFinal {...c.ctaFinal} href={wa} instagram={linkInstagram()} />
      </main>
      <S.Rodape nome={c.site.nome} instagram={linkInstagram()} />
      <S.CtaFixo href={wa} {...c.ctaFixo} />
    </>
  );
}
