import { isWeekend, monthName, monthStats, pct } from '../lib/util.js';
import { useApp } from '../store.jsx';

// PRD ATT-1 to ATT-3
export default function AttendanceView() {
  const { state, update, t, lang, cls, attDate, setAttDate, attMonth, setAttMonth, runExport } = useApp();

  if (!cls) {
    return <p className="empty">{t('noClasses')}</p>;
  }
  const day = (state.attendance[cls.id] || {})[attDate] || {};

  let present = 0;
  let absent = 0;
  for (const st of cls.students) {
    if (day[st.id] === 'P') {
      present++;
    } else if (day[st.id] === 'A') {
      absent++;
    }
  }

  const editDay = (mutate) => update((s) => {
    if (!s.attendance[cls.id]) {
      s.attendance[cls.id] = {};
    }
    if (!s.attendance[cls.id][attDate]) {
      s.attendance[cls.id][attDate] = {};
    }
    mutate(s.attendance[cls.id][attDate]);
    if (Object.keys(s.attendance[cls.id][attDate]).length === 0) {
      delete s.attendance[cls.id][attDate]; // an empty day is not a school day
    }
  });

  // ATT-1: one click per pupil; clicking the active choice clears it.
  const mark = (sid, v) => editDay((d) => {
    if (d[sid] === v) {
      delete d[sid];
    } else {
      d[sid] = v;
    }
  });

  const allPresent = () => editDay((d) => {
    for (const st of cls.students) {
      d[st.id] = 'P';
    }
  });

  const ms = monthStats(state, cls, attMonth);

  return (
    <>
      <header className="vh"><h1>{t('attTitle')}</h1><p>{t('attSub')}</p></header>
      <div className="g2">
        <section className="card">
          <h2>{t('daily')} · {cls.name}</h2>
          <div className="ctl">
            <label className="f"><span>{t('date')}</span>
              <input type="date" value={attDate} onChange={(e) => {
                if (e.target.value) {
                  setAttDate(e.target.value);
                }
              }} />
            </label>
            <button className="btn ghost" onClick={allPresent}>{t('allPresent')}</button>
          </div>
          {isWeekend(attDate) && <p className="warn">{t('weekend')}</p>}
          <div className="sum">
            <span><b>{present}</b>{t('present')}</span>
            <span><b>{absent}</b>{t('absent')}</span>
            <span><b>{cls.students.length - present - absent}</b>{t('unmarked')}</span>
          </div>
          {cls.students.length === 0 && <p className="empty">{t('noStudents')}</p>}
          {cls.students.map((st, i) => (
            <div className="ar" key={st.id}>
              <span className="nm"><small>{i + 1}.</small>{st.name}</span>
              <div className="seg" role="group" aria-label={st.name}>
                <button className={'p' + (day[st.id] === 'P' ? ' on' : '')} aria-pressed={day[st.id] === 'P'} onClick={() => mark(st.id, 'P')}>{t('present')}</button>
                <button className={'a' + (day[st.id] === 'A' ? ' on' : '')} aria-pressed={day[st.id] === 'A'} onClick={() => mark(st.id, 'A')}>{t('absent')}</button>
              </div>
            </div>
          ))}
        </section>

        <section className="card">
          <h2>{t('monthly')}</h2>
          <div className="ctl">
            <label className="f"><span>{t('month')}</span>
              <input type="month" value={attMonth} onChange={(e) => {
                if (e.target.value) {
                  setAttMonth(e.target.value);
                }
              }} />
            </label>
            <button className="btn" onClick={() => runExport('attendance', { classId: cls.id, month: attMonth })}>{t('exportPdf')}</button>
          </div>
          <p className="hint" style={{ margin: '4px 0 8px' }}>{ms.dates.length} {t('days')} · {monthName(attMonth, lang)}</p>
          <table className="tbl">
            <thead><tr><th>{t('name')}</th><th className="r">{t('present')}</th><th className="r">{t('absent')}</th><th className="r">{t('pct')}</th></tr></thead>
            <tbody>
              {ms.rows.map((x) => (
                <tr key={x.st.id}>
                  <td>{x.st.name}</td><td className="r">{x.p}</td><td className="r">{x.a}</td>
                  <td className="r"><span className="pct">{pct(x.p, x.a)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}
