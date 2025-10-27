import { notFound } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import { ChildForm } from '@/components/forms/ChildForm';
import { supabase } from '@/lib/supabase/server';

type PageProps = {
  params: {
    id: string;
  };
};

export default async function EditChildPage({ params }: PageProps) {
  const { data: child, error } = await supabase
    .from('children')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !child) {
    notFound();
  }

  return (
    <>
      <Topbar 
        title={`עריכת ${child.first_name} ${child.last_name}`}
      />
      
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-4xl">
          <ChildForm mode="edit" child={child} />
        </div>
      </main>
    </>
  );
}


