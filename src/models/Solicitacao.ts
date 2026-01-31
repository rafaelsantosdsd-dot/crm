export type SolicitacaoStatus = "PENDENTE" | "APROVADA" | "RECUSADA";

export type Solicitacao = {
  id: number;
  cliente: string;
  produto: string;
  status: SolicitacaoStatus;
  criadaEm: string;
};
