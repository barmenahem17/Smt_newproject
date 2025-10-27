import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import TableShell from '@/components/tables/TableShell';

const columns = [
  { key: 'firstName', title: 'שם פרטי', width: '20%' },
  { key: 'lastName', title: 'שם משפחה', width: '20%' },
  { key: 'relationType', title: 'סוג קשר', width: '15%' },
  { key: 'phones', title: 'טלפונים', width: '35%' },
];

export default function GuardiansPage() {
  return (
    <>
      <Topbar 
        title="הורים" 
        primaryAction={{
          label: "+ הוסף הורה",
          disabled: true
        }}
      />
      
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">סה״כ: 0 הורים רשומים</p>
            </div>
            <Link
              href="/guardians/new"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              + הוסף הורה
            </Link>
          </div>
        </div>

        <TableShell columns={columns} showSkeletonRows={3} />
      </main>
    </>
  );
}
