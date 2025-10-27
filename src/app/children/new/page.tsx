import Topbar from '@/components/layout/Topbar';
import { ChildForm } from '@/components/forms/ChildForm';

export default function NewChildPage() {
  return (
    <>
      <Topbar 
        title="הוסף ילד חדש" 
      />
      
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-4xl">
          <ChildForm mode="create" />
        </div>
      </main>
    </>
  );
}
