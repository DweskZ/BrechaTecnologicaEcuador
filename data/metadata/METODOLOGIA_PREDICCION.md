# Metodología del módulo de proyecciones (Fase 3: Futuro)

Este documento describe la metodología estadística utilizada por
`ForecastService` (`backend/use_cases/forecast_service.py`) para responder
a la dimensión **futuro** del análisis: ¿cómo evolucionarán los indicadores
tecnológicos y socioeconómicos del Ecuador si las tendencias actuales
continúan, y cuándo podría cerrarse la brecha digital urbano-rural?

## 1. Series disponibles

El catálogo (`GET /api/prediccion/catalogo`) ofrece 19 series proyectables,
agrupadas en tres fuentes:

| Fuente | N.º de series | Ejemplos | Cobertura temporal |
|--------|--------------|----------|---------------------|
| INEC-ENEMDU-TIC | 6 | Hogares con acceso a Internet, personas con smartphone, analfabetismo digital | 2014-2025 (11 observaciones, **sin dato en 2021**) |
| Banco Mundial | 9 | Uso de internet, PIB per cápita, suscripciones móviles, banda ancha, pobreza, desempleo, alfabetización, gasto en educación, población urbana | 2000-2025 (hasta 26 observaciones, con rezago de 1-2 años en los datos más recientes) |
| INEC-ENEMDU-Pobreza | 4 | Pobreza nacional/urbana/rural, pobreza extrema nacional | 2007-2025 (19 observaciones) |

Todas las series son anuales. Una serie requiere **al menos 4 observaciones**
para proyectarse; si no las tiene, `proyectar()` devuelve un error explícito.

## 2. Métodos de proyección

Para cada serie se calculan proyecciones con regresión lineal, Holt, ARIMA y una media móvil usada como referencia ingenua:

### 2.1 Regresión lineal simple (OLS) con intervalos de predicción

Se ajusta `valor = intercepto + pendiente · año` mediante mínimos cuadrados
(`scipy.stats.linregress`). Para cada año proyectado se calcula además el
**intervalo de predicción** al 80% y al 95% con la fórmula clásica de
Draper & Smith:

```
se_pred = s · sqrt(1 + 1/n + (x₀ - x̄)² / Sxx)
IC = ŷ₀ ± t_(gl, α/2) · se_pred
```

donde `s` es el error estándar residual, `n` el número de observaciones,
`x̄` la media de los años y `Sxx` la suma de cuadrados de los años respecto
a su media. Los valores se truncan en 0 (no se proyectan porcentajes o
montos negativos).

**Por qué este método:** es el modelo más simple e interpretable —su
pendiente anual es directamente la "velocidad de cambio" del indicador— y
es la base natural para cuantificar incertidumbre mediante intervalos de
predicción, que alimentan los escenarios optimista/pesimista (sección 4).

### 2.2 Suavizado exponencial doble de Holt

Se ajusta un modelo de Holt (`statsmodels.tsa.holtwinters.Holt`, con
`initialization_method="estimated"` y parámetros optimizados por máxima
verosimilitud) y se proyecta con `forecast(horizonte)`.

**Por qué este método:** a diferencia de la regresión lineal, Holt da más
peso a las observaciones recientes y puede capturar cambios de tendencia
(aceleración o desaceleración) que una recta global no refleja —relevante
para indicadores TIC, cuya adopción suele crecer de forma no lineal
(curva en S). Es apropiado para series cortas con tendencia y sin
estacionalidad marcada, como las de este proyecto (datos anuales).

## 3. Validación: backtesting

Cada serie se valida con **backtesting de origen creciente**. Se toman hasta cinco puntos de corte cronológicos repartidos en el tramo final; en cada corte se entrena solo con los datos anteriores y se predicen los dos años siguientes. Se agregan los errores de todas las predicciones para calcular:

- **MAE** (error absoluto medio): `mean(|real - predicho|)`
- **MAPE** (error porcentual absoluto medio): `mean(|real - predicho| / real) · 100`

También se reportan RMSE, sMAPE, número de cortes válidos y horizonte evaluado. El **método recomendado** (`validacion.metodo_recomendado`) es el que obtiene menor MAPE agregado. Cada método exige un mínimo de entrenamiento: 3 observaciones para OLS, 4 para Holt y 5 para ARIMA; la media móvil requiere al menos tres.

Este resultado se expone íntegramente en la respuesta de
`GET /api/prediccion/{serie_id}` (campo `validacion`) y se muestra en el
panel de metodología de la página **Proyecciones** del frontend, de modo
que el usuario pueda evaluar la confiabilidad de cada proyección.

## 4. Escenarios: tendencial, optimista y pesimista

A partir de la proyección recomendada se construyen tres escenarios por
año proyectado:

- **Tendencial:** el valor central de la proyección recomendada (Holt si
  fue el método elegido; en caso contrario, la regresión lineal).
- **Optimista:** el límite superior del intervalo de predicción al 80% de
  la regresión lineal.
- **Pesimista:** el límite inferior del intervalo de predicción al 80% de
  la regresión lineal.

Estos tres escenarios se visualizan en la página **Proyecciones** como una
banda de confianza (área sombreada) alrededor de la línea de tendencia.

## 5. Horizonte de proyección

El horizonte (`horizonte`, en años) se acota entre **1 y 15 años**
(`max(1, min(horizonte, 15))`). El límite superior responde a que, con
series de 11-26 observaciones anuales, proyectar más de 15 años hacia
adelante excede ampliamente el rango de datos observado y los intervalos
de predicción se vuelven extremadamente anchos, perdiendo valor
interpretativo.

## 6. Cierre de la brecha urbano-rural

`cierre_brecha(indicador)` (endpoint `GET /api/prediccion/cierre-brecha`)
toma, para cada indicador TIC con datos de área Urbana y Rural, la serie
histórica de la brecha (`urbana − rural`, en puntos porcentuales) y ajusta
una regresión lineal sobre el tiempo:

- Si la pendiente es **negativa** (la brecha decrece), se calcula el año en
  que la recta cruzaría 0 (`año_estimado_cierre = -intercepto / pendiente`),
  siempre que ese año sea posterior al último año observado.
- Si la pendiente es **positiva**, la brecha se clasifica como "se está
  ampliando" y no se calcula año de cierre.
- En ambos casos se proyecta la brecha al año 2030 (truncada en 0 si la
  tendencia es decreciente), y se reporta el R² y el p-value de la
  regresión para indicar si la tendencia es estadísticamente significativa
  (`significativo = p_value < 0.05`).

Se requieren al menos 4 años con datos simultáneos de área Urbana y Rural
para calcular esta proyección.

## 7. Modelo explicativo: regresión múltiple

`regresion_multiple()` (endpoint `GET /api/analisis/regresion-multiple`)
ajusta un modelo OLS:

```
Uso de Internet (% población) = β₀ + β₁·PIB per cápita
                                    + β₂·Pobreza (< $2.15/día)
                                    + β₃·Gasto público en educación (% PIB)
```

usando los años en que las cuatro series del Banco Mundial tienen datos
simultáneamente (`dropna()` sobre las 4 columnas). Para cada coeficiente se
reporta su valor, su p-value y si es estadísticamente significativo
(`p_value < 0.05`), junto con una interpretación textual generada
automáticamente. Este modelo busca **explicar** (no proyectar en el
tiempo) qué tan asociados están los factores socioeconómicos con el acceso
a internet, complementando la matriz de correlaciones de la Fase 2.

## 8. Supuestos y limitaciones

- **Series cortas:** entre 4 y 26 observaciones anuales. Con tan pocos
  puntos, el R² y el p-value de las regresiones pueden ser inestables y
  sensibles a valores atípicos puntuales; deben interpretarse como
  indicativos de una tendencia, no como certezas estadísticas fuertes.

- **Extrapolación lineal/Holt:** ambos métodos asumen que la tendencia
  histórica observada continuará sin cambios estructurales. No incorporan
  información externa (políticas públicas, choques económicos,
  penetración de nueva infraestructura, etc.) que podrían acelerar o
  frenar la adopción tecnológica.

- **Discontinuidad metodológica de 2021 (COVID-19):** las series TIC del
  INEC (ENEMDU) no tienen observación para el año 2021, debido a la
  suspensión/ajuste de la encuesta presencial durante la pandemia. Esto
  introduce un salto en el espaciamiento temporal de los datos (2020 →
  2022) que los modelos tratan como un año más, sin ponderar el hecho de
  que representa un periodo de disrupción social y económica con efectos
  potencialmente atípicos sobre el acceso a tecnología (por ejemplo, una
  posible aceleración temporal de la adopción de internet por la
  educación/trabajo remoto).

- **Rezago en datos del Banco Mundial:** los indicadores macroeconómicos
  globales suelen publicarse con 1-2 años de rezago, por lo que el "año
  actual" de cada serie del Banco Mundial puede no coincidir con el año
  más reciente de las series del INEC.

- **Intervalos de predicción amplios en horizontes largos:** al acercarse
  al límite de 15 años, los intervalos de predicción al 95% pueden volverse
  muy anchos (incluso truncados en 0), reflejando la creciente
  incertidumbre de proyectar lejos del rango de datos observado —esto es
  un resultado esperado del método, no un error.

- **El modelo explicativo no implica causalidad:** la regresión múltiple
  de la sección 7 cuantifica asociación estadística entre el uso de
  internet y factores socioeconómicos en un periodo histórico limitado;
  no debe interpretarse como una relación causal comprobada.

## 9. Referencias

> Draper, N. R., & Smith, H. (1998). *Applied Regression Analysis* (3rd ed.). Wiley.

> Holt, C. C. (2004). Forecasting seasonals and trends by exponentially
> weighted moving averages. *International Journal of Forecasting*, 20(1), 5-10.
> (Reimpresión del trabajo original de 1957).

> Hyndman, R. J., & Athanasopoulos, G. (2021). *Forecasting: Principles and
> Practice* (3rd ed.). OTexts. https://otexts.com/fpp3/
