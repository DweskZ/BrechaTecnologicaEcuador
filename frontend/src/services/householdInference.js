const BOOLEAN_FIELDS = ["jefe_ocupado", "jefe_afiliado_seguro", "alguien_estudia", "vivienda_propia"];
const CATEGORY_FIELDS = ["area_label", "provincia", "jefe_sexo", "jefe_nivel_instruccion"];

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function simulateHousehold(profile, year, model) {
  const { rangos, columnas, media, escala, coeficientes } = model;
  const { ingreso_per_capita, jefe_edad, n_miembros, n_menores } = profile;
  const income = clamp(ingreso_per_capita, ...rangos.ingreso_per_capita);
  const age = clamp(jefe_edad, ...rangos.jefe_edad);
  const members = clamp(n_miembros, ...rangos.n_miembros);
  const minors = clamp(n_menores, rangos.n_menores[0], Math.min(rangos.n_menores[1], members));
  const features = {
    log_ingreso: Math.log1p(income),
    jefe_edad: age,
    n_miembros: members,
    n_menores: minors,
  };
  for (const key of BOOLEAN_FIELDS) features[key] = Number(profile[key]);
  for (const key of CATEGORY_FIELDS) features[`${key}_${profile[key]}`] = 1;

  const score = columnas.reduce((sum, name, i) => {
    const standardized = ((features[name] ?? 0) - media[i]) / escala[i];
    return sum + standardized * coeficientes[i];
  }, 0) + model.intercepto;
  const probability = 1 / (1 + Math.exp(-score));
  const usedProfile = { ...profile };
  delete usedProfile.anio;
  return {
    anio: year,
    probabilidad: Number(probability.toFixed(4)),
    base_nacional: Number(model.base_nacional.toFixed(4)),
    diferencia_pp: Number(((probability - model.base_nacional) * 100).toFixed(1)),
    auc: Number(model.auc.toFixed(4)),
    hogares: model.hogares,
    perfil_usado: {
      ...usedProfile,
      ingreso_per_capita: income,
      jefe_edad: Math.trunc(age),
      n_miembros: Math.trunc(members),
      n_menores: Math.trunc(minors),
    },
  };
}
