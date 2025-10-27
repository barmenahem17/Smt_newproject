'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { deleteChild } from './actions';
import type { Child } from '@/lib/supabase/server';

type ChildrenTableProps = {
  children: Child[];
};

export function ChildrenTable({ children }: ChildrenTableProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`האם למחוק את ${name}? פעולה זו לא ניתנת לביטול.`)) {
      return;
    }

    setDeletingId(id);
    startTransition(async () => {
      const result = await deleteChild(id);
      
      if (result.success) {
        router.refresh();
      } else {
        alert(result.error || 'שגיאה במחיקה');
      }
      
      setDeletingId(null);
    });
  };

  if (children.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <p className="text-gray-500 text-lg mb-4">אין ילדים רשומים במערכת</p>
        <p className="text-gray-400 text-sm">לחץ על "הוסף ילד" כדי להתחיל</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                שם פרטי
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                שם משפחה
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                מין
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                טלפון
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                כתובת
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                פעולות
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {children.map((child) => (
              <tr key={child.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {child.first_name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {child.last_name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {child.gender}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-mono">
                  {child.phone || '-'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {child.home_address || '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2">
                    <button
                      onClick={() => router.push(`/children/${child.id}/edit`)}
                      disabled={isPending && deletingId === child.id}
                      className="text-blue-600 hover:text-blue-800 font-medium disabled:opacity-50"
                    >
                      עריכה
                    </button>
                    <button
                      onClick={() => handleDelete(child.id, `${child.first_name} ${child.last_name}`)}
                      disabled={isPending && deletingId === child.id}
                      className="text-red-600 hover:text-red-800 font-medium disabled:opacity-50"
                    >
                      {deletingId === child.id ? 'מוחק...' : 'מחיקה'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


