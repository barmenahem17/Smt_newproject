'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const menuItems = [
  {
    title: 'דף הבית',
    href: '/',
    icon: '🏠'
  },
  {
    title: 'ילדים',
    href: '/children',
    icon: '👶'
  },
  {
    title: 'הורים',
    href: '/guardians',
    icon: '👨‍👩‍👧‍👦'
  },
  {
    title: 'מלווים',
    href: '/escorts',
    icon: '🤝'
  },
  {
    title: 'מוסדות',
    href: '/institutions',
    icon: '🏫'
  },
  {
    title: 'מפקחים',
    href: '/supervisors',
    icon: '👮'
  },
  {
    title: 'נהגים',
    href: '/drivers',
    icon: '🚗'
  },
  {
    title: 'שיבוצים',
    href: '/assignments',
    icon: '🚌'
  }
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Mobile overlay */}
      <div className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50 hidden" />
      
      {/* Sidebar */}
      <aside 
        className={`
          h-full bg-white border-l border-gray-200 shadow-sm
          transition-[width] duration-200 ease-in-out
          flex flex-col
          ${isCollapsed ? 'w-16' : 'w-64'}
        `}
      >
        {/* Header */}
        <div className={`
          flex items-center border-b border-gray-200
          ${isCollapsed ? 'justify-center h-16 px-2' : 'justify-between h-16 px-4'}
        `}>
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
                S
              </div>
              <h2 className="text-lg font-bold text-gray-900">SMT</h2>
            </div>
          )}
          {isCollapsed && (
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
              S
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
            aria-label={isCollapsed ? 'הרחב תפריט' : 'כווץ תפריט'}
            title={isCollapsed ? 'הרחב תפריט' : 'כווץ תפריט'}
          >
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {isCollapsed ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              )}
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className={`
          flex-1 overflow-y-auto overflow-x-hidden
          ${isCollapsed ? 'px-2 py-3' : 'px-3 py-3'}
          scrollbar-hide
        `}>
          <div className="space-y-1">
            {menuItems.map((item) => {
              const isActive = item.href === '/' 
                ? pathname === '/' 
                : pathname.startsWith(item.href);
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={isCollapsed ? item.title : undefined}
                  aria-label={item.title}
                  aria-current={isActive ? 'page' : undefined}
                  className={`
                    flex items-center rounded-lg transition-all
                    ${isCollapsed 
                      ? 'h-11 justify-center px-2' 
                      : 'h-10 gap-3 px-3'
                    }
                    ${isActive 
                      ? 'bg-gray-100 text-blue-700 border-r-2 border-blue-500' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <span className="text-xl flex-shrink-0 h-6 w-6 flex items-center justify-center">
                    {item.icon}
                  </span>
                  {!isCollapsed && (
                    <span className="font-medium text-sm truncate">
                      {item.title}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className={`
          border-t border-gray-200 py-3
          ${isCollapsed ? 'px-2' : 'px-4'}
        `}>
          <div className={`
            text-xs text-gray-500
            ${isCollapsed ? 'text-center' : 'text-right'}
          `}>
            {isCollapsed ? 'v1' : 'גירסה 1.0'}
          </div>
        </div>
      </aside>
    </>
  );
}
