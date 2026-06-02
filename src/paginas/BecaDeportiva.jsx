import FormularioBecaBase from "./FormularioBecaBase";

export default function BecaDeportiva() {
  return (
    <FormularioBecaBase
      tipoBeca="deportiva"
      titulo="Beca Deportiva - ULEAM"
      extraFields={[
        { name: "disciplina", label: "Disciplina deportiva", type: "text", placeholder: "Ej: fútbol, atletismo..." },
        { name: "nivel", label: "Nivel", type: "text", placeholder: "Ej: provincial / nacional" },
        { name: "logros", label: "Logros deportivos", type: "text", placeholder: "Ej: campeón interuniversitario..." },
      ]}
    />
  );
}
