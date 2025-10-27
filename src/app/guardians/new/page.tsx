'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import FormShell from '@/components/forms/FormShell';
import { InputField, SelectField, TextareaField, PhoneListField } from '@/components/forms/FormFields';

const relationOptions = [
  { value: 'mother', label: 'אמא' },
  { value: 'father', label: 'אבא' },
  { value: 'grandmother', label: 'סבתא' },
  { value: 'grandfather', label: 'סבא' },
  { value: 'guardian', label: 'אפוטרופוס' },
  { value: 'other', label: 'אחר' }
];

export default function NewGuardianPage() {
  const router = useRouter();
  const [phones, setPhones] = useState(['']);

  const handleCancel = () => {
    router.push('/guardians');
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
      <SelectField
        id="relationType"
        label="סוג קשר"
        options={relationOptions}
        required
      />
      <div>
        <PhoneListField
          id="phones"
          label="טלפונים"
          phones={phones}
          onChange={setPhones}
        />
      </div>
      <div className="md:col-span-2">
        <InputField
          id="address"
          label="כתובת"
          placeholder="רחוב 123, עיר"
        />
      </div>
    </div>
  );

  const advancedFields = (
    <div className="space-y-4">
      <TextareaField
        id="notes"
        label="הערות"
        placeholder="הערות נוספות על ההורה"
        rows={3}
      />
    </div>
  );

  return (
    <>
      <Topbar title="הוסף הורה חדש" />
      
      <main className="flex-1 p-6 overflow-auto">
        <FormShell
          title="פרטי ההורה"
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
