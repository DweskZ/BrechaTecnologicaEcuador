"""Descomprime todos los ZIP descargados y genera un inventario simple."""

from __future__ import annotations

import json
import shutil
import stat
import zipfile
from datetime import datetime
from pathlib import Path, PurePosixPath

RAW_DIR = Path("data/raw")
LOG_DIR = Path("data/logs")
MAX_ARCHIVE_MEMBERS = 10_000
MAX_TOTAL_UNCOMPRESSED_BYTES = 5 * 1024**3
MAX_MEMBER_UNCOMPRESSED_BYTES = 1024**3
MAX_COMPRESSION_RATIO = 1_000
COPY_CHUNK_SIZE = 1024 * 1024


class UnsafeZipError(ValueError):
    """Indica que un ZIP no cumple los límites de extracción segura."""


def _member_target(destination: Path, member: zipfile.ZipInfo) -> Path:
    normalized = member.filename.replace("\\", "/")
    member_path = PurePosixPath(normalized)
    parts = [part for part in member_path.parts if part not in ("", ".")]

    if (
        not parts
        or member_path.is_absolute()
        or ".." in parts
        or "\x00" in normalized
        or any(":" in part for part in parts)
    ):
        raise UnsafeZipError(f"Ruta insegura dentro del ZIP: {member.filename!r}")

    target = destination.joinpath(*parts).resolve()
    if target != destination and destination not in target.parents:
        raise UnsafeZipError(f"Ruta fuera del destino: {member.filename!r}")
    return target


def _is_symlink(member: zipfile.ZipInfo) -> bool:
    if member.create_system != 3:
        return False
    mode = member.external_attr >> 16
    return stat.S_ISLNK(mode)


def _validate_members(
    archive: zipfile.ZipFile,
    destination: Path,
    *,
    max_members: int,
    max_total_size: int,
    max_member_size: int,
    max_compression_ratio: float,
) -> list[tuple[zipfile.ZipInfo, Path]]:
    members = archive.infolist()
    if len(members) > max_members:
        raise UnsafeZipError(
            f"El ZIP contiene demasiados archivos ({len(members)} > {max_members})."
        )

    total_size = 0
    validated = []
    for member in members:
        if member.flag_bits & 0x1:
            raise UnsafeZipError(f"Archivo cifrado no permitido: {member.filename!r}")
        if _is_symlink(member):
            raise UnsafeZipError(f"Enlace simbólico no permitido: {member.filename!r}")
        if member.file_size > max_member_size:
            raise UnsafeZipError(
                f"El archivo supera el tamaño permitido: {member.filename!r}."
            )

        total_size += member.file_size
        if total_size > max_total_size:
            raise UnsafeZipError(
                f"El tamaño expandido del ZIP supera {max_total_size} bytes."
            )

        if member.file_size:
            ratio = member.file_size / max(member.compress_size, 1)
            if ratio > max_compression_ratio:
                raise UnsafeZipError(
                    f"Razón de compresión excesiva en {member.filename!r}: {ratio:.1f}."
                )

        validated.append((member, _member_target(destination, member)))
    return validated


def extract_zip_safely(
    zip_path: Path,
    destination: Path,
    *,
    max_members: int = MAX_ARCHIVE_MEMBERS,
    max_total_size: int = MAX_TOTAL_UNCOMPRESSED_BYTES,
    max_member_size: int = MAX_MEMBER_UNCOMPRESSED_BYTES,
    max_compression_ratio: float = MAX_COMPRESSION_RATIO,
) -> int:
    """Valida completamente un ZIP antes de extraerlo entrada por entrada."""
    zip_path = Path(zip_path)
    destination = Path(destination).resolve()

    with zipfile.ZipFile(zip_path, "r") as archive:
        validated = _validate_members(
            archive,
            destination,
            max_members=max_members,
            max_total_size=max_total_size,
            max_member_size=max_member_size,
            max_compression_ratio=max_compression_ratio,
        )

        destination.mkdir(parents=True, exist_ok=True)
        bytes_written = 0
        extracted_files = 0
        for member, target in validated:
            if member.is_dir():
                target.mkdir(parents=True, exist_ok=True)
                continue

            target.parent.mkdir(parents=True, exist_ok=True)
            member_written = 0
            with archive.open(member, "r") as source, target.open("wb") as output:
                while chunk := source.read(COPY_CHUNK_SIZE):
                    member_written += len(chunk)
                    bytes_written += len(chunk)
                    if member_written > max_member_size or bytes_written > max_total_size:
                        raise UnsafeZipError("El contenido expandido excedió el límite permitido.")
                    output.write(chunk)
            extracted_files += 1
    return extracted_files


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
                extracted = extract_zip_safely(zip_path, extract_dir)
                total_extracted += extracted
                safe_print(f"  Extraido en: {extract_dir.relative_to(RAW_DIR)}")
                results.append(
                    {
                        "zip": str(zip_path),
                        "estado": "OK",
                        "destino": str(extract_dir),
                        "archivos_extraidos": extracted,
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
