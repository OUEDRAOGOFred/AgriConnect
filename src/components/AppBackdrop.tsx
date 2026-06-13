import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { theme } from '../utils/theme';

export const AppBackdrop = () => {
  return (
    <View style={styles.container}>
      <Svg width="100%" height="100%" viewBox="0 0 1440 1024" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="topGlow" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor={theme.colors.accent} stopOpacity="0.12" />
            <Stop offset="100%" stopColor={theme.colors.primary} stopOpacity="0.03" />
          </LinearGradient>
        </Defs>
        <Circle cx="1260" cy="120" r="220" fill="url(#topGlow)" />
        <Path d="M0 180C220 130 430 210 640 180C850 150 1010 60 1440 120V0H0Z" fill={theme.colors.primary} opacity="0.035" />
        <Circle cx="1220" cy="880" r="180" fill={theme.colors.accent} opacity="0.04" />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: 'none',
    ...(Platform.OS === 'web' ? { pointerEvents: 'none' as const } : {}),
  },
});