import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import LoginModal from './LoginModal';
import GlassCard from '../ui/GlassCard';
import GradientBar from '../ui/GradientBar';
import GradientButton from '../ui/GradientButton';
import AuthLogo from '../ui/AuthLogo';
import FormField from '../forms/FormField';
import PasswordField from '../forms/PasswordField';
import FormRow from '../forms/FormRow';
import FormError from '../forms/FormError';
import KitsuneSleepZone from '../kitsune/KitsuneSleepZone';
import { useKitsunePhase } from '../../hooks/useKitsunePhase';
import { authApi, ApiError } from '../../api/client';

const CSS = `
  .lc-header { padding: 32px 28px 0; text-align: center; }
  .lc-title {
    font-family: 'Unbounded', sans-serif;
    font-weight: 800; font-size: 20px;
    letter-spacing: -.02em; margin: 0;
    color: #F0F4F8;
  }
  .lc-title em {
    font-style: normal;
    background: linear-gradient(90deg, #38BDF8, #00AA88);
    -webkit-background-clip: text; background-clip: text;
    color: transparent;
  }
  .lc-sub {
    font-size: 9px; color: #4C5563;
    letter-spacing: .22em; text-transform: uppercase;
    margin: 6px 0 0;
  }
  .lc-form {
    padding: 24px 28px 28px;
    display: flex; flex-direction: column; gap: 14px;
  }
  .lc-foot {
    text-align: center;
    font-size: 11px; color: #4C5563;
    padding: 0 28px 24px;
  }
  .lc-foot a { color: #E95420; text-decoration: none; font-weight: 600; }
  .lc-foot a:hover { text-decoration: underline; }
  @media (max-width: 480px) {
    .lc-header { padding: 24px 20px 0; }
    .lc-form   { padding: 20px 20px 24px; }
    .lc-foot   { padding: 0 20px 20px; }
    .lc-title  { font-size: 17px; }
  }
`;

export default function LoginCard() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { phase, modalOpen, startSequence, reset, isSleeping } = useKitsunePhase();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !pass) {
      setError('Correo y contraseña son obligatorios');
      setTimeout(() => setError(''), 3000);
      return;
    }

    setError('');
    setLoading(true);

    try {
      await authApi.login({ email: email.trim(), password: pass });
      startSequence();
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401) {
          setError('Correo o contraseña incorrectos');
        } else if (err.status === 403) {
          setError('Cuenta desactivada');
        } else if (err.status === 429) {
          setError('Demasiados intentos. Intenta más tarde');
        } else {
          setError(err.message);
        }
      } else {
        setError('No se pudo conectar al servidor');
      }
      setTimeout(() => setError(''), 4000);
    } finally {
      setLoading(false);
    }
  };

  const handleModalClose = () => {
    reset();
    navigate('/home');
  };

  return (
    <GlassCard>
      <style>{CSS}</style>
      <GradientBar />

      <div className="lc-header">
        <AuthLogo />
        <h1 className="lc-title">Bienvenido <em>de nuevo</em></h1>
        <p className="lc-sub">Plataforma GoCachy</p>
      </div>

      <form className="lc-form" onSubmit={handleSubmit} noValidate>
        {error && <FormError message={error} />}

        <FormField
          label="Correo electrónico"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="tu@correo.com"
          autoComplete="email"
        />

        <PasswordField value={pass} onChange={setPass} />

        <FormRow
          rememberLabel="Recordarme"
          linkText="¿Olvidaste tu clave?"
        />

        <KitsuneSleepZone phase={phase} />

        <GradientButton
          type="submit"
          disabled={loading || (!isSleeping && !modalOpen)}
        >
          {loading
            ? 'Verificando...'
            : isSleeping
              ? 'ENTRAR'
              : '¡Despertando!'}
        </GradientButton>
      </form>

      <p className="lc-foot">
        ¿Sin cuenta? <Link to="/register">Crear cuenta</Link>
      </p>

      <LoginModal isOpen={modalOpen} onClose={handleModalClose} />
    </GlassCard>
  );
}