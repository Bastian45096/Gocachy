import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import LoadingModal from './LoginModal';
import GlassCard from './ui/GlassCard';
import GradientBar from './ui/GradientBar';
import GradientButton from './ui/GradientButton';
import AuthLogo from './ui/AuthLogo';
import FormField from './forms/FormField';
import PasswordField from './forms/PasswordField';
import FormRow from './forms/FormRow';
import FormError from './forms/FormError';
import KitsuneSleepZone from './kitsune/KitsuneSleepZone';
import { useKitsunePhase } from '../hooks/useKitsunePhase';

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
  const [pass, setPass]   = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const { phase, modalOpen, startSequence, reset, isSleeping } = useKitsunePhase();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !pass) {
      setError(true);
      setTimeout(() => setError(false), 3000);
      return;
    }
    setError(false);
    startSequence();
  };

  const handleModalClose = () => {
    reset();
    navigate('/home');
  };

  return (
    <GlassCard>
      <style>{CSS}</style>
      <GradientBar />

      {/* Header */}
      <div className="lc-header">
        <AuthLogo />
        <h1 className="lc-title">Bienvenido <em>de nuevo</em></h1>
        <p className="lc-sub">Plataforma GoCachy</p>
      </div>

      {/* Form */}
      <form className="lc-form" onSubmit={handleSubmit} noValidate>
        {error && <FormError message="Correo o contraseña incorrectos" />}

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
          disabled={!isSleeping && !modalOpen}
        >
          {isSleeping ? 'ENTRAR' : '¡Despertando!'}
        </GradientButton>
      </form>

      {/* Footer */}
      <p className="lc-foot">
        ¿Sin cuenta? <Link to="/register">Crear cuenta</Link>
      </p>

      <LoadingModal isOpen={modalOpen} onClose={handleModalClose} />
    </GlassCard>
  );
}