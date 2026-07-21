import { useAuthStore } from '../store/authStore';
import { translations, TranslationKey } from '../i18n/localization';

export function useLocalization() {
  const currentLang = useAuthStore((state) => state.language);
  const setLanguage = useAuthStore((state) => state.setLanguage);

  const t = (key: TranslationKey, replacements?: Record<string, string | number>): string => {
    const langDict = translations[currentLang] || translations.en;
    let value = (langDict[key] || translations.en[key] || String(key)) as string;
    
    if (replacements) {
      Object.entries(replacements).forEach(([k, v]) => {
        value = value.replace(`{${k}}`, String(v));
      });
    }
    
    return value;
  };

  return { t, currentLang, setLanguage };
}
export default useLocalization;
