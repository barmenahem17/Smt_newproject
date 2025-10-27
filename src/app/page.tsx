import Topbar from "@/components/layout/Topbar";

export default function Home() {
  return (
    <>
      <Topbar title="דף הבית" />
      
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {/* Welcome section */}
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-blue-600 mb-4">
              ברוכים הבאים ל-SMT
            </h2>
            <p className="text-lg text-gray-700">
              מערכת פנימית לניהול הסעות לילדים עם צרכים מיוחדים
            </p>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow border">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">0</div>
                <div className="text-gray-600">ילדים רשומים</div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow border">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">0</div>
                <div className="text-gray-600">שיבוצים היום</div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow border">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">0</div>
                <div className="text-gray-600">מוסדות</div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow border">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">0</div>
                <div className="text-gray-600">מפקחים</div>
              </div>
            </div>
          </div>

          {/* Navigation cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow border hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-2xl">👶</span>
                <h3 className="text-lg font-semibold">ילדים</h3>
              </div>
              <p className="text-gray-600 mb-4">ניהול פרטי הילדים ומידע רגיש</p>
              <div className="text-sm text-blue-600">לחץ על "ילדים" בתפריט →</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-2xl">🚌</span>
                <h3 className="text-lg font-semibold">שיבוצים</h3>
              </div>
              <p className="text-gray-600 mb-4">צפייה ביומן שיבוצים יומי</p>
              <div className="text-sm text-blue-600">לחץ על "שיבוצים" בתפריט →</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-2xl">🏫</span>
                <h3 className="text-lg font-semibold">מוסדות</h3>
              </div>
              <p className="text-gray-600 mb-4">רשימת מוסדות חינוך ופרטיהם</p>
              <div className="text-sm text-blue-600">לחץ על "מוסדות" בתפריט →</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-2xl">👨‍👩‍👧‍👦</span>
                <h3 className="text-lg font-semibold">הורים</h3>
              </div>
              <p className="text-gray-600 mb-4">ניהול פרטי ההורים וקשרי חירום</p>
              <div className="text-sm text-blue-600">לחץ על "הורים" בתפריט →</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-2xl">🤝</span>
                <h3 className="text-lg font-semibold">מלווים</h3>
              </div>
              <p className="text-gray-600 mb-4">רשימת מלווים וילדים משויכים</p>
              <div className="text-sm text-blue-600">לחץ על "מלווים" בתפריט →</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-2xl">👮</span>
                <h3 className="text-lg font-semibold">מפקחים</h3>
              </div>
              <p className="text-gray-600 mb-4">רשימת מפקחי האזור ופרטי קשר</p>
              <div className="text-sm text-blue-600">לחץ על "מפקחים" בתפריט →</div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
