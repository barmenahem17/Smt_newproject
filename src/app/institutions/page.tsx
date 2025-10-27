import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import TableShell from '@/components/tables/TableShell';

const columns = [
  { key: 'name', title: 'שם', width: '25%' },
  { key: 'type', title: 'סוג', width: '15%' },
  { key: 'letterCode', title: 'אות/קוד', width: '10%' },
  { key: 'phone', title: 'טלפון', width: '20%' },
  { key: 'subtype', title: 'תת־סוג', width: '20%' },
];

export default function InstitutionsPage() {
  return (
    <>
      <Topbar 
        title="מוסדות" 
        primaryAction={{
          label: "+ הוסף מוסד",
          disabled: true
        }}
      />
      
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">סה״כ: 0 מוסדות רשומים</p>
            </div>
            <Link
              href="/institutions/new"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              + הוסף מוסד
            </Link>
          </div>
        </div>

        <TableShell columns={columns} showSkeletonRows={3} />
      </main>
    </>
  );
}
