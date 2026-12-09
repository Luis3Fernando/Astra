import React, { memo } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/core/theme/colors';
import { FONTS } from '@/core/theme/typography';
import type { SettingsIcon, SettingsRowData, SettingsTone } from '../SettingsScreen.data';

const ICON_SIZE = 17;
const TRAILING_ICON = {
  chevron: { name: 'chevron-right', size: 18 },
  external: { name: 'external-link', size: 16 },
} as const;
const SWITCH_TRACK_OFF = 'rgba(255, 255, 255, 0.1)';

const toneColor = (tone: SettingsTone, accentColor: string) => {
  if (tone === 'danger') return COLORS.error;
  if (tone === 'muted') return COLORS.textMuted;
  return accentColor;
};

interface RowIconProps {
  icon: SettingsIcon;
  color: string;
}

const RowIcon = ({ icon, color }: RowIconProps) =>
  icon.set === 'ionicons' ? (
    <Ionicons name={icon.name} size={ICON_SIZE + 1} color={color} />
  ) : (
    <Feather name={icon.name} size={ICON_SIZE} color={color} />
  );

interface Props {
  row: SettingsRowData;
  accentColor: string;
  isToggleOn?: boolean;
  onToggle?: (value: boolean) => void;
  onPress?: () => void;
}

export const SettingsRow = memo(({ row, accentColor, isToggleOn = false, onToggle, onPress }: Props) => {
  const color = toneColor(row.tone, accentColor);
  const isDanger = row.tone === 'danger';

  const content = (
    <>
      <View style={styles.left}>
        <View style={styles.iconBox}>
          <RowIcon icon={row.icon} color={color} />
        </View>
        <Text style={[styles.label, isDanger && styles.labelDanger]}>{row.label}</Text>
      </View>
      {row.kind === 'toggle' && (
        <Switch
          value={isToggleOn}
          onValueChange={onToggle}
          trackColor={{ false: SWITCH_TRACK_OFF, true: accentColor }}
          thumbColor={COLORS.textPrimary}
        />
      )}
      {row.kind === 'action' && (
        <Feather
          name={TRAILING_ICON[row.trailing].name}
          size={TRAILING_ICON[row.trailing].size}
          color={COLORS.textMuted}
        />
      )}
      {row.kind === 'value' && <Text style={styles.value}>{row.value}</Text>}
    </>
  );

  if (row.kind !== 'action') {
    return <View style={styles.row}>{content}</View>;
  }

  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      onPress={onPress}
      accessibilityRole="button"
    >
      {content}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    minHeight: 56,
  },
  pressed: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
    marginRight: 10,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  labelDanger: {
    color: COLORS.error,
  },
  value: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.textMuted,
  },
});
