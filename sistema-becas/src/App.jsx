import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./paginas/Login";

import BecaAcademica from "./paginas/BecaAcademica";
import BecaEconomica from "./paginas/BecaEconomica";
import BecaDeportiva from "./paginas/BecaDeportiva";
import BecaDiscapacidad from "./paginas/BecaDiscapacidad";
import MisSolicitudes from "./paginas/MisSolicitudes";
import AdminPanel from "./paginas/admin";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        <Route path="/beca/academica" element={<BecaAcademica />} />
        <Route path="/beca/economica" element={<BecaEconomica />} />
        <Route path="/beca/deportiva" element={<BecaDeportiva />} />
        <Route path="/beca/discapacidad" element={<BecaDiscapacidad />} />
        <Route path="/solicitudes" element={<MisSolicitudes />} />
        
        {/* Ruta para el administrador */}
        <Route path="/admin" element={<AdminPanel />} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

