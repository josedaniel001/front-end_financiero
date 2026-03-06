interface FormFieldProps {
  label: string;
  name: string;
  value: string | number;
  onChange: (name: string, value: string) => void;
  error?: string;
  type?: 'text' | 'email' | 'date' | 'number';
}

export function FormField({ label, name, value, onChange, error, type = 'text' }: FormFieldProps): JSX.Element {
  return (
    <label className="grid">
      <span>{label}</span>
      <input className="input" name={name} value={value} onChange={(event) => onChange(name, event.target.value)} type={type} />
      {error ? <span className="error">{error}</span> : null}
    </label>
  );
}
