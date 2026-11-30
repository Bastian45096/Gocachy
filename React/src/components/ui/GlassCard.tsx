import type { ReactNode } from 'react';

const CSS = `
  .gc-card {
    position: relative;
    z-index: 2;
    width: min(400px, 94vw);
    max-height: calc(100vh - 48px);
    overflow-y: auto;
    background: linear-gradient(160deg, rgba(18,22,32,.96), rgba(8,10,16,.98));
    border: 1px solid rgba(255,255,255,.07);
    border-radius: 28px;
    padding: 0;
    backdrop-filter: blur(30px);
    -webkit-backdrop-filter: blur(30px);
    box-shadow:
      0 60px 120px rgba(0,0,0,.7),
      0 0 0 1px rgba(255,255,255,.03) inset,
      0 1px 0 rgba(255,255,255,.06) inset;
    animation: gcIn .8s cubic-bezier(.22,1,.36,1) both;
  }
  .gc-card::-webkit-scrollbar { width: 0; }
  @keyframes gcIn {
    from { opacity: 0; transform: translateY(40px) scale(.92); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @media (max-width: 480px) {
    .gc-card { border-radius: 20px; }
  }
`;

interface GlassCardProps {
  children: ReactNode;
}

export default function GlassCard({ children }: GlassCardProps) {
  return (
    <>
      <style>{CSS}</style>
      <div className="gc-card">{children}</div>
    </>
  );
}