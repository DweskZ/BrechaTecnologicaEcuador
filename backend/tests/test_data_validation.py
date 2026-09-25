"""La validación de datos debe fallar si la API no puede iniciar."""

import pytest

from data.scripts import validate_data_completeness as validation


def test_detecta_dataset_requerido_ausente(tmp_path, monkeypatch):
    monkeypatch.setattr(validation, "PROC_DIR", tmp_path)

    result = validation.validate_api_datasets()

    assert result["estado"] == "INCOMPLETO"
    assert "ml_hogares_tic.csv" in result["faltan_o_vacios"]


def test_main_devuelve_error_si_falta_un_dataset(tmp_path, monkeypatch):
    monkeypatch.setattr(validation, "PROC_DIR", tmp_path)
    monkeypatch.setattr(validation, "LOG_DIR", tmp_path)
    for name in ("validate_banco_mundial", "validate_inec_tic",
                 "validate_inec_socio", "validate_microdata"):
        monkeypatch.setattr(validation, name, lambda: {"estado": "OK"})

    with pytest.raises(SystemExit, match="1"):
        validation.main()
