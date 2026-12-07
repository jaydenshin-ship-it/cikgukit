"""Shape of the teacher's data file. Pydantic checks a loaded or saved file before it is used."""
from typing import Dict, List, Literal, Optional

from pydantic import BaseModel, Field

DATA_VERSION = 1


class School(BaseModel):
    name: str = ""
    address: str = ""
    teacher: str = ""
    admin: str = ""
    adminPos: str = ""


class Student(BaseModel):
    id: str
    name: str
    mykid: str = ""
    gender: Literal["M", "F"] = "M"


class SchoolClass(BaseModel):
    id: str
    name: str
    students: List[Student] = Field(default_factory=list)


class RphStep(BaseModel):
    min: str = ""
    teacher: str = ""
    pupil: str = ""
    mat: str = ""
    org: str = ""


class Journal(BaseModel):
    obs: str = ""
    eval: str = ""
    short: str = ""
    long: str = ""


class RphPlan(BaseModel):
    id: Optional[str] = None
    classId: Optional[str] = None
    year: str = ""
    subject: str = ""
    topic: str = ""
    date: str = ""
    time: str = ""
    skills: str = ""
    duration: str = ""
    sk: str = ""
    sp: str = ""
    obj: str = ""
    out: str = ""
    prior: str = ""
    steps: List[RphStep] = Field(default_factory=lambda: [RphStep() for _ in range(7)])
    journal: Journal = Field(default_factory=Journal)


class Component(BaseModel):
    id: str
    name: str


TP = int  # 1..6, checked in PbdRecord


class PbdRecord(BaseModel):
    id: str
    classId: str
    subject: str
    comps: List[Component] = Field(default_factory=list)
    marks: Dict[str, Dict[str, TP]] = Field(default_factory=dict)  # studentId -> componentId -> TP
    overall: Dict[str, TP] = Field(default_factory=dict)  # studentId -> TP

    def model_post_init(self, __context) -> None:
        for row in self.marks.values():
            for v in row.values():
                if v < 1 or v > 6:
                    raise ValueError("TP must be between 1 and 6")
        for v in self.overall.values():
            if v < 1 or v > 6:
                raise ValueError("TP must be between 1 and 6")


# classId -> "YYYY-MM-DD" -> studentId -> "P" | "A"
Attendance = Dict[str, Dict[str, Dict[str, Literal["P", "A"]]]]


class AppData(BaseModel):
    version: int = DATA_VERSION
    school: School = Field(default_factory=School)
    classes: List[SchoolClass] = Field(default_factory=list)
    cur: Optional[str] = None
    rph: List[RphPlan] = Field(default_factory=list)
    pbd: List[PbdRecord] = Field(default_factory=list)
    attendance: Attendance = Field(default_factory=dict)

    def find_class(self, class_id: Optional[str]) -> Optional[SchoolClass]:
        for c in self.classes:
            if c.id == class_id:
                return c
        if self.classes:
            return self.classes[0]
        return None
