/**
 * ============================================================
 *  TODO O TEXTO DA LANDING PAGE DA MENTORIA
 * ============================================================
 *  Baseado em Mentoria.pptx. A ordem das seções fica em app/page.tsx.
 *  Itens com "PLACEHOLDER" precisam do dado real antes de divulgar.
 *  Regra do projeto: NÃO mencionar tempo de experiência do Marcelo.
 */
import { placeholdersCompartilhados } from "@msl/base/contato";

export const site = {
  nome: "Mentoria em Leilões de Imóveis",
  url: "https://mentoria.marcelolima.com.br", // PLACEHOLDER: domínio final (usado no SEO)
  titulo: "Mentoria em Leilões de Imóveis | Marcelo Lima",
  descricao:
    "Aprenda a comprar imóveis de leilão com método: edital e matrícula, teto de lance com todos os custos e plano de saída. Turma com só 5 vagas. Diagnóstico gratuito.",
  mensagemWhatsApp: "Olá, Marcelo! Vi a página da Mentoria em Leilões e quero o diagnóstico gratuito.",
};

export const placeholdersPendentes = [
  ...placeholdersCompartilhados,
  "Domínio final (apps/mentoria/content/pagina.ts → site.url)",
  "Formato, duração e datas da mentoria (ainda não aparecem na página)",
  "Depoimentos de alunos (apps/mentoria/content/pagina.ts → depoimentos)",
  "Validar as respostas do FAQ com o Marcelo",
];

export const topo = {
  aviso: "Turma com apenas 5 vagas · Diagnóstico gratuito pelo WhatsApp",
  cta: "Quero minha vaga",
};

export const hero = {
  selo: "Mentoria em Leilões de Imóveis",
  titulo: "Aprenda a comprar imóveis de leilão",
  destaque: "com método, não no feeling.",
  subtitulo:
    "Eu te ensino a ler edital e matrícula, calcular o teto do lance com todos os custos e sair da operação com margem. Acompanhamento de perto, em uma turma de só 5 alunos.",
  cta: "Quero meu diagnóstico gratuito",
  microcopy: "Conversa rápida pelo WhatsApp. Sem compromisso.",
  provas: ["Turma com só 5 vagas", "Do edital ao plano de saída", "Você compra com autonomia"],
  cartao: {
    rotulo: "Mentoria em Leilões",
    titulo: "Você sai da mentoria com",
    rodapeVagas: "Somente 5 vagas nesta turma",
  },
};

export const dores = {
  eyebrow: "O problema",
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
  ],
  fechamento: "Quem entende o processo compra com vantagem. Quem não entende, paga a conta.",
};

export const riscos = {
  eyebrow: "Atenção",
  titulo: "Os 4 erros que transformam desconto em prejuízo",
  itens: [
    { titulo: "Imóvel ocupado, sem plano", texto: "Arrematar sem saber o custo e o prazo para desocupar." },
    { titulo: "Dívidas que sobram para você", texto: "IPTU e condomínio não previstos no cálculo do lance." },
    { titulo: "Matrícula não lida", texto: "Penhoras, ônus e restrições que travam a escritura." },
    { titulo: "Lance que ignora custos", texto: "Esquecer comissão, ITBI, registro e reforma na conta." },
  ],
  alerta: {
    titulo: "Em uma compra de R$ 240.000, um erro pequeno custa caro",
    destaque: "R$ 24.000",
    legenda: "de prejuízo sobre o valor arrematado",
    nota: "Exemplo ilustrativo: 10% sobre um arremate de R$ 240.000. Valores reais variam.",
  },
};

export const ctaMeio = {
  texto: "Na mentoria você aprende a evitar cada um desses erros.",
  cta: "Quero aprender o método",
};

export const metodo = {
  eyebrow: "A solução",
  titulo: "O que você leva da mentoria, na mão",
  sub: "Ferramentas práticas para você analisar, dar o lance e sair da operação com segurança.",
  itens: [
    { titulo: "Checklist de edital e matrícula", texto: "Você sabe o que travar antes de dar o lance." },
    { titulo: "Planilha de viabilidade", texto: "Você calcula o teto do lance com todos os custos." },
    { titulo: "Estratégia de lance", texto: "Você entra no leilão com limite e plano definidos." },
    { titulo: "Plano de saída", texto: "Você decide revender ou alugar, com prazo e margem." },
  ],
};

export const paraQuem = {
  titulo: "Esta mentoria é para você?",
  sim: [
    "Quer investir em imóveis abaixo do mercado",
    "Quer segurança antes do primeiro lance",
    "Está disposto a estudar e aplicar o método",
  ],
  nao: ["Procura dinheiro fácil sem estudar", "Não quer ler edital e matrícula", "Espera garantia de lucro"],
};

export const sobre = {
  titulo: "Quem vai te ensinar",
  paragrafos: [
    "Leilão de imóveis é, antes de tudo, uma decisão financeira. Por isso eu olho cada operação como um investimento: risco mapeado, custos na ponta do lápis e teto de lance definido antes de entrar na disputa.",
    "Na mentoria eu te passo exatamente esse método. A turma é pequena de propósito: com só 5 alunos, eu consigo acompanhar cada um de perto até você comprar com autonomia.",
  ],
};

export const depoimentos = {
  // PLACEHOLDER: troque para true quando tiver depoimentos reais e autorizados.
  mostrar: false,
  titulo: "Quem já passou pela mentoria",
  itens: [{ nome: "Nome do aluno", contexto: "Aluno da mentoria", texto: "Depoimento real aqui." }],
};

export const preco = {
  nome: "Mentoria em Leilões",
  preco: "R$ 6.000",
  inclui: [
    "Checklist de edital e matrícula",
    "Planilha de viabilidade com todos os custos",
    "Estratégia de lance com teto definido",
    "Plano de saída: revender ou alugar",
    "Acompanhamento de perto, em turma de só 5 alunos",
  ],
  escassez: "Somente 5 vagas nesta turma",
  vagas: 5,
  comparativos: [
    { titulo: "Compare com o ganho", texto: "Na simulação, uma única operação deixou R$ 100.000 de resultado bruto." },
    { titulo: "Compare com o risco", texto: "Um edital mal lido pode apagar esse ganho, e ainda gerar prejuízo." },
  ],
  cta: "Quero garantir minha vaga",
  nota: "Antes de decidir, você faz o diagnóstico gratuito comigo.",
};

export const diagnostico = {
  eyebrow: "Próximo passo",
  titulo: "Como funciona o diagnóstico gratuito",
  sub: "Uma conversa rápida para ver se a mentoria faz sentido para você agora.",
  itens: [
    { titulo: "Você me chama", texto: "No WhatsApp ou no direct, em 1 minuto." },
    { titulo: "Eu entendo seu objetivo", texto: "Seu capital, seu perfil e o que você busca." },
    { titulo: "Mostro o caminho", texto: "Se a mentoria fizer sentido, seguimos juntos." },
  ],
};

// PLACEHOLDER: respostas escritas a partir dos slides. Validar com o Marcelo.
export const faq = [
  {
    pergunta: "Preciso entender de direito ou de leilão para começar?",
    resposta:
      "Não. Na mentoria você aprende a ler edital e matrícula do jeito certo, do zero. O que você precisa é estar disposto a estudar e aplicar o método.",
  },
  {
    pergunta: "Vocês garantem lucro?",
    resposta:
      "Não. Ninguém sério garante lucro em leilão. O método serve para reduzir o risco: você só entra com risco mapeado e teto de lance calculado com todos os custos. A simulação desta página é um exemplo ilustrativo.",
  },
  {
    pergunta: "Quanto preciso ter de capital para investir?",
    resposta:
      "Depende do tipo de imóvel, da região e do seu objetivo. No diagnóstico gratuito avaliamos o seu capital e o que é realista para o seu perfil.",
  },
  {
    pergunta: "Por que só 5 vagas?",
    resposta: "Para eu conseguir acompanhar cada aluno de perto, olhando as suas análises e os seus lances.",
  },
  {
    pergunta: "O diagnóstico é mesmo gratuito?",
    resposta: "Sim. É uma conversa sem compromisso, pelo WhatsApp ou pelo direct do Instagram.",
  },
  {
    pergunta: "E se eu não tiver tempo para estudar?",
    resposta:
      "Me conte isso no diagnóstico. Se o seu caso pedir alguém que faça a análise por você, eu te mostro a alternativa certa.",
  },
];

export const ctaFinal = {
  titulo: "O próximo bom negócio passa rápido.",
  destaque: "Esteja preparado.",
  texto: "São só 5 vagas nesta turma. Fale comigo e descubra se ainda há uma para você.",
  cta: "Quero meu diagnóstico gratuito",
};

export const ctaFixo = {
  rotulo: "Mentoria em Leilões · só 5 vagas",
  cta: "Quero minha vaga",
};
