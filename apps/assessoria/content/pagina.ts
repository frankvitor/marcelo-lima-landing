/**
 * ============================================================
 *  TODO O TEXTO DA LANDING PAGE DA ASSESSORIA
 * ============================================================
 *  Baseado em Assessoria.pptx. A ordem das seções fica em app/page.tsx.
 *  Itens com "PLACEHOLDER" precisam do dado real antes de divulgar.
 *  Regra do projeto: NÃO mencionar tempo de experiência do Marcelo.
 */
import { placeholdersCompartilhados } from "@msl/base/contato";

export const site = {
  nome: "Assessoria em Leilões de Imóveis",
  url: "https://assessoria.marcelolima.com.br", // PLACEHOLDER: domínio final (usado no SEO)
  titulo: "Assessoria em Leilões de Imóveis | Marcelo Lima",
  descricao:
    "Compre imóveis de leilão sem fazer o trabalho pesado: busca de oportunidades, análise de edital e matrícula, teto de lance e acompanhamento até a posse. Diagnóstico gratuito.",
  mensagemWhatsApp: "Olá, Marcelo! Vi a página da Assessoria em Leilões e quero o diagnóstico gratuito.",
};

export const placeholdersPendentes = [
  ...placeholdersCompartilhados,
  "Domínio final (apps/assessoria/content/pagina.ts → site.url)",
  "Depoimentos de clientes (apps/assessoria/content/pagina.ts → depoimentos)",
  "Validar as respostas do FAQ com o Marcelo",
];

export const topo = {
  aviso: "Poucos clientes por vez, com atenção individual · Diagnóstico gratuito",
  cta: "Falar com o Marcelo",
};

export const hero = {
  selo: "Assessoria em Leilões de Imóveis",
  titulo: "Você tem o capital.",
  destaque: "Eu faço o trabalho pesado do leilão.",
  subtitulo:
    "Eu busco as oportunidades, analiso edital, matrícula e dívidas, calculo o teto do lance e acompanho você até a posse do imóvel. Você só decide, com os riscos mapeados.",
  cta: "Quero meu diagnóstico gratuito",
  microcopy: "Conversa rápida pelo WhatsApp. Sem compromisso.",
  provas: ["Riscos mapeados antes do lance", "Teto de lance com todos os custos", "Acompanhamento até a posse"],
  cartao: {
    rotulo: "Assessoria em Leilões",
    titulo: "Do perfil à posse, eu cuido de",
    rodape: "Com assessoria, você decide. Eu cuido da análise e do caminho.",
  },
};

export const dores = {
  eyebrow: "O problema",
  titulo: "Você tem o capital. Falta quem faça o trabalho pesado.",
  itens: [
    {
      titulo: "Falta de tempo",
      texto: "Procurar leilões, ler edital e matrícula consome horas que você não tem.",
    },
    {
      titulo: "Valor alto em jogo",
      texto: "Um erro em uma compra de centenas de milhares de reais dói no bolso.",
    },
    {
      titulo: "Oportunidade escondida",
      texto: "Os bons negócios passam rápido para quem não sabe onde olhar.",
    },
  ],
  fechamento: "Com assessoria, você decide. Eu cuido da análise e do caminho.",
};

export const comparacao = {
  eyebrow: "A diferença",
  titulo: "Comprar sozinho x comprar com assessoria",
  sem: {
    rotulo: "Sozinho",
    itens: [
      "Analisa edital e matrícula sem experiência",
      "Descobre o problema depois do arremate",
      "Define o lance no feeling",
    ],
  },
  com: {
    rotulo: "Com assessoria",
    itens: [
      "Riscos mapeados antes do lance",
      "Teto de lance calculado com todos os custos",
      "Acompanhamento até a posse do imóvel",
    ],
  },
};

export const processo = {
  eyebrow: "Como funciona",
  titulo: "A assessoria, do início ao fim",
  sub: "Cinco etapas, e em todas elas a decisão final é sua.",
  itens: [
    { titulo: "Perfil e meta", texto: "Definimos seu capital, prazo e objetivo: revender ou alugar." },
    { titulo: "Busca de oportunidades", texto: "Seleciono imóveis que combinam com o seu perfil." },
    { titulo: "Análise completa", texto: "Edital, matrícula, dívidas, ocupação e viabilidade." },
    { titulo: "Estratégia de lance", texto: "Teto definido e acompanhamento do leilão." },
    { titulo: "Pós-arremate", texto: "Documentação, regularização, desocupação e saída." },
  ],
};

export const ctaMeio = {
  texto: "Quer que eu cuide de tudo isso por você?",
  cta: "Quero a assessoria",
};

export const riscos = {
  eyebrow: "O custo de errar",
  titulo: "Em leilão, o barato sai caro para quem compra sozinho",
  itens: [
    { titulo: "Edital e matrícula", texto: "Dívidas e ônus que não aparecem no anúncio do leilão." },
    { titulo: "Custos esquecidos", texto: "Comissão, ITBI, reforma e desocupação entram na conta." },
  ],
  alerta: {
    titulo: "Em uma compra de R$ 240.000, um erro pequeno custa caro",
    destaque: "R$ 24.000",
    legenda: "de prejuízo sobre o valor arrematado",
    nota: "Exemplo ilustrativo: 10% sobre um arremate de R$ 240.000. Valores reais variam.",
  },
};

export const paraQuem = {
  titulo: "Esta assessoria é para você?",
  sim: [
    "Tem capital e quer comprar abaixo do mercado",
    "Valoriza tempo e segurança na decisão",
    "Quer alguém experiente ao lado até a posse",
  ],
  nao: ["Quer garantia de lucro", "Não quer participar das decisões", "Busca o negócio mais barato, sem critério"],
};

export const sobre = {
  titulo: "Quem vai estar ao seu lado",
  paragrafos: [
    "Leilão de imóveis é, antes de tudo, uma decisão financeira. Por isso eu olho cada operação como um investimento: risco mapeado, custos na ponta do lápis e teto de lance definido antes de entrar na disputa.",
    "Na assessoria eu aplico esse método por você, do perfil ao pós-arremate. Atendo poucos clientes por vez para dar atenção individual a cada operação.",
  ],
};

export const depoimentos = {
  // PLACEHOLDER: troque para true quando tiver depoimentos reais e autorizados.
  mostrar: false,
  titulo: "Quem já comprou com a assessoria",
  itens: [{ nome: "Nome do cliente", contexto: "Cliente da assessoria", texto: "Depoimento real aqui." }],
};

export const preco = {
  nome: "Assessoria em Leilões",
  preco: "R$ 10.000",
  inclui: [
    "Definição de perfil, capital, prazo e meta",
    "Busca de oportunidades para o seu perfil",
    "Análise completa: edital, matrícula, dívidas, ocupação e viabilidade",
    "Estratégia e teto de lance, com acompanhamento do leilão",
    "Pós-arremate: documentação, regularização, desocupação e saída",
  ],
  escassez: "Poucos clientes por vez, com atenção individual",
  comparativos: [
    { titulo: "Compare com o risco", texto: "Um erro de 10% em um arremate de R$ 240.000 custa R$ 24.000." },
    {
      titulo: "Compare com o ganho",
      texto: "Na simulação de exemplo, uma operação deixou R$ 100.000 de resultado bruto.",
    },
  ],
  cta: "Quero a assessoria",
  nota: "Antes de decidir, você faz o diagnóstico gratuito comigo.",
};

export const diagnostico = {
  eyebrow: "Próximo passo",
  titulo: "Como funciona o diagnóstico gratuito",
  sub: "Uma conversa rápida para entender o seu momento e montar o plano.",
  itens: [
    { titulo: "Você me chama", texto: "No WhatsApp ou no direct, em 1 minuto." },
    { titulo: "Eu entendo seu objetivo", texto: "Seu capital, seu prazo e o tipo de imóvel." },
    { titulo: "Mostro o plano", texto: "Se a assessoria fizer sentido, começamos." },
  ],
};

// PLACEHOLDER: respostas escritas a partir dos slides. Validar com o Marcelo.
export const faq = [
  {
    pergunta: "Quem decide se eu compro ou não?",
    resposta:
      "Você, sempre. Eu busco, analiso e te explico cada ponto em português claro, com o teto de lance calculado. A decisão final de dar o lance é sua.",
  },
  {
    pergunta: "Preciso entender de leilão ou de direito?",
    resposta:
      "Não. A análise de edital, matrícula, dívidas e ocupação fica comigo. Você recebe o resumo do risco e da viabilidade para decidir.",
  },
  {
    pergunta: "Vocês garantem lucro?",
    resposta:
      "Não. Ninguém sério garante lucro em leilão. A assessoria serve para reduzir o risco: você só entra com risco mapeado e teto de lance calculado com todos os custos. A simulação desta página é um exemplo ilustrativo.",
  },
  {
    pergunta: "Quanto preciso ter de capital?",
    resposta:
      "Depende do tipo de imóvel, da região e do seu objetivo. No diagnóstico gratuito avaliamos o seu capital e o que é realista para o seu perfil.",
  },
  {
    pergunta: "A assessoria acompanha até quando?",
    resposta:
      "Até a posse do imóvel: documentação, regularização, desocupação e a saída que você escolher, revender ou alugar.",
  },
  {
    pergunta: "O diagnóstico é mesmo gratuito?",
    resposta: "Sim. É uma conversa sem compromisso, pelo WhatsApp ou pelo direct do Instagram.",
  },
];

export const ctaFinal = {
  titulo: "Os bons negócios passam rápido.",
  destaque: "Deixe que eu encontre o seu.",
  texto: "Atendo poucos clientes por vez. Fale agora e garanta sua vaga na assessoria.",
  cta: "Quero meu diagnóstico gratuito",
};

export const ctaFixo = {
  rotulo: "Assessoria em Leilões · vagas limitadas",
  cta: "Falar agora",
};
