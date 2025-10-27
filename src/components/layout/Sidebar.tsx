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
      <div className={`h-full bg-white border-l border-gray-200 shadow-lg transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}>
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {!isCollapsed && (
              <h2 className="text-xl font-bold text-blue-600">SMT</h2>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isCollapsed ? '◀' : '▶'}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = item.href === '/' 
              ? pathname === '/' 
              : pathname.startsWith(item.href);
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {!isCollapsed && (
                  <span className="font-medium">{item.title}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-4 right-4 left-4">
          <div className={`text-sm text-gray-500 ${isCollapsed ? 'text-center' : ''}`}>
            {isCollapsed ? 'v1.0' : 'גירסה 1.0'}
          </div>
        </div>
      </div>
    </>
  );
}
