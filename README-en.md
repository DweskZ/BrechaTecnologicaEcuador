# Digital Divide in Ecuador

Research project and analytical dashboard for studying household internet access, digital literacy, territorial inequality, socioeconomic factors, projections, and machine-learning models in Ecuador.

## Project structure

- `frontend/`: React/Vite dashboard with Spanish and English interfaces.
- `backend/`: FastAPI services for indicators, analysis, forecasts, and microdata.
- `data/`: acquisition, cleaning, derived datasets, and validation logs.
- `tesis/`: thesis source documents and figures. The latest version (in Spanish) is in `tesis/entrega-final/`.

## Running the dashboard

```bash
cd frontend
npm install
npm run dev
```

Use the `ES / EN` control in the sidebar to change language. The selection is preserved in the browser.

## Data sources

The analysis uses official INEC ENEMDU data and World Bank indicators. Source names, codes, and raw filenames are preserved as published so results remain traceable.

## Thesis

The Spanish thesis sources remain available in `tesis/`. English counterparts use the `-en` suffix where provided.
