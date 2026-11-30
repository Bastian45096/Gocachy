import { useId, type ReactNode } from 'react';

const CSS = `
  .ff-field { display: flex; flex-direction: column; gap: 6px; }
  .ff-field label {
    font-size: 9px;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: #4C5563;
  }
  .ff-wrap { position: relative; }
  .ff-input {
    width: 100%;
    padding: 12px 14px;
    background: rgba(255,255,255,.04);
    border: 1.5px solid rgba(255,255,255,.08);
    border-radius: 12px;
    color: #F0F4F8;
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    outline: none;
    transition: .3s cubic-bezier(.22,1,.36,1);
    box-sizing: border-box;
  }
  .ff-input::placeholder { color: #1e2430; }
  .ff-input:focus {
    border-color: rgba(56,189,248,.4);
    background: rgba(56,189,248,.04);
    box-shadow: 0 0 0 4px rgba(56,189,248,.08);
  }
`;

interface FormFieldProps {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
  /** Elemento adicional dentro del wrap (ej: botón toggle) */
  addon?: ReactNode;
}

export default function FormField({
  label, type = 'text', value, onChange,
  placeholder, autoComplete, addon,
}: FormFieldProps) {
  const id = useId();

  return (
    <>
      <style>{CSS}</style>
      <div className="ff-field">
        <label htmlFor={id}>{label}</label>
        <div className="ff-wrap">
          <input
            id={id}
            className="ff-input"
            type={type}
            value={value}
            placeholder={placeholder}
            autoComplete={autoComplete}
            onChange={e => onChange(e.target.value)}
          />
          {addon}
        </div>
      </div>
    </>
  );
}