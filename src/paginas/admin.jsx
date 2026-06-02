import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

export default function AdminPanel() {
  const [solicitudes, setSolicitudes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Cargar las solicitudes almacenadas en localStorage
    const solicitudesGuardadas = JSON.parse(localStorage.getItem("solicitudesBeca")) || [];
    setSolicitudes(solicitudesGuardadas);
  }, []);

  const aceptarSolicitud = (index) => {
    // Muestra una confirmacion antes de aceptar la solicitud por si acaso
    const confirmacion = window.confirm("¿Estás seguro de aceptar esta solicitud?");
    if (confirmacion) {
      const nuevasSolicitudes = [...solicitudes];
      nuevasSolicitudes[index].estado = "Aceptada";
      setSolicitudes(nuevasSolicitudes);
      localStorage.setItem("solicitudesBeca", JSON.stringify(nuevasSolicitudes));
    }
  };

  const rechazarSolicitud = (index) => {
    // Lo mismo, pero para rechazar la solicitud
    const confirmacion = window.confirm("¿Estás seguro de rechazar esta solicitud?");
    if (confirmacion) {
      const nuevasSolicitudes = [...solicitudes];
      nuevasSolicitudes[index].estado = "Rechazada"; 
      setSolicitudes(nuevasSolicitudes);
      localStorage.setItem("solicitudesBeca", JSON.stringify(nuevasSolicitudes)); 
    }
  };

  const handleSearch = (e) => {
    setBusqueda(e.target.value);
  };

  // el filtra las solicitudes según la búsqueda
  const solicitudesFiltradas = solicitudes.filter((solicitud) =>
    solicitud.base.cedula.includes(busqueda)  // Compara la cédula con la busqueda puesta
  );

  return (
    <div className="admin-fondo">
      <div className="admin-tarjeta">
        <h2 className="admin-titulo">Panel de Administrador</h2>
        <p className="admin-subtitulo">Gestión de solicitudes</p>

        <div className="admin-busqueda">
          <label className="admin-busqueda-label">Busqueda por Cédula:</label>
          <input
            className="admin-busqueda-input"
            type="text"
            placeholder="Ingresa la cédula"
            value={busqueda}
            onChange={handleSearch}
          />
        </div>

        <div className="admin-lista">
          {solicitudesFiltradas.map((solicitud, index) => (
            <div key={index} className="admin-item">
              <h3 className="admin-subtitulo">{solicitud.base.nombres} {solicitud.base.apellidos}</h3>
              <p><strong>Cédula:</strong> {solicitud.base.cedula}</p>
              <p><strong>Carrera:</strong> {solicitud.base.carrera}</p>
              <p><strong>Promedio:</strong> {solicitud.base.promedio}</p>
              <p><strong>Motivo:</strong> {solicitud.base.motivo}</p>
              <p><strong>Estado:</strong> {solicitud.estado || "Pendiente"}</p>

              <div className="admin-acciones">
                <button className="admin-boton-sec" onClick={() => aceptarSolicitud(index)}>
                  Aceptar
                </button>
                <button className="admin-boton-peligro" onClick={() => rechazarSolicitud(index)}>
                  Rechazar
                </button>
              </div>
            </div>
          ))}
        </div>

        <button className="admin-boton-sec2" type="button" onClick={() => navigate("/login")}>
          Volver al Login
        </button>
      </div>
    </div>
  );
}
