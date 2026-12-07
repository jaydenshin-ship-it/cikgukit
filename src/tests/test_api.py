def test_health(client):
    assert client.get("/api/health").json() == {"ok": True}


def test_get_data_first_run_is_sample(client):
    body = client.get("/api/data").json()
    assert body["isSample"] is True
    assert body["savedAt"] is None
    assert len(body["data"]["classes"]) == 2


def test_put_data_writes_file(client, data_file):
    body = client.get("/api/data").json()["data"]
    body["classes"].append({"id": "c3", "name": "5 Cemerlang", "students": []})
    res = client.put("/api/data", json=body)
    assert res.status_code == 200
    assert data_file.exists()
    again = client.get("/api/data").json()
    assert again["isSample"] is False
    assert again["data"]["classes"][-1]["name"] == "5 Cemerlang"


def test_put_invalid_data_rejected(client, data_file):
    res = client.put("/api/data", json={"classes": "not a list"})
    assert res.status_code == 422
    assert not data_file.exists()


def test_reset_restores_sample(client):
    body = client.get("/api/data").json()["data"]
    body["classes"] = []
    client.put("/api/data", json=body)
    res = client.post("/api/data/reset").json()
    assert len(res["data"]["classes"]) == 2


def test_download_returns_json_file(client):
    res = client.get("/api/data/download")
    assert res.status_code == 200
    assert "attachment" in res.headers["content-disposition"]
    assert res.json()["school"]["name"] == "SK Taman Sejahtera"
