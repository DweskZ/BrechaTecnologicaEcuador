"""
Rastreo rápido de páginas socioeconómicas del INEC.
Solo busca enlaces, no descarga.
"""

import requests
import re
import sys

PAGES = [
    "https://www.ecuadorencifras.gob.ec/pobreza-diciembre-2025/",
    "https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos/",
    "https://www.ecuadorencifras.gob.ec/empleo-diciembre-2025/",
    "https://www.ecuadorencifras.gob.ec/estadisticas-laborales-enemdu/",
]

for page_url in PAGES:
    print(f"\n--- {page_url} ---")
    try:
        resp = requests.get(page_url, timeout=15)
        if resp.status_code != 200:
            print(f"  HTTP {resp.status_code}")
            continue
        links = re.findall(r'href="([^"]*\.(?:xlsx|csv|zip)[^"]*)"', resp.text, re.IGNORECASE)
        data_links = [l for l in links if "ecuadorencifras" in l or "documentos" in l]
        if data_links:
            for l in data_links[:10]:
                print(f"  {l}")
        else:
            print("  Sin enlaces de datos")
    except Exception as e:
        print(f"  Error: {e}")
