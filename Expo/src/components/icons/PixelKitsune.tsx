import Svg, { Rect } from 'react-native-svg';

interface Props {
  size?: number;
  pose?: 'idle' | 'type' | 'happy';
}

export function PixelKitsune({ size = 40, pose = 'idle' }: Props) {
  const C = '#38BDF8', L = '#BAE6FD', R = '#FF6B6B', W = '#F0F4F8', D = '#05070A';
  return (
    <Svg viewBox="0 0 16 16" width={size} height={size}>
      {/* Oreja izquierda */}
      <Rect x={3} y={0} width={2} height={1} fill={R} />
      <Rect x={2} y={1} width={3} height={2} fill={C} />
      {/* Oreja derecha */}
      <Rect x={11} y={0} width={2} height={1} fill={R} />
      <Rect x={11} y={1} width={3} height={2} fill={C} />
      {/* Cabeza */}
      <Rect x={2} y={3} width={12} height={5} fill={C} />
      <Rect x={3} y={4} width={10} height={3} fill={L} />

      {/* Ojos según pose */}
      {pose === 'type' ? (
        <>
          <Rect x={4} y={5} width={2} height={1} fill={R} />
          <Rect x={10} y={5} width={2} height={1} fill={R} />
        </>
      ) : pose === 'happy' ? (
        <>
          <Rect x={4} y={4} width={2} height={1} fill={R} />
          <Rect x={4} y={5} width={1} height={1} fill={R} />
          <Rect x={5} y={4} width={1} height={1} fill={R} />
          <Rect x={10} y={4} width={2} height={1} fill={R} />
          <Rect x={11} y={5} width={1} height={1} fill={R} />
          <Rect x={10} y={5} width={1} height={1} fill={R} />
        </>
      ) : (
        <>
          <Rect x={4} y={4} width={2} height={2} fill={R} />
          <Rect x={10} y={4} width={2} height={2} fill={R} />
          <Rect x={5} y={4} width={1} height={1} fill={W} />
          <Rect x={11} y={4} width={1} height={1} fill={W} />
        </>
      )}

      {/* Nariz */}
      <Rect x={7} y={5} width={2} height={1} fill={R} />

      {/* Boca */}
      {pose === 'happy' ? (
        <>
          <Rect x={6} y={6} width={1} height={1} fill={D} />
          <Rect x={7} y={7} width={2} height={1} fill={D} />
          <Rect x={9} y={6} width={1} height={1} fill={D} />
        </>
      ) : (
        <>
          <Rect x={6} y={6} width={1} height={1} fill={D} />
          <Rect x={7} y={6} width={2} height={1} fill={D} />
          <Rect x={9} y={6} width={1} height={1} fill={D} />
        </>
      )}

      {/* Cuerpo */}
      <Rect x={3} y={8} width={10} height={5} fill={C} />
      <Rect x={5} y={9} width={6} height={3} fill={L} />

      {/* Patas según pose */}
      {pose === 'type' ? (
        <>
          <Rect x={4} y={12} width={2} height={2} fill={C} />
          <Rect x={4} y={14} width={2} height={1} fill={R} />
          <Rect x={8} y={12} width={2} height={2} fill={C} />
          <Rect x={8} y={14} width={2} height={1} fill={R} />
        </>
      ) : (
        <>
          <Rect x={3} y={13} width={2} height={2} fill={C} />
          <Rect x={11} y={13} width={2} height={2} fill={C} />
          <Rect x={3} y={15} width={2} height={1} fill={R} />
          <Rect x={11} y={15} width={2} height={1} fill={R} />
        </>
      )}

      {/* Cola */}
      <Rect x={13} y={8} width={2} height={3} fill={C} />
      <Rect x={14} y={7} width={2} height={1} fill={R} />
      <Rect x={14} y={11} width={1} height={1} fill={R} />
      <Rect x={13} y={12} width={2} height={2} fill={C} />
      <Rect x={14} y={14} width={1} height={1} fill={R} />
    </Svg>
  );
}