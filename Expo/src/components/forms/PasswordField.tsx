import { useState } from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import FormField from './FormField';

interface Props {
  value: string;
  onChangeText: (v: string) => void;
}

export default function PasswordField({ value, onChangeText }: Props) {
  const [show, setShow] = useState(false);

  return (
    <FormField
      label="Contraseña"
      value={value}
      onChangeText={onChangeText}
      placeholder="••••••••"
      secureTextEntry={!show}
      autoCapitalize="none"
      right={
        <Pressable onPress={() => setShow(s => !s)} style={styles.toggle}>
          <Text style={styles.toggleText}>{show ? 'ocultar' : 'ver'}</Text>
        </Pressable>
      }
    />
  );
}

const styles = StyleSheet.create({
  toggle: { padding: 6 },
  toggleText: {
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: '#4C5563',
  },
});