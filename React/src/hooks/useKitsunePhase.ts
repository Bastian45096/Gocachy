import { useState, useCallback } from 'react';

export type KitsunePhase = 'sleeping' | 'waking' | 'opening' | 'portal';

interface UseKitsunePhaseOptions {
  onWakingDelay?: number;
  onOpeningDelay?: number;
  onPortalDelay?: number;
  onModalDelay?: number;
}

export function useKitsunePhase(options?: UseKitsunePhaseOptions) {
  const {
    
    onOpeningDelay = 1000,
    onPortalDelay = 1600,
    onModalDelay = 2400,
  } = options ?? {};

  const [phase, setPhase] = useState<KitsunePhase>('sleeping');
  const [modalOpen, setModalOpen] = useState(false);

  const startSequence = useCallback(() => {
    setPhase('waking');
    const t1 = setTimeout(() => setPhase('opening'), onOpeningDelay);
    const t2 = setTimeout(() => setPhase('portal'), onPortalDelay);
    const t3 = setTimeout(() => setModalOpen(true), onModalDelay);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onOpeningDelay, onPortalDelay, onModalDelay]);

  const reset = useCallback(() => {
    setPhase('sleeping');
    setModalOpen(false);
  }, []);

  const isSleeping = phase === 'sleeping';
  const isWaking   = phase === 'waking';
  const isPortal   = phase === 'opening' || phase === 'portal';

  return { phase, modalOpen, startSequence, reset, isSleeping, isWaking, isPortal };
}