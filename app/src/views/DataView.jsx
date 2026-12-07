import * as api from '../lib/api.js';
import { useApp } from '../store.jsx';

// PRD DATA-1 to DATA-3
export default function DataView() {
  const { meta, t, toast, replaceState } = useApp();

  const loadFile = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) {
      return;
    }
    try {
      const o = JSON.parse(await file.text());
      if (!o || !Array.isArray(o.classes) || !o.school) {
        throw new Error('bad shape');
      }
      o.rph = o.rph || [];
      o.pbd = o.pbd || [];
      o.attendance = o.attendance || {};
      await api.putData(o); // back end validates; rejects bad files
      replaceState(o);
      toast(t('loaded'));
    } catch (err) {
      toast(t('invalid'));
    }
  };

  const reset = async () => {
    if (!window.confirm(t('confirmReset'))) {
      return;
    }
    const res = await api.resetData();
    replaceState(res.data);
    toast(t('resetDone'));
  };

  let saved = t('never');
  if (meta.savedAt) {
    saved = new Date(meta.savedAt).toLocaleString();
  }

  return (
    <>
      <header className="vh"><h1>{t('dataTitle')}</h1><p>{t('dataSub')}</p></header>
      <section className="card">
        <dl className="kv">
        <dt>{t('dataFile')}</dt><dd className="mono">{t('deviceStorage')}</dd>
          <dt>{t('lastSaved')}</dt><dd>{saved}</dd>
        </dl>
        <p className="hint" style={{ margin: '0 0 12px' }}>{t('dataHelp')}</p>
        <div className="btns">
          <button className="btn" onClick={api.downloadData}>{t('downloadJson')}</button>
          <label className="btn ghost file">{t('loadJson')}<input type="file" accept=".json,application/json" onChange={loadFile} /></label>
          <button className="btn ghost" onClick={reset}>{t('reset')}</button>
        </div>
      </section>
    </>
  );
}

