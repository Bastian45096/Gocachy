import Svg, { Ellipse, Path, Line } from 'react-native-svg';

interface Props {
  size?: number;
}

export default function KitsuneErrorIcon({ size = 24 }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      {/* Oreja izquierda */}
      <Path d="M6 14 L4 4 L12 9 Z" fill="#FF6B6B" />
      <Path d="M6.5 12.5 L5.5 6 L11 9.5 Z" fill="#1a0a0a" />
      {/* Oreja derecha */}
      <Path d="M26 14 L28 4 L20 9 Z" fill="#FF6B6B" />
      <Path d="M25.5 12.5 L26.5 6 L21 9.5 Z" fill="#1a0a0a" />
      {/* Cara */}
      <Ellipse cx="16" cy="19" rx="10" ry="9" fill="#FF6B6B" />
      <Ellipse cx="16" cy="23" rx="6" ry="4.5" fill="#FFF5F5" />
      {/* Ojos */}
      <Path d="M10 17 Q12 15.5 14 17" stroke="#1a0a0a" strokeWidth="1.8"
        strokeLinecap="round" fill="none" />
      <Path d="M18 17 Q20 15.5 22 17" stroke="#1a0a0a" strokeWidth="1.8"
        strokeLinecap="round" fill="none" />
      {/* Cejas */}
      <Line x1="9" y1="14.5" x2="14" y2="15.5" stroke="#1a0a0a" strokeWidth="1.2" strokeLinecap="round" />
      <Line x1="23" y1="14.5" x2="18" y2="15.5" stroke="#1a0a0a" strokeWidth="1.2" strokeLinecap="round" />
      {/* Nariz */}
      <Ellipse cx="16" cy="20.5" rx="1.5" ry="1.2" fill="#1a0a0a" />
      {/* Boca */}
      <Path d="M13.5 23.5 Q16 22 18.5 23.5" stroke="#1a0a0a" strokeWidth="1.2"
        strokeLinecap="round" fill="none" />
      {/* Marking */}
      <Path d="M14 11 L16 9 L18 11" stroke="#FFF5F5" strokeWidth="1"
        strokeLinecap="round" fill="none" />
      {/* Bigotes */}
      <Line x1="5" y1="20" x2="9" y2="21" stroke="#FFF5F5" strokeWidth="0.6" strokeLinecap="round" />
      <Line x1="27" y1="20" x2="23" y2="21" stroke="#FFF5F5" strokeWidth="0.6" strokeLinecap="round" />
    </Svg>
  );
}