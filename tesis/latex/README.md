# Tesis en LaTeX

Versión LaTeX del documento de tesis. Sustituye al flujo de Word (`generar_word.py`).
Referencias en APA 7 automáticas vía `biblatex-apa` + `biber`.

## Estructura

```
latex/
├── main.tex                     # documento maestro (portada, índices, \input de capítulos, bibliografía)
├── referencias.bib              # 42 referencias en BibTeX (fuente única de citas)
├── capitulos/
│   └── 01-introduccion.tex      # PRUEBA convertida (las demás se agregan al confirmar que compila)
└── README.md
```

Las figuras se reutilizan desde `../figuras/` (ver `\graphicspath` en `main.tex`).

## Requisitos (instalar una vez)

No hay LaTeX instalado en el equipo. Opciones:

- **TinyTeX (liviano, recomendado):**
  ```bash
  # macOS
  curl -sL "https://yihui.org/tinytex/install-bin-unix.sh" | sh
  tlmgr install biblatex biblatex-apa biber booktabs csquotes ragged2e babel-spanish
  ```
- **MacTeX (completo, ~4 GB):** https://www.tug.org/mactex/

## Compilar

Desde la carpeta `latex/`:

```bash
latexmk -pdf main.tex          # opción simple (corre biber automáticamente)
```

o manualmente:

```bash
pdflatex main
biber main
pdflatex main
pdflatex main
```

El PDF resultante es `main.pdf`.

## Estado de la conversión

- [x] Andamiaje (`main.tex`), preámbulo, portada, índices.
- [x] `referencias.bib` — 42 referencias.
- [x] Capítulo de prueba: Introducción.
- [ ] Capítulos 00 (preliminares/resumen), 02–08 — pendientes de convertir.

## Notas

- **Confirmar con el tutor** que ULEAM acepta un PDF generado en LaTeX (las páginas
  preliminares de certificación/autoría suelen tener formato institucional oficial).
- Las siglas institucionales (CEPAL, INEC, ITU, MINTEL, ULEAM, FMI) usan `shortauthor`
  en el `.bib` para que APA muestre la sigla; ajustar si el tutor prefiere el nombre completo.
- Los datos administrativos de la portada (facultad, carrera, título, tutor) están como
  `[marcadores]` en `main.tex` — completarlos antes de la entrega.
- Las referencias cruzadas internas (§X.Y) están como texto hasta convertir todos los
  capítulos y colocar sus `\label`.
