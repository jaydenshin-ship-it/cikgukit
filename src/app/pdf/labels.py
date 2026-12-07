"""Labels printed on the PDFs, in English and Malay (OQ: language split)."""

LABELS = {
    "en": {
        "rphDoc": "DAILY LESSON PLAN",
        "pbdDoc": "CLASSROOM ASSESSMENT (PBD) REPORT",
        "attDoc": "MONTHLY ATTENDANCE REPORT",
        "year": "Year / class", "subject": "Subject", "topic": "Topic", "date": "Date", "time": "Time",
        "skills": "Generic skills", "duration": "Duration", "pupils": "Number of pupils",
        "sk": "Content standard", "sp": "Learning standard", "obj": "Learning objectives",
        "out": "Learning outcomes", "prior": "Prior knowledge",
        "stage": "Stage", "teacherAct": "Teacher activity", "pupilAct": "Pupil activity",
        "mat": "Teaching and learning materials", "org": "Class organisation",
        "step": "Step", "minutes": "min",
        "steps": ["Set induction", "Recall of previous learning", "Learning outcomes", "Learning activity",
                  "Collaborative / cooperative activity", "Assessment", "Closure"],
        "journal": "Daily journal", "obs": "Observation", "eval": "Evaluation",
        "short": "Short-term action", "long": "Long-term action",
        "class": "Class", "teacher": "Teacher", "reportDate": "Report date",
        "no": "No.", "name": "Name", "mykid": "MyKid no.", "gender": "Gender", "male": "M", "female": "F",
        "overall": "Overall TP", "components": "Component", "tpCount": "Number of pupils at each TP",
        "admin": "Administrator", "adminPos": "Position", "verified": "Verified by",
        "month": "Month", "present": "Present", "absent": "Absent", "pct": "Attendance",
        "schoolDays": "School days recorded", "dayGrid": "Daily record", "key": "/ present, O absent",
        "signature": "Signature", "preparedBy": "Prepared by",
    },
    "ms": {
        "rphDoc": "RANCANGAN PENGAJARAN HARIAN",
        "pbdDoc": "LAPORAN PENTAKSIRAN BILIK DARJAH (PBD)",
        "attDoc": "LAPORAN KEHADIRAN BULANAN",
        "year": "Tahap / Tahun", "subject": "Mata pelajaran", "topic": "Tajuk", "date": "Tarikh", "time": "Masa",
        "skills": "Kemahiran generik", "duration": "Tempoh masa", "pupils": "Bilangan murid",
        "sk": "Standard kandungan", "sp": "Standard pembelajaran", "obj": "Objektif pembelajaran",
        "out": "Hasil pembelajaran", "prior": "Pengetahuan sedia ada",
        "stage": "Peringkat", "teacherAct": "Aktiviti guru", "pupilAct": "Aktiviti murid",
        "mat": "Bahan pengajaran & pembelajaran", "org": "Organisasi kelas",
        "step": "Langkah", "minutes": "minit",
        "steps": ["Set induksi", "Ulangkaji pembelajaran lepas", "Hasil pembelajaran", "Aktiviti pembelajaran",
                  "Aktiviti kolaboratif / koperatif", "Pentaksiran", "Penutup"],
        "journal": "Jurnal harian", "obs": "Pemerhatian", "eval": "Penilaian",
        "short": "Tindakan jangka pendek", "long": "Tindakan jangka panjang",
        "class": "Kelas", "teacher": "Guru", "reportDate": "Tarikh pelaporan",
        "no": "Bil.", "name": "Nama", "mykid": "No. MyKid", "gender": "Jantina", "male": "L", "female": "P",
        "overall": "TP keseluruhan", "components": "Komponen", "tpCount": "Bilangan murid mengikut TP",
        "admin": "Pentadbir", "adminPos": "Jawatan", "verified": "Disahkan oleh",
        "month": "Bulan", "present": "Hadir", "absent": "Tidak hadir", "pct": "Kehadiran",
        "schoolDays": "Hari persekolahan direkod", "dayGrid": "Rekod harian", "key": "/ hadir, O tidak hadir",
        "signature": "Tandatangan", "preparedBy": "Disediakan oleh",
    },
}

MONTHS = {
    "en": ["January", "February", "March", "April", "May", "June", "July", "August",
           "September", "October", "November", "December"],
    "ms": ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos",
           "September", "Oktober", "November", "Disember"],
}


def labels(lang: str) -> dict:
    if lang in LABELS:
        return LABELS[lang]
    return LABELS["en"]


def month_name(month: str, lang: str) -> str:
    """'2026-11' -> 'November 2026'."""
    year, m = month.split("-")
    names = MONTHS.get(lang, MONTHS["en"])
    return names[int(m) - 1] + " " + year
