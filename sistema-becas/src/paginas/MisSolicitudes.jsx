import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MisSolicitudes.css";

export default function MisSolicitudes() {
  const navigate = useNavigate();
  const [solicitudes, setSolicitudes] = useState([]);

  useEffect(() => {
    // Cargar las solicitudes almacenadas en localStorage
    const datos = JSON.parse(localStorage.getItem("solicitudesBeca")) || [];
    setSolicitudes(datos);
  }, []);

  const eliminar = (index) => {
    const ok = confirm("¿Estás seguro de borrarlo?");
    if (!ok) return;

    const copia = [...solicitudes];
    copia.splice(index, 1);

    setSolicitudes(copia);
    localStorage.setItem("solicitudesBeca", JSON.stringify(copia));
  };

  return (
    <div className="sol-fondo">
      <div className="sol-tarjeta">
        <h2 className="sol-titulo">Mis Solicitudes</h2>
        <p className="sol-subtitulo">solicitudes enviadas</p>

        {solicitudes.length === 0 ? (
          <p className="sol-vacio">No hay solicitudes enviadas</p>
        ) : (
          <div className="sol-lista">
            {solicitudes.map((sol, index) => {
              const base = sol.base || sol;

              return (
                <div className="sol-item" key={index}>
                  <p><b>Tipo de beca:</b> {sol.tipoBeca}</p>
                  <p><b>Nombre:</b> {base.nombres} {base.apellidos}</p>
                  <p><b>Cédula:</b> {base.cedula}</p>
                  <p><b>Carrera:</b> {base.carrera}</p>
                  <p><b>Semestre:</b> {base.semestre}</p>
                  <p><b>Promedio:</b> {base.promedio}</p>
                  <p><b>Motivo:</b> {base.motivo}</p>
                  <p><b>Fecha:</b> {sol.fecha}</p>
                  <p><b>Estado:</b> {sol.estado || "Pendiente"}</p>

                  {sol.extras && (
                    <div className="sol-extras">
                      <p><b>Datos adicionales:</b></p>
                      {Object.keys(sol.extras).map((key) => (
                        <p key={key}>
                          {key}: {sol.extras[key]}
                        </p>
                      ))}
                    </div>
                  )}

                  <button
                    className="sol-boton-peligro"
                    type="button"
                    onClick={() => eliminar(index)}
                  >
                    Eliminar solicitud
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <div className="sol-acciones">
          <button className="sol-boton-sec" onClick={() => navigate("/login")}>
            Volver
          </button>
        </div>
      </div>
    </div>
  );
}
