import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import { supabase } from '@/lib/supabase/server';
import { ChildrenTable } from './ChildrenTable';

export const revalidate = 0; // Always fetch fresh data

export default async function ChildrenPage() {
  const { data: children, error } = await supabase
    .from('children')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching children:', error);
  }

  const childrenList = children || [];

  return (
    <>
      <Topbar 
        title="ילדים" 
        primaryAction={{
          label: "+ הוסף ילד",
          disabled: true
        }}
      />
      
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">
                סה״כ: {childrenList.length} {childrenList.length === 1 ? 'ילד' : 'ילדים'} רשומים
              </p>
            </div>
            <Link
              href="/children/new"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              + הוסף ילד
            </Link>
          </div>
        </div>

        {error ? (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
            שגיאה בטעינת נתונים: {error.message}
          </div>
        ) : (
          <ChildrenTable children={childrenList} />
        )}
      </main>
    </>
  );
}
