import { useTranslation } from 'react-i18next';
import { PlaceholderScreen } from '@/components/PlaceholderScreen';

export default function SearchScreen() {
  const { t } = useTranslation();
  return (
    <PlaceholderScreen
      title={t('tabs.search')}
      icon="search-outline"
      emptyTitle={t('empty.searchTitle')}
      emptyBody={t('empty.searchBody')}
    />
  );
}
