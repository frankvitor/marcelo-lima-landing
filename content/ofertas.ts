/**
 * As duas ofertas. Cada uma tem o seu bloco completo,
 * então dá para separar em duas páginas depois sem reescrever nada.
 */

export const mentoria = {
  id: "mentoria",
  rotuloEscolha: "Quero aprender",
  nome: "Mentoria em Leilões",
  resumo: "Eu te ensino o método para você comprar com segurança e autonomia.",
  preco: "R$\u00a06.000",
  escassez: "Somente 5 vagas nesta turma, para eu acompanhar cada aluno de perto.",
  ctaCurto: "Quero a mentoria",
  ctaVaga: "São só 5 vagas. Fale comigo para saber se ainda há",
  entregaveisTitulo: "O que você leva da mentoria, na mão",
  entregaveis: [
    {
      titulo: "Checklist de edital e matrícula",
      texto: "Você sabe o que travar antes de dar o lance.",
    },
    {
      titulo: "Planilha de viabilidade",
      texto: "Você calcula o teto do lance com todos os custos.",
    },
    {
      titulo: "Estratégia de lance",
      texto: "Você entra no leilão com limite e plano definidos.",
    },
    {
      titulo: "Plano de saída",
      texto: "Você decide revender ou alugar, com prazo e margem.",
    },
  ],
  paraQuem: [
    "Quer investir em imóveis abaixo do mercado",
    "Quer segurança antes do primeiro lance",
    "Está disposto a estudar e aplicar o método",
  ],
  naoPara: [
    "Procura dinheiro fácil sem estudar",
    "Não quer ler edital e matrícula",
    "Espera garantia de lucro",
  ],
  comparativos: [
    {
      titulo: "Compare com o ganho",
      texto: "Na simulação, uma única operação deixou R$\u00a0100.000 de resultado bruto.",
    },
    {
      titulo: "Compare com o risco",
      texto: "Um edital mal lido pode apagar esse ganho, e ainda gerar prejuízo.",
    },
  ],
} as const;

export const assessoria = {
  id: "assessoria",
  rotuloEscolha: "Quero que façam por mim",
  nome: "Assessoria em Leilões",
  resumo: "Você tem o capital. Eu cuido da análise e do caminho, você decide.",
  preco: "R$\u00a010.000",
  escassez: "Poucos clientes por vez, com atenção individual.",
  ctaCurto: "Quero a assessoria",
  ctaVaga: "Fale agora e garanta sua vaga",
  processoTitulo: "Como funciona a assessoria, do início ao fim",
  processo: [
    {
      titulo: "Perfil e meta",
      texto: "Definimos seu capital, prazo e objetivo: revender ou alugar.",
    },
    {
      titulo: "Busca de oportunidades",
      texto: "Seleciono imóveis que combinam com o seu perfil.",
    },
    {
      titulo: "Análise completa",
      texto: "Edital, matrícula, dívidas, ocupação e viabilidade.",
    },
    {
      titulo: "Estratégia de lance",
      texto: "Teto definido e acompanhamento do leilão.",
    },
    {
      titulo: "Pós-arremate",
      texto: "Documentação, regularização, desocupação e saída.",
    },
  ],
  comparacao: {
    titulo: "Comprar sozinho x comprar com assessoria",
    sozinho: [
      "Analisa edital e matrícula sem experiência",
      "Descobre o problema depois do arremate",
      "Define o lance no feeling",
    ],
    comAssessoria: [
      "Riscos mapeados antes do lance",
      "Teto de lance calculado com todos os custos",
      "Acompanhamento até a posse do imóvel",
    ],
  },
  paraQuem: [
    "Tem capital e quer comprar abaixo do mercado",
    "Valoriza tempo e segurança na decisão",
    "Quer alguém experiente ao lado até a posse",
  ],
  naoPara: [
    "Quer garantia de lucro",
    "Não quer participar das decisões",
    "Busca o negócio mais barato, sem critério",
  ],
  comparativos: [
    {
      titulo: "Compare com o risco",
      texto: "Um erro de 10% em um arremate de R$\u00a0240.000 custa R$\u00a024.000.",
    },
    {
      titulo: "Compare com o ganho",
      texto: "Na simulação de exemplo, uma operação deixou R$\u00a0100.000 de resultado bruto.",
    },
  ],
} as const;
