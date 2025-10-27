'use client';

interface TopbarProps {
  title: string;
  primaryAction?: {
    label: string;
    onClick?: () => void;
    disabled?: boolean;
  };
}

export default function Topbar({ title, primaryAction }: TopbarProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Page Title */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        </div>

        {/* Primary Action */}
        {primaryAction && (
          <button
            onClick={primaryAction.onClick}
            disabled={primaryAction.disabled}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              primaryAction.disabled
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800'
            }`}
          >
            {primaryAction.label}
          </button>
        )}
      </div>
    </div>
  );
}
