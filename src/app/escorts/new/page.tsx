'use client';

import { useRouter } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import FormShell from '@/components/forms/FormShell';
import { InputField, TextareaField } from '@/components/forms/FormFields';

export default function NewEscortPage() {
  const router = useRouter();

  const handleCancel = () => {
    router.push('/escorts');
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
    </div>
  );

  const advancedFields = (
    <div className="space-y-4">
      <TextareaField
        id="notes"
        label="הערות"
        placeholder="הערות נוספות על המלווה"
        rows={3}
      />
    </div>
  );

  return (
    <>
      <Topbar title="הוסף מלווה חדש" />
      
      <main className="flex-1 p-6 overflow-auto">
        <FormShell
          title="פרטי המלווה"
          sections={[
            {
              id: 'profile',
              title: 'פרופיל',
              children: profileSection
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
