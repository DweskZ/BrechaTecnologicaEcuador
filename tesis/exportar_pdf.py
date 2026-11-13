# -*- coding: utf-8 -*-
"""
Exporta un .docx de la tesis a PDF con el índice general ya calculado.

`generar_word.py` inserta el índice como campo TOC nativo, que Word rellena al
abrir el documento. Una conversión directa con `soffice --convert-to pdf` no
actualiza ese campo y el PDF queda con el texto placeholder, por lo que aquí se
abre el documento por UNO, se refrescan los índices y recién entonces se exporta.

Uso:
    python tesis/exportar_pdf.py tesis/TESIS-APA7-70.docx tesis/TESIS-APA7-70.pdf

Requiere LibreOffice (`soffice`). Si el puente UNO de Python no está disponible
(`import uno` falla o el Python de LibreOffice termina con código 137), se usa una
macro Basic instalada en un perfil temporal: abre el documento, actualiza los
índices y exporta el PDF con `soffice --headless`.
"""
import os
import subprocess
import sys
import time
from pathlib import Path

try:
    import uno
    from com.sun.star.beans import PropertyValue
except ImportError:  # sin puente UNO utilizable: se usa la macro Basic de respaldo
    uno = None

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


_MACRO = """<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE script:module PUBLIC "-//OpenOffice.org//DTD OfficeDocument 1.0//EN" "module.dtd">
<script:module xmlns:script="http://openoffice.org/2000/script" script:name="Module1" script:language="StarBasic">
Sub Exportar(src As String, dst As String)
  Dim a(1) As New com.sun.star.beans.PropertyValue
  a(0).Name = "Hidden" : a(0).Value = True
  a(1).Name = "UpdateDocMode" : a(1).Value = 3
  doc = StarDesktop.loadComponentFromURL(src, "_blank", 0, a())
  idx = doc.DocumentIndexes
  For i = 0 To idx.Count - 1
    idx.getByIndex(i).update()
  Next
  doc.refresh()
  Dim o(0) As New com.sun.star.beans.PropertyValue
  o(0).Name = "FilterName" : o(0).Value = "writer_pdf_Export"
  doc.storeToURL(dst, o())
  doc.close(True)
End Sub
</script:module>
"""
_LIB_HEAD = '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE library:%s PUBLIC "-//OpenOffice.org//DTD OfficeDocument 1.0//EN" "%s.dtd">\n'


def _exportar_macro(origen: Path, destino: Path) -> None:
    import shutil

    profile = Path(os.environ.get("TMPDIR", "/tmp")) / "lo-profile-tesis-macro"
    shutil.rmtree(profile, ignore_errors=True)
    # LibreOffice reescribe la biblioteca Basic en el primer arranque de un perfil:
    # se inicializa el perfil y recién entonces se instala el módulo.
    subprocess.run(
        ["soffice", "--headless", "--norestore", "--terminate_after_init",
         f"-env:UserInstallation=file://{profile}"],
        check=True, timeout=300, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    std = profile / "user" / "basic" / "Standard"
    std.mkdir(parents=True, exist_ok=True)
    (std / "Module1.xba").write_text(_MACRO, encoding="utf-8")
    if "Module1" not in (std / "script.xlb").read_text(encoding="utf-8"):
        raise RuntimeError("El perfil de LibreOffice no registró el módulo Basic")
    destino.unlink(missing_ok=True)
    src = uno_url(origen)
    dst = uno_url(destino)
    subprocess.run(
        [
            "soffice", "--headless", "--norestore", "--invisible",
            f"-env:UserInstallation=file://{profile}",
            f'macro:///Standard.Module1.Exportar("{src}","{dst}")',
        ],
        check=True,
        timeout=600,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    if not destino.exists():
        raise RuntimeError("La macro de respaldo no generó el PDF")


def uno_url(path: Path) -> str:
    from urllib.parse import quote

    return "file://" + quote(str(path.resolve()))


def exportar(origen: Path, destino: Path) -> None:
    if uno is None:
        _exportar_macro(origen, destino)
        return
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
