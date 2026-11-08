import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Layout from "./components/Layout";
import { useTranslation } from "./i18n/useTranslation";

const Narrativa = lazy(() => import("./pages/Narrativa"));
const Detalles = lazy(() => import("./pages/Detalles"));
const Brechas = lazy(() => import("./pages/Brechas"));
const Correlaciones = lazy(() => import("./pages/Correlaciones"));
const Tendencias = lazy(() => import("./pages/Tendencias"));
const Provincias = lazy(() => import("./pages/Provincias"));
const Proyecciones = lazy(() => import("./pages/Proyecciones"));
const ModeloIA = lazy(() => import("./pages/ModeloIA"));

function LoadingPage() {
  const { t } = useTranslation();
  return <div role="status">{t("loading")}</div>;
}

function NotFound() {
  const { t } = useTranslation();
  return (
    <div>
      <h1>{t("not_found_title")}</h1>
      <p>{t("not_found_message")}</p>
      <Link className="not-found-link" to="/">{t("back_home")}</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingPage />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Narrativa />} />
            <Route path="/detalles" element={<Detalles />} />
            <Route path="/brechas" element={<Brechas />} />
            <Route path="/correlaciones" element={<Correlaciones />} />
            <Route path="/tendencias" element={<Tendencias />} />
            <Route path="/provincias" element={<Provincias />} />
            <Route path="/proyecciones" element={<Proyecciones />} />
            <Route path="/modelo-ia" element={<ModeloIA />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
