import { Modal, View, Text, StyleSheet, Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { COLORS } from '../../theme/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function LoadingModal({ visible, onClose }: Props) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(progress, { toValue: 75, duration: 2400, useNativeDriver: false }).start();
      const timer = setTimeout(onClose, 4800);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  const steps = ['Verificar', 'Auth', 'Token', 'Viaje', 'Llegada'];

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>
            Viajando <Text style={styles.titleHighlight}>al universo</Text>
          </Text>
          <Text style={styles.sub}>INICIANDO SESIÓN</Text>

          <View style={styles.barBg}>
            <Animated.View
              style={[
                styles.barFill,
                {
                  width: progress.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>

          <View style={styles.stepsRow}>
            {steps.map((s, i) => (
              <View key={s} style={styles.step}>
                <View style={[styles.dot, i < 3 && styles.dotDone]}>
                  <Text style={[styles.dotText, i >= 3 && styles.dotTextPending]}>
                    {i < 3 ? '✓' : i === 3 ? '●' : '○'}
                  </Text>
                </View>
                <Text style={[styles.stepLabel, i < 3 && styles.stepLabelDone]}>
                  {s}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.dimBadge}>
            <Text style={styles.dimText}>DIMENSIÓN: TRÁNSITO CUÁNTICO</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: 340,
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 28,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
  },
  titleHighlight: { color: COLORS.azureLight },
  sub: {
    fontSize: 9,
    color: '#4C5563',
    letterSpacing: 3,
    marginTop: 6,
    marginBottom: 20,
  },
  barBg: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.06)',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: COLORS.azureLight,
  },
  stepsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 16,
  },
  step: {
    alignItems: 'center',
    flex: 1,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // ✅ ESTE FALTABA
  dotDone: {
    borderColor: COLORS.cachy,
    backgroundColor: 'rgba(0,170,136,0.15)',
  },
  dotText: {
    fontSize: 8,
    color: COLORS.cachy,
  },
  // ✅ ESTE FALTABA
  dotTextPending: {
    color: '#1e2430',
  },
  stepLabel: {
    fontSize: 7,
    color: '#1e2430',
    marginTop: 4,
  },
  // ✅ ESTE FALTABA
  stepLabelDone: {
    color: COLORS.cachy,
  },
  dimBadge: {
    marginTop: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: 'rgba(56,189,248,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(56,189,248,0.15)',
  },
  dimText: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: COLORS.azureLight,
  },
});