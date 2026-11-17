/**
 * ============================================================
 *  CONFIGURAÇÃO GERAL E CONTATO
 * ============================================================
 *  Tudo o que está marcado com "PLACEHOLDER" precisa ser
 *  trocado pelo dado real antes de divulgar a página.
 *  Enquanto houver placeholder, aparece uma faixa amarela
 *  no topo da página quando você roda `npm run dev`
 *  (ela não aparece no site publicado).
 */

export const site = {
  nome: "Marcelo Lima",
  marca: "MSL · Mentoria e Assessoria",
  url: "https://marcelolima.com.br", // PLACEHOLDER: domínio final (usado no SEO)
  titulo: "Marcelo Lima | Mentoria e Assessoria em Leilão de Imóveis",
  descricao:
    "Compre imóveis de leilão com método e segurança. Mentoria para aprender a fazer ou assessoria para quem quer que façam por você. Diagnóstico gratuito.",
  slogan: "Transforme oportunidades em grandes ganhos nos leilões",
};

export const contato = {
  // PLACEHOLDER: número com DDI + DDD, só dígitos. Ex.: "5511999999999"
  whatsapp: "5500000000000",
  // PLACEHOLDER: usuário do Instagram, sem @
  instagram: "marcelolima",
};

/** Lista usada pela faixa de aviso no modo dev. Remova itens conforme forem preenchidos. */
export const placeholdersPendentes: string[] = [
  "Número de WhatsApp (content/site.ts → contato.whatsapp)",
  "Usuário do Instagram (content/site.ts → contato.instagram)",
  "Foto do Marcelo (public/img/marcelo.jpg e content/sobre.ts)",
  "Depoimentos de alunos/clientes (content/depoimentos.ts)",
  "Domínio final (content/site.ts → site.url)",
  "Validar respostas do FAQ com o Marcelo (content/faq.ts)",
];

export type Oferta = "mentoria" | "assessoria" | "geral";

const mensagens: Record<Oferta, string> = {
  mentoria:
    "Olá, Marcelo! Vi a página e quero o diagnóstico gratuito para a Mentoria em Leilões.",
  assessoria:
    "Olá, Marcelo! Vi a página e quero o diagnóstico gratuito para a Assessoria em Leilões.",
  geral:
    "Olá, Marcelo! Vi a página e quero o diagnóstico gratuito sobre leilão de imóveis.",
};

export function linkWhatsApp(oferta: Oferta = "geral") {
  return `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(mensagens[oferta])}`;
}

export function linkInstagram() {
  return `https://instagram.com/${contato.instagram}`;
}
