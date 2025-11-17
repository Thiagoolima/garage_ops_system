import { useState } from "react";
import { FaRegUser } from "react-icons/fa6";
import { RiLockPasswordLine } from "react-icons/ri";
import logo from "../../assets/images/logo_next.png";
import "./Login.css";

const Login = () => {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="container">
      <div className="display_login">
        <img
          className="logo_next"
          src={logo}
          alt="Logotipo Next - Soluções Inteligentes"
        />

        <form
          className="card_login"
          onSubmit={(e) => {
            e.preventDefault();
            console.log(user, password);
          }}
        >
          <div className="left_align">
            <p>Efetue seu login...</p>
          </div>
          <div className="input_group">
            <input
              type="email"
              name="email"
              placeholder="Usuário"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
            <FaRegUser className="icon" />
          </div>
          <div className="input_group">
            <input
              type="password"
              name="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <RiLockPasswordLine className="icon" />
          </div>
          <div className="right_align">
            <a className="link_recovery" href="/recuperar-senha">
              Esqueceu sua senha?
            </a>
          </div>
          <button type="submit">ENTRAR</button>
          <a className="link_cadastro" href="/cadastro">
            Não tem uma conta? Crie uma agora!
          </a>
        </form>
      </div>
    </div>
  );
};

export default Login;
