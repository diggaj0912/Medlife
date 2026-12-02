import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState, Text } from '@medibyte/ui/native';
import { colors, spacing } from '@medibyte/ui/tokens';

type IconName = keyof typeof Ionicons.glyphMap;

/** Phase 0 tab placeholder: title + empty state. Replaced as each module ships. */
export function PlaceholderScreen({
  title,
  icon,
  emptyTitle,
  emptyBody,
}: {
  title: string;
  icon: IconName;
  emptyTitle: string;
  emptyBody: string;
}) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface, padding: spacing[4] }} edges={['top']}>
      <Text variant="title" accessibilityRole="header">
        {title}
      </Text>
      <EmptyState
        icon={<Ionicons name={icon} size={48} color={colors.primarySoft} />}
        title={emptyTitle}
        description={emptyBody}
      />
    </SafeAreaView>
  );
}
