import type { FormEvent } from 'react';
import { FormField } from '../ui/FormField';
import { PasswordStrength } from './PasswordStrength';
import { TermsCheckbox } from './TermsCheckbox';
import type { FormValues } from '../../utils/validation';
import type { FieldName } from '../../types/form';

interface Props {
  email: string;
  pass: string;
  pass2: string;
  showPass: boolean;
  terms: boolean;
  setEmail: (v: string) => void;
  setPass: (v: string) => void;
  setPass2: (v: string) => void;
  setShowPass: (fn: (p: boolean) => boolean) => void;
  setTerms: (v: boolean) => void;
  goBack: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  showModal: boolean;
  v: {
    showErr: (f: FieldName) => boolean;
    showOk: (f: FieldName, values: FormValues) => boolean;
    errors: Record<string, string>;
    openError: FieldName | null;
    setOpenError: (f: FieldName | null) => void;
    handleChange: (f: FieldName, values: FormValues) => void;
    handleBlur: (f: FieldName, values: FormValues) => void;
    handleFocus: (field: FieldName) => void;
    setErrorFor: (f: FieldName, msg?: string) => void;
  };
  values: FormValues;
}

export default function Step2Form({
  email, pass, pass2, showPass, terms,
  setEmail, setPass, setPass2, setShowPass, setTerms,
  goBack, onSubmit, showModal, v, values,
}: Props) {
  return (
    <form className="reg-form" onSubmit={onSubmit} noValidate>
      <FormField
        field="email" id="r-email" label="Correo electrónico" type="email"
        placeholder="tu@correo.com" value={email} onChange={setEmail}
        autoComplete="email"
        hasError={v.showErr('email')}
        isValid={v.showOk('email', values)}
        errorMessage={v.errors.email}
        openError={v.openError}
        onOpenError={v.setOpenError}
        onFieldChange={f => v.handleChange(f, values)}
        onFieldBlur={f => v.handleBlur(f, values)}
        onFieldFocus={() => v.handleFocus('email')}
      />
      <div className="reg-row">
        <FormField
          field="pass" id="r-pass" label="Contraseña" type="password"
          placeholder="Mín. 8 caracteres" value={pass} onChange={setPass}
          autoComplete="new-password"
          showPass={showPass}
          onTogglePass={() => setShowPass(p => !p)}
          hasError={v.showErr('pass')}
          isValid={v.showOk('pass', values)}
          errorMessage={v.errors.pass}
          openError={v.openError}
          onOpenError={v.setOpenError}
          onFieldChange={f => v.handleChange(f, values)}
          onFieldBlur={f => v.handleBlur(f, values)}
          onFieldFocus={() => v.handleFocus('pass')}
          extra={<PasswordStrength password={pass} />}
        />
        <FormField
          field="pass2" id="r-pass2" label="Confirmar" type="password"
          placeholder="Repite tu contraseña" value={pass2} onChange={setPass2}
          autoComplete="new-password"
          showPass={showPass}
          onTogglePass={() => setShowPass(p => !p)}
          hasError={v.showErr('pass2')}
          isValid={v.showOk('pass2', values)}
          errorMessage={v.errors.pass2}
          openError={v.openError}
          onOpenError={v.setOpenError}
          onFieldChange={f => v.handleChange(f, values)}
          onFieldBlur={f => v.handleBlur(f, values)}
          onFieldFocus={() => v.handleFocus('pass2')}
        />
      </div>
      <TermsCheckbox
        checked={terms}
        hasError={v.showErr('terms')}
        errorMessage={v.errors.terms}
        openError={v.openError}
        onOpenError={v.setOpenError}
        onChange={checked => {
          setTerms(checked);
          v.setErrorFor('terms', checked ? undefined : 'Debes aceptar los términos');
        }}
        onBlur={() => v.handleBlur('terms', values)}
        onFocus={() => v.handleFocus('terms')}
      />
      <div className="reg-actions">
        <button type="button" className="reg-btn-back" onClick={goBack}>
          ← Atrás
        </button>
        <button className="reg-btn" type="submit" disabled={showModal}>
          Crear cuenta
        </button>
      </div>
    </form>
  );
}