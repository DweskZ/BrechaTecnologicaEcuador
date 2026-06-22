# Microdatos INEC Design

## Objetivo

Aprovechar los microdatos descargados del INEC sin reemplazar ciegamente los tabulados oficiales. El pipeline debe crear una capa analitica adicional con agregados desde microdatos, validar su cobertura y documentar diferencias frente a tabulados.

## Alcance

- Crear inventario de microdatos TIC y ENEMDU socioeconomica: archivo, filas, columnas, periodo detectado, variables candidatas y factor de expansion.
- Generar agregados desde microdatos para TIC por anio/periodo, provincia, area, sexo y grupos de edad cuando las columnas existan.
- Generar agregados desde microdatos de empleo por periodo, provincia, area, sexo y grupos de edad cuando las columnas existan.
- Mantener los CSV oficiales procesados como fuente principal para indicadores nacionales.
- Agregar logs JSON de cobertura y advertencias para columnas faltantes o variables no detectadas.

## Arquitectura

Se agregara un script nuevo `data/scripts/build_microdata_aggregates.py` con funciones pequenas: deteccion de archivos, normalizacion de columnas, deteccion de factores, agregacion ponderada y escritura de reportes. `clean_all.py` seguira generando tabulados oficiales; la nueva capa se ejecutara despues y producira CSVs adicionales en `data/processed`.

## Salidas

- `data/processed/inventario_microdatos.csv`
- `data/processed/inec_tic_micro_agregados.csv`
- `data/processed/inec_empleo_micro_agregados.csv`
- `data/logs/microdatos_cobertura.json`

## Validacion

La validacion minima exige que los archivos se generen, tengan filas, no tengan valores infinitos, registren variables usadas y reporten advertencias cuando un archivo no pueda agregarse. Las pruebas de backend deben seguir pasando porque no se cambia el repositorio de datos usado por la app.
