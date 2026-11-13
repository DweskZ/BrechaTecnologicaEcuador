# Dashboard de Brecha Digital Ecuador

Aplicación React y Vite. La API local se consulta en `http://127.0.0.1:8000/api`.

## Desarrollo

Desde la raíz del repositorio, inicia la API con el entorno Python del proyecto:

```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --app-dir backend --host 127.0.0.1 --port 8000
```

En otra terminal, desde `frontend/`:

```powershell
npm ci
npm run dev -- --host 127.0.0.1
```

## Verificación

Con los dos servidores activos:

```powershell
npm run audit:a11y
```

La auditoría usa Chromium de Playwright o Chrome instalado. Recorre las ocho rutas analíticas, las 15 diapositivas del modo de defensa (`/defensa`) y la página 404 en español e inglés, temas claro y oscuro y cinco anchos de pantalla. También comprueba controles, tablas abiertas, menú plegado, ausencia de desbordamiento interno y navegación con teclado. Ejecuta `npx playwright install chromium` si falta el navegador de Playwright.

```powershell
npm run lint
npm run build
node --test src/i18n/translation.test.js
```

El alcance y los límites de la revisión están en [la evaluación de accesibilidad](../docs/ACCESIBILIDAD.md).
