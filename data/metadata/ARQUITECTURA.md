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
│
├── domain/                          # CAPA 1: Dominio (la más interna)
│   ├── __init__.py
│   └── entities.py                  # Entidades del negocio: Indicador, Brecha,
│                                    # Correlación, KPI, etc.
│
├── use_cases/                       # CAPA 2: Casos de Uso (lógica de negocio)
│   ├── __init__.py
│   └── analysis_service.py          # Servicio de análisis: correlaciones,
│                                    # brechas urbano/rural, brechas por quintil,
│                                    # evolución pobreza vs internet, KPIs.
│
├── infrastructure/                  # CAPA 3: Infraestructura (acceso a datos)
│   ├── __init__.py
│   └── data_repository.py           # Repositorio: carga CSVs procesados en
│                                    # memoria como DataFrames de Pandas.
│
└── presentation/                    # CAPA 4: Presentación (la más externa)
    ├── __init__.py
    └── api.py                       # Endpoints REST con FastAPI.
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

Estas entidades están definidas con Pydantic, lo que proporciona validación automática de tipos y serialización a JSON.

**Dependencias:** Ninguna (solo Pydantic para validación).

### 3.2 Capa de Casos de Uso (`use_cases/`)

Contiene la **lógica de negocio** del sistema. Es donde se realizan los análisis estadísticos que constituyen el núcleo funcional del proyecto:

- **Correlación de Pearson y Spearman** entre indicadores del Banco Mundial (ej: PIB per cápita vs. uso de internet). Incluye interpretación automática de la fuerza y significancia.
- **Brecha urbano-rural:** Calcula la diferencia en puntos porcentuales entre áreas urbana y rural para cada indicador TIC a lo largo del tiempo.
- **Brecha por quintil de ingreso:** Compara el quintil más rico (Q5) con el más pobre (Q1), calculando la brecha absoluta y el ratio.
- **Brecha por etnia:** Compara los indicadores TIC entre grupos étnicos.
- **Evolución pobreza vs. internet:** Cruza la serie temporal de pobreza con la de acceso a internet para visualizar si la reducción de pobreza coincide con el aumento de conectividad.
- **Evolución empleo vs. internet:** Mismo análisis con empleo adecuado.
- **KPIs del dashboard:** Extrae los valores más recientes de cada indicador clave.

**Dependencias:** Solo depende de la capa de infraestructura (repositorio de datos) y de SciPy para los cálculos estadísticos.

### 3.3 Capa de Infraestructura (`infrastructure/`)

Implementa el **acceso a datos** mediante el patrón Repository. La clase `DataRepository`:

1. Recibe una ruta al directorio de datos procesados.
2. Carga los 6 archivos CSV en DataFrames de Pandas al iniciar el servidor.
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
| Banco Mundial | `/api/banco-mundial`, `/api/banco-mundial/indicadores` | Indicadores macroeconómicos |
| TIC | `/api/tic/series`, `/api/tic/porcentajes`, `/api/tic/indicadores` | Datos de acceso tecnológico |
| Empleo | `/api/empleo`, `/api/empleo/indicadores` | Indicadores del mercado laboral |
| Pobreza | `/api/pobreza` | Indicadores de pobreza |
| Análisis | `/api/analisis/correlacion`, `/api/analisis/brecha-urbano-rural`, `/api/analisis/brecha-quintil`, `/api/analisis/brecha-etnia`, `/api/analisis/pobreza-vs-internet`, `/api/analisis/empleo-vs-internet` | Análisis estadísticos |

**Dependencias:** FastAPI para la definición de endpoints.

### 3.5 Punto de entrada (`main.py`)

Es el **composition root** del sistema: el único lugar donde se instancian las dependencias concretas y se conectan las capas:

```
DataRepository (infraestructura)
       ↓
AnalysisService (casos de uso)
       ↓
API Router (presentación)
       ↓
FastAPI App
```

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
| Lenguaje backend | Python | 3.12 | Estándar en ciencia de datos. Ecosistema maduro para análisis estadístico. |
| Framework API | FastAPI | 0.135+ | Framework moderno con documentación automática (OpenAPI/Swagger), validación de tipos, y alto rendimiento. |
| Análisis de datos | Pandas | 3.0+ | Biblioteca estándar para manipulación tabular. Permite cargar, filtrar y transformar datos eficientemente. |
| Estadística | SciPy | 1.17+ | Implementaciones robustas de Pearson, Spearman y otras pruebas estadísticas. |
| Validación | Pydantic | 2.12+ | Validación de tipos y serialización JSON integrada con FastAPI. |
| Servidor ASGI | Uvicorn | 0.44+ | Servidor ASGI de alto rendimiento para aplicaciones Python asíncronas. |
| Frontend | React + Vite | (por implementar) | Biblioteca de UI más popular, con ecosistema rico de componentes de visualización. |

---

## 6. Decisiones arquitectónicas

### ¿Por qué no se usa base de datos?

Los datos procesados del sistema suman 8,050 registros en 6 archivos CSV (total ~425 KB). Este volumen es suficientemente pequeño para mantenerse en memoria RAM sin impacto de rendimiento. Una base de datos relacional agregaría complejidad de infraestructura (instalación, configuración, migraciones) sin beneficio real para este caso.

Si el sistema escalara a millones de registros o requiriera escritura concurrente, la migración a PostgreSQL solo requeriría crear una nueva implementación del repositorio en la capa de infraestructura, sin modificar las capas de dominio ni de casos de uso.

### ¿Por qué FastAPI y no Django?

Django es un framework full-stack diseñado para aplicaciones web con ORM, templates, autenticación y admin. Para un sistema de analítica que solo necesita servir datos como API REST, Django introduce complejidad innecesaria. FastAPI es más ligero, tiene documentación automática (Swagger UI en `/docs`), validación de tipos nativa, y mejor rendimiento.

### ¿Por qué Pandas y no procesamiento directo de CSV?

Pandas proporciona operaciones vectorizadas optimizadas para filtrado, agrupamiento y transformación de datos tabulares. Las mismas operaciones con Python puro requerirían código más extenso y serían significativamente más lentas.

---

## 7. Referencia

> Martin, R. C. (2012). *The Clean Architecture*. The Clean Code Blog. https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html

> Martin, R. C. (2017). *Clean Architecture: A Craftsman's Guide to Software Structure and Design*. Prentice Hall.
