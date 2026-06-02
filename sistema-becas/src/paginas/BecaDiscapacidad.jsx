import FormularioBecaBase from "./FormularioBecaBase";

export default function BecaDiscapacidad() {
  return (
    <FormularioBecaBase
      tipoBeca="discapacidad"
      titulo="Beca por Discapacidad - ULEAM"
      extraFields={[
        { name: "porcentaje", label: "Porcentaje de discapacidad", type: "number", placeholder: "Ej: 45" },
        { name: "tipoDiscapacidad", label: "Tipo de discapacidad", type: "text", placeholder: "Ej: física, visual..." },
        { name: "carnetConadis", label: "N° Carnet CONADIS", type: "text", placeholder: "Ej: 123456" },
      ]}
    />
  );
}
