#!/usr/bin/env python3
"""Convierte un capítulo Markdown de la tesis a LaTeX (pandoc) y transforma
las citas de texto plano a \\parencite/\\textcite (biblatex), anclando en los
apellidos reales del .bib para no tocar paréntesis que no son citas."""
import re, subprocess, sys

PANDOC = "/Users/figueroa/.local/pandoc/pandoc-3.10-arm64/bin/pandoc"
A = r"\s+(?:\\&|&|y)\s+"  # separador de autores (pandoc escapa & como \&)

AUTHORS = [
 (r"Hilbert", {"2011": "hilbert2011"}),
 (r"van\s+Dijk", {"2020": "vandijk2020"}),
 (r"Norris", {"2001": "norris2001"}),
 (rf"Chinn{A}Fairlie", {"2007": "chinnfairlie2007"}),
 (rf"Močnik{A}Širec", {"2010": "mocniksirec2010"}),
 (rf"Vicente{A}López", {"2011": "vicentelopez2011"}),
 (r"Cruz-Jesus", {"2016": "cruzjesus2016"}),
 (r"Botello-Peñaloza", {"2015": "botello2015"}),
 (r"Scheerder", {"2017": "scheerder2017"}),
 (r"Hargittai", {"2002": "hargittai2002"}),
 (rf"Hyndman{A}Athanasopoulos", {"2021": "hyndman2021"}),
 (rf"Draper{A}Smith", {"1998": "drapersmith1998"}),
 (rf"Gujarati{A}Porter", {"2009": "gujarati2009"}),
 (r"Holt", {r"1957/2004": "holt2004"}),
 (r"Hosmer", {"2013": "hosmer2013"}),
 (r"James", {"2021": "james2021"}),
 (r"Breiman", {"2001": "breiman2001"}),
 (r"MacQueen", {"1967": "macqueen1967"}),
 (r"Rousseeuw", {"1987": "rousseeuw1987"}),
 (r"Pedregosa", {"2011": "pedregosa2011"}),
 (rf"Pressman{A}Maxim", {"2015": "pressman2015"}),
 (r"Martin", {"2017": "martin2017"}),
 (r"Runfola", {"2020": "runfola2020"}),
 (r"Wickham", {"2014": "wickham2014"}),
 (r"Montalbán\s+Román", {"2025": "montalban2025"}),
 (r"Veintimilla(?:\s+Rojas)?", {"2025": "veintimilla2025"}),
 (r"Muñoz\s+Olvera", {"2024": "munoz2024"}),
 (r"Comisión\s+Económica\s+para\s+América\s+Latina\s+y\s+el\s+Caribe", {"2018": "cepal2018", "2025a": "cepal2025a", "2025b": "cepal2025", "2025": "cepal2025"}),
 (r"CEPAL", {"2018": "cepal2018", "2025a": "cepal2025a", "2025b": "cepal2025", "2025": "cepal2025"}),
 (r"Banco\s+Mundial", {"2024": "bancomundial2024", "2026": "bancomundial2026wdi"}),
 (r"MINTEL", {"2022": "mintel2022", "2025": "mintel2025"}),
 (r"(?:ITU|International\s+Telecommunication\s+Union)\s+(?:\\&|&)\s+Office[^,)]*", {"2022": "itu2022"}),
 (r"Fondo\s+Monetario\s+Internacional", {"2026": "fmi2026"}),
 (r"FMI", {"2026": "fmi2026"}),
 (r"UIT", {"2022": "itu2022", "2025": "itu2025"}),
 (r"ITU", {"2022": "itu2022", "2025": "itu2025"}),
 (r"OpenAI", {"2026": "openai2026"}),
 (r"Broadband\s+Commission(?:\s+for\s+Sustainable\s+Development)?", {"2018": "broadband2018"}),
 (rf"Cervantes\s+Díaz{A}Morales\s+Caluña", {"2026": "cervantes2026"}),
 (r"Katz", {"2024": "katz2024"}),
 (r"Estacio\s+Corozo", {"2026": "estacio2026"}),
 (r"Fúquene-Patiño", {"2025": "fuquene2025"}),
 (rf"Galperin{A}Arcidiacono", {"2021": "galperin2021"}),
 (r"Gmyrek", {"2024": "gmyrek2024"}),
 (rf"Granger{A}Newbold", {"1974": "granger1974"}),
 (r"Wooldridge", {"2025": "wooldridge2025"}),
 (r"Strobl", {"2007": "strobl2007"}),
 (r"Soto", {"2025": "soto2025ilia"}),
 (r"Microsoft\s+AI\s+Economy\s+Institute", {"2026": "microsoft2026"}),
 (r"Centro\s+Nacional\s+de\s+Inteligencia\s+Artificial\s+(?:\\&|&)\s+Comisión\s+Económica\s+para\s+América\s+Latina\s+y\s+el\s+Caribe", {"2026": "cenia2026"}),
 (r"Fairlie", {"2005": "fairlie2005", "2004": "fairlie2004"}),
 (r"Blinder", {"1973": "blinder1973"}),
 (r"Oaxaca", {"1973": "oaxaca1973"}),
 (r"Núñez-Bernal", {"2022": "nunez2022"}),
 (rf"De\s+La\s+Hoz-Rosales", {"2019": "delahoz2019"}),
 (r"Nalawade\s+y\s+Pawar|Nalawade(?:\s+(?:\\&|&)\s+Pawar)?", {"2015": "nalawade2015"}),
 (rf"Krizanovic\s+Cik", {"2016": "krizanovic2016"}),
 (r"Liborio", {"2020": "liborio2020"}),
 (r"Ferreira", {"2023": "ferreira2023"}),
 (r"Chiaraviglio", {"2016": "chiaraviglio2016", "2017": "chiaraviglio2017"}),
 (rf"Sunkel{A}Ullmann", {"2019": "sunkel2019"}),
 (r"Humpiri\s+Mamani", {"2023": "humpiri2023"}),
 (rf"Martínez-Domínguez{A}Mora-Rivera", {"2020": "martinez2020"}),
 (rf"(?:van\s+)?Deursen{A}Helsper", {"2015": "vandeursen2015"}),
 (r"Schober", {"2018": "schober2018"}),
 (r"Rogers", {"2003": "rogers2003"}),
 (r"Constitución\s+de\s+la\s+República\s+del\s+Ecuador", {"2008": "constitucion2008"}),
 (r"Ley\s+Orgánica\s+de\s+Telecomunicaciones", {"2015": "leytelecom2015"}),
 (r"Sánchez\s+Pazmiño", {"2026": "sanchezpazmino2026"}),
]

CEPAL = r"(?:Comisión\s+Económica\s+para\s+América\s+Latina\s+y\s+el\s+Caribe|CEPAL)"
MULTIYEAR = [                        # parentético "Autor, 2018, 2025"
 (rf"{CEPAL},?\s*2018,\s*2025b?", "⟦cepal2018⟧⟦cepal2025⟧"),
]
NARR_MULTIYEAR = [                   # narrativo "Autor (2018, 2025)"
 (r"Chiaraviglio\s+et\s+al\.[\s~]*\(2016,\s*2017\)", r"\\textcite{chiaraviglio2016,chiaraviglio2017}"),
 (rf"{CEPAL}\s*\(2018,\s*2025b?\)", r"\\textcite{cepal2018,cepal2025}"),
]

MATH = {"β": r"\ensuremath{\beta}", "α": r"\ensuremath{\alpha}", "χ": r"\ensuremath{\chi}", "ρ": r"\ensuremath{\rho}",
        "≈": r"\ensuremath{\approx}", "≤": r"\ensuremath{\le}", "≥": r"\ensuremath{\ge}",
        "±": r"\ensuremath{\pm}", "×": r"\ensuremath{\times}", "−": "-", "·": r"\ensuremath{\cdot}",
        "₀": r"\textsubscript{0}", "₁": r"\textsubscript{1}", "₂": r"\textsubscript{2}",
        "₃": r"\textsubscript{3}", "₄": r"\textsubscript{4}", "₅": r"\textsubscript{5}",
        "₆": r"\textsubscript{6}", "₇": r"\textsubscript{7}", "₈": r"\textsubscript{8}", "₉": r"\textsubscript{9}"}

def inec_key(ctx):
    return "inec2025pobreza" if re.search(r"pobreza|empleo|desemple|ingreso", ctx, re.I) else "inec2025tic"

def convert(md, out):
    tex = subprocess.run([PANDOC, md, "-t", "latex", "--top-level-division=chapter"],
                         capture_output=True, text=True, check=True).stdout

    # Reemplazo de caracteres consciente del verbatim: dentro de un bloque
    # verbatim los comandos LaTeX no se ejecutan, así que todo va a ASCII.
    VB = {"·": "*", "β": "b", "α": "a", "χ": "x", "ρ": "rho", "≈": "~", "≤": "<=", "≥": ">=",
          "±": "+-", "×": "x", "−": "-", "₀": "0", "₁": "1", "₂": "2", "₃": "3",
          "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9"}
    def _sym(c, vb):
        o = ord(c)
        if 0x2500 <= o <= 0x257F: return {"─": "-", "━": "-", "│": "|", "┃": "|"}.get(c, "+")
        if 0x2580 <= o <= 0x25FF: return {"►": ">", "▶": ">", "◄": "<", "◀": "<", "▲": "^", "▼": "v"}.get(c, "*")
        if 0x2190 <= o <= 0x21FF: return {"→": "->", "←": "<-", "↔": "<->", "⇒": "=>"}.get(c, "->")
        if vb: return VB.get(c, c)
        if c in MATH: return MATH[c]
        return c
    parts = re.split(r"(\\begin\{verbatim\}.*?\\end\{verbatim\})", tex, flags=re.S)
    tex = "".join("".join(_sym(c, p.startswith(r"\begin{verbatim}")) for c in p) for p in parts)
    # achicar los bloques verbatim (diagramas/código anchos) para que quepan
    tex = tex.replace(r"\begin{verbatim}", r"{\scriptsize\begin{verbatim}").replace(r"\end{verbatim}", r"\end{verbatim}}")

    for cmd in ("chapter", "subsubsection", "subsection", "section"):
        tex = re.sub(r"\\%s\{([^}]*)\}" % cmd,
                     r"\\%s*{\1}\n\\addcontentsline{toc}{%s}{\1}" % (cmd, cmd), tex)

    # índice de tablas: registrar cada "Tabla N. título" en el LOT
    def _lot(m):
        n, t = m.group(1), re.sub(r"\s+", " ", m.group(2)).strip().rstrip(".")
        return m.group(0) + r"\addcontentsline{lot}{table}{\protect\numberline{%s}%s}" % (n, t)
    tex = re.sub(r"\\textbf\{Tabla\s*(\d+)\.?\}\s*\\emph\{([^}]*)\}", _lot, tex)

    # figuras: quitar el caption duplicado de pandoc, fijar posición [H] y registrar en el LOF
    tex = tex.replace(r"\begin{figure}", r"\begin{figure}[H]")
    tex = re.sub(r"\n?\\caption\{Figura\s*\d+\.[^}]*\}", "", tex)
    # figuras de anexos (caption 'Anexo GN. título'): sin número LaTeX + registro en LOF
    def _anexo(m):
        label, t = m.group(1), re.sub(r"\s+", " ", m.group(2)).strip()
        return r"\caption*{%s. %s}\addcontentsline{lof}{figure}{%s. %s}" % (label, t, label, t)
    tex = re.sub(r"\\caption\{(Anexo\s*G\d+)\.\s*([^}]*)\}", _anexo, tex)
    def _lof(m):
        n, t = m.group(1), re.sub(r"\s+", " ", m.group(2)).strip().rstrip(".")
        return m.group(0) + r"\addcontentsline{lof}{figure}{\protect\numberline{%s}%s}" % (n, t)
    tex = re.sub(r"\\textbf\{Figura\s*(\d+)\.?\}\s*\\emph\{([^}]*)\}", _lof, tex)

    tex = re.sub(r"\bINEC\s*\(2025a,\s*2025b\)", r"\\textcite{inec2025pobreza,inec2025tic}", tex)
    INEC = {"2025a": "inec2025pobreza", "2025b": "inec2025tic", "2023": "inec2023censo"}
    for yr, key in INEC.items():
        tex = re.sub(r"\bINEC\s*\(%s\)" % yr, r"\\textcite{%s}" % key, tex)
        tex = re.sub(r"\bINEC,\s*%s" % yr, "⟦%s⟧" % key, tex)
    tex = re.sub(r"\bINEC\s*\(2025\)", lambda m: r"\textcite{%s}" % inec_key(tex[max(0, m.start()-70):m.start()]), tex)
    tex = re.sub(r"\bINEC,\s*2025", lambda m: "⟦%s⟧" % inec_key(tex[max(0, m.start()-70):m.start()]), tex)

    # primera mención APA con sigla entre corchetes: "Nombre completo [SIGLA], año"
    MINTEL_FULL = r"Ministerio\s+de\s+Telecomunicaciones\s+y\s+de\s+la\s+Sociedad\s+de\s+la\s+Información\s+\{\[\}MINTEL\{\]\}"
    tex = re.sub(r"\(\s*" + MINTEL_FULL + r",\s*2025;\s*(§[\d.]+)\s*\)", r"\\parencite[\1]{mintel2025}", tex)
    tex = re.sub(MINTEL_FULL + r",\s*2025", "MINTEL, 2025", tex)
    tex = re.sub(r"International\s+Telecommunication\s+Union\s+\{\[\}ITU\{\]\},\s*2025", "ITU, 2025", tex)

    for pat, repl in MULTIYEAR + NARR_MULTIYEAR:
        tex = re.sub(pat, repl, tex)

    for name, years in AUTHORS:
        for yr, key in years.items():
            tex = re.sub(r"\b%s(?:\s+et\s+al\.?)?[\s~]*\((?:%s)\)" % (name, yr), r"\\textcite{%s}" % key, tex)
            tex = re.sub(r"\b%s(?:\s+et\s+al\.?)?,\s*(?:%s)" % (name, yr), "⟦%s⟧" % key, tex)

    def collapse(m):
        return r"\parencite{%s}" % ",".join(re.findall(r"⟦([^⟧]+)⟧", m.group(0)))
    tex = re.sub(r"\(\s*⟦[^⟧()]+⟧(?:\s*;\s*⟦[^⟧()]+⟧)*\s*\)", collapse, tex)
    tex = re.sub(r"⟦([^⟧]+)⟧", r"\\parencite{\1}", tex)

    # tablas anchas (>= 5 columnas): letra pequeña y menor separación entre columnas
    # para que la última columna no se salga del margen derecho
    def _wide(m):
        spec = m.group(0)
        simple = re.search(r"\{@\{\}([lrc]+)@\{\}\}", spec)
        ncols = len(simple.group(1)) if simple else spec.count("p{(")
        if ncols < 5:
            return spec
        return r"\small\setlength{\tabcolsep}{3pt}" + "\n" + spec
    tex = re.sub(r"\\begin\{longtable\}\[\]\{.*?(?=\\toprule)", _wide, tex, flags=re.S)

    # permitir cortes de línea dentro de rutas/código en línea (\texttt) para evitar overfull
    tex = re.sub(r"\\texttt\{([^{}]*)\}",
                 lambda m: r"\texttt{%s}" % re.sub(r"([/_.])", r"\1\\allowbreak{}", m.group(1)), tex)

    with open(out, "w") as f:
        f.write(tex)

    cites = re.findall(r"\\(?:paren|text)cite\{[^}]+\}", tex)
    leftover = [x for x in re.findall(r"\([^()]*\b(?:19|20)\d{2}\b[^()]*\)", tex)
                if not re.search(r"\d{4}\s*[–-]+\s*\d{4}", x) and "cite{" not in x
                and not re.fullmatch(r"\(\s*\d{4}[a-z]?\s*\)", x)]
    print("OUT:", out.split("/")[-1], "| CITAS:", len(cites))
    if leftover:
        print("  REVISAR:", "; ".join(sorted(set(re.sub(r"\s+", " ", l) for l in leftover)))[:400])

if __name__ == "__main__":
    convert(sys.argv[1], sys.argv[2])
