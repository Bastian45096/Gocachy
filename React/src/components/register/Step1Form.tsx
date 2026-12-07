import { FormField } from '../ui/FormField';
import type { FormValues } from '../../utils/validation';
import type { FieldName } from '../../types/form';

interface Props {
  name: string;
  username: string;
  setName: (v: string) => void;
  setUsername: (v: string) => void;
  goNext: () => void;
  v: {
    showErr: (f: FieldName) => boolean;
    showOk: (f: FieldName, values: FormValues) => boolean;
    errors: Record<string, string>;
    openError: FieldName | null;
    setOpenError: (f: FieldName | null) => void;
    handleChange: (f: FieldName, values: FormValues) => void;
    handleBlur: (f: FieldName, values: FormValues) => void;
    handleFocus: (field: FieldName) => void;
  };
  values: FormValues;
}

export default function Step1Form({
  name, username, setName, setUsername,
  goNext, v, values,
}: Props) {
  return (
    <div className="reg-form">
      <div className="reg-row">
        <FormField
          field="name" id="r-name" label="Nombre" type="text"
          placeholder="Tu nombre" value={name} onChange={setName}
          autoComplete="name"
          hasError={v.showErr('name')}
          isValid={v.showOk('name', values)}
          errorMessage={v.errors.name}
          openError={v.openError}
          onOpenError={v.setOpenError}
          onFieldChange={f => v.handleChange(f, values)}
          onFieldBlur={f => v.handleBlur(f, values)}
          onFieldFocus={v.handleFocus}
        />
        <FormField
          field="username" id="r-username" label="Username" type="text"
          placeholder="tu_usuario" value={username}
          onChange={val => setUsername(val.toLowerCase())}
          autoComplete="username"
          hasError={v.showErr('username')}
          isValid={v.showOk('username', values)}
          errorMessage={v.errors.username}
          openError={v.openError}
          onOpenError={v.setOpenError}
          onFieldChange={f => v.handleChange(f, values)}
          onFieldBlur={f => v.handleBlur(f, values)}
          onFieldFocus={v.handleFocus}
        />
      </div>
      <div className="reg-actions">
        <button type="button" className="reg-btn" onClick={goNext}>
          SIGUIENTE →
        </button>
      </div>
    </div>
  );
}