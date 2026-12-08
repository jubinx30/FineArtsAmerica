export function FormField({
  label,
  value,
  onChange,
  placeholder = '',
  type = 'text',
  multiline = false,
  rows = 3,
  required = false,
}) {
  return (
    <label className="form-field">
      <span className="form-label">
        {label}
        {required ? ' *' : ''}
      </span>
      {multiline ? (
        <textarea
          className="form-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          style={{ resize: 'vertical' }}
        />
      ) : (
        <input
          className="form-input"
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </label>
  );
}
