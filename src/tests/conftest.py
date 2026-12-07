import pytest
from fastapi.testclient import TestClient


@pytest.fixture
def data_file(tmp_path, monkeypatch):
    path = tmp_path / "cikgukit-data.json"
    monkeypatch.setenv("CIKGUKIT_DATA", str(path))
    return path


@pytest.fixture
def client(data_file):
    from app.main import app
    return TestClient(app)
