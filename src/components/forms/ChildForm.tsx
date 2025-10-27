'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { createChild, updateChild } from '@/app/children/actions';
import type { Child } from '@/lib/supabase/server';

type ChildFormProps = {
  child?: Child;
  mode: 'create' | 'edit';
};

export function ChildForm({ child, mode }: ChildFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = mode === 'create' 
        ? await createChild(formData)
        : await updateChild(child!.id, formData);

      if (result.success) {
        router.push('/children');
        router.refresh();
      } else {
        setError(result.error || 'אירעה שגיאה');
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* פרופיל */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">פרופיל</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              שם פרטי <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="first_name"
              required
              defaultValue={child?.first_name}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              שם משפחה <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="last_name"
              required
              defaultValue={child?.last_name}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              מין <span className="text-red-500">*</span>
            </label>
            <select
              name="gender"
              required
              defaultValue={child?.gender}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">בחר...</option>
              <option value="זכר">זכר</option>
              <option value="נקבה">נקבה</option>
              <option value="אחר">אחר</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              טלפון
            </label>
            <input
              type="tel"
              name="phone"
              defaultValue={child?.phone || ''}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              כתובת מגורים
            </label>
            <input
              type="text"
              name="home_address"
              defaultValue={child?.home_address || ''}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* קשרים */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">קשרים</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              מוסד
            </label>
            <input
              type="text"
              name="institution"
              defaultValue={child?.advanced_json?.institution || ''}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="שם המוסד"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              מלווה
            </label>
            <input
              type="text"
              name="escort"
              defaultValue={child?.advanced_json?.escort || ''}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="שם המלווה"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              הורים
            </label>
            <textarea
              name="guardians"
              defaultValue={child?.advanced_json?.guardians || ''}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="שמות ההורים (מופרדים בפסיקים)"
            />
          </div>
        </div>
      </div>

      {/* שדות מתקדמים */}
      <div className="bg-white rounded-lg border border-gray-200">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full px-6 py-4 flex items-center justify-between text-right hover:bg-gray-50 transition-colors"
        >
          <span className="text-lg font-semibold text-gray-900">שדות מתקדמים</span>
          <svg
            className={`w-5 h-5 text-gray-500 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showAdvanced && (
          <div className="px-6 pb-6 space-y-4 border-t border-gray-200 pt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                שנת לידה
              </label>
              <input
                type="text"
                name="birth_year"
                defaultValue={child?.advanced_json?.birth_year || ''}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="למשל: 2015"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                מוגבלות / הערות רפואיות
              </label>
              <textarea
                name="disability_notes"
                defaultValue={child?.advanced_json?.disability_notes || ''}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                הערות רגישות
              </label>
              <textarea
                name="notes_sensitive"
                defaultValue={child?.notes_sensitive || ''}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="מידע רגיש שלא יוצג ברשימות"
              />
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-start">
        <button
          type="submit"
          disabled={isPending}
          className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium transition-colors"
        >
          {isPending ? 'שומר...' : mode === 'create' ? 'צור ילד' : 'שמור שינויים'}
        </button>

        <button
          type="button"
          onClick={() => router.push('/children')}
          disabled={isPending}
          className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:cursor-not-allowed font-medium transition-colors"
        >
          ביטול
        </button>
      </div>
    </form>
  );
}


