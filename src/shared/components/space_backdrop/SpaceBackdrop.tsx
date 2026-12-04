import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SpaceScene } from './SpaceScene';
import { ShootingStar } from './ShootingStar';

/**
 * The sky behind the planet screens: a static scene picked at random for this
 * app session (Milky Way, distant sun, nebulae, Southern Cross) plus an
 * occasional shooting star.
 */
export const SpaceBackdrop = () => (
  <View style={StyleSheet.absoluteFill} pointerEvents="none">
    <SpaceScene />
    <ShootingStar />
  </View>
);
