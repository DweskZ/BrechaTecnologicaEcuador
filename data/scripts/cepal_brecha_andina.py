"""Reconstruye data/processed/cepal_brecha_andina.csv desde la API pública de CEPALSTAT.

Indicadores armonizados (CEPAL, ODD sobre la base de BADEHOG):
  4891 = hogares con acceso a Internet por zona (urbano / rural / total)
  4052 = hogares con acceso a Internet por quintil de ingreso
Países: Ecuador, Colombia, Perú, Bolivia, Chile y agregado ALC.
Escribe además data/logs/cepal_brecha_andina.json (fecha de consulta, last_update, fuente).
"""
import csv
import json
import urllib.request
from datetime import date
from pathlib import Path

API = "https://api-cepalstat.cepal.org/cepalstat/api/v1/indicator/{id}/data?lang=es&format=json&in=1"
INDICADORES = {4891: "zona", 4052: "quintil"}
PAISES = {"Ecuador": "ECU", "Colombia": "COL", "Perú": "PER",
          "Bolivia (Estado Plurinacional de)": "BOL", "Chile": "CHL",
          "América Latina y el Caribe": "LAC"}
ROOT = Path(__file__).resolve().parents[2]


def fetch(ind):
    with urllib.request.urlopen(API.format(id=ind), timeout=60) as r:
        return json.load(r)["body"]


def main():
    rows, log = [], {"fecha_consulta": date.today().isoformat(), "api": API, "indicadores": {}}
    for ind in INDICADORES:
        b = fetch(ind)
        meta = b["metadata"]
        fuentes = {s["id"]: s.get("description", "") for s in b["sources"]}
        dims = {d["id"]: {m["id"]: m["name"] for m in d["members"]} for d in b["dimensions"]}
        dnames = {d["id"]: d["name"] for d in b["dimensions"]}
        pid = next(i for i, n in dnames.items() if n.startswith("País"))
        aid = next(i for i, n in dnames.items() if n.startswith("Años"))
        otro = next(i for i in dnames if i not in (pid, aid))
        for r in b["data"]:
            pais = dims[pid][r[f"dim_{pid}"]]
            if pais not in PAISES:
                continue
            rows.append({"indicador_id": ind, "pais": pais.replace(" (Estado Plurinacional de)", ""),
                         "iso3": PAISES[pais], "anio": dims[aid][r[f"dim_{aid}"]],
                         "desagregacion": dims[otro][r[f"dim_{otro}"]], "valor": r["value"],
                         "fuente": fuentes.get(r["source_id"], "")})
        log["indicadores"][ind] = {"nombre": meta["indicator_name"], "last_update": meta["last_update"],
                                   "unidad": meta["unit"], "fuentes": list(fuentes.values())}
    rows.sort(key=lambda r: (r["indicador_id"], r["pais"], r["desagregacion"], r["anio"]))
    out = ROOT / "data/processed/cepal_brecha_andina.csv"
    with out.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["indicador_id", "pais", "iso3", "anio", "desagregacion", "valor", "fuente"])
        w.writeheader(); w.writerows(rows)
    log["filas"] = len(rows)
    (ROOT / "data/logs/cepal_brecha_andina.json").write_text(json.dumps(log, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{len(rows)} filas -> {out}")


if __name__ == "__main__":
    main()
