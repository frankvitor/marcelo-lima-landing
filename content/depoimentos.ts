/**
 * Depoimentos.
 * PLACEHOLDER: a seção só aparece na página quando `mostrar` for true.
 * Use apenas depoimentos reais e autorizados.
 */

export type Depoimento = {
  nome: string;
  contexto: string; // ex.: "Aluno da mentoria" ou "Cliente da assessoria"
  texto: string;
};

export const depoimentos = {
  mostrar: false,
  titulo: "Quem já passou por aqui",
  itens: [
    {
      nome: "Nome do aluno",
      contexto: "Aluno da mentoria",
      texto: "Depoimento real aqui.",
    },
    {
      nome: "Nome do cliente",
      contexto: "Cliente da assessoria",
      texto: "Depoimento real aqui.",
    },
  ] as Depoimento[],
};
