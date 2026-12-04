import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {COLORS} from './../../theme/colors'
interface Props {
  rememberLabel: string;
  linkText: string;
}

export default function FormRow({ rememberLabel, linkText }: Props) {
  return (
    <View style={styles.row}>
      <TouchableOpacity style={styles.remember}>
        <View style={styles.checkbox} />
        <Text style={styles.text}>{rememberLabel}</Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={styles.link}>{linkText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  remember: { flexDirection: 'row', gap: 7, alignItems: 'center' },
  checkbox: {
    width: 14, height: 14,
    borderRadius: 3,
    borderWidth: 1.5,
    borderColor: COLORS.cachy,
    backgroundColor: COLORS.cachy,
  },
  text: { fontSize: 10, color: '#4C5563' },
  link: { fontSize: 10, color: '#38BDF8' },
});