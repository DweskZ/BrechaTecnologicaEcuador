# -*- coding: utf-8 -*-
"""
Exporta un .docx de la tesis a PDF con el índice general ya calculado.

`generar_word.py` inserta el índice como campo TOC nativo, que Word rellena al
abrir el documento. Una conversión directa con `soffice --convert-to pdf` no
actualiza ese campo y el PDF queda con el texto placeholder, por lo que aquí se
abre el documento por UNO, se refrescan los índices y recién entonces se exporta.

Uso:
    python tesis/exportar_pdf.py tesis/TESIS-APA7-70.docx tesis/TESIS-APA7-70.pdf

Requiere LibreOffice (`soffice`) y el puente UNO de Python (`import uno`).
"""
import os
import subprocess
import sys
import time
from pathlib import Path

import uno
from com.sun.star.beans import PropertyValue

SOCKET = "socket,host=127.0.0.1,port=2002;urp;StarOffice.ComponentContext"


def _prop(name, value):
    p = PropertyValue()
    p.Name = name
    p.Value = value
    return p


def _connect(timeout=90):
    resolver = (
        uno.getComponentContext()
        .ServiceManager.createInstanceWithContext(
            "com.sun.star.bridge.UnoUrlResolver", uno.getComponentContext()
        )
    )
    deadline = time.time() + timeout
    last = None
    while time.time() < deadline:
        try:
            return resolver.resolve(f"uno:{SOCKET}")
        except Exception as exc:  # el servidor todavía no acepta conexiones
            last = exc
            time.sleep(1)
    raise RuntimeError(f"No se pudo conectar con LibreOffice: {last}")


def _start_soffice(profile):
    return subprocess.Popen(
        [
            "soffice",
            "--headless",
            "--norestore",
            "--invisible",
            f"--accept={SOCKET}",
            f"-env:UserInstallation=file://{profile}",
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def exportar(origen: Path, destino: Path) -> None:
    profile = Path(os.environ.get("TMPDIR", "/tmp")) / "lo-profile-tesis"
    server = _start_soffice(profile)
    try:
        desktop = _connect().getByName("/singletons/com.sun.star.frame.theDesktop")
        doc = desktop.loadComponentFromURL(
            uno.systemPathToFileUrl(str(origen.resolve())),
            "_blank",
            0,
            (_prop("Hidden", True), _prop("UpdateDocMode", 3)),
        )
        try:
            for index in doc.DocumentIndexes:
                index.update()
            doc.refresh()
            doc.storeToURL(
                uno.systemPathToFileUrl(str(destino.resolve())),
                (_prop("FilterName", "writer_pdf_Export"),),
            )
        finally:
            doc.close(False)
    finally:
        server.terminate()
        server.wait(timeout=30)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    exportar(Path(sys.argv[1]), Path(sys.argv[2]))
    print("Generado:", sys.argv[2])
