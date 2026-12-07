import { useState } from 'react';
import TpSelect from '../components/TpSelect.jsx';
import { averageTp, uid } from '../lib/util.js';
import { useApp } from '../store.jsx';

const LEVELS = [1, 2, 3, 4, 5, 6];

// PBD-6 (part): TP spread per component as stacked bars.
function Distribution({ record, cls }) {
  const n = cls.students.length || 1;
  return (
    <>
      {record.comps.map((cp) => {
        const cnt = [0, 0, 0, 0, 0, 0, 0];
        let tot = 0;
        for (const st of cls.students) {
          const v = Number((record.marks[st.id] || {})[cp.id]);
          if (v >= 1 && v <= 6) {
            cnt[v]++;
            tot++;
          }
        }
        return (
          <div className="dr" key={cp.id}>
            <span className="dl">{cp.name}</span>
            <div className="bar">
              {LEVELS.filter((v) => cnt[v]).map((v) => {
                const w = (cnt[v] * 100) / n;
                return <i key={v} className={'tp' + v} style={{ width: w + '%' }} title={'TP' + v + ': ' + cnt[v]}>{w >= 8 ? cnt[v] : ''}</i>;
              })}
            </div>
            <span className="dn">{tot}/{cls.students.length}</span>
          </div>
        );
      })}
      <div className="legend">{LEVELS.map((v) => <span key={v}><i className={'tp' + v} />TP{v}</span>)}</div>
    </>
  );
}

// PRD PBD-1 to PBD-6
export default function PbdView() {
  const { state, update, t, toast, cls, curPbd, setCurPbd, runExport } = useApp();
  const [newSubj, setNewSubj] = useState('');
  const [newComp, setNewComp] = useState('');

  if (!cls) {
    return <p className="empty">{t('noClasses')}</p>;
  }
  const recs = state.pbd.filter((r) => r.classId === cls.id);
  let r = recs.find((x) => x.id === curPbd);
  if (!r) {
    r = recs[0];
  }

  const editRecord = (mutate) => update((s) => {
    mutate(s.pbd.find((x) => x.id === r.id));
  });

  const addSubject = () => {
    const subject = newSubj.trim();
    if (!subject) {
      toast(t('needName'));
      return;
    }
    const id = 'p' + uid();
    update((s) => {
      s.pbd.push({ id, classId: cls.id, subject, comps: [], marks: {}, overall: {} });
    });
    setCurPbd(id);
    setNewSubj('');
  };

  const deleteSubject = () => {
    if (!window.confirm(t('confirmDeleteSubject', { name: r.subject }))) {
      return;
    }
    update((s) => {
      s.pbd = s.pbd.filter((x) => x.id !== r.id);
    });
    setCurPbd(null);
  };

  const addComp = () => {
    const name = newComp.trim();
    if (!name) {
      toast(t('needName'));
      return;
    }
    editRecord((rec) => rec.comps.push({ id: 'k' + uid(), name }));
    setNewComp('');
  };

  const delComp = (id) => editRecord((rec) => {
    rec.comps = rec.comps.filter((cp) => cp.id !== id);
    for (const sid of Object.keys(rec.marks)) {
      delete rec.marks[sid][id];
    }
  });

  const setMark = (sid, cid, v) => editRecord((rec) => {
    if (!rec.marks[sid]) {
      rec.marks[sid] = {};
    }
    if (v === undefined) {
      delete rec.marks[sid][cid];
    } else {
      rec.marks[sid][cid] = v;
    }
  });

  const setOverall = (sid, v) => editRecord((rec) => {
    if (v === undefined) {
      delete rec.overall[sid];
    } else {
      rec.overall[sid] = v;
    }
  });

  // OQ PBD-3: a suggestion only; the teacher can still change each value.
  const fillFromAverage = () => editRecord((rec) => {
    for (const st of cls.students) {
      const avg = averageTp(rec, st.id);
      if (avg !== undefined) {
        rec.overall[st.id] = avg;
      }
    }
  });

  const onEnter = (fn) => (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      fn();
    }
  };

  return (
    <>
      <header className="vh"><h1>{t('pbdTitle')}</h1><p>{t('pbdSub')}</p></header>
      <section className="card">
        <h2>{t('subjects')}</h2>
        <div className="chips">
          {recs.map((x) => (
            <button key={x.id} className={'chip' + (r && x.id === r.id ? ' on' : '')} onClick={() => setCurPbd(x.id)}>{x.subject}</button>
          ))}
        </div>
        <div className="row">
          <input placeholder={t('newSubjPh')} aria-label={t('addSubject')} value={newSubj}
            onChange={(e) => setNewSubj(e.target.value)} onKeyDown={onEnter(addSubject)} />
          <button className="btn" onClick={addSubject}>{t('addSubject')}</button>
        </div>
      </section>

      {!r && <p className="empty">{t('noSubject')}</p>}

      {r && (
        <section className="card">
          <div className="ch">
            <h2>{t('components')} · {r.subject}</h2>
            <button className="x" onClick={deleteSubject}>{t('deleteSubject')}</button>
          </div>
          <div className="chips">
            {r.comps.map((cp) => (
              <span className="chip" key={cp.id}>
                {cp.name}
                <button className="del" onClick={() => delComp(cp.id)} aria-label={t('remove') + ' ' + cp.name}>×</button>
              </span>
            ))}
          </div>
          <div className="row">
            <input placeholder={t('compPh')} aria-label={t('addComp')} value={newComp}
              onChange={(e) => setNewComp(e.target.value)} onKeyDown={onEnter(addComp)} />
            <button className="btn ghost" onClick={addComp}>{t('addComp')}</button>
          </div>
        </section>
      )}

      {r && !r.comps.length && <p className="empty">{t('noComp')}</p>}

      {r && r.comps.length > 0 && (
        <>
          <section className="card">
            <div className="scroll">
              <table className="tbl grid">
                <thead>
                  <tr>
                    <th className="num">{t('n')}</th><th>{t('name')}</th>
                    {r.comps.map((cp) => <th key={cp.id}>{cp.name}</th>)}
                    <th>{t('overall')}<span className="oq">{t('oq')}</span></th>
                  </tr>
                </thead>
                <tbody>
                  {cls.students.map((st, i) => (
                    <tr key={st.id}>
                      <td className="num">{i + 1}</td><td>{st.name}</td>
                      {r.comps.map((cp) => (
                        <td key={cp.id}>
                          <TpSelect label={st.name + ' ' + cp.name} value={(r.marks[st.id] || {})[cp.id]} onChange={(v) => setMark(st.id, cp.id, v)} />
                        </td>
                      ))}
                      <td><TpSelect label={st.name + ' ' + t('overall')} value={r.overall[st.id]} onChange={(v) => setOverall(st.id, v)} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="ovh">{t('oqOverall')}</p>
            <div className="btns" style={{ marginTop: 10 }}>
              <button className="btn ghost" onClick={fillFromAverage}>{t('fillAvg')}</button>
            </div>
          </section>
          <section className="card"><h2>{t('dist')}</h2><Distribution record={r} cls={cls} /></section>
          <div className="actions"><button className="btn" onClick={() => runExport('pbd', { recordId: r.id })}>{t('exportPdf')}</button></div>
        </>
      )}
    </>
  );
}
