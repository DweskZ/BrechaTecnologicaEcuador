# Propuesta de reformulación de objetivos (para revisión con el tutor)

> **Qué es esto.** Una propuesta de ajuste de redacción de los objetivos del Capítulo I. No
> modifica el trabajo ya realizado; solo alinea la redacción de los objetivos con los análisis
> que el Capítulo IV y el Capítulo V ya contienen, para restablecer la trazabilidad
> objetivo → resultado → conclusión. **Requiere aprobación del tutor antes de aplicarse.**

## 1. Problema que resuelve

Tres bloques del trabajo carecen hoy de un objetivo específico que los gobierne:

| Bloque desarrollado | Ubicación | ¿Objetivo que lo cubra? |
|---|---|---|
| Modelo predictivo de acceso a nivel de hogar (regresión logística + Random Forest) | §4.5 | **No.** OE3 solo menciona "correlación y regresión múltiple". |
| Tipología territorial por K-means | §4.6 | **No.** OE2 menciona desagregación, no agrupamiento. |
| Sistema de analítica (API + dashboard) | Cap. V | **No.** Ningún OE menciona diseñar/validar el sistema. |

Un tribunal que lea los objetivos y busque dónde se responden estos análisis no los encontrará.
Es la observación estructural más importante para la defensa.

## 2. Cambios recomendados (bajo riesgo, solo alinean la redacción)

### Objetivo general — sin cambio de fondo
*Ajuste opcional de coherencia:* dado que el diseño es no causal, puede sustituirse "Analizar la
**influencia** de los factores socioeconómicos…" por "Analizar la **relación** entre los factores
socioeconómicos y el acceso…". Opcional; el resto del documento ya usa lenguaje asociativo.

### OE2 — ampliar para cubrir §4.6
- **Actual:** "Diagnosticar el estado actual de la brecha digital y su asociación con los factores
  socioeconómicos, desagregando el acceso tecnológico por área, quintil de ingreso, sexo y etnia,
  y contrastando la posición del Ecuador frente a la región."
- **Propuesto:** "Diagnosticar el estado actual de la brecha digital y su asociación con los
  factores socioeconómicos, desagregando el acceso tecnológico por área, quintil de ingreso, sexo
  y etnia, contrastando la posición del Ecuador frente a la región **y construyendo una tipología
  territorial de los perfiles provinciales de brecha mediante aprendizaje no supervisado**."
- **Cubre:** §4.2 + §4.6.

### OE3 — ampliar para cubrir §4.5
- **Actual:** "Determinar la relación estadística entre los factores socioeconómicos (pobreza,
  empleo, ingreso, educación) y el acceso a internet, mediante análisis de correlación y un modelo
  de regresión múltiple."
- **Propuesto:** "Determinar la relación estadística entre los factores socioeconómicos (pobreza,
  empleo, ingreso, educación) y el acceso a internet, mediante análisis de correlación, regresión
  múltiple **y un modelo predictivo a nivel de hogar basado en clasificación supervisada**."
- **Cubre:** §4.3 + §4.5.

### OE1 y OE4 — sin cambios.

## 3. Cambio opcional (mayor, decisión del tutor): objetivo del sistema

La modalidad es *Proyecto Integrador*, y el sistema (API + dashboard) es el producto de ingeniería.
Hoy la introducción lo presenta como "instrumento… no un fin autónomo". Dos caminos:

- **Opción A (recomendada si el reglamento exige objetivo de producto):** agregar un
  **OE5 — "Desarrollar un sistema reproducible de analítica de datos (API e interfaz de
  visualización) que integre las fuentes oficiales y materialice los análisis anteriores como
  instrumento de consulta y focalización."** Implica agregar una conclusión C5 y ajustar la
  formulación del problema (§1.2) y sus subpreguntas.
- **Opción B:** mantener el sistema como instrumento transversal (sin OE propio) y declararlo
  explícitamente así en §1.2, para que no lea como un objetivo faltante.

## 4. §4.7 (asequibilidad de la IA)

**Recomendación:** mantenerla como análisis **prospectivo complementario**, explícitamente ajeno a
los objetivos (como ya está redactada y anotada en la trazabilidad). Alternativa: extender OE4
("…y proyectar desigualdades emergentes en el acceso a tecnologías de inteligencia artificial").

## 5. Qué se actualiza si se aprueba

- Nota de trazabilidad de §1.3 → `OE1→§4.1; OE2→§4.2, §4.6; OE3→§4.3, §4.5; OE4→§4.4` (+ OE5→Cap. V si se adopta).
- Formulación del problema (§1.2) y subpreguntas, si se adopta OE5.
- Conclusiones: agregar C5 si se adopta OE5.

## 6. Decisión requerida del tutor

1. ¿Se aprueban las ampliaciones de OE2 y OE3 (bajo riesgo)?
2. ¿El sistema debe tener objetivo propio (OE5, Opción A) o queda como instrumento (Opción B)?
3. ¿La §4.7 se mantiene complementaria o se integra a OE4?
4. ¿Se ajusta "influencia" → "relación" en el objetivo general?
