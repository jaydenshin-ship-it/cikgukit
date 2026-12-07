// Labelled input or textarea. `w` adds a grid width class: 'wide' | 'full'.
export default function Field({ label, value, onChange, area = false, rows = 2, type, w = '' }) {
  let control;
  if (area) {
    control = <textarea rows={rows} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
  } else {
    control = <input type={type || 'text'} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
  }
  return (
    <label className={'f ' + w}>
      <span>{label}</span>
      {control}
    </label>
  );
}
