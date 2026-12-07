import pytest

from app.pdf.render import month_stats, tp_counts
from app.sample import sample_data


@pytest.fixture
def state():
    return sample_data().model_dump()


def _is_pdf(res):
    return res.status_code == 200 and res.headers["content-type"] == "application/pdf" and res.content[:4] == b"%PDF"


@pytest.mark.parametrize("lang", ["en", "ms"])
def test_rph_pdf(client, state, lang):
    res = client.post("/api/pdf/rph", json={"lang": lang, "state": state, "plan": state["rph"][0]})
    assert _is_pdf(res)
    assert "RPH 2026-12-01 English.pdf" in res.headers["content-disposition"]


def test_rph_pdf_blank_plan(client, state):
    res = client.post("/api/pdf/rph", json={"state": state, "plan": {"classId": "c1"}})
    assert _is_pdf(res)


def test_rph_needs_plan(client, state):
    assert client.post("/api/pdf/rph", json={"state": state}).status_code == 400


@pytest.mark.parametrize("lang", ["en", "ms"])
def test_pbd_pdf(client, state, lang):
    res = client.post("/api/pdf/pbd", json={"lang": lang, "state": state, "recordId": "p1"})
    assert _is_pdf(res)


def test_pbd_unknown_record(client, state):
    assert client.post("/api/pdf/pbd", json={"state": state, "recordId": "nope"}).status_code == 404


@pytest.mark.parametrize("lang", ["en", "ms"])
def test_attendance_pdf(client, state, lang):
    res = client.post("/api/pdf/attendance", json={"lang": lang, "state": state, "classId": "c1", "month": "2026-11"})
    assert _is_pdf(res)


def test_attendance_bad_month(client, state):
    res = client.post("/api/pdf/attendance", json={"state": state, "classId": "c1", "month": "Nov"})
    assert res.status_code == 400


def test_user_text_is_escaped(client, state):
    state["school"]["name"] = "<script>x</script> & Co"
    res = client.post("/api/pdf/rph", json={"state": state, "plan": state["rph"][0]})
    assert _is_pdf(res)


def test_month_stats_counts():
    data = sample_data()
    cls = data.classes[0]
    stats = month_stats(data, cls, "2026-11")
    assert len(stats["dates"]) == 21  # weekdays in Nov 2026
    for row in stats["rows"]:
        assert row["p"] + row["a"] == 21


def test_month_stats_empty_month():
    data = sample_data()
    stats = month_stats(data, data.classes[0], "2025-01")
    assert stats["dates"] == []
    assert stats["rows"][0]["pct"] == "–"


def test_tp_counts_sum_to_class_size():
    data = sample_data()
    rec = data.pbd[0]
    counts = tp_counts(rec, data.classes[0])
    for cp in rec.comps:
        assert sum(counts[cp.id]) == len(data.classes[0].students)
