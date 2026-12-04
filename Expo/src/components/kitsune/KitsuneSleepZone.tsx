import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { useEffect, useRef } from 'react';
import { PixelKitsune } from '../icons/PixelKitsune';
import ZzzBubbles from './ZzzBubbles';
import SleepMask from './SleepMask';
import PortalEffect from './PortalEffect';

export type KitsunePhase = 'sleeping' | 'waking' | 'opening' | 'portal';

const STATUS: Record<KitsunePhase, string> = {
  sleeping: 'zzZ durmiendo...',
  waking: '¡El kitsune abre los ojos!',
  opening: 'Abriendo portal dimensional...',
  portal: 'Portal abierto — ¡Viajando!',
};

interface Props {
  phase: KitsunePhase;
}

export default function KitsuneSleepZone({ phase }: Props) {
  const isSleeping = phase === 'sleeping';
  const isWaking = phase === 'waking';
  const isPortal = phase === 'opening' || phase === 'portal';

  const scale = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isSleeping) {
      // Respiración
      Animated.loop(
        Animated.sequence([
          Animated.timing(scale, { toValue: 1.04, duration: 1500, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(scale, { toValue: 1, duration: 1500, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        ])
      ).start();
    } else if (isWaking) {
      // Despertar
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scale, { toValue: 1.3, duration: 200, useNativeDriver: true }),
          Animated.timing(rotate, { toValue: -8, duration: 200, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(scale, { toValue: 1.15, duration: 200, useNativeDriver: true }),
          Animated.timing(rotate, { toValue: 5, duration: 200, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(scale, { toValue: 1.05, duration: 200, useNativeDriver: true }),
          Animated.timing(rotate, { toValue: -2, duration: 200, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(scale, { toValue: 1, duration: 200, useNativeDriver: true }),
          Animated.timing(rotate, { toValue: 0, duration: 200, useNativeDriver: true }),
        ]),
      ]).start();
    } else {
      scale.setValue(1);
      rotate.setValue(0);
    }
  }, [phase]);

  return (
    <View style={styles.zone}>
      {/* Zzz */}
      {isSleeping && <ZzzBubbles />}

      {/* Portal */}
      <PortalEffect open={isPortal} />

      {/* Kitsune */}
      <Animated.View
        style={[
          styles.kitsune,
          {
            transform: [
              { scale },
              { rotate: rotate.interpolate({ inputRange: [-10, 10], outputRange: ['-10deg', '10deg'] }) },
            ],
          },
        ]}
      >
        <View style={styles.inner}>
          <PixelKitsune
            size={90}
            pose={phase === 'portal' ? 'happy' : 'idle'}
          />
          {isSleeping ? <SleepMask /> : <SleepMask disappearing />}
        </View>
      </Animated.View>

      {/* Sombra */}
      <View
        style={[
          styles.shadow,
          isSleeping && styles.shadowSleeping,
          isWaking && styles.shadowWaking,
        ]}
      />

      {/* Status */}
      <Text style={[styles.status, phase !== 'sleeping' && styles.statusActive]}>
        {STATUS[phase]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  zone: {
    position: 'relative',
    alignItems: 'center',
    gap: 2,
    paddingVertical: 4,
    minHeight: 130,
    justifyContent: 'center',
  },
  kitsune: {
    zIndex: 2,
  },
  inner: {
    position: 'relative',
    alignSelf: 'center',
  },
  shadow: {
    width: 80,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(0,0,0,0.35)',
    marginTop: -4,
    zIndex: 1,
  },
  shadowSleeping: {
    width: 100,
    height: 14,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  shadowWaking: {
    width: 60,
    height: 6,
    opacity: 0.5,
  },
  status: {
    fontSize: 9,
    letterSpacing: 0.8,
    color: '#1e2430',
    textAlign: 'center',
    zIndex: 5,
    minHeight: 14,
  },
  statusActive: {
    color: '#38BDF8',
  },
});