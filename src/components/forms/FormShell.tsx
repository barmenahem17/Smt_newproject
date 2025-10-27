'use client';

import { useState } from 'react';

interface FormSection {
  id: string;
  title: string;
  children: React.ReactNode;
}

interface FormShellProps {
  title: string;
  sections: FormSection[];
  advancedSection?: {
    title: string;
    children: React.ReactNode;
  };
  onSave?: () => void;
  onCancel?: () => void;
  saveLabel?: string;
  cancelLabel?: string;
}

export default function FormShell({ 
  title, 
  sections, 
  advancedSection,
  onSave,
  onCancel,
  saveLabel = "שמור",
  cancelLabel = "בטל"
}: FormShellProps) {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const handleSave = () => {
    if (onSave) {
      onSave();
    } else {
      // Default demo behavior
      alert('מצב הדגמה – ללא שמירה');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Form header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-8">
        {/* Regular sections */}
        {sections.map((section) => (
          <div key={section.id} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{section.title}</h3>
            <div className="space-y-4">
              {section.children}
            </div>
          </div>
        ))}

        {/* Advanced section (collapsible) */}
        {advancedSection && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <button
              type="button"
              onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
              className="w-full px-6 py-4 text-right flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="text-lg font-semibold text-gray-900">{advancedSection.title}</span>
              <span className={`transform transition-transform ${isAdvancedOpen ? 'rotate-90' : ''}`}>
                ◀
              </span>
            </button>
            
            {isAdvancedOpen && (
              <div className="px-6 pb-6 border-t border-gray-200">
                <div className="space-y-4 pt-4">
                  {advancedSection.children}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Form actions */}
        <div className="flex gap-4 pt-6">
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 active:bg-blue-800 transition-colors"
          >
            {saveLabel}
          </button>
          
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 active:bg-gray-400 transition-colors"
          >
            {cancelLabel}
          </button>
        </div>
      </form>
    </div>
  );
}
