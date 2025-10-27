'use client';

import { useRouter } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import FormShell from '@/components/forms/FormShell';
import { InputField, SelectField, TextareaField } from '@/components/forms/FormFields';

const slotOptions = [
  { value: 'morning', label: 'בוקר' },
  { value: 'afternoon', label: 'צהריים' }
];

const statusOptions = [
  { value: 'planned', label: 'מתוכנן' },
  { value: 'completed', label: 'בוצע' },
  { value: 'cancelled', label: 'בוטל' }
];

export default function NewAssignmentPage() {
  const router = useRouter();

  const handleCancel = () => {
    router.push('/assignments');
  };

  const assignmentSection = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <InputField
        id="date"
        label="תאריך"
        type="date"
        required
      />
      <SelectField
        id="slot"
        label="חלון זמן"
        options={slotOptions}
        required
      />
      <InputField
        id="child"
        label="ילד"
        placeholder="שם הילד (זמנית שדה טקסט)"
      />
      <InputField
        id="driver"
        label="נהג"
        placeholder="שם הנהג"
      />
      <InputField
        id="pickupTime"
        label="שעת איסוף"
        type="time"
        placeholder="08:00"
      />
      <InputField
        id="dropoffTime"
        label="שעת הורדה"
        type="time"
        placeholder="15:00"
      />
    </div>
  );

  const routeSection = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <InputField
        id="pickupPoint"
        label="נקודת איסוף"
        placeholder="כתובת או שם המקום"
      />
      <InputField
        id="dropoffPoint"
        label="נקודת הורדה"
        placeholder="כתובת או שם המקום"
      />
      <SelectField
        id="status"
        label="סטטוס"
        options={statusOptions}
      />
      <div />
      <div className="md:col-span-2">
        <TextareaField
          id="notes"
          label="הערות"
          placeholder="הערות נוספות על השיבוץ"
          rows={3}
        />
      </div>
    </div>
  );

  return (
    <>
      <Topbar title="הוסף שיבוץ חדש" />
      
      <main className="flex-1 p-6 overflow-auto">
        <FormShell
          title="פרטי השיבוץ"
          sections={[
            {
              id: 'assignment',
              title: 'פרטי השיבוץ',
              children: assignmentSection
            },
            {
              id: 'route',
              title: 'מסלול ופרטים',
              children: routeSection
            }
          ]}
          onCancel={handleCancel}
        />
      </main>
    </>
  );
}
