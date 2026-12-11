import { useState } from "react";
import api from "../api";
import "../styles/auth.css";

function Cadastro({ onLogin, irParaLogin }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const cadastrar = async (e) => {
    e.preventDefault();
    setMensagem("");
    try {
      const resposta = await api.post("/auth/cadastro", { nome, email, senha });
      onLogin(resposta.data.usuario);
    } catch (erro) {
      setMensagem(
        erro.response?.data?.erro || "Não foi possível conectar ao servidor",
      );
    }
  };

  return (
    <main className="auth-container">
      <section className="card-login">
        <h1>Criar conta</h1>
        <p className="subtitulo">Preencha os seus dados para se cadastrar.</p>

        {mensagem && <p className="mensagem">{mensagem}</p>}

        <form onSubmit={cadastrar}>
          <div className="campo">
            <label htmlFor="nome">Nome</label>
            <input
              type="text"
              id="nome"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              placeholder="seuemail@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              placeholder="Crie uma senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit">Cadastrar</button>
        </form>

        <p className="rodape">
          Já possui uma conta?{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              irParaLogin();
            }}
          >
            Faça login
          </a>
        </p>
      </section>
    </main>
  );
}

export default Cadastro;
