import React, { useEffect } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
  type SharedValue,
} from 'react-native-reanimated';
import { Planet } from '@/core/types/planet.types';
import { COLORS } from '@/core/theme/colors';
import { ENTERING } from '@/shared/animations/transitions';
import { useScrollReveal } from '@/shared/animations/useScrollReveal';
import { styles } from './FirstDetailPage.styles';

const PAGE_INDEX = 0;

interface FirstDetailPageProps {
  planet: Planet;
  scrollY: SharedValue<number>;
  onNextPage?: () => void;
}

export const FirstDetailPage = ({ planet, scrollY, onNextPage }: FirstDetailPageProps) => {
  const bounceY = useSharedValue(0);

  // Leaving this page, the title lifts away quickly while the planet lags
  // behind and shrinks, as if the camera were diving past it.
  const titleReveal = useScrollReveal(scrollY, PAGE_INDEX, { depth: 1.4 });
  const planetReveal = useScrollReveal(scrollY, PAGE_INDEX, { depth: -2.2, shrink: 0.12 });
  const cardReveal = useScrollReveal(scrollY, PAGE_INDEX, { depth: 0.8 });

  useEffect(() => {
    bounceY.value = withRepeat(
      withSequence(
        withTiming(8, { duration: 900, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration: 900, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      true
    );
  }, [bounceY]);

  const animatedArrowStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bounceY.value }],
  }));

  return (
    <View style={styles.pageContainer}>
      <Animated.View style={[styles.topInfo, titleReveal]}>
        <Animated.View style={styles.topInfoInner} entering={ENTERING.detailTitle}>
          <Text style={styles.title}>{planet.name.toUpperCase()}</Text>
          <Text style={[styles.subtitle, { color: planet.accentColor }]}>
            {planet.tagline}
          </Text>
        </Animated.View>
      </Animated.View>
      <Animated.View style={[styles.horizonWrapper, planetReveal]} pointerEvents="none">
        <Animated.View style={styles.planetFill} entering={ENTERING.planetRise}>
          <Image
            source={planet.image}
            style={styles.planetImage}
            resizeMode="contain"
          />
        </Animated.View>
      </Animated.View>
      <LinearGradient
        colors={['transparent', 'rgba(11, 10, 16, 0.7)', COLORS.background]}
        locations={[0, 0.6, 1]}
        style={styles.bottomGradient}
        pointerEvents="none"
      />
      <Animated.View style={[styles.bottomArea, cardReveal]}>
        <Animated.View style={styles.bottomAreaInner} entering={ENTERING.detailCard}>
        <View style={[styles.atmosphereCard, { borderColor: `${planet.accentColor}33` }]}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>ATMÓSFERA Y CONDICIONES</Text>
            <Text style={[styles.uvBadge, { color: planet.accentColor }]}>
              UV {planet.exploration.surfaceUVLevel.toUpperCase()}
            </Text>
          </View>
          <View style={styles.cardRow}>
            <View>
              <Text style={styles.metricVal}>{planet.metrics.meanTempC}°C</Text>
              <Text style={styles.metricSub}>Temperatura media</Text>
            </View>
            <View>
              <Text style={styles.metricVal}>{planet.metrics.gravityMs2} m/s²</Text>
              <Text style={styles.metricSub}>Gravedad sup.</Text>
            </View>
            <View style={styles.sunIconWrapper}>
              <Ionicons name="sunny-outline" size={24} color={planet.accentColor} />
              <View style={styles.barIndicator}>
                <View
                  style={[
                    styles.barLevel,
                    {
                      backgroundColor: planet.accentColor,
                      height: planet.exploration.surfaceUVLevel === 'Crítico' ? '88%' : '52%',
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        </View>
        <Pressable onPress={onNextPage} style={styles.scrollPromptButton}>
          <Animated.View style={animatedArrowStyle}>
            <Ionicons name="chevron-down" size={24} color={planet.accentColor} />
          </Animated.View>
        </Pressable>
        </Animated.View>
      </Animated.View>
    </View>
  );
};