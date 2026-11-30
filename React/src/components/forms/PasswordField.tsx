import { useState } from 'react';
import FormField from './FormField';

const CSS = `
  .pf-toggle {
    position: absolute;
    right: 10px; top: 50%;
    transform: translateY(-50%);
    background: none; border: none;
    color: #4C5563; cursor: pointer;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: .1em;
    text-transform: uppercase;
    padding: 6px;
    border-radius: 6px;
    transition: .2s;
  }
  .pf-toggle:hover { color: #38BDF8; background: rgba(56,189,248,.08); }
`;

interface PasswordFieldProps {
  value: string;
  onChange: (v: string) => void;
}

export default function PasswordField({ value, onChange }: PasswordFieldProps) {
  const [show, setShow] = useState(false);

  return (
    <>
      <style>{CSS}</style>
      <FormField
        label="Contraseña"
        type={show ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder="••••••••"
        autoComplete="current-password"
        addon={
          <button type="button" className="pf-toggle" onClick={() => setShow(s => !s)}>
            {show ? 'ocultar' : 'ver'}
          </button>
        }
      />
    </>
  );
}