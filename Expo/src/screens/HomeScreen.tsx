import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Home</Text>
      <Text style={styles.sub}>Bienvenido a GoCachy</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 12, color: '#4C5563', marginTop: 8 },
});