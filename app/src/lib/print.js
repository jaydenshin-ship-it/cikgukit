import { monthName, monthStats, pct } from './util.js';

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[ch])).replace(/\r?\n/g, '<br>');

const labels = (lang) => lang === 'ms' ? {
  plan: 'Rancangan Pengajaran Harian', subject: 'Mata pelajaran', topic: 'Tajuk', date: 'Tarikh', time: 'Masa',
  year: 'Tahun / kelas', duration: 'Tempoh', skills: 'Kemahiran generik', pupils: 'Bilangan murid',
  content: 'Standard kandungan', learning: 'Standard pembelajaran', objectives: 'Objektif pembelajaran',
  outcomes: 'Hasil pembelajaran', prior: 'Pengetahuan sedia ada', steps: 'Langkah pengajaran',
  step: 'Langkah', teacher: 'Aktiviti guru', pupil: 'Aktiviti murid', materials: 'Bahan', organisation: 'Organisasi',
  journal: 'Jurnal harian', observation: 'Pemerhatian', evaluation: 'Penilaian', short: 'Tindakan jangka pendek',
  long: 'Tindakan jangka panjang', assessment: 'Pentaksiran Bilik Darjah', class: 'Kelas', name: 'Nama murid',
  overall: 'TP keseluruhan', attendance: 'Kehadiran', month: 'Bulan', present: 'Hadir', absent: 'Tidak hadir',
  rate: 'Kehadiran', school: 'Sekolah', print: 'Pilih “Simpan sebagai PDF” dalam dialog cetakan pelayar.',
} : {
  plan: 'Daily Lesson Plan', subject: 'Subject', topic: 'Topic', date: 'Date', time: 'Time', year: 'Year / class',
  duration: 'Duration', skills: 'Generic skills', pupils: 'Number of pupils', content: 'Content standard',
  learning: 'Learning standard', objectives: 'Learning objectives', outcomes: 'Learning outcomes',
  prior: 'Prior knowledge', steps: 'Lesson steps', step: 'Step', teacher: 'Teacher activity', pupil: 'Pupil activity',
  materials: 'Materials', organisation: 'Organisation', journal: 'Daily journal', observation: 'Observation',
  evaluation: 'Evaluation', short: 'Short-term action', long: 'Long-term action',
  assessment: 'Classroom Assessment', class: 'Class', name: 'Pupil name', overall: 'Overall TP',
  attendance: 'Attendance', month: 'Month', present: 'Present', absent: 'Absent', rate: 'Attendance',
  school: 'School', print: 'Choose “Save as PDF” in your browser’s print dialog.',
};

function frame(title, state, body, lang) {
  const L = labels(lang);
  const school = state.school || {};
  const schoolName = school.name ? '<div class="school">' + esc(school.name) + '</div>' : '';
  const schoolInfo = [school.address, school.teacher].filter(Boolean).map(esc).join(' · ');
  return '<!doctype html><html lang="' + (lang === 'ms' ? 'ms' : 'en') + '"><head><meta charset="utf-8">' +
    '<title>' + esc(title) + '</title><style>' +
    '@page{size:A4;margin:16mm}*{box-sizing:border-box}body{font:12px/1.45 Arial,sans-serif;color:#17213b;margin:0}' +
    'h1{font-size:20px;margin:0 0 5px}h2{font-size:15px;margin:18px 0 7px;border-bottom:1px solid #8c96aa;padding-bottom:4px}' +
    'p{margin:4px 0}.school{font-size:16px;font-weight:bold;margin-bottom:4px}.muted{color:#555f73}' +
    'table{width:100%;border-collapse:collapse;margin:6px 0 12px;page-break-inside:auto}tr{page-break-inside:avoid}' +
    'th,td{border:1px solid #aab1be;padding:5px 6px;text-align:left;vertical-align:top}th{background:#eef1f7}' +
    '.fields{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;margin:12px 0}.field{border-bottom:1px solid #d2d7e0;padding:4px 0;min-height:24px}' +
    '.field b{display:block;font-size:10px;color:#505b70;margin-bottom:2px}.screen-only{font:14px Arial;margin:0 0 12px;padding:8px;background:#fff3c4;border:1px solid #e4ca69}' +
    '@media print{.screen-only{display:none}h2{page-break-after:avoid}}' +
    '</style></head><body><p class="screen-only">' + esc(L.print) + '</p>' + schoolName +
    (schoolInfo ? '<p class="muted">' + schoolInfo + '</p>' : '') + '<h1>' + esc(title) + '</h1>' + body +
    '<script>window.addEventListener("load",function(){setTimeout(function(){window.print()},250)});</script></body></html>';
}

function field(label, value) {
  return '<div class="field"><b>' + esc(label) + '</b>' + esc(value || '—') + '</div>';
}

function rph(state, plan, lang) {
  const L = labels(lang);
  const cls = state.classes.find((item) => item.id === plan.classId);
  const fields = [
    [L.year, plan.year], [L.subject, plan.subject], [L.topic, plan.topic], [L.date, plan.date],
    [L.time, plan.time], [L.duration, plan.duration], [L.skills, plan.skills], [L.pupils, cls ? cls.students.length : 0],
    [L.content, plan.sk], [L.learning, plan.sp], [L.objectives, plan.obj], [L.outcomes, plan.out], [L.prior, plan.prior],
  ].map(([label, value]) => field(label, value)).join('');
  const steps = (plan.steps || []).map((step, i) => '<tr><td>' + (i + 1) + '. ' + esc(step.min || '') + '</td><td>' +
    esc(step.teacher) + '</td><td>' + esc(step.pupil) + '</td><td>' + esc(step.mat) + '</td><td>' + esc(step.org) + '</td></tr>').join('');
  const journal = plan.journal || {};
  return frame(L.plan + ' · ' + (plan.subject || ''), state,
    '<div class="fields">' + fields + '</div><h2>' + esc(L.steps) + '</h2><table><thead><tr><th>' + esc(L.step) +
    '</th><th>' + esc(L.teacher) + '</th><th>' + esc(L.pupil) + '</th><th>' + esc(L.materials) + '</th><th>' +
    esc(L.organisation) + '</th></tr></thead><tbody>' + steps + '</tbody></table><h2>' + esc(L.journal) + '</h2>' +
    '<div class="fields">' + field(L.observation, journal.obs) + field(L.evaluation, journal.eval) +
    field(L.short, journal.short) + field(L.long, journal.long) + '</div>', lang);
}

function pbd(state, recordId, lang) {
  const L = labels(lang);
  const record = state.pbd.find((item) => item.id === recordId);
  if (!record) throw new Error('PBD record not found.');
  const cls = state.classes.find((item) => item.id === record.classId);
  if (!cls) throw new Error('Class not found.');
  const componentHeads = record.comps.map((component) => '<th>' + esc(component.name) + '</th>').join('');
  const rows = cls.students.map((student, i) => {
    const marks = record.comps.map((component) => '<td>' + esc((record.marks[student.id] || {})[component.id] || '—') + '</td>').join('');
    return '<tr><td>' + (i + 1) + '</td><td>' + esc(student.name) + '</td>' + marks + '<td>' +
      esc(record.overall[student.id] || '—') + '</td></tr>';
  }).join('');
  return frame(L.assessment + ' · ' + record.subject, state,
    '<p>' + esc(L.class) + ': ' + esc(cls.name) + '</p><table><thead><tr><th>No.</th><th>' + esc(L.name) +
    '</th>' + componentHeads + '<th>' + esc(L.overall) + '</th></tr></thead><tbody>' + rows + '</tbody></table>', lang);
}

function attendance(state, classId, month, lang) {
  const L = labels(lang);
  const cls = state.classes.find((item) => item.id === classId);
  if (!cls) throw new Error('Class not found.');
  const stats = monthStats(state, cls, month);
  const rows = stats.rows.map((item, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(item.st.name) + '</td><td>' +
    item.p + '</td><td>' + item.a + '</td><td>' + esc(pct(item.p, item.a)) + '</td></tr>').join('');
  const dates = stats.dates.map((date) => '<th>' + esc(date.slice(-2)) + '</th>').join('');
  const registerRows = cls.students.map((student, i) => {
    const marks = stats.dates.map((date) => {
      const mark = ((state.attendance[cls.id] || {})[date] || {})[student.id];
      return '<td>' + (mark === 'P' ? '✓' : mark === 'A' ? 'A' : '') + '</td>';
    }).join('');
    return '<tr><td>' + (i + 1) + '</td><td>' + esc(student.name) + '</td>' + marks + '</tr>';
  }).join('');
  const register = stats.dates.length ? '<h2>' + esc(L.attendance) + ' · ' + esc(month) + '</h2><table><thead><tr><th>No.</th><th>' +
    esc(L.name) + '</th>' + dates + '</tr></thead><tbody>' + registerRows + '</tbody></table>' : '';
  return frame(L.attendance + ' · ' + cls.name + ' · ' + monthName(month, lang), state,
    '<p>' + esc(L.class) + ': ' + esc(cls.name) + ' · ' + esc(L.month) + ': ' + esc(monthName(month, lang)) +
    '</p><table><thead><tr><th>No.</th><th>' + esc(L.name) + '</th><th>' + esc(L.present) + '</th><th>' + esc(L.absent) +
    '</th><th>' + esc(L.rate) + '</th></tr></thead><tbody>' + rows + '</tbody></table>' + register, lang);
}

export function printReport(kind, body) {
  const state = body.state;
  let html;
  if (kind === 'rph') html = rph(state, body.plan, body.lang);
  else if (kind === 'pbd') html = pbd(state, body.recordId, body.lang);
  else if (kind === 'attendance') html = attendance(state, body.classId, body.month, body.lang);
  else throw new Error('Unknown report type.');

  const printWindow = window.open('', '_blank');
  if (!printWindow) throw new Error('Allow pop-ups to print or save this report as PDF.');
  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
  return true;
}

