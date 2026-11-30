const CSS = `
  .pe-box {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 150px; height: 150px;
    z-index: 1;
    pointer-events: none;
    opacity: 0;
    transition: .3s;
  }
  .pe-box.open {
    opacity: 1;
    animation: peIn .6s cubic-bezier(.22,1,.36,1) both;
  }
  @keyframes peIn {
    0%   { opacity: 0; transform: translate(-50%,-50%) scale(0) rotate(0); }
    60%  { opacity: 1; transform: translate(-50%,-50%) scale(1.3) rotate(180deg); }
    100% { opacity: 1; transform: translate(-50%,-50%) scale(1) rotate(360deg); }
  }
  .pe-r1 {
    position: absolute; inset: 0;
    border-radius: 50%;
    border: 2px solid rgba(138,43,226,.5);
    box-shadow: 0 0 20px rgba(138,43,226,.4), inset 0 0 20px rgba(138,43,226,.2);
    animation: peSpin 2.5s linear infinite;
  }
  .pe-r2 {
    position: absolute; inset: 18px;
    border-radius: 50%;
    border: 2px solid rgba(56,189,248,.45);
    box-shadow: 0 0 14px rgba(56,189,248,.35), inset 0 0 14px rgba(56,189,248,.2);
    animation: peSpin 1.8s linear infinite reverse;
  }
  .pe-core {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%,-50%);
    width: 65px; height: 65px;
    border-radius: 50%;
    background: radial-gradient(circle,
      rgba(255,217,61,.7) 0%,
      rgba(233,84,32,.4) 40%,
      rgba(138,43,226,.25) 70%,
      transparent 100%);
    animation: peCore 1s ease-in-out infinite;
  }
  .pe-pizza {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%,-50%);
    font-size: 22px; z-index: 3;
    animation: peSpin 2s linear infinite;
    filter: drop-shadow(0 0 6px rgba(255,217,61,.5));
  }
  @keyframes peSpin { to { transform: rotate(360deg); } }
  @keyframes peCore {
    0%, 100% { transform: translate(-50%,-50%) scale(1); opacity: .6; }
    50%      { transform: translate(-50%,-50%) scale(1.25); opacity: 1; }
  }
`;

interface PortalEffectProps {
  open: boolean;
}

export default function PortalEffect({ open }: PortalEffectProps) {
  return (
    <>
      <style>{CSS}</style>
      <div className={`pe-box ${open ? 'open' : ''}`}>
        <div className="pe-r1" />
        <div className="pe-r2" />
        <div className="pe-core" />
        <span className="pe-pizza">🍕</span>
      </div>
    </>
  );
}