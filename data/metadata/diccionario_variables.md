# Diccionario de Variables

Este documento describe todas las variables utilizadas en el sistema de analítica, organizadas por fuente de datos. Para cada variable se incluye su nombre, código, unidad de medida, descripción y rol analítico dentro del estudio.

---

## 1. Variables del Banco Mundial (World Development Indicators)

Estas variables constituyen el **contexto macroeconómico** del estudio. Permiten analizar la relación entre desarrollo económico nacional y adopción tecnológica en el período 2000-2025.

### 1.1 Variables de acceso tecnológico (nivel país)

| Variable | Código WDI | Unidad | Definición operativa | Fuente primaria |
|----------|-----------|--------|---------------------|-----------------|
| Uso de Internet | IT.NET.USER.ZS | % de la población | Individuos que usaron Internet en los últimos 3 meses, desde cualquier ubicación y mediante cualquier dispositivo. Incluye uso a través de teléfono móvil. | International Telecommunication Union (ITU), World Telecommunication/ICT Indicators Database |
| Suscripciones a telefonía móvil | IT.CEL.SETS.P2 | por cada 100 hab. | Suscripciones activas a un servicio público de telefonía celular que proporciona acceso a la red telefónica pública conmutada mediante tecnología celular. Incluye prepago y pospago. | ITU |
| Suscripciones a banda ancha fija | IT.NET.BBND.P2 | por cada 100 hab. | Suscripciones activas de acceso fijo a Internet con velocidad de descarga igual o superior a 256 kbit/s. Incluye DSL, cable, fibra óptica y otras tecnologías fijas. | ITU |

### 1.2 Variables socioeconómicas (nivel país)

| Variable | Código WDI | Unidad | Definición operativa | Fuente primaria |
|----------|-----------|--------|---------------------|-----------------|
| PIB per cápita | NY.GDP.PCAP.CD | USD corrientes | Producto interno bruto dividido por la población a mitad de año. Expresado en dólares estadounidenses corrientes (no ajustado por inflación). | World Bank national accounts data, OECD National Accounts |
| Tasa de pobreza internacional | SI.POV.DDAY | % de la población | Porcentaje de la población que vive con menos de $2.15 por día a precios internacionales de 2017 (Paridad de Poder Adquisitivo). | World Bank Development Research Group, PovcalNet |
| Tasa de alfabetización de adultos | SE.ADT.LITR.ZS | % de personas de 15+ años | Porcentaje de la población de 15 años y más que puede, con comprensión, leer y escribir una declaración breve y sencilla sobre su vida cotidiana. | UNESCO Institute for Statistics (UIS) |
| Gasto público en educación | SE.XPD.TOTL.GD.ZS | % del PIB | Gasto público total (corriente y de capital) en educación, expresado como porcentaje del producto interno bruto. | UNESCO Institute for Statistics (UIS) |
| Desempleo total | SL.UEM.TOTL.ZS | % de fuerza laboral | Porcentaje de la fuerza laboral total que no tiene empleo pero está disponible y busca activamente trabajo. Estimación modelada de la OIT. | International Labour Organization (ILO), ILOSTAT database |
| Población urbana | SP.URB.TOTL.IN.ZS | % del total | Personas que viven en áreas urbanas según la definición de la oficina nacional de estadísticas de cada país. | United Nations Population Division, World Urbanization Prospects |

### 1.3 Observaciones sobre estas variables

- El PIB per cápita en USD corrientes no refleja el poder adquisitivo real. Para comparaciones temporales profundas sería preferible usar USD constantes, pero para este estudio la serie en corrientes es suficiente para mostrar tendencias.
- La tasa de pobreza del Banco Mundial ($2.15/día PPA) **no es la misma** que la pobreza por ingresos del INEC, que utiliza una línea de pobreza nacional diferente. Ambas se incluyen en el estudio para ofrecer perspectivas complementarias.
- La tasa de alfabetización tiene vacíos significativos (solo 16 de 26 años). UNESCO no recopila este dato anualmente para todos los países.

---

## 2. Variables INEC TIC - Tabulados Agregados

Estas variables representan los **indicadores de acceso tecnológico a nivel interno del Ecuador**, con desagregación detallada por múltiples dimensiones sociodemográficas.

### 2.1 Indicadores de porcentaje (datos de julio 2025)

| Indicador | Definición operativa | Población de referencia |
|-----------|---------------------|------------------------|
| Hogares con acceso a Internet (%) | Porcentaje de hogares que cuentan con servicio de Internet en la vivienda, independientemente del tipo de conexión. | Total de hogares a nivel nacional |
| Personas que utilizan Internet (%) | Porcentaje de personas de 5 años y más que han utilizado Internet en los últimos 12 meses, desde cualquier lugar y mediante cualquier dispositivo. | Población de 5 años y más |
| Personas con celular activado (%) | Porcentaje de personas de 5 años y más que poseen un teléfono celular con línea activa. | Población de 5 años y más |
| Personas con teléfono inteligente (%) | Porcentaje de personas de 5 años y más que poseen un teléfono celular tipo smartphone, respecto a la población total de 5 años y más. | Población de 5 años y más |
| Analfabetismo digital (%) | Porcentaje de personas de 15 a 49 años que cumplen simultáneamente tres condiciones: (1) no tienen celular activado, (2) no han utilizado computadora en los últimos 12 meses, y (3) no han utilizado Internet en los últimos 12 meses. | Población de 15 a 49 años |
| Equipamiento tecnológico del hogar (%) | Porcentaje de hogares que cuentan con al menos un dispositivo tecnológico (computadora de escritorio, portátil, tablet). | Total de hogares a nivel nacional |

### 2.2 Dimensiones de desagregación disponibles

| Dimensión | Valores posibles | Importancia analítica |
|-----------|-----------------|----------------------|
| Nacional | Total | Referencia base para comparaciones |
| Área geográfica | Urbana, Rural | **Dimensión crítica.** La brecha urbano/rural es la más marcada en el Ecuador. En 2025: hogares con internet, urbano 76.6% vs rural 58.7% |
| Sexo | Hombre, Mujer | Permite identificar brechas de género en el acceso tecnológico |
| Quintil de ingreso per cápita | Q1 (más pobre) a Q5 (más rico) | **Dimensión central para la tesis.** Demuestra directamente la relación entre ingreso y acceso tecnológico |
| Nivel de instrucción | Ninguno, Educación Básica, Educación Media/Bachillerato, Superior | La educación es tanto un determinante como un resultado del acceso tecnológico |
| Autoidentificación étnica | Indígena, Afroecuatoriano, Montubio, Mestizo | Permite detectar desigualdades estructurales en el acceso basadas en la identidad étnica |

### 2.3 Series históricas (2014-2025)

Las series históricas están disponibles con desagregación por área (Nacional, Urbano, Rural) para los 6 indicadores principales. Cobertura:
- **Datos de la Encuesta Multipropósito:** 2014-2020 (levantamiento en diciembre)
- **Datos de ENEMDU regular:** 2022-2025 (levantamiento en julio)
- **Sin datos:** 2021 (cambio metodológico por COVID-19)

---

## 3. Variables INEC TIC - Microdatos (Bases de Datos)

Estas son las variables disponibles a nivel de registro individual en las bases de datos de la ENEMDU. Permiten análisis estadísticos avanzados, cruces de variables personalizados y modelado predictivo.

### 3.1 Base de Persona (enemdu_persona_tics_YYYY_MM.csv)

**Separador:** punto y coma (`;`) | **Registros típicos:** 12,000-30,000 por año | **Columnas:** 170+

#### Variables de identificación y demografía

| Variable | Tipo | Descripción |
|----------|------|-------------|
| area | Numérica | Área geográfica: 1=Urbana, 2=Rural |
| ciudad | Texto | Código de la ciudad (6 dígitos) |
| conglomerado | Texto | Código del conglomerado muestral |
| p01 | Numérica | Número de orden del miembro en el hogar |
| p02 | Numérica | Sexo: 1=Hombre, 2=Mujer |
| p03 | Numérica | Edad en años cumplidos |
| p04 | Numérica | Relación de parentesco con el jefe del hogar |

#### Variables de uso de TIC (módulo pt)

| Variable | Tipo | Descripción |
|----------|------|-------------|
| pt01a | Numérica | ¿Tiene teléfono celular activado? (1=Sí, 2=No) |
| pt01b | Numérica | ¿El teléfono celular es inteligente (smartphone)? (1=Sí, 2=No) |
| pt1a | Numérica | ¿Ha utilizado computadora en los últimos 12 meses? (1=Sí, 2=No) |
| pt1b01-pt1b06 | Numérica | Lugar de uso de computadora (hogar, trabajo, institución educativa, etc.) |
| pt2a | Numérica | ¿Ha utilizado Internet en los últimos 12 meses? (1=Sí, 2=No) |
| pt2a01 | Numérica | Lugar principal de acceso a Internet |
| pt2b | Numérica | ¿Desde qué dispositivo accede a Internet? |
| pt2c01-pt2c04 | Numérica | Razones de uso de Internet (educación, trabajo, comunicación, etc.) |
| pt3a | Numérica | Frecuencia de uso de Internet |
| pt3b | Numérica | Gasto mensual en Internet (USD) |
| pt4a01-pt4a09 | Numérica | Habilidades digitales específicas |

#### Variables socioeconómicas derivadas

| Variable | Tipo | Descripción |
|----------|------|-------------|
| nnivins | Numérica | Nivel de instrucción (código) |
| ingrl | Numérica | Ingreso laboral mensual (USD) |
| ingpc | Numérica | Ingreso per cápita del hogar (USD) |
| condact | Numérica | Condición de actividad (empleado, desempleado, inactivo) |
| empleo | Numérica | Clasificación de empleo (adecuado, subempleo, etc.) |
| estrato | Numérica | Estrato socioeconómico |
| fexp | Numérica | **Factor de expansión (peso muestral).** Cada registro representa a un número determinado de personas en la población. Para estimaciones poblacionales, cada valor debe multiplicarse por este factor. |

### 3.2 Base de Vivienda/Hogar (enemdu_vivienda_hogar_tics_YYYY_MM.csv)

**Separador:** punto y coma (`;`) | **Registros típicos:** ~8,600 por año | **Columnas:** 68

| Variable | Tipo | Descripción |
|----------|------|-------------|
| area | Numérica | Área geográfica: 1=Urbana, 2=Rural |
| ciudad | Texto | Código de la ciudad |
| vi01 | Numérica | Tipo de vivienda (casa, departamento, cuarto, etc.) |
| vi06 | Numérica | Disponibilidad de servicio de Internet en la vivienda |
| vi07 | Numérica | ¿El hogar tiene computadora de escritorio? (1=Sí, 2=No) |
| vi07a | Numérica | Cantidad de computadoras de escritorio |
| vi07b | Numérica | ¿El hogar tiene computadora portátil? (1=Sí, 2=No) |
| vi08 | Numérica | Sin uso en el análisis; su descripción no se verificó contra el cuestionario. El acceso a internet del hogar está en `vi20` (ver más abajo) |
| vi09 | Numérica | Tipo de conexión a Internet (fija, móvil, ambas) |
| vi10 | Numérica | ¿El hogar tiene teléfono fijo? (1=Sí, 2=No) |
| vi14 | Numérica | Tenencia de la vivienda (3 = se está pagando, 4 = totalmente pagada; el código del modelo de hogar la agrupa como vivienda propia) |
| vi20 | Numérica | ¿El hogar tiene servicio de Internet? (1=Sí, 2=No). Variable objetivo del modelo de hogar |
| vi141-vi144 | Numérica | Detalles de gasto en servicios de telecomunicaciones |
| eqt19a011-eqt19a026 | Numérica | Equipamiento tecnológico detallado del hogar (tipo y cantidad de dispositivos) |
| estrato | Numérica | Estrato socioeconómico del hogar |
| fexp | Numérica | Factor de expansión (peso muestral del hogar) |
| id_vivienda | Texto | Identificador único de la vivienda |
| id_hogar | Texto | Identificador único del hogar |
| periodo | Texto | Período de la encuesta (formato YYYYMM) |

---

## 4. Variables INEC Empleo - Tabulados

### 4.1 Tasas del mercado laboral (serie mensual 2007-2025)

| Indicador | Definición operativa | Fórmula |
|-----------|---------------------|---------|
| Empleo Bruto (%) | Proporción de la población en edad de trabajar que se encuentra ocupada | Ocupados / PET × 100 |
| Empleo Adecuado/Pleno (%) | Personas que trabajan 40+ horas semanales con ingreso >= al salario mínimo, o que trabajan menos pero no desean trabajar más | Empleo adecuado / PEA × 100 |
| Subempleo (%) | Personas que trabajan pero que desean y están disponibles para trabajar más horas o percibir mayores ingresos | Subempleados / PEA × 100 |
| Desempleo (%) | Personas sin empleo que buscaron activamente trabajo en el período de referencia | Desempleados / PEA × 100 |
| Participación Global (%) | Proporción de la población en edad de trabajar que es económicamente activa (empleada o buscando empleo) | PEA / PET × 100 |

**Donde:** PET = Población en Edad de Trabajar (15+ años), PEA = Población Económicamente Activa

### 4.2 Desagregación disponible

Todos los indicadores de empleo están disponibles para:
- **Nacional** (Total)
- **Área:** Urbana, Rural
- **Sexo:** Hombre, Mujer

---

## 5. Variables INEC Pobreza - Tabulados

### 5.1 Indicadores de pobreza por ingresos (serie 2007-2025)

| Indicador | Definición operativa | Línea de referencia |
|-----------|---------------------|---------------------|
| Incidencia de pobreza (%) | Porcentaje de personas cuyo ingreso per cápita familiar es inferior a la línea de pobreza | Línea de pobreza nacional (actualizada mensualmente por el INEC según el IPC) |
| Incidencia de pobreza extrema (%) | Porcentaje de personas cuyo ingreso per cápita familiar es inferior a la línea de pobreza extrema | Línea de pobreza extrema nacional |

### 5.2 Desagregación disponible

- **Nacional** (Total)
- **Área:** Urbana, Rural

**Nota:** La línea de pobreza nacional del INEC es diferente a la del Banco Mundial ($2.15/día PPA). La pobreza nacional del Ecuador en diciembre 2025 fue 21.37%, mientras que la pobreza internacional ($2.15/día) registró un valor diferente.

---

## 6. Archivos de Datos Procesados

| Archivo | Registros | Columnas | Formato | Codificación | Separador |
|---------|-----------|----------|---------|-------------|-----------|
| `data/processed/banco_mundial_indicadores.csv` | 207 | anio, indicador_codigo, indicador_nombre, categoria, valor | CSV | UTF-8 | coma (,) |
| `data/processed/banco_mundial_pivot.csv` | 26 | anio + 9 columnas de indicadores | CSV | UTF-8 | coma (,) |
| `data/processed/inec_tic_series.csv` | 198 | indicador, anio, area, valor, fuente | CSV | UTF-8 | coma (,) |
| `data/processed/inec_tic_porcentajes_2025.csv` | 432 | periodo, indicador, categoria_tipo, categoria_valor, valor | CSV | UTF-8 | coma (,) |
| `data/processed/inec_empleo_tasas.csv` | 6,999 | anio, mes, periodo, indicador, desagregacion, valor | CSV | UTF-8 | coma (,) |
| `data/processed/inec_pobreza.csv` | 214 | anio, mes, tipo, area, indicador, valor | CSV | UTF-8 | coma (,) |
| `data/processed/inec_tic_provincias.csv` | 144 | anio, provincia_codigo, provincia, area, indicador, valor, n_muestra, peso_total | CSV | UTF-8 | coma (,) |

**Todos los archivos procesados** utilizan codificación UTF-8, coma como separador de campos, y punto como separador decimal. Los valores nulos fueron eliminados durante el proceso de limpieza.

### 6.1 Acceso a internet en el hogar por provincia (`inec_tic_provincias.csv`)

Dataset de desagregación territorial generado por el script
`data/scripts/build_provincias_tic.py`. Re-agrega los microdatos
**ENEMDU-TIC 2022–2025** aplicando el factor de expansión (`fexp`) para
estimar el porcentaje de hogares con acceso a internet en cada una de las
24 provincias del Ecuador, desagregado en Total / Urbana / Rural.

| Aspecto | Detalle |
|---|---|
| Variable de origen | `vi20` del módulo de vivienda/hogar (1 = el hogar tiene acceso a internet) |
| Identificación de provincia | Primeros 2 dígitos del código `ciudad` (6 dígitos: provincia + cantón + parroquia), rellenado a 6 dígitos para conservar el cero inicial de las provincias 01–09 |
| Ponderación | Factor de expansión `fexp` (muestra probabilística de hogares) |
| Años | 2022, 2023, 2024, 2025 (estructura ENEMDU-TIC homogénea) |

**Validación:** la reconstrucción del valor nacional a partir de los
microdatos coincide con las cifras oficiales del INEC (diferencia < 0,1 pp):
60,4 % (2022), 62,2 % (2023), 66,0 % (2024) y 71,3 % (2025). El log de
validación queda en `data/logs/provincias_tic_cobertura.json`.

> **Nota:** el agregado genérico previo (`inec_tic_micro_agregados.csv`,
> dimensión `provincia`) no debe usarse para cifras provinciales: derivaba la
> provincia de los primeros 2 dígitos sin corregir el cero inicial (mezclando
> provincias) y calculaba la proporción sobre una variable que no correspondía
> al acceso a internet del hogar. `inec_tic_provincias.csv` lo reemplaza para
> este indicador.

---

## 7. Notas Técnicas sobre los Datos

1. **Factor de expansión (`fexp`):** Las bases de datos de microdatos del INEC son muestras probabilísticas. Para obtener estimaciones poblacionales, cada registro debe multiplicarse por su factor de expansión. Los tabulados oficiales ya incorporan este factor.

2. **Separador CSV original del INEC:** Los archivos CSV crudos del INEC utilizan punto y coma (`;`) como separador de campos y coma (`,`) como separador decimal (formato europeo/español). Los archivos procesados fueron convertidos al formato estándar internacional.

3. **Codificación original:** Los archivos del INEC utilizan codificación `latin-1` o `cp1252`. Los archivos procesados fueron convertidos a `UTF-8`.

4. **Valores faltantes:** El Banco Mundial codifica años sin datos como `null`. El INEC utiliza espacios en blanco (` `) o guiones (`-`). Todos los valores faltantes fueron eliminados en los archivos procesados.

5. **Período de referencia del módulo TIC:** Las preguntas sobre uso de Internet y computadora se refieren a "los últimos 12 meses". La tenencia de celular se refiere al momento de la entrevista.
