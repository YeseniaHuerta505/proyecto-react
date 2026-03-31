import { useState } from "react";
import "./Login.css";

// Base de datos ficticia
const users = [
  { userName: "admin", password: "MicroTDH" },
  { userName: "yesenia", password: "Staring" },
];

function Login({ setUser }) {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const validandoDatos = (e) => {
    e.preventDefault();

    if (userName === "" || password === "") {
      setError(true);
      setErrorMessage("Todos los campos son obligatorios");
      return;
    }

    const user = users.find(
      (u) => u.userName === userName && u.password === password
    );

    if (user) {
      setError(false);
      setUser(userName);
    } else {
      setError(true);
      setErrorMessage("Nombre de usuario o contraseña incorrecta");
    }

    setUserName("");
    setPassword("");
  };

  // EL RETURN VA DENTRO DE LA FUNCIÓN
  return (
    <div className="login-wrapper">
      <div className="container">
        <h1>Iniciar sesión</h1>

        <form onSubmit={validandoDatos}>
          <input
            type="text"
            placeholder="Nombre de Usuario"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Iniciar sesión</button>
        </form>

        {error && <p>{errorMessage}</p>}
      </div>
    </div>
  );
}

export default Login;