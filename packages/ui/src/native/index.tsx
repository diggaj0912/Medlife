/**
 * React Native variants of the core components. Styled with StyleSheet + shared tokens so they work in any
 * RN host (Expo app, Jest) without a Tailwind runtime. Icons are passed in as nodes, which keeps this package
 * free of icon-library and Expo dependencies.
 */
import { useEffect, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text as RNText,
  TextInput,
  View,
  type PressableProps,
  type StyleProp,
  type TextInputProps,
  type TextProps as RNTextProps,
  type ViewStyle,
} from 'react-native';
import { colors, minTouchTarget, nativeShadow, radii, spacing, typeScale, type TypeVariant } from '../tokens';

/* -------------------------------------------------------------------- Text */

export interface TextProps extends RNTextProps {
  variant?: TypeVariant;
  tone?: 'default' | 'muted' | 'inverse' | 'primary' | 'danger' | 'success';
}

const toneColor = {
  default: colors.text,
  muted: colors.textMuted,
  inverse: colors.textInverse,
  primary: colors.primary,
  danger: colors.danger,
  success: colors.success,
} as const;

export function Text({ variant = 'body', tone = 'default', style, ...rest }: TextProps) {
  const t = typeScale[variant];
  return (
    <RNText
      style={[
        {
          fontSize: t.size,
          lineHeight: t.lineHeight,
          fontWeight: t.weight,
          color: toneColor[tone],
        },
        style,
      ]}
      {...rest}
    />
  );
}

/* ------------------------------------------------------------------ Button */

export type ButtonVariant = 'primary' | 'soft' | 'outline' | 'ghost' | 'danger';

export interface ButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  title: string;
  variant?: ButtonVariant;
  size?: 'md' | 'lg';
  loading?: boolean;
  leadingIcon?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

const buttonBg: Record<ButtonVariant, string> = {
  primary: colors.primary,
  soft: colors.primarySoft,
  outline: colors.card,
  ghost: 'transparent',
  danger: colors.dangerBg,
};

const buttonFg: Record<ButtonVariant, string> = {
  primary: colors.textInverse,
  soft: colors.textInverse,
  outline: colors.primary,
  ghost: colors.primary,
  danger: colors.danger,
};

export function Button({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  leadingIcon,
  style,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled === true || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        size === 'lg' && styles.buttonLg,
        { backgroundColor: pressed && variant === 'primary' ? colors.primaryPressed : buttonBg[variant] },
        variant === 'outline' && { borderWidth: 1, borderColor: colors.primary },
        isDisabled && { opacity: 0.5 },
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={buttonFg[variant]} />
      ) : (
        <>
          {leadingIcon}
          <RNText style={[styles.buttonText, size === 'lg' && styles.buttonTextLg, { color: buttonFg[variant] }]}>
            {title}
          </RNText>
        </>
      )}
    </Pressable>
  );
}

/* -------------------------------------------------------------------- Chip */

export interface ChipProps extends Omit<PressableProps, 'children' | 'style'> {
  label: string;
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Chip({ label, selected = false, style, ...rest }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      hitSlop={6}
      style={[
        styles.chip,
        selected ? { borderColor: colors.primary, backgroundColor: colors.primaryTint } : null,
        style,
      ]}
      {...rest}
    >
      <RNText
        style={{
          fontSize: 14,
          fontWeight: selected ? '600' : '500',
          color: selected ? colors.primary : colors.textMuted,
        }}
      >
        {label}
      </RNText>
    </Pressable>
  );
}

/* ------------------------------------------------------------- StatusBadge */

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

const badgeColors: Record<StatusTone, { bg: string; fg: string }> = {
  success: { bg: colors.successBg, fg: colors.success },
  warning: { bg: colors.warningBg, fg: colors.warning },
  danger: { bg: colors.dangerBg, fg: colors.danger },
  info: { bg: colors.primaryTint, fg: colors.primary },
  neutral: { bg: colors.tileGrey, fg: colors.textMuted },
};

export function StatusBadge({ label, tone = 'success' }: { label: string; tone?: StatusTone }) {
  const c = badgeColors[tone];
  return (
    <View style={[styles.badge, { backgroundColor: c.bg, borderColor: c.fg + '4D' }]}>
      <RNText style={{ fontSize: 12, fontWeight: '600', color: c.fg }}>{label}</RNText>
    </View>
  );
}

/* --------------------------------------------------------------- SearchBar */

export interface SearchBarProps extends TextInputProps {
  icon?: ReactNode;
  trailing?: ReactNode;
}

export function SearchBar({ icon, trailing, style, placeholder, ...rest }: SearchBarProps) {
  return (
    <View style={[styles.search, nativeShadow.card]}>
      {icon}
      <TextInput
        accessibilityLabel={rest.accessibilityLabel ?? placeholder}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        style={[styles.searchInput, style]}
        {...rest}
      />
      {trailing}
    </View>
  );
}

/* ------------------------------------------------------------ CategoryTile */

export type TileTone = 'blue' | 'purple' | 'red' | 'green' | 'orange' | 'grey';

const tileBg: Record<TileTone, string> = {
  blue: colors.tileBlue,
  purple: colors.tilePurple,
  red: colors.tileRed,
  green: colors.tileGreen,
  orange: colors.tileOrange,
  grey: colors.tileGrey,
};

export function CategoryTile({
  icon,
  label,
  tone = 'blue',
  onPress,
}: {
  icon: ReactNode;
  label: string;
  tone?: TileTone;
  onPress?: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.tile}>
      <View style={[styles.tileIcon, nativeShadow.card, { backgroundColor: tileBg[tone] }]}>{icon}</View>
      <RNText numberOfLines={1} style={styles.tileLabel}>
        {label}
      </RNText>
    </Pressable>
  );
}

/* ----------------------------------------------------------------- ListRow */

export function ListRow({
  icon,
  title,
  subtitle,
  trailing,
  onPress,
}: {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  trailing?: ReactNode;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.listRow, pressed && { backgroundColor: colors.surface }]}
    >
      {icon ? <View style={styles.listIcon}>{icon}</View> : null}
      <View style={{ flex: 1 }}>
        <Text variant="body" style={{ fontWeight: '500' }} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant="caption" tone="muted" numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {trailing ?? <RNText style={{ color: colors.textMuted, fontSize: 18 }}>›</RNText>}
    </Pressable>
  );
}

/* ---------------------------------------------------------------- Skeleton */

export function Skeleton({ style }: { style?: StyleProp<ViewStyle> }) {
  const [opacity] = useState(() => new Animated.Value(0.5));
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: 700, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);
  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[{ backgroundColor: colors.tileGrey, borderRadius: radii.card, opacity }, style]}
    />
  );
}

/* -------------------------------------------------------------- EmptyState */

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <View accessibilityRole="summary" style={styles.empty}>
      {icon}
      <Text variant="subsection" style={{ textAlign: 'center' }}>
        {title}
      </Text>
      {description ? (
        <Text tone="muted" style={{ textAlign: 'center' }}>
          {description}
        </Text>
      ) : null}
      {action}
    </View>
  );
}

/* -------------------------------------------------------------------- Card */

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, nativeShadow.card, style]}>{children}</View>;
}

/* ------------------------------------------------------------------ styles */

const styles = StyleSheet.create({
  button: {
    minHeight: minTouchTarget,
    borderRadius: radii.button,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[2],
  },
  buttonLg: { minHeight: 56, paddingHorizontal: spacing[6] },
  buttonText: { fontSize: 15, fontWeight: '600' },
  buttonTextLg: { fontSize: 18 },
  chip: {
    minHeight: 36,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radii.pill,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  search: {
    minHeight: minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    paddingHorizontal: spacing[4],
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.text, paddingVertical: spacing[2] },
  tile: { alignItems: 'center', gap: 6, width: 72 },
  tileIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileLabel: { fontSize: 12, color: colors.textMuted, textAlign: 'center' },
  listRow: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
  },
  listIcon: { width: 32, alignItems: 'center' },
  empty: { alignItems: 'center', gap: spacing[3], paddingHorizontal: spacing[6], paddingVertical: spacing[10] },
  card: { backgroundColor: colors.card, borderRadius: radii.card, padding: spacing[4] },
});
