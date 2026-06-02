import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [tipo, setTipo] = useState("academica");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const correoval = correo.trim();
    const contra = clave.trim();

    // Validaciones para completar
    if (!correoval || !contra) {
      alert("Completa todos los campos");
      return;
    }

    // Validación del correo
    if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(correoval)) {
      alert("El correo ingresado no es válido.");
      return;
    }

    // Validación de la contraseña
    if (contra.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    // credenciales para entrar como admin
    if (correoval === "admin@uleam.com" && contra === "admin123") {
      navigate("/admin");  
    } else {
      navigate(`/beca/${tipo}`); 
    }
  };

  return (
    <div className="login-fondo">
      <div className="login-tarjeta">
        <h2 className="login-titulo">Sistema de Becas ULEAM</h2>
        <p className="login-subtitulo">Inicio de sesión estudiantes</p>

        <form onSubmit={handleSubmit} className="login-form">
          <label className="login-label">Correo</label>
          <input
            className="login-input"
            type="email"
            placeholder="Ingresa tu correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />

          <label className="login-label">Contraseña</label>
          <input
            className="login-input"
            type="password"
            placeholder="Ingresa tu contraseña"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
          />

          <label className="login-label">Tipo de beca</label>
          <select
            className="login-input"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          >
            <option value="academica">Académica</option>
            <option value="economica">Económica</option>
            <option value="deportiva">Deportiva</option>
            <option value="discapacidad">Discapacidad</option>
          </select>

          <button className="login-boton" type="submit">
            Ingresar
          </button>

          <button className="login-boton-sec" type="button" onClick={() => navigate("/solicitudes")}>
            Ver solicitudes
          </button>
        </form>
      </div>
    </div>
  );
}
