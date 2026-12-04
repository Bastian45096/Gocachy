import { View, StyleSheet, Animated, Easing } from 'react-native';
import { useEffect, useRef } from 'react';

interface Props {
  open: boolean;
}

export default function PortalEffect({ open }: Props) {
  const scale = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const core = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    if (open) {
      Animated.parallel([
        Animated.timing(scale, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(rotate, { toValue: 1, duration: 600, easing: Easing.out(Easing.back(1.5)), useNativeDriver: true }),
      ]).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(core, { toValue: 1, duration: 500, useNativeDriver: true }),
          Animated.timing(core, { toValue: 0.6, duration: 500, useNativeDriver: true }),
        ])
      ).start();
    } else {
      scale.setValue(0);
      rotate.setValue(0);
    }
  }, [open]);

  if (!open) return null;

  return (
    <Animated.View
      style={[
        styles.box,
        {
          opacity: scale,
          transform: [
            { scale },
            { rotate: rotate.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) },
          ],
        },
      ]}
    >
      <Animated.View style={[styles.ring1, { opacity: scale }]} />
      <Animated.View style={[styles.ring2, { opacity: scale }]} />
      <Animated.View style={[styles.core, { transform: [{ scale: core }] }]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 150,
    height: 150,
    marginLeft: -75,
    marginTop: -75,
    zIndex: 1,
  },
  // ✅ Reemplazado absoluteFillObject con propiedades manuales
  ring1: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 75,
    borderWidth: 2,
    borderColor: 'rgba(138,43,226,0.5)',
  },
  ring2: {
    position: 'absolute',
    top: 18,
    left: 18,
    right: 18,
    bottom: 18,
    borderRadius: 57,
    borderWidth: 2,
    borderColor: 'rgba(56,189,248,0.45)',
  },
  core: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 65,
    height: 65,
    marginLeft: -32,
    marginTop: -32,
    borderRadius: 33,
    backgroundColor: 'rgba(255,217,61,0.3)',
  },
});