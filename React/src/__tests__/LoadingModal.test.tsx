//<reference types="@testing-library/jest-dom" />

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LoadingModal } from '../components/register/LoadingModal';

describe('LoadingModal', () => {
  it('renderiza en fase loading', () => {
    render(<LoadingModal progress={50} phase="loading" />);
    expect(screen.getByText('Creando tu')).toBeInTheDocument();
  });

  it('muestra el porcentaje correcto', () => {
    render(<LoadingModal progress={75} phase="loading" />);
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('muestra 100% en fase eating', () => {
    render(<LoadingModal progress={0} phase="eating" />);
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('muestra mensaje de procesando en loading', () => {
    render(<LoadingModal progress={50} phase="loading" />);
    expect(screen.getByText('Procesando...')).toBeInTheDocument();
  });

  it('muestra mensaje de cuenta lista en eating', () => {
    render(<LoadingModal progress={100} phase="eating" />);
    expect(screen.getByText('¡Cuenta lista!')).toBeInTheDocument();
  });

  it('muestra validando al inicio', () => {
    render(<LoadingModal progress={10} phase="loading" />);
    expect(screen.getByText('Validando datos...')).toBeInTheDocument();
  });

  it('muestra hasheando al 40%', () => {
    render(<LoadingModal progress={40} phase="loading" />);
    expect(screen.getByText('Hasheando contraseña...')).toBeInTheDocument();
  });

  it('muestra Cosmos DB al 70%', () => {
    render(<LoadingModal progress={70} phase="loading" />);
    expect(screen.getByText('Guardando en Cosmos DB...')).toBeInTheDocument();
  });

  it('muestra ¡ÑAM! en fase eating', () => {
    render(<LoadingModal progress={100} phase="eating" />);
    expect(screen.getByText('¡ÑAM!')).toBeInTheDocument();
  });
});