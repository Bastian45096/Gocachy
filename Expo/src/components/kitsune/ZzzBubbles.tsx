import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { useEffect, useRef } from 'react';

function ZChar({ delay, size, right }: { delay: number; size: number; right: number }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.Text
      style={[
        styles.z,
        {
          fontSize: size,
          right,
          opacity: anim,
          transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [0, -22] }) }],
        },
      ]}
    >
      Z
    </Animated.Text>
  );
}

export default function ZzzBubbles() {
  return (
    <View style={styles.container}>
      <ZChar delay={0} size={11} right={-55} />
      <ZChar delay={600} size={13} right={-40} />
      <ZChar delay={1200} size={15} right={-24} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    right: '50%',
    width: 100,
    height: 30,
  },
  z: {
    position: 'absolute',
    fontWeight: '700',
    color: '#38BDF8',
  },
});