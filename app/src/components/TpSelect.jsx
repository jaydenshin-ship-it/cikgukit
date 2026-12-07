// TP 1–6 dropdown, coloured by level. Empty = not assessed.
export default function TpSelect({ value, onChange, label }) {
  let level = 0;
  if (value) {
    level = value;
  }
  return (
    <select
      className={'tp tp' + level}
      aria-label={label}
      value={value ?? ''}
      onChange={(e) => {
        if (e.target.value === '') {
          onChange(undefined);
        } else {
          onChange(Number(e.target.value));
        }
      }}
    >
      <option value="">–</option>
      {[1, 2, 3, 4, 5, 6].map((v) => (
        <option key={v} value={v}>{v}</option>
      ))}
    </select>
  );
}
