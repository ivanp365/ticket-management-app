import { useState } from "react";
import "./App.css";

function App() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const login = async () => {

    try {

      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      });

      const data = await response.json();

      if (data.success) {

        localStorage.setItem("token", data.data.token);

        setMensaje("Login exitoso ✅");

        setTimeout(() => {
          window.location.reload();
        }, 1000);

      } else {
        setMensaje("Credenciales incorrectas");
      }

    } catch (error) {
      console.error(error);
      setMensaje("Error conectando al backend");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  const token = localStorage.getItem("token");

  if (token) {
    return (
      <div className="container">
        <h1>Dashboard</h1>

        <p>Usuario autenticado ✅</p>

        <button onClick={logout}>
          Cerrar sesión
        </button>
      </div>
    );
  }

  return (
    <div className="container">

      <h1>Login Soporte</h1>

      <input
        type="text"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={login}>
        Ingresar
      </button>

      <p>{mensaje}</p>

    </div>
  );
}

export default App;