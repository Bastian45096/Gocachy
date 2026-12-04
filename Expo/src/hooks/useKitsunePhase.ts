import { useState, useCallback } from 'react';
import type { KitsunePhase } from '../types/kitsune';

export function useKitsunePhase() {
  const [phase, setPhase] = useState<KitsunePhase>('sleeping');
  const [modalOpen, setModalOpen] = useState(false);

  const startSequence = useCallback(() => {
    setPhase('waking');
    const t1 = setTimeout(() => setPhase('opening'), 1000);
    const t2 = setTimeout(() => setPhase('portal'), 1600);
    const t3 = setTimeout(() => setModalOpen(true), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const reset = useCallback(() => {
    setPhase('sleeping');
    setModalOpen(false);
  }, []);

  const isSleeping = phase === 'sleeping';
  const isWaking = phase === 'waking';
  const isPortal = phase === 'opening' || phase === 'portal';

  return { phase, modalOpen, startSequence, reset, isSleeping, isWaking, isPortal };
}