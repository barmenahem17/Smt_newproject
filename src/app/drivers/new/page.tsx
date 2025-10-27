'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import FormShell from '@/components/forms/FormShell';
import { InputField, TextareaField } from '@/components/forms/FormFields';

export default function NewDriverPage() {
  const router = useRouter();
  const [isActive, setIsActive] = useState(true);

  const handleCancel = () => {
    router.push('/drivers');
  };

  const profileSection = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <InputField
        id="firstName"
        label="שם פרטי"
        required
        placeholder="הכנס שם פרטי"
      />
      <InputField
        id="lastName"
        label="שם משפחה"
        required
        placeholder="הכנס שם משפחה"
      />
      <InputField
        id="phone"
        label="טלפון"
        type="tel"
        required
        placeholder="050-1234567"
      />
      <InputField
        id="phoneSecondary"
        label="טלפון נוסף"
        type="tel"
        placeholder="03-1234567 (אופציונלי)"
      />
    </div>
  );

  const vehicleSection = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <InputField
        id="vehicleType"
        label="סוג רכב"
        placeholder="לדוגמה: יונדאי i10"
      />
      <InputField
        id="vehicleNumber"
        label="מס׳ רכב"
        placeholder="12-345-67"
      />
    </div>
  );

  const statusSection = (
    <div>
      <label className="flex items-center gap-3 cursor-pointer">
        <div className="relative">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
        </div>
        <span className="text-sm font-medium text-gray-900">
          {isActive ? 'פעיל' : 'לא פעיל'}
        </span>
      </label>
      <p className="text-sm text-gray-500 mt-2">
        נהגים לא פעילים לא יופיעו ברשימת השיבוצים
      </p>
    </div>
  );

  const advancedFields = (
    <div className="space-y-4">
      <InputField
        id="licenseExpiry"
        label="רישיון נהיגה בתוקף עד"
        type="date"
        placeholder="בחר תאריך"
      />
      <InputField
        id="preferredArea"
        label="אזור מועדף"
        placeholder="לדוגמה: צפון תל אביב, דרום העיר"
      />
      <TextareaField
        id="notes"
        label="הערות"
        placeholder="הערות נוספות על הנהג"
        rows={3}
      />
    </div>
  );

  return (
    <>
      <Topbar title="הוסף נהג חדש" />
      
      <main className="flex-1 p-6 overflow-auto">
        <FormShell
          title="פרטי הנהג"
          sections={[
            {
              id: 'profile',
              title: 'פרופיל',
              children: profileSection
            },
            {
              id: 'vehicle',
              title: 'רכב',
              children: vehicleSection
            },
            {
              id: 'status',
              title: 'סטטוס',
              children: statusSection
            }
          ]}
          advancedSection={{
            title: 'שדות מתקדמים',
            children: advancedFields
          }}
          onCancel={handleCancel}
        />
      </main>
    </>
  );
}
