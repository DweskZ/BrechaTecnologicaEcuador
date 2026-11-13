# Arquitectura del Sistema

## 1. Patrón arquitectónico: Clean Architecture

El sistema sigue el patrón de **Clean Architecture** propuesto por Robert C. Martin (2012), adaptado al contexto de un sistema de analítica de datos. Este patrón establece una separación estricta de responsabilidades en capas concéntricas, donde las dependencias siempre apuntan hacia adentro: las capas externas dependen de las internas, nunca al revés.

### ¿Por qué Clean Architecture?

1. **Independencia de frameworks:** La lógica de análisis estadístico (correlaciones, brechas, KPIs) no depende de FastAPI ni de ningún framework web. Si en el futuro se decidiera cambiar a Django o Flask, solo se modificaría la capa de presentación.

2. **Independencia de la fuente de datos:** La capa de casos de uso no sabe si los datos vienen de archivos CSV, una base de datos PostgreSQL o una API externa. Depende de una abstracción (el repositorio). Si mañana se migran los datos a una base de datos, solo cambia la capa de infraestructura.

3. **Testabilidad:** Cada capa puede probarse de forma aislada. Los casos de uso se prueban sin necesidad de levantar un servidor web. El repositorio se prueba sin necesidad de ejecutar análisis.

4. **Mantenibilidad:** Un desarrollador nuevo puede entender rápidamente dónde buscar cada tipo de funcionalidad.

---

## 2. Estructura del proyecto

```
backend/
│
├── main.py                          # Punto de entrada. Ensambla las capas.
├── conftest.py                      # Fixtures de pytest (repo/service/forecast
│                                    # compartidos, cargados con datos reales).
│
├── domain/                          # CAPA 1: Dominio (la más interna)
│   ├── __init__.py
│   └── entities.py                  # Entidades del negocio: Indicador, Brecha,
│                                    # Correlación, KPI, etc.
│
├── use_cases/                       # CAPA 2: Casos de Uso (lógica de negocio)
│   ├── __init__.py
│   ├── analysis_service.py          # Servicio de análisis: correlaciones,
│   │                                # brechas (urbano/rural, quintil, etnia),
│   │                                # tendencias históricas, matriz de
│   │                                # correlaciones, perfil de la brecha
│   │                                # digital, comparación regional y KPIs.
│   ├── forecast_service.py          # Servicio de predicción: proyecciones
│   │                                # (regresión lineal, Holt y ARIMA),
│   │                                # backtesting, cierre de la brecha
│   │                                # urbano-rural y regresión múltiple.
│   ├── ml_service.py                # Servicio de aprendizaje automático:
│   │                                # modelo de hogar, simulador, evolución
│   │                                # de determinantes y K-means (la
│   │                                # descomposición de Fairlie es un script
│   │                                # de data/scripts/).
│   └── data_port.py                 # Puerto (contrato) de lectura de datos.
│
├── infrastructure/                  # CAPA 3: Infraestructura (acceso a datos)
│   ├── __init__.py
│   └── data_repository.py           # Repositorio: carga CSVs procesados en
│                                    # memoria como DataFrames de Pandas.
│
├── presentation/                    # CAPA 4: Presentación (la más externa)
│   ├── __init__.py
│   └── api.py                       # Endpoints REST con FastAPI.
│
└── tests/                            # Tests de las capas de casos de uso y API
    ├── test_analysis_service.py
    ├── test_forecast_service.py
    ├── test_ml_service.py
    ├── test_api.py
    ├── test_data_validation.py
    └── test_extract_zips.py
```

---

## 3. Descripción de cada capa

### 3.1 Capa de Dominio (`domain/`)

Es la capa más interna y estable del sistema. Contiene las **entidades** que representan los conceptos fundamentales del problema:

- `Indicador`: Un dato estadístico con código, nombre, año y valor.
- `SerieIndicador`: Un punto en una serie temporal de un indicador TIC.
- `IndicadorDesagregado`: Un indicador desglosado por dimensión sociodemográfica.
- `TasaEmpleo`: Una tasa del mercado laboral.
- `IndicadorPobreza`: Una medición de pobreza.
- `ResultadoCorrelacion`: El resultado de un análisis de correlación estadística.
- `BrechaDigital`: La diferencia en acceso tecnológico entre dos grupos.
- `KPI`: Un indicador clave para el dashboard.

Estas entidades están definidas con Pydantic, lo que proporciona validación automática de tipos y serialización a JSON. Hasta ahora ningún servicio importa estas entidades: los servicios operan sobre tablas y devuelven estructuras básicas, de modo que la capa de dominio está definida pero no se usa todavía.

**Dependencias:** Ninguna (solo Pydantic para validación).

### 3.2 Capa de Casos de Uso (`use_cases/`)

Contiene la **lógica de negocio** del sistema, organizada en tres servicios (`AnalysisService`, `ForecastService` y `MLService`) que responden a las dimensiones temporales del análisis (pasado, presente y futuro) y a la explicativa.

#### `AnalysisService` — análisis del pasado y el presente

- **Correlación de Pearson y Spearman** entre indicadores del Banco Mundial (ej: PIB per cápita vs. uso de internet). Incluye interpretación automática de la fuerza y significancia.
- **Brecha urbano-rural:** Calcula la diferencia en puntos porcentuales entre áreas urbana y rural para cada indicador TIC a lo largo del tiempo.
- **Brecha por quintil de ingreso:** Compara el quintil más rico (Q5) con el más pobre (Q1), calculando la brecha absoluta y el ratio.
- **Brecha por etnia:** Compara los indicadores TIC entre grupos étnicos.
- **Evolución pobreza vs. internet** y **evolución empleo vs. internet:** Cruzan series temporales para visualizar si la reducción de pobreza o el aumento del empleo adecuado coinciden con el aumento de conectividad.
- **Análisis de tendencias (pasado):** Para cada serie TIC, del Banco Mundial, de pobreza y de brecha urbano-rural, calcula la tasa de crecimiento anual compuesta (CAGR), la pendiente de una regresión lineal sobre el tiempo, su R² y el año de mayor cambio interanual. Para las brechas, además clasifica la tendencia como "se está cerrando", "se está ampliando" o "estable".
- **Matriz de correlaciones (presente):** Calcula la correlación de Pearson entre todos los pares de indicadores del Banco Mundial, para identificar de un vistazo qué factores socioeconómicos se relacionan más con el acceso tecnológico.
- **Perfil de la brecha digital (presente):** Combina, para cada indicador TIC, las desagregaciones por área, sexo, quintil, nivel educativo y etnia en un solo perfil, identificando la dimensión con la mayor disparidad ("brecha más crítica") y el grupo más excluido.
- **Comparación regional (presente):** Compara a Ecuador con Colombia, Perú, Bolivia, Chile y el promedio de América Latina y el Caribe en indicadores TIC y económicos del Banco Mundial, calculando el ranking y la posición de Ecuador en cada indicador.
- **KPIs del dashboard:** Extrae los valores más recientes de cada indicador clave.

**Dependencias:** Solo depende de la capa de infraestructura (repositorio de datos) y de SciPy para los cálculos estadísticos.

#### `ForecastService` — proyecciones del futuro

- **Proyección de series (`proyectar`):** Para cualquiera de las 19 series del catálogo (TIC, Banco Mundial, pobreza), genera una proyección a futuro con dos métodos —regresión lineal OLS con intervalos de predicción al 80%/95%, y suavizado exponencial doble de Holt—, valida ambos con backtesting (MAE/MAPE sobre los últimos 2 años) y construye tres escenarios (tendencial, optimista, pesimista).
- **Cierre de la brecha urbano-rural (`cierre_brecha`):** Ajusta una regresión lineal sobre la serie histórica de la brecha (urbana − rural) de cada indicador TIC y estima en qué año se cerraría si la tendencia continúa, además de proyectarla al año 2030.
- **Modelo explicativo (`regresion_multiple`):** Regresión lineal múltiple (OLS) que explica el uso de internet (Banco Mundial) en función del PIB per cápita, la pobreza internacional y el gasto público en educación, cuantificando el impacto de cada factor.

**Dependencias:** Solo depende de la capa de infraestructura y de SciPy/statsmodels para los cálculos estadísticos. El detalle metodológico (justificación de los métodos, supuestos y limitaciones) está documentado en [METODOLOGIA_PREDICCION.md](METODOLOGIA_PREDICCION.md).

### 3.3 Capa de Infraestructura (`infrastructure/`)

Implementa el **acceso a datos** mediante el patrón Repository. La clase `DataRepository`:

1. Recibe una ruta al directorio de datos procesados.
2. Carga los 15 archivos CSV (14 obligatorios y 1 opcional, `concentracion_peso_provincial.csv`) en DataFrames de Pandas al iniciar el servidor (incluye `banco_mundial_regional.csv`, con los mismos 4 indicadores TIC/económicos para Ecuador, Colombia, Perú, Bolivia, Chile y el promedio de América Latina y el Caribe, usado para la comparación regional).
3. Los mantiene en memoria para consultas rápidas.
4. Expone un resumen del estado de los datos.

Esta capa es la única que conoce los detalles técnicos del almacenamiento (rutas de archivos, formato CSV, Pandas). Si se decidiera migrar a una base de datos, solo esta capa necesitaría cambiar.

**Dependencias:** Pandas para lectura y manipulación de datos.

### 3.4 Capa de Presentación (`presentation/`)

Define la **interfaz HTTP** del sistema mediante FastAPI. Cada endpoint:

1. Recibe una petición HTTP con parámetros de consulta opcionales.
2. Delega la lógica al servicio de análisis (caso de uso).
3. Devuelve la respuesta serializada en JSON.

No contiene lógica de negocio ni acceso directo a datos. Los endpoints están organizados por dominio funcional:

| Grupo | Endpoints | Descripción |
|-------|-----------|-------------|
| Estado | `/api/status`, `/api/kpis` | Estado del sistema y KPIs del dashboard |
| Banco Mundial | `/api/banco-mundial`, `/api/banco-mundial/indicadores`, `/api/banco-mundial/comparacion-regional` | Indicadores macroeconómicos y comparación con la región |
| TIC | `/api/tic/series`, `/api/tic/porcentajes`, `/api/tic/indicadores` | Datos de acceso tecnológico |
| Empleo | `/api/empleo`, `/api/empleo/indicadores` | Indicadores del mercado laboral |
| Pobreza | `/api/pobreza` | Indicadores de pobreza |
| Análisis | `/api/analisis/correlacion`, `/api/analisis/brecha-urbano-rural`, `/api/analisis/brecha-quintil`, `/api/analisis/brecha-etnia`, `/api/analisis/pobreza-vs-internet`, `/api/analisis/empleo-vs-internet`, `/api/analisis/tendencias`, `/api/analisis/matriz-correlaciones`, `/api/analisis/perfil-brecha`, `/api/analisis/regresion-multiple` | Análisis estadísticos del pasado y el presente |
| Predicción | `/api/prediccion/catalogo`, `/api/prediccion/{serie_id}`, `/api/prediccion/cierre-brecha` | Proyecciones del futuro (regresión lineal, Holt, escenarios y cierre de brecha) |

**Dependencias:** FastAPI para la definición de endpoints.

### 3.5 Punto de entrada (`main.py`)

Es el **composition root** del sistema: el único lugar donde se instancian las dependencias concretas y se conectan las capas:

```
DataRepository (infraestructura)
       ↓
AnalysisService ──┐
ForecastService ──┼─→ API Router (create_router) (presentación)
MLService ────────┘
                   ↓
              FastAPI App
```

Los tres servicios de casos de uso se construyen sobre la misma instancia de `DataRepository` y se inyectan junto con el repositorio en `create_router(service, forecast_service, ml_service, repo)`. La configuración de CORS permite los métodos `GET` y `POST` (este último solo para el simulador de hogar) y no admite credenciales.

---

## 4. Flujo de una petición

El siguiente diagrama muestra el flujo de una petición de análisis de correlación:

```
Cliente (Frontend)
    │
    │  GET /api/analisis/correlacion?var_x=NY.GDP.PCAP.CD&var_y=IT.NET.USER.ZS
    ▼
┌─────────────────────────────────┐
│  Presentación (api.py)          │  1. Recibe parámetros HTTP
│  get_correlacion(var_x, var_y)  │  2. Delega al servicio
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────┐
│  Caso de Uso (analysis_service) │  3. Obtiene datos del repositorio
│  correlacion_indicadores()      │  4. Calcula Pearson y Spearman
│                                 │  5. Interpreta el resultado
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────┐
│  Infraestructura (repository)   │  6. Retorna el DataFrame pivoteado
│  banco_mundial_pivot            │     desde memoria
└─────────────────────────────────┘
```

---

## 5. Stack tecnológico

| Componente | Tecnología | Versión | Justificación |
|-----------|-----------|---------|---------------|
| Lenguaje backend | Python | 3.12+ | Estándar en ciencia de datos. Ecosistema maduro para análisis estadístico. |
| Framework API | FastAPI | 0.135+ | Framework moderno con documentación automática (OpenAPI/Swagger), validación de tipos, y alto rendimiento. |
| Análisis de datos | Pandas | 3.0+ | Biblioteca estándar para manipulación tabular. Permite cargar, filtrar y transformar datos eficientemente. |
| Estadística | SciPy | 1.17+ | Implementaciones robustas de Pearson, Spearman y otras pruebas estadísticas. |
| Series de tiempo | statsmodels | 0.14+ | Suavizado exponencial de Holt y regresión lineal múltiple (OLS) para el módulo de proyecciones. |
| Validación | Pydantic | 2.12+ | Validación de tipos y serialización JSON integrada con FastAPI. |
| Servidor ASGI | Uvicorn | 0.44+ | Servidor ASGI de alto rendimiento para aplicaciones Python asíncronas. |
| Testing | pytest + httpx | 8.0+ / 0.27+ | Tests de los servicios de casos de uso y de los endpoints (vía `TestClient` de FastAPI). |
| Frontend | React + Vite | React 19 / Vite 7 | Biblioteca de UI más popular, con ecosistema rico de componentes de visualización. |
| Visualización | Recharts | 3.8+ | Gráficos de líneas, áreas (bandas de confianza) y barras integrados con React. |
| Routing / iconos | react-router-dom + lucide-react | 7.x / 1.8+ | Enrutamiento del dashboard (ocho vistas analíticas y el modo de defensa) e iconografía consistente. |

---

## 6. Frontend

El frontend (`frontend/`) es un dashboard React + Vite con ocho vistas analíticas y un modo de defensa, enrutadas con `react-router-dom` y compartiendo un layout común (`Layout.jsx`) con navegación lateral:

| Ruta | Página | Consume |
|------|--------|---------|
| `/` | Inicio | `/api/tic/series`, `/api/tic/porcentajes`, `/api/analisis/brecha-quintil`, `/api/analisis/brecha-provincia`, `/api/banco-mundial/comparacion-regional` |
| `/detalles` | Detalles | Series y porcentajes TIC, brechas por quintil y provincia, empleo, pobreza, comparación regional y de fuentes |
| `/brechas` | Brechas | `/api/analisis/brecha-quintil`, `/api/analisis/brecha-etnia`, `/api/analisis/brecha-urbano-rural`, `/api/analisis/brecha-desagregaciones`, `/api/analisis/resumen-tic`, `/api/tic/uso-internet` |
| `/correlaciones` | Correlaciones | `/api/analisis/correlacion` |
| `/tendencias` | Tendencias | `/api/analisis/pobreza-vs-internet`, `/api/analisis/empleo-vs-internet`, `/api/pobreza`, `/api/tic/series` |
| `/provincias` | Provincias | `/api/analisis/brecha-provincia` |
| `/proyecciones` | Proyecciones | `/api/prediccion/catalogo`, `/api/prediccion/{serie_id}`, `/api/prediccion/cierre-brecha`, `/api/prediccion/validacion-externa`, `/api/analisis/regresion-multiple` |
| `/modelo-ia` | Modelo IA | `/api/ml/modelo-acceso`, `/api/ml/evolucion-determinantes`, `/api/ml/clustering-provincias`; el simulador usa `/api/ml/simulador/config` y `/api/ml/simular` |
| `/defensa` | Modo de defensa | Presentación con cifras en vivo (series TIC, porcentajes y brechas por provincia) |

Cada página obtiene sus datos mediante el hook `useApi(fetcher, deps)` (`frontend/src/services/useApi.js`), que expone `{data, loading, error}` y reconsulta cuando cambian las dependencias. Todas las llamadas HTTP están centralizadas en `frontend/src/services/api.js`, que actúa como única capa de acceso a la API (equivalente, en el frontend, al patrón Repository del backend). Los componentes visuales reutilizables (`Card`, `KpiCard`, `Loading`, `ErrorMsg`) están en `frontend/src/components/ui.jsx`, y los gráficos se construyen con Recharts (líneas, áreas para bandas de confianza y barras).

---

## 7. Testing

El backend cuenta con una suite de pytest (`backend/tests/`) de 103 pruebas organizada en seis archivos (los tres primeros se describen a continuación; los otros tres cubren el servicio de aprendizaje automático, la validación de completitud de los datos y la extracción segura de paquetes comprimidos):

- `test_analysis_service.py`: prueba cada método público de `AnalysisService` (correlaciones, brechas, tendencias, matriz de correlaciones, perfil de la brecha digital, comparación regional) contra los datos reales de `data/processed/`.
- `test_forecast_service.py`: prueba `ForecastService` (catálogo, proyecciones, límites de horizonte, cierre de brecha, regresión múltiple) y sus helpers estadísticos de forma unitaria (métricas de error, regresión lineal sobre una serie perfecta).
- `test_api.py`: prueba los endpoints de la API de extremo a extremo usando `TestClient` de FastAPI.

Las fixtures compartidas (`repo`, `service`, `forecast`) se definen en `backend/conftest.py` con alcance de sesión: los CSV de `data/processed/` se cargan una sola vez y se reutilizan en todos los tests, replicando el mismo ensamblado de dependencias que `main.py`.

---

## 8. Decisiones arquitectónicas

### ¿Por qué no se usa base de datos?

Los datos procesados del sistema suman unas 69 600 filas en 15 archivos CSV (el repositorio informa 34 111 registros de nueve tablas al iniciar, y el conjunto de hogares del modelo aporta otras 34 766 filas). Este volumen es suficientemente pequeño para mantenerse en memoria RAM sin impacto de rendimiento. Una base de datos relacional agregaría complejidad de infraestructura (instalación, configuración, migraciones) sin beneficio real para este caso.

Si el sistema escalara a millones de registros o requiriera escritura concurrente, la migración a PostgreSQL solo requeriría crear una nueva implementación del repositorio en la capa de infraestructura, sin modificar las capas de dominio ni de casos de uso.

### ¿Por qué FastAPI y no Django?

Django es un framework full-stack diseñado para aplicaciones web con ORM, templates, autenticación y admin. Para un sistema de analítica que solo necesita servir datos como API REST, Django introduce complejidad innecesaria. FastAPI es más ligero, tiene documentación automática (Swagger UI en `/docs`), validación de tipos nativa, y mejor rendimiento.

### ¿Por qué Pandas y no procesamiento directo de CSV?

Pandas proporciona operaciones vectorizadas optimizadas para filtrado, agrupamiento y transformación de datos tabulares. Las mismas operaciones con Python puro requerirían código más extenso y serían significativamente más lentas.

---

## 9. Referencia

> Martin, R. C. (2012). *The Clean Architecture*. The Clean Code Blog. https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html

> Martin, R. C. (2017). *Clean Architecture: A Craftsman's Guide to Software Structure and Design*. Prentice Hall.
