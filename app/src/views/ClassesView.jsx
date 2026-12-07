import { useState } from 'react';
import Field from '../components/Field.jsx';
import { parsePupilCsv } from '../lib/csv.js';
import { uid } from '../lib/util.js';
import { useApp } from '../store.jsx';

// PRD CS-1 to CS-5
export default function ClassesView() {
  const { state, update, t, toast, cls, switchClass } = useApp();
  const [newClass, setNewClass] = useState('');
  const [renaming, setRenaming] = useState(null); // { id, name }
  const [ns, setNs] = useState({ name: '', mykid: '', gender: 'M' });

  const setSchool = (key) => (v) => update((s) => {
    s.school[key] = v;
  });

  const addClass = () => {
    const name = newClass.trim();
    if (!name) {
      toast(t('needName'));
      return;
    }
    const id = 'c' + uid();
    update((s) => {
      s.classes.push({ id, name, students: [] });
      s.attendance[id] = {};
    });
    setNewClass('');
    switchClass(id, { id, name });
  };

  const saveRename = () => {
    const name = renaming.name.trim();
    if (!name) {
      toast(t('needName'));
      return;
    }
    update((s) => {
      s.classes.find((k) => k.id === renaming.id).name = name;
    });
    setRenaming(null);
  };

  const deleteClass = (k) => {
    if (!window.confirm(t('confirmDeleteClass', { name: k.name }))) {
      return;
    }
    update((s) => {
      s.classes = s.classes.filter((x) => x.id !== k.id);
      s.rph = s.rph.filter((p) => p.classId !== k.id);
      s.pbd = s.pbd.filter((r) => r.classId !== k.id);
      delete s.attendance[k.id];
      if (s.cur === k.id) {
        if (s.classes.length) {
          s.cur = s.classes[0].id;
        } else {
          s.cur = null;
        }
      }
    });
  };

  const setStudent = (id, key) => (e) => {
    const v = e.target.value;
    update((s) => {
      const k = s.classes.find((x) => x.id === cls.id);
      k.students.find((st) => st.id === id)[key] = v;
    });
  };

  const addStudent = () => {
    const name = ns.name.trim();
    if (!name) {
      toast(t('needName'));
      return;
    }
    update((s) => {
      s.classes.find((x) => x.id === cls.id).students.push({ id: 's' + uid(), name, mykid: ns.mykid.trim(), gender: ns.gender });
    });
    setNs({ name: '', mykid: '', gender: ns.gender });
    document.getElementById('nsName').focus();
  };

  const removeStudent = (id) => {
    update((s) => {
      const k = s.classes.find((x) => x.id === cls.id);
      k.students = k.students.filter((st) => st.id !== id);
    });
  };

  const importCsv = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) {
      return;
    }
    const pupils = parsePupilCsv(await file.text());
    update((s) => {
      const k = s.classes.find((x) => x.id === cls.id);
      for (const p of pupils) {
        k.students.push({ id: 's' + uid(), ...p });
      }
    });
    toast(pupils.length + ' ' + t('imported'));
  };

  const onEnter = (fn) => (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      fn();
    }
  };

  return (
    <>
      <header className="vh"><h1>{t('classesTitle')}</h1><p>{t('classesSub')}</p></header>
      <div className="g2">
        <section className="card">
          <h2>{t('school')}</h2>
          <div className="fg">
            <Field label={t('schoolName')} value={state.school.name} onChange={setSchool('name')} w="wide" />
            <Field label={t('address')} value={state.school.address} onChange={setSchool('address')} w="wide" />
            <Field label={t('teacher')} value={state.school.teacher} onChange={setSchool('teacher')} w="wide" />
            <Field label={t('admin')} value={state.school.admin} onChange={setSchool('admin')} />
            <Field label={t('adminPos')} value={state.school.adminPos} onChange={setSchool('adminPos')} />
          </div>
        </section>
        <section className="card">
          <h2>{t('classes')}</h2>
          {state.classes.length === 0 && <p className="empty">{t('noClasses')}</p>}
          <ul className="clist">
            {state.classes.map((k) => (
              <li key={k.id} className="crowwrap">
                {renaming && renaming.id === k.id ? (
                  <div className="rename">
                    <input autoFocus aria-label={t('className')} value={renaming.name}
                      onChange={(e) => setRenaming({ ...renaming, name: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          saveRename();
                        } else if (e.key === 'Escape') {
                          setRenaming(null);
                        }
                      }} />
                    <button className="btn" onClick={saveRename}>OK</button>
                  </div>
                ) : (
                  <>
                    <button className={'crow' + (cls && k.id === cls.id ? ' on' : '')} onClick={() => switchClass(k.id)}>
                      <b>{k.name}</b><span>{k.students.length} {t('studentsCount')}</span>
                    </button>
                    <button className="lnk" onClick={() => setRenaming({ id: k.id, name: k.name })}>{t('renameClass')}</button>
                    <button className="x" onClick={() => deleteClass(k)}>{t('deleteClass')}</button>
                  </>
                )}
              </li>
            ))}
          </ul>
          <div className="row">
            <input placeholder={t('newClassPh')} aria-label={t('addClass')} value={newClass}
              onChange={(e) => setNewClass(e.target.value)} onKeyDown={onEnter(addClass)} />
            <button className="btn" onClick={addClass}>{t('addClass')}</button>
          </div>
        </section>
      </div>

      {cls && (
        <section className="card">
          <div className="ch">
            <h2>{t('students')} · {cls.name}</h2>
            <label className="btn ghost file">{t('importCsv')}<input type="file" accept=".csv,text/csv" onChange={importCsv} /></label>
          </div>
          <p className="hint">{t('csvHint')}</p>
          {cls.students.length ? (
            <table className="tbl">
              <thead><tr><th className="num">{t('n')}</th><th>{t('name')}</th><th>{t('mykid')}</th><th>{t('gender')}</th><th /></tr></thead>
              <tbody>
                {cls.students.map((st, i) => (
                  <tr key={st.id}>
                    <td className="num">{i + 1}</td>
                    <td><input aria-label={t('name')} value={st.name} onChange={setStudent(st.id, 'name')} /></td>
                    <td><input aria-label={t('mykid')} value={st.mykid} onChange={setStudent(st.id, 'mykid')} /></td>
                    <td>
                      <select aria-label={t('gender')} value={st.gender} onChange={setStudent(st.id, 'gender')}>
                        <option value="M">{t('male')}</option><option value="F">{t('female')}</option>
                      </select>
                    </td>
                    <td><button className="x" onClick={() => removeStudent(st.id)}>{t('remove')}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="empty">{t('noStudents')}</p>
          )}
          <div className="addrow">
            <input id="nsName" placeholder={t('name')} aria-label={t('name')} value={ns.name}
              onChange={(e) => setNs({ ...ns, name: e.target.value })} onKeyDown={onEnter(addStudent)} />
            <input placeholder={t('mykid')} aria-label={t('mykid')} value={ns.mykid}
              onChange={(e) => setNs({ ...ns, mykid: e.target.value })} onKeyDown={onEnter(addStudent)} />
            <select aria-label={t('gender')} value={ns.gender} onChange={(e) => setNs({ ...ns, gender: e.target.value })}>
              <option value="M">{t('male')}</option><option value="F">{t('female')}</option>
            </select>
            <button className="btn" onClick={addStudent}>{t('addStudent')}</button>
          </div>
        </section>
      )}
    </>
  );
}
