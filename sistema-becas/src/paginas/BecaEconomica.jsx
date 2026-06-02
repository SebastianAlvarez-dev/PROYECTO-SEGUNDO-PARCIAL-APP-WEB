import FormularioBecaBase from "./FormularioBecaBase";

export default function BecaEconomica() {
  return (
    <FormularioBecaBase
      tipoBeca="economica"
      titulo="Beca Económica / Socioeconómica - ULEAM"
      extraFields={[
        { name: "ingresoFamiliar", label: "Ingreso familiar mensual (USD)", type: "number", placeholder: "Ej: 450" },
        { name: "personasHogar", label: "Personas en el hogar", type: "number", placeholder: "Ej: 5" },
      ]}
    />
  );
}
