import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Brechas from "./pages/Brechas";
import Correlaciones from "./pages/Correlaciones";
import Tendencias from "./pages/Tendencias";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/brechas" element={<Brechas />} />
          <Route path="/correlaciones" element={<Correlaciones />} />
          <Route path="/tendencias" element={<Tendencias />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
