import { describe, it, expect } from 'vitest';
import { validateField, STEP1_FIELDS, STEP2_FIELDS } from '../utils/validation';
import type { FormValues } from '../utils/validation';

const baseForm: FormValues = {
  name: 'Bastián',
  username: 'bastian',
  email: 'bastian@test.com',
  pass: 'password123',
  pass2: 'password123',
  terms: true,
};

describe('validateField — name', () => {
  it('acepta nombre válido', () => {
    expect(validateField('name', baseForm)).toBeUndefined();
  });

  it('rechaza nombre vacío', () => {
    expect(validateField('name', { ...baseForm, name: '' })).toBe('El nombre es obligatorio');
  });

  it('rechaza nombre con espacios solos', () => {
    expect(validateField('name', { ...baseForm, name: '   ' })).toBe('El nombre es obligatorio');
  });

  it('rechaza nombre menor a 3 caracteres', () => {
    expect(validateField('name', { ...baseForm, name: 'ab' })).toBe('Mínimo 3 caracteres');
  });
});

describe('validateField — username', () => {
  it('acepta username válido', () => {
    expect(validateField('username', baseForm)).toBeUndefined();
  });

  it('acepta username con guion bajo', () => {
    expect(validateField('username', { ...baseForm, username: 'juan_perez' })).toBeUndefined();
  });

  it('acepta username con números', () => {
    expect(validateField('username', { ...baseForm, username: 'user123' })).toBeUndefined();
  });

  it('rechaza mayúsculas', () => {
    expect(validateField('username', { ...baseForm, username: 'Bastian' })).toBe('3–20: minúsculas, números, _');
  });

  it('rechaza caracteres especiales', () => {
    expect(validateField('username', { ...baseForm, username: 'user@name' })).toBe('3–20: minúsculas, números, _');
  });

  it('rechaza vacío', () => {
    expect(validateField('username', { ...baseForm, username: '' })).toBe('El username es obligatorio');
  });
});

describe('validateField — email', () => {
  it('acepta email válido', () => {
    expect(validateField('email', baseForm)).toBeUndefined();
  });

  it('rechaza email sin @', () => {
    expect(validateField('email', { ...baseForm, email: 'notanemail' })).toBe('Formato inválido');
  });

  it('rechaza email sin punto', () => {
    expect(validateField('email', { ...baseForm, email: 'test@domain' })).toBe('Formato inválido');
  });

  it('rechaza vacío', () => {
    expect(validateField('email', { ...baseForm, email: '' })).toBe('El correo es obligatorio');
  });
});

describe('validateField — pass', () => {
  it('acepta contraseña válida', () => {
    expect(validateField('pass', baseForm)).toBeUndefined();
  });

  it('rechaza contraseña corta', () => {
    expect(validateField('pass', { ...baseForm, pass: '1234567' })).toBe('Mínimo 8 caracteres');
  });

  it('rechaza vacío', () => {
    expect(validateField('pass', { ...baseForm, pass: '' })).toBe('La contraseña es obligatoria');
  });
});

describe('validateField — pass2', () => {
  it('acepta contraseñas iguales', () => {
    expect(validateField('pass2', baseForm)).toBeUndefined();
  });

  it('rechaza contraseñas distintas', () => {
    expect(validateField('pass2', { ...baseForm, pass2: 'otra12345' })).toBe('Las contraseñas no coinciden');
  });

  it('rechaza vacío', () => {
    expect(validateField('pass2', { ...baseForm, pass2: '' })).toBe('Confirma tu contraseña');
  });
});

describe('validateField — terms', () => {
  it('acepta términos aceptados', () => {
    expect(validateField('terms', baseForm)).toBeUndefined();
  });

  it('rechaza términos no aceptados', () => {
    expect(validateField('terms', { ...baseForm, terms: false })).toBe('Debes aceptar los términos');
  });
});

describe('STEP fields', () => {
  it('STEP1 no incluye photo', () => {
    expect(STEP1_FIELDS).not.toContain('photo');
  });

  it('STEP1 tiene name y username', () => {
    expect(STEP1_FIELDS).toEqual(['name', 'username']);
  });

  it('STEP2 tiene email, pass, pass2, terms', () => {
    expect(STEP2_FIELDS).toEqual(['email', 'pass', 'pass2', 'terms']);
  });
});