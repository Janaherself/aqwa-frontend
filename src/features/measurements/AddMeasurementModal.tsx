import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Measurement } from '../../shared/api/measurements';

type FormData = Omit<Measurement, 'id' | 'memberId' | 'bmi'>;

interface Props {
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  loading: boolean;
}

const fields: { key: keyof FormData; labelKey: string }[] = [
  { key: 'weight', labelKey: 'measurements.weight' },
  { key: 'height', labelKey: 'measurements.height' },
  { key: 'waist', labelKey: 'measurements.waist' },
  { key: 'hip', labelKey: 'measurements.hip' },
  { key: 'chest', labelKey: 'measurements.chest' },
  { key: 'neck', labelKey: 'measurements.neck' },
  { key: 'rightThigh', labelKey: 'measurements.rightThigh' },
  { key: 'leftThigh', labelKey: 'measurements.leftThigh' },
  { key: 'rightUpperArm', labelKey: 'measurements.rightUpperArm' },
  { key: 'leftUpperArm', labelKey: 'measurements.leftUpperArm' },
  { key: 'rightCalf', labelKey: 'measurements.rightCalf' },
  { key: 'leftCalf', labelKey: 'measurements.leftCalf' },
  { key: 'bodyFatPercentage', labelKey: 'measurements.bodyFatPercentage' },
];

export default function AddMeasurementModal({ onClose, onSubmit, loading }: Props) {
  const { t } = useTranslation();
  const [form, setForm] = useState<Partial<FormData>>({ recordedAt: new Date().toISOString().slice(0, 10) });

  const set = (key: keyof FormData, value: string) =>
    setForm((f) => ({ ...f, [key]: value ? Number(value) : undefined }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form as FormData);
  };

  const inputCls = 'w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t('measurements.addMeasurement')}</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('measurements.recordedAt')}</label>
            <input type="date" value={(form.recordedAt as string) ?? ''} onChange={(e) => setForm(f => ({ ...f, recordedAt: e.target.value }))}
              className={inputCls} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {fields.map(({ key, labelKey }) => (
              <div key={key}>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t(labelKey)}</label>
                <input type="number" step="0.1" min="0"
                  value={(form[key] as number | undefined) ?? ''}
                  onChange={(e) => set(key, e.target.value)}
                  className={inputCls} />
              </div>
            ))}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('measurements.notes')}</label>
            <textarea value={(form.notes as string) ?? ''} onChange={(e) => setForm(f => ({ ...f, notes: e.target.value || undefined }))}
              rows={2} className={inputCls} />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm">
              {t('common.cancel')}
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-2 rounded-lg text-sm font-medium">
              {loading ? t('common.loading') : t('measurements.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
