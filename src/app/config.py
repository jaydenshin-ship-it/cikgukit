import os
from pathlib import Path


def data_path() -> Path:
    """Where the teacher's JSON file lives. Read on every call so tests can override it."""
    custom = os.environ.get("CIKGUKIT_DATA")
    if custom:
        return Path(custom).expanduser()
    return Path.home() / "CikguKit" / "cikgukit-data.json"


# Built React app (npm run build). Served by FastAPI when it exists.
FRONTEND_DIST = Path(__file__).resolve().parents[2] / "frontend" / "dist"
