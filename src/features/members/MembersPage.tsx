import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { membersApi, type CreateMemberDto } from '../../shared/api/members';
import AddMemberModal from './AddMemberModal';

export default function MembersPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(searchParams.get('action') === 'add');
  const qc = useQueryClient();

  useEffect(() => {
    if (searchParams.get('action') === 'add') {
      setShowAdd(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const isPhone = /^\+?[\d\s\-()]{4,}$/.test(search);
  const { data: members = [], isLoading } = useQuery({
    queryKey: ['members', search],
    queryFn: () =>
      membersApi.search(isPhone ? { phone: search } : { name: search }).then((r) => r.data),
    enabled: true,
  });

  const createMutation = useMutation({
    mutationFn: (data: CreateMemberDto) => membersApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['members'] });
      setShowAdd(false);
    },
  });

  return (
    <div className="space-y-4 max-w-4xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('members.title')}</h1>
        <button
          onClick={() => setShowAdd(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          + {t('members.addMember')}
        </button>
      </div>

      <input
        type="text"
        placeholder={t('members.search')}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        {isLoading ? (
          <p className="p-6 text-sm text-gray-500">{t('common.loading')}</p>
        ) : !members.length ? (
          <p className="p-6 text-sm text-gray-500">{t('common.noData')}</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
              <tr>
                <th className="text-start px-4 py-3 font-medium">{t('members.name')}</th>
                <th className="text-start px-4 py-3 font-medium">{t('members.phone')}</th>
                <th className="text-start px-4 py-3 font-medium">{t('members.status')}</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {members.map((m) => (
                <tr key={m.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{m.fullName}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400 ltr">{m.phoneNumber}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      m.isActive
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                    }`}>
                      {m.isActive ? t('members.active') : t('members.inactive')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-end">
                    <Link
                      to={`/members/${m.id}`}
                      className="text-indigo-600 dark:text-indigo-400 hover:underline text-xs"
                    >
                      {t('members.viewProfile')}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showAdd && (
        <AddMemberModal
          onClose={() => setShowAdd(false)}
          onSubmit={(data) => createMutation.mutate(data)}
          loading={createMutation.isPending}
          error={createMutation.error?.message}
        />
      )}
    </div>
  );
}
