import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import TableShell from '@/components/tables/TableShell';

const columns = [
  { key: 'firstName', title: 'שם פרטי', width: '15%' },
  { key: 'lastName', title: 'שם משפחה', width: '15%' },
  { key: 'gender', title: 'מין', width: '10%' },
  { key: 'phone', title: 'טלפון', width: '15%' },
  { key: 'address', title: 'כתובת', width: '35%' },
];

export default function ChildrenPage() {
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
              <p className="text-gray-600">סה״כ: 0 ילדים רשומים</p>
            </div>
            <Link
              href="/children/new"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              + הוסף ילד
            </Link>
          </div>
        </div>

        <TableShell columns={columns} showSkeletonRows={3} />
      </main>
    </>
  );
}
