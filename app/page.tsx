/**
 * Página única com as duas ofertas.
 * Para separar em duas páginas no futuro, crie app/mentoria/page.tsx e
 * app/assessoria/page.tsx reaproveitando as mesmas seções (cada uma
 * usando só <Mentoria /> ou só <Assessoria />).
 */
import AvisoPlaceholders from "@/components/sections/AvisoPlaceholders";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Escolha from "@/components/sections/Escolha";
import Dores from "@/components/sections/Dores";
import Erros from "@/components/sections/Erros";
import Simulacao from "@/components/sections/Simulacao";
import Mentoria from "@/components/sections/Mentoria";
import Assessoria from "@/components/sections/Assessoria";
import Sobre from "@/components/sections/Sobre";
import Depoimentos from "@/components/sections/Depoimentos";
import Diagnostico from "@/components/sections/Diagnostico";
import Faq from "@/components/sections/Faq";
import { CtaFinal, Footer, WhatsAppFlutuante } from "@/components/sections/Final";

export default function Home() {
  return (
    <>
      <AvisoPlaceholders />
      <Header />
      <main>
        <Hero />
        <Escolha />
        <Dores />
        <Erros />
        <Simulacao />
        <Mentoria />
        <Assessoria />
        <Sobre />
        <Depoimentos />
        <Diagnostico />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppFlutuante />
    </>
  );
}
