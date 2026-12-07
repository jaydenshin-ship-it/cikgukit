import { printReport } from './print.js';

const DATA_KEY = 'cikgukit.data.v1';
const SAVED_KEY = 'cikgukit.savedAt.v1';
const EMPTY_DATA = {
  version: 1,
  school: { name: '', address: '', teacher: '', admin: '', adminPos: '' },
  classes: [],
  cur: null,
  rph: [],
  pbd: [],
  attendance: {},
};

function validData(value) {
  return value && typeof value === 'object' && value.school &&
    Array.isArray(value.classes) && Array.isArray(value.rph) &&
    Array.isArray(value.pbd) && value.attendance && typeof value.attendance === 'object';
}

function readData() {
  const raw = window.localStorage.getItem(DATA_KEY);
  const data = raw ? JSON.parse(raw) : structuredClone(EMPTY_DATA);
  if (!validData(data)) {
    throw new Error('The saved CikguKit data is invalid. Load a valid JSON backup.');
  }
  return data;
}

function saveData(data) {
  if (!validData(data)) {
    throw new Error('That file is not valid CikguKit data.');
  }
  const savedAt = new Date().toISOString();
  window.localStorage.setItem(DATA_KEY, JSON.stringify(data));
  window.localStorage.setItem(SAVED_KEY, savedAt);
  return savedAt;
}

export function getData() {
  try {
    return Promise.resolve({
      data: readData(),
      isSample: false,
      path: 'Browser storage on this device',
      savedAt: window.localStorage.getItem(SAVED_KEY),
    });
  } catch (err) {
    return Promise.reject(err);
  }
}

export function putData(data) {
  try {
    const savedAt = saveData(data);
    return Promise.resolve({ ok: true, savedAt, path: 'Browser storage on this device' });
  } catch (err) {
    return Promise.reject(err);
  }
}

export function resetData() {
  const data = structuredClone(EMPTY_DATA);
  const savedAt = saveData(data);
  return Promise.resolve({ data, savedAt });
}

export function downloadData() {
  const blob = new Blob([JSON.stringify(readData(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'cikgukit-data.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportPdf(kind, body) {
  return Promise.resolve(printReport(kind, body));
}

