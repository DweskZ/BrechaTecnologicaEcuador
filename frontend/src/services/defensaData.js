// Figures for the defence slides that the API does not serve. Every number comes from
// the thesis (chapter 4) or from the processed files it cites; nothing is estimated here.

// Thesis section 4.2.6: ENEMDU-TIC 2022 estimate vs Census 2022 level, by province
// (source: data/processed/validacion_censo_encuesta.csv, hogares con internet, %).
export const CENSUS_2022 = [
  { provincia: "Pastaza", censo: 53.71, encuesta: 23.08 },
  { provincia: "Orellana", censo: 43.77, encuesta: 25.32 },
  { provincia: "Napo", censo: 47.28, encuesta: 29.43 },
  { provincia: "Cotopaxi", censo: 53.25, encuesta: 36.74 },
  { provincia: "Tungurahua", censo: 63.14, encuesta: 51.82 },
  { provincia: "Carchi", censo: 56.86, encuesta: 45.91 },
  { provincia: "Azuay", censo: 76.82, encuesta: 68.55 },
  { provincia: "Sucumbíos", censo: 51.73, encuesta: 46.47 },
  { provincia: "Santo Domingo de los Tsáchilas", censo: 58.56, encuesta: 53.77 },
  { provincia: "Chimborazo", censo: 55.89, encuesta: 53.32 },
  { provincia: "Manabí", censo: 47.37, encuesta: 46.73 },
  { provincia: "El Oro", censo: 65.61, encuesta: 65.43 },
  { provincia: "Loja", censo: 62.62, encuesta: 62.64 },
  { provincia: "Esmeraldas", censo: 37.23, encuesta: 38.82 },
  { provincia: "Pichincha", censo: 77.63, encuesta: 79.57 },
  { provincia: "Galápagos", censo: 46.97, encuesta: 49.44 },
  { provincia: "Imbabura", censo: 63.52, encuesta: 66.74 },
  { provincia: "Cañar", censo: 64.6, encuesta: 68.98 },
  { provincia: "Bolívar", censo: 40.29, encuesta: 44.71 },
  { provincia: "Zamora Chinchipe", censo: 61.06, encuesta: 65.54 },
  { provincia: "Morona Santiago", censo: 43.63, encuesta: 49.18 },
  { provincia: "Guayas", censo: 61.38, encuesta: 69.07 },
  { provincia: "Los Ríos", censo: 43.27, encuesta: 52.95 },
  { provincia: "Santa Elena", censo: 49.29, encuesta: 61.51 },
];

// Thesis section 4.2.6 and Table 5. The three provinces whose survey estimate is least stable.
export const CENSUS_FOCUS = ["Pastaza", "Napo", "Morona Santiago"];
export const CENSUS_STATS = { mae: 7.71, r: 0.715, n: 24, distanceTrimmed: 6.1, distancePublished: 27.4 };
// Pastaza 2025 (Table 5): published estimate, estimate without the dominant sector, Census 2022.
export const PASTAZA_2025 = { published: 20.3, withoutSector: 52.8, census: 53.7, sectorWeight: 61.6 };

// Thesis section 4.8 and Table 18 (pooled sample 2022-2025, descomposicion_fairlie*.csv).
export const FAIRLIE = {
  // Households of the pooled sample (thesis abstract and section 4.8).
  households: 34766,
  urbanRural: { gap: 24.9, explained: 15.0, unexplained: 9.9, explainedPct: 60, ci: [7.4, 12.4] },
  quintiles: { gap: 37.3, explained: 36.7, unexplained: 0.6, explainedPct: 98 },
  // Contribution of each variable group to the explained part, in percentage points.
  groups: [
    { key: "income", urbanRural: 6.73, quintiles: 26.42 },
    { key: "education", urbanRural: 3.78, quintiles: 5.99 },
    { key: "demography", urbanRural: 4.43, quintiles: -0.27 },
    { key: "labour", urbanRural: 0.62, quintiles: 4.65 },
    { key: "housing", urbanRural: -0.71, quintiles: -0.2 },
  ],
};
