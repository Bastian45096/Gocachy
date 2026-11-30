import { PixelKitsune } from '../icons/PixelKitsune';
import ZzzBubbles from './ZzzBubbles';
import SleepMask from './SleepMask';
import PortalEffect from './PortalEffect';

export type KitsunePhase = 'sleeping' | 'waking' | 'opening' | 'portal';

const CSS = `
  .ksz-zone {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 4px 0;
    min-height: 130px;
    justify-content: center;
  }
  .ksz-kitsune { position: relative; z-index: 2; transition: .4s; }
  .ksz-kitsune.sleeping { animation: kszBreathe 3s ease-in-out infinite; }
  @keyframes kszBreathe {
    0%, 100% { transform: scale(1); }
    50%      { transform: scale(1.04); }
  }
  .ksz-kitsune.waking { animation: kszWake .6s cubic-bezier(.34,1.56,.64,1) both; }
  @keyframes kszWake {
    0%   { transform: scale(1) rotate(0); }
    25%  { transform: scale(1.3) rotate(-8deg) translateY(-10px); }
    50%  { transform: scale(1.15) rotate(5deg) translateY(-5px); }
    75%  { transform: scale(1.05) rotate(-2deg) translateY(-2px); }
    100% { transform: scale(1) rotate(0) translateY(0); }
  }
  .ksz-shadow {
    width: 80px; height: 10px;
    border-radius: 50%;
    background: rgba(0,0,0,.35);
    margin-top: -4px;
    z-index: 1;
    transition: .4s;
  }
  .ksz-shadow.sleeping { width: 100px; height: 14px; background: rgba(0,0,0,.4); }
  .ksz-shadow.waking   { width: 60px;  height: 6px;  opacity: .5; }
  .ksz-status {
    font-family: 'DM Mono', monospace;
    font-size: 9px; letter-spacing: .08em;
    color: #1e2430; text-align: center;
    transition: .3s; min-height: 14px;
    z-index: 5;
  }
  .ksz-status.waking   { color: #38BDF8; }
  .ksz-status.opening  { color: #7C3AED; }
  .ksz-status.portal   { color: #00AA88; }
`;

const STATUS: Record<KitsunePhase, string> = {
  sleeping: 'zzZ durmiendo...',
  waking:   '¡El kitsune abre los ojos!',
  opening:  'Abriendo portal dimensional...',
  portal:   'Portal abierto — ¡Viajando!',
};

interface KitsuneSleepZoneProps {
  phase: KitsunePhase;
}

export default function KitsuneSleepZone({ phase }: KitsuneSleepZoneProps) {
  const isSleeping = phase === 'sleeping';
  const isWaking   = phase === 'waking';
  const isPortal   = phase === 'opening' || phase === 'portal';

  return (
    <>
      <style>{CSS}</style>
      <div className="ksz-zone">
        {isSleeping && <ZzzBubbles />}
        <PortalEffect open={isPortal} />

        <div className={`ksz-kitsune ${isSleeping ? 'sleeping' : isWaking ? 'waking' : ''}`}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <PixelKitsune size={90} pose={phase === 'portal' ? 'happy' : 'idle'} />
            {isSleeping ? <SleepMask /> : <SleepMask disappearing />}
          </div>
        </div>

        <div className={`ksz-shadow ${isSleeping ? 'sleeping' : isWaking ? 'waking' : ''}`} />
        <span className={`ksz-status ${phase}`}>{STATUS[phase]}</span>
      </div>
    </>
  );
}