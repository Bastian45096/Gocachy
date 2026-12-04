import { View, Text, TextInput, StyleSheet} from 'react-native';
import { ReactNode } from 'react';
import { COLORS } from '../../theme/colors';

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences';
  right?: ReactNode;
}

export default function FormField({
  label, value, onChangeText, placeholder,
  secureTextEntry, keyboardType, autoCapitalize, right,
}: FormFieldProps) {

  // ✅ Solución: ternario explícito que retorna un objeto o undefined
  const rightPad = right ? { paddingRight: 60 } : {};

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        <TextInput
          style={[styles.input, rightPad]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.placeholder}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />
        {right && <View style={styles.right}>{right}</View>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  label: {
    fontSize: 9,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: COLORS.label,
  },
  inputWrap: { position: 'relative' },
  input: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    padding: 14,
    color: COLORS.text,
    fontSize: 13,
  },
  right: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{ translateY: -12 }],
  },
});