import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import * as api from './lib/api.js';
import { translate } from './lib/i18n.js';
import { blankRph, todayIso } from './lib/util.js';

const AppContext = createContext(null);
const SAVE_DELAY_MS = 600;

function readLang() {
  try {
    const v = localStorage.getItem('cikgukit.lang');
    if (v === 'en' || v === 'ms') {
      return v;
    }
  } catch (e) {
    // storage blocked
  }
  return 'en';
}

export function AppProvider({ children }) {
  const [state, setState] = useState(null);
  const [meta, setMeta] = useState({ path: '', savedAt: null, isSample: false });
  const [loadError, setLoadError] = useState(null);
  const [saveStatus, setSaveStatus] = useState('idle'); // idle | saving | saved | error
  const [lang, setLangState] = useState(readLang);
  const [toastMsg, setToastMsg] = useState(null);

  // Per-screen working state that should survive switching views.
  const [draft, setDraft] = useState(null); // RPH being edited
  const [curPbd, setCurPbd] = useState(null);
  const [attDate, setAttDate] = useState(todayIso());
  const [attMonth, setAttMonth] = useState(todayIso().slice(0, 7));

  const dirty = useRef(false);
  const toastTimer = useRef(null);

  const t = useCallback((key, vars) => translate(lang, key, vars), [lang]);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const setLang = (v) => {
    setLangState(v);
    try {
      localStorage.setItem('cikgukit.lang', v);
    } catch (e) {
      // storage blocked
    }
  };

  const currentClass = (s) => {
    if (!s || !s.classes.length) {
      return null;
    }
    return s.classes.find((k) => k.id === s.cur) || s.classes[0];
  };

  // Replace the whole state (after load, reset or file import).
  const replaceState = useCallback((next, { save = false } = {}) => {
    dirty.current = save;
    setState(next);
    setDraft(blankRph(currentClass(next)));
    setCurPbd(null);
  }, []);

  // First load from the back end.
  useEffect(() => {
    api.getData()
      .then((res) => {
        setMeta({ path: res.path, savedAt: res.savedAt, isSample: res.isSample });
        replaceState(res.data);
      })
      .catch((err) => setLoadError(String(err)));
  }, [replaceState]);

  // Change state with a mutating function on a copy:  update(s => { s.school.name = 'x' })
  const update = useCallback((mutate) => {
    dirty.current = true;
    setState((prev) => {
      const next = structuredClone(prev);
      mutate(next);
      return next;
    });
  }, []);

  // Autosave (DATA-1): debounce, then PUT the whole file.
  useEffect(() => {
    if (!state || !dirty.current) {
      return undefined;
    }
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      dirty.current = false;
      api.putData(state)
        .then((res) => {
          setSaveStatus('saved');
          setMeta((m) => ({ ...m, savedAt: res.savedAt, path: res.path, isSample: false }));
        })
        .catch(() => setSaveStatus('error'));
    }, SAVE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [state]);

  // `klass` is passed when the class was created in the same click (not in `state` yet).
  const switchClass = (id, klass) => {
    update((s) => {
      s.cur = id;
    });
    let next = klass;
    if (!next) {
      next = state.classes.find((k) => k.id === id);
    }
    setDraft(blankRph(next));
    setCurPbd(null);
  };

  const runExport = async (kind, body) => {
    toast(t('exporting'));
    try {
      await api.exportPdf(kind, { lang, state, ...body });
      setToastMsg(null);
    } catch (e) {
      toast(t('pdfFail'));
    }
  };

  const value = {
    state, meta, loadError, saveStatus, lang, setLang, t, toast, toastMsg,
    update, replaceState, cls: currentClass(state), switchClass, runExport,
    draft, setDraft, curPbd, setCurPbd, attDate, setAttDate, attMonth, setAttMonth,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
