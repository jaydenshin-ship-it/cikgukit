"""FastAPI app. Runs on the teacher's own PC; the browser talks only to localhost."""
import re
from typing import Literal, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from . import pdf, storage
from .config import FRONTEND_DIST, data_path
from .models import AppData, RphPlan
from .sample import sample_data

app = FastAPI(title="CikguKit", version="0.1.0")

# Vite dev server runs on another port during development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"ok": True}


@app.get("/api/data")
def get_data():
    try:
        data, is_sample = storage.load()
    except Exception as err:  # broken or hand-edited file
        raise HTTPException(status_code=500, detail="Could not read data file: " + str(err))
    return {
        "data": data.model_dump(),
        "isSample": is_sample,
        "path": str(data_path()),
        "savedAt": storage.last_saved(),
    }


@app.put("/api/data")
def put_data(data: AppData):
    saved_at = storage.save(data)
    return {"ok": True, "savedAt": saved_at, "path": str(data_path())}


@app.post("/api/data/reset")
def reset_data():
    data = sample_data()
    saved_at = storage.save(data)
    return {"data": data.model_dump(), "savedAt": saved_at}


@app.get("/api/data/download")
def download_data():
    path = data_path()
    if not path.exists():
        storage.save(sample_data())
    return FileResponse(path, media_type="application/json", filename="cikgukit-data.json")


# ---------- PDF exports (RPH-7, PBD-5, ATT-3) ----------
# The front end sends its current state, so the PDF matches the screen even
# if the debounced autosave has not run yet.

class PdfRequest(BaseModel):
    lang: Literal["en", "ms"] = "en"
    state: AppData
    plan: Optional[RphPlan] = None  # rph
    recordId: Optional[str] = None  # pbd
    classId: Optional[str] = None  # attendance
    month: Optional[str] = None  # attendance, "YYYY-MM"


def _pdf_response(content: bytes, filename: str) -> Response:
    safe = re.sub(r"[^A-Za-z0-9 ._-]", "", filename).strip() or "cikgukit.pdf"
    return Response(content, media_type="application/pdf",
                    headers={"Content-Disposition": 'attachment; filename="' + safe + '"'})


@app.post("/api/pdf/rph")
def export_rph(req: PdfRequest):
    if req.plan is None:
        raise HTTPException(status_code=400, detail="plan is required")
    content = pdf.rph_pdf(req.state, req.plan, req.lang)
    name = "RPH " + req.plan.date + " " + req.plan.subject + ".pdf"
    return _pdf_response(content, name)


@app.post("/api/pdf/pbd")
def export_pbd(req: PdfRequest):
    record = None
    for r in req.state.pbd:
        if r.id == req.recordId:
            record = r
    if record is None:
        raise HTTPException(status_code=404, detail="PBD record not found")
    cls = req.state.find_class(record.classId)
    content = pdf.pbd_pdf(req.state, record, req.lang)
    return _pdf_response(content, "PBD " + record.subject + " " + cls.name + ".pdf")


@app.post("/api/pdf/attendance")
def export_attendance(req: PdfRequest):
    if not req.month or not re.fullmatch(r"\d{4}-\d{2}", req.month):
        raise HTTPException(status_code=400, detail="month must be YYYY-MM")
    cls = req.state.find_class(req.classId)
    if cls is None:
        raise HTTPException(status_code=404, detail="Class not found")
    content = pdf.attendance_pdf(req.state, cls, req.month, req.lang)
    return _pdf_response(content, "Kehadiran " + cls.name + " " + req.month + ".pdf")


# Serve the built React app (npm run build) on the same port for demo day.
if FRONTEND_DIST.exists():
    app.mount("/", StaticFiles(directory=FRONTEND_DIST, html=True), name="frontend")
