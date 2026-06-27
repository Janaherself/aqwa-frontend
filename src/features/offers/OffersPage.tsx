import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { plansApi, offersApi, type Offer } from '../../shared/api/plans';

export default function OffersPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', planId: '', bonusDays: 0, discountAmount: '', description: '', validFrom: '', validTo: '' });

  const { data: plans = [] } = useQuery({ queryKey: ['plans'], queryFn: () => plansApi.getAll().then((r) => r.data) });
  const { data: offers = [], isLoading } = useQuery({ queryKey: ['offers'], queryFn: () => offersApi.getAll().then((r) => r.data) });

  const planMap = Object.fromEntries(plans.map((p) => [p.id, p.name]));

  const createMutation = useMutation({
    mutationFn: () => offersApi.create({
      name: form.name, planId: form.planId, bonusDays: Number(form.bonusDays),
      discountAmount: form.discountAmount ? Number(form.discountAmount) : undefined,
      description: form.description || undefined, validFrom: form.validFrom || undefined, validTo: form.validTo || undefined,
    }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['offers'] }); setShowAdd(false); },
  });

  const deactivateMutation = useMutation({
    mutationFn: (id: string) => offersApi.deactivate(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['offers'] }),
  });

  const inputCls = 'w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

  return (
    <div className="space-y-4 max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('offers.title')}</h1>
        <button onClick={() => setShowAdd(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg">
          + {t('offers.addOffer')}
        </button>
      </div>

      {isLoading ? <p className="text-sm text-gray-500">{t('common.loading')}</p> : (
        <div className="space-y-2">
          {(offers as Offer[]).map((o) => (
            <div key={o.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{o.name}</p>
                  <p className="text-sm text-gray-500">{planMap[o.planId] ?? o.planId}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {o.bonusDays > 0 && `+${o.bonusDays} days`}
                    {o.discountAmount && ` | -${o.discountAmount}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${o.isActive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-700'}`}>
                    {o.isActive ? t('offers.active') : t('offers.inactive')}
                  </span>
                  {o.isActive && (
                    <button onClick={() => deactivateMutation.mutate(o.id)}
                      className="text-xs text-red-600 dark:text-red-400 hover:underline">
                      {t('offers.deactivate')}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t('offers.addOffer')}</h2>
            <form onSubmit={(e) => { e.preventDefault(); createMutation.mutate(); }} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('offers.name')}</label>
                <input required value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('offers.plan')}</label>
                <select required value={form.planId} onChange={(e) => setForm(f => ({ ...f, planId: e.target.value }))} className={inputCls}>
                  <option value="">—</option>
                  {plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('offers.bonusDays')}</label>
                <input type="number" min="0" value={form.bonusDays} onChange={(e) => setForm(f => ({ ...f, bonusDays: Number(e.target.value) }))} className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('offers.discount')}</label>
                <input type="number" min="0" step="0.01" value={form.discountAmount} onChange={(e) => setForm(f => ({ ...f, discountAmount: e.target.value }))} className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('offers.validFrom')}</label>
                <input type="date" value={form.validFrom} onChange={(e) => setForm(f => ({ ...f, validFrom: e.target.value }))} className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('offers.validTo')}</label>
                <input type="date" value={form.validTo} onChange={(e) => setForm(f => ({ ...f, validTo: e.target.value }))} className={inputCls} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAdd(false)} className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm">{t('common.cancel')}</button>
                <button type="submit" disabled={createMutation.isPending} className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-2 rounded-lg text-sm font-medium">{createMutation.isPending ? t('common.loading') : t('offers.save')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
