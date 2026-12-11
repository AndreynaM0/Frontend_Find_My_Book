import { useState } from "react";
import api from "../api";

function formatarPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function LivroCard({ livro, onFavoritoAlterado }) {
  const [favorito, setFavorito] = useState(livro.favorito);
  const [salvando, setSalvando] = useState(false);

  const alternarFavorito = async () => {
    setSalvando(true);
    try {
      const resposta = await api.post("/livros/favoritar", {
        titulo: livro.titulo,
        imagem: livro.imagem || "",
      });
      setFavorito(resposta.data.favorito);
      if (onFavoritoAlterado) onFavoritoAlterado(livro, resposta.data.favorito);
    } catch {
      alert("Não foi possível atualizar seus favoritos. Tente novamente.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <article className="card-livro">
      <button
        type="button"
        className={favorito ? "btn-favorito ativo" : "btn-favorito"}
        onClick={alternarFavorito}
        disabled={salvando}
        aria-pressed={favorito}
        aria-label="Favoritar livro"
      >
        <svg viewBox="0 0 24 24" width="22" height="22">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </button>

      {livro.imagem && (
        <div className="capa-livro">
          <img src={livro.imagem} alt={livro.titulo} loading="lazy" />
        </div>
      )}

      <div className="info-livro">
        <h3>{livro.titulo}</h3>

        <p className="preco-minimo">
          <strong>Menor preço:</strong>{" "}
          {livro.preco_minimo !== null
            ? formatarPreco(livro.preco_minimo)
            : "Não informado"}
        </p>

        {livro.lojas.length > 0 && (
          <>
            <p>
              <strong>Lojas:</strong>
            </p>
            <ul className="lista-lojas">
              <ul className="lista-lojas">
                {livro.lojas.map((loja, index) => (
                  <li key={index}>
                    <span>{loja.name}</span>

                    <span>{formatarPreco(loja.price)}</span>

                    <a
                      href={loja.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver oferta
                    </a>
                  </li>
                ))}
              </ul>
            </ul>
          </>
        )}
      </div>
    </article>
  );
}

export default LivroCard;
