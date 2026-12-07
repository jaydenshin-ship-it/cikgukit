import Field from '../components/Field.jsx';
import { blankRph, todayIso, uid } from '../lib/util.js';
import { useApp } from '../store.jsx';

// PRD RPH-1 to RPH-7. The teacher writes all content; the app only lays it out.
export default function RphView() {
  const { state, update, t, toast, cls, draft, setDraft, runExport } = useApp();

  if (!cls) {
    return <p className="empty">{t('noClasses')}</p>;
  }
  const d = draft || blankRph(cls);
  const plans = state.rph.filter((p) => p.classId === cls.id);

  const setTop = (key) => (v) => setDraft({ ...d, [key]: v });
  const setJournal = (key) => (v) => setDraft({ ...d, journal: { ...d.journal, [key]: v } });
  const setStep = (i, key) => (v) => {
    const steps = d.steps.map((s, j) => {
      if (j === i) {
        return { ...s, [key]: v };
      }
      return s;
    });
    setDraft({ ...d, steps });
  };

  let totalMin = 0;
  for (const s of d.steps) {
    totalMin += Number(s.min) || 0;
  }

  const savePlan = () => {
    const plan = structuredClone(d);
    plan.classId = cls.id;
    if (!plan.id) {
      plan.id = 'r' + uid();
    }
    update((s) => {
      const i = s.rph.findIndex((p) => p.id === plan.id);
      if (i >= 0) {
        s.rph[i] = plan;
      } else {
        s.rph.unshift(plan);
      }
    });
    setDraft(plan);
    toast(t('saved'));
  };

  const openPlan = (p) => setDraft(structuredClone(p));

  // RPH-6: start a new plan from a past one
  const copyPlan = (p) => {
    const copy = structuredClone(p);
    copy.id = null;
    copy.date = todayIso();
    copy.journal = { obs: '', eval: '', short: '', long: '' };
    setDraft(copy);
  };

  const deletePlan = (p) => {
    if (!window.confirm(t('confirmDeletePlan'))) {
      return;
    }
    update((s) => {
      s.rph = s.rph.filter((x) => x.id !== p.id);
    });
    if (d.id === p.id) {
      setDraft(blankRph(cls));
    }
  };

  const exportPdf = () => runExport('rph', { plan: { ...d, classId: cls.id } });

  const S = (i, key, label) => <Field area label={label} value={d.steps[i][key]} onChange={setStep(i, key)} />;

  return (
    <>
      <header className="vh"><h1>{t('rphTitle')}</h1><p>{t('rphSub')}</p></header>
      <div className="rgrid">
        <aside className="card plans">
          <div className="ch">
            <h2>{t('savedPlans')}</h2>
            <button className="btn ghost" onClick={() => setDraft(blankRph(cls))}>{t('newPlan')}</button>
          </div>
          {plans.length ? (
            <ul className="plist">
              {plans.map((p) => (
                <li key={p.id} className={p.id === d.id ? 'on' : ''}>
                  <b>{p.subject || '—'} · {p.topic || '—'}</b><span>{p.date}</span>
                  <div className="pa">
                    <button className="lnk" onClick={() => openPlan(p)}>{t('open')}</button>
                    <button className="lnk" onClick={() => copyPlan(p)}>{t('copy')}</button>
                    <button className="x" onClick={() => deletePlan(p)}>{t('deletePlan')}</button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty">{t('noPlans')}</p>
          )}
        </aside>

        <div>
          {!d.id && <p className="warn">{t('unsaved')}</p>}
          <section className="card">
            <div className="fg g3">
              <Field label={t('f_year')} value={d.year} onChange={setTop('year')} />
              <Field label={t('f_subject')} value={d.subject} onChange={setTop('subject')} />
              <Field label={t('f_topic')} value={d.topic} onChange={setTop('topic')} />
              <Field label={t('f_date')} type="date" value={d.date} onChange={setTop('date')} />
              <Field label={t('f_time')} type="time" value={d.time} onChange={setTop('time')} />
              <Field label={t('f_duration')} value={d.duration} onChange={setTop('duration')} />
              <Field label={t('f_skills')} value={d.skills} onChange={setTop('skills')} w="wide" />
              <label className="f"><span>{t('f_pupils')}</span><output>{cls.students.length}</output></label>
            </div>
          </section>

          <section className="card">
            <div className="fg">
              <Field area label={t('f_sk')} value={d.sk} onChange={setTop('sk')} />
              <Field area label={t('f_sp')} value={d.sp} onChange={setTop('sp')} />
              <Field area label={t('f_obj')} value={d.obj} onChange={setTop('obj')} w="full" />
              <Field area label={t('f_out')} value={d.out} onChange={setTop('out')} />
              <Field area label={t('f_prior')} value={d.prior} onChange={setTop('prior')} />
            </div>
          </section>

          <section className="card">
            <div className="ch"><h2>{t('stepsH')}</h2><span className="total">{t('totalMin')}: {totalMin} {t('minutes')}</span></div>
            {d.steps.map((s, i) => (
              <div className="step" key={i}>
                <div className="sh">
                  <h3><b>{t('step')} {i + 1}</b>{t('s' + (i + 1))}</h3>
                  <label className="mins">
                    <input type="number" min="0" inputMode="numeric" aria-label={t('minutes')} value={s.min}
                      onChange={(e) => setStep(i, 'min')(e.target.value)} />
                    <span>{t('minutes')}</span>
                  </label>
                </div>
                <div className="fg">
                  {S(i, 'teacher', t('st_teacher'))}
                  {S(i, 'pupil', t('st_pupil'))}
                  {S(i, 'mat', t('st_mat'))}
                  {S(i, 'org', t('st_org'))}
                </div>
              </div>
            ))}
          </section>

          <section className="card">
            <h2>{t('journal')}</h2>
            <div className="fg">
              <Field area label={t('j_obs')} value={d.journal.obs} onChange={setJournal('obs')} />
              <Field area label={t('j_eval')} value={d.journal.eval} onChange={setJournal('eval')} />
              <Field area label={t('j_short')} value={d.journal.short} onChange={setJournal('short')} />
              <Field area label={t('j_long')} value={d.journal.long} onChange={setJournal('long')} />
            </div>
          </section>

          <div className="actions">
            <button className="btn" onClick={savePlan}>{t('savePlan')}</button>
            <button className="btn ghost" onClick={exportPdf}>{t('exportPdf')}</button>
          </div>
        </div>
      </div>
    </>
  );
}
