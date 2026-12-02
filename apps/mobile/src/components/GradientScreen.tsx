import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@medibyte/ui/tokens';

/** White → soft-blue gradient background used by splash, auth, onboarding and the Home header. */
export function GradientScreen({ children }: { children: ReactNode }) {
  return (
    <LinearGradient
      colors={[colors.gradientFrom, colors.gradientFrom, colors.gradientTo]}
      locations={[0, 0.55, 1]}
      style={StyleSheet.absoluteFill}
    >
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        {children}
      </SafeAreaView>
    </LinearGradient>
  );
}
