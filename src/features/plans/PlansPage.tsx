import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { plansApi, type Plan } from '../../shared/api/plans';

export default function PlansPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', durationMonths: 1, basePrice: 0 });

  const { data: plans = [], isLoading } = useQuery({
    queryKey: ['plans', false],
    queryFn: () => plansApi.getAll(false).then((r) => r.data),
  });

  const createMutation = useMutation({
    mutationFn: () => plansApi.create(form),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['plans'] }); setShowAdd(false); setForm({ name: '', durationMonths: 1, basePrice: 0 }); },
  });

  const inputCls = 'w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

  return (
    <div className="space-y-4 max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('plans.title')}</h1>
        <button onClick={() => setShowAdd(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg">
          + {t('plans.addPlan')}
        </button>
      </div>

      {isLoading ? <p className="text-sm text-gray-500">{t('common.loading')}</p> : (
        <div className="space-y-2">
          {plans.map((p: Plan) => (
            <div key={p.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{p.name}</p>
                <p className="text-sm text-gray-500">{p.durationMonths} {t('plans.months')} — {p.basePrice}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full ${p.isActive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-700'}`}>
                {p.isActive ? t('plans.active') : t('plans.inactive')}
              </span>
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t('plans.addPlan')}</h2>
            <form onSubmit={(e) => { e.preventDefault(); createMutation.mutate(); }} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('plans.name')}</label>
                <input required value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('plans.duration')}</label>
                <input type="number" min="1" max="24" required value={form.durationMonths} onChange={(e) => setForm(f => ({ ...f, durationMonths: Number(e.target.value) }))} className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('plans.price')}</label>
                <input type="number" min="0" step="0.01" required value={form.basePrice} onChange={(e) => setForm(f => ({ ...f, basePrice: Number(e.target.value) }))} className={inputCls} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAdd(false)} className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm">{t('common.cancel')}</button>
                <button type="submit" disabled={createMutation.isPending} className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-2 rounded-lg text-sm font-medium">{createMutation.isPending ? t('common.loading') : t('plans.save')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
