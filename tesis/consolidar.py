"""Consolida los capítulos de tesis/ en TESIS-COMPLETA.md (equivalente a consolidar.ps1, sin PowerShell).

Uso: .venv/bin/python tesis/consolidar.py
"""
from datetime import date
from pathlib import Path

BASE = Path(__file__).resolve().parent
ARCHIVOS = [
    "00-portada-preliminares.md",
    "01-capitulo1-introduccion-problema.md",
    "02-capitulo2-marco-teorico.md",
    "03-capitulo3-propuesta.md",
    "04-capitulo4-resultados.md",
    "05-capitulo5-conclusiones.md",
    "06-referencias.md",
    "07-anexos.md",
]
cabecera = f"""# Documento consolidado de tesis

> **Título:** Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador
> **Autores:** Luis Emilio Figueroa Arteaga · Carlos Chile Silva · **Institución:** ULEAM
> **Generado:** {date.today().isoformat()} — consolidación automática de los capítulos en `tesis/`.
> Para editar, modifique el archivo de capítulo correspondiente y vuelva a ejecutar `consolidar.ps1` o `consolidar.py`.

---

"""
partes = [cabecera]
for f in ARCHIVOS:
    partes.append(f"\n\n---\n\n<!-- origen: {f} -->\n\n")
    partes.append((BASE / f).read_text(encoding="utf-8").rstrip("\n") + "\n")
(BASE / "TESIS-COMPLETA.md").write_text("".join(partes), encoding="utf-8")
print("OK TESIS-COMPLETA.md")
