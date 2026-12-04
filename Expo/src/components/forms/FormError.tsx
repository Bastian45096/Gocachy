import { View, Text, StyleSheet } from 'react-native';
import KitsuneErrorIcon from '../ui/KitsuneErrorIcon';

interface Props {
  message: string;
}

export default function FormError({ message }: Props) {
  return (
    <View style={styles.err}>
      <KitsuneErrorIcon />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  err: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    backgroundColor: 'rgba(255,107,107,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,107,107,0.25)',
    borderRadius: 10,
  },
  text: { fontSize: 11, color: '#FF6B6B', flex: 1 },
});