import React, { useCallback, useState, type ReactNode } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { type SharedValue } from 'react-native-reanimated';
import { useRowReveal } from '../../../hooks/useRowReveal';
import { useRowVisibility } from '../../../hooks/useRowVisibility';
import { TIMELINE_LAYOUT } from '../TimelineScreen.styles';
import { AnimationActivityProvider } from './AnimationActivity';

interface Props {
  rowKey: string;
  offsetY: number | undefined;
  scrollY: SharedValue<number>;
  viewportHeight: SharedValue<number>;
  onRowLayout: (key: string, y: number) => void;
  node: ReactNode;
  children: ReactNode;
}

export const TimelineRow = ({
  rowKey,
  offsetY,
  scrollY,
  viewportHeight,
  onRowLayout,
  node,
  children,
}: Props) => {
  const [height, setHeight] = useState(0);
  const revealStyle = useRowReveal(scrollY, viewportHeight, offsetY);
  const isVisible = useRowVisibility(scrollY, viewportHeight, offsetY, height);

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      setHeight(event.nativeEvent.layout.height);
      onRowLayout(rowKey, event.nativeEvent.layout.y);
    },
    [onRowLayout, rowKey]
  );

  return (
    <AnimationActivityProvider value={isVisible}>
      <Animated.View style={[styles.row, revealStyle]} onLayout={handleLayout}>
        <View style={styles.nodeColumn}>{node}</View>
        <View style={styles.content}>{children}</View>
      </Animated.View>
    </AnimationActivityProvider>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingBottom: TIMELINE_LAYOUT.rowGap,
  },
  nodeColumn: {
    width: TIMELINE_LAYOUT.nodeColumnWidth,
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingLeft: 10,
  },
});
