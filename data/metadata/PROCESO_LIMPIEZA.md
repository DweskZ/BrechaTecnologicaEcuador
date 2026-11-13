# Proceso de Limpieza y Transformación de Datos

## 1. Objetivo de esta fase

Transformar los datos crudos descargados en archivos limpios, normalizados y listos para el análisis. Esta fase responde a la pregunta: **¿Qué se hizo con los datos crudos para que sean utilizables?**

---

## 2. Problemas encontrados en los datos crudos

La exploración de los datos descargados (ejecutada con `data/scripts/explore_data.py`) reveló los siguientes problemas que debían resolverse antes de poder analizar los datos:

### 2.1 Problemas del Banco Mundial

| Problema | Detalle | Solución aplicada |
|----------|---------|-------------------|
| Valores nulos | 27 de 234 registros sin valor (años en que el indicador no fue medido) | Se eliminaron los registros nulos. El dataset limpio tiene 207 registros con 0 nulos |
| Precisión excesiva | Valores con hasta 15 decimales (ej: 77.172731234...) | Se redondearon a 4 decimales |
| Orden inconsistente | Datos devueltos por la API en orden descendente por año | Se reordenaron por indicador y año ascendente |

### 2.2 Problemas de los datos INEC TIC

| Problema | Detalle | Solución aplicada |
|----------|---------|-------------------|
| Separador de campos | Los CSV del INEC usan punto y coma (`;`), no coma | Se leyeron con `sep=";"` y se exportaron con coma estándar |
| Separador decimal | Los tabulados usan coma como decimal (formato español: `59,3`) | Se convirtieron a punto decimal (`59.3`) |
| Formato de tabulados | Los tabulados tienen headers en las primeras 2-3 filas en lugar de una fila de encabezado estándar. Las columnas se llaman "Unnamed: 0", "Unnamed: 1", etc. | Se implementó un parser personalizado que lee fila por fila, identifica las filas de datos (las que empiezan con "ENEMDU") y mapea cada columna a su categoría correspondiente |
| Codificación de caracteres | Algunos archivos usan `latin-1` o `cp1252` en lugar de UTF-8 (caracteres como ñ, ó, á se muestran corruptos) | Se intentan múltiples codificaciones (`utf-8`, `latin-1`, `cp1252`, `utf-8-sig`) hasta encontrar la correcta |
| Año 2021 ausente | No hay datos TIC para 2021 por cambios metodológicos del INEC | Se documenta el vacío. Las series saltan de 2020 a 2022 |
| Bases de microdatos como una sola columna | Los CSV de BDD del INEC a veces se leen como una sola columna porque Pandas no detecta el separador `;` | Se fuerza el separador al momento de lectura |

### 2.3 Problemas de los datos de empleo

| Problema | Detalle | Solución aplicada |
|----------|---------|-------------------|
| Formato de período | Los períodos están en formato texto `dic-25`, `ene-07`, etc. | Se parsearon a año numérico y mes numérico para facilitar ordenamiento y filtrado |
| Años de dos dígitos | Los años aparecen como `07`, `25` en lugar de `2007`, `2025` | Se convirtieron sumando 2000 |
| Headers no estándar | Misma situación que los tabulados TIC | Mismo enfoque: parser fila por fila |

### 2.4 Problemas de los datos de pobreza

| Problema | Detalle | Solución aplicada |
|----------|---------|-------------------|
| Formato Excel complejo | Cada área geográfica (Nacional, Urbana, Rural) está en una hoja separada del Excel. Las filas vacías al inicio (filas 0-7) preceden a los datos reales | Se implementó un parser por hoja que salta las filas vacías y extrae los datos a partir de la fila 8 |
| Mes implícito | El mes (Junio, Diciembre) solo aparece una vez y aplica a las filas siguientes hasta que cambie | Se implementó una variable de estado `current_mes` que se actualiza cuando encuentra un nuevo mes |
| Anotaciones en los años | Algunos años tienen notas como `(2)`, `(3)`, `*` junto al número | Se limpian removiendo estos caracteres antes de convertir a número |
| Datos marcados como no disponibles | Algunos valores aparecen como `-` en lugar de un número | Se ignoran esas filas |

---

## 3. Scripts de limpieza ejecutados

### 3.1 Limpieza general (`data/scripts/clean_all.py`)

Este script procesa las 4 fuentes principales en un solo paso:

1. **Banco Mundial:** Elimina nulos, redondea, ordena, genera versión pivoteada.
2. **INEC TIC Series:** Parsea el CSV de series históricas fila por fila, extrae indicador-año-área-valor.
3. **INEC TIC Porcentajes:** Parsea el CSV de porcentajes con las 18 categorías de desagregación.
4. **INEC Empleo:** Parsea el CSV de tasas laborales, convierte períodos a año/mes numérico.

### 3.2 Limpieza de pobreza (`data/scripts/clean_pobreza_v2.py`)

Script específico para el Excel de pobreza, que requirió un tratamiento diferente por su formato complejo con múltiples hojas y meses implícitos.

---

## 4. Transformaciones aplicadas

### 4.1 Normalización de formato

Todos los archivos de salida siguen un formato estandarizado:

| Aspecto | Datos crudos (INEC) | Datos procesados |
|---------|---------------------|-----------------|
| Codificación | `latin-1` / `cp1252` | `UTF-8` |
| Separador de campos | Punto y coma (`;`) | Coma (`,`) |
| Separador decimal | Coma (`,`) | Punto (`.`) |
| Valores nulos | Espacios, guiones, celdas vacías | Eliminados |
| Estructura | Headers en múltiples filas, columnas sin nombre | Una fila de header con nombres descriptivos |

### 4.2 Reestructuración a formato largo (tidy data)

Los tabulados del INEC están en formato ancho (una columna por cada categoría). Se reestructuraron a formato largo siguiendo los principios de *tidy data* (Wickham, 2014), donde:
- Cada fila es una observación.
- Cada columna es una variable.
- Cada celda es un valor.

**Ejemplo de la transformación:**

Formato original (ancho):
```
Encuesta | Periodo | Indicador              | Total | Urbana | Rural
ENEMDU   | jul-25  | Hogares con internet   | 71,3  | 76,6   | 58,7
```

Formato procesado (largo):
```
indicador,anio,area,valor,fuente
Hogares con acceso a internet (%),2025,Total,71.3,INEC-ENEMDU-TIC
Hogares con acceso a internet (%),2025,Urbana,76.6,INEC-ENEMDU-TIC
Hogares con acceso a internet (%),2025,Rural,58.7,INEC-ENEMDU-TIC
```

Esta reestructuración facilita el filtrado, agrupamiento y visualización en el sistema de analítica.

---

## 5. Validación de los datos procesados

Después de la limpieza, se verificó la calidad de los datos con `data/scripts/final_summary.py`:

| Archivo | Registros | Nulos | Indicadores | Rango temporal | Validación |
|---------|-----------|-------|-------------|----------------|------------|
| `banco_mundial_indicadores.csv` | 207 | 0 | 9 | 2000-2025 | Los valores del PIB y uso de internet coinciden con los publicados en data.worldbank.org |
| `inec_tic_series.csv` | 198 | 0 | 6 | 2014-2025 | El valor de hogares con internet 2025 (71.3%) coincide con la publicación oficial del INEC |
| `inec_tic_porcentajes_2025.csv` | 432 | 0 | 6 | jul-2025 | Los porcentajes por quintil y área coinciden con los tabulados oficiales |
| `inec_empleo_tasas.csv` | 7,349 | 0 | 14 | 2007-2026 | La tasa de desempleo dic-2025 (2.6%) coincide con el boletín oficial del INEC |
| `inec_pobreza.csv` | 214 | 0 | 1 | 2007-2025 | La pobreza nacional dic-2025 (21.37%) coincide con la publicación oficial |

**Total: 8,400 registros limpios y validados, 0 valores nulos.** (Conteos de filas verificados contra `data/processed/` el 13 de noviembre de 2026; la columna de nulos proviene de la verificación original.)

---

## 6. Referencia metodológica

> Wickham, H. (2014). Tidy Data. *Journal of Statistical Software*, 59(10), 1-23. https://doi.org/10.18637/jss.v059.i10
---

## 7. Actualizacion de limpieza y capa de microdatos (22 de junio de 2026)

El pipeline fue ampliado para separar dos niveles de datos:

1. **Tabulados oficiales canonicos:** continuan siendo la fuente principal para indicadores nacionales del dashboard.
2. **Agregados desde microdatos:** nueva capa suplementaria para analisis por area, provincia, sexo y edad.

### 7.1 Scripts nuevos o actualizados

| Script | Funcion |
|--------|---------|
| `data/scripts/clean_all.py` | Regenera Banco Mundial, TIC, empleo y pobreza usando la publicacion mas reciente disponible cuando corresponde. |
| `data/scripts/build_microdata_aggregates.py` | Lee microdatos INEC, detecta variables comunes, calcula agregados ponderados y genera inventario. |
| `data/scripts/validate_data_completeness.py` | Valida fuentes oficiales y la nueva capa de microdatos. |
| `data/scripts/extract_zips.py` | Extrae ZIPs con salida tolerante a caracteres especiales y genera log de extraccion. |

### 7.2 Salidas actualizadas

| Archivo | Registros | Rango temporal | Descripcion |
|---------|-----------|----------------|-------------|
| `banco_mundial_indicadores.csv` | 207 | 2000-2025 | 9 indicadores macro para Ecuador, sin nulos. |
| `inec_empleo_tasas.csv` | 7,349 | 2007-2026 | 14 indicadores laborales hasta mayo 2026. |
| `inec_pobreza.csv` | 214 | 2007-2025 | Pobreza y pobreza extrema por area. |
| `inventario_microdatos.csv` | 26 | 2018-2026 | Inventario de bases persona/hogar usadas para microagregados. |
| `inec_tic_micro_agregados.csv` | 12,630 | 2018-2025 | Agregados TIC ponderados desde microdatos. |
| `inec_empleo_micro_agregados.csv` | 12,767 | 2023-2026 | Distribuciones laborales ponderadas desde microdatos. |

### 7.3 Criterio metodologico

Los agregados de microdatos no reemplazan automaticamente a los tabulados oficiales. Se publican como capa analitica adicional porque permiten cortes mas profundos, pero los tabulados siguen siendo la referencia para cifras nacionales ya publicadas por el INEC.
