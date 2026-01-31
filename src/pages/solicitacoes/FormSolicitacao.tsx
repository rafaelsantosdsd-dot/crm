import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type {
  Solicitacao,
  SolicitacaoStatus,
} from "../../models/Solicitacao";
import { solicitacaoService } from "../../services/solicitacaoService";

const statusOptions: SolicitacaoStatus[] = [
  "PENDENTE",
  "APROVADA",
  "RECUSADA",
];

export default function FormSolicitacao() {
  const navigate = useNavigate();

  const [form, setForm] = useState<Solicitacao>({
    id: 0,
    cliente: "",
    produto: "",
    status: "PENDENTE",
    criadaEm: new Date().toISOString().split("T")[0],
  });

  const handleChange =
    <K extends keyof Solicitacao>(key: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => ({
        ...prev,
        [key]: e.target.value as Solicitacao[K],
      }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await solicitacaoService.criar(form);
    alert("Solicitação enviada com sucesso ✅");
    navigate("/solicitacoes");
  };

  return (
    <div>
      <h1>Nova Solicitação</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Cliente</label>
          <input
            value={form.cliente}
            onChange={handleChange("cliente")}
            required
          />
        </div>

        <div>
          <label>Produto</label>
          <input
            value={form.produto}
            onChange={handleChange("produto")}
            required
          />
        </div>

        <div>
          <label>Status</label>
          <select
            value={form.status}
            onChange={handleChange("status")}
            disabled
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <button type="submit">Enviar Solicitação</button>
      </form>
    </div>
  );
}
