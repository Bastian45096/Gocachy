import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, {
  Circle, Path, Defs, Stop,
  LinearGradient as SvgGradient,
  RadialGradient, G,
} from 'react-native-svg';

interface Props {
  size?: number;
}

export default function AuthLogo({ size = 72 }: Props) {
  const rotate = useRef(new Animated.Value(0)).current;
  const glow = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Rotación continua del arco
    Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 5000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Glow pulsante
    Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 0.8, duration: 1500, useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0.3, duration: 1500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const spin = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View style={{ alignItems: 'center', marginBottom: 16, opacity: glow }}>
      <Svg width={size} height={size} viewBox="0 0 130 130">
        <Defs>
          <RadialGradient id="halo" cx="0" cy="0" r="1"
            gradientTransform="translate(65 65) scale(52)">
            <Stop offset="0%" stopColor="#0078D4" stopOpacity="0.4" />
            <Stop offset="60%" stopColor="#00AA88" stopOpacity="0.15" />
            <Stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </RadialGradient>
          <SvgGradient id="ring" x1="13" y1="13" x2="117" y2="117">
            <Stop offset="0%" stopColor="#38BDF8" />
            <Stop offset="55%" stopColor="#00AA88" />
            <Stop offset="100%" stopColor="#E95420" />
          </SvgGradient>
          <SvgGradient id="az" x1="44" y1="36" x2="86" y2="92">
            <Stop offset="0%" stopColor="#7DD3FC" />
            <Stop offset="100%" stopColor="#0078D4" />
          </SvgGradient>
        </Defs>

        {/* Halo */}
        <Circle cx="65" cy="65" r="52" fill="url(#halo)" />

        {/* Círculo base */}
        <Circle cx="65" cy="65" r="46"
          stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" fill="none" />

        {/* Círculo punteado */}
        <AnimatedG rotate={spin}>
          <Circle cx="65" cy="65" r="46"
            stroke="rgba(56,189,248,0.4)" strokeWidth="1.5"
            strokeDasharray="3 9" strokeLinecap="round" fill="none" />
        </AnimatedG>

        {/* Arco de colores */}
        <AnimatedG rotate={spin}>
          <Circle cx="65" cy="65" r="52"
            stroke="url(#ring)" strokeWidth="3"
            strokeDasharray="86 241" strokeLinecap="round" fill="none" />
          <Circle cx="65" cy="65" r="52"
            stroke="#38BDF8" strokeWidth="5"
            strokeDasharray="34 293" strokeLinecap="round" fill="none" opacity="0.9" />
          <Circle cx="65" cy="13" r="4" fill="#7DD3FC" />
        </AnimatedG>

        {/* Letra A */}
        <Path d="M65 36 L86 92 L74.5 92 L65 64 L55.5 92 L44 92 Z"
          fill="url(#az)" />
        <Path d="M56.8 74 L73.2 74 L68.5 61 L61.5 61 Z"
          fill="#05070A" />
      </Svg>
    </Animated.View>
  );
}

/*
  AnimatedG — grupo SVG que gira
  react-native-svg no soporta Animated directamente en <G>
*/
function AnimatedG({ rotate, children }: {
  rotate: Animated.AnimatedInterpolation<string>;
  children: ReactNode;
}) {
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const id = rotate.addListener(({ value }) => {
      setAngle(parseFloat(value));
    });
    return () => rotate.removeListener(id);
  }, []);

  return (
    <G transform={`rotate(${angle} 65 65)`}>
      {children}
    </G>
  );
}