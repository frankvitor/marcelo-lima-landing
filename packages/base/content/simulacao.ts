/** Simulação de uma operação (slides "Na prática: como o número fecha"). Usada nos dois sites. */
export const simulacao = {
  titulo: "Na prática: como o número fecha",
  subtitulo: "Simulação de uma operação com todos os custos na conta.",
  linhas: [
    { rotulo: "Avaliação do imóvel", valor: "R$ 400.000", tipo: "neutro" },
    { rotulo: "Arremate (60% da avaliação)", valor: "R$ 240.000", tipo: "custo" },
    { rotulo: "Comissão do leiloeiro (5%)", valor: "R$ 12.000", tipo: "custo" },
    { rotulo: "ITBI, registro e taxas (estimativa)", valor: "R$ 8.000", tipo: "custo" },
    { rotulo: "Reforma e regularização", valor: "R$ 20.000", tipo: "custo" },
    { rotulo: "Custo total", valor: "R$ 280.000", tipo: "total" },
    { rotulo: "Revenda", valor: "R$ 380.000", tipo: "receita" },
  ],
  resultado: { rotulo: "Resultado bruto", valor: "R$ 100.000", legenda: "em uma única operação" },
  aviso: "Exemplo ilustrativo, não é promessa de resultado. Valores reais variam por imóvel, edital e mercado.",
} as const;
