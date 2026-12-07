// Screen text in English and Malay. Add a key to BOTH languages.
export const T = {
  en: {
    tagline: 'Admin helper for teachers', nav_classes: 'Classes', nav_rph: 'Lesson plan (RPH)', nav_pbd: 'Assessment (PBD)', nav_att: 'Attendance', nav_data: 'Save & load', classLbl: 'Class',
    classesTitle: 'Classes and pupils', classesSub: 'Enter each class once. RPH, PBD and attendance all use this list.', school: 'School and teacher', schoolName: 'School name', address: 'Address', teacher: 'Teacher name', admin: 'Administrator name', adminPos: 'Administrator position',
    classes: 'Classes', addClass: 'Add class', newClassPh: 'e.g. 5 Cemerlang', renameClass: 'Rename', deleteClass: 'Delete class', confirmDeleteClass: 'Delete class "{name}" and all its RPH, PBD and attendance records? This cannot be undone.', className: 'Class name',
    students: 'Pupils', n: 'No.', name: 'Name', mykid: 'MyKid no.', gender: 'Gender', male: 'M', female: 'F', addStudent: 'Add pupil', importCsv: 'Import CSV', csvHint: 'CSV columns: name, MyKid no., gender (M/F or L/P).', remove: 'Remove', noStudents: 'No pupils yet. Add one below or import a CSV.', studentsCount: 'pupils', noClasses: 'No classes yet. Add one to start.',
    rphTitle: 'Lesson plan (RPH)', rphSub: 'Fill in the form and the app lays it out in the standard RPH template.', newPlan: 'New plan', savedPlans: 'Saved plans', open: 'Open', copy: 'Copy as new', savePlan: 'Save plan', exportPdf: 'Export PDF', noPlans: 'No saved plans for this class yet.', deletePlan: 'Delete', confirmDeletePlan: 'Delete this plan?', unsaved: 'Not saved yet',
    f_year: 'Year / class', f_subject: 'Subject', f_topic: 'Topic', f_date: 'Date', f_time: 'Time', f_skills: 'Generic skills', f_duration: 'Duration', f_pupils: 'Number of pupils', f_sk: 'Content standard', f_sp: 'Learning standard', f_obj: 'Learning objectives', f_out: 'Learning outcomes', f_prior: 'Prior knowledge',
    stepsH: 'Lesson steps', minutes: 'min', totalMin: 'Total', st_teacher: 'Teacher activity', st_pupil: 'Pupil activity', st_mat: 'Teaching and learning materials', st_org: 'Class organisation', step: 'Step',
    s1: 'Set induction', s2: 'Recall of previous learning', s3: 'Learning outcomes', s4: 'Learning activity', s5: 'Collaborative / cooperative activity', s6: 'Assessment', s7: 'Closure',
    journal: 'Daily journal', j_obs: 'Observation', j_eval: 'Evaluation', j_short: 'Short-term action', j_long: 'Long-term action',
    pbdTitle: 'Classroom assessment (PBD)', pbdSub: "Record each pupil's mastery level (TP 1 to 6) for any subject.", subjects: 'Subjects', addSubject: 'Add subject', newSubjPh: 'Type a subject, e.g. Science', deleteSubject: 'Delete subject', confirmDeleteSubject: 'Delete subject "{name}" and all its marks?', components: 'Assessed components', addComp: 'Add component', compPh: 'e.g. Reading', overall: 'Overall TP', oq: 'Open question', oqOverall: 'Overall TP: entered by the teacher until the team decides whether the app calculates it. "Fill from average" suggests the rounded average of the components.', fillAvg: 'Fill from average', dist: 'TP spread per component', noComp: 'Add at least one component to start recording.', noSubject: 'No subjects for this class yet. Type one above.',
    attTitle: 'Attendance', attSub: "Mark the day's register, then see monthly totals.", daily: 'Daily register', date: 'Date', allPresent: 'Mark all present', present: 'Present', absent: 'Absent', unmarked: 'Not marked', monthly: 'Monthly totals', month: 'Month', days: 'school days recorded', pct: 'Attendance', weekend: 'This date is a weekend.',
    dataTitle: 'Save and load', dataSub: 'Your data is saved in this browser on this device. It is not uploaded to a server.', dataFile: 'Data location', deviceStorage: 'This browser on this device', lastSaved: 'Last saved', never: 'Not saved yet', downloadJson: 'Download a backup', loadJson: 'Load JSON backup', reset: 'Clear all data', confirmReset: 'Clear all CikguKit data saved in this browser? Download a backup first if you need it.', dataHelp: 'Changes save automatically in this browser. Download a backup to move your data to another device, or load a backup here.',
    saving: 'Saving…', savedOk: 'Saved on this device', saveErr: 'Could not save in this browser.', loading: 'Loading…', loadErr: 'Could not load CikguKit data from this browser.',
    saved: 'Plan saved', imported: 'pupils imported', loaded: 'Data loaded', invalid: "That file isn't CikguKit data", resetDone: 'Browser data cleared', needName: 'Type a name first', pdfFail: 'Could not open the print dialog. Allow pop-ups and try again.', exporting: 'Preparing report…',
  },
  ms: {
    tagline: 'Pembantu pentadbiran guru', nav_classes: 'Kelas', nav_rph: 'RPH', nav_pbd: 'Pentaksiran (PBD)', nav_att: 'Kehadiran', nav_data: 'Simpan & muat', classLbl: 'Kelas',
    classesTitle: 'Kelas dan murid', classesSub: 'Masukkan setiap kelas sekali sahaja. RPH, PBD dan kehadiran menggunakan senarai ini.', school: 'Sekolah dan guru', schoolName: 'Nama sekolah', address: 'Alamat', teacher: 'Nama guru', admin: 'Nama pentadbir', adminPos: 'Jawatan pentadbir',
    classes: 'Kelas', addClass: 'Tambah kelas', newClassPh: 'cth. 5 Cemerlang', renameClass: 'Tukar nama', deleteClass: 'Padam kelas', confirmDeleteClass: 'Padam kelas "{name}" dan semua rekod RPH, PBD dan kehadirannya? Tindakan ini tidak boleh dibatalkan.', className: 'Nama kelas',
    students: 'Murid', n: 'Bil.', name: 'Nama', mykid: 'No. MyKid', gender: 'Jantina', male: 'L', female: 'P', addStudent: 'Tambah murid', importCsv: 'Import CSV', csvHint: 'Lajur CSV: nama, no. MyKid, jantina (L/P atau M/F).', remove: 'Buang', noStudents: 'Belum ada murid. Tambah di bawah atau import CSV.', studentsCount: 'murid', noClasses: 'Belum ada kelas. Tambah satu untuk bermula.',
    rphTitle: 'Rancangan Pengajaran Harian (RPH)', rphSub: 'Isi borang dan aplikasi menyusunnya mengikut templat RPH standard.', newPlan: 'RPH baharu', savedPlans: 'RPH tersimpan', open: 'Buka', copy: 'Salin sebagai baharu', savePlan: 'Simpan RPH', exportPdf: 'Eksport PDF', noPlans: 'Belum ada RPH tersimpan untuk kelas ini.', deletePlan: 'Padam', confirmDeletePlan: 'Padam RPH ini?', unsaved: 'Belum disimpan',
    f_year: 'Tahap / Tahun', f_subject: 'Mata pelajaran', f_topic: 'Tajuk', f_date: 'Tarikh', f_time: 'Masa', f_skills: 'Kemahiran generik', f_duration: 'Tempoh masa', f_pupils: 'Bilangan murid', f_sk: 'Standard kandungan', f_sp: 'Standard pembelajaran', f_obj: 'Objektif pembelajaran', f_out: 'Hasil pembelajaran', f_prior: 'Pengetahuan sedia ada',
    stepsH: 'Langkah pengajaran', minutes: 'minit', totalMin: 'Jumlah', st_teacher: 'Aktiviti guru', st_pupil: 'Aktiviti murid', st_mat: 'Bahan pengajaran & pembelajaran', st_org: 'Organisasi kelas', step: 'Langkah',
    s1: 'Set induksi', s2: 'Ulangkaji pembelajaran lepas', s3: 'Hasil pembelajaran', s4: 'Aktiviti pembelajaran', s5: 'Aktiviti kolaboratif / koperatif', s6: 'Pentaksiran', s7: 'Penutup',
    journal: 'Jurnal harian', j_obs: 'Pemerhatian', j_eval: 'Penilaian', j_short: 'Tindakan jangka pendek', j_long: 'Tindakan jangka panjang',
    pbdTitle: 'Pentaksiran Bilik Darjah (PBD)', pbdSub: 'Rekod tahap penguasaan (TP 1 hingga 6) setiap murid bagi apa-apa mata pelajaran.', subjects: 'Mata pelajaran', addSubject: 'Tambah mata pelajaran', newSubjPh: 'Taip mata pelajaran, cth. Sains', deleteSubject: 'Padam mata pelajaran', confirmDeleteSubject: 'Padam mata pelajaran "{name}" dan semua markahnya?', components: 'Komponen ditaksir', addComp: 'Tambah komponen', compPh: 'cth. Membaca', overall: 'TP keseluruhan', oq: 'Soalan terbuka', oqOverall: 'TP keseluruhan: diisi oleh guru sehingga pasukan memutuskan sama ada aplikasi mengiranya. "Isi dari purata" mencadangkan purata komponen yang dibundarkan.', fillAvg: 'Isi dari purata', dist: 'Taburan TP setiap komponen', noComp: 'Tambah sekurang-kurangnya satu komponen untuk mula merekod.', noSubject: 'Belum ada mata pelajaran untuk kelas ini. Taip di atas.',
    attTitle: 'Kehadiran', attSub: 'Tandakan kehadiran harian, kemudian lihat jumlah bulanan.', daily: 'Kehadiran harian', date: 'Tarikh', allPresent: 'Tanda semua hadir', present: 'Hadir', absent: 'Tidak hadir', unmarked: 'Belum ditanda', monthly: 'Jumlah bulanan', month: 'Bulan', days: 'hari persekolahan direkod', pct: 'Kehadiran', weekend: 'Tarikh ini hujung minggu.',
    dataTitle: 'Simpan dan muat', dataSub: 'Data anda disimpan dalam pelayar ini pada peranti ini. Data tidak dimuat naik ke pelayan.', dataFile: 'Lokasi data', deviceStorage: 'Pelayar ini pada peranti ini', lastSaved: 'Kali terakhir disimpan', never: 'Belum disimpan', downloadJson: 'Muat turun sandaran', loadJson: 'Muat sandaran JSON', reset: 'Padam semua data', confirmReset: 'Padam semua data CikguKit yang disimpan dalam pelayar ini? Muat turun sandaran dahulu jika perlu.', dataHelp: 'Perubahan disimpan secara automatik dalam pelayar ini. Muat turun sandaran untuk pindahkan data ke peranti lain, atau muatkan sandaran di sini.',
    saving: 'Menyimpan…', savedOk: 'Disimpan pada peranti ini', saveErr: 'Tidak dapat menyimpan dalam pelayar ini.', loading: 'Memuatkan…', loadErr: 'Tidak dapat memuatkan data CikguKit daripada pelayar ini.',
    saved: 'RPH disimpan', imported: 'murid diimport', loaded: 'Data dimuat', invalid: 'Fail itu bukan data CikguKit', resetDone: 'Data pelayar dipadam', needName: 'Taip nama dahulu', pdfFail: 'Dialog cetakan tidak dapat dibuka. Benarkan tetingkap timbul dan cuba lagi.', exporting: 'Menyediakan laporan…',
  },
};

export function translate(lang, key, vars) {
  let text = T[lang][key];
  if (text === undefined) {
    text = T.en[key];
  }
  if (text === undefined) {
    return key;
  }
  if (vars) {
    for (const k of Object.keys(vars)) {
      text = text.replace('{' + k + '}', vars[k]);
    }
  }
  return text;
}

