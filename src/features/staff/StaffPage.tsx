import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import client from '../../shared/api/client';

interface Staff { id: string; username: string; phoneNumber: string; roleName: string; isActive: boolean; }
interface Role { id: string; name: string; permissions: number; }

export default function StaffPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ username: '', password: '', phoneNumber: '', roleId: '' });

  const { data: staff = [], isLoading } = useQuery({ queryKey: ['staff'], queryFn: () => client.get<Staff[]>('/staff').then((r) => r.data) });
  const { data: roles = [] } = useQuery({ queryKey: ['roles'], queryFn: () => client.get<Role[]>('/roles').then((r) => r.data) });

  const createMutation = useMutation({
    mutationFn: () => client.post('/staff', form),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['staff'] }); setShowAdd(false); setForm({ username: '', password: '', phoneNumber: '', roleId: '' }); },
  });

  const inputCls = 'w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

  return (
    <div className="space-y-4 max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('staff.title')}</h1>
        <button onClick={() => setShowAdd(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg">
          + {t('staff.addStaff')}
        </button>
      </div>

      {isLoading ? <p className="text-sm text-gray-500">{t('common.loading')}</p> : (
        <div className="space-y-2">
          {staff.map((s: Staff) => (
            <div key={s.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{s.username}</p>
                <p className="text-sm text-gray-500 ltr" dir="ltr">{s.phoneNumber} · {s.roleName}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full ${s.isActive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-700'}`}>
                {s.isActive ? t('staff.active') : t('staff.inactive')}
              </span>
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t('staff.addStaff')}</h2>
            <form onSubmit={(e) => { e.preventDefault(); createMutation.mutate(); }} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('staff.username')}</label>
                <input required value={form.username} onChange={(e) => setForm(f => ({ ...f, username: e.target.value }))} className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('staff.password')}</label>
                <input type="password" required value={form.password} onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))} className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('staff.phone')}</label>
                <input required value={form.phoneNumber} onChange={(e) => setForm(f => ({ ...f, phoneNumber: e.target.value }))} className={`${inputCls} ltr`} dir="ltr" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('staff.role')}</label>
                <select required value={form.roleId} onChange={(e) => setForm(f => ({ ...f, roleId: e.target.value }))} className={inputCls}>
                  <option value="">—</option>
                  {(roles as Role[]).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAdd(false)} className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm">{t('common.cancel')}</button>
                <button type="submit" disabled={createMutation.isPending} className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-2 rounded-lg text-sm font-medium">{createMutation.isPending ? t('common.loading') : t('staff.save')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
