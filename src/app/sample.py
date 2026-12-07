"""Sample data so the demo opens with a filled class (same as the HTML demo)."""
from datetime import date, timedelta

from .models import AppData

_A = [
    ("Ahmad Danial bin Rosli", "160312-10-1235", "M"),
    ("Nur Aisyah binti Kamal", "160521-14-1042", "F"),
    ("Tan Wei Ling", "160803-10-1188", "F"),
    ("Muthu a/l Raman", "160117-08-1351", "M"),
    ("Siti Hajar binti Azman", "161009-10-1260", "F"),
    ("Lim Jun Hao", "160228-14-1477", "M"),
    ("Priya a/p Suresh", "160615-10-1592", "F"),
    ("Muhammad Irfan bin Zulkifli", "161130-06-1033", "M"),
]
_B = [
    ("Nurul Iman binti Hassan", "160404-10-1120", "F"),
    ("Wong Kai Xuan", "160919-14-1219", "M"),
    ("Arjun a/l Kumar", "160707-08-1345", "M"),
]


def _students(rows, prefix):
    out = []
    for i, (name, mykid, gender) in enumerate(rows):
        out.append({"id": prefix + str(i), "name": name, "mykid": mykid, "gender": gender})
    return out


def sample_data() -> AppData:
    c1 = _students(_A, "a")
    c2 = _students(_B, "b")

    attendance = {"c1": {}, "c2": {}}
    d = date(2026, 11, 2)
    end = date(2026, 12, 4)
    while d <= end:
        if d.weekday() < 5:  # Mon-Fri
            rec = {}
            for i, st in enumerate(c1):
                if (d.day * 7 + i * 3) % 17 == 0:
                    rec[st["id"]] = "A"
                else:
                    rec[st["id"]] = "P"
            attendance["c1"][d.isoformat()] = rec
        d += timedelta(days=1)

    comps = []
    for i, n in enumerate(["Listening", "Speaking", "Reading", "Writing"]):
        comps.append({"id": "k" + str(i), "name": n})
    marks = {}
    overall = {}
    for i, st in enumerate(c1):
        marks[st["id"]] = {}
        total = 0
        for ci, cp in enumerate(comps):
            v = 2 + ((i * 3 + ci * 2) % 4)
            marks[st["id"]][cp["id"]] = v
            total += v
        overall[st["id"]] = round(total / len(comps))

    steps = [
        ("5", "Shows a lunchbox picture and asks what is inside.", "Name the foods they see.", "Picture card", "Whole class"),
        ("5", "Recalls food vocabulary from Unit 4.", "Answer quick-fire questions.", "Word cards", "Whole class"),
        ("5", "Shares the learning outcome.", "Read the outcome aloud.", "Whiteboard", "Whole class"),
        ("20", 'Models sentences: "Fruit is healthy because…"', "Practise sentences in pairs.", "Textbook p. 52", "Pairs"),
        ("15", "Gives each group a food pyramid task.", "Sort foods into the pyramid and present.", "Food pyramid worksheet", "Groups of 4"),
        ("7", "Asks each pupil to name one healthy food and why.", "Answer orally.", "Checklist", "Individual"),
        ("3", "Summarises and praises.", "Share one thing learned.", "", "Whole class"),
    ]
    step_dicts = []
    for s in steps:
        step_dicts.append({"min": s[0], "teacher": s[1], "pupil": s[2], "mat": s[3], "org": s[4]})

    return AppData.model_validate({
        "school": {
            "name": "SK Taman Sejahtera",
            "address": "Petaling Jaya, Selangor",
            "teacher": "Pn. Farah binti Ismail",
            "admin": "En. Roslan bin Ahmad",
            "adminPos": "Guru Besar",
        },
        "classes": [
            {"id": "c1", "name": "4 Bestari", "students": c1},
            {"id": "c2", "name": "4 Cerdik", "students": c2},
        ],
        "cur": "c1",
        "rph": [{
            "id": "r1", "classId": "c1", "year": "Tahun 4 Bestari", "subject": "English",
            "topic": "Unit 5: Food and health", "date": "2026-12-01", "time": "08:00",
            "skills": "Communication, collaboration", "duration": "60 minit",
            "sk": "2.1 Communicate simple information intelligibly",
            "sp": "2.1.2 Ask about and express healthy eating habits",
            "obj": "By the end of the lesson, pupils will be able to name 5 healthy foods and say why they are healthy.",
            "out": "Pupils can name and describe healthy foods in short sentences.",
            "prior": "Pupils know common food names from Unit 4.",
            "steps": step_dicts,
        }],
        "pbd": [
            {"id": "p1", "classId": "c1", "subject": "English", "comps": comps, "marks": marks, "overall": overall},
            {"id": "p2", "classId": "c1", "subject": "Science", "comps": [{"id": "k9", "name": "Scientific skills"}]},
        ],
        "attendance": attendance,
    })
