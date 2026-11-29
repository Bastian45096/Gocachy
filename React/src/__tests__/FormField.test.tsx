//<reference types="@testing-library/jest-dom" />
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FormField } from '../components/ui/FormField';
import type { FieldName } from '../types/form';

const defaultProps = {
  field: 'name' as FieldName,
  id: 'test-name',
  label: 'Nombre',
  type: 'text',
  placeholder: 'Tu nombre',
  value: '',
  onChange: () => {},
  hasError: false,
  isValid: false,
  errorMessage: undefined as string | undefined,
  openError: null as FieldName | null,
  onOpenError: () => {},
  onFieldChange: () => {},
  onFieldBlur: () => {},
  onFieldFocus: () => {},
};

describe('FormField', () => {
  it('renderiza el label', () => {
    render(<FormField {...defaultProps} />);
    expect(screen.getByText('Nombre')).toBeInTheDocument();
  });

  it('renderiza el placeholder', () => {
    render(<FormField {...defaultProps} />);
    expect(screen.getByPlaceholderText('Tu nombre')).toBeInTheDocument();
  });

  it('renderiza el input con el valor dado', () => {
    render(<FormField {...defaultProps} value="Bastián" />);
    expect(screen.getByDisplayValue('Bastián')).toBeInTheDocument();
  });

  it('marca el input como error cuando hasError', () => {
    render(<FormField {...defaultProps} hasError={true} />);
    const input = screen.getByPlaceholderText('Tu nombre');
    expect(input).toHaveClass('has-error');
  });

  it('no marca error cuando hasError es false', () => {
    render(<FormField {...defaultProps} hasError={false} />);
    const input = screen.getByPlaceholderText('Tu nombre');
    expect(input).not.toHaveClass('has-error');
  });

  it('llama onChange al escribir', () => {
    const handleChange = vi.fn();
    render(<FormField {...defaultProps} onChange={handleChange} />);
    fireEvent.change(screen.getByPlaceholderText('Tu nombre'), {
      target: { value: 'nuevo' },
    });
    expect(handleChange).toHaveBeenCalledWith('nuevo');
  });

  it('muestra el asterisco de requerido', () => {
    render(<FormField {...defaultProps} />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });
});