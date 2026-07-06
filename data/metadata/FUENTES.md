# Fuentes de Datos - Documentación Académica

## 1. Información del Proyecto

- **Título:** Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador
- **Institución:** Universidad Laica Eloy Alfaro de Manabí (ULEAM)
- **Modalidad:** Trabajo de Integración Curricular - Proyecto Integrador
- **Autor:** Luis Emilio Figueroa Arteaga
- **Fecha de recolección de datos:** 9 de abril de 2026

---

## 2. Problema de Investigación y Necesidad de Datos

En el Ecuador, existe una relación directa entre los factores socioeconómicos y la capacidad de la población para acceder a la tecnología. Sin embargo, los datos necesarios para este estudio se encuentran dispersos en múltiples fuentes institucionales y presentados en formatos que no facilitan una interpretación rápida ni una correlación efectiva entre las variables sociales y la disponibilidad técnica.

El presente sistema de analítica requiere integrar datos de distintas dimensiones:

- **Dimensión tecnológica:** Indicadores de acceso y uso de internet, telefonía móvil, banda ancha, equipamiento de hogares y analfabetismo digital.
- **Dimensión económica:** PIB per cápita, ingresos laborales, quintiles de ingreso y gasto público.
- **Dimensión social:** Tasas de pobreza y pobreza extrema, niveles educativos, tasas de alfabetización, desigualdad.
- **Dimensión laboral:** Tasas de empleo, desempleo, subempleo y participación económica.
- **Dimensión demográfica:** Distribución urbano/rural, composición étnica, estructura poblacional por provincia.

La combinación de estas dimensiones permite explorar las relaciones entre economía y tecnología que constituyen el núcleo de esta investigación.

---

## 3. Criterios de Selección de Fuentes

Las fuentes de datos fueron seleccionadas bajo los siguientes criterios:

1. **Oficialidad y confiabilidad:** Se priorizaron fuentes de organismos oficiales nacionales (INEC) e internacionales (Banco Mundial) reconocidos por sus rigurosos estándares metodológicos y su aceptación en la comunidad académica.

2. **Cobertura temporal suficiente:** Se requieren series históricas de al menos una década para identificar tendencias, correlaciones y patrones evolutivos en la brecha digital del Ecuador.

3. **Granularidad de desagregación:** Para analizar la brecha digital de forma significativa, se necesitan datos desagregados por área geográfica (urbano/rural), quintil de ingreso, nivel educativo, sexo y etnia. Esto permite identificar qué grupos poblacionales están más afectados.

4. **Accesibilidad y reproducibilidad:** Todas las fuentes seleccionadas son de acceso libre y gratuito, con licencias que permiten su uso académico (Creative Commons Atribución 4.0). Esto garantiza la reproducibilidad del estudio.

5. **Complementariedad:** Las fuentes nacionales (INEC) aportan la granularidad interna del Ecuador, mientras que las fuentes internacionales (Banco Mundial) aportan indicadores macroeconómicos comparables y estandarizados a nivel mundial.

---

## 4. Fuente 1: Banco Mundial - World Development Indicators

### 4.1 Descripción de la fuente

| Campo | Detalle |
|-------|---------|
| **Institución** | Banco Mundial (World Bank Group) |
| **Base de datos** | World Development Indicators (WDI) |
| **URL** | https://data.worldbank.org/indicator |
| **API** | https://api.worldbank.org/v2/ |
| **Licencia** | Creative Commons Atribución 4.0 Internacional (CC BY 4.0) |
| **País consultado** | Ecuador (código ISO: ECU) |
| **Rango temporal** | 2000-2025 |
| **Formato de descarga** | JSON (API REST), convertido a CSV |
| **Fecha de acceso** | 9 de abril de 2026 |
| **Método de obtención** | Script automatizado `download_banco_mundial.py` consumiendo la API REST v2 |

### 4.2 Justificación de la fuente

Los World Development Indicators (WDI) del Banco Mundial constituyen la compilación más completa de datos de desarrollo a nivel mundial, abarcando más de 1,400 indicadores para 217 economías. Son ampliamente utilizados en la literatura académica sobre brecha digital y desarrollo socioeconómico (Hilbert, 2011; ITU, 2023; CEPAL, 2024).

Se eligió esta fuente por las siguientes razones:

- **Estandarización internacional:** Los indicadores del Banco Mundial siguen definiciones y metodologías estandarizadas, lo que asegura consistencia en las series temporales y permite comparaciones internacionales.
- **Cobertura temporal amplia:** La mayoría de indicadores cuentan con datos desde el año 2000, proporcionando más de dos décadas de información para analizar la evolución de la brecha digital.
- **Indicadores macroeconómicos clave:** Proporciona variables como el PIB per cápita y la tasa de pobreza internacional que permiten contextualizar el acceso tecnológico dentro del marco de desarrollo económico del país.
- **Fuentes primarias reconocidas:** Los datos del Banco Mundial son compilados de organismos especializados como la Unión Internacional de Telecomunicaciones (ITU), UNESCO, la Organización Internacional del Trabajo (OIT) y la División de Población de las Naciones Unidas.

### 4.3 Indicadores seleccionados y su relevancia

| Código | Indicador | Categoría | Fuente primaria | Datos disponibles | Relevancia para el estudio |
|--------|-----------|-----------|-----------------|-------------------|---------------------------|
| IT.NET.USER.ZS | Individuos usando Internet (% de la población) | TIC | ITU | 25/26 años | **Indicador central.** Mide directamente la penetración de internet en la población, variable dependiente clave para analizar la brecha digital. |
| IT.CEL.SETS.P2 | Suscripciones a telefonía móvil (por cada 100 hab.) | TIC | ITU | 25/26 años | La telefonía móvil es la principal vía de acceso a internet en países en desarrollo. En Ecuador, el 59.3% de la población tiene smartphone (INEC, 2025). |
| IT.NET.BBND.P2 | Suscripciones a banda ancha fija (por cada 100 hab.) | TIC | ITU | 24/26 años | Mide la infraestructura de conectividad fija, complementando el indicador móvil. La banda ancha fija está asociada a un uso más intensivo y productivo de internet. |
| NY.GDP.PCAP.CD | PIB per cápita (USD corrientes) | Económico | World Bank | 25/26 años | **Factor socioeconómico fundamental.** La capacidad adquisitiva determina en gran medida la posibilidad de adquirir dispositivos y contratar servicios de internet. |
| SI.POV.DDAY | Tasa de pobreza (<$2.15/día, %) | Socioeconómico | World Bank DRG | 24/26 años | La pobreza extrema internacional permite correlacionar los niveles más críticos de carencia económica con la exclusión digital. |
| SE.ADT.LITR.ZS | Tasa de alfabetización de adultos (%) | Educación | UNESCO | 16/26 años | La alfabetización es un prerrequisito para el uso significativo de tecnologías digitales. Permite evaluar la relación entre capital educativo y adopción tecnológica. |
| SE.XPD.TOTL.GD.ZS | Gasto público en educación (% del PIB) | Educación | UNESCO | 17/26 años | El gasto en educación refleja la inversión estatal en capital humano, que a largo plazo influye en la capacidad de la población para adoptar y utilizar tecnologías. |
| SL.UEM.TOTL.ZS | Desempleo total (% de la fuerza laboral) | Laboral | OIT | 26/26 años | El desempleo está directamente relacionado con la capacidad de gasto en tecnología. Las personas desempleadas tienen menor probabilidad de acceder a servicios digitales. |
| SP.URB.TOTL.IN.ZS | Población urbana (% del total) | Demográfico | ONU | 25/26 años | La urbanización es uno de los factores más determinantes de la brecha digital en el Ecuador. Las zonas rurales presentan sistemáticamente menor acceso a TIC que las zonas urbanas. |

### 4.4 Ubicación local de los datos

- Archivos individuales: `data/raw/banco_mundial/{CODIGO}.csv` y `{CODIGO}.json`
- Archivo consolidado: `data/raw/banco_mundial/ecuador_indicadores_banco_mundial.csv`
- Datos procesados: `data/processed/banco_mundial_indicadores.csv` (207 registros, 0 nulos)
- Datos pivoteados: `data/processed/banco_mundial_pivot.csv` (26 años × 9 indicadores)
- Log de descarga: `data/logs/descarga_banco_mundial.json`

### 4.5 Extensión: comparación regional

Para contextualizar la posición de Ecuador frente a la región (capítulo de
diagnóstico del presente), se descargaron 4 indicadores clave (uso de
Internet, suscripciones móviles, banda ancha fija y PIB per cápita) para
Colombia (COL), Perú (PER), Bolivia (BOL), Chile (CHL) y el agregado
América Latina y el Caribe (LAC), mismo rango 2000-2025 y misma fuente
(World Bank WDI API).

- Método de obtención: script `download_banco_mundial_regional.py` (misma
  API REST v2, consulta multi-país `ECU;COL;PER;BOL;CHL;LAC`).
- Datos procesados: `data/processed/banco_mundial_regional.csv` (593
  registros, formato largo: país × indicador × año).
- Log de descarga: `data/logs/descarga_banco_mundial_regional.json`

---

## 5. Fuente 2: INEC - ENEMDU Módulo TIC

### 5.1 Descripción de la fuente

| Campo | Detalle |
|-------|---------|
| **Institución** | Instituto Nacional de Estadística y Censos (INEC) - Ecuador |
| **Encuesta** | Encuesta Nacional de Empleo, Desempleo y Subempleo (ENEMDU) - Módulo de Tecnologías de la Información y Comunicación (TIC) |
| **URL** | https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic |
| **Licencia** | Creative Commons Atribución 4.0 Internacional (CC BY 4.0) |
| **Rango temporal** | 2017-2025 (anual, levantamiento en julio) |
| **Formato** | CSV (separador: punto y coma `;`), Excel (.xlsx), SPSS (.sav) |
| **Fecha de acceso** | 9 de abril de 2026 |
| **Método de obtención** | Script automatizado `download_inec_tic.py` con rastreo de URLs del portal web |

### 5.2 Justificación de la fuente

La ENEMDU es la operación estadística oficial del Ecuador para monitorear las condiciones de vida de la población. Su módulo TIC constituye **la única fuente de datos primarios a nivel nacional** que mide directamente el acceso y uso de tecnologías de la información en los hogares ecuatorianos.

Se eligió esta fuente por las siguientes razones:

- **Es la fuente oficial y de referencia en Ecuador:** Las cifras del módulo TIC de la ENEMDU son las que utiliza el gobierno ecuatoriano para el diseño de políticas públicas de telecomunicaciones y las que reporta ante organismos internacionales como la ITU.
- **Nivel de desagregación único:** A diferencia de los indicadores del Banco Mundial (que solo ofrecen datos nacionales agregados), la ENEMDU proporciona datos desagregados por provincia, área urbano/rural, sexo, quintil de ingreso, nivel de instrucción y autoidentificación étnica. Esta desagregación es **indispensable** para analizar la brecha digital entre distintos grupos poblacionales.
- **Microdatos disponibles:** Además de los tabulados agregados, el INEC publica las bases de datos a nivel de persona y hogar. Esto permite realizar análisis personalizados, cruces de variables y modelos estadísticos propios que van más allá de las tablas predefinidas.
- **Definición precisa de analfabetismo digital:** El INEC define como analfabeta digital a una persona de 15 a 49 años que simultáneamente: (1) no tiene celular activado, (2) no ha utilizado computadora en los últimos 12 meses, y (3) no ha utilizado internet en los últimos 12 meses. Esta definición operativa permite medir la exclusión digital total.

### 5.3 Datos descargados por año

| Año | Bases de datos (microdatos CSV) | Tabulados CSV | Tabulados Excel | Estado |
|-----|--------------------------------|---------------|-----------------|--------|
| 2025 | persona (12,490 KB) + vivienda/hogar (1,859 KB) | 4 tabulados | Sí | Completo |
| 2024 | persona (13,007 KB) + vivienda/hogar (1,924 KB) | 4 tabulados | Sí | Completo |
| 2023 | persona (12,798 KB) + vivienda/hogar (1,652 KB) | - | Sí | Parcial |
| 2022 | persona (14,630 KB) + vivienda/hogar (1,925 KB) | - | Sí | Parcial |
| 2020 | 3 archivos BDD multipropósito | 14 tabulados | - | Completo |
| 2019 | 2 archivos BDD multipropósito | 14 tabulados | - | Completo |
| 2018 | BDD multipropósito (ZIP anidado) | 13 tabulados | - | Completo |
| 2017 | - | 11 tabulados | - | Solo tabulados |

**Nota:** El año 2021 no tiene datos TIC publicados debido a los cambios metodológicos implementados por el INEC durante la pandemia de COVID-19.

### 5.4 Indicadores clave y su relevancia

| Indicador | Último valor (jul-2025) | Relevancia para el estudio |
|-----------|------------------------|---------------------------|
| Hogares con acceso a internet (%) | 71.3% | Mide la conectividad a nivel del hogar. Es el indicador más directo de disponibilidad de acceso. |
| Personas que utilizan internet (%) | 80.1% | Mide el uso efectivo, no solo la disponibilidad. Una persona puede tener acceso en el hogar pero no usarlo, o viceversa. |
| Personas con celular activado (%) | 61.9% | El celular es el dispositivo de acceso más democrático. Su tenencia refleja la capacidad económica mínima para la conectividad. |
| Personas con teléfono inteligente (%) | 59.3% | El smartphone es la puerta de entrada al ecosistema digital. Distingue entre conectividad básica (celular) y acceso funcional a internet. |
| Analfabetismo digital (%) | 2.1% | Mide la exclusión digital total. Su desagregación revela qué grupos están completamente fuera de la sociedad digital. |
| Equipamiento tecnológico del hogar (%) | Variable | Incluye computadoras, tablets y otros dispositivos. Refleja la inversión tecnológica del hogar. |

### 5.5 Ubicación local de los datos

- Datos crudos: `data/raw/inec_tic/{AÑO}/` - Archivos organizados por año
- Datos procesados:
  - `data/processed/inec_tic_series.csv` (198 registros, series 2014-2025, 6 indicadores por Nacional/Urbano/Rural)
  - `data/processed/inec_tic_porcentajes_2025.csv` (432 registros, 6 indicadores × 18 categorías de desagregación)
- Log: `data/logs/descarga_inec_tic.json`

---

## 6. Fuente 3: INEC - ENEMDU Indicadores Socioeconómicos (Empleo y Pobreza)

### 6.1 Descripción de la fuente

| Campo | Detalle |
|-------|---------|
| **Institución** | Instituto Nacional de Estadística y Censos (INEC) - Ecuador |
| **Encuesta** | ENEMDU - Indicadores de mercado laboral y pobreza por ingresos |
| **URL Empleo** | https://www.ecuadorencifras.gob.ec/estadisticas-laborales-enemdu/ |
| **URL Pobreza** | https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos/ |
| **Licencia** | Creative Commons Atribución 4.0 Internacional (CC BY 4.0) |
| **Rango temporal** | Diciembre 2007 a febrero 2026 (mensual para empleo; semestral para pobreza) |
| **Formato** | CSV (separador: punto y coma `;`), Excel (.xlsx) |
| **Fecha de acceso** | 9 de abril de 2026 |
| **Método de obtención** | Script automatizado `download_inec_socio_v2.py` |

### 6.2 Justificación de la fuente

Los indicadores socioeconómicos del INEC constituyen **las variables independientes del estudio**. La hipótesis central de esta investigación es que las condiciones socioeconómicas (pobreza, empleo, ingresos) determinan significativamente el acceso a recursos tecnológicos. Para validar esta hipótesis, se necesitan datos socioeconómicos del mismo país, del mismo período temporal y con el mismo nivel de desagregación que los datos TIC.

Se eligió esta fuente por las siguientes razones:

- **Misma fuente que los datos TIC:** Al provenir de la misma encuesta (ENEMDU), los datos socioeconómicos y tecnológicos comparten la misma muestra, metodología y definiciones poblacionales. Esto elimina sesgos de compatibilidad entre fuentes.
- **Frecuencia temporal alta:** Los datos de empleo se publican mensualmente, permitiendo análisis de corto plazo y detección de estacionalidad.
- **Serie histórica extensa:** Con datos desde diciembre de 2007, se dispone de 18 años de información para analizar tendencias de largo plazo.
- **Pobreza como eje analítico:** La pobreza por ingresos es el indicador socioeconómico más directamente relacionado con la capacidad de adquirir servicios y dispositivos tecnológicos. Su evolución temporal permite correlacionar la reducción de la pobreza con el aumento del acceso digital.

### 6.3 Indicadores de empleo disponibles

| Indicador | Descripción | Relevancia |
|-----------|-------------|------------|
| Tasa de empleo adecuado/pleno (%) | Personas con empleo que satisface condiciones mínimas de horas y remuneración | El empleo adecuado genera ingresos estables que permiten destinar recursos a tecnología |
| Tasa de subempleo (%) | Personas que trabajan pero desean y están disponibles para trabajar más | El subempleo implica ingresos insuficientes, limitando la inversión en TIC |
| Tasa de desempleo (%) | Personas sin empleo que buscan activamente trabajo | El desempleo implica ausencia de ingresos regulares para costear servicios digitales |
| Tasa de participación global (%) | Proporción de la población en edad de trabajar que participa del mercado laboral | Contextualiza la dinámica del mercado laboral ecuatoriano |

Los datos están desagregados por: Nacional, Urbano, Rural, Hombres y Mujeres.

### 6.4 Indicadores de pobreza disponibles

| Indicador | Descripción | Relevancia |
|-----------|-------------|------------|
| Incidencia de pobreza por ingresos (%) | Porcentaje de la población con ingreso per cápita inferior a la línea de pobreza nacional | **Variable explicativa central.** La pobreza es la barrera más directa para el acceso tecnológico |
| Incidencia de pobreza extrema (%) | Porcentaje de la población con ingreso per cápita inferior a la línea de pobreza extrema | Mide la exclusión económica más severa, donde el acceso tecnológico es prácticamente inexistente |

Ambos indicadores están desagregados por: Nacional, Urbano y Rural. Rango temporal: 2007-2025.

### 6.5 Archivos descargados

| Categoría | Contenido | Archivos | Tamaño total |
|-----------|-----------|----------|--------------|
| Pobreza dic-2025 | Tabulados de pobreza por ingresos + bases de datos ENEMDU | 2 archivos ZIP | 6.8 MB |
| Empleo dic-2025 | Tabulados de mercado laboral + BDD ENEMDU + Diccionario de variables | 4 archivos | 2.7 MB |
| Empleo feb-2026 | Tabulados de mercado laboral + BDD ENEMDU + Diccionario de variables | 4 archivos | 2.7 MB |

### 6.6 Ubicación local de los datos

- Datos crudos:
  - `data/raw/inec_socioeconomico/pobreza/` - Tabulados y bases de pobreza
  - `data/raw/inec_socioeconomico/empleo_dic2025/` - Empleo diciembre 2025
  - `data/raw/inec_socioeconomico/empleo_feb2026/` - Empleo febrero 2026
- Datos procesados:
  - `data/processed/inec_empleo_tasas.csv` (6,999 registros, 14 indicadores, dic-2007 a dic-2025)
  - `data/processed/inec_pobreza.csv` (214 registros, pobreza y pobreza extrema por Nacional/Urbano/Rural, 2007-2025)
- Log: `data/logs/descarga_inec_socioeconomico.json`

---

## 7. Relación entre las Fuentes de Datos

El siguiente esquema muestra cómo las tres fuentes de datos se complementan para abordar el problema de investigación:

```
                FACTORES SOCIOECONÓMICOS              ACCESO TECNOLÓGICO
                (Variables independientes)            (Variables dependientes)
               ┌────────────────────────┐           ┌──────────────────────────┐
               │                        │           │                          │
    INEC       │ • Pobreza por ingresos │──────────>│ • Hogares con internet   │  INEC
  ENEMDU       │ • Pobreza extrema      │           │ • Uso de internet        │  ENEMDU
  Socio-       │ • Empleo adecuado      │           │ • Tenencia de celular    │  Módulo
  económico    │ • Subempleo            │           │ • Teléfono inteligente   │  TIC
               │ • Desempleo            │           │ • Analfabetismo digital  │
               │                        │           │ • Equipamiento hogar     │
               └────────────────────────┘           └──────────────────────────┘
                         │                                      │
                         │     ┌────────────────────────┐       │
                         │     │   CONTEXTO NACIONAL    │       │
                         └────>│                        │<──────┘
                               │ • PIB per cápita       │
                    Banco      │ • Población urbana (%)  │  Banco
                    Mundial    │ • Gasto en educación    │  Mundial
                    WDI        │ • Alfabetización        │  WDI
                               │ • Desempleo (OIT)       │
                               │ • Uso internet (ITU)    │
                               │ • Suscripciones móviles │
                               │ • Banda ancha fija      │
                               └────────────────────────┘
```

**Lógica de complementariedad:**

- **INEC ENEMDU (socioeconómico)** aporta las variables independientes internas del Ecuador: pobreza, empleo, ingresos. Estos son los *factores socioeconómicos* que se hipotetizan como determinantes del acceso tecnológico.
- **INEC ENEMDU (TIC)** aporta las variables dependientes: acceso a internet, uso de tecnología, equipamiento. Estas son las mediciones directas de *acceso a recursos tecnológicos* en el Ecuador.
- **Banco Mundial (WDI)** aporta el contexto macroeconómico y la serie histórica internacional. Permite analizar la relación entre desarrollo económico general y adopción tecnológica a nivel país, complementando el análisis micro del INEC.

La combinación de datos a nivel micro (encuestas de hogares del INEC) con datos a nivel macro (indicadores del Banco Mundial) permite un análisis multinivel que captura tanto las determinantes individuales como las estructurales de la brecha digital.

---

## 8. Notas Metodológicas

### 8.1 Cambio metodológico ENEMDU 2020-2021

Desde 2020 hasta mayo de 2021, el INEC implementó cambios metodológicos en la ENEMDU asociados al tamaño y distribución de la muestra, nivel de representatividad de los estimadores y construcción de factores de ponderación, afectando la comparabilidad histórica de las estadísticas oficiales. A partir de junio 2021, se restauró el esquema tradicional de diseño muestral y se recalcularon los indicadores desde septiembre 2020 hasta mayo 2021 para mantener la comparabilidad.

**Implicación para este estudio:** Se debe tener precaución al interpretar datos de 2020-2021. Las comparaciones interanuales que involucren este período deben señalar esta advertencia.

### 8.2 Transición del Módulo TIC

Antes de 2022, los datos de TIC se recopilaban como parte de la Encuesta Nacional Multipropósito (diciembre). A partir de 2022, se incorporaron directamente en la ENEMDU regular (julio). Esto implica:
- Los datos de 2017-2020 corresponden al mes de diciembre de cada año.
- Los datos de 2022-2025 corresponden al mes de julio de cada año.
- No hay datos TIC para 2021.

### 8.3 Vacíos en los datos del Banco Mundial

Algunos indicadores del Banco Mundial presentan vacíos temporales significativos:
- **Tasa de alfabetización** (SE.ADT.LITR.ZS): Solo 16 de 26 años con datos. UNESCO no recopila este indicador anualmente.
- **Gasto en educación** (SE.XPD.TOTL.GD.ZS): Solo 17 de 26 años con datos.
- **Tasa de pobreza** (SI.POV.DDAY): Solo 24 de 26 años. La línea de pobreza internacional ($2.15/día) difiere de la línea nacional del INEC.

Para compensar estos vacíos, se utilizan los datos del INEC cuando están disponibles (especialmente para pobreza y empleo, que el INEC cubre con mayor frecuencia y desagregación).

### 8.4 Reproducibilidad del proceso de obtención

Todos los scripts de descarga generan logs automáticos en formato JSON que incluyen:
- Fecha y hora exacta de la descarga
- URL consultada para cada archivo
- Hash MD5 de cada archivo descargado
- Número de registros obtenidos y valores nulos

Esto permite verificar la integridad de los datos y reproducir exactamente el mismo proceso de obtención en cualquier momento.

---

## 9. Resumen de Datos Procesados

| Archivo | Registros | Variables | Rango temporal | Nulos | Descripción |
|---------|-----------|-----------|----------------|-------|-------------|
| `banco_mundial_indicadores.csv` | 207 | 5 | 2000-2025 | 0 | 9 indicadores macroeconómicos para Ecuador |
| `banco_mundial_pivot.csv` | 26 | 10 | 2000-2025 | 27 | Tabla ancha (un indicador por columna) |
| `banco_mundial_regional.csv` | 593 | 7 | 2000-2025 | 0 | 4 indicadores para Ecuador, Colombia, Perú, Bolivia, Chile y LAC |
| `inec_tic_series.csv` | 198 | 5 | 2014-2025 | 0 | Series históricas de 6 indicadores TIC (Nacional/Urbano/Rural) |
| `inec_tic_porcentajes_2025.csv` | 432 | 5 | jul-2025 | 0 | 6 indicadores TIC desagregados por 18 categorías |
| `inec_empleo_tasas.csv` | 6,999 | 6 | 2007-2025 | 0 | 14 indicadores laborales mensuales |
| `inec_pobreza.csv` | 214 | 6 | 2007-2025 | 0 | Pobreza y pobreza extrema (Nacional/Urbano/Rural) |

**Total de registros procesados:** 8,050 registros limpios listos para análisis.

---

## 10. Referencias Bibliográficas

### Fuentes de datos

> World Bank. (2026). *World Development Indicators*. The World Bank Group. Recuperado el 9 de abril de 2026, de https://data.worldbank.org/indicator

> Instituto Nacional de Estadística y Censos. (2025). *Tecnologías de la Información y Comunicación - TIC. Resultados julio 2025*. INEC Ecuador. Recuperado el 9 de abril de 2026, de https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic

> Instituto Nacional de Estadística y Censos. (2026). *Encuesta Nacional de Empleo, Desempleo y Subempleo - ENEMDU. Estadísticas laborales febrero 2026*. INEC Ecuador. Recuperado el 9 de abril de 2026, de https://www.ecuadorencifras.gob.ec/estadisticas-laborales-enemdu/

> Instituto Nacional de Estadística y Censos. (2025). *Pobreza por ingresos - Resultados diciembre 2025*. INEC Ecuador. Recuperado el 9 de abril de 2026, de https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos/

### Marco conceptual referenciado

> Hilbert, M. (2011). The end justifies the definition: The manifold outlooks on the digital divide and their practical usefulness for policy-making. *Telecommunications Policy*, 35(8), 715-736. https://doi.org/10.1016/j.telpol.2011.06.012

> International Telecommunication Union [ITU]. (2023). *Measuring digital development: Facts and Figures 2023*. ITU. https://www.itu.int/en/ITU-D/Statistics/Pages/facts/default.aspx

> Comisión Económica para América Latina y el Caribe [CEPAL]. (2024). *Estado de la banda ancha en América Latina y el Caribe 2024*. Naciones Unidas. https://www.cepal.org/es/publicaciones

> World Bank. (2024). *Ecuador Digital Economy Diagnostic*. World Bank Group. https://documents.worldbank.org
---

## 11. Actualizacion de cobertura y microdatos (22 de junio de 2026)

El proceso fue ampliado para aprovechar microdatos del INEC ademas de tabulados oficiales.

### 11.1 Empleo INEC actualizado

El script `data/scripts/download_inec_socio_v2.py` rastrea la pagina vigente `https://www.ecuadorencifras.gob.ec/estadisticas-laborales-enemdu/` y detecto como publicacion mas reciente el periodo mayo 2026 (`202605`). La base cruda quedo en `data/raw/inec_socioeconomico/empleo_202605/`.

La salida procesada `data/processed/inec_empleo_tasas.csv` contiene 7,349 registros y cubre el periodo 2007-2026.

### 11.2 Capa de microdatos

La nueva capa generada por `data/scripts/build_microdata_aggregates.py` usa factores de expansion (`fexp` o variantes detectadas) y produce:

- `data/processed/inventario_microdatos.csv`: 26 archivos inventariados.
- `data/processed/inec_tic_micro_agregados.csv`: 12,630 agregados TIC desde microdatos, 2018-2025.
- `data/processed/inec_empleo_micro_agregados.csv`: 12,767 agregados laborales desde microdatos, 2023-2026.
- `data/logs/microdatos_cobertura.json`: variables usadas, archivos procesados y cobertura.

Esta capa permite analisis por area, provincia, sexo y grupos de edad cuando las columnas estan disponibles. Los tabulados oficiales siguen siendo la fuente canonica para cifras nacionales de publicacion.

---

## 12. Ampliación: aprendizaje automático y validación externa (5 de julio de 2026)

### 12.1 Dataset de hogares para el modelo predictivo

El script `data/scripts/build_ml_dataset.py` construye un dataset a nivel de hogar a partir
de los microdatos ENEMDU-TIC (olas de julio 2022–2025), uniendo hogares y personas mediante
una clave compuesta y derivando características socioeconómicas del hogar y de su jefe:

- `data/processed/ml_hogares_tic.csv`: 34,766 hogares (2022: 8,855; 2023: 8,525; 2024: 8,860;
  2025: 8,526), con variable objetivo `tiene_internet` (`vi20`) y factor de expansión `fexp`.
- Metodología completa en `data/metadata/METODOLOGIA_ML.md`.

### 12.2 Proyecciones del FMI para validación externa

- **Fuente:** Fondo Monetario Internacional, *World Economic Outlook database* (abril 2026),
  API pública DataMapper (`https://www.imf.org/external/datamapper/api/v1/`).
- **Método de obtención:** script `data/scripts/download_fmi_weo.py`.
- **Indicador:** PIB per cápita en USD corrientes (`NGDPDPC`) para Ecuador, con proyecciones
  hasta 2030.
- **Datos procesados:** `data/processed/fmi_weo_ecuador.csv`.
- **Uso:** contraste de la proyección propia del sistema (endpoint
  `GET /api/prediccion/validacion-externa`), junto con las metas de conectividad universal
  2030 de la UIT/ONU (umbral del 95%).
