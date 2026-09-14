import stat
import zipfile

import pytest

from data.scripts import extract_zips


def write_zip(path, entries, compression=zipfile.ZIP_STORED):
    with zipfile.ZipFile(path, "w", compression=compression) as archive:
        for name, content in entries:
            archive.writestr(name, content)


def test_extrae_zip_valido_dentro_del_destino(tmp_path):
    zip_path = tmp_path / "seguro.zip"
    destination = tmp_path / "extraido"
    write_zip(zip_path, [("carpeta/dato.csv", "valor\n1\n")])

    extract_safely = getattr(extract_zips, "extract_zip_safely", None)
    assert extract_safely is not None
    extracted = extract_safely(zip_path, destination)

    assert extracted == 1
    assert (destination / "carpeta" / "dato.csv").read_text() == "valor\n1\n"


def test_rechaza_zip_con_ruta_fuera_del_destino(tmp_path):
    zip_path = tmp_path / "traversal.zip"
    destination = tmp_path / "extraido"
    write_zip(zip_path, [("../escape.txt", "no escribir")])

    extract_safely = getattr(extract_zips, "extract_zip_safely", None)
    unsafe_error = getattr(extract_zips, "UnsafeZipError", ValueError)
    assert extract_safely is not None
    with pytest.raises(unsafe_error, match="ruta|Ruta"):
        extract_safely(zip_path, destination)

    assert not (tmp_path / "escape.txt").exists()


def test_rechaza_zip_que_supera_cantidad_de_archivos(tmp_path):
    zip_path = tmp_path / "muchos.zip"
    destination = tmp_path / "extraido"
    write_zip(zip_path, [("uno.txt", "1"), ("dos.txt", "2")])

    extract_safely = getattr(extract_zips, "extract_zip_safely", None)
    unsafe_error = getattr(extract_zips, "UnsafeZipError", ValueError)
    assert extract_safely is not None
    with pytest.raises(unsafe_error, match="archivos"):
        extract_safely(zip_path, destination, max_members=1)

    assert not destination.exists()


def test_rechaza_zip_que_supera_tamano_expandido(tmp_path):
    zip_path = tmp_path / "grande.zip"
    destination = tmp_path / "extraido"
    write_zip(zip_path, [("grande.txt", "12345678901")])

    extract_safely = getattr(extract_zips, "extract_zip_safely", None)
    unsafe_error = getattr(extract_zips, "UnsafeZipError", ValueError)
    assert extract_safely is not None
    with pytest.raises(unsafe_error, match="tamaño"):
        extract_safely(zip_path, destination, max_total_size=10)

    assert not destination.exists()


def test_rechaza_zip_con_razon_de_compresion_excesiva(tmp_path):
    zip_path = tmp_path / "bomba.zip"
    destination = tmp_path / "extraido"
    write_zip(
        zip_path,
        [("ceros.bin", b"0" * 10_000)],
        compression=zipfile.ZIP_DEFLATED,
    )

    extract_safely = getattr(extract_zips, "extract_zip_safely", None)
    unsafe_error = getattr(extract_zips, "UnsafeZipError", ValueError)
    assert extract_safely is not None
    with pytest.raises(unsafe_error, match="compresión"):
        extract_safely(zip_path, destination, max_compression_ratio=2)


def test_rechaza_enlace_simbolico_en_zip(tmp_path):
    zip_path = tmp_path / "enlace.zip"
    destination = tmp_path / "extraido"
    info = zipfile.ZipInfo("enlace")
    info.create_system = 3
    info.external_attr = (stat.S_IFLNK | 0o777) << 16
    with zipfile.ZipFile(zip_path, "w") as archive:
        archive.writestr(info, "../destino")

    extract_safely = getattr(extract_zips, "extract_zip_safely", None)
    unsafe_error = getattr(extract_zips, "UnsafeZipError", ValueError)
    assert extract_safely is not None
    with pytest.raises(unsafe_error, match="simbólico"):
        extract_safely(zip_path, destination)
