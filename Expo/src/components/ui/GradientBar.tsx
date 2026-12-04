import { LinearGradient } from 'expo-linear-gradient';

export default function GradientBar() {
  return (
    <LinearGradient
      colors={['#0078D4', '#38BDF8', '#00AA88', '#7C3AED', '#E95420']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{ height: 3, width: '100%' }}
    />
  );
}
