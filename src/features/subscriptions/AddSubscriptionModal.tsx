import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Plan, Offer } from '../../shared/api/plans';

interface Props {
  plans: Plan[];
  offers: Offer[];
  onClose: () => void;
  onSubmit: (data: { planId: string; offerId?: string; startedAt?: string; notes?: string }) => void;
  loading: boolean;
}

export default function AddSubscriptionModal({ plans, offers, onClose, onSubmit, loading }: Props) {
  const { t } = useTranslation();
  const [planId, setPlanId] = useState('');
  const [offerId, setOfferId] = useState('');
  const [startedAt, setStartedAt] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState('');

  const planOffers = offers.filter((o) => o.planId === planId && o.isActive);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ planId, offerId: offerId || undefined, startedAt, notes: notes || undefined });
  };

  const inputCls = 'w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 w-full max-w-md mx-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t('subscriptions.addSubscription')}</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('subscriptions.plan')}</label>
            <select required value={planId} onChange={(e) => { setPlanId(e.target.value); setOfferId(''); }} className={inputCls}>
              <option value="">—</option>
              {plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.durationMonths} {t('plans.months')} — {p.basePrice}
                </option>
              ))}
            </select>
          </div>

          {planId && (
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('subscriptions.offer')}</label>
              <select value={offerId} onChange={(e) => setOfferId(e.target.value)} className={inputCls}>
                <option value="">{t('subscriptions.noOffer')}</option>
                {planOffers.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}{o.bonusDays ? ` (+${o.bonusDays} days)` : ''}{o.discountAmount ? ` (-${o.discountAmount})` : ''}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('subscriptions.startedAt')}</label>
            <input type="date" value={startedAt} onChange={(e) => setStartedAt(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('subscriptions.notes')}</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className={inputCls} />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm">
              {t('common.cancel')}
            </button>
            <button type="submit" disabled={loading || !planId}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-2 rounded-lg text-sm font-medium">
              {loading ? t('common.loading') : t('subscriptions.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
