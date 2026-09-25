# Tesis en LaTeX

Versión LaTeX del documento de tesis. Sustituye al flujo de Word (`generar_word.py`).
Referencias en APA 7 automáticas vía `biblatex-apa` + `biber`.

## Estructura

```
latex/
├── main.tex                     # documento maestro (portada, índices, \input de capítulos, bibliografía)
├── referencias.bib              # referencias en BibTeX
├── capitulos/                   # capítulos convertidos del texto principal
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
- [x] Preliminares, capítulos 01–09 y bibliografía enlazados en `main.tex`.
- [ ] Compilación completa y revisión visual del PDF LaTeX aún no verificadas en este equipo.

## Notas

- **Confirmar con el tutor** que ULEAM acepta un PDF generado en LaTeX (las páginas
  preliminares de certificación/autoría suelen tener formato institucional oficial).
- Las siglas institucionales (CEPAL, INEC, ITU, MINTEL, ULEAM, FMI) usan `shortauthor`
  en el `.bib` para que APA muestre la sigla; ajustar si el tutor prefiere el nombre completo.
- El nombre del tutor, las cédulas, las firmas y la integración del tribunal siguen
  pendientes de confirmación en los preliminares.
- Las referencias cruzadas internas (§X.Y) están como texto hasta convertir todos los
  capítulos y colocar sus `\label`.
