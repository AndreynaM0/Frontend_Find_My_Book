function Paginacao({ pagina, totalPaginas, onMudar }) {
  if (totalPaginas <= 1) return null;

  return (
    <div className="paginacao">
      <button disabled={pagina === 1} onClick={() => onMudar(pagina - 1)}>
        Anterior
      </button>

      <span>Página {pagina} de {totalPaginas}</span>

      <button disabled={pagina === totalPaginas} onClick={() => onMudar(pagina + 1)}>
        Próxima
      </button>
    </div>
  );
}

export default Paginacao;