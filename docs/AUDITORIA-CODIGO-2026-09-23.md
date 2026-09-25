# Auditoría de código — 23 de septiembre de 2026

## Alcance y veredicto

Se inspeccionó la estructura de `backend/`, `frontend/src/` y `data/scripts/`,
las rutas de la API, los servicios analíticos, las pruebas y los scripts de
procesamiento. Se ejecutaron las pruebas y una comprobación real en navegador
de Inicio, Modelo IA y Proyecciones. El sistema funciona para la defensa local.
La separación por capas es útil, pero **no cumple Clean Architecture ni SOLID
de forma estricta**. Los hallazgos siguientes delimitan por qué.

## Hallazgos prioritarios

### 1. Crítico — resultados del sistema y la tesis no coinciden

El endpoint `GET /api/prediccion/validacion-externa` devuelve actualmente
`metodo_sistema: arima` y una diferencia media con el FMI de **5,97 %** para
2025–2030. El Capítulo IV de la tesis describe **Holt y 3,6 %**. Para hogares
con internet, el endpoint proyecta **94,45 %** en 2030, mientras que la Tabla 7
de la tesis indica **90,8 %** como tendencia. La discusión y las conclusiones
repiten el 3,6 %. Esta divergencia debe resolverse antes de la defensa:
identificar el corte de datos y la versión del algoritmo que sustentan cada
cifra, recalcular las tablas y actualizar texto, figuras y PDF. No conviene
forzar el algoritmo para que coincida con un documento anterior.

**Evidencia:** `backend/use_cases/forecast_service.py`,
`tesis/05-capitulo4-resultados.md` §4.4.1 y §4.4.3,
`tesis/06-capitulo5-discusion.md`, `tesis/07-conclusiones-recomendaciones.md`.

### 2. Alto — recodificación silenciosa de faltantes en el dataset ML

En `data/scripts/build_ml_dataset.py`, `(num(hog["vi20"]) == 1).astype(int)`
convierte los valores ausentes o inválidos de la variable objetivo en "sin
internet". Asimismo, `(num(jefes["p05a"]) != 10).astype(int)` convierte un
valor ausente de afiliación en "afiliado". El script descarta casos incompletos
solo para un subconjunto de campos, y lee CSV con `on_bad_lines="skip"` sin
registrar cuántas filas se omiten. Se necesita auditar la frecuencia real de
estos casos antes de alterar el dataset, porque corregirlos cambia métricas y
cifras de la tesis.

### 3. Medio — dependencia entre capas más fuerte de la declarada

Los tres servicios importan `infrastructure.data_repository.DataRepository`.
Además, `backend/presentation/api.py` accede repetidamente a
`service._repo` para filtrar `DataFrame` directamente. La capa de dominio
define entidades Pydantic que no se usan en las rutas ni en los servicios.
La inversión de dependencias y la encapsulación del repositorio están, por
tanto, incompletas. Una refactorización por etapas debería crear un protocolo
de lectura de datos, mover consultas a servicios/repositorios públicos y
definir modelos de respuesta solo donde aporten validación real.

### 4. Medio — cobertura de pruebas desigual

Hay 38 rutas GET y las pruebas hacen referencia directa a 22 de ellas; las
otras 16 pueden estar cubiertas indirectamente por pruebas de servicios, pero
no tienen una comprobación HTTP literal. El frontend tiene nueve pruebas de
traducción y ninguna prueba automatizada de navegación o errores de red.
La comprobación manual en Playwright confirmó que Inicio, Modelo IA y
Proyecciones cargan sin errores de consola. Conviene añadir pruebas de humo
para las siete rutas antes de desplegar o cambiar el procesamiento.

### 5. Medio — archivos grandes y código histórico mezclado con el activo

`analysis_service.py` (~673 líneas), `forecast_service.py` (~534),
`translations.js` (~780) y `Proyecciones.jsx` (~463) reúnen varias
responsabilidades. `frontend/src/pages/Comparativo.jsx` y `Microdatos.jsx`
no están enlazadas desde `App.jsx`; hay scripts `debug_*`, `clean_pobreza.py`
y `clean_pobreza_v2.py` que parecen de etapas anteriores. Antes de eliminar
algo, confirmar dependencias externas y conservar un historial reproducible.
La división sugerida es por función analítica o fuente, no por tamaño fijo.

### 6. Bajo — operación y reproducibilidad

Varios scripts de `data/scripts/` usan rutas relativas al directorio desde
el que se ejecutan, mientras que el backend resuelve las suyas desde el
archivo. La validación de completitud ya se corrigió para funcionar desde
cualquier directorio y devolver error cuando faltan CSV requeridos. El resto
del pipeline aún necesita una convención de rutas y un comando único de
reconstrucción de datos. `data/raw/` ocupa unos 828 MB; conviene documentar
qué debe acompañar la entrega del código y qué puede descargarse de nuevo.

## Correcciones realizadas durante esta auditoría

- Los filtros públicos de indicador ahora limitan la longitud y usan
  búsqueda literal; una entrada como `[` ya no provoca un error por regex.
- Se añadieron cinco casos de prueba para esos filtros.
- El inicio del backend usa `lifespan` en lugar del evento de inicio obsoleto.
- La validación de datos revisa los 14 CSV que necesita la API, informa
  `estado_general` y termina con código distinto de cero si falta alguno.
- La atribución visible en Inicio dice exactamente **"Hecho por: Luis Figueroa
  y Carlos Chile"**; se confirmó en el navegador. La traducción inglesa
  también incorpora los dos puntos.

## Comprobaciones

- Backend: **84 pruebas superadas**, 2 avisos de dependencias de terceros.
- Frontend: lint limpio, build de producción correcto, **9 pruebas superadas**.
- Datos: validación `estado_general: OK`; no faltan CSV requeridos por la API.
- Navegador: Inicio, Modelo IA y Proyecciones cargaron sin errores de consola.

## Orden recomendado

1. Reconciliar cifras del sistema y la tesis; regenerar el documento de 70 páginas.
2. Auditar faltantes y filas omitidas del dataset ML; recalcular si hay sesgo.
3. Añadir pruebas HTTP y de navegador de las siete vistas y sus datos clave.
4. Refactorizar el acceso al repositorio y dividir los módulos de mayor tamaño.
5. Consolidar scripts históricos y documentar reconstrucción/despliegue.

## Seguimiento — 24 de septiembre de 2026

- Se corrigió la recodificación de valores ausentes del objetivo, la afiliación,
  la ocupación y la tenencia de vivienda. Los CSV mal formados ahora causan un
  error explícito en vez de saltarse filas. El constructor del dataset y el de
  figuras resuelven las rutas desde la ubicación de sus scripts.
- La auditoría de las cuatro olas halló cero faltantes en `vi20`, `p05a`, `vi14`
  y `condact` entre las filas relevantes. La reconstrucción produjo 34 766
  hogares y el mismo SHA-256 del dataset previo; no cambiaron las métricas ML.
- La proyección ahora asegura pesimista ≤ tendencial ≤ optimista aun cuando la
  banda lineal y el método seleccionado divergen. La prueba verifica esta
  propiedad.
- Los casos de uso dependen ahora del contrato `DataPort`; el ensamblaje de
  `main.py` aporta la implementación CSV. La API recibe el repositorio de
  lectura explícitamente, sin acceder al atributo privado de un servicio.
- Se actualizaron las tablas, discusión y conclusiones de la tesis con la
  salida vigente: hogares 94,45 % en 2030 (ARIMA), y PIB frente al FMI con
  diferencia absoluta media de 5,97 % (ARIMA). Se regeneró la Figura 3 y el
  documento compacto de 64 páginas.
- Backend: 84 pruebas superadas; frontend: lint y build correctos.

Siguen pendientes la ampliación de pruebas HTTP/navegador, la separación de
consultas de datos que aún residen en la capa de presentación y la depuración
de código histórico.
Estos cambios requieren una refactorización por etapas para no alterar el
resultado científico del sistema. La revisión bibliográfica y el límite de
formato constan en `tesis/AUDITORIA-APA-7.md`.
