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

Se compiló con TinyTeX (`~/Library/TinyTeX`). Si falta, opciones:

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
- [x] `referencias.bib` — 75 referencias (las mismas de `../06-referencias.md`).
- [x] Preliminares, capítulos 01–09 y bibliografía enlazados en `main.tex`.
- [x] Compilación completa (151 páginas, sin citas ni referencias indefinidas) verificada con TinyTeX el 13 de noviembre de 2026. Regenerar con `python3 regenerar_capitulos.py` (requiere pandoc en la ruta de `convert-md-to-tex.py`); `preambulo/preliminares.md` se obtiene de `../00-portada-preliminares.md` y se convierte con la misma función.
- Si `biber` falla con `extracting arm64 binary with lipo failed`, extraer el binario (`lipo <TinyTeX>/bin/universal-darwin/biber -thin arm64 -output biber-arm64`) y ejecutarlo directamente.

## Notas

- **Confirmar con el tutor** que ULEAM acepta un PDF generado en LaTeX (las páginas
  preliminares de certificación/autoría suelen tener formato institucional oficial).
- Las siglas institucionales (CEPAL, INEC, ITU, MINTEL, ULEAM, FMI) usan `shortauthor`
  en el `.bib` para que APA muestre la sigla; ajustar si el tutor prefiere el nombre completo.
- El nombre del tutor, las cédulas, las firmas y la integración del tribunal siguen
  pendientes de confirmación en los preliminares.
- Las referencias cruzadas internas (§X.Y) están como texto hasta convertir todos los
  capítulos y colocar sus `\label`.
