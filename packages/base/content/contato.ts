/**
 * Contato do Marcelo, usado pelos dois sites.
 * PLACEHOLDER: troque pelos dados reais antes de divulgar.
 */
export const contato = {
  // PLACEHOLDER: número com DDI + DDD, só dígitos. Ex.: "5511999999999"
  whatsapp: "5500000000000",
  // PLACEHOLDER: usuário do Instagram, sem @
  instagram: "marcelolima",
};

export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export function linkInstagram() {
  return `https://instagram.com/${contato.instagram}`;
}

/** Placeholders que valem para os dois sites (aparecem na faixa amarela do modo dev). */
export const placeholdersCompartilhados = [
  "Número de WhatsApp (packages/base/content/contato.ts)",
  "Usuário do Instagram (packages/base/content/contato.ts)",
  "Foto do Marcelo (public/img/marcelo.jpg em cada site e packages/base/content/marcelo.ts)",
];
