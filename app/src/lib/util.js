export const uid = () => Math.random().toString(36).slice(2, 9);

const pad = (n) => String(n).padStart(2, '0');

export function isoDate(d) {
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

export function parseIso(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d || 1);
}

export const todayIso = () => isoDate(new Date());

export function isWeekend(iso) {
  const day = parseIso(iso).getDay();
  return day === 0 || day === 6;
}

export function monthName(month, lang) {
  let locale = 'en-GB';
  if (lang === 'ms') {
    locale = 'ms-MY';
  }
  return parseIso(month + '-01').toLocaleDateString(locale, { month: 'long', year: 'numeric' });
}

export function pct(present, absent) {
  if (present + absent === 0) {
    return '–';
  }
  return Math.round((present * 100) / (present + absent)) + '%';
}

// Totals per pupil for one month ("YYYY-MM"). Same rules as backend/app/pdf/render.py month_stats.
export function monthStats(state, cls, month) {
  const reg = state.attendance[cls.id] || {};
  const dates = Object.keys(reg).filter((d) => d.startsWith(month)).sort();
  const rows = cls.students.map((st) => {
    let p = 0;
    let a = 0;
    for (const d of dates) {
      if (reg[d][st.id] === 'P') {
        p++;
      } else if (reg[d][st.id] === 'A') {
        a++;
      }
    }
    return { st, p, a };
  });
  return { dates, rows };
}

export function blankRph(cls) {
  const steps = [];
  for (let i = 0; i < 7; i++) {
    steps.push({ min: '', teacher: '', pupil: '', mat: '', org: '' });
  }
  return {
    id: null,
    classId: cls ? cls.id : null,
    year: cls ? 'Tahun ' + cls.name : '',
    subject: '', topic: '', date: todayIso(), time: '08:00', skills: '', duration: '60 minit',
    sk: '', sp: '', obj: '', out: '', prior: '',
    steps,
    journal: { obs: '', eval: '', short: '', long: '' },
  };
}

// Rounded average of a pupil's component TPs, or undefined if none are marked.
export function averageTp(record, studentId) {
  const row = record.marks[studentId] || {};
  let sum = 0;
  let count = 0;
  for (const cp of record.comps) {
    const v = Number(row[cp.id]);
    if (v >= 1 && v <= 6) {
      sum += v;
      count++;
    }
  }
  if (count === 0) {
    return undefined;
  }
  return Math.round(sum / count);
}
