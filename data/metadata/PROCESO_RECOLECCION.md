# Proceso de Recolección de Datos

## 1. Objetivo de esta fase

Obtener, organizar y verificar los datos necesarios para el sistema de analítica de brecha digital. Esta fase responde a la pregunta: **¿De dónde provienen los datos y cómo se obtuvieron?**

---

## 2. Estrategia de recolección

La recolección se diseñó en dos niveles complementarios:

- **Nivel macro (Banco Mundial):** Indicadores estandarizados a nivel país para contextualizar el desarrollo económico y tecnológico del Ecuador en el período 2000-2025. Se obtuvieron de forma automatizada mediante la API REST pública del Banco Mundial.
- **Nivel micro (INEC):** Datos de encuestas nacionales de hogares con desagregación por provincia, área, sexo, ingreso, educación y etnia. Se obtuvieron mediante rastreo automatizado del portal web del INEC y descarga directa de archivos.

### ¿Por qué automatizar la recolección?

En un trabajo académico, la reproducibilidad es un requisito fundamental. Si los datos se descargan manualmente, no hay forma de verificar que otro investigador obtuvo exactamente los mismos archivos. Por ello, se crearon scripts de Python que:

1. Documentan la URL exacta de cada archivo descargado.
2. Registran la fecha y hora de la descarga.
3. Calculan un hash MD5 de cada archivo para verificar su integridad.
4. Generan logs en formato JSON que sirven como evidencia del proceso.

---

## 3. Ejecución de la recolección

### 3.1 Banco Mundial (9 indicadores)

**Script:** `data/scripts/download_banco_mundial.py`

**Proceso:**
1. Se definieron 9 indicadores del World Development Indicators relevantes para el estudio (ver `FUENTES.md` sección 4.3).
2. El script consulta la API v2 del Banco Mundial para cada indicador, solicitando datos de Ecuador (código ECU) en el rango 2000-2025.
3. La API devuelve datos en formato JSON, que se guardan tanto en formato original (.json) como en CSV normalizado.
4. Se genera un CSV consolidado con todos los indicadores en formato largo (una fila por indicador-año).

**Resultado:**
- 9 de 9 indicadores descargados exitosamente.
- 234 registros totales, de los cuales 207 tienen valor (27 son años sin datos).
- Archivos guardados en `data/raw/banco_mundial/`.

**Incidencias:**
- 2 indicadores (SI.POV.DDAY y SE.ADT.LITR.ZS) fallaron en el primer intento por timeout de la API. Se reintentaron con un timeout mayor (60 segundos) y se obtuvieron correctamente.

### 3.2 INEC - Módulo TIC (8 años, 17 archivos)

**Script:** `data/scripts/download_inec_tic.py`

**Proceso:**
1. El INEC no dispone de una API pública. Los archivos se descargan desde el portal web como enlaces directos a archivos ZIP, XLSX y CSV.
2. El script rastrea automáticamente las páginas web del INEC correspondientes a cada año (2017-2025), extrae los enlaces a archivos descargables, y descarga aquellos que son CSV o Excel.
3. Los archivos descargados se organizan en subcarpetas por año.

**Resultado:**
- 8 de 9 años con datos descargados (2021 no tiene datos publicados por cambios metodológicos).
- 17 archivos descargados: bases de datos de microdatos (CSV), tabulados en CSV y tabulados en Excel.
- Archivos guardados en `data/raw/inec_tic/{AÑO}/`.

**Incidencias:**
- El año 2021 no tiene datos TIC publicados por el INEC debido a los cambios metodológicos implementados durante la pandemia COVID-19.
- Un archivo ZIP de tabulados de 2024 no se pudo extraer por caracteres especiales en el nombre del archivo interno. Se cuenta con el Excel equivalente.

### 3.3 INEC - Datos socioeconómicos (10 archivos)

**Script:** `data/scripts/download_inec_socio_v2.py`

**Proceso:**
1. Se identificaron las URLs de descarga rastreando las páginas de empleo y pobreza del INEC.
2. Se descargaron tabulados de empleo (diciembre 2025 y febrero 2026), tabulados de pobreza (diciembre 2025), bases de datos ENEMDU y diccionarios de variables.

**Resultado:**
- 10 de 10 archivos descargados exitosamente.
- Incluyen tabulados en Excel y CSV, bases de datos en CSV, y diccionarios de variables.
- Archivos guardados en `data/raw/inec_socioeconomico/`.

---

## 4. Extracción de archivos comprimidos

**Script:** `data/scripts/extract_zips.py`

Todos los archivos ZIP descargados fueron descomprimidos automáticamente en subcarpetas junto a su archivo ZIP original. Se extrajeron 384 archivos individuales con 1 error menor (el ZIP de tabulados TIC 2024 con caracteres especiales).

---

## 5. Inventario de datos recolectados

| Fuente | Archivos descargados | Archivos extraídos | Período | Estado |
|--------|---------------------|-------------------|---------|--------|
| Banco Mundial API | 19 (9 JSON + 9 CSV + 1 consolidado) | N/A | 2000-2025 | Completo |
| INEC TIC | 17 archivos (ZIP, XLSX) | ~100 archivos | 2017-2025 | Completo (excepto 2021) |
| INEC Socioeconómico | 10 archivos (ZIP, XLSX) | ~280 archivos | 2007-2026 | Completo |
| **Total** | **46 archivos** | **~384 archivos** | **2000-2026** | |

---

## 6. Logs de trazabilidad

Cada proceso de descarga generó un archivo de log en `data/logs/`:

| Log | Contenido |
|-----|-----------|
| `descarga_banco_mundial.json` | Fecha, URL, código de indicador, registros obtenidos, registros nulos, hash MD5 de cada archivo |
| `descarga_inec_tic.json` | Fecha, página rastreada, enlaces encontrados, archivos descargados, tamaño, hash MD5 |
| `descarga_inec_socioeconomico.json` | Fecha, URL, categoría, archivo descargado, tamaño, hash MD5 |

Estos logs permiten que cualquier investigador reproduzca exactamente el mismo proceso de recolección y verifique la integridad de los datos.
---

## 7. Actualizacion de recoleccion y microdatos (22 de junio de 2026)

Se amplio el proceso para que `data/scripts/download_inec_socio_v2.py` no dependa solo de URLs fijas. El script rastrea la pagina vigente de estadisticas laborales del INEC y descarga el paquete mas reciente detectado.

**Resultado actualizado:**
- Empleo vigente detectado: mayo 2026 (`202605`).
- Nueva carpeta cruda: `data/raw/inec_socioeconomico/empleo_202605/`.
- Archivos descargados para mayo 2026: tabulado Excel, base ENEMDU CSV, diccionario de variables, guia de usuario y boletin PDF.
- Extraccion ZIP actualizada: 439 archivos extraidos, 0 errores, registrado en `data/logs/extraccion_zips.json`.

Adicionalmente, se agrego una capa de microdatos con `data/scripts/build_microdata_aggregates.py`. Esta capa inventaria las bases de persona y hogar disponibles y genera agregados ponderados por area, provincia, sexo y grupos de edad cuando las variables existen. Los resultados quedan documentados en `data/logs/microdatos_cobertura.json`.
