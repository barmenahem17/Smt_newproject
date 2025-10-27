'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import FormShell from '@/components/forms/FormShell';
import { InputField, SelectField, TextareaField } from '@/components/forms/FormFields';

const typeOptions = [
  { value: 'school', label: 'בית ספר' },
  { value: 'kindergarten', label: 'גן ילדים' },
  { value: 'daycare', label: 'מעון' },
  { value: 'therapy', label: 'מרכז טיפולי' },
  { value: 'other', label: 'אחר' }
];

interface Contact {
  name: string;
  role: string;
  phone: string;
}

export default function NewInstitutionPage() {
  const router = useRouter();
  const [contacts, setContacts] = useState<Contact[]>([
    { name: '', role: '', phone: '' }
  ]);

  const handleCancel = () => {
    router.push('/institutions');
  };

  const addContact = () => {
    setContacts([...contacts, { name: '', role: '', phone: '' }]);
  };

  const removeContact = (index: number) => {
    setContacts(contacts.filter((_, i) => i !== index));
  };

  const updateContact = (index: number, field: keyof Contact, value: string) => {
    const newContacts = [...contacts];
    newContacts[index][field] = value;
    setContacts(newContacts);
  };

  const profileSection = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <InputField
        id="name"
        label="שם המוסד"
        required
        placeholder="הכנס שם המוסד"
      />
      <SelectField
        id="type"
        label="סוג"
        options={typeOptions}
        required
      />
      <InputField
        id="letterCode"
        label="אות/קוד"
        placeholder="א' או קוד זיהוי"
      />
      <InputField
        id="phone"
        label="טלפון"
        type="tel"
        placeholder="03-1234567"
      />
      <InputField
        id="subtype"
        label="תת־סוג"
        placeholder="פירוט נוסף על סוג המוסד"
      />
      <div className="md:col-span-2">
        <InputField
          id="address"
          label="כתובת"
          placeholder="רחוב 123, עיר"
        />
      </div>
    </div>
  );

  const contactsSection = (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-gray-900">אנשי קשר</h4>
        <button
          type="button"
          onClick={addContact}
          className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200 transition-colors"
        >
          + הוסף איש קשר
        </button>
      </div>
      
      <div className="space-y-3">
        {contacts.map((contact, index) => (
          <div key={index} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  שם איש קשר
                </label>
                <input
                  type="text"
                  value={contact.name}
                  onChange={(e) => updateContact(index, 'name', e.target.value)}
                  placeholder="שם מלא"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  תפקיד
                </label>
                <input
                  type="text"
                  value={contact.role}
                  onChange={(e) => updateContact(index, 'role', e.target.value)}
                  placeholder="מנהל, מזכירה, וכו'"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>
              
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    טלפון
                  </label>
                  <input
                    type="tel"
                    value={contact.phone}
                    onChange={(e) => updateContact(index, 'phone', e.target.value)}
                    placeholder="050-1234567"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => removeContact(index)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    הסר
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const advancedFields = (
    <div className="space-y-4">
      <TextareaField
        id="notes"
        label="הערות"
        placeholder="הערות נוספות על המוסד"
        rows={3}
      />
    </div>
  );

  return (
    <>
      <Topbar title="הוסף מוסד חדש" />
      
      <main className="flex-1 p-6 overflow-auto">
        <FormShell
          title="פרטי המוסד"
          sections={[
            {
              id: 'profile',
              title: 'פרופיל',
              children: profileSection
            },
            {
              id: 'contacts',
              title: 'אנשי קשר',
              children: contactsSection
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
