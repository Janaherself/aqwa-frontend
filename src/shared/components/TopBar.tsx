import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/themeStore';

export default function TopBar() {
  const { i18n } = useTranslation();
  const { isDark, toggle } = useThemeStore();

  const switchLang = () => {
    const next = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(next);
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = next;
  };

  return (
    <header className="h-14 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex items-center justify-end px-4 gap-3">
      <button
        onClick={switchLang}
        className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors px-2 py-1 rounded"
        title="Switch language"
      >
        {i18n.language === 'ar' ? 'EN' : 'ع'}
      </button>

      <button
        onClick={toggle}
        className="text-lg text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        title={isDark ? 'Light mode' : 'Dark mode'}
      >
        {isDark ? '☀️' : '🌙'}
      </button>
    </header>
  );
}
