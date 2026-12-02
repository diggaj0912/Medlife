import Ionicons from '@expo/vector-icons/Ionicons';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, CategoryTile, Text, type TileTone } from '@medibyte/ui/native';
import { colors, nativeShadow, radii, spacing } from '@medibyte/ui/tokens';
import { ApiStatus } from '@/components/ApiStatus';
import { GradientScreen } from '@/components/GradientScreen';
import { TopBar } from '@/components/TopBar';

type IconName = keyof typeof Ionicons.glyphMap;

const CATEGORIES: ReadonlyArray<{
  key: 'hospital' | 'doctors' | 'treatment' | 'medicines' | 'labTests' | 'bloodBank' | 'insurance' | 'more';
  icon: IconName;
  tone: TileTone;
  color: string;
}> = [
  { key: 'hospital', icon: 'business', tone: 'blue', color: colors.primary },
  { key: 'doctors', icon: 'person', tone: 'purple', color: '#6D4AD8' },
  { key: 'treatment', icon: 'medkit', tone: 'red', color: colors.danger },
  { key: 'medicines', icon: 'bandage', tone: 'green', color: colors.success },
  { key: 'labTests', icon: 'flask', tone: 'orange', color: colors.warning },
  { key: 'bloodBank', icon: 'water', tone: 'red', color: colors.danger },
  { key: 'insurance', icon: 'shield-checkmark', tone: 'blue', color: colors.primary },
  { key: 'more', icon: 'grid', tone: 'grey', color: colors.textMuted },
];

// DESIGN-NOTE: The Home search card (doctor / location / date / insurance → Find Results) ships in Phase 2.
export default function HomeScreen() {
  const { t } = useTranslation();
  return (
    <GradientScreen>
      <ScrollView contentContainerStyle={styles.content}>
        <TopBar location="Gurugram, Haryana" hasUnread />

        <View style={[styles.banner, nativeShadow.card]}>
          <Text variant="caption" tone="muted" style={styles.eyebrow}>
            {t('home.promoEyebrow')}
          </Text>
          <Text variant="section">{t('home.promoTitle')}</Text>
          <Text variant="caption" tone="muted">
            {t('home.promoSubtitle')}
          </Text>
          <Button title={t('home.promoCta')} style={{ alignSelf: 'flex-start', marginTop: spacing[2] }} />
        </View>

        <View style={[styles.grid, nativeShadow.card]} accessibilityLabel="Services">
          {CATEGORIES.map((c) => (
            <CategoryTile
              key={c.key}
              label={t(`categories.${c.key}`)}
              tone={c.tone}
              icon={<Ionicons name={c.icon} size={26} color={c.color} />}
            />
          ))}
        </View>

        <ApiStatus />
      </ScrollView>
    </GradientScreen>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing[4], gap: spacing[4] },
  banner: {
    backgroundColor: colors.primaryTint,
    borderRadius: radii.card,
    padding: spacing[4],
    gap: spacing[1],
  },
  eyebrow: { textTransform: 'uppercase', letterSpacing: 1, fontSize: 10 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing[3],
    backgroundColor: colors.card,
    borderRadius: radii.card,
    padding: spacing[3],
  },
});
