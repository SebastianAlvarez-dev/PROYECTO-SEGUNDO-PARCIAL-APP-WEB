import FormularioBecaBase from "./FormularioBecaBase";

export default function BecaAcademica() {
  return (
    <FormularioBecaBase
      tipoBeca="academica"
      titulo="Beca Académica - ULEAM"
      extraFields={[
        { name: "materiasAprobadas", label: "Materias aprobadas", type: "number", placeholder: "Ej: 25" },
        { name: "reconocimientos", label: "Reconocimientos / méritos", type: "text", placeholder: "Ej: cuadro de honor..." },
      ]}
    />
  );
}
