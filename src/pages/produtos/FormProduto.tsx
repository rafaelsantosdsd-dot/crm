import { useState } from "react";
import type { Produto } from "../../models/Produto";
import { useNavigate } from "react-router-dom";
import { produtoService } from "../../services/produtoService";

export default function FormProduto() {
  const navigate = useNavigate();
  const [produto, setProduto] = useState<Produto>({
    nome: "",
    descricao: "",
    preco: 0,
    estoque: 0,
    ativo: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await produtoService.salvar(produto);
    navigate("/produtos");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nome"
        value={produto.nome}
        onChange={(e) => setProduto({ ...produto, nome: e.target.value })}
      />
      <input
        placeholder="Descrição"
        value={produto.descricao}
        onChange={(e) => setProduto({ ...produto, descricao: e.target.value })}
      />
      <input
        type="number"
        placeholder="Preço"
        value={produto.preco}
        onChange={(e) => setProduto({ ...produto, preco: +e.target.value })}
      />
      <input
        type="number"
        placeholder="Estoque"
        value={produto.estoque}
        onChange={(e) => setProduto({ ...produto, estoque: +e.target.value })}
      />

      <button type="submit">Salvar</button>
    </form>
  );
}
