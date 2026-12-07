import { useEffect, useState } from 'react';
import { IconAttendance, IconClasses, IconData, IconPbd, IconRph } from './components/Icons.jsx';
import { useApp } from './store.jsx';
import AttendanceView from './views/AttendanceView.jsx';
import ClassesView from './views/ClassesView.jsx';
import DataView from './views/DataView.jsx';
import PbdView from './views/PbdView.jsx';
import RphView from './views/RphView.jsx';

const ROUTES = [
  { id: 'classes', label: 'nav_classes', Icon: IconClasses, View: ClassesView },
  { id: 'rph', label: 'nav_rph', Icon: IconRph, View: RphView },
  { id: 'pbd', label: 'nav_pbd', Icon: IconPbd, View: PbdView },
  { id: 'attendance', label: 'nav_att', Icon: IconAttendance, View: AttendanceView },
  { id: 'data', label: 'nav_data', Icon: IconData, View: DataView },
];

function readHash() {
  const id = window.location.hash.slice(1);
  const found = ROUTES.find((r) => r.id === id);
  if (found) {
    return found.id;
  }
  return 'classes';
}

function SaveStatus() {
  const { saveStatus, t } = useApp();
  if (saveStatus === 'idle') {
    return null;
  }
  const text = { saving: t('saving'), saved: t('savedOk'), error: t('saveErr') }[saveStatus];
  return <span className={'save ' + saveStatus} role="status"><i />{text}</span>;
}

export default function App() {
  const { state, loadError, lang, setLang, t, cls, switchClass, toastMsg } = useApp();
  const [route, setRoute] = useState(readHash);

  useEffect(() => {
    const onHash = () => {
      setRoute(readHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  if (loadError) {
    return (
      <div className="center"><div className="card"><h1>CikguKit</h1><p className="err">{t('loadErr')}</p><p className="mono">{loadError}</p></div></div>
    );
  }
  if (!state) {
    return <div className="center"><p>{t('loading')}</p></div>;
  }

  const { View } = ROUTES.find((r) => r.id === route);

  return (
    <div className="app">
      <aside className="side">
        <div className="brand"><i /><div>CikguKit<small>{t('tagline')}</small></div></div>
        <nav>
          {ROUTES.map(({ id, label, Icon }) => (
            <a key={id} href={'#' + id} className={id === route ? 'on' : ''} aria-current={id === route ? 'page' : undefined}>
              <Icon /><span>{t(label)}</span>
            </a>
          ))}
        </nav>
        <p className="foot">{state.school.name}</p>
      </aside>
      <div>
        <header className="top">
          <div className="cl">
            <label htmlFor="clsSel">{t('classLbl')}</label>
            <select id="clsSel" value={cls ? cls.id : ''} onChange={(e) => switchClass(e.target.value)} disabled={!cls}>
              {state.classes.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}
            </select>
          </div>
          <div className="topr">
            <SaveStatus />
            <div className="lang" role="group" aria-label="Language">
              <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
              <button className={lang === 'ms' ? 'on' : ''} onClick={() => setLang('ms')} aria-pressed={lang === 'ms'}>BM</button>
            </div>
          </div>
        </header>
        <main className="page"><View /></main>
      </div>
      {toastMsg && <div className="toast" role="status">{toastMsg}</div>}
    </div>
  );
}
