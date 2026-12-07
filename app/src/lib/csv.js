// Parse a pupil CSV: name, MyKid no., gender (M/F or L/P). Header row optional.
// Handles quoted fields with commas ("Tan, Wei Ling") and doubled quotes.

function splitLine(line) {
  const out = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

export function parsePupilCsv(text) {
  const pupils = [];
  const lines = text.replace(/^﻿/, '').split(/\r?\n/);
  for (const line of lines) {
    if (!line.trim()) {
      continue;
    }
    const p = splitLine(line);
    if (!p[0] || /^(name|nama)$/i.test(p[0])) {
      continue;
    }
    const g = (p[2] || '').toUpperCase();
    let gender = 'M';
    if (g === 'F' || g === 'P') {
      gender = 'F';
    }
    pupils.push({ name: p[0], mykid: p[1] || '', gender });
  }
  return pupils;
}
