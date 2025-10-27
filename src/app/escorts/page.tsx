import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import TableShell from '@/components/tables/TableShell';

const columns = [
  { key: 'firstName', title: 'שם פרטי', width: '20%' },
  { key: 'lastName', title: 'שם משפחה', width: '20%' },
  { key: 'phone', title: 'טלפון', width: '20%' },
  { key: 'assignedChildren', title: 'ילדים משויכים', width: '30%' },
];

export default function EscortsPage() {
  return (
    <>
      <Topbar 
        title="מלווים" 
        primaryAction={{
          label: "+ הוסף מלווה",
          disabled: true
        }}
      />
      
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">סה״כ: 0 מלווים רשומים</p>
            </div>
            <Link
              href="/escorts/new"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              + הוסף מלווה
            </Link>
          </div>
        </div>

        <TableShell columns={columns} showSkeletonRows={3} />
      </main>
    </>
  );
}
