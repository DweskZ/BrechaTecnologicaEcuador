# Capítulo IV — Resultados y análisis

> Extensión orientativa: 12–20 páginas. **El corazón empírico. Solo datos reales.**
> Organizado por objetivo específico. Patrón por hallazgo: (1) enunciar el dato, (2)
> remitir a la tabla/figura, (3) interpretar respecto al objetivo y la teoría, (4) acotar.
> Cada cifra se obtiene del endpoint o CSV indicado; donde falte, queda marcador.

## 4.1 Evolución histórica del acceso tecnológico (OE1 — Pasado)

**Fuente de datos:** `GET /api/analisis/tendencias`; `inec_tic_series.csv`,
`banco_mundial_indicadores.csv`.

### 4.1.1 Tendencia del acceso a internet
[INSERTAR DATO: CAGR y pendiente anual (pp/año) del uso de internet, con R², período
2014–2025. Enunciar → ver Figura 1 → interpretar.]

### 4.1.2 Trayectoria de la brecha urbano-rural
[INSERTAR DATO: brecha urbano-rural en internet al inicio y al final del período, y
pendiente de la serie de brecha (pp/año). ¿Se cierra o se amplía?]

### 4.1.3 Otros indicadores TIC y de contexto
[INSERTAR DATO: evolución de smartphone, analfabetismo digital, suscripciones móviles y
banda ancha; año de mayor cambio (posible salto post-pandemia).]

> **Tabla 1.** *Métricas de tendencia de los principales indicadores TIC (período).*
> [INSERTAR TABLA desde `/api/analisis/tendencias`.] *Nota. Elaboración propia a partir
> de INEC (2025) y Banco Mundial (2026).*

## 4.2 Diagnóstico de la brecha digital actual (OE2 — Presente)

**Fuente de datos:** `/api/analisis/brecha-quintil`, `/brecha-etnia`,
`/brecha-urbano-rural`, `/perfil-brecha`, `/banco-mundial/comparacion-regional`;
`inec_tic_porcentajes_2025.csv`.

### 4.2.1 Brecha por quintil de ingreso
[INSERTAR DATO: acceso a internet Q1 (más pobre) vs Q5 (más rico), 2025; diferencia en pp.]

### 4.2.2 Brecha por área geográfica
[INSERTAR DATO: internet urbano vs rural, 2025.]

### 4.2.3 Brecha por sexo y por etnia
[INSERTAR DATO: acceso por sexo; acceso por autoidentificación étnica (indígena,
afroecuatoriano, montubio, mestizo), 2025.]

### 4.2.4 Perfil del excluido digital
[INSERTAR DATO: síntesis del grupo con menor acceso combinando quintil + etnia +
educación + área, desde `/perfil-brecha`.]

### 4.2.5 Posición regional del Ecuador
[INSERTAR DATO: uso de internet Ecuador vs Colombia, Perú, Bolivia, Chile y promedio LAC,
último año comparable, desde `/banco-mundial/comparacion-regional`.]

> **Tabla 2 / Figura 2.** [INSERTAR.] *Nota. Elaboración propia a partir de INEC (2025).*

## 4.3 Relación entre factores socioeconómicos y acceso a internet (OE3 — Contraste de hipótesis)

**Fuente de datos:** `/api/analisis/matriz-correlaciones`, `/analisis/correlacion`,
`/analisis/regresion-multiple`.

### 4.3.1 Análisis de correlación
[INSERTAR DATO: coeficientes de correlación (Pearson/Spearman) entre uso de internet y:
PIB per cápita, pobreza, gasto en educación, desempleo. Reportar r y significancia.]

### 4.3.2 Modelo de regresión múltiple
Modelo: Uso de internet = β₀ + β₁·PIB per cápita + β₂·Pobreza + β₃·Gasto en educación.
[INSERTAR DATO: coeficientes, p-values, R² del modelo, desde `/analisis/regresion-multiple`.]

### 4.3.3 Contraste de la hipótesis
[INSERTAR: con base en la significancia (*p* < 0,05), indicar si se rechaza o no H0.
Recordar: asociación, no causalidad.]

> **Tabla 3.** *Coeficientes del modelo de regresión múltiple.* [INSERTAR.]
> *Nota. Elaboración propia a partir de Banco Mundial (2026).*

## 4.4 Proyección y cierre de la brecha (OE4 — Futuro)

**Fuente de datos:** `/api/prediccion/{serie}`, `/api/prediccion/cierre-brecha`.

### 4.4.1 Proyección de los principales indicadores
[INSERTAR DATO: proyección a 2030 de uso/acceso a internet (escenarios
tendencial/optimista/pesimista) y método recomendado por backtesting (MAE/MAPE).]

### 4.4.2 Horizonte de cierre de la brecha urbano-rural
[INSERTAR DATO: año estimado de cierre (o "se amplía"), pendiente, R² y p-value, desde
`/prediccion/cierre-brecha`.]

> **Figura 3.** *Proyección del acceso a internet con banda de escenarios.* [INSERTAR.]
> *Nota. Elaboración propia.*

---

> **Verificación de trazabilidad:** cada §4.x responde a su objetivo específico (OE1–OE4)
> y alimenta su conclusión (C1–C4). Toda cifra que aparezca en el resumen, la discusión o
> las conclusiones debe aparecer primero aquí, con su fuente.
