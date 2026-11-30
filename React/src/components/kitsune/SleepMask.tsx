const CSS = `
  .sm-mask {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -58%);
    width: 56px; height: 24px;
    border-radius: 12px;
    background: linear-gradient(180deg, rgba(15,20,30,.85), rgba(10,13,18,.6));
    border: 1.5px solid rgba(56,189,248,.3);
    pointer-events: none;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Mono', monospace;
    font-size: 8px; font-weight: 700;
    letter-spacing: .15em;
    color: #38BDF8;
    box-shadow: 0 2px 8px rgba(0,0,0,.4);
    animation: smIn .3s ease both;
  }
  @keyframes smIn {
    from { opacity: 0; transform: translate(-50%,-58%) scale(.7); }
    to   { opacity: 1; transform: translate(-50%,-58%) scale(1); }
  }
  .sm-mask.gone { animation: smOut .4s ease both; }
  @keyframes smOut {
    to { opacity: 0; transform: translate(-50%,-80%) scale(.4) rotate(-10deg); }
  }
`;

interface SleepMaskProps {
  disappearing?: boolean;
}

export default function SleepMask({ disappearing }: SleepMaskProps) {
  return (
    <>
      <style>{CSS}</style>
      <div className={`sm-mask ${disappearing ? 'gone' : ''}`}>zzZ</div>
    </>
  );
}