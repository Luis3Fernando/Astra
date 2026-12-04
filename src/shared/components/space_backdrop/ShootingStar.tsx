import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

const { width: W, height: H } = Dimensions.get('window');

const FIRST_DELAY_MS: [number, number] = [4000, 9000];
const GAP_MS: [number, number] = [9000, 18000];
const TAIL_LENGTH = 90;

interface Flight {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  duration: number;
}

const between = ([min, max]: [number, number]) => min + Math.random() * (max - min);

const createFlight = (id: number): Flight => {
  const goesLeft = Math.random() < 0.5;
  const tilt = between([18, 34]);
  return {
    id,
    x: between([W * 0.1, W * 0.75]),
    y: between([H * 0.05, H * 0.4]),
    angle: goesLeft ? 180 - tilt : tilt,
    distance: between([170, 260]),
    duration: between([650, 900]),
  };
};

/** A quick streak across the sky every so often. Hidden between flights. */
export const ShootingStar = () => {
  const [flight, setFlight] = useState<Flight | null>(null);
  const progress = useSharedValue(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flightCountRef = useRef(0);

  const scheduleNext = useCallback((range: [number, number]) => {
    timerRef.current = setTimeout(() => {
      flightCountRef.current += 1;
      setFlight(createFlight(flightCountRef.current));
    }, between(range));
  }, []);

  const handleFlightEnd = useCallback(() => {
    setFlight(null);
    scheduleNext(GAP_MS);
  }, [scheduleNext]);

  useEffect(() => {
    scheduleNext(FIRST_DELAY_MS);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [scheduleNext]);

  useEffect(() => {
    if (!flight) return;
    progress.value = 0;
    progress.value = withTiming(
      1,
      { duration: flight.duration, easing: Easing.out(Easing.quad) },
      (finished) => {
        if (finished) scheduleOnRN(handleFlightEnd);
      }
    );
  }, [flight, progress, handleFlightEnd]);

  const distance = flight?.distance ?? 0;

  const streakStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.15, 0.7, 1], [0, 1, 0.85, 0]),
    transform: [
      { translateX: progress.value * distance },
      { scaleX: interpolate(progress.value, [0, 0.3, 1], [0.35, 1, 0.55]) },
    ],
  }));

  if (!flight) return null;

  return (
    <View
      pointerEvents="none"
      style={[
        styles.track,
        {
          left: flight.x,
          top: flight.y,
          width: flight.distance + TAIL_LENGTH,
          transform: [{ rotate: `${flight.angle}deg` }],
        },
      ]}
    >
      <Animated.View style={[styles.streak, streakStyle]}>
        <LinearGradient
          colors={['rgba(255,255,255,0)', 'rgba(220,235,255,0.55)', '#FFFFFF']}
          locations={[0, 0.75, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.head} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    position: 'absolute',
    height: 3,
    justifyContent: 'center',
  },
  streak: {
    width: TAIL_LENGTH,
    height: 1.5,
    borderRadius: 1,
    justifyContent: 'center',
    // Scale the tail from its head so the streak grows backwards.
    transformOrigin: 'right',
  },
  head: {
    position: 'absolute',
    right: -1,
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#FFFFFF',
  },
});
