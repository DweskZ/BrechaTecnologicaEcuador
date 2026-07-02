# Plan de implementación — Corrección y mejora de la tesis

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ejecutar todas las correcciones y mejoras identificadas en `tesis/PLAN-MEJORAS.md`: ampliar los capítulos cortos, generar figuras reales, capturar el dashboard (Anexo G), extender el generador de Word, precisar referencias y sanear el repositorio.

**Architecture:** La tesis vive en `tesis/*.md` (un archivo por capítulo) y se consolida con `tesis/consolidar.ps1` → `TESIS-COMPLETA.md` y con `tesis/generar_word.py` → `TESIS.docx`. Los datos empíricos salen SOLO de `data/processed/*.csv` y de los servicios del backend (`AnalysisService`, `ForecastService`). Las figuras se generan con un script nuevo (`tesis/generar_figuras.py`) que reutiliza esos mismos datos.

**Tech Stack:** Python 3.12 (pandas, matplotlib, statsmodels, python-docx), FastAPI backend existente, React frontend existente, deep-research para bibliografía, Playwright/Chrome MCP para capturas.

## Global Constraints

- **Ningún dato empírico inventado:** toda cifra nueva sale de `data/processed/*.csv` o de los servicios del backend. Si un dato no existe, se deja marcador `[INSERTAR DATO: ...]`, nunca un número falso.
- **Ninguna referencia fabricada:** solo se cita literatura verificada (URL/DOI que resuelve). Toda fuente nueva se añade a `tesis/08-referencias.md` en APA 7, orden alfabético.
- Español académico, tercera persona/impersonal, coma decimal (71,3 %), APA 7.
- Correlación ≠ causalidad: usar "se asocia con", "coincide con".
- Archivos markdown en UTF-8.
- Tras editar cualquier capítulo: regenerar `TESIS-COMPLETA.md` (`powershell -File tesis/consolidar.ps1`) y `TESIS.docx` (`python tesis/generar_word.py`) — se hace una sola vez al final (Task 10), no en cada task.
- Los tests del backend deben seguir en verde: `cd backend; pytest -q` → `47 passed` (ningún task toca el backend, pero verificar en Task 10).
- Extensiones objetivo (a ~350 palabras/página): Cap. II ≥ 4.200 palabras, Cap. III ≥ 2.100, Cap. I ≥ 1.750, Introducción ≥ 1.050, Cap. V ≥ 1.400.

---

### Task 1: Higiene de repositorio y dependencias

**Files:**
- Modify: `requirements.txt`
- Modify: `.gitignore`
- Commit: `tesis/generar_word.py`, `tesis/PLAN-MEJORAS.md`, `tesis/PLAN-REDACCION.md`, este plan

**Interfaces:**
- Produces: entorno con `python-docx` y `matplotlib` instalados (los usan Tasks 7 y 9); `TESIS.docx` fuera del control de versiones.

- [ ] **Step 1: Añadir dependencias faltantes a `requirements.txt`**

Contenido final del archivo:

```
fastapi>=0.135.0
uvicorn>=0.44.0
pandas>=3.0.0
scipy>=1.17.0
numpy>=2.4.0
openpyxl>=3.1.0
requests>=2.32.0
statsmodels>=0.14.0
pytest>=8.0.0
httpx>=0.27.0
python-docx>=1.1.0
matplotlib>=3.9.0
```

- [ ] **Step 2: Ignorar el DOCX regenerable**

Añadir al final de `.gitignore`:

```
# Salidas regenerables de la tesis
tesis/TESIS.docx
```

- [ ] **Step 3: Instalar y verificar**

Run: `.venv\Scripts\pip install -r requirements.txt` (o `pip install ...` si no hay venv)
Luego: `.venv\Scripts\python -c "import docx, matplotlib; print('ok')"`
Expected: `ok`

- [ ] **Step 4: Verificar que TESIS.docx quedó ignorado**

Run: `git check-ignore tesis/TESIS.docx`
Expected: imprime la ruta (exit 0).

- [ ] **Step 5: Commit**

```bash
git add requirements.txt .gitignore tesis/generar_word.py tesis/PLAN-MEJORAS.md tesis/PLAN-REDACCION.md docs/superpowers/plans/2026-07-01-mejoras-tesis.md
git commit -m "chore: declarar python-docx/matplotlib, ignorar TESIS.docx y versionar generador de Word"
```

---

### Task 2: Precisar referencias con URL genéricas

**Files:**
- Modify: `tesis/08-referencias.md`

**Interfaces:**
- Produces: referencias CEPAL (2024) y World Bank (2024) con URL exactas; handle de Montalbán Román verificado. Task 3 acumula nuevas referencias sobre este archivo.

- [ ] **Step 1: Buscar la URL exacta del informe CEPAL 2024**

Usar WebSearch con: `CEPAL "Estado de la banda ancha en América Latina y el Caribe" 2024 site:cepal.org`. Abrir el resultado con WebFetch y confirmar título, año y código LC (p. ej. `LC/TS.2024/...`). Si el informe 2024 no existe con ese título exacto, buscar el informe de conectividad CEPAL más reciente y **ajustar también la cita en el texto** (`03-capitulo2-marco-teorico.md` §2.1.2 y `06-capitulo5-discusion.md`) al título/año real.

- [ ] **Step 2: Buscar la URL exacta del diagnóstico del Banco Mundial**

WebSearch: `"Ecuador" digital economy diagnostic World Bank site:documents.worldbank.org`. Confirmar con WebFetch que el documento existe, su año real y su URL permanente. Si el año difiere de 2024, corregir las citas en texto (`03-...md` §2.1.3, `06-...md` §5.1.2) y la entrada de referencias.

- [ ] **Step 3: Verificar el handle de Montalbán Román (2025)**

WebFetch a `https://repositorio.uleam.edu.ec/handle/123456789/8611`. Si no resuelve o el documento no coincide (autor/título/año), buscar el registro correcto en el repositorio ULEAM y corregir la entrada; si no se encuentra, **eliminar la cita del texto y de referencias** (regla: nada no verificable).

- [ ] **Step 4: Actualizar `tesis/08-referencias.md`**

Reemplazar las dos entradas genéricas por las verificadas, formato APA 7. Ejemplo del formato esperado (los datos exactos salen de los pasos 1–2):

```
Comisión Económica para América Latina y el Caribe. (2024). *Título exacto verificado* (LC/TS.2024/NN). Naciones Unidas. https://www.cepal.org/es/publicaciones/<slug-exacto>
```

- [ ] **Step 5: Verificar que todas las URL del archivo resuelven**

Para cada URL de `08-referencias.md`, WebFetch y confirmar HTTP 200 (o página del DOI). Anotar cualquier caída y corregirla.

- [ ] **Step 6: Commit**

```bash
git add tesis/08-referencias.md tesis/03-capitulo2-marco-teorico.md tesis/06-capitulo5-discusion.md
git commit -m "docs(tesis): precisar URLs de referencias CEPAL y Banco Mundial y verificar fuentes"
```

---

### Task 3: Ampliar Capítulo II — Marco teórico (prioridad máxima)

**Files:**
- Modify: `tesis/03-capitulo2-marco-teorico.md`
- Modify: `tesis/08-referencias.md` (acumular fuentes nuevas)

**Interfaces:**
- Consumes: referencias ya verificadas de Task 2.
- Produces: Cap. II ≥ 4.200 palabras; nuevas entradas APA en `08-referencias.md` que Task 6 (Discusión) puede citar.

- [ ] **Step 1: Investigación bibliográfica verificada (deep-research)**

Invocar la skill `deep-research` con esta consulta (una sola invocación, multi-frente):

```
Estudios empíricos verificables (con DOI o URL institucional) sobre determinantes
socioeconómicos de la brecha digital, para ampliar el marco teórico de una tesis:
(a) 2-3 estudios internacionales 2015-2025 con microdatos o panel (ingreso, educación,
    territorio → acceso/uso de internet), p. ej. actualizaciones de Chinn & Fairlie,
    estudios post-COVID;
(b) 1-2 estudios regionales América Latina (CEPAL, BID, telecomunicaciones);
(c) 1-2 estudios nacionales Ecuador (repositorios UTPL, ESPOL, PUCE, FLACSO, UASB;
    Scielo/Redalyc/Latindex) sobre brecha digital o acceso a internet;
(d) marco normativo ecuatoriano: Ley Orgánica de Telecomunicaciones (2015), Ley de
    Transformación Digital y Audiovisual (2023), Agenda/Plan de Transformación Digital
    del MINTEL — confirmar nombres oficiales, años y registros oficiales.
Para cada fuente: cita completa, hallazgo principal con cifras, y enlace verificado.
```

**Regla dura:** descartar toda fuente cuyo enlace no se pueda verificar. No citar nada de memoria.

- [ ] **Step 2: Redactar las ampliaciones**

Con las fuentes verificadas, ampliar así (patrón por antecedente: qué hicieron → qué encontraron → en qué se diferencia este estudio):

- **§2.1.1 Antecedentes internacionales:** añadir 2–3 estudios (después del párrafo de Chinn y Fairlie). Al menos uno post-2015 y uno que toque el efecto COVID sobre la adopción digital.
- **§2.1.2 Antecedentes regionales:** añadir 1–2 (BID u otro informe CEPAL temático).
- **§2.1.3 Antecedentes nacionales:** añadir 1–2 estudios ecuatorianos; actualizar la "Síntesis del vacío" si los nuevos antecedentes la matizan.
- **§2.2.1–2.2.2 Bases teóricas:** desarrollar la teoría de recursos y apropiación de van Dijk (las cuatro fases de acceso una a una) y un apartado por determinante (ingreso, educación, territorio, etnia) conectando teoría → variable operativa de esta tesis (§1.7).
- **§2.2.3:** ampliar el fundamento de las técnicas (por qué OLS y no logit con datos agregados; por qué Holt para series cortas), citando Hyndman & Athanasopoulos (2021) y Draper & Smith (1998) ya presentes en referencias.
- **§2.3 Marco legal:** subsección nueva con la Ley Orgánica de Telecomunicaciones (2015), la Ley de Transformación Digital (2023) y la agenda digital del MINTEL, todas verificadas en Step 1(d), citadas con su Registro Oficial.

- [ ] **Step 3: Acumular referencias nuevas en `08-referencias.md`**

Cada fuente citada en Step 2 entra en APA 7, orden alfabético, deduplicada. Verificar 1:1: toda cita en texto tiene entrada y viceversa.

- [ ] **Step 4: Verificar extensión**

Run: `powershell -Command "(Get-Content tesis\03-capitulo2-marco-teorico.md -Raw -Encoding utf8 | Measure-Object -Word).Words"`
Expected: `>= 4200`

- [ ] **Step 5: Commit**

```bash
git add tesis/03-capitulo2-marco-teorico.md tesis/08-referencias.md
git commit -m "docs(tesis): ampliar marco teorico con antecedentes verificados y marco legal"
```

---

### Task 4: Ampliar Capítulo III — Metodología

**Files:**
- Modify: `tesis/04-capitulo3-metodologia.md`
- Read (fuentes de verdad): `data/metadata/PROCESO_RECOLECCION.md`, `PROCESO_LIMPIEZA.md`, `METODOLOGIA_PREDICCION.md`, `ARQUITECTURA.md`, `diccionario_variables.md`

**Interfaces:**
- Produces: Cap. III ≥ 2.100 palabras con fórmulas explícitas que el Cap. IV ya usa (CAGR, r de Pearson, OLS, Holt, MAE/MAPE).

- [ ] **Step 1: Leer los cinco metadatos** y extraer: pasos reales del pipeline, transformaciones de limpieza concretas (con un ejemplo real: latin-1→UTF-8, separadores), y parámetros del módulo de proyección.

- [ ] **Step 2: Ampliar §3.4 (población y muestra)**

Detallar el diseño muestral ENEMDU: muestreo probabilístico bietápico por conglomerados, estratificación urbano/rural, uso del factor de expansión `fexp` en la re-agregación provincial (así se calculó la Tabla F1). Citar la guía metodológica del INEC ya usada como fuente. No inventar parámetros del diseño que el INEC no publique: lo no confirmable se describe genéricamente.

- [ ] **Step 3: Añadir §3.6.3 las fórmulas de análisis (LaTeX/texto)**

Incluir, cada una con una línea de interpretación:

```
CAGR = (V_f / V_i)^(1/n) − 1
r de Pearson: r = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² Σ(y−ȳ)²)
ρ de Spearman: r de Pearson sobre rangos
Modelo OLS: Internet_t = β₀ + β₁·PIBpc_t + β₂·Pobreza_t + β₃·GastoEdu_t + ε_t
Holt: nivel ℓ_t = α·y_t + (1−α)(ℓ_{t−1}+b_{t−1});  tendencia b_t = β(ℓ_t−ℓ_{t−1}) + (1−β)b_{t−1}
MAE = (1/n)Σ|y−ŷ|;  MAPE = (100/n)Σ|y−ŷ|/|y|
```

(La especificación OLS debe coincidir con `ForecastService.regresion_multiple` — verificar en `backend/use_cases/forecast_service.py:326` qué columnas usa y describir exactamente esas.)

- [ ] **Step 4: Añadir subsección de pipeline (§3.6.2 ampliado)**

Describir el flujo en 4 etapas con una tabla: descarga (scripts + logs con hash MD5) → limpieza (transformaciones) → consolidación (`data/processed/`) → servicio (API/backend). Incluir un ejemplo real de transformación tomado de `PROCESO_LIMPIEZA.md`.

- [ ] **Step 5: Verificar extensión**

Run: `powershell -Command "(Get-Content tesis\04-capitulo3-metodologia.md -Raw -Encoding utf8 | Measure-Object -Word).Words"`
Expected: `>= 2100`

- [ ] **Step 6: Commit**

```bash
git add tesis/04-capitulo3-metodologia.md
git commit -m "docs(tesis): ampliar metodologia con formulas, diseno muestral y pipeline"
```

---

### Task 5: Ampliar Capítulo I e Introducción

**Files:**
- Modify: `tesis/02-capitulo1-problema.md`
- Modify: `tesis/01-introduccion.md`

**Interfaces:**
- Consumes: cifras ya presentes en Cap. IV (no calcular nuevas); antecedentes del Cap. II ampliado (Task 3).

- [ ] **Step 1: Ampliar §1.1 Planteamiento (Cap. I)**

Desarrollar el embudo general→específico con tres párrafos nuevos: (a) dimensión internacional del problema (cifras ITU 2023 ya citadas en Cap. II); (b) dimensión regional (cifras CEPAL ya citadas); (c) consecuencias de la brecha (educación, empleo, servicios) apoyadas en las fuentes del Cap. II. Todas las cifras nuevas deben ya existir en Cap. II/IV o en referencias verificadas — no introducir números sin fuente.

- [ ] **Step 2: Ampliar §1.4 Justificación** — convertir cada viñeta en párrafo de 3–5 líneas, y añadir explícitamente a quién beneficia (MINTEL, gobiernos locales, academia).

- [ ] **Step 3: Ampliar Introducción** — expandir a 4–6 párrafos: contexto global, contexto nacional con 2–3 cifras ancla (las mismas del resumen: 71,3 %, 17,9 pp, r = 0,93), vacío de información, objetivo y aporte, y párrafo final anunciando la estructura capítulo por capítulo (ya existe, conservar).

- [ ] **Step 4: Verificar extensiones**

Run: `powershell -Command "(Get-Content tesis\02-capitulo1-problema.md -Raw -Encoding utf8 | Measure-Object -Word).Words; (Get-Content tesis\01-introduccion.md -Raw -Encoding utf8 | Measure-Object -Word).Words"`
Expected: `>= 1750` y `>= 1050`

- [ ] **Step 5: Commit**

```bash
git add tesis/02-capitulo1-problema.md tesis/01-introduccion.md
git commit -m "docs(tesis): ampliar planteamiento del problema, justificacion e introduccion"
```

---

### Task 6: Ampliar Capítulo V — Discusión y limitaciones (incluye VIF real)

**Files:**
- Modify: `tesis/06-capitulo5-discusion.md`
- Create (temporal, no versionar): script VIF en scratchpad

**Interfaces:**
- Consumes: antecedentes nuevos del Cap. II (Task 3); columnas del modelo en `ForecastService.regresion_multiple` (`backend/use_cases/forecast_service.py:326`).
- Produces: cifra VIF real citable en limitaciones.

- [ ] **Step 1: Calcular el VIF real de los predictores del modelo**

Leer primero `regresion_multiple` para confirmar las columnas exactas del diseño. Luego ejecutar (ajustando columnas si difieren):

```python
# scratchpad/vif.py — ejecutar desde la raíz del repo
import pandas as pd
from statsmodels.stats.outliers_influence import variance_inflation_factor
from statsmodels.tools.tools import add_constant

df = pd.read_csv("data/processed/banco_mundial_pivot.csv")
cols = ["NY.GDP.PCAP.CD", "SI.POV.DDAY", "SE.XPD.TOTL.GD.ZS"]  # confirmar vs regresion_multiple
X = add_constant(df[cols].dropna())
for i, c in enumerate(X.columns):
    if c != "const":
        print(c, round(variance_inflation_factor(X.values, i), 2))
```

Run: `.venv\Scripts\python <scratchpad>\vif.py`
Expected: tres valores VIF impresos. Guardar los números exactos.

- [ ] **Step 2: Ampliar la discusión por objetivo** — en §5.1.3, sustituir la atribución genérica a "multicolinealidad" por la evidencia del Step 1 ("los VIF de X e Y ascienden a N,N, lo que confirma multicolinealidad entre..."). Contrastar además cada hallazgo con los antecedentes NUEVOS incorporados en Task 3 (mínimo una mención por antecedente nuevo).

- [ ] **Step 3: Ampliar la sección de limitaciones** — desarrollar cada limitación en párrafo propio: (a) serie corta del modelo OLS (n de observaciones reales del modelo); (b) quiebre metodológico ENEMDU 2020–2021 y ausencia del dato TIC 2021; (c) datos agregados → riesgo de falacia ecológica (citar la diferencia con el abordaje de microdatos de Botello-Peñaloza); (d) submuestras rurales provinciales pequeñas (ya señalado en Anexo F).

- [ ] **Step 4: Verificar extensión**

Run: `powershell -Command "(Get-Content tesis\06-capitulo5-discusion.md -Raw -Encoding utf8 | Measure-Object -Word).Words"`
Expected: `>= 1400`

- [ ] **Step 5: Commit**

```bash
git add tesis/06-capitulo5-discusion.md
git commit -m "docs(tesis): ampliar discusion con VIF calculado y limitaciones desarrolladas"
```

---

### Task 7: Generar Figuras 1–3 con matplotlib

**Files:**
- Create: `tesis/generar_figuras.py`
- Create (salidas): `tesis/figuras/figura1-tendencia.png`, `figura2-provincias.png`, `figura3-proyeccion.png`
- Modify: `tesis/05-capitulo4-resultados.md` (insertar las imágenes)

**Interfaces:**
- Consumes: `DataRepository(data_dir=...)` + `.load()`; `ForecastService(repo).proyectar("hogares_internet", horizonte=5)` → dict con claves `historico` (lista de `{anio, valor}`), `escenarios` (`{tendencial|optimista|pesimista: [{anio, valor}]}`), `nombre`.
- Produces: PNGs que Task 9 incrusta en el DOCX vía sintaxis `![...](...)`.

- [ ] **Step 1: Crear `tesis/generar_figuras.py`**

```python
# -*- coding: utf-8 -*-
"""
Genera las Figuras 1-3 del Capítulo IV a partir de data/processed/ y del
ForecastService del backend. Salida: tesis/figuras/*.png
"""
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd

BASE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE / "backend"))

from infrastructure.data_repository import DataRepository
from use_cases.forecast_service import ForecastService

DATA = BASE / "data" / "processed"
OUT = Path(__file__).resolve().parent / "figuras"
OUT.mkdir(exist_ok=True)

plt.rcParams.update({"font.family": "serif", "font.size": 10, "figure.dpi": 200})

tic = pd.read_csv(DATA / "inec_tic_series.csv")


def serie(indicador, area):
    s = tic[tic["indicador"].str.contains(indicador, case=False) & (tic["area"] == area)]
    return s.sort_values("anio")


# ── Figura 1: evolución del acceso/uso + brecha urbano-rural ──────────
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 4.2))
for ind, label, marker in [
    ("Hogares con acceso a internet", "Hogares con internet", "o"),
    ("Personas que utilizan internet", "Personas que usan internet", "s"),
]:
    s = serie(ind, "Total")
    ax1.plot(s["anio"], s["valor"], marker=marker, label=label)
ax1.set_title("Acceso y uso de internet (total nacional)")
ax1.set_ylabel("%")
ax1.legend()
ax1.grid(alpha=0.3)

hu = serie("Hogares con acceso a internet", "Urbana").set_index("anio")["valor"]
hr = serie("Hogares con acceso a internet", "Rural").set_index("anio")["valor"]
brecha = (hu - hr).dropna()
ax2.plot(brecha.index, brecha.values, marker="o", color="firebrick")
ax2.set_title("Brecha urbano-rural (hogares con internet)")
ax2.set_ylabel("puntos porcentuales")
ax2.grid(alpha=0.3)
fig.tight_layout()
fig.savefig(OUT / "figura1-tendencia.png", bbox_inches="tight")
plt.close(fig)

# ── Figura 2: acceso por provincia (2025) ─────────────────────────────
prov = pd.read_csv(DATA / "inec_tic_provincias.csv")
p25 = prov[
    (prov["anio"] == 2025)
    & (prov["area"] == "Total")
    & prov["indicador"].str.contains("Hogares con acceso a internet", case=False)
].sort_values("valor")
assert len(p25) == 24, f"Se esperaban 24 provincias, hay {len(p25)}"

nac_2025 = serie("Hogares con acceso a internet", "Total")
nac_valor = float(nac_2025[nac_2025["anio"] == 2025]["valor"].iloc[0])

fig, ax = plt.subplots(figsize=(8, 7))
ax.barh(p25["provincia"], p25["valor"], color="steelblue")
ax.axvline(nac_valor, color="firebrick", linestyle="--",
           label=f"Nacional ({nac_valor:.1f} %)".replace(".", ","))
ax.set_xlabel("Hogares con acceso a internet (%)")
ax.set_title("Acceso a internet en el hogar por provincia (2025)")
ax.legend()
fig.tight_layout()
fig.savefig(OUT / "figura2-provincias.png", bbox_inches="tight")
plt.close(fig)

# ── Figura 3: proyección con banda de escenarios ──────────────────────
repo = DataRepository(data_dir=DATA)
repo.load()
res = ForecastService(repo=repo).proyectar("hogares_internet", horizonte=5)

hist = pd.DataFrame(res["historico"])
esc = res["escenarios"]
anios_p = [p["anio"] for p in esc["tendencial"]]
tend = [p["valor"] for p in esc["tendencial"]]
opti = [p["valor"] for p in esc["optimista"]]
pesi = [p["valor"] for p in esc["pesimista"]]

fig, ax = plt.subplots(figsize=(8, 4.5))
ax.plot(hist["anio"], hist["valor"], marker="o", label="Histórico (INEC)")
ax.plot(anios_p, tend, marker="s", linestyle="--", color="darkorange",
        label="Escenario tendencial")
ax.fill_between(anios_p, pesi, opti, alpha=0.2, color="darkorange",
                label="Banda optimista-pesimista (IC 80 %)")
ax.set_title(f"{res['nombre']} — proyección a {anios_p[-1]}")
ax.set_ylabel("%")
ax.legend()
ax.grid(alpha=0.3)
fig.tight_layout()
fig.savefig(OUT / "figura3-proyeccion.png", bbox_inches="tight")
plt.close(fig)

print("Figuras generadas en", OUT)
```

- [ ] **Step 2: Ejecutar y verificar**

Run: `.venv\Scripts\python tesis\generar_figuras.py`
Expected: `Figuras generadas en ...\tesis\figuras` y 3 PNG > 20 KB cada uno. Si el `assert` de provincias falla, inspeccionar los valores reales de la columna `area` en el CSV y ajustar el filtro (nunca inventar el dato).

- [ ] **Step 3: Insertar las imágenes en el Capítulo IV**

En `tesis/05-capitulo4-resultados.md`, inmediatamente después de cada blockquote de caption de figura, añadir la línea de imagen:

- Tras el caption de la Figura 1 (§4.1): `![Figura 1](figuras/figura1-tendencia.png)`
- Tras el caption de la Figura 2 (§4.2): `![Figura 2](figuras/figura2-provincias.png)`
- Tras el caption de la Figura 3 (§4.4): `![Figura 3](figuras/figura3-proyeccion.png)`

Además, en los tres captions eliminar la frase "(Página *X* del sistema; ver Anexo G.)" y dejar solo título + nota de elaboración propia (las capturas del sistema ahora viven solo en Anexo G).

- [ ] **Step 4: Revisar visualmente los PNG** (abrirlos) — ejes legibles, leyendas completas, sin texto cortado.

- [ ] **Step 5: Commit**

```bash
git add tesis/generar_figuras.py tesis/figuras/*.png tesis/05-capitulo4-resultados.md
git commit -m "feat(tesis): generar figuras 1-3 desde datos reales e insertarlas en resultados"
```

---

### Task 8: Anexo G — capturas del dashboard (6 páginas)

**Files:**
- Create: `tesis/figuras/anexo-g/01-dashboard.png` … `06-proyecciones.png`
- Modify: `tesis/09-anexos.md`

**Interfaces:**
- Consumes: backend en `http://127.0.0.1:8000`, frontend en `http://127.0.0.1:5173`.
- Produces: 6 PNG que Task 9 incrusta vía `![...](...)`.

- [ ] **Step 1: Levantar el sistema**

Run (background): `cd backend; ..\.venv\Scripts\uvicorn main:app` y `cd frontend; npm run dev`
Verificar: `curl http://127.0.0.1:8000/api/status` responde y `http://127.0.0.1:5173` carga.

- [ ] **Step 2: Capturar las 6 rutas**

Con Playwright MCP (`browser_navigate` + `browser_take_screenshot` fullPage) o Chrome DevTools MCP, viewport 1440×900, esperar a que carguen los gráficos (~2 s tras `networkidle`):

| Ruta | Archivo |
|---|---|
| `/` | `tesis/figuras/anexo-g/01-dashboard.png` |
| `/brechas` | `tesis/figuras/anexo-g/02-brechas.png` |
| `/correlaciones` | `tesis/figuras/anexo-g/03-correlaciones.png` |
| `/tendencias` | `tesis/figuras/anexo-g/04-tendencias.png` |
| `/provincias` | `tesis/figuras/anexo-g/05-provincias.png` |
| `/proyecciones` | `tesis/figuras/anexo-g/06-proyecciones.png` |

- [ ] **Step 3: Actualizar `tesis/09-anexos.md`**

Reemplazar la línea `[INSERTAR: imágenes exportadas del tablero en ejecución.]` por las seis figuras con caption:

```markdown
> **Figura G1.** *Página principal del dashboard (KPIs y evolución TIC).*

![Figura G1](figuras/anexo-g/01-dashboard.png)

> **Figura G2.** *Análisis de brechas digitales por quintil y etnia.*

![Figura G2](figuras/anexo-g/02-brechas.png)

> **Figura G3.** *Explorador de correlaciones entre indicadores.*

![Figura G3](figuras/anexo-g/03-correlaciones.png)

> **Figura G4.** *Tendencias temporales cruzadas (pobreza, empleo, internet).*

![Figura G4](figuras/anexo-g/04-tendencias.png)

> **Figura G5.** *Brecha digital por provincia.*

![Figura G5](figuras/anexo-g/05-provincias.png)

> **Figura G6.** *Proyecciones al futuro y cierre de brecha.*

![Figura G6](figuras/anexo-g/06-proyecciones.png)
```

- [ ] **Step 4: Verificar** — no queda ningún `[INSERTAR` en `09-anexos.md`:

Run: `powershell -Command "Select-String -Path tesis\09-anexos.md -Pattern 'INSERTAR' -SimpleMatch"`
Expected: sin resultados.

- [ ] **Step 5: Apagar backend/frontend y commit**

```bash
git add tesis/figuras/anexo-g tesis/09-anexos.md
git commit -m "docs(tesis): anexo G con capturas de las 6 paginas del dashboard"
```

---

### Task 9: Extender `generar_word.py` — imágenes, índice (TOC) y sangría francesa

**Files:**
- Modify: `tesis/generar_word.py`

**Interfaces:**
- Consumes: sintaxis `![alt](ruta-relativa-a-tesis/)` introducida en Tasks 7–8; estructura actual del script (funciones `heading`, `render_file`, lista `ORDEN`).
- Produces: `TESIS.docx` con figuras incrustadas, índice actualizable y referencias con sangría francesa.

- [ ] **Step 1: Usar estilos de título reales (necesario para el TOC)**

En la sección de configuración (tras configurar `normal`), añadir:

```python
from docx.shared import RGBColor
from docx.oxml import OxmlElement

for lvl, size in ((1, 16), (2, 14), (3, 12)):
    st = doc.styles[f"Heading {lvl}"]
    st.font.name = FUENTE
    st.font.size = Pt(size)
    st.font.bold = True
    st.font.color.rgb = RGBColor(0, 0, 0)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), FUENTE)
```

Y en `heading()`, cambiar la primera línea `p = doc.add_paragraph()` por:

```python
    p = doc.add_paragraph(style=f"Heading {min(level, 3)}")
```

(conservar el resto del formato: centrado y salto de página en nivel 1, cursiva en nivel 3 — el bold/size del run puede quedarse, refuerza el estilo).

- [ ] **Step 2: Insertar campo TOC bajo "Índice general"**

Añadir función y engancharla en `heading()`:

```python
def insertar_toc():
    """Campo TOC de Word; el usuario lo actualiza con Ctrl+A → F9."""
    p = doc.add_paragraph()
    fld = OxmlElement("w:fldSimple")
    fld.set(qn("w:instr"), r'TOC \o "1-3" \h \z \u')
    r = OxmlElement("w:r")
    t = OxmlElement("w:t")
    t.text = "Índice: seleccionar y pulsar F9 para generar/actualizar."
    r.append(t)
    fld.append(r)
    p._p.append(fld)
```

En `heading()`, justo antes del `return p`:

```python
    if text.strip().lower() == "índice general":
        insertar_toc()
```

- [ ] **Step 3: Soportar imágenes markdown en `render_file`**

Dentro del bucle de `render_file`, ANTES del bloque "párrafo normal", añadir:

```python
        # imagen ![alt](ruta relativa a tesis/)
        m = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)$", stripped)
        if m:
            ruta = os.path.join(BASE, m.group(2))
            if os.path.exists(ruta):
                doc.add_picture(ruta, width=Cm(15))
                doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER
            else:
                print("AVISO: imagen no encontrada:", ruta)
            i += 1
            continue
```

- [ ] **Step 4: Sangría francesa en referencias**

Cambiar la firma a `def render_file(path, hanging_paragraphs=False):` y en el bloque "párrafo normal":

```python
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        if hanging_paragraphs:
            p.paragraph_format.left_indent = Cm(1.25)
            p.paragraph_format.first_line_indent = Cm(-1.25)
        else:
            p.paragraph_format.first_line_indent = Cm(1.25)
```

Y en el bucle final:

```python
for fname in ORDEN:
    path = os.path.join(BASE, fname)
    render_file(path, hanging_paragraphs=(fname == "08-referencias.md"))
```

- [ ] **Step 5: Regenerar y verificar**

Run: `.venv\Scripts\python tesis\generar_word.py`
Expected: `Generado: ...TESIS.docx`, sin avisos de imagen faltante. Verificación programática:

```python
from docx import Document
d = Document("tesis/TESIS.docx")
imgs = len(d.inline_shapes)
assert imgs >= 9, f"Se esperaban >=9 imágenes (3 figuras + 6 anexo G), hay {imgs}"
print("ok:", imgs, "imágenes")
```

Abrir el DOCX y comprobar: índice presente (campo), figuras visibles, referencias con sangría francesa.

- [ ] **Step 6: Commit**

```bash
git add tesis/generar_word.py
git commit -m "feat(tesis): generador de Word con imagenes, campo TOC y sangria francesa"
```

---

### Task 10: Consolidación final y verificación de coherencia

**Files:**
- Regenerate: `tesis/TESIS-COMPLETA.md`, `tesis/TESIS.docx`
- Modify (si la revisión lo exige): cualquier `tesis/*.md`

**Interfaces:**
- Consumes: todos los tasks anteriores.

- [ ] **Step 1: Regenerar consolidados**

Run: `powershell -File tesis\consolidar.ps1` y `.venv\Scripts\python tesis\generar_word.py`
Expected: ambos terminan sin error.

- [ ] **Step 2: Verificar marcadores restantes**

Run: `powershell -Command "Select-String -Path tesis\*.md -Pattern '\[INSERTAR|\[PENDIENTE'"`
Expected: SOLO los administrativos de `00-portada-preliminares.md` y `TESIS-COMPLETA.md` (facultad, carrera, título, tutor, ciudad, formatos ULEAM). Nada en capítulos de contenido.

- [ ] **Step 3: Verificar extensiones finales**

Run: `powershell -Command "Get-ChildItem tesis\0*.md | ForEach-Object { $w=(Get-Content $_.FullName -Raw -Encoding utf8 | Measure-Object -Word).Words; \"$($_.Name): $w\" }"`
Expected: Cap. II ≥ 4200, Cap. III ≥ 2100, Cap. I ≥ 1750, Intro ≥ 1050, Cap. V ≥ 1400.

- [ ] **Step 4: Lectura de coherencia (checklist)**

- Toda cita en texto tiene entrada en `08-referencias.md` y viceversa (revisar apellido por apellido).
- Resumen/Abstract no contienen cifras ausentes del cuerpo.
- Cada OE (1–4) sigue trazando a §4.x y a C1–C4.
- Los números citados en Intro/Cap. I/Discusión coinciden con los del Cap. IV (71,3 %; 80,1 %; 17,9 pp; 39,9 pp; 66,0 pp; r = 0,93; R² = 0,86).
- Tests del backend siguen verdes: `cd backend; pytest -q` → `47 passed`.

- [ ] **Step 5: Commit final**

```bash
git add tesis/TESIS-COMPLETA.md
git commit -m "docs(tesis): consolidar documento final con capitulos ampliados y figuras"
```

- [ ] **Step 6: Recordatorio al estudiante (no automatizable)**

Quedan pendientes SOLO los datos administrativos: facultad, carrera, título profesional, tutor y ciudad en `00-portada-preliminares.md`, más los formatos institucionales ULEAM (certificación, autoría, cesión) y dedicatoria/agradecimientos opcionales.

---

## Orden y paralelismo

- Task 1 primero (dependencias).
- Tasks 2, 3, 4 pueden ir en paralelo; Task 5 y 6 dependen de Task 3.
- Tasks 7 y 8 son independientes del texto (solo requieren Task 1).
- Task 9 requiere 7 y 8. Task 10 cierra todo.

Ruta crítica: 1 → 3 → 6 → 10.
