import { StyleSheet } from 'react-native';
import { COLORS } from '@/core/theme/colors';
import { FONTS, FONT_SIZES } from '@/core/theme/typography';
import { SPACING } from '@/core/constants/layout.constants';

const HORIZONTAL_PADDING = SPACING.md;
const NODE_COLUMN_WIDTH = 28;
const RAIL_WIDTH = 52;

export const TIMELINE_LAYOUT = {
  horizontalPadding: HORIZONTAL_PADDING,
  nodeColumnWidth: NODE_COLUMN_WIDTH,
  lineX: HORIZONTAL_PADDING + NODE_COLUMN_WIDTH / 2,
  nodeCenterY: SPACING.md + 28,
  rowGap: SPACING.md,
  railWidth: RAIL_WIDTH,
} as const;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.xl,
    letterSpacing: 1.5,
  },
  body: {
    flex: 1,
  },
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeline: {
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl * 2,
    paddingLeft: HORIZONTAL_PADDING,
    paddingRight: RAIL_WIDTH,
  },
});
