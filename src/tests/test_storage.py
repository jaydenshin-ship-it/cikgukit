import json

import pytest
from pydantic import ValidationError

from app import storage
from app.models import AppData
from app.sample import sample_data


def test_load_without_file_returns_sample(data_file):
    data, is_sample = storage.load()
    assert is_sample is True
    assert data.classes[0].name == "4 Bestari"
    assert not data_file.exists()


def test_save_then_load_round_trip(data_file):
    data = sample_data()
    data.school.name = "SK Ujian"
    storage.save(data)
    loaded, is_sample = storage.load()
    assert is_sample is False
    assert loaded.school.name == "SK Ujian"
    assert loaded == data


def test_second_save_keeps_backup(data_file):
    first = sample_data()
    storage.save(first)
    second = sample_data()
    second.school.name = "Changed"
    storage.save(second)
    backup = json.loads(data_file.with_suffix(".json.bak").read_text(encoding="utf-8"))
    assert backup["school"]["name"] == "SK Taman Sejahtera"


def test_sample_has_weekday_attendance_only():
    data = sample_data()
    from datetime import date
    for d in data.attendance["c1"]:
        assert date.fromisoformat(d).weekday() < 5


def test_tp_out_of_range_rejected():
    raw = sample_data().model_dump()
    raw["pbd"][0]["marks"]["a0"]["k0"] = 7
    with pytest.raises(ValidationError):
        AppData.model_validate(raw)


def test_bad_attendance_value_rejected():
    raw = sample_data().model_dump()
    raw["attendance"]["c1"]["2026-11-02"]["a0"] = "X"
    with pytest.raises(ValidationError):
        AppData.model_validate(raw)
