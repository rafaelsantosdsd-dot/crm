import type { Produto } from "../models/Produto";

const produtosMock: Produto[] = [
  { id: 1, nome: "Produto A", descricao: "Desc A", preco: 100, estoque: 10, ativo: true },
  { id: 2, nome: "Produto B", descricao: "Desc B", preco: 250, estoque: 5, ativo: true },
];

export const produtoService = {
  listar: async (): Promise<Produto[]> => {
    return new Promise((res) => setTimeout(() => res(produtosMock), 400));
  },

  salvar: async (produto: Produto) => {
    return new Promise((res) => setTimeout(res, 400));
  },

  remover: async (id: number) => {
    return new Promise((res) => setTimeout(res, 400));
  },
};
