'use client';

import { useRouter } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import FormShell from '@/components/forms/FormShell';
import { InputField, SelectField, TextareaField } from '@/components/forms/FormFields';

const genderOptions = [
  { value: 'male', label: 'זכר' },
  { value: 'female', label: 'נקבה' },
  { value: 'other', label: 'אחר' }
];

export default function NewChildPage() {
  const router = useRouter();

  const handleCancel = () => {
    router.push('/children');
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
        id="gender"
        label="מין"
        options={genderOptions}
        required
      />
      <InputField
        id="phone"
        label="טלפון"
        type="tel"
        placeholder="050-1234567"
      />
      <div className="md:col-span-2">
        <InputField
          id="homeAddress"
          label="כתובת מגורים"
          placeholder="רחוב 123, עיר"
        />
      </div>
    </div>
  );

  const connectionsSection = (
    <div className="space-y-4">
      <InputField
        id="institution"
        label="מוסד"
        placeholder="שם המוסד החינוכי"
      />
      <InputField
        id="escort"
        label="מלווה"
        placeholder="שם המלווה"
      />
      <TextareaField
        id="guardians"
        label="הורים"
        placeholder="פרטי ההורים (שמות, טלפונים, קשר)"
        rows={3}
      />
    </div>
  );

  const advancedFields = (
    <div className="space-y-4">
      <InputField
        id="birthYear"
        label="שנת לידה"
        type="number"
        placeholder="2015"
      />
      <TextareaField
        id="disabilityNotes"
        label="מוגבלות/הערות רפואיות"
        placeholder="תיאור המוגבלות, צרכים מיוחדים, תרופות"
        rows={4}
      />
      <TextareaField
        id="sensitiveNotes"
        label="הערות רגישות"
        placeholder="מידע רגיש נוסף"
        rows={3}
      />
    </div>
  );

  return (
    <>
      <Topbar title="הוסף ילד חדש" />
      
      <main className="flex-1 p-6 overflow-auto">
        <FormShell
          title="פרטי הילד"
          sections={[
            {
              id: 'profile',
              title: 'פרופיל',
              children: profileSection
            },
            {
              id: 'connections',
              title: 'קשרים',
              children: connectionsSection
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
