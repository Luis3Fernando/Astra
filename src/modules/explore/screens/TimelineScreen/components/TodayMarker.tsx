import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '@/core/theme/colors';
import { FONTS, FONT_SIZES } from '@/core/theme/typography';
import { TIMELINE_COPY } from '../TimelineScreen.data';
import { TIMELINE_LAYOUT } from '../TimelineScreen.styles';

const CURRENT_YEAR = new Date().getFullYear();
const LABEL_LINE_HEIGHT = 28;

interface Props {
  color: string;
}

export const TodayMarker = ({ color }: Props) => (
  <View style={styles.container}>
    <View style={styles.labelRow}>
      <Text style={[styles.label, { color }]}>{TIMELINE_COPY.todayLabel}</Text>
      <Text style={styles.year}>{CURRENT_YEAR}</Text>
    </View>
    <Text style={styles.message}>{TIMELINE_COPY.todayMessage}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingTop: TIMELINE_LAYOUT.nodeCenterY - LABEL_LINE_HEIGHT / 2,
    gap: 4,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    height: LABEL_LINE_HEIGHT,
  },
  label: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.lg,
    letterSpacing: 3,
    lineHeight: LABEL_LINE_HEIGHT,
  },
  year: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  message: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
  },
});
