import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { subscriptionsApi } from '../../shared/api/subscriptions';

export default function DashboardPage() {
  const { t } = useTranslation();

  const { data: expiring, isLoading } = useQuery({
    queryKey: ['expiring-soon'],
    queryFn: () => subscriptionsApi.getExpiringSoon().then((r) => r.data),
  });

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('dashboard.title')}</h1>
        <Link
          to="/members?action=add"
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          + {t('dashboard.addMember')}
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
          {t('dashboard.expiringSoon')}
        </h2>

        {isLoading ? (
          <p className="text-sm text-gray-500">{t('common.loading')}</p>
        ) : !expiring?.length ? (
          <p className="text-sm text-gray-500">{t('dashboard.noExpiring')}</p>
        ) : (
          <ul className="divide-y divide-gray-100 dark:divide-gray-800">
            {expiring.map((item) => (
              <li key={item.subscriptionId} className="py-3 flex items-center justify-between">
                <div>
                  <Link
                    to={`/members/${item.memberId}`}
                    className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {item.memberFullName}
                  </Link>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.phoneNumber}</p>
                </div>
                <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                  item.daysRemaining === 0
                    ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                    : item.daysRemaining <= 2
                    ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400'
                    : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                }`}>
                  {item.daysRemaining} {t('dashboard.daysLeft')}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
