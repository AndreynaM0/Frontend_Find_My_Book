import { useState } from "react";
import api from "../api";
import "../styles/auth.css";

function Login({ onLogin, irParaCadastro }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const entrar = async (e) => {
    e.preventDefault();
    setMensagem("");
    try {
      const resposta = await api.post("/auth/login", { email, senha });
      onLogin(resposta.data.usuario) 
    } catch (erro) {
      setMensagem(erro.response?.data?.erro || "Não foi possível conectar ao servidor");
    }
  };

  return (
    <main className="auth-container">
      <section className="card-login">
        <h1>Bem-vindo de volta!</h1>
        <p className="subtitulo">Entre com seus dados para acessar sua conta.</p>

        {mensagem && <p className="mensagem">{mensagem}</p>}

        <form onSubmit={entrar}>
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
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required/>

            </div>

          <button type="submit">Entrar</button>
        </form>

        <p className="rodape">
          Ainda não tem uma conta?{" "}
          <a href="#" onClick={(e) => { e.preventDefault(); irParaCadastro(); }}>
            Cadastre-se
          </a>
        </p>
      </section>
    </main>
  );
}

export default Login;