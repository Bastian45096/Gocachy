import { Pressable, Text, StyleSheet, type PressableProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface GradientButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
}

export default function GradientButton({ label, disabled, ...props }: GradientButtonProps) {
  return (
    <Pressable disabled={disabled} {...props}>
      <LinearGradient
        colors={['#38BDF8', '#00AA88']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.btn, disabled && styles.disabled]}
      >
        <Text style={styles.text}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabled: { opacity: 0.5 },
  text: {
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: '#04070B',
  },
});
