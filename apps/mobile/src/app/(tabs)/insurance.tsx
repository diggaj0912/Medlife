import { useTranslation } from 'react-i18next';
import { PlaceholderScreen } from '@/components/PlaceholderScreen';

export default function InsuranceScreen() {
  const { t } = useTranslation();
  return (
    <PlaceholderScreen
      title={t('tabs.insurance')}
      icon="shield-checkmark-outline"
      emptyTitle={t('empty.insuranceTitle')}
      emptyBody={t('empty.insuranceBody')}
    />
  );
}
