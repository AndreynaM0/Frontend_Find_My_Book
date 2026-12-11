import { useState, useEffect } from "react";
import api from "./src/api";
import Login from "./src/components/Login";
import Cadastro from "./src/components/Cadastro";
import Cabecalho from "./src/components/Cabecalho";
import Busca from "./src/components/Busca";
import Favoritos from "./src/components/Favoritos";
import "./src/styles/global.css";

function App() {
  const [usuario, setUsuario] = useState(null);
  const [tela, setTela] = useState("login");
  const [verificando, setVerificando] = useState(true);

  useEffect(() => {
    const verificarSessao = async () => {
      try {
        const resposta = await api.get("/auth/eu");
        setUsuario(resposta.data.usuario);
        setTela("busca");
      } catch {
        setUsuario(null);
      } finally {
        setVerificando(false);
      }
    };
    verificarSessao();
  }, []);

  const fazerLogin = (dadosUsuario) => {
    setUsuario(dadosUsuario);
    setTela("busca");
  };

  if (verificando) return <p>Carregando...</p>;

  const sair = async () => {
    await api.post("/auth/logout");
    setUsuario(null);
    setTela("login");
  };

  return (
    <>
      {tela === "login" && (
        <Login
          onLogin={fazerLogin}
          irParaCadastro={() => setTela("cadastro")}
        />
      )}
      {tela === "cadastro" && (
        <Cadastro onLogin={fazerLogin} irParaLogin={() => setTela("login")} />
      )}

      {(tela === "busca" || tela === "favoritos") && (
        <>
          <Cabecalho tela={tela} irPara={setTela} sair={sair} />
          {tela === "busca" && <Busca />}
          {tela === "favoritos" && (<Favoritos usuario={usuario} irParaBusca={() => setTela("busca")} />)}
          <footer className="rodape">
            <p>FindMyBook 2026</p>
          </footer>
        </>
      )}
    </>
  );
}

export default App;
