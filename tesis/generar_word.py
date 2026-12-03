# -*- coding: utf-8 -*-
"""
Genera TESIS.docx consolidando los markdown de la carpeta tesis/
con la estructura de una tesis de pregrado ULEAM (APA 7).
"""
import os
import re
from docx import Document
from docx.shared import Pt, Cm
from docx.shared import RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from PIL import Image

BASE = os.path.dirname(os.path.abspath(__file__))

ORDEN = [
    "00-portada-preliminares.md",
    "01-capitulo1-introduccion-problema.md",  # Capítulo I — Introducción y problema
    "02-capitulo2-marco-teorico.md",          # Capítulo II — Marco teórico
    "03-capitulo3-propuesta.md",              # Capítulo III — Propuesta (metodología + producto)
    "04-capitulo4-resultados.md",             # Capítulo IV — Resultados y discusión
    "05-capitulo5-conclusiones.md",           # Capítulo V — Conclusiones y recomendaciones
    "06-referencias.md",
    "07-anexos.md",
]

ORDEN_MINIMO = [
    "00-portada-preliminares.md",
    "01-capitulo1-introduccion-problema.md",
    "03-capitulo3-propuesta.md",
    "04-capitulo4-resultados.md",
    "05-capitulo5-conclusiones.md",
    "06-referencias.md",
]

ORDEN_ULTRA = [
    "10-version-20paginas.md",
]

ORDEN_APA70 = [os.environ.get("TESIS_APA70_SOURCE", "TESIS-ESTUDIANTES-SOFTWARE.md")]

FUENTE = "Times New Roman"
# La versión predeterminada usa APA 7 y no supera 70 páginas.
# TESIS_APA70=0 conserva las versiones históricas completa y compacta.
COMPACTO = os.environ.get("TESIS_COMPACTO", "1") == "1"
MINIMO = os.environ.get("TESIS_MINIMO") == "1"
ULTRA = os.environ.get("TESIS_ULTRA") == "1"
APA70 = os.environ.get("TESIS_APA70", "1") == "1"
JUSTIFICAR = os.environ.get("TESIS_JUSTIFICAR", "0") == "1"
doc = Document()
TABLE_COUNT = 0

normal = doc.styles["Normal"]
normal.font.name = FUENTE
normal.font.size = Pt(12 if APA70 else (10 if MINIMO else (11 if COMPACTO else 12)))
normal._element.rPr.rFonts.set(qn("w:eastAsia"), FUENTE)
pf = normal.paragraph_format
pf.line_spacing = 2.0 if APA70 else (1.0 if MINIMO else (1.15 if COMPACTO else 2.0))
pf.space_after = Pt(0)
pf.space_before = Pt(0)

for sec in doc.sections:
    margin = Cm(2.54 if APA70 else (1.7 if MINIMO else (2.0 if COMPACTO else 2.54)))
    sec.top_margin = margin
    sec.bottom_margin = margin
    sec.left_margin = margin
    sec.right_margin = margin


def add_url(par, url):
    """Inserta un enlace real conservando la URL visible en la bibliografía."""
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), par.part.relate_to(url, RT.HYPERLINK, is_external=True))
    run = OxmlElement("w:r")
    props = OxmlElement("w:rPr")
    color = OxmlElement("w:color")
    color.set(qn("w:val"), "0563C1")
    props.append(color)
    underline = OxmlElement("w:u")
    underline.set(qn("w:val"), "single")
    props.append(underline)
    run.append(props)
    value = OxmlElement("w:t")
    # Word no parte de forma fiable algunas URL largas: puede sacarlas del
    # margen y recortar caracteres en el PDF. Los puntos de corte son invisibles
    # y solo afectan al texto mostrado; el destino del enlace sigue intacto.
    displayed = []
    since_break = 0
    for char in url:
        displayed.append(char)
        since_break += 1
        if char in "/-_." or since_break >= 24:
            displayed.append("\u200b")
            since_break = 0
    value.text = "".join(displayed)
    run.append(value)
    hyperlink.append(run)
    par._p.append(hyperlink)


def add_run_rich(par, text, link_urls=False):
    """Interpreta **bold**, *italic* y _italic_ simplisticamente."""
    text = re.sub(r"`([^`]+)`", r"\1", text)
    text = re.sub(r"\[([^]]+)\]\(([^)]+)\)", r"\1 (\2)", text)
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
                elif link_urls:
                    for fragment in re.split(r"(https?://\S+)", s):
                        if fragment.startswith(("https://", "http://")):
                            url = fragment.rstrip(".,")
                            add_url(par, url)
                            if len(url) < len(fragment):
                                par.add_run(fragment[len(url):])
                        elif fragment:
                            par.add_run(fragment)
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


def heading(text, level, page_break=False):
    # Se asigna el estilo "Heading N" nativo de Word (ademas del formato manual
    # de abajo) para que el campo TOC y el panel de navegacion puedan
    # encontrar los titulos; el formato de caracter explicito sobrescribe la
    # apariencia por defecto del estilo, asi que el aspecto visual no cambia.
    should_page_break = level == 1 and any(p.text.strip() for p in doc.paragraphs)
    is_body_title = APA70 and text.startswith("Analítica de datos sobre factores socioeconómicos")
    p = doc.add_paragraph(style="Title" if is_body_title else f"Heading {level}")
    p.paragraph_format.space_before = Pt(0 if APA70 else (6 if MINIMO else (10 if COMPACTO else (18 if level == 1 else 12))))
    p.paragraph_format.space_after = Pt(0 if APA70 else (2 if MINIMO else (3 if COMPACTO else 6)))
    p.paragraph_format.keep_with_next = True
    chapter_new_page = os.environ.get("TESIS_CHAPTER_NEW_PAGE", "0") == "1"
    if APA70 and level == 1 and (
        text in ("Resumen", "Referencias", "Bibliografía")
        or is_body_title
        or (chapter_new_page and text.startswith("Capítulo "))
    ):
        p.paragraph_format.page_break_before = True
    elif (level == 1 or page_break) and not APA70:
        p.paragraph_format.page_break_before = should_page_break or page_break
    run = p.add_run(text)
    run.bold = True
    run.font.name = FUENTE
    run.font.color.rgb = RGBColor(0, 0, 0)
    if level == 1:
        run.font.size = Pt(12 if APA70 else (12 if MINIMO else (13 if COMPACTO else 16)))
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    elif level == 2:
        run.font.size = Pt(12 if APA70 else (10 if MINIMO else (11 if COMPACTO else 14)))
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
    instr.text = 'TOC \\o "1-2" \\h \\z \\u'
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
    global TABLE_COUNT
    if not rows:
        return
    TABLE_COUNT += 1
    ncols = len(rows[0])
    table = doc.add_table(rows=len(rows), cols=ncols)
    if not APA70:
        table.style = "Light Grid Accent 1"
    for i, row in enumerate(rows):
        for j, cell_text in enumerate(row):
            cell = table.cell(i, j)
            cell.text = ""
            p = cell.paragraphs[0]
            p.paragraph_format.line_spacing = 1.0 if APA70 else 1.0
            if APA70 and TABLE_COUNT in (2, 3, 8, 10, 12):
                p.paragraph_format.keep_with_next = True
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
                    r.font.size = Pt(9 if APA70 else (7 if MINIMO else (7.5 if COMPACTO else 10)))
                    r.font.name = FUENTE
    if APA70:
        # APA 7: solo tres reglas horizontales, sin cuadrícula vertical.
        for row_index, row in enumerate(table.rows):
            row_props = row._tr.get_or_add_trPr()
            row_props.append(OxmlElement("w:cantSplit"))
            if row_index == 0:
                row_props.append(OxmlElement("w:tblHeader"))
            for cell in row.cells:
                tc_pr = cell._tc.get_or_add_tcPr()
                borders = OxmlElement("w:tcBorders")
                if row_index == 0:
                    for edge in ("top", "bottom"):
                        el = OxmlElement(f"w:{edge}")
                        el.set(qn("w:val"), "single")
                        el.set(qn("w:sz"), "6")
                        borders.append(el)
                if row_index == len(table.rows) - 1:
                    el = OxmlElement("w:bottom")
                    el.set(qn("w:val"), "single")
                    el.set(qn("w:sz"), "6")
                    borders.append(el)
                tc_pr.append(borders)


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
    with Image.open(full_path) as im:
        aspect = im.width / im.height
    # En APA 7 el cuerpo va a doble espacio: una figura a ancho completo ocupa
    # media pagina y arrastra saltos que dejan planas en blanco, asi que se
    # acota el ancho para que figura y texto convivan en la misma pagina.
    max_width = 12.5 if APA70 else (8.5 if MINIMO else (10.5 if COMPACTO else 15.5))
    max_height = 17.5 if "anexo_g" in rel_path.replace("\\", "/") else 20.0
    width = min(max_width, max_height * aspect)
    doc.add_picture(full_path, width=Cm(width))
    doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER


def add_code_block(code_lines):
    """Bloque de codigo/formula: fuente monoespaciada, sin sangria, sin justificar."""
    for code_line in code_lines:
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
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
    in_cover = False
    pending_figure_note = None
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
            if APA70 and pending_figure_note:
                note = doc.add_paragraph()
                note.alignment = WD_ALIGN_PARAGRAPH.LEFT
                note.add_run("Nota.").italic = True
                note.add_run(" " + pending_figure_note)
                pending_figure_note = None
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
            skip_internal = [
                "Extensión orientativa",
                "Extension orientativa",
                "Verificación de trazabilidad",
                "Verificacion de trazabilidad",
                "Instrumentos, tablas extensas",
                "PENDIENTE",
                "INSERTAR",
                "OPCIONAL",
            ]
            if any(s in texto for s in skip_internal):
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
                if APA70:
                    match = re.match(r"\*\*(Tabla|Figura)\s+(\d+)\.\*\*\s+\*(.*?)\*(.*)", texto)
                    if match:
                        kind, number, title, trailing = match.groups()
                        number_par = doc.add_paragraph()
                        number_par.paragraph_format.keep_with_next = True
                        number_par.add_run(f"{kind} {number}").bold = True
                        title_par = doc.add_paragraph()
                        title_par.paragraph_format.keep_with_next = True
                        title_par.add_run(title.rstrip(".")).italic = True
                        if kind == "Figura" and "Nota." in trailing:
                            pending_figure_note = re.sub(r"[\*\s]+$", "", trailing.split("Nota.", 1)[1]).strip()
                        continue
                p = doc.add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT if APA70 else WD_ALIGN_PARAGRAPH.CENTER
                p.paragraph_format.keep_with_next = True
                if texto.startswith(("**Figura G", "Figura G")):
                    p.paragraph_format.page_break_before = True
                p.paragraph_format.space_before = Pt(0 if APA70 else 6)
                p.paragraph_format.space_after = Pt(0 if APA70 else 3)
                add_run_rich(p, texto)
                continue
            # resto: nota en cursiva
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY if JUSTIFICAR else (WD_ALIGN_PARAGRAPH.LEFT if APA70 else WD_ALIGN_PARAGRAPH.JUSTIFY)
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
            if APA70 and text in ("Referencias", "Bibliografía"):
                is_referencias = True
            heading(text, min(level, 3), page_break=is_portada and text.startswith("Certificación del director"))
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
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY if JUSTIFICAR else (WD_ALIGN_PARAGRAPH.LEFT if APA70 else WD_ALIGN_PARAGRAPH.JUSTIFY)
            add_run_rich(p, m.group(1))
            in_lista = True
            i += 1
            continue

        # lista numerada
        m = re.match(r"^(\d+)\.\s+(.*)$", stripped)
        if m:
            p = doc.add_paragraph(style="List Number")
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY if JUSTIFICAR else (WD_ALIGN_PARAGRAPH.LEFT if APA70 else WD_ALIGN_PARAGRAPH.JUSTIFY)
            add_run_rich(p, m.group(2))
            in_lista = True
            i += 1
            continue

        # div align center (portada) - ignorar etiquetas html
        if stripped.startswith("<div"):
            in_cover = is_portada
            i += 1
            continue
        if stripped.startswith("</div"):
            in_cover = False
            i += 1
            continue

        if in_cover:
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_after = Pt(7)
            add_run_rich(p, stripped)
            i += 1
            continue

        # Un párrafo Markdown puede ocupar varias líneas de origen. Unirlas
        # evita saltos artificiales y conserva el formato en línea completo.
        paragraph_lines = [stripped]
        i += 1
        while i < len(lines):
            next_line = lines[i].strip()
            if (not next_line or next_line.startswith(("#", ">", "```", "|", "---", "<div", "</div"))
                    or IMG_RE.match(next_line)
                    or re.match(r"^(?:[-*]|\d+\.)\s+", next_line)):
                break
            paragraph_lines.append(next_line)
            i += 1
        p = doc.add_paragraph()
        if is_referencias:
            # La bibliografía mantiene sangría francesa y alineación izquierda para evitar huecos en las URL.
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.left_indent = Cm(1.27)
            p.paragraph_format.first_line_indent = Cm(-1.27)
            p.paragraph_format.space_after = Pt(0 if APA70 else 8)
        else:
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY if JUSTIFICAR else (WD_ALIGN_PARAGRAPH.LEFT if APA70 else WD_ALIGN_PARAGRAPH.JUSTIFY)
            p.paragraph_format.first_line_indent = Cm(1.27 if APA70 else 1.25)
        paragraph_text = " ".join(paragraph_lines)
        if APA70 and paragraph_text.startswith("*Nota.*"):
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY if JUSTIFICAR else WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.first_line_indent = Cm(0)
            p.add_run("Nota.").italic = True
            add_run_rich(p, " " + paragraph_text[len("*Nota.*"):].strip())
        else:
            add_run_rich(p, paragraph_text, link_urls=is_referencias)
        in_lista = False


if APA70:
    title = "Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador"
    def cover_line(value, *, bold=False, before=0, after=0, size=12):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.space_before = Pt(before)
        p.paragraph_format.space_after = Pt(after)
        p.paragraph_format.keep_with_next = False
        run = p.add_run(value)
        run.bold = bold
        run.font.name = FUENTE
        run.font.size = Pt(size)
        return p

    cover_line("UNIVERSIDAD LAICA ELOY ALFARO DE MANABÍ", bold=True, after=8)
    cover_line("Facultad de Ciencias de la Vida y Tecnologías", after=3)
    cover_line("Carrera de Ingeniería en Software")

    cover_line("TRABAJO DE INTEGRACIÓN CURRICULAR", bold=True, before=78, after=25)
    cover_line(title, bold=True, size=14, after=62)

    cover_line("Autores", bold=True, after=7)
    cover_line("Luis Emilio Figueroa Arteaga")
    cover_line("Carlos Chile Silva", after=20)
    cover_line("Tutor", bold=True, after=7)
    cover_line("Ing. Jorge Sergio Herrera Tapia")
    cover_line("2026", before=66)

    header = doc.sections[0].header.paragraphs[0]
    header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    field = OxmlElement("w:fldSimple")
    field.set(qn("w:instr"), "PAGE")
    header._p.append(field)

    index_heading = doc.add_paragraph()
    index_heading.alignment = WD_ALIGN_PARAGRAPH.CENTER
    index_heading.paragraph_format.page_break_before = True
    index_heading.add_run("Índice").bold = True
    add_toc(doc)

for fname in (ORDEN_APA70 if APA70 else (ORDEN_ULTRA if ULTRA else (ORDEN_MINIMO if MINIMO else ORDEN))):
    path = os.path.join(BASE, fname)
    render_file(path, is_portada=(fname == "00-portada-preliminares.md"), is_referencias=(fname == "06-referencias.md"))

if APA70:
    for index, paragraph in enumerate(doc.paragraphs):
        if paragraph.text == "Resumen" and index + 1 < len(doc.paragraphs):
            doc.paragraphs[index + 1].paragraph_format.first_line_indent = Cm(0)

enable_update_fields_on_open(doc)

out = os.environ.get("TESIS_DOCX_OUT") or os.path.join(BASE, "TESIS.docx")
doc.save(out)
print("Generado:", out)

