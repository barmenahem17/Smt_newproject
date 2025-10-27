import Link from 'next/link';
import Topbar from "@/components/layout/Topbar";

export default function Home() {
  return (
    <>
      <Topbar title="דף הבית" />
      
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-5xl mx-auto">
          {/* Welcome section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              ברוכים הבאים ל-SMT
            </h2>
            <p className="text-base text-gray-600">
              מערכת פנימית לניהול הסעות לילדים עם צרכים מיוחדים
            </p>
          </div>

          {/* Metrics row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-5 rounded-lg border border-gray-200">
              <div className="text-3xl font-bold text-blue-600 mb-1">0</div>
              <div className="text-sm text-gray-600">ילדים רשומים</div>
            </div>
            <div className="bg-white p-5 rounded-lg border border-gray-200">
              <div className="text-3xl font-bold text-green-600 mb-1">0</div>
              <div className="text-sm text-gray-600">שיבוצים היום</div>
            </div>
            <div className="bg-white p-5 rounded-lg border border-gray-200">
              <div className="text-3xl font-bold text-orange-600 mb-1">0</div>
              <div className="text-sm text-gray-600">מוסדות</div>
            </div>
            <div className="bg-white p-5 rounded-lg border border-gray-200">
              <div className="text-3xl font-bold text-purple-600 mb-1">0</div>
              <div className="text-sm text-gray-600">מפקחים</div>
            </div>
          </div>

          {/* Quick links section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              קישורים מהירים
            </h3>
            <nav className="space-y-2">
              <Link 
                href="/children" 
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <span className="text-gray-700 group-hover:text-blue-600">לילדים</span>
                <svg 
                  className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <Link 
                href="/assignments" 
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <span className="text-gray-700 group-hover:text-blue-600">לשיבוצים</span>
                <svg 
                  className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <Link 
                href="/institutions" 
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <span className="text-gray-700 group-hover:text-blue-600">למוסדות</span>
                <svg 
                  className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
            </nav>
          </div>
        </div>
      </main>
    </>
  );
}
