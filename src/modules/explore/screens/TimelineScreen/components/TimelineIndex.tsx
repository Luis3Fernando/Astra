import React, { memo, useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { COLORS } from '@/core/theme/colors';
import { FONTS } from '@/core/theme/typography';
import type { TimelineSection } from '../../../hooks/useTimelineEntries';
import { TIMELINE_LAYOUT } from '../TimelineScreen.styles';

const FOCUS_TIMING = { duration: 260, easing: Easing.out(Easing.cubic) };
const ACTIVE_SCALE = 1.15;

interface ItemProps {
  section: TimelineSection;
  isActive: boolean;
  accentColor: string;
  onSelect: (key: string) => void;
}

const IndexItem = memo(({ section, isActive, accentColor, onSelect }: ItemProps) => {
  const focus = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    focus.value = withTiming(isActive ? 1 : 0, FOCUS_TIMING);
  }, [focus, isActive]);

  const labelStyle = useAnimatedStyle(() => ({
    color: interpolateColor(focus.value, [0, 1], [COLORS.textMuted, accentColor]),
    transform: [{ scale: 1 + (ACTIVE_SCALE - 1) * focus.value }],
  }));

  const markerStyle = useAnimatedStyle(() => ({
    opacity: focus.value,
    transform: [{ scaleX: focus.value }],
  }));

  return (
    <Pressable
      onPress={() => onSelect(section.key)}
      hitSlop={{ top: 4, bottom: 4, left: 12, right: 8 }}
      style={styles.item}
      accessibilityRole="button"
      accessibilityLabel={`Ir a ${section.label}`}
      accessibilityState={{ selected: isActive }}
    >
      <Animated.View style={[styles.marker, { backgroundColor: accentColor }, markerStyle]} />
      <Animated.Text style={[styles.label, labelStyle]}>{section.label}</Animated.Text>
    </Pressable>
  );
});

interface Props {
  sections: TimelineSection[];
  activeKey: string | null;
  accentColor: string;
  onSelect: (key: string) => void;
}

export const TimelineIndex = ({ sections, activeKey, accentColor, onSelect }: Props) => (
  <View style={styles.rail} pointerEvents="box-none">
    <View style={styles.track}>
      {sections.map((section) => (
        <IndexItem
          key={section.key}
          section={section}
          isActive={section.key === activeKey}
          accentColor={accentColor}
          onSelect={onSelect}
        />
      ))}
    </View>
  </View>
);

const styles = StyleSheet.create({
  rail: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    width: TIMELINE_LAYOUT.railWidth,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  track: {
    paddingVertical: 10,
    paddingRight: 6,
    borderTopLeftRadius: 14,
    borderBottomLeftRadius: 14,
    backgroundColor: 'rgba(19, 18, 25, 0.85)',
    borderWidth: 1,
    borderRightWidth: 0,
    borderColor: COLORS.surfaceBorder,
    gap: 2,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    paddingVertical: 5,
    paddingLeft: 4,
  },
  marker: {
    width: 6,
    height: 2,
    borderRadius: 1,
  },
  label: {
    fontFamily: FONTS.semiBold,
    fontSize: 10,
    letterSpacing: 0.3,
    minWidth: 28,
    textAlign: 'right',
  },
});
