import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">ילד לא נמצא</h2>
        <p className="text-gray-600 mb-6">הילד שחיפשת אינו קיים במערכת</p>
        <Link
          href="/children"
          className="inline-block px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
        >
          חזור לרשימת ילדים
        </Link>
      </div>
    </div>
  );
}


