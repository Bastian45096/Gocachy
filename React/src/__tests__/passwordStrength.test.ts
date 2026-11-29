import { describe, it, expect } from 'vitest';
import { strengthOf } from '../utils/passwordStrength';

describe('strengthOf', () => {
  it('retorna 0 para contraseña vacía', () => {
    expect(strengthOf('')).toBe(0);
  });

  it('retorna 1 para contraseña corta (8 chars)', () => {
    expect(strengthOf('abcdefgh')).toBe(1);
  });

  it('retorna 2 para contraseña con números', () => {
    expect(strengthOf('abcdef123')).toBe(2);
  });

  it('retorna 2 para contraseña con mayúsculas', () => {
    expect(strengthOf('Abcdefgh')).toBe(2);
  });

  it('retorna 3 para contraseña fuerte (mayúscula + número + largo)', () => {
    expect(strengthOf('Abcdef123')).toBe(3);
  });

  it('retorna 3 para contraseña con símbolo', () => {
    expect(strengthOf('Abcdef12!')).toBe(3);
  });

  it('nunca retorna más de 3', () => {
    expect(strengthOf('Aa1!Aa1!Aa1!Aa1!')).toBeLessThanOrEqual(3);
  });

  it('nunca retorna menos de 0', () => {
    expect(strengthOf('')).toBeGreaterThanOrEqual(0);
  });
});