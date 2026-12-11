function Cabecalho({ tela, irPara, sair }) {
  return (
    <header className="cabecalho">
      <div className="cabecalho-conteudo">
        <div className="titulo-site">
          <h1>Find My Book</h1>
          <p>Encontre seu próximo livro favorito.</p>
        </div>

        <nav className="menu">
          {tela === "busca" ? (
            <a href="#" onClick={(e) => { e.preventDefault(); irPara("favoritos"); }}>
              Meus livros
            </a>
          ) : (
            <a href="#" onClick={(e) => { e.preventDefault(); irPara("busca"); }}>
              Buscar
            </a>
          )}

          <button type="button" className="link-logout" onClick={sair}>
            Sair
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Cabecalho;