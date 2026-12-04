import React from 'react';
import { View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { type SharedValue } from 'react-native-reanimated';
import { Planet } from '@/core/types/planet.types';
import { useScrollReveal } from '@/shared/animations/useScrollReveal';
import { styles } from './SecondDetailPage.styles';

const PAGE_INDEX = 1;

interface SecondDetailPageProps {
  planet: Planet;
  scrollY: SharedValue<number>;
}

export const SecondDetailPage = ({ planet, scrollY }: SecondDetailPageProps) => {
  // Increasing depth top to bottom: the blocks settle one after another.
  const headingReveal = useScrollReveal(scrollY, PAGE_INDEX, { depth: 1 });
  const planetReveal = useScrollReveal(scrollY, PAGE_INDEX, { depth: 0.6, shrink: 0.18, rotate: 12 });
  const metricsReveal = useScrollReveal(scrollY, PAGE_INDEX, { depth: 1.6 });
  const moonsReveal = useScrollReveal(scrollY, PAGE_INDEX, { depth: 2.2 });

  const hasMoons = planet.metrics.moonsCount > 0;
  const moonsSubtitle = hasMoons
    ? `Destacadas: ${planet.metrics.notableMoons.join(', ')}`
    : 'Sin satélites naturales en órbita';

  return (
    <View style={styles.pageContainer}>
      <Animated.View style={[styles.headingBlock, headingReveal]}>
        <Text style={styles.preTitle}>VUELO HACIA</Text>
        <Text style={styles.mainTitle}>{planet.name}</Text>
        <Text style={[styles.classification, { color: planet.accentColor }]}>
          ÓRBITA #{planet.orderFromSun} • {planet.metrics.planetType.toUpperCase()}
        </Text>
      </Animated.View>

      <Animated.View style={[styles.planetPreviewArea, planetReveal]}>
        <Image source={planet.image} style={styles.planetImg} resizeMode="contain" />
      </Animated.View>

      <Animated.View style={[styles.metricsRow, metricsReveal]}>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Radio medio</Text>
          <Text style={styles.metricValue}>{planet.metrics.radiusKm.toLocaleString()}</Text>
          <Text style={[styles.metricUnit, { color: planet.accentColor }]}>KM</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Distancia Sol</Text>
          <Text style={styles.metricValue}>{planet.metrics.distanceFromSunKm}</Text>
          <Text style={[styles.metricUnit, { color: planet.accentColor }]}>KM</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Rotación día</Text>
          <Text style={styles.metricValue}>{planet.metrics.rotationPeriodHours}</Text>
          <Text style={[styles.metricUnit, { color: planet.accentColor }]}>HORAS</Text>
        </View>
      </Animated.View>

      <Animated.View
        style={[styles.moonsCard, { borderColor: `${planet.accentColor}33` }, moonsReveal]}
      >
        <View style={styles.moonsInfo}>
          <Text style={styles.moonsCount}>
            {planet.metrics.moonsCount}{' '}
            {planet.metrics.moonsCount === 1 ? 'Satélite natural' : 'Satélites naturales'}
          </Text>
          <Text style={styles.moonsSub} numberOfLines={2}>
            {moonsSubtitle}
          </Text>
        </View>
        <View style={[styles.moonIconBadge, { backgroundColor: planet.accentColor }]}>
          <Ionicons name="moon" size={18} color="#0B0A10" />
        </View>
      </Animated.View>
    </View>
  );
};