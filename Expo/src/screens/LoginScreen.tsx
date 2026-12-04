import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import GradientBar from '../components/ui/GradientBar';
import GradientButton from '../components/ui/GradientButton';
import AuthLogo from '../components/ui/AuthLogo';
import FormField from '../components/forms/FormField';
import PasswordField from '../components/forms/PasswordField';
import FormRow from '../components/forms/FormRow';
import FormError from '../components/forms/FormError';
import KitsuneSleepZone from '../components/kitsune/KitsuneSleepZone';
import LoadingModal from '../components/modal/LoadingModal';
import { useKitsunePhase } from '../hooks/useKitsunePhase';
import { COLORS } from '../theme/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState(false);
  const { phase, modalOpen, startSequence, reset } = useKitsunePhase();
  const navigation = useNavigation();

  const handleLogin = () => {
    if (!email.trim() || !pass) {
      setError(true);
      setTimeout(() => setError(false), 3000);
      return;
    }
    setError(false);
    startSequence();
  };

  const handleModalClose = () => {
    reset();
    navigation.navigate('Home' as never);
  };

  return (
    <View style={styles.container}>
      <GlassCard>
        <GradientBar />

        <View style={styles.header}>
          <AuthLogo size={72} />
          <Text style={styles.title}>
            Bienvenido{' '}
            <Text style={styles.titleHighlight}>de nuevo</Text>
          </Text>
          <Text style={styles.sub}>Plataforma GoCachy</Text>
        </View>

        <View style={styles.form}>
          {error && <FormError message="Correo o contraseña incorrectos" />}

          <FormField
            label="Correo electrónico"
            value={email}
            onChangeText={setEmail}
            placeholder="tu@correo.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <PasswordField value={pass} onChangeText={setPass} />

          <FormRow rememberLabel="Recordarme" linkText="¿Olvidaste tu clave?" />

          <KitsuneSleepZone phase={phase} />

          <GradientButton
            label={phase === 'sleeping' ? 'ENTRAR' : '¡Despertando!'}
            onPress={handleLogin}
            disabled={phase !== 'sleeping' && !modalOpen}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>¿Sin cuenta? </Text>
          <TouchableOpacity>
            <Text style={styles.footerLink}>Crear cuenta</Text>
          </TouchableOpacity>
        </View>
      </GlassCard>

      <LoadingModal visible={modalOpen} onClose={handleModalClose} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    paddingTop: 32,
    paddingHorizontal: 28,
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
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    marginTop: 6,
  },
  form: {
    padding: 28,
    gap: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 24,
  },
  footerText: { fontSize: 11, color: '#4C5563' },
  footerLink: { fontSize: 11, color: COLORS.ubuntu, fontWeight: '600' },
});