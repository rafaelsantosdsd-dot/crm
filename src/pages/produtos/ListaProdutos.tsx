import { useEffect, useState } from "react";
import type { Produto } from "../../models/Produto";
import { produtoService } from "../../services/produtoService";
import { Link } from "react-router-dom";

export default function ListaProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);

  useEffect(() => {
    produtoService.listar().then(setProdutos);
  }, []);

  return (
    <div>
      <h1>Produtos</h1>
      <Link to="/produtos/novo">Novo Produto</Link>

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {produtos.map((p) => (
            <tr key={p.id}>
              <td>{p.nome}</td>
              <td>R$ {p.preco}</td>
              <td>{p.estoque}</td>
              <td>{p.ativo ? "Ativo" : "Inativo"}</td>
              <td>
                <Link to={`/produtos/${p.id}`}>Editar</Link>
                <button onClick={() => p.id && produtoService.remover(p.id)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
