import type { Solicitacao } from "../models/Solicitacao";

export const solicitacaoService = {
  listar: async (): Promise<Solicitacao[]> => {
    return new Promise((res) =>
      setTimeout(
        () =>
          res([
            {
              id: 1,
              cliente: "Maria Silva",
              produto: "Produto A",
              status: "PENDENTE",
              criadaEm: "2026-01-20",
            },
          ]),
        400
      )
    );
  },

  criar: async (_s: Solicitacao) => {
    return new Promise((res) => setTimeout(res, 400));
  },
};
