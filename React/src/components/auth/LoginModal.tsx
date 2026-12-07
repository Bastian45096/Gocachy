import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';

import { PixelKitsune } from '../icons/PixelKitsune';

const CSS = `
  /* ═══════════════════════════════════════════
     LOADING MODAL — Dimensional Travel
     ═══════════════════════════════════════════ */

  .dim-overlay {
    position: fixed; inset: 0; z-index: 9999;
    display: flex; align-items: center; justify-content: center;
    overflow: hidden;
  }

  /* ── Dimension backgrounds ── */
  .dim-bg {
    position: absolute; inset: 0;
    transition: background 1.2s ease;
  }
  .dim-bg.d0 {
    background:
      radial-gradient(ellipse at 50% 50%, rgba(56,189,248,.15), transparent 60%),
      radial-gradient(ellipse at 20% 80%, rgba(0,120,212,.1), transparent 50%),
      #04060A;
  }
  .dim-bg.d1 {
    background:
      radial-gradient(ellipse at 50% 30%, rgba(0,170,136,.18), transparent 55%),
      radial-gradient(ellipse at 80% 70%, rgba(56,189,248,.12), transparent 50%),
      #040A08;
  }
  .dim-bg.d2 {
    background:
      radial-gradient(ellipse at 40% 60%, rgba(124,58,237,.2), transparent 55%),
      radial-gradient(ellipse at 70% 20%, rgba(233,84,32,.12), transparent 50%),
      #08040E;
  }
  .dim-bg.d3 {
    background:
      radial-gradient(ellipse at 50% 50%, rgba(233,84,32,.15), transparent 55%),
      radial-gradient(ellipse at 30% 30%, rgba(255,107,107,.1), transparent 50%),
      #0A0404;
  }
  .dim-bg.d4 {
    background:
      radial-gradient(ellipse at 50% 50%, rgba(56,189,248,.25), transparent 50%),
      radial-gradient(ellipse at 20% 20%, rgba(0,170,136,.15), transparent 45%),
      radial-gradient(ellipse at 80% 80%, rgba(124,58,237,.15), transparent 45%),
      #040810;
  }

  /* ── Grid floor ── */
  .dim-floor {
    position: absolute;
    bottom: 0; left: -20%; right: -20%;
    height: 45%;
    background-image:
      linear-gradient(rgba(56,189,248,.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(56,189,248,.08) 1px, transparent 1px);
    background-size: 40px 40px;
    transform: perspective(500px) rotateX(60deg);
    transform-origin: bottom center;
    mask-image: linear-gradient(to top, rgba(0,0,0,.6), transparent);
    -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,.6), transparent);
    animation: dimFloorScroll 3s linear infinite;
    pointer-events: none;
  }
  @keyframes dimFloorScroll {
    from { background-position: 0 0; }
    to   { background-position: 0 40px; }
  }

  /* ── Particles ── */
  .dim-particles {
    position: absolute; inset: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .dim-particle {
    position: absolute;
    border-radius: 50%;
    animation: dimFloat linear infinite;
    opacity: 0;
  }
  @keyframes dimFloat {
    0%   { transform: translateY(0) scale(0); opacity: 0; }
    20%  { opacity: 1; }
    80%  { opacity: 1; }
    100% { transform: translateY(-100vh) scale(1); opacity: 0; }
  }

  /* ── Dimension rings ── */
  .dim-rings {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -55%);
    width: 300px; height: 300px;
    pointer-events: none;
  }
  .dim-ring {
    position: absolute;
    top: 50%; left: 50%;
    border-radius: 50%;
    border: 1.5px solid transparent;
    transform: translate(-50%, -50%);
  }
  .dim-ring:nth-child(1) {
    width: 200px; height: 200px;
    border-color: rgba(56,189,248,.2);
    border-top-color: rgba(56,189,248,.6);
    animation: dimSpin 3s linear infinite;
  }
  .dim-ring:nth-child(2) {
    width: 240px; height: 240px;
    border-color: rgba(0,170,136,.15);
    border-right-color: rgba(0,170,136,.5);
    animation: dimSpin 4s linear infinite reverse;
  }
  .dim-ring:nth-child(3) {
    width: 280px; height: 280px;
    border-color: rgba(124,58,237,.12);
    border-bottom-color: rgba(124,58,237,.4);
    animation: dimSpin 5s linear infinite;
  }
  @keyframes dimSpin {
    to { transform: translate(-50%, -50%) rotate(360deg); }
  }

  /* ── Card ── */
  .dim-card {
    position: relative; z-index: 10;
    width: min(440px, 92vw);
    background: rgba(6,8,14,.88);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,.06);
    border-radius: 24px;
    padding: 0;
    overflow: hidden;
    box-shadow: 0 40px 120px rgba(0,0,0,.8);
    animation: dimCardIn .6s cubic-bezier(.22,1,.36,1) both;
  }
  @keyframes dimCardIn {
    from { opacity: 0; transform: translateY(30px) scale(.9); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  /* Top gradient bar */
  .dim-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, #0078D4, #38BDF8, #00AA88, #7C3AED, #E95420);
    z-index: 20;
  }

  /* ── Scene ── */
  .dim-scene {
    position: relative;
    height: 280px;
    background:
      radial-gradient(ellipse at 50% 40%, rgba(56,189,248,.08), transparent 60%),
      linear-gradient(180deg, #060A12 0%, #080C16 100%);
    overflow: hidden;
  }

  /* Stars */
  .dim-star {
    position: absolute;
    border-radius: 50%;
    background: #fff;
    animation: dimTwinkle 2s ease-in-out infinite;
  }
  @keyframes dimTwinkle {
    0%, 100% { opacity: .2; }
    50%      { opacity: .8; }
  }

  /* Dimension portal background */
  .dim-portal-bg {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 220px; height: 220px;
    border-radius: 50%;
    background: radial-gradient(circle,
      rgba(56,189,248,.2) 0%,
      rgba(124,58,237,.15) 30%,
      rgba(0,170,136,.1) 50%,
      transparent 70%);
    animation: dimPortalPulse 2s ease-in-out infinite;
  }
  @keyframes dimPortalPulse {
    0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: .6; }
    50%      { transform: translate(-50%, -50%) scale(1.15); opacity: 1; }
  }

  /* Dimension label */
  .dim-label {
    position: absolute;
    top: 16px; left: 50%;
    transform: translateX(-50%);
    padding: 5px 16px;
    border-radius: 20px;
    background: rgba(56,189,248,.08);
    border: 1px solid rgba(56,189,248,.15);
    font-family: 'DM Mono', monospace;
    font-size: 9px;
    letter-spacing: .15em;
    text-transform: uppercase;
    color: #38BDF8;
    white-space: nowrap;
    z-index: 15;
    animation: dimLabelIn .4s ease both;
  }
  @keyframes dimLabelIn {
    from { opacity: 0; transform: translateX(-50%) translateY(-8px); }
    to   { opacity: 1; transform: translateX(-50%) translateY(0); }
  }

  /* ── Kitsune centered ── */
  .dim-kitsune-wrap {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    z-index: 12;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
  .dim-kitsune {
    position: relative;
    animation: dimHover 2.5s ease-in-out infinite;
    filter: drop-shadow(0 0 20px rgba(56,189,248,.4));
  }
  @keyframes dimHover {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-10px); }
  }

  /* Helmet glow */
  .dim-visor {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -65%);
    width: 48px; height: 32px;
    border-radius: 50%;
    background: radial-gradient(ellipse, rgba(56,189,248,.35), transparent 70%);
    pointer-events: none;
    animation: dimVisor 2s ease-in-out infinite alternate;
  }
  @keyframes dimVisor {
    from { opacity: .4; }
    to   { opacity: .9; }
  }

  /* Jetpack trail */
  .dim-trail {
    width: 40px; height: 3px;
    border-radius: 2px;
    background: linear-gradient(90deg, #38BDF8, #00AA88, transparent);
    animation: dimTrail 1s ease-in-out infinite;
  }
  @keyframes dimTrail {
    0%, 100% { width: 20px; opacity: .5; }
    50%      { width: 50px; opacity: 1; }
  }

  /* Dimension name below kitsune */
  .dim-kitsune-name {
    font-family: 'Unbounded', sans-serif;
    font-weight: 700;
    font-size: 13px;
    background: linear-gradient(90deg, #38BDF8, #00AA88);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: dimNameIn .5s ease both;
  }
  @keyframes dimNameIn {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Floating dimension symbols ── */
  .dim-sym {
    position: absolute;
    font-size: 16px;
    opacity: 0;
    animation: dimSymFloat 3s ease-in-out infinite;
    z-index: 8;
    pointer-events: none;
  }
  @keyframes dimSymFloat {
    0%   { opacity: 0; transform: translateY(0) rotate(0deg) scale(.5); }
    30%  { opacity: .7; transform: translateY(-15px) rotate(10deg) scale(1); }
    70%  { opacity: .7; transform: translateY(-30px) rotate(-5deg) scale(.9); }
    100% { opacity: 0; transform: translateY(-50px) rotate(15deg) scale(.4); }
  }

  /* ── Progress section ── */
  .dim-progress {
    padding: 18px 24px 20px;
    border-top: 1px solid rgba(255,255,255,.04);
  }
  .dim-progress-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  .dim-progress-status {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: #7C8899;
    letter-spacing: .04em;
  }
  .dim-progress-pct {
    font-family: 'Unbounded', sans-serif;
    font-weight: 700;
    font-size: 16px;
    color: #38BDF8;
  }

  /* Progress bar */
  .dim-bar {
    height: 6px;
    border-radius: 3px;
    background: rgba(255,255,255,.06);
    overflow: hidden;
    position: relative;
  }
  .dim-bar-fill {
    height: 100%;
    border-radius: 3px;
    background: linear-gradient(90deg, #0078D4, #38BDF8, #00AA88);
    transition: width .5s cubic-bezier(.22,1,.36,1);
    position: relative;
  }
  .dim-bar-fill::after {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 30px; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.5));
    border-radius: 3px;
    animation: dimShine 1s ease-in-out infinite;
  }
  @keyframes dimShine {
    0%, 100% { opacity: 0; }
    50%      { opacity: 1; }
  }

  /* Steps */
  .dim-steps {
    display: flex;
    justify-content: space-between;
    margin-top: 12px;
  }
  .dim-step {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    flex: 1;
  }
  .dim-step-dot {
    width: 18px; height: 18px;
    border-radius: 50%;
    border: 1.5px solid rgba(255,255,255,.1);
    display: flex; align-items: center; justify-content: center;
    font-size: 8px;
    transition: .3s;
    background: rgba(6,8,14,.8);
  }
  .dim-step.active .dim-step-dot {
    border-color: #38BDF8;
    background: rgba(56,189,248,.15);
    box-shadow: 0 0 8px rgba(56,189,248,.3);
    animation: dimStepPulse 1s ease-in-out infinite;
  }
  .dim-step.done .dim-step-dot {
    border-color: #00AA88;
    background: rgba(0,170,136,.15);
    color: #00AA88;
  }
  @keyframes dimStepPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(56,189,248,.3); }
    50%      { box-shadow: 0 0 0 5px rgba(56,189,248,0); }
  }
  .dim-step-label {
    font-family: 'DM Mono', monospace;
    font-size: 7px;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: #1e2430;
    text-align: center;
    transition: .3s;
    white-space: nowrap;
  }
  .dim-step.active .dim-step-label { color: #38BDF8; }
  .dim-step.done .dim-step-label { color: #00AA88; }
`;

type Phase = 0 | 1 | 2 | 3 | 4;

const DIMENSIONS: { name: string; symbol: string }[] = [
  { name: 'Dimensión Origgen',     symbol: '◈' },
  { name: 'Dimensión Autenticación', symbol: '🔑' },
  { name: 'Dimensión Token',       symbol: '🎫' },
  { name: 'Dimensión Cuántica',    symbol: '🌀' },
  { name: 'Dimensión GoCachy',     symbol: '🚀' },
];

const STEPS = ['Verificar', 'Auth', 'Token', 'Viaje', 'Llegada'];

const SYMBOLS = ['✦', '◈', '◆', '◇', '⬡', '△', '○', '⬡'];

interface LoadingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoadingModal({ isOpen, onClose }: LoadingModalProps) {
  const [phase, setPhase] = useState<Phase>(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const timers: ReturnType<typeof setTimeout>[] = [];

    const steps = [
      { delay: 0,    pct: 10,  phase: 0 as Phase },
      { delay: 700,  pct: 30,  phase: 1 as Phase },
      { delay: 1400, pct: 50,  phase: 2 as Phase },
      { delay: 2200, pct: 70,  phase: 3 as Phase },
      { delay: 3000, pct: 85,  phase: 3 as Phase },
      { delay: 3600, pct: 100, phase: 4 as Phase },
    ];

    steps.forEach(({ delay, pct, phase: p }) => {
      timers.push(setTimeout(() => {
        setProgress(pct);
        setPhase(p);
      }, delay));
    });

    timers.push(setTimeout(() => onClose(), 4800));

    return () => timers.forEach(clearTimeout);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const stars = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    size: Math.random() > 0.7 ? 3 : 2,
  }));

  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 2 + Math.random() * 3,
    size: 3 + Math.random() * 4,
    color: ['#38BDF8', '#00AA88', '#7C3AED', '#E95420'][Math.floor(Math.random() * 4)],
  }));

  const symbols = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    left: 15 + Math.random() * 70,
    top: 20 + Math.random() * 60,
    delay: Math.random() * 3,
    char: SYMBOLS[i % SYMBOLS.length],
  }));

  return createPortal(
    <div className="dim-overlay">
      <style>{CSS}</style>

      {/* Dimension background */}
      <div className={`dim-bg d${phase}`} />

      {/* Floor grid */}
      <div className="dim-floor" />

      {/* Floating particles */}
      <div className="dim-particles">
        {particles.map(p => (
          <div
            key={p.id}
            className="dim-particle"
            style={{
              left: `${p.left}%`,
              bottom: '-10px',
              width: p.size,
              height: p.size,
              background: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Card */}
      <div className="dim-card">

        {/* Scene */}
        <div className="dim-scene">
          {/* Stars */}
          {stars.map(s => (
            <div
              key={s.id}
              className="dim-star"
              style={{
                top: `${s.top}%`,
                left: `${s.left}%`,
                width: s.size,
                height: s.size,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}

          {/* Portal glow */}
          <div className="dim-portal-bg" />

          {/* Dimension rings */}
          <div className="dim-rings">
            <div className="dim-ring" />
            <div className="dim-ring" />
            <div className="dim-ring" />
          </div>

          {/* Floating symbols */}
          {symbols.map(s => (
            <span
              key={s.id}
              className="dim-sym"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                animationDelay: `${s.delay}s`,
              }}
            >
              {s.char}
            </span>
          ))}

          {/* Dimension label */}
          <span key={phase} className="dim-label">
            {DIMENSIONS[phase].name}
          </span>

          {/* Kitsune astronaut — CENTERED */}
          <div className="dim-kitsune-wrap">
            <div className="dim-kitsune">
              <PixelKitsune size={80} pose={phase === 4 ? 'happy' : 'idle'} />
              <div className="dim-visor" />
            </div>
            <div className="dim-trail" />
            <span key={`name-${phase}`} className="dim-kitsune-name">
              {DIMENSIONS[phase].symbol} {phase === 4 ? '¡Llegada exitosa!' : 'Viajando...'}
            </span>
          </div>
        </div>

        {/* Progress */}
        <div className="dim-progress">
          <div className="dim-progress-header">
            <span className="dim-progress-status">
              {phase === 4 ? 'Completado' : 'Procesando...'}
            </span>
            <span className="dim-progress-pct">{progress}%</span>
          </div>

          <div className="dim-bar">
            <div className="dim-bar-fill" style={{ width: `${progress}%` }} />
          </div>

          {/* Steps */}
          <div className="dim-steps">
            {STEPS.map((s, i) => {
              const cls = i < phase ? 'done' : i === phase ? 'active' : '';
              return (
                <div key={s} className={`dim-step ${cls}`}>
                  <span className="dim-step-dot">
                    {i < phase ? '✓' : i === phase ? '●' : '○'}
                  </span>
                  <span className="dim-step-label">{s}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}