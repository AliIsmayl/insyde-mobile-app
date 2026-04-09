import { translations } from '../content/translations';
import { useAppState } from '../store/AppStateContext';

export function useTranslation() {
  const { language } = useAppState();

  return translations[language];
}
