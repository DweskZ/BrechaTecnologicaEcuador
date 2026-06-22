# Redactar Resultados con Datos Reales

El capítulo de resultados es donde más se inventa y donde más caro se paga inventar. Regla única:
**ningún dato empírico sale de la imaginación.** Sale de la evidencia que el estudiante recolectó.
Si la evidencia aún no existe, se redacta la estructura con marcadores explícitos, no con números
falsos.

## Marcadores cuando falta el dato

Cuando la estructura está lista pero el dato no, deja un marcador visible para que el estudiante lo
complete, en vez de rellenar:

```
[INSERTAR DATO: porcentaje de X en el grupo Y, según <fuente> (<año>)]
[INSERTAR TABLA: distribución de respuestas a la pregunta N]
[PENDIENTE: resultado del análisis de correlación entre A y B]
```

Así el documento avanza sin comprometer su integridad.

## Según el tipo de evidencia

### Dataset cuantitativo (encuesta propia, datos secundarios, base de datos)
- Obtén las cifras de la fuente real: lee el archivo (CSV/Excel) con pandas, consulta el endpoint/API,
  o toma el valor del tabulado oficial. Reporta el dato con su unidad, su fuente y su año.
- Para cada objetivo: presenta el estadístico pertinente (frecuencia, porcentaje, media, correlación,
  coeficiente), su tabla o figura, y la interpretación en prosa.
- Distingue estadística descriptiva (qué muestran los datos) de inferencial (qué se puede generalizar,
  con su nivel de significancia). No afirmes significancia sin la prueba que la respalde.

### Encuesta / cuestionario
- Reporta tamaño de muestra, tasa de respuesta y perfil de los encuestados antes de los resultados.
- Presenta por pregunta o por dimensión; usa tablas de frecuencia y, si aplica, cruces de variables.
- No generalices a la población más allá de lo que el muestreo permite.

### Entrevistas / cualitativo
- Resultados = categorías y patrones emergentes, ilustrados con citas textuales de los participantes
  (anonimizadas: "Participante 3", no nombres reales).
- No conviertas lo cualitativo en falsos porcentajes ("el 70% dijo...") si la muestra no lo sustenta.

### Investigación documental / bibliográfica
- Los "resultados" son el análisis sistematizado de las fuentes (matriz de antecedentes, comparación,
  síntesis). Cada afirmación, con su cita.

## De la cifra a la interpretación

Una tabla no es un resultado; es materia prima. El resultado es lo que la tabla significa para el
objetivo. Patrón por hallazgo:

1. **Enuncia** el dato ("La brecha entre el grupo A y B fue de X puntos en el año Z").
2. **Remite** a la tabla o figura que lo respalda ("ver Tabla 4").
3. **Interpreta** qué implica respecto al objetivo y a la teoría ("lo que evidencia una desigualdad
   persistente, coherente con lo planteado por Autor (año)...").
4. **Acota** ("aunque este resultado debe leerse con cautela por...").

## Trazabilidad y honestidad

- Cada resultado se ancla a un objetivo específico. Si un análisis no responde a ningún objetivo,
  sobra o falta un objetivo.
- Reporta también lo que no salió como se esperaba; ocultarlo debilita la tesis y es deshonesto.
- Revisa que cada cifra del resumen, de la discusión y de las conclusiones aparezca primero aquí,
  en resultados, con su fuente.
