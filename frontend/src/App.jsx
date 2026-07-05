import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Brechas from "./pages/Brechas";
import Correlaciones from "./pages/Correlaciones";
import Tendencias from "./pages/Tendencias";
import Provincias from "./pages/Provincias";
import Proyecciones from "./pages/Proyecciones";
import ModeloIA from "./pages/ModeloIA";
import Comparativo from "./pages/Comparativo";
import Microdatos from "./pages/Microdatos";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/brechas" element={<Brechas />} />
          <Route path="/correlaciones" element={<Correlaciones />} />
          <Route path="/tendencias" element={<Tendencias />} />
          <Route path="/provincias" element={<Provincias />} />
          <Route path="/proyecciones" element={<Proyecciones />} />
          <Route path="/modelo-ia" element={<ModeloIA />} />
          <Route path="/comparativo" element={<Comparativo />} />
          <Route path="/microdatos" element={<Microdatos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
