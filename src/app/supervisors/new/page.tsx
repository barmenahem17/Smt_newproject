'use client';

import { useRouter } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import FormShell from '@/components/forms/FormShell';
import { InputField, SelectField, TextareaField } from '@/components/forms/FormFields';

const authorityOptions = [
  { value: 'tel-aviv-municipality', label: 'עיריית תל אביב' },
  { value: 'welfare', label: 'שירותי הרווחה' },
  { value: 'yuval-education', label: 'יובל חינוך' },
  { value: 'ministry-education', label: 'משרד החינוך' },
  { value: 'other', label: 'אחר' }
];

export default function NewSupervisorPage() {
  const router = useRouter();

  const handleCancel = () => {
    router.push('/supervisors');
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
        id="authority"
        label="גוף"
        options={authorityOptions}
        required
      />
      <InputField
        id="area"
        label="אזור"
        placeholder="אזור אחריות (צפון, דרום, וכו')"
      />
      <InputField
        id="phoneMobile"
        label="טלפון נייד"
        type="tel"
        placeholder="050-1234567"
      />
      <InputField
        id="phoneOffice"
        label="טלפון משרד"
        type="tel"
        placeholder="03-1234567"
      />
      <div className="md:col-span-2">
        <InputField
          id="email"
          label="כתובת אימייל"
          type="email"
          placeholder="name@example.com"
        />
      </div>
    </div>
  );

  const advancedFields = (
    <div className="space-y-4">
      <TextareaField
        id="notes"
        label="הערות"
        placeholder="הערות נוספות על המפקח"
        rows={3}
      />
    </div>
  );

  return (
    <>
      <Topbar title="הוסף מפקח חדש" />
      
      <main className="flex-1 p-6 overflow-auto">
        <FormShell
          title="פרטי המפקח"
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
