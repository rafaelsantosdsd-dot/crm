import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListaProdutos from "./pages/produtos/ListaProdutos";
import FormProduto from "./pages/produtos/FormProduto";
import ListaSolicitacoes from "./pages/solicitacoes/ListaSolicitacoes";
import FormSolicitacao from "./pages/solicitacoes/FormSolicitacao";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/produtos" element={<ListaProdutos />} />
        <Route path="/produtos/novo" element={<FormProduto />} />
        <Route path="/solicitacoes" element={<ListaSolicitacoes />} />
        <Route path="/solicitacoes/nova" element={<FormSolicitacao />} />
      </Routes>
    </BrowserRouter>
  );
}
