import { useState, useEffect } from "react";
import api from "../api";
import LivroCard from "./LivroCard";
import "../styles/busca.css";

function Favoritos({ usuario, irParaBusca }) {
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");


  useEffect(() => {
    const carregarFavoritos = async () => {
      try {
        const resposta = await api.get("/livros/adicionados");
        setLivros(resposta.data.livros);   
      } catch (erro) {
        setErro(erro.response?.data?.erro || "Não foi possível carregar seus favoritos.");
      } finally {
        setCarregando(false);
      }
    };

    carregarFavoritos();
  }, []);

  
  const alterarFavorito = (livroAlterado, eFavorito) => {
    if (!eFavorito) {
      setLivros(livros.filter((livro) => livro.titulo !== livroAlterado.titulo));
    }
  };

  return (
    <main className="container">
      <section className="saudacao">
        <h2>Olá, {usuario?.nome}</h2>
        <p className="descricao">Esses são os livros que você salvou.</p>
      </section>

      <section className="resultados">
        <h2>Meus favoritos</h2>

        {carregando && <p className="carregando">Carregando favoritos e preços...</p>}
        {erro && <p className="erro-busca">{erro}</p>}

        {!carregando && !erro && (
          livros.length > 0 ? (
            <div className="lista-livros">
              {livros.map((livro) => (
                <LivroCard
                  key={livro.titulo}
                  livro={livro}
                  onFavoritoAlterado={alterarFavorito}
                />
              ))}
            </div>
          ) : (
            <p className="sem-resultados">
              Você ainda não salvou nenhum livro.{" "}
              <a href="#" onClick={(e) => { e.preventDefault(); irParaBusca(); }}>
                Faça uma busca
              </a>{" "}
              e adicione seus favoritos.
            </p>
          )
        )}
      </section>
    </main>
  );
}

export default Favoritos;