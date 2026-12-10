/**
 * Landing page da MENTORIA. Uma oferta, um objetivo: levar ao diagnóstico gratuito.
 * Os textos ficam em content/pagina.ts. Aqui fica só a ordem das seções.
 */
import { linkWhatsApp, linkInstagram } from "@msl/base/contato";
import { CartaoHero, Vagas } from "@msl/base/secoes";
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
              itens={c.metodo.itens}
              rodape={<Vagas total={c.preco.vagas} texto={c.hero.cartao.rodapeVagas} />}
            />
          }
        />
        {/* 2. Dor */}
        <S.Dores {...c.dores} />
        {/* 3. Agravamento: o custo de errar */}
        <S.Riscos {...c.riscos} />
        <S.CtaMeio {...c.ctaMeio} href={wa} />
        {/* 4. Solução: o que a mentoria entrega */}
        <S.Passos {...c.metodo} />
        {/* 5. Prova nos números */}
        <S.Simulacao />
        {/* 6. Qualificação */}
        <S.ParaQuem {...c.paraQuem} />
        {/* 7. Autoridade */}
        <S.Sobre {...c.sobre} />
        <S.Depoimentos {...c.depoimentos} />
        {/* 8. Oferta, preço e escassez */}
        <S.Preco {...c.preco} href={wa} />
        {/* 9. Como dar o próximo passo */}
        <S.Passos {...c.diagnostico} tone="deep" />
        {/* 10. Objeções */}
        <S.Faq itens={c.faq} />
        {/* 11. Fechamento */}
        <S.CtaFinal {...c.ctaFinal} href={wa} instagram={linkInstagram()} />
      </main>
      <S.Rodape nome={c.site.nome} instagram={linkInstagram()} />
      <S.CtaFixo href={wa} {...c.ctaFixo} />
    </>
  );
}
