import { Link, useNavigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';

import type { Step, ModalPhase } from '../types/form';
import type { FormValues } from '../utils/validation';
import { useFormValidation } from '../hooks/useFormValidation';

import { Logo } from '../components/icons/Logo';
import { ProgressSteps } from '../components/register/ProgressSteps';
import { LoadingModal } from '../components/register/LoadingModal';
import Step1Form from '../components/register/Step1Form';
import Step2Form from '../components/register/Step2Form';

import '../styles/register.css';

const API = 'http://localhost:8080/api';
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

export default function RegisterPage() {
  const navigate = useNavigate();
  const v = useFormValidation();

  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [pass2, setPass2] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [terms, setTerms] = useState(false);
  const [serverErr, setServerErr] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<ModalPhase>('loading');

  const values: FormValues = { name, username, email, pass, pass2, terms };

  const goNext = () => {
    if (v.validateStep(1, values)) { setStep(2); v.reset(); }
  };
  const goBack = () => {
    setStep(1); v.reset();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    v.setSubmitted(true);
    setServerErr('');
    if (!v.validateStep(2, values)) return;

    setShowModal(true);
    setPhase('loading');
    setProgress(0);

    const DURATION = 3200;
    const start = Date.now();
    const timer = window.setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / DURATION) * 100);
      setProgress(p);
      if (p >= 100) window.clearInterval(timer);
    }, 40);

    try {
      const res = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(), username: username.trim(),
          displayName: name.trim(), password: pass,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Error ${res.status}`);

      const elapsed = Date.now() - start;
      if (elapsed < DURATION) await sleep(DURATION - elapsed);
      window.clearInterval(timer);
      setProgress(100);
      setPhase('eating');
      await sleep(1400);
      navigate('/login');
    } catch (err: any) {
      window.clearInterval(timer);
      setShowModal(false);
      setProgress(0);
      setPhase('loading');
      setServerErr(err.message || 'No se pudo conectar con el servidor');
      setStep(2);
    }
  };

  return (
    <div className="register-page">
      <div className="reg-aurora"><i /><i /><i /></div>
      <div className="reg-grid" />
      <div className="reg-vignette" />

      <div className="reg-card">
        <div className="reg-head">
          <Logo />
          <div className="reg-titles">
            <h1>Crea tu <em>cuenta</em></h1>
            <p className="reg-sub">Plataforma GoCachy</p>
          </div>
        </div>

        <ProgressSteps step={step} />
        {serverErr && <div className="reg-msg err">{serverErr}</div>}

        {step === 1 && (
          <Step1Form
            name={name}
            username={username}
            setName={setName}
            setUsername={setUsername}
            goNext={goNext}
            v={v}
            values={values}
          />
        )}

        {step === 2 && (
          <Step2Form
            email={email}
            pass={pass}
            pass2={pass2}
            showPass={showPass}
            terms={terms}
            setEmail={setEmail}
            setPass={setPass}
            setPass2={setPass2}
            setShowPass={setShowPass}
            setTerms={setTerms}
            goBack={goBack}
            onSubmit={handleSubmit}
            showModal={showModal}
            v={v}
            values={values}
          />
        )}

        <p className="reg-foot">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>

      {showModal && <LoadingModal progress={progress} phase={phase} />}
    </div>
  );
}