# Metodología del módulo de aprendizaje automático

Este documento describe el componente de aprendizaje automático (ML) del sistema:
el modelo predictivo del acceso a internet a nivel de hogar, la evolución anual de
sus determinantes y la tipología territorial por clustering. Es la fuente de verdad
del §3.6.3 (metodología) y de las secciones §4.5 y §4.6 (resultados) de la tesis.

Implementación: `backend/use_cases/ml_service.py` (scikit-learn).
Construcción del dataset: `data/scripts/build_ml_dataset.py`.
Endpoints: `GET /api/ml/modelo-acceso`, `GET /api/ml/evolucion-determinantes`,
`GET /api/ml/clustering-provincias`.

---

## 1. Dataset de entrenamiento (`data/processed/ml_hogares_tic.csv`)

- **Fuente:** microdatos públicos y anonimizados del módulo TIC de la ENEMDU
  (INEC), olas de julio de 2022, 2023, 2024 y 2025 (`data/raw/inec_tic/`).
- **Unidad:** el hogar. La base de hogares se une con la de personas mediante una
  clave compuesta `ciudad-conglomerado-panelm-vivienda-hogar`, robusta a los
  problemas de formato del identificador `id_hogar` (notación científica en la ola
  2023). De la base de personas se derivan la composición del hogar y las
  características del jefe de hogar (`p04 == 1`).
- **Tamaño:** 34 766 hogares con información completa (2022: 8 855; 2023: 8 525;
  2024: 8 860; 2025: 8 526), más del 99 % de cada muestra anual.
- **Variable objetivo:** `tiene_internet` = 1 si `vi20 == 1` (el hogar tiene
  servicio de internet), 0 en caso contrario.
- **Ponderación:** todas las fases (entrenamiento, evaluación y agregados
  descriptivos) usan el factor de expansión `fexp` del INEC como `sample_weight`.
- **Validación de la construcción:** la agregación ponderada del dataset reproduce
  las cifras oficiales del INEC (p. ej., 71,4 % de hogares con internet en 2025
  frente al 71,3 % del tabulado oficial).

### Predictores (exclusivamente socioeconómicos)

| Bloque | Variables |
|---|---|
| Territorio | Área (urbana/rural), provincia (dummies, control) |
| Vivienda | Tenencia propia (`vi14` ∈ {3, 4}) |
| Composición del hogar | Nº de miembros, nº de menores de 18 años, algún miembro asiste a clases |
| Jefe de hogar | Sexo, edad, nivel de instrucción (ninguna/básica/media/superior), ocupación, afiliación a seguridad social |
| Ingreso | Ingreso per cápita del hogar (log) |

**Exclusión deliberada (anti-fuga):** el equipamiento tecnológico del hogar
(computadora, smartphone, TV inteligente, etc.) NO se usa como predictor, porque
forma parte del mismo constructo que la variable objetivo (acceso a recursos
tecnológicos) y habría inflado artificialmente el desempeño.

## 2. Modelos de clasificación supervisada (§4.5)

| Aspecto | Decisión |
|---|---|
| Modelos | Regresión logística (`max_iter=2000`) y Random Forest (`n_estimators=300`, `min_samples_leaf=5`) |
| Partición | 75 % entrenamiento / 25 % prueba, estratificada por la variable objetivo |
| Reproducibilidad | `random_state = 42` en partición y modelos |
| Escalado | Estandarización (media 0, desviación 1) de los predictores numéricos solo para la logística; el bosque usa los valores originales |
| Ponderación | `fexp` como `sample_weight` en ajuste y métricas |
| Métricas (sobre prueba) | AUC-ROC, exactitud, precisión, sensibilidad, F1, matriz de confusión |
| Interpretación | Coeficientes estandarizados y odds ratios (logística); importancias por reducción media de impureza (bosque) |

Resultados de referencia (ola 2025, partición de prueba de 2 132 hogares):
AUC 0,795 (logística) y 0,798 (bosque); exactitud ponderada 78,8 % y 78,5 %.

**Racionalidad del diseño dual:** la logística aporta interpretabilidad (dirección
y magnitud de cada efecto); el bosque, capacidad no lineal. Que ambos rindan
prácticamente igual indica que la relación socioeconómica-acceso es esencialmente
aditiva y monótona.

## 3. Evolución de los determinantes 2022–2025

La regresión logística se reentrena de forma independiente por ola anual con la
misma especificación y partición. Se reporta, por año, el AUC y los coeficientes
estandarizados de las variables principales. Hallazgos: el AUC cae de 0,834 (2022)
a 0,795 (2025) —el acceso se "des-elitiza" al masificarse— mientras la jerarquía de
los determinantes (tamaño del hogar, menores de 18, ingreso per cápita) se mantiene
estable en signo y orden de magnitud.

## 4. Tipología territorial por K-means (§4.6)

- **Unidades:** las 24 provincias (se excluyen las zonas no delimitadas).
- **Rasgos (estandarizados):** acceso total a internet del hogar (2025), acceso en
  el área rural, brecha interna urbano-rural (pp) y variación del acceso total
  2022–2025 (pp). Fuente: `data/processed/inec_tic_provincias.csv`.
- **Algoritmo:** K-means con inicialización k-means++, `n_init=10`,
  `random_state=42`.
- **Selección de k:** se maximiza el coeficiente de silueta en k = 2–5; óptimo
  k = 3 (silueta = 0,35).
- **Perfiles resultantes (2025):** conectividad alta (10 provincias), conectividad
  media con rezago rural (13) y rezago crítico (Pastaza, con variación negativa).

## 5. Limitaciones

- Corte transversal repetido: no sigue a los mismos hogares (no es panel); los
  coeficientes describen asociaciones, no efectos causales.
- Desbalance de clases (71,4 % con acceso en 2025): mayor sensibilidad que
  especificidad; los modelos aciertan más al identificar hogares conectados.
- El clustering agrupa solo 24 unidades con silueta moderada (0,35): es un
  instrumento descriptivo de focalización, no una clasificación definitiva.

## 6. Reproducibilidad

```bash
python data/scripts/build_ml_dataset.py     # reconstruye ml_hogares_tic.csv
pytest backend/tests/test_ml_service.py     # valida el servicio (métricas, contratos)
```

Toda la aleatoriedad está fijada (`random_state = 42`); las cifras citadas en la
tesis son reproducibles ejecutando los endpoints del backend.
