# -*- coding: utf-8 -*-
"""
Genera TESIS.docx consolidando los markdown de la carpeta tesis/
con la estructura de una tesis de pregrado ULEAM (APA 7).
"""
import os
import re
from docx import Document
from docx.shared import Pt, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

BASE = os.path.dirname(os.path.abspath(__file__))

ORDEN = [
    "00-portada-preliminares.md",
    "01-introduccion.md",
    "02-capitulo1-problema.md",
    "03-capitulo2-marco-teorico.md",
    "04-capitulo3-metodologia.md",
    "05-capitulo4-resultados.md",
    "06-capitulo5-discusion.md",
    "07-conclusiones-recomendaciones.md",
    "08-referencias.md",
    "09-anexos.md",
]

FUENTE = "Times New Roman"
doc = Document()

normal = doc.styles["Normal"]
normal.font.name = FUENTE
normal.font.size = Pt(12)
normal._element.rPr.rFonts.set(qn("w:eastAsia"), FUENTE)
pf = normal.paragraph_format
pf.line_spacing = 1.5
pf.space_after = Pt(0)
pf.space_before = Pt(0)

for sec in doc.sections:
    sec.top_margin = Cm(2.5)
    sec.bottom_margin = Cm(2.5)
    sec.left_margin = Cm(3.0)
    sec.right_margin = Cm(2.5)


def add_run_rich(par, text):
    """Interpreta **bold**, *italic* y _italic_ simplisticamente."""
    # primero bold
    parts = re.split(r"(\*\*[^*]+\*\*)", text)
    for part in parts:
        if not part:
            continue
        if part.startswith("**") and part.endswith("**"):
            run = par.add_run(part[2:-2])
            run.bold = True
        else:
            sub = re.split(r"(\*[^*]+\*)", part)
            for s in sub:
                if not s:
                    continue
                if s.startswith("*") and s.endswith("*") and len(s) > 2:
                    run = par.add_run(s[1:-1])
                    run.italic = True
                else:
                    par.add_run(s)


def add_paragraph(text, style=None, align=None, first_indent=None, space_after=None, hanging=None):
    p = doc.add_paragraph(style=style)
    if align is not None:
        p.alignment = align
    fmt = p.paragraph_format
    if first_indent is not None:
        fmt.first_line_indent = Cm(first_indent)
    if hanging is not None:
        fmt.left_indent = Cm(hanging)
        fmt.first_line_indent = Cm(-hanging)
    if space_after is not None:
        fmt.space_after = Pt(space_after)
    add_run_rich(p, text)
    return p


def heading(text, level):
    # Se asigna el estilo "Heading N" nativo de Word (ademas del formato manual
    # de abajo) para que el campo TOC y el panel de navegacion puedan
    # encontrar los titulos; el formato de caracter explicito sobrescribe la
    # apariencia por defecto del estilo, asi que el aspecto visual no cambia.
    p = doc.add_paragraph(style=f"Heading {level}")
    p.paragraph_format.space_before = Pt(18 if level == 1 else 12)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.keep_with_next = True
    if level == 1:
        p.paragraph_format.page_break_before = True
    run = p.add_run(text)
    run.bold = True
    run.font.name = FUENTE
    if level == 1:
        run.font.size = Pt(16)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    elif level == 2:
        run.font.size = Pt(14)
    else:
        run.font.size = Pt(12)
        run.italic = True
    return p


def add_toc(doc):
    """Inserta un campo TOC nativo de Word (indice de 3 niveles).

    Word recalcula el indice (con numeros de pagina reales) la primera vez
    que se abre el documento, gracias a `settings.xml` (ver
    `enable_update_fields_on_open`). Antes de esa actualizacion se muestra el
    texto placeholder.
    """
    p = doc.add_paragraph()
    run = p.add_run()
    r = run._r

    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = 'TOC \\o "1-3" \\h \\z \\u'
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    placeholder = OxmlElement("w:t")
    placeholder.text = "Actualice el campo (clic derecho -> Actualizar campos) para generar el indice."
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")

    r.append(fld_begin)
    r.append(instr)
    r.append(fld_sep)
    r.append(placeholder)
    r.append(fld_end)
    return p


def enable_update_fields_on_open(doc):
    """Indica a Word que recalcule todos los campos (el TOC incluido) al abrir."""
    element = OxmlElement("w:updateFields")
    element.set(qn("w:val"), "true")
    doc.settings.element.append(element)


def add_table(rows):
    """rows: lista de listas de celdas (strings). La primera fila es encabezado."""
    if not rows:
        return
    ncols = len(rows[0])
    table = doc.add_table(rows=len(rows), cols=ncols)
    table.style = "Light Grid Accent 1"
    for i, row in enumerate(rows):
        for j, cell_text in enumerate(row):
            cell = table.cell(i, j)
            cell.text = ""
            p = cell.paragraphs[0]
            p.paragraph_format.line_spacing = 1.0
            if i == 0:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            add_run_rich(p, cell_text)
            if i == 0:
                for r in p.runs:
                    r.bold = True
    # tamaño de fuente de tabla
    for row in table.rows:
        for cell in row.cells:
            for p in cell.paragraphs:
                for r in p.runs:
                    r.font.size = Pt(10)
                    r.font.name = FUENTE


def parse_table(lines, idx):
    """Consume un bloque de tabla markdown desde idx. Devuelve (rows, nuevo_idx)."""
    rows = []
    while idx < len(lines) and lines[idx].strip().startswith("|"):
        line = lines[idx].strip()
        # saltar fila separadora |---|---|
        if re.match(r"^\|[\s\-:|]+\|\s*$", line):
            idx += 1
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        rows.append(cells)
        idx += 1
    return rows, idx


IMG_RE = re.compile(r"^!\[[^\]]*\]\(([^)]+)\)$")


def add_image(rel_path):
    """Inserta una figura centrada, ajustada al ancho util de la pagina."""
    full_path = os.path.join(BASE, rel_path)
    if not os.path.exists(full_path):
        print(f"[AVISO] Imagen no encontrada, se omite: {rel_path}")
        return
    doc.add_picture(full_path, width=Cm(15.5))
    doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER


def add_code_block(code_lines):
    """Bloque de codigo/formula: fuente monoespaciada, sin sangria, sin justificar."""
    for code_line in code_lines:
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Cm(0.5)
        p.paragraph_format.space_after = Pt(0)
        run = p.add_run(code_line if code_line else " ")
        run.font.name = "Consolas"
        run.font.size = Pt(9.5)
        run._element.rPr.rFonts.set(qn("w:eastAsia"), "Consolas")


def render_file(path, is_portada=False, is_referencias=False):
    with open(path, encoding="utf-8") as f:
        lines = f.read().split("\n")

    i = 0
    in_lista = False
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        # saltar líneas vacías
        if not stripped:
            in_lista = False
            i += 1
            continue

        # imagen markdown -> figura incrustada
        m = IMG_RE.match(stripped)
        if m:
            add_image(m.group(1))
            in_lista = False
            i += 1
            continue

        # bloque de codigo/formula (```...```)
        if stripped.startswith("```"):
            i += 1
            code_lines = []
            while i < len(lines) and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i].rstrip())
                i += 1
            i += 1  # saltar el cierre ```
            add_code_block(code_lines)
            in_lista = False
            continue

        # blockquote -> nota en cursiva (se omite si es metadata del skill)
        if stripped.startswith(">"):
            # unir bloque entero
            block = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                block.append(lines[i].strip()[1:].strip())
                i += 1
            texto = " ".join(b for b in block if b)
            if not texto:
                continue
            # el marcador del indice general se reemplaza por el campo TOC real
            if "Se genera automáticamente" in texto:
                add_toc(doc)
                continue
            # omitir notas administrativas del skill
            skip = ["PENDIENTE", "INSERTAR",
                    "El número de página", "OPCIONAL"]
            if any(s in texto for s in skip) and "Elaboración propia" not in texto and "Tabla" not in texto and "Figura" not in texto:
                continue
            # captions de tablas/figuras en cursiva centrado
            if texto.startswith("**Tabla") or texto.startswith("**Figura") or texto.startswith("Tabla") or texto.startswith("Figura"):
                p = doc.add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                p.paragraph_format.space_before = Pt(6)
                p.paragraph_format.space_after = Pt(3)
                add_run_rich(p, texto)
                continue
            # resto: nota en cursiva
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Cm(1.0)
            run = p.add_run(texto)
            run.italic = True
            run.font.size = Pt(10)
            continue

        # encabezados
        if stripped.startswith("#"):
            m = re.match(r"^(#{1,6})\s+(.*)$", stripped)
            level = len(m.group(1))
            text = m.group(2).strip()
            heading(text, min(level, 3))
            in_lista = False
            i += 1
            continue

        # tabla
        if stripped.startswith("|") and "|" in stripped[1:]:
            rows, i = parse_table(lines, i)
            add_table(rows)
            in_lista = False
            continue

        # separador horizontal
        if stripped == "---":
            in_lista = False
            i += 1
            continue

        # lista con viñetas
        m = re.match(r"^[-*]\s+(.*)$", stripped)
        if m:
            p = doc.add_paragraph(style="List Bullet")
            add_run_rich(p, m.group(1))
            in_lista = True
            i += 1
            continue

        # lista numerada
        m = re.match(r"^(\d+)\.\s+(.*)$", stripped)
        if m:
            p = doc.add_paragraph(style="List Number")
            add_run_rich(p, m.group(2))
            in_lista = True
            i += 1
            continue

        # div align center (portada) - ignorar etiquetas html
        if stripped.startswith("<div") or stripped.startswith("</div"):
            i += 1
            continue

        # párrafo normal
        p = doc.add_paragraph()
        if is_referencias:
            # APA 7: sangria francesa, alineado a la izquierda (sin justificar
            # ni sangria de primera linea).
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.left_indent = Cm(1.27)
            p.paragraph_format.first_line_indent = Cm(-1.27)
            p.paragraph_format.space_after = Pt(8)
        else:
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            p.paragraph_format.first_line_indent = Cm(1.25)
        add_run_rich(p, stripped)
        in_lista = False
        i += 1


for fname in ORDEN:
    path = os.path.join(BASE, fname)
    render_file(path, is_referencias=(fname == "08-referencias.md"))

enable_update_fields_on_open(doc)

out = os.path.join(BASE, "TESIS.docx")
doc.save(out)
print("Generado:", out)