import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import TableShell from '@/components/tables/TableShell';

const columns = [
  { key: 'date', title: 'תאריך', width: '12%' },
  { key: 'slot', title: 'חלון', width: '10%' },
  { key: 'child', title: 'ילד', width: '18%' },
  { key: 'driver', title: 'נהג', width: '15%' },
  { key: 'route', title: 'איסוף→הורדה', width: '25%' },
  { key: 'status', title: 'סטטוס', width: '10%' },
];

export default function AssignmentsPage() {
  return (
    <>
      <Topbar 
        title="שיבוצים" 
        primaryAction={{
          label: "+ הוסף שיבוץ",
          disabled: true
        }}
      />
      
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <p className="text-gray-600">סה״כ: 0 שיבוצים</p>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  היום
                </button>
                <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                  מחר
                </button>
              </div>
            </div>
            <Link
              href="/assignments/new"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              + הוסף שיבוץ
            </Link>
          </div>
        </div>

        <TableShell columns={columns} showSkeletonRows={3} />
      </main>
    </>
  );
}
