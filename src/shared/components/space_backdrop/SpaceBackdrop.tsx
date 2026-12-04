import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SpaceScene } from './SpaceScene';
import { ShootingStar } from './ShootingStar';

export const SpaceBackdrop = () => (
  <View style={StyleSheet.absoluteFill} pointerEvents="none">
    <SpaceScene />
    <ShootingStar />
  </View>
);
