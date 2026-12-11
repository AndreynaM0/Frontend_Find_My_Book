import { useState } from "react";
import api from "../api";
import LivroCard from "./LivroCard";
import Paginacao from "./Paginacao";
import "../styles/busca.css";

function Busca() {
  const [titulo, setTitulo] = useState("");
  const [precoMax, setPrecoMax] = useState("");
  const [ordem, setOrdem] = useState("");

  const [resultado, setResultado] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const buscarLivros = async (paginaDesejada) => {
    setCarregando(true);
    setErro("");
    try {
      const resposta = await api.get("/livros", {
        params: { titulo, preco_max: precoMax, ordem, pagina: paginaDesejada },
      });
      setResultado(resposta.data);   // TODO
    } catch (erro) {
      setErro(erro.response?.data?.erro || "Não foi possível buscar os livros.");
    } finally {
      setCarregando(false);
    }
  };

  const aoEnviar = (e) => {
    e.preventDefault();
    buscarLivros(1);
  };

  return (
    <main className="container">
      <section className="area-busca">
        <h2>Buscar livros</h2>
        <p className="descricao">Pesquise pelo título ou pelo nome do autor.</p>

        <form onSubmit={aoEnviar}>
          <input
            type="text"
            placeholder="Digite o título ou nome do autor..."
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
          <input
            type="number"
            min="0"
            className="campo-preco"
            placeholder="Preço máx. (R$)"
            value={precoMax}
            onChange={(e) => setPrecoMax(e.target.value)}
          />
          <select value={ordem} onChange={(e) => setOrdem(e.target.value)}>
            <option value="">Relevância</option>
            <option value="menor_preco">Menor preço</option>
            <option value="maior_preco">Maior preço</option>
          </select>
          <button type="submit">Buscar</button>
        </form>
      </section>

      {carregando && <p className="carregando">Buscando preços...</p>}
      {erro && <p className="erro-busca">{erro}</p>}

      {resultado && !carregando && (
        <section className="resultados">
          <h2>Resultados da busca</h2>
          <p className="total-resultados">{resultado.total} livro(s) encontrado(s)</p>

          {resultado.itens.length > 0 ? (
            <div className="lista-livros">
              {resultado.itens.map((livro) => (
                <LivroCard key={livro.titulo} livro={livro} />
              ))}
            </div>
          ) : (
            <p className="sem-resultados">
              Nenhum livro encontrado. Tente pesquisar por outro título ou autor.
            </p>
          )}

          <Paginacao
            pagina={resultado.pagina}
            totalPaginas={resultado.total_paginas}
            onMudar={buscarLivros}
          />
        </section>
      )}
    </main>
  );
}

export default Busca;