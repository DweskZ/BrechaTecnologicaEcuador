"""Regenera el CSV consolidado incluyendo todos los indicadores descargados."""

import csv
import hashlib
from pathlib import Path

OUTPUT_DIR = Path("data/raw/banco_mundial")

INDICATORS = [
    ("IT.NET.USER.ZS", "Individuos usando Internet (% de la población)", "TIC"),
    ("IT.CEL.SETS.P2", "Suscripciones a telefonía móvil (por cada 100 personas)", "TIC"),
    ("IT.NET.BBND.P2", "Suscripciones a banda ancha fija (por cada 100 personas)", "TIC"),
    ("NY.GDP.PCAP.CD", "PIB per cápita (USD corrientes)", "Económico"),
    ("SI.POV.DDAY", "Tasa de pobreza (< $2.15/día, % de la población)", "Socioeconómico"),
    ("SE.ADT.LITR.ZS", "Tasa de alfabetización de adultos (% de personas de 15+ años)", "Educación"),
    ("SE.XPD.TOTL.GD.ZS", "Gasto público en educación (% del PIB)", "Educación"),
    ("SL.UEM.TOTL.ZS", "Desempleo total (% de la fuerza laboral, estimación OIT)", "Laboral"),
    ("SP.URB.TOTL.IN.ZS", "Población urbana (% del total)", "Demográfico"),
]

combined_path = OUTPUT_DIR / "ecuador_indicadores_banco_mundial.csv"
total_rows = 0

with open(combined_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["anio", "indicador_codigo", "indicador_nombre", "categoria", "valor"])
    for code, nombre, cat in INDICATORS:
        csv_path = OUTPUT_DIR / f"{code}.csv"
        if not csv_path.exists():
            print(f"  FALTA: {code}")
            continue
        with open(csv_path, "r", encoding="utf-8") as src:
            reader = csv.DictReader(src)
            for row in reader:
                writer.writerow([row["anio"], code, nombre, cat, row["valor"]])
                total_rows += 1

h = hashlib.md5()
with open(combined_path, "rb") as f:
    for chunk in iter(lambda: f.read(8192), b""):
        h.update(chunk)

print(f"CSV consolidado regenerado: {combined_path}")
print(f"Total filas: {total_rows}")
print(f"MD5: {h.hexdigest()}")
