---
name: redactar-tesis
description: >-
  Redacta, estructura y revisa una tesis de PREGRADO (formato ULEAM, Ecuador), en español y norma
  APA 7, sobre CUALQUIER tema. Úsala SIEMPRE que el usuario pida escribir, redactar, estructurar,
  planificar, revisar o avanzar cualquier parte de una tesis o trabajo de titulación: capítulo,
  introducción, planteamiento del problema, objetivos, justificación, hipótesis, marco teórico,
  estado del arte, antecedentes, metodología, resultados, discusión, análisis, conclusiones,
  recomendaciones, resumen, abstract, referencias o anexos. Aplica también cuando mencione "tesis",
  "titulación", "monografía", "trabajo de grado", "capítulo", "marco teórico", "APA", "redactar
  resultados" o "discusión", aunque no diga explícitamente "ayúdame con la tesis". Orquesta
  deep-research y academic-research-skills (/ars-*) para el marco teórico/estado del arte con citas
  verificadas, y exige que todo dato empírico provenga de fuentes reales del estudiante, nunca de
  cifras inventadas.
---

# Redacción de Tesis de Pregrado (ULEAM, español, APA 7) — Tema libre

Esta skill ayuda a redactar una tesis de pregrado con rigor académico, sobre el tema que el
estudiante elija. Garantiza coherencia entre capítulos, español académico formal, norma APA 7, y
—lo más importante— que las afirmaciones teóricas se apoyen en literatura citada y los datos
empíricos provengan de fuentes reales, no inventadas.

## Antes de empezar: fijar el tema y el alcance

Como el tema es libre, lo primero es entender qué investiga el estudiante. Si no está claro,
pregunta lo mínimo indispensable antes de redactar:

- **Tema y título tentativo.**
- **Pregunta de investigación / problema** que quiere resolver.
- **Enfoque:** cuantitativo, cualitativo o mixto. (Determina cómo se redacta metodología y resultados.)
- **Datos o fuente empírica:** ¿tiene un dataset, encuestas, entrevistas, casos, documentos? ¿O es
  una investigación documental/bibliográfica? De aquí salen los resultados.
- **Carrera y, si lo tiene, el reglamento o rúbrica de titulación.** Si existe, manda sobre esta guía.

No avances a redactar un capítulo de fondo sin esta base; una tesis bien encuadrada se escribe sola,
una mal encuadrada se reescribe tres veces.

## Principio rector: afirmaciones respaldadas, datos reales

La falla más grave y más común es inventar: inventar cifras de resultados, o inventar referencias
bibliográficas que no existen. No lo hagas nunca.

- **Datos empíricos** (porcentajes, tablas, coeficientes, hallazgos de entrevistas): provienen de las
  fuentes reales del estudiante. Si no las tienes a la vista, **pídelas u obtenlas** antes de escribir
  la frase. Si el estudiante aún no tiene resultados, redacta la estructura y deja marcadores
  explícitos (p. ej. `[INSERTAR DATO: tasa de X según fuente Y]`) en vez de rellenar con números falsos.
- **Citas teóricas:** cada afirmación de fondo lleva una referencia verificable. Para conseguirlas,
  delega en las herramientas de investigación (ver abajo). No cites de memoria papers que no has
  verificado; las referencias fabricadas son motivo de rechazo en la defensa.

## Flujo de trabajo

Adáptalo a lo que pida el usuario; casi nunca se redacta la tesis completa de una vez. Lo normal es
avanzar capítulo a capítulo.

1. **Ubica el pedido.** ¿Qué capítulo o sección? ¿De cero, continuar o revisar? Si hay carpeta de la
   tesis en el repo, mira qué ya existe y propón el siguiente paso.

2. **Carga la estructura.** Lee `references/estructura-tesis.md`: qué va en cada capítulo del formato
   de pregrado ULEAM, extensiones orientativas y errores frecuentes.

3. **Marco teórico / estado del arte → delega la investigación.** No inventes referencias. Usa:
   - `deep-research` (skill ya instalada) para un barrido multi-fuente con verificación de afirmaciones.
   - `/ars-lit-review "<tema>"`, `/ars-plan` y `/ars-full` de **academic-research-skills** si está
     instalada (marketplace `Imbad0202/academic-research-skills`). Si no lo está, avísalo y sigue solo
     con deep-research.
   Integra los hallazgos con un hilo argumental propio (no un collage de citas) y cita en APA 7
   (ver `references/apa7.md`).

4. **Resultados → solo con datos reales del estudiante.** Lee `references/trabajar-con-datos.md` para
   cómo tratar distintos tipos de evidencia (dataset cuantitativo, encuesta, entrevistas, análisis
   documental) y cómo pasar de la cifra/cita a la interpretación en prosa. Cada resultado responde a
   un objetivo específico.

5. **Metodología → describe el método real.** Enfoque, tipo/alcance, diseño, población y muestra,
   variables o categorías, técnicas de recolección y de análisis, herramientas. Coherente con el
   enfoque declarado.

6. **Redacta** en español académico (ver "Estilo"). Guarda por capítulo en la carpeta de la tesis del
   repo (por defecto `tesis/`, en Markdown, p. ej. `tesis/04-resultados.md`); si el usuario prefiere
   otra ubicación o formato (DOCX/LaTeX), respétalo.

7. **Cierra el lazo de coherencia.** Cada objetivo específico debe tener correlato en resultados,
   discusión y conclusiones. Antes de cerrar un capítulo, verifica que no haya afirmaciones sin
   respaldo en datos o en literatura citada.

## Estilo de redacción académica (español, pregrado)

- Tercera persona o impersonal ("se analizó", "el presente estudio"), nunca primera persona del
  singular. Sin coloquialismos ni lenguaje de marketing.
- Frases claras de longitud moderada. Un párrafo, una idea. Conecta con conectores lógicos (asimismo,
  en contraste, por consiguiente).
- Define cada concepto técnico la primera vez que aparece; no asumas conocimiento previo del lector.
- Cada afirmación cuantitativa lleva fuente y año; cada afirmación teórica lleva su cita APA.
- No exageres causalidad: una correlación no prueba causa. Usa "se asocia con", "coincide con", salvo
  que el diseño permita afirmar causalidad.

## Norma de citación

APA 7, en español. Ver `references/apa7.md`: citación en texto, lista de referencias, y plantillas
para los tipos de fuente más comunes (libro, artículo, informe institucional, sitio web, base de
datos, tesis). Mantén una lista de referencias acumulada, deduplicada y en orden alfabético; solo
incluye lo efectivamente citado en el texto.

## Archivos de esta skill

- `references/estructura-tesis.md` — Esquema capítulo por capítulo del formato de pregrado ULEAM, con
  qué contiene cada sección y errores frecuentes a evitar.
- `references/trabajar-con-datos.md` — Cómo redactar el capítulo de resultados según el tipo de
  evidencia, sin inventar cifras. Léelo antes de escribir resultados.
- `references/apa7.md` — Reglas APA 7 condensadas y plantillas de referencia.

## Nota sobre el repositorio actual

Si la tesis trata sobre este mismo proyecto (análisis de la brecha digital en Ecuador con datos INEC
y Banco Mundial), existe un diccionario de variables y metadatos en `data/metadata/` que es la fuente
de verdad para definiciones operativas y cifras; úsalo como fuente real de datos. Si la tesis es sobre
otro tema, ignora el repositorio y trabaja con las fuentes que aporte el estudiante.
