"""Turn app data into PDFs: Jinja2 fills an HTML template, xhtml2pdf prints it."""
from datetime import date
from io import BytesIO
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape
from xhtml2pdf import pisa

from ..models import AppData, PbdRecord, RphPlan, SchoolClass
from .labels import labels, month_name

_env = Environment(
    loader=FileSystemLoader(Path(__file__).parent / "templates"),
    autoescape=select_autoescape(["html"]),
)


def _nl2br(value) -> str:
    from markupsafe import Markup, escape
    return Markup("<br/>".join(escape(line) for line in str(value or "").splitlines()))


_env.filters["nl2br"] = _nl2br


class PdfError(Exception):
    pass


def _render(template: str, **ctx) -> bytes:
    html = _env.get_template(template).render(**ctx)
    out = BytesIO()
    result = pisa.CreatePDF(html, dest=out, encoding="utf-8")
    if result.err:
        raise PdfError("PDF rendering failed")
    return out.getvalue()


def rph_pdf(data: AppData, plan: RphPlan, lang: str) -> bytes:
    cls = data.find_class(plan.classId)
    pupils = 0
    if cls is not None:
        pupils = len(cls.students)
    return _render("rph.html", L=labels(lang), school=data.school, p=plan, pupils=pupils)


def tp_counts(record: PbdRecord, cls: SchoolClass) -> dict:
    """componentId -> [count at TP1, ..., count at TP6]."""
    counts = {}
    for cp in record.comps:
        row = [0, 0, 0, 0, 0, 0]
        for st in cls.students:
            v = record.marks.get(st.id, {}).get(cp.id)
            if v is not None and 1 <= v <= 6:
                row[v - 1] += 1
        counts[cp.id] = row
    return counts


def pbd_pdf(data: AppData, record: PbdRecord, lang: str) -> bytes:
    cls = data.find_class(record.classId)
    if cls is None:
        raise PdfError("Class not found")
    return _render(
        "pbd.html", L=labels(lang), school=data.school, r=record, c=cls,
        counts=tp_counts(record, cls), today=date.today().isoformat(),
    )


def month_stats(data: AppData, cls: SchoolClass, month: str) -> dict:
    """Totals per pupil for one month ('YYYY-MM'). Unmarked days count as neither."""
    register = data.attendance.get(cls.id, {})
    dates = sorted(d for d in register if d.startswith(month))
    rows = []
    for st in cls.students:
        present = 0
        absent = 0
        for d in dates:
            mark = register[d].get(st.id)
            if mark == "P":
                present += 1
            elif mark == "A":
                absent += 1
        if present + absent == 0:
            pct = "–"
        else:
            pct = str(round(present * 100 / (present + absent))) + "%"
        rows.append({"st": st, "p": present, "a": absent, "pct": pct})
    return {"dates": dates, "rows": rows, "register": register}


def attendance_pdf(data: AppData, cls: SchoolClass, month: str, lang: str) -> bytes:
    stats = month_stats(data, cls, month)
    return _render(
        "attendance.html", L=labels(lang), school=data.school, c=cls, month=month_name(month, lang),
        stats=stats, today=date.today().isoformat(),
    )
