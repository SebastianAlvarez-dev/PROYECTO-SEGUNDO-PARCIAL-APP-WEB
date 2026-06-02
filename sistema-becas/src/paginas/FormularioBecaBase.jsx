import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FormularioBeca.css";

const BASE_FORM = {
  nombres: "",
  apellidos: "",
  cedula: "",
  carrera: "",
  semestre: "",
  promedio: "",
  motivo: "",
};

export default function FormularioBecaBase({ tipoBeca, titulo, extraFields }) {
  const navigate = useNavigate();

  const [form, setForm] = useState(BASE_FORM);
  const [extras, setExtras] = useState({});

  const fields = useMemo(() => extraFields || [], [extraFields]);

  const onChangeBase = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onChangeExtra = (e) => {
    const { name, value } = e.target;
    setExtras((prev) => ({ ...prev, [name]: value }));
  };

  // Validaciones DE CAMPOS
  const validar = () => {
    // Valida que los campos de nombres y apellidos solo contengan letras
    const Letras = /^[A-Za-záéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!Letras.test(form.nombres)) return "El campo Nombres solo puede contener letras.";
    if (!Letras.test(form.apellidos)) return "El campo Apellidos solo puede contener letras.";

    // Validar que el semestre sea un número entero 
    const semestre = parseInt(form.semestre, 10);
    if (isNaN(semestre) || semestre < 1 || semestre > 10) return "El semestre debe ser un número entero entre 1 y 10.";

    // Valida que todos los campos sean completadoS
    for (const key in form) {
      if (String(form[key]).trim() === "") return "Completa todos los campos antes de enviar.";
    }

    // Valida la cédula con 10 digitos
    if (!/^\d{10}$/.test(form.cedula.trim())) return "La cédula debe tener 10 dígitos numéricos.";

    // Valida el promedio
    const prom = Number(form.promedio);
    if (Number.isNaN(prom) || prom < 0 || prom > 10) return "El promedio debe estar entre 0 y 10.";

    // Validación de campos adicionales
    for (const f of fields) {
      const v = extras[f.name];
      if (String(v ?? "").trim() === "") return `Completa el campo adicional: ${f.label}`;
    }

    return null;
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const error = validar();
    if (error) return alert(error);

    // Esto es para que lea lo que guardamos
    const solicitudes = JSON.parse(localStorage.getItem("solicitudesBeca")) || [];

    // aca basicamente Copiamos los datos del formulario y le agregamos la fecha
    const nuevaSolicitud = {
      tipoBeca,
      base: { ...form, promedio: Number(form.promedio) },
      extras,
      fecha: new Date().toLocaleString(),
    };

    // Guardamos la solicitud en formato JSON en el localStorage
    solicitudes.push(nuevaSolicitud);
    localStorage.setItem("solicitudesBeca", JSON.stringify(solicitudes));

    alert("Solicitud guardada");
    navigate("/login");
  };

  return (
    <div className="form-fondo">
      <div className="form-tarjeta">
        <h2 className="form-titulo">{titulo}</h2>
        <p className="form-subtitulo">Completa tus datos correctamente</p>

        <form onSubmit={onSubmit} className="form-grid">
          <input className="form-input" type="text" name="nombres" placeholder="Nombres" value={form.nombres} onChange={onChangeBase} />
          <input className="form-input" type="text" name="apellidos" placeholder="Apellidos" value={form.apellidos} onChange={onChangeBase} />
          <input className="form-input" type="text" name="cedula" placeholder="Cédula" value={form.cedula} onChange={onChangeBase} />
          <input className="form-input" type="text" name="carrera" placeholder="Carrera" value={form.carrera} onChange={onChangeBase} />
          <input className="form-input" type="number" name="semestre" placeholder="Semestre" value={form.semestre} onChange={onChangeBase} min="1" max="10" />
          <input className="form-input" type="number" name="promedio" placeholder="Promedio" value={form.promedio} onChange={onChangeBase} />

          {fields.length > 0 && (
            <div className="form-seccion">
              <h3 className="form-subtitulo">Datos adicionales</h3>

              {fields.map((f) => (
                <div key={f.name} className="form-campo">
                  <label className="form-label">{f.label}</label>
                  <input
                    className="form-input"
                    type={f.type || "text"}
                    name={f.name}
                    placeholder={f.placeholder || ""}
                    value={extras[f.name] ?? ""}
                    onChange={onChangeExtra}
                  />
                </div>
              ))}
            </div>
          )}

          <textarea
            className="form-input form-textarea"
            name="motivo"
            placeholder="Motivo de la solicitud"
            value={form.motivo}
            onChange={onChangeBase}
          />

          <button className="form-boton" type="submit">Enviar Solicitud</button>

          <button className="form-boton-sec" type="button" onClick={() => navigate("/login")}>
            Volver al Login
          </button>
        </form>
      </div>
    </div>
  );
}
