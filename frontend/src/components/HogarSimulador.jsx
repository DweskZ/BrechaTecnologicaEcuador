import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { api } from "../services/api";
import { Card, Loading, ErrorMsg } from "./ui";
import { useTranslation } from "../i18n/useTranslation";

const DEBOUNCE_MS = 300;
const BOOLS = [
  ["jefe_ocupado", "sim_employed"],
  ["jefe_afiliado_seguro", "sim_insured"],
  ["alguien_estudia", "sim_studying"],
  ["vivienda_propia", "sim_owned"],
];

// Convierte el perfil del formulario al cuerpo que espera POST /api/ml/simular.
function aPayload(perfil) {
  const out = { ...perfil };
  BOOLS.forEach(([k]) => { out[k] = Boolean(out[k]); });
  return out;
}

export default function HogarSimulador() {
  const { t } = useTranslation();
  const [reintento, setReintento] = useState(0);
  const [config, setConfig] = useState(null);
  const [configError, setConfigError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api.mlSimuladorConfig()
      .then((c) => { if (!cancelled) { setConfig(c); setConfigError(null); } })
      .catch((e) => { if (!cancelled) setConfigError(e.message); });
    return () => { cancelled = true; };
  }, [reintento]);

  return (
    <Card title="Simulador de hogar" expandable={false} method="POST" endpoint="/ml/simular" style={{ marginBottom: 32 }}>
      {!config && !configError && <Loading height={160} />}
      {configError && !config && (
        <div>
          <ErrorMsg message={t("sim_config_error")} />
          <div className="sim-status"><button type="button" onClick={() => setReintento((n) => n + 1)}>{t("sim_retry")}</button></div>
        </div>
      )}
      {config && <Simulador config={config} />}
    </Card>
  );
}

function Simulador({ config }) {
  const { t, text, language } = useTranslation();
  const uid = useId();
  const [perfil, setPerfil] = useState(config.por_defecto);
  const [presetActivo, setPresetActivo] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [estado, setEstado] = useState("loading"); // loading | ok | error | offline
  const [reintento, setReintento] = useState(0);
  const ultimo = useRef(0);

  const set = useCallback((campo, valor) => {
    setPerfil((p) => ({ ...p, [campo]: valor }));
    setPresetActivo(null);
  }, []);

  // Solicitud con debounce; las respuestas viejas se descartan.
  useEffect(() => {
    const id = ++ultimo.current;
    const ctrl = new AbortController();
    setEstado("loading");
    const timer = setTimeout(() => {
      api.mlSimular({ ...aPayload(perfil), anio: config.anio }, ctrl.signal)
        .then((r) => { if (id === ultimo.current) { setResultado(r); setEstado("ok"); } })
        .catch((e) => {
          if (e.name === "AbortError" || id !== ultimo.current) return;
          setEstado(typeof navigator !== "undefined" && navigator.onLine === false || e instanceof TypeError ? "offline" : "error");
        });
    }, DEBOUNCE_MS);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [perfil, config.anio, reintento]);

  useEffect(() => {
    const online = () => setReintento((n) => n + 1);
    window.addEventListener("online", online);
    return () => window.removeEventListener("online", online);
  }, []);

  const r = config.rangos;
  const ingresoMax = Math.ceil(r.ingreso_per_capita_p99 / 50) * 50;
  const menoresMax = Math.min(r.n_menores[1], perfil.n_miembros);
  const anios = config.anios_disponibles;
  const pct = (p) => {
    const n = Math.round(p * 100);
    return language === "es" ? `${n} %` : `${n}%`;
  };
  const prob = resultado?.probabilidad;
  const base = resultado?.base_nacional ?? config.base_nacional;
  const diff = resultado ? Math.abs(Math.round(resultado.diferencia_pp)) : null;
  const ocupado = estado === "loading";

  const aplicarPreset = (p) => { setPerfil(p.perfil); setPresetActivo(p.id); };
  const presetsLabel = useMemo(() => ({
    rural_amazonico: t("sim_preset_rural_amazonico"),
    urbano_pichincha: t("sim_preset_urbano_pichincha"),
  }), [t]);
  const activo = config.presets.find((p) => p.id === presetActivo);

  const slider = (campo, etiqueta, min, max, step, formato = (v) => v) => {
    const id = `${uid}-${campo}`;
    return (
      <div className="sim-field">
        <label htmlFor={id} className="sim-label">
          <span>{t(etiqueta)}</span>
          <output htmlFor={id}>{formato(perfil[campo])}</output>
        </label>
        <input id={id} type="range" min={min} max={max} step={step}
          value={Math.min(perfil[campo], max)}
          aria-valuetext={String(formato(perfil[campo]))}
          onChange={(e) => set(campo, Number(e.target.value))} />
      </div>
    );
  };

  const select = (campo, etiqueta, opciones) => {
    const id = `${uid}-${campo}`;
    return (
      <div className="sim-field">
        <label htmlFor={id} className="sim-label"><span>{t(etiqueta)}</span></label>
        <select id={id} className="field-select" value={perfil[campo]} onChange={(e) => set(campo, e.target.value)}>
          {opciones.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
    );
  };

  return (
    <div className="sim">
      <p className="sim-lead">{t("sim_lead")}</p>

      <div>
        <p className="sim-label" id={`${uid}-presets`} style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ec-muted)", margin: "0 0 8px" }}>
          {t("sim_presets")}
        </p>
        <div className="sim-presets" role="group" aria-labelledby={`${uid}-presets`}>
          {config.presets.map((p) => (
            <button key={p.id} type="button" className="sim-preset" aria-pressed={presetActivo === p.id} onClick={() => aplicarPreset(p)}>
              {presetsLabel[p.id] ?? p.id}
            </button>
          ))}
          <button type="button" className="sim-reset" onClick={() => { setPerfil(config.por_defecto); setPresetActivo(null); }}>
            {t("sim_reset")}
          </button>
        </div>
        {activo && (
          <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: "8px 0 0" }}>
            {t("sim_preset_basis", { n: activo.hogares_muestra, anio: config.anio })}
          </p>
        )}
      </div>

      <div className="sim-grid">
        <div>
          <div className="sim-controls">
            {slider("ingreso_per_capita", "sim_income", 0, ingresoMax, 5, (v) => `$${v}`)}
            {slider("jefe_edad", "sim_age", r.jefe_edad[0], r.jefe_edad[1], 1)}
            {select("jefe_nivel_instruccion", "sim_education",
              config.categorias.jefe_nivel_instruccion.map((c) => ({ value: c, label: text(c) })))}
            {select("jefe_sexo", "sim_sex", config.categorias.jefe_sexo.map((c) => ({ value: c, label: text(c) })))}
            {slider("n_miembros", "sim_members", r.n_miembros[0], r.n_miembros[1], 1)}
            {slider("n_menores", "sim_minors", r.n_menores[0], Math.max(menoresMax, 0), 1)}
            {select("area_label", "sim_area", config.categorias.area_label.map((c) => ({ value: c, label: text(c) })))}
            {select("provincia", "sim_province", config.provincias.map((p) => ({
              value: p.nombre,
              label: p.inestable ? `${p.nombre} (${t("sim_province_unstable")})` : p.nombre,
            })))}
            <fieldset className="sim-checks" style={{ border: 0, padding: 0, margin: 0 }}>
              {BOOLS.map(([campo, etiqueta]) => (
                <label key={campo} className="sim-check">
                  <input type="checkbox" checked={Boolean(perfil[campo])} onChange={(e) => set(campo, e.target.checked ? 1 : 0)} />
                  {t(etiqueta)}
                </label>
              ))}
            </fieldset>
          </div>
          <div className="sim-aside" style={{ marginTop: 18 }}>
            <strong>{t("sim_whatif_title")}</strong>
            {t("sim_whatif")}
          </div>
        </div>

        <div className="sim-result">
          <div className="kicker">{t("sim_result_label")}</div>
          <div role="status" aria-live="polite" aria-atomic="true">
            <div className="sim-readout" data-busy={ocupado}
              aria-label={prob != null ? t("sim_result_aria", { value: pct(prob) }) : undefined}>
              {prob != null ? <>{Math.round(prob * 100)}<span className="sim-unit">%</span></> : "—"}
            </div>
            <span className="sr-only">{ocupado ? t("sim_updating") : ""}</span>
          </div>

          <div className="sim-bar" role="img"
            aria-label={`${t("sim_bar_label")}: ${prob != null ? pct(prob) : "—"}; ${t("sim_bar_baseline")}: ${pct(base)}`}>
            <div className="sim-bar-fill" style={{ width: `${Math.round((prob ?? 0) * 100)}%` }} />
            <div className="sim-bar-mark" style={{ left: `calc(${Math.round(base * 100)}% - 1px)` }} />
          </div>
          <div className="sim-bar-legend" aria-hidden="true">
            <span><i style={{ background: "var(--ec-chart-blue)" }} />{t("sim_bar_label")}</span>
            <span><i style={{ background: "var(--ec-chart-red)" }} />{t("sim_baseline", { anio: config.anio, value: pct(base) })}</span>
          </div>

          {resultado && estado !== "error" && estado !== "offline" && (
            <p className="sim-delta">
              {diff === 0 ? t("sim_vs_equal") : t(resultado.diferencia_pp > 0 ? "sim_vs_above" : "sim_vs_below", { pp: diff })}
            </p>
          )}
          {(estado === "error" || estado === "offline") && (
            <p className="sim-status" role="alert">
              <span>{t(estado === "offline" ? "sim_offline" : "sim_error")}</span>
              <button type="button" onClick={() => setReintento((n) => n + 1)}>{t("sim_retry")}</button>
            </p>
          )}
        </div>
      </div>

      <p className="sim-note">
        <strong>{t("sim_note_label")}</strong>{" "}
        {t("sim_note", {
          anio: config.anio, auc: config.auc.toLocaleString(language === "es" ? "es-EC" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), hogares: config.hogares.toLocaleString(language === "es" ? "es-EC" : "en-US"),
          desde: anios[0], hasta: anios[anios.length - 1],
        })}
      </p>
    </div>
  );
}
