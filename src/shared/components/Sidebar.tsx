import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../store/authStore';

const navItems = [
  { key: 'dashboard', path: '/', icon: '🏠' },
  { key: 'members', path: '/members', icon: '👥' },
  { key: 'plans', path: '/plans', icon: '📋' },
  { key: 'offers', path: '/offers', icon: '🎁' },
  { key: 'staff', path: '/staff', icon: '👤' },
];

export default function Sidebar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const clearAuth = useAuthStore((s) => s.clearAuth);

  return (
    <aside className="flex flex-col w-56 min-h-screen bg-white dark:bg-gray-900 border-e border-gray-200 dark:border-gray-700 py-6 px-3">
      <div className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-8 px-3">
        GymPro
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const active = item.path === '/' ? pathname === '/' : pathname.startsWith(item.path);
          return (
            <Link
              key={item.key}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                ${active
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
            >
              <span>{item.icon}</span>
              {t(`nav.${item.key}`)}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={clearAuth}
        className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
      >
        <span>🚪</span>
        {t('nav.logout')}
      </button>
    </aside>
  );
}
