import { useTranslation } from 'react-i18next';
import { PlaceholderScreen } from '@/components/PlaceholderScreen';

export default function ProfileScreen() {
  const { t } = useTranslation();
  return (
    <PlaceholderScreen
      title={t('tabs.profile')}
      icon="person-circle-outline"
      emptyTitle={t('empty.profileTitle')}
      emptyBody={t('empty.profileBody')}
    />
  );
}
