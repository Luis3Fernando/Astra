import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { MilestoneCategory } from '@/core/types/milestone.types';
import { CATEGORY_META } from '../../TimelineScreen.data';
import type { IllustrationProps } from './illustration.types';

interface Props extends IllustrationProps {
  category: MilestoneCategory;
}

export const CategoryEmblem = ({ size, color, category }: Props) => (
  <View
    style={[
      styles.emblem,
      {
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: `${color}14`,
        borderColor: `${color}33`,
      },
    ]}
  >
    <Ionicons name={CATEGORY_META[category].icon} size={size * 0.42} color={color} />
  </View>
);

const styles = StyleSheet.create({
  emblem: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
