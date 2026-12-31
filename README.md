# Brecha Tecnológica Ecuador

Sistema de analítica de datos socioeconómicos y su impacto en el acceso a
recursos tecnológicos en el Ecuador. Integra datos del INEC (ENEMDU) y del
Banco Mundial para analizar la brecha digital desde tres perspectivas:
**pasado** (tendencias históricas), **presente** (correlaciones, brechas y
comparación regional) y **futuro** (proyecciones y modelos explicativos).

Trabajo de tesis: *"Analítica de datos sobre factores socioeconómicos y su
impacto en el acceso a recursos tecnológicos en el Ecuador"*.

**Autores:** Luis Emilio Figueroa Arteaga y Carlos Chile Silva  
**Institución:** Universidad Laica Eloy Alfaro de Manabí (ULEAM)  
**Documento:** [Tesis en PDF](tesis/entrega-final/Tesis-31-ES.pdf)

## Estructura del proyecto

```
BrechaTecnologicaEcuador/
├── backend/          # API REST en FastAPI (Clean Architecture)
├── frontend/         # Dashboard interactivo en React + Vite
├── data/             # Datos crudos, procesados, scripts y metadatos
├── tesis/            # Tesis: capítulos, figuras y LaTeX
│   ├── entrega-final/         # Versión más reciente (Word y PDF)
│   ├── defensa/               # Guías de estudio y defensa
│   ├── revisiones/            # Informes de revisión y cambios
│   └── versiones-anteriores/  # Versiones previas
├── tools/            # Utilidades de la tesis
└── docs/            # Documentación técnica (accesibilidad)
```

Ver [data/metadata/ARQUITECTURA.md](data/metadata/ARQUITECTURA.md) para el
detalle de la arquitectura del backend y
[data/metadata/FUENTES.md](data/metadata/FUENTES.md) para el origen y
procesamiento de cada dataset.

## Requisitos previos

- Python 3.12 o superior
- Node.js 18 o superior (con npm)

## Backend (API)

1. Crear y activar un entorno virtual desde la raíz del proyecto:

   ```bash
   python -m venv .venv

   # Windows
   .venv\Scripts\activate

   # Linux / macOS
   source .venv/bin/activate
   ```

2. Instalar dependencias:

   ```bash
   pip install -r requirements.txt
   ```

3. Levantar el servidor de desarrollo:

   ```bash
   cd backend
   uvicorn main:app --reload
   ```

   La API queda disponible en `http://127.0.0.1:8000`, con documentación
   interactiva (Swagger UI) en `http://127.0.0.1:8000/docs`.

### Ejecutar los tests

Desde la raíz del repositorio (el directorio que contiene `backend/` y `data/`):

```bash
pytest -v backend/tests
```

Ejecutar `pytest` dentro de `backend/` no es equivalente, porque algunas pruebas
verifican los scripts de datos mediante el paquete raíz `data`.

Los tests cargan los datasets reales desde `data/processed/` (vía
fixtures definidas en `backend/conftest.py`) y cubren los servicios de
análisis (`AnalysisService`), de predicción (`ForecastService`) y los
endpoints de la API.

### Render Free

El archivo `render.yaml` define un servicio Python gratuito. En un servicio
existente, usa el directorio raíz del repositorio y copia los comandos de
build y arranque, la ruta de salud y las variables de ese archivo. Configura
`ALLOWED_ORIGINS` con el origen HTTPS del frontend.

El build vuelve a generar las proyecciones, las métricas de modelos, los
parámetros del simulador y el resumen de datasets a partir de los CSV de esa
revisión. En Render, el simulador usa esos parámetros para calcular cada perfil.
La ruta `/api/health` comprueba el servicio sin cargar los microdatos.

El plan gratuito se suspende tras 15 minutos de inactividad.
[Documentación de Render Free](https://render.com/docs/free)

## Frontend (Dashboard)

El build de producción incluye datos estáticos para la portada, Detalles,
Tendencias, Correlaciones, Proyecciones y Modelo IA. El simulador calcula los perfiles en el navegador a
partir de los parámetros del build y usa la API si no están disponibles.
Cuando cambien los CSV procesados o las respuestas de esas
secciones, ejecuta `python backend/export_dashboard.py` desde la raíz, con
las dependencias de `requirements.txt` instaladas, e incluye los JSON
regenerados en el despliegue del frontend. El servidor de desarrollo usa la API.

1. Instalar dependencias:

   ```bash
   cd frontend
   npm install
   ```

2. Levantar el servidor de desarrollo (requiere el backend corriendo en
   `http://127.0.0.1:8000`):

   ```bash
   npm run dev
   ```

   La aplicación queda disponible en `http://127.0.0.1:5173`.

3. Generar el build de producción:

   ```bash
   npm run build
   ```

   Para un despliegue fuera del equipo local, defina `VITE_API_BASE` antes de
   compilar (por ejemplo, `https://api.ejemplo.ec/api`). Configure también
   `ALLOWED_ORIGINS` en el backend con el origen HTTPS exacto del dashboard.
   El valor por defecto de ambas variables sirve únicamente para desarrollo local.

## Páginas del dashboard

La evaluación y los pasos para repetir las pruebas de accesibilidad están en [docs/ACCESIBILIDAD.md](docs/ACCESIBILIDAD.md) y [frontend/README.md](frontend/README.md).

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/` | Dashboard | KPIs principales, evolución TIC, brechas por quintil, brecha urbano-rural y comparación regional. |
| `/brechas` | Análisis de Brechas Digitales | Acceso tecnológico desagregado por quintil de ingreso y por etnia. |
| `/correlaciones` | Explorador de Correlaciones | Correlación de Pearson/Spearman entre pares de indicadores del Banco Mundial. |
| `/tendencias` | Tendencias Temporales | Cruce de series temporales: pobreza vs. internet, empleo adecuado vs. internet, pobreza por área. |
| `/provincias` | Brecha Digital por Provincia | Acceso a internet en el hogar por provincia (24 provincias, 2022–2025), con mapa coroplético, ranking, desagregación urbano-rural y brecha territorial. |
| `/proyecciones` | Proyecciones al Futuro | Proyecciones de series TIC/Banco Mundial con regresión lineal y Holt, cierre de la brecha urbano-rural, modelo explicativo de regresión múltiple y validación externa (FMI WEO y metas UIT 2030). |
| `/modelo-ia` | Modelo IA | Modelo predictivo del acceso a internet del hogar (regresión logística + Random Forest sobre microdatos ENEMDU-TIC), evolución de determinantes 2022–2025 y mapa de perfiles territoriales por K-means. |

## Datos

Los datasets procesados (`data/processed/*.csv`) se cargan en memoria al
iniciar el backend. Los scripts de descarga y limpieza están en
`data/scripts/`, y la documentación de cada fuente, su licencia y proceso
de recolección/limpieza está en `data/metadata/`:

- [FUENTES.md](data/metadata/FUENTES.md) — origen y descripción de cada dataset.
- [PROCESO_RECOLECCION.md](data/metadata/PROCESO_RECOLECCION.md) — cómo se descargaron los datos.
- [PROCESO_LIMPIEZA.md](data/metadata/PROCESO_LIMPIEZA.md) — transformaciones aplicadas.
- [diccionario_variables.md](data/metadata/diccionario_variables.md) — diccionario de variables.
- [ARQUITECTURA.md](data/metadata/ARQUITECTURA.md) — arquitectura del backend.
- [METODOLOGIA_PREDICCION.md](data/metadata/METODOLOGIA_PREDICCION.md) — metodología del módulo de proyecciones.
- [METODOLOGIA_ML.md](data/metadata/METODOLOGIA_ML.md) — metodología del módulo de aprendizaje automático.
