"""
Rastreo de la página TIC del INEC para encontrar URLs de descarga reales.
Busca enlaces a archivos .xlsx, .csv, .zip, .sav en el HTML fuente.
"""

import requests
import re

url = "https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic"
print(f"Descargando HTML de: {url}")

resp = requests.get(url, timeout=30)
html = resp.text

patterns = [
    r'href="([^"]*\.(?:xlsx|csv|zip|sav|rar)[^"]*)"',
    r"href='([^']*\.(?:xlsx|csv|zip|sav|rar)[^']*)'",
    r'(https?://[^\s"\'<>]*\.(?:xlsx|csv|zip|sav|rar)[^\s"\'<>]*)',
]

found = set()
for pat in patterns:
    matches = re.findall(pat, html, re.IGNORECASE)
    found.update(matches)

if found:
    print(f"\nEncontrados {len(found)} enlaces a archivos:")
    for link in sorted(found):
        print(f"  {link}")
else:
    print("\nNo se encontraron enlaces directos a archivos descargables.")
    print("Buscando en iframes o scripts embebidos...")
    iframes = re.findall(r'src="([^"]*)"', html)
    for iframe in iframes:
        if "ecuadorencifras" in iframe or "documentos" in iframe:
            print(f"  iframe/script: {iframe}")

    docs_links = re.findall(r'(https?://[^\s"\'<>]*documentos[^\s"\'<>]*)', html)
    if docs_links:
        print(f"\nEnlaces con 'documentos':")
        for link in sorted(set(docs_links)):
            print(f"  {link}")
