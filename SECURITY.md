# Política y guía de seguridad

> **Estado de la revisión (septiembre de 2026):** las tres medidas técnicas de
> la tabla siguiente ya están implementadas: CORS usa orígenes explícitos sin
> credenciales; los filtros de microdatos usan búsqueda literal con límite de
> longitud; la extracción ZIP valida rutas y límites. La tabla conserva el
> razonamiento y los criterios de aceptación originales.

## Propósito

Este documento establece las medidas mínimas de seguridad para el Sistema de Analítica de la
Brecha Digital en Ecuador. El sistema procesa datos estadísticos públicos y no debe almacenar
credenciales, información personal identificable ni secretos dentro del repositorio.

La versión actual se considera apta para ejecución académica local. Antes de exponer la API o el
dashboard a Internet deben completarse las medidas obligatorias descritas a continuación.

## Alcance

La política cubre:

- API FastAPI ubicada en `backend/`.
- Dashboard React/Vite ubicado en `frontend/`.
- Scripts de descarga, extracción y procesamiento ubicados en `data/scripts/`.
- Datasets procesados y metadatos utilizados por la investigación.
- Configuración de despliegue, dependencias, registros y variables de entorno.

## Riesgos conocidos y medidas obligatorias

| Prioridad | Riesgo | Ubicación actual | Medida requerida | Criterio de aceptación |
|---|---|---|---|---|
| Alta | CORS acepta cualquier origen junto con credenciales | `backend/main.py` | Leer los orígenes permitidos desde una variable de entorno y desactivar credenciales cuando no sean necesarias | Un origen no autorizado no recibe encabezados CORS; producción nunca utiliza `*` con credenciales |
| Alta | Los filtros `variable` e `indicador` se interpretan como expresiones regulares | `backend/presentation/api.py` | Usar búsqueda literal con `regex=False`, limitar la longitud y validar la entrada | Caracteres como `[`, `(`, `*` o una cadena extensa no producen error 500 ni consumo anormal de CPU |
| Media | Los ZIP se extraen sin límites de tamaño o cantidad | `data/scripts/extract_zips.py` | Validar rutas, número de entradas, tamaño total expandido y razón de compresión antes de extraer | Se rechazan rutas fuera del destino, ZIP bombs, archivos cifrados y paquetes que excedan los límites |

## Configuración segura de CORS

Los orígenes permitidos deben definirse por entorno. Para desarrollo local pueden utilizarse, por
ejemplo, `http://localhost:5173` y `http://127.0.0.1:5173`. En producción debe indicarse únicamente
el dominio HTTPS real del dashboard.

Configuración esperada:

```python
import os

allowed_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],  # POST solo para el simulador de hogar (/api/ml/simular)
    allow_headers=["Accept", "Content-Type"],
)
```

Reglas:

- No utilizar `allow_origins=["*"]` junto con `allow_credentials=True`.
- No habilitar métodos de escritura si la API solo publica resultados de consulta. La API permite `GET` y un único `POST` de simulación (`/api/ml/simular`), que no modifica datos.
- No guardar dominios de producción directamente en el código.
- Validar la configuración al iniciar la aplicación y detener el arranque si está vacía o es insegura.

## Validación segura de filtros

Los filtros textuales son búsquedas literales, no expresiones regulares proporcionadas por el
usuario. Deben normalizarse y limitarse antes de consultar los datos.

Ejemplo esperado:

```python
from fastapi import HTTPException


def validate_filter(value: str | None, max_length: int = 100) -> str | None:
    if value is None:
        return None
    value = value.strip()
    if not value:
        return None
    if len(value) > max_length:
        raise HTTPException(status_code=422, detail="Filtro demasiado largo")
    return value


value = validate_filter(variable)
if value and "variable" in data.columns:
    data = data[data["variable"].astype(str).str.contains(
        value,
        case=False,
        na=False,
        regex=False,
    )]
```

Se deben añadir pruebas para entradas vacías, Unicode, caracteres propios de regex y longitudes por
encima del máximo permitido.

## Extracción segura de archivos ZIP

Antes de extraer un archivo se debe inspeccionar cada entrada y rechazar el paquete si incumple uno
de estos controles:

- Más de 10 000 entradas.
- Más de 5 GB de tamaño total expandido, o el límite menor definido para el entorno.
- Una razón de compresión anormalmente alta.
- Rutas absolutas o rutas que contengan `..` y escapen del directorio de destino.
- Enlaces simbólicos, archivos cifrados o tipos de entrada inesperados.
- Archivos individuales mayores que el límite establecido.

La ruta final de cada entrada debe resolverse y comprobarse antes de escribir:

```python
destination = extract_dir.resolve()
target = (destination / member.filename).resolve()
if destination != target and destination not in target.parents:
    raise ValueError("Ruta insegura dentro del ZIP")
```

La extracción debe hacerse entrada por entrada después de superar todas las validaciones; no debe
utilizarse `extractall()` con archivos que no hayan sido verificados.

## API y despliegue

- Publicar el servicio únicamente detrás de HTTPS y de un proxy inverso mantenido.
- Exponer solo los puertos necesarios; la base de desarrollo no debe quedar accesible públicamente.
- Añadir límites de tamaño de solicitud, tiempo de ejecución y frecuencia de peticiones en el proxy.
- Desactivar la documentación interactiva de FastAPI en producción si la API no es pública.
- No devolver trazas, rutas locales ni mensajes internos de excepciones al cliente.
- Utilizar respuestas 4xx para entradas inválidas y 5xx únicamente para fallos internos inesperados.
- Configurar registros sin datos personales, tokens, encabezados de autorización ni variables de entorno.
- Ejecutar el backend y el frontend con usuarios sin privilegios administrativos.

## Secretos y variables de entorno

- Nunca versionar archivos `.env`, claves, tokens, cookies, certificados privados o credenciales.
- Incluir solamente un archivo `.env.example` sin valores secretos cuando sea necesario.
- Rotar de inmediato cualquier secreto que haya sido publicado accidentalmente.
- Mantener separados los valores de desarrollo, pruebas y producción.
- Evitar imprimir el entorno completo en logs o mensajes de diagnóstico.

## Dependencias

Antes de una entrega o despliegue se deben ejecutar:

```powershell
.\.venv\Scripts\python.exe -m pip check
.\.venv\Scripts\python.exe -m pytest backend\tests -q
Set-Location frontend
npm audit --omit=dev
npm run build
```

Las dependencias deben actualizarse de forma controlada, acompañadas por pruebas. Un hallazgo crítico
o alto de una dependencia utilizada en producción bloquea el despliegue hasta su corrección o hasta
que exista una mitigación documentada.

## Pruebas mínimas de seguridad

- CORS permite los dominios configurados y rechaza los demás.
- Los filtros con `[`, `(`, `.*`, barras invertidas y cadenas extensas no provocan error 500.
- El parámetro `limit` respeta límites mínimos y máximos definidos por la API.
- Una ruta `../../archivo` dentro de un ZIP es rechazada.
- Un ZIP que supera la cantidad o el tamaño permitido se rechaza antes de escribir archivos.
- Las respuestas de error no revelan rutas del sistema ni trazas Python.
- El repositorio no contiene secretos detectables ni archivos `.env` reales.
- El backend conserva todas sus pruebas funcionales después de aplicar las correcciones.
- El frontend compila en modo de producción sin depender de servicios de desarrollo.

## Tratamiento de datos

Los datos de INEC, Banco Mundial y FMI utilizados por el sistema son fuentes secundarias. Si se
incorporan nuevos microdatos, deben mantenerse anonimizados y utilizarse únicamente las variables
necesarias para los objetivos de investigación. No deben publicarse identificadores directos ni
combinaciones que permitan reidentificar personas u hogares.

## Reporte de vulnerabilidades

Las vulnerabilidades no deben publicarse como una incidencia abierta mientras permanezcan sin
corregir. Deben comunicarse de forma privada a los autores y al tutor del proyecto, incluyendo:

- Archivo y línea afectada.
- Descripción del riesgo y condiciones necesarias para reproducirlo.
- Impacto estimado.
- Evidencia mínima o prueba de concepto no destructiva.
- Recomendación de corrección.

No se deben probar ataques contra sistemas de terceros ni contra despliegues sin autorización.

## Lista de cierre para producción

- [ ] CORS restringido por entorno.
- [ ] Credenciales CORS desactivadas si no existe autenticación basada en cookies.
- [ ] Filtros literales, normalizados y limitados.
- [ ] Extracción ZIP validada y limitada.
- [ ] HTTPS y proxy inverso configurados.
- [ ] Límites de solicitudes y frecuencia establecidos.
- [ ] Errores internos ocultos al cliente.
- [ ] Logs revisados y libres de información sensible.
- [ ] Secretos excluidos del repositorio.
- [ ] Dependencias auditadas sin vulnerabilidades críticas o altas.
- [ ] Pruebas funcionales y de seguridad aprobadas.
- [ ] Copia de seguridad y procedimiento de recuperación comprobados.
- [ ] Revisión final autorizada antes del despliegue público.
