interface Column {
  key: string;
  title: string;
  width?: string;
}

interface TableShellProps {
  columns: Column[];
  showSkeletonRows?: number;
  children?: React.ReactNode;
}

export default function TableShell({ columns, showSkeletonRows = 3, children }: TableShellProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          {/* Header */}
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                  style={column.width ? { width: column.width } : undefined}
                >
                  {column.title}
                </th>
              ))}
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-20">
                פעולות
              </th>
            </tr>
          </thead>
          
          {/* Body */}
          <tbody className="bg-white divide-y divide-gray-200">
            {children}
            
            {/* Skeleton rows when no data */}
            {!children && Array.from({ length: showSkeletonRows }).map((_, index) => (
              <tr key={`skeleton-${index}`} className="hover:bg-gray-50">
                {columns.map((column) => (
                  <td key={`${column.key}-${index}`} className="px-6 py-4 whitespace-nowrap">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </td>
                ))}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex gap-2">
                    <div className="h-6 w-12 bg-gray-200 rounded animate-pulse" />
                    <div className="h-6 w-12 bg-gray-200 rounded animate-pulse" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Empty state when no skeleton */}
      {!children && showSkeletonRows === 0 && (
        <div className="px-6 py-12 text-center">
          <div className="text-gray-500 text-lg">אין פריטים להצגה</div>
          <div className="text-gray-400 text-sm mt-2">לחץ על כפתור "הוסף" כדי להתחיל</div>
        </div>
      )}
    </div>
  );
}
