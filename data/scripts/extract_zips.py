"""
Descomprime todos los archivos ZIP descargados y genera un inventario.
"""

import zipfile
import os
from pathlib import Path

RAW_DIR = Path("data/raw")

total_extracted = 0
errors = []

for zip_path in sorted(RAW_DIR.rglob("*.zip")):
    extract_dir = zip_path.parent / zip_path.stem
    print(f"\n{zip_path.relative_to(RAW_DIR)}")
    try:
        with zipfile.ZipFile(zip_path, "r") as zf:
            names = zf.namelist()
            print(f"  Contenido ({len(names)} archivos):")
            for n in names[:15]:
                info = zf.getinfo(n)
                size_kb = info.file_size / 1024
                print(f"    {n} ({size_kb:.0f} KB)")
            if len(names) > 15:
                print(f"    ... y {len(names) - 15} más")
            zf.extractall(extract_dir)
            total_extracted += len(names)
            print(f"  Extraído en: {extract_dir.relative_to(RAW_DIR)}")
    except zipfile.BadZipFile:
        print(f"  ERROR: Archivo ZIP corrupto")
        errors.append(str(zip_path))
    except Exception as e:
        print(f"  ERROR: {e}")
        errors.append(str(zip_path))

print(f"\n{'='*50}")
print(f"Total archivos extraídos: {total_extracted}")
if errors:
    print(f"Errores: {len(errors)}")
    for e in errors:
        print(f"  {e}")
