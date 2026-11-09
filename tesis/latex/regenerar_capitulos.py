#!/usr/bin/env python3
"""Regenera los capítulos LaTeX desde los Markdown canónicos (español, cinco capítulos).

Uso (desde tesis/latex): python3 regenerar_capitulos.py
"""
import importlib.util
from pathlib import Path

AQUI = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("conv", AQUI / "convert-md-to-tex.py")
conv = importlib.util.module_from_spec(spec)
spec.loader.exec_module(conv)

MAPA = [
    ("01-capitulo1-introduccion-problema.md", "01-introduccion.tex"),
    ("02-capitulo2-marco-teorico.md", "03-marco-teorico.tex"),
    ("03-capitulo3-propuesta.md", "04-metodologia.tex"),
    ("04-capitulo4-resultados.md", "05-resultados.tex"),
    ("05-capitulo5-conclusiones.md", "08-conclusiones.tex"),
    ("07-anexos.md", "09-anexos.tex"),
]
for md, tex in MAPA:
    conv.convert(str(AQUI.parent / md), str(AQUI / "capitulos" / tex))
