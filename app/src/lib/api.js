// All calls go to the local Python back end (same origin, or proxied by Vite in dev).

async function json(res) {
  if (!res.ok) {
    let detail = res.statusText;
    try {
      const body = await res.json();
      detail = JSON.stringify(body.detail || body);
    } catch (e) {
      // keep statusText
    }
    throw new Error(detail);
  }
  return res.json();
}

export function getData() {
  return fetch('/api/data').then(json);
}

export function putData(data) {
  return fetch('/api/data', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(json);
}

export function resetData() {
  return fetch('/api/data/reset', { method: 'POST' }).then(json);
}

export const downloadUrl = '/api/data/download';

// kind: 'rph' | 'pbd' | 'attendance'. Downloads the PDF the back end returns.
export async function exportPdf(kind, body) {
  const res = await fetch('/api/pdf/' + kind, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error('PDF ' + res.status);
  }
  let filename = 'cikgukit.pdf';
  const cd = res.headers.get('Content-Disposition') || '';
  const m = cd.match(/filename="([^"]+)"/);
  if (m) {
    filename = m[1];
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
