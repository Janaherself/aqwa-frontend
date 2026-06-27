import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { membersApi } from '../../shared/api/members';
import { subscriptionsApi } from '../../shared/api/subscriptions';
import { measurementsApi } from '../../shared/api/measurements';
import { plansApi, offersApi } from '../../shared/api/plans';
import AddMeasurementModal from '../measurements/AddMeasurementModal';
import AddSubscriptionModal from '../subscriptions/AddSubscriptionModal';

export default function MemberDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [tab, setTab] = useState<'subscriptions' | 'measurements'>('subscriptions');
  const [showAddMeasurement, setShowAddMeasurement] = useState(false);
  const [showAddSubscription, setShowAddSubscription] = useState(false);

  const { data: member } = useQuery({
    queryKey: ['member', id],
    queryFn: () => membersApi.getById(id!).then((r) => r.data),
    enabled: !!id,
  });

  const { data: subscriptions = [] } = useQuery({
    queryKey: ['member-subscriptions', id],
    queryFn: () => subscriptionsApi.getByMember(id!).then((r) => r.data),
    enabled: !!id,
  });

  const { data: measurements = [] } = useQuery({
    queryKey: ['member-measurements', id],
    queryFn: () => measurementsApi.getByMember(id!).then((r) => r.data),
    enabled: !!id,
  });

  const { data: plans = [] } = useQuery({
    queryKey: ['plans'],
    queryFn: () => plansApi.getAll().then((r) => r.data),
  });

  const { data: offers = [] } = useQuery({
    queryKey: ['offers'],
    queryFn: () => offersApi.getAll().then((r) => r.data),
  });

  const addMeasurement = useMutation({
    mutationFn: (data: Parameters<typeof measurementsApi.create>[1]) =>
      measurementsApi.create(id!, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['member-measurements', id] });
      setShowAddMeasurement(false);
    },
  });

  const addSubscription = useMutation({
    mutationFn: (data: Parameters<typeof subscriptionsApi.create>[1]) =>
      subscriptionsApi.create(id!, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['member-subscriptions', id] });
      qc.invalidateQueries({ queryKey: ['expiring-soon'] });
      setShowAddSubscription(false);
    },
  });

  if (!member) return <p className="text-sm text-gray-500 p-4">{t('common.loading')}</p>;

  const activeSubscription = subscriptions.find((s) => s.isActive);

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link to="/members" className="hover:text-indigo-600 dark:hover:text-indigo-400">{t('members.title')}</Link>
        <span>/</span>
        <span>{member.fullName}</span>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">{member.fullName}</h1>
            <p className="text-gray-500 dark:text-gray-400 ltr mt-1" dir="ltr">{member.phoneNumber}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              member.isActive
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
            }`}>
              {member.isActive ? t('members.active') : t('members.inactive')}
            </span>
            {activeSubscription && (
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                activeSubscription.daysRemaining <= 3
                  ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700'
                  : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
              }`}>
                {activeSubscription.daysRemaining} {t('dashboard.daysLeft')}
              </span>
            )}
          </div>
        </div>

        {member.notes && (
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
            {member.notes}
          </p>
        )}
      </div>

      <div className="flex border-b border-gray-200 dark:border-gray-700 gap-1">
        {(['subscriptions', 'measurements'] as const).map((t_) => (
          <button key={t_} onClick={() => setTab(t_)}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
              tab === t_
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}>
            {t(`members.${t_}`)}
          </button>
        ))}
      </div>

      {tab === 'subscriptions' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button onClick={() => setShowAddSubscription(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg">
              + {t('subscriptions.addSubscription')}
            </button>
          </div>
          {!subscriptions.length ? (
            <p className="text-sm text-gray-500">{t('common.noData')}</p>
          ) : (
            <div className="space-y-2">
              {subscriptions.map((s) => (
                <div key={s.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{s.planName}</p>
                      {s.offerName && <p className="text-xs text-indigo-600 dark:text-indigo-400">{s.offerName}</p>}
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      s.isActive
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                    }`}>
                      {s.isActive ? t('subscriptions.active') : t('subscriptions.expired')}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 flex gap-4">
                    <span>{new Date(s.expiresAt).toLocaleDateString()}</span>
                    <span>{s.priceCharged.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'measurements' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button onClick={() => setShowAddMeasurement(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg">
              + {t('measurements.addMeasurement')}
            </button>
          </div>
          {!measurements.length ? (
            <p className="text-sm text-gray-500">{t('measurements.noMeasurements')}</p>
          ) : (
            <div className="space-y-2">
              {measurements.map((m) => (
                <div key={m.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 text-sm">
                  <p className="font-medium text-gray-900 dark:text-white mb-2">
                    {new Date(m.recordedAt).toLocaleDateString()}
                  </p>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-gray-600 dark:text-gray-400">
                    {m.weight && <span>{t('measurements.weight')}: {m.weight} kg</span>}
                    {m.height && <span>{t('measurements.height')}: {m.height} cm</span>}
                    {m.bmi && <span>{t('measurements.bmi')}: {m.bmi}</span>}
                    {m.waist && <span>{t('measurements.waist')}: {m.waist}</span>}
                    {m.hip && <span>{t('measurements.hip')}: {m.hip}</span>}
                    {m.chest && <span>{t('measurements.chest')}: {m.chest}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showAddMeasurement && (
        <AddMeasurementModal
          onClose={() => setShowAddMeasurement(false)}
          onSubmit={(data) => addMeasurement.mutate(data)}
          loading={addMeasurement.isPending}
        />
      )}

      {showAddSubscription && (
        <AddSubscriptionModal
          plans={plans}
          offers={offers}
          onClose={() => setShowAddSubscription(false)}
          onSubmit={(data) => addSubscription.mutate(data)}
          loading={addSubscription.isPending}
        />
      )}
    </div>
  );
}
