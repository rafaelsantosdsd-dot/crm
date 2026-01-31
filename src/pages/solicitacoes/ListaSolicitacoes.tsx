import { useEffect, useState } from "react";
import { solicitacaoService } from "../../services/solicitacaoService";
import type { Solicitacao } from "../../models/Solicitacao";

export default function ListaSolicitacoes() {
  const [lista, setLista] = useState<Solicitacao[]>([]);

  useEffect(() => {
    solicitacaoService.listar().then(setLista);
  }, []);

  return (
    <div>
      <h1>Solicitações</h1>

      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Produto</th>
            <th>Status</th>
            <th>Criada em</th>
          </tr>
        </thead>

        <tbody>
          {lista.map((s) => (
            <tr key={s.id}>
              <td>{s.cliente}</td>
              <td>{s.produto}</td>
              <td>{s.status}</td>
              <td>{s.criadaEm}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
