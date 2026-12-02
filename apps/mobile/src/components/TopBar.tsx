import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@medibyte/ui/native';
import { colors, minTouchTarget, nativeShadow, radii } from '@medibyte/ui/tokens';

/** Location pill + bell (with unread dot) + avatar, as on every module header. */
export function TopBar({
  location,
  hasUnread = false,
  onLocationPress,
  onBellPress,
  onAvatarPress,
}: {
  location: string;
  hasUnread?: boolean;
  onLocationPress?: () => void;
  onBellPress?: () => void;
  onAvatarPress?: () => void;
}) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Current location: ${location}. Change location`}
        onPress={onLocationPress}
        style={[styles.pill, nativeShadow.card]}
      >
        <Ionicons name="location" size={16} color={colors.primary} />
        <Text numberOfLines={1} style={{ fontWeight: '500', flexShrink: 1 }}>
          {location}
        </Text>
        <Ionicons name="chevron-down" size={16} color={colors.textMuted} />
      </Pressable>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={hasUnread ? 'Notifications, unread' : 'Notifications'}
          onPress={onBellPress}
          style={[styles.circle, nativeShadow.card]}
        >
          <Ionicons name="notifications-outline" size={20} color={colors.text} />
          {hasUnread ? <View style={styles.dot} /> : null}
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Profile"
          onPress={onAvatarPress}
          style={[styles.circle, nativeShadow.card, { backgroundColor: colors.tileBlue }]}
        >
          <Ionicons name="person" size={20} color={colors.primary} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: radii.pill,
    backgroundColor: colors.card,
    flexShrink: 1,
  },
  actions: { flexDirection: 'row', gap: 8 },
  circle: {
    width: minTouchTarget,
    height: minTouchTarget,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  dot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
    borderWidth: 1.5,
    borderColor: colors.card,
  },
});
