"""Descomprime todos los ZIP descargados y genera un inventario simple."""

from __future__ import annotations

import json
import zipfile
from datetime import datetime
from pathlib import Path

RAW_DIR = Path("data/raw")
LOG_DIR = Path("data/logs")


def safe_print(value: str):
    print(str(value).encode("ascii", errors="backslashreplace").decode("ascii"))


def main():
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    total_extracted = 0
    results = []
    errors = []

    for zip_path in sorted(RAW_DIR.rglob("*.zip")):
        extract_dir = zip_path.parent / zip_path.stem
        safe_print(f"\n{zip_path.relative_to(RAW_DIR)}")
        try:
            with zipfile.ZipFile(zip_path, "r") as zf:
                names = zf.namelist()
                safe_print(f"  Contenido ({len(names)} archivos):")
                for name in names[:15]:
                    info = zf.getinfo(name)
                    safe_print(f"    {name} ({info.file_size / 1024:.0f} KB)")
                if len(names) > 15:
                    safe_print(f"    ... y {len(names) - 15} mas")
                zf.extractall(extract_dir)
                total_extracted += len(names)
                safe_print(f"  Extraido en: {extract_dir.relative_to(RAW_DIR)}")
                results.append(
                    {
                        "zip": str(zip_path),
                        "estado": "OK",
                        "destino": str(extract_dir),
                        "archivos_extraidos": len(names),
                    }
                )
        except zipfile.BadZipFile:
            safe_print("  ERROR: Archivo ZIP corrupto")
            errors.append(str(zip_path))
            results.append({"zip": str(zip_path), "estado": "ERROR", "motivo": "zip_corrupto"})
        except Exception as e:
            safe_print(f"  ERROR: {e}")
            errors.append(str(zip_path))
            results.append({"zip": str(zip_path), "estado": "ERROR", "motivo": str(e)})

    log_path = LOG_DIR / "extraccion_zips.json"
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump(
            {
                "fecha_ejecucion": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                "total_extraidos": total_extracted,
                "errores": errors,
                "resultados": results,
            },
            f,
            ensure_ascii=False,
            indent=2,
        )

    safe_print(f"\n{'=' * 50}")
    safe_print(f"Total archivos extraidos: {total_extracted}")
    safe_print(f"Errores: {len(errors)}")
    safe_print(f"Log: {log_path}")


if __name__ == "__main__":
    main()
