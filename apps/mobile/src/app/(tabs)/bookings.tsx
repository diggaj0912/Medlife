import { useTranslation } from 'react-i18next';
import { PlaceholderScreen } from '@/components/PlaceholderScreen';

export default function BookingsScreen() {
  const { t } = useTranslation();
  return (
    <PlaceholderScreen
      title={t('tabs.bookings')}
      icon="calendar-outline"
      emptyTitle={t('empty.bookingsTitle')}
      emptyBody={t('empty.bookingsBody')}
    />
  );
}
