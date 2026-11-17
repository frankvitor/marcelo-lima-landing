/**
 * Conteúdo que vale para as duas ofertas (dores, erros, simulação, diagnóstico).
 * Texto baseado nos slides Mentoria.pptx e Assessoria.pptx.
 */

export const hero = {
  selo: "Leilão de imóveis com método",
  titulo: "Transforme oportunidades em",
  tituloDestaque: "grandes ganhos nos leilões",
  subtitulo:
    "Imóvel de leilão é oportunidade, mas só para quem entende o processo. Escolha o seu caminho: aprender o método comigo ou deixar que eu faça o trabalho pesado por você.",
  ctaPrincipal: "Quero meu diagnóstico gratuito",
  ctaSecundario: "Ver as duas opções",
  credencial: "Especialista em mercado financeiro e investimento em imóveis de leilão",
};

export const dores = {
  titulo: "Imóvel de leilão é oportunidade. Por que tão poucos aproveitam?",
  itens: [
    {
      titulo: "Medo do desconhecido",
      texto: "Medo de arrematar e descobrir um problema depois que o lance já foi dado.",
    },
    {
      titulo: "Edital e matrícula",
      texto: "Cláusulas, ônus, penhoras e dívidas que ninguém explica em português claro.",
    },
    {
      titulo: "Lance sem método",
      texto: "Sem teto calculado, o lance vira emoção. E emoção custa caro.",
    },
    {
      titulo: "Falta de tempo",
      texto: "Procurar leilões, ler edital e matrícula consome horas que você não tem.",
    },
  ],
  fechamento: "Quem entende o processo compra com vantagem. Quem não entende, paga a conta.",
};

export const erros = {
  titulo: "Os 4 erros que transformam desconto em prejuízo",
  itens: [
    {
      titulo: "Imóvel ocupado, sem plano",
      texto: "Arrematar sem saber o custo e o prazo para desocupar.",
    },
    {
      titulo: "Dívidas que sobram para você",
      texto: "IPTU e condomínio não previstos no cálculo do lance.",
    },
    {
      titulo: "Matrícula não lida",
      texto: "Penhoras, ônus e restrições que travam a escritura.",
    },
    {
      titulo: "Lance que ignora custos",
      texto: "Esquecer comissão, ITBI, registro e reforma na conta.",
    },
  ],
  alerta: {
    titulo: "Em uma compra de R$\u00a0240.000, um erro pequeno custa caro",
    destaque: "R$\u00a024.000",
    legenda: "é o prejuízo de um erro de só 10% sobre o valor arrematado",
    nota: "Exemplo ilustrativo: 10% sobre um arremate de R$\u00a0240.000. Valores reais variam.",
  },
};

export const simulacao = {
  titulo: "Na prática: como o número fecha",
  subtitulo: "Simulação de uma operação com todos os custos na conta.",
  linhas: [
    { rotulo: "Avaliação do imóvel", valor: "R$\u00a0400.000", tipo: "neutro" },
    { rotulo: "Arremate (60% da avaliação)", valor: "R$\u00a0240.000", tipo: "custo" },
    { rotulo: "Comissão do leiloeiro (5%)", valor: "R$\u00a012.000", tipo: "custo" },
    { rotulo: "ITBI, registro e taxas (estimativa)", valor: "R$\u00a08.000", tipo: "custo" },
    { rotulo: "Reforma e regularização", valor: "R$\u00a020.000", tipo: "custo" },
    { rotulo: "Custo total", valor: "R$\u00a0280.000", tipo: "total" },
    { rotulo: "Revenda", valor: "R$\u00a0380.000", tipo: "receita" },
  ],
  resultado: { rotulo: "Resultado bruto", valor: "R$\u00a0100.000", legenda: "em uma única operação" },
  aviso:
    "Exemplo ilustrativo, não é promessa de resultado. Valores reais variam por imóvel, edital e mercado.",
};

export const diagnostico = {
  titulo: "Próximo passo: diagnóstico gratuito",
  subtitulo: "Uma conversa rápida para entender seu momento e indicar o caminho certo.",
  passos: [
    { titulo: "Você me chama", texto: "No direct ou no WhatsApp, em 1 minuto." },
    {
      titulo: "Eu entendo seu objetivo",
      texto: "Seu capital, seu prazo, seu perfil e o que você busca.",
    },
    {
      titulo: "Mostro o caminho",
      texto: "Se a mentoria ou a assessoria fizer sentido, seguimos juntos.",
    },
  ],
};
