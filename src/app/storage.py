"""Read and write the teacher's JSON file (PRD DATA-1, DATA-2)."""
import json
import os
import shutil
from datetime import datetime
from pathlib import Path
from typing import Optional, Tuple

from .config import data_path
from .models import AppData
from .sample import sample_data


def load() -> Tuple[AppData, bool]:
    """Return (data, is_sample). Falls back to sample data when no file exists yet."""
    path = data_path()
    if not path.exists():
        return sample_data(), True
    with path.open("r", encoding="utf-8") as f:
        raw = json.load(f)
    return AppData.model_validate(raw), False


def save(data: AppData) -> str:
    """Write atomically: temp file, keep previous copy as .bak, then replace. Returns ISO save time."""
    path = data_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    with tmp.open("w", encoding="utf-8") as f:
        json.dump(data.model_dump(), f, ensure_ascii=False, indent=2)
    if path.exists():
        shutil.copyfile(path, path.with_suffix(path.suffix + ".bak"))
    os.replace(tmp, path)
    return datetime.now().isoformat(timespec="seconds")


def last_saved() -> Optional[str]:
    path: Path = data_path()
    if not path.exists():
        return None
    return datetime.fromtimestamp(path.stat().st_mtime).isoformat(timespec="seconds")
