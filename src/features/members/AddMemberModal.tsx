import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { CreateMemberDto } from '../../shared/api/members';

interface Props {
  onClose: () => void;
  onSubmit: (data: CreateMemberDto) => void;
  loading: boolean;
  error?: string;
}

export default function AddMemberModal({ onClose, onSubmit, loading, error }: Props) {
  const { t } = useTranslation();
  const [form, setForm] = useState<CreateMemberDto>({
    phoneNumber: '',
    firstName: '',
    lastName: '',
  });

  const set = (key: keyof CreateMemberDto, value: string | number | undefined) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 w-full max-w-md mx-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t('members.addNew')}</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Field label={t('members.firstName')}>
            <input required value={form.firstName} onChange={(e) => set('firstName', e.target.value)}
              className={inputCls} />
          </Field>
          <Field label={t('members.lastName')}>
            <input required value={form.lastName} onChange={(e) => set('lastName', e.target.value)}
              className={inputCls} />
          </Field>
          <Field label={t('members.phone')}>
            <input required value={form.phoneNumber} onChange={(e) => set('phoneNumber', e.target.value)}
              className={`${inputCls} ltr`} dir="ltr" />
          </Field>
          <Field label={t('members.gender')}>
            <select value={form.gender ?? ''} onChange={(e) => set('gender', e.target.value ? Number(e.target.value) : undefined)}
              className={inputCls}>
              <option value="">—</option>
              <option value="0">{t('members.male')}</option>
              <option value="1">{t('members.female')}</option>
              <option value="2">{t('members.other')}</option>
            </select>
          </Field>
          <Field label={t('members.dateOfBirth')}>
            <input type="date" value={form.dateOfBirth ?? ''} onChange={(e) => set('dateOfBirth', e.target.value || undefined)}
              className={inputCls} />
          </Field>
          <Field label={t('members.notes')}>
            <textarea value={form.notes ?? ''} onChange={(e) => set('notes', e.target.value || undefined)}
              rows={2} className={inputCls} />
          </Field>

          {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800">
              {t('common.cancel')}
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-2 rounded-lg text-sm font-medium">
              {loading ? t('common.loading') : t('members.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputCls = 'w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{label}</label>
      {children}
    </div>
  );
}
