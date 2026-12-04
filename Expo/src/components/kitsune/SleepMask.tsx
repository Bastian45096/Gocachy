import { View, Text, StyleSheet } from 'react-native';

interface Props {
  disappearing?: boolean;
}

export default function SleepMask({ disappearing }: Props) {
  return (
    <View style={[styles.mask, disappearing && styles.gone]}>
      <Text style={styles.text}>zzZ</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mask: {
    position: 'absolute',
    top: '45%',
    left: '50%',
    transform: [{ translateX: -28 }, { translateY: -12 }],
    width: 56,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(15,20,30,0.85)',
    borderWidth: 1.5,
    borderColor: 'rgba(56,189,248,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },
  gone: { opacity: 0 },
  text: {
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#38BDF8',
  },
});