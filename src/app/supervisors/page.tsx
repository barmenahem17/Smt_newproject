import Link from 'next/link';
import Topbar from '@/components/layout/Topbar';
import TableShell from '@/components/tables/TableShell';

const columns = [
  { key: 'firstName', title: 'שם פרטי', width: '15%' },
  { key: 'lastName', title: 'שם משפחה', width: '15%' },
  { key: 'authority', title: 'גוף', width: '20%' },
  { key: 'mobilPhone', title: 'נייד', width: '20%' },
  { key: 'email', title: 'אימייל', width: '20%' },
];

export default function SupervisorsPage() {
  return (
    <>
      <Topbar 
        title="מפקחים" 
        primaryAction={{
          label: "+ הוסף מפקח",
          disabled: true
        }}
      />
      
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">סה״כ: 0 מפקחים רשומים</p>
            </div>
            <Link
              href="/supervisors/new"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              + הוסף מפקח
            </Link>
          </div>
        </div>

        <TableShell columns={columns} showSkeletonRows={3} />
      </main>
    </>
  );
}
