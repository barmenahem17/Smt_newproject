'use server';

import { supabase } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

type FormDataResult = {
  success: boolean;
  error?: string;
};

export async function createChild(formData: FormData): Promise<FormDataResult> {
  try {
    const first_name = formData.get('first_name') as string;
    const last_name = formData.get('last_name') as string;
    const gender = formData.get('gender') as string;
    const phone = formData.get('phone') as string;
    const home_address = formData.get('home_address') as string;
    
    // Advanced fields
    const birth_year = formData.get('birth_year') as string;
    const disability_notes = formData.get('disability_notes') as string;
    const notes_sensitive = formData.get('notes_sensitive') as string;
    const institution = formData.get('institution') as string;
    const escort = formData.get('escort') as string;
    const guardians = formData.get('guardians') as string;

    // Validation
    if (!first_name || !last_name || !gender) {
      return { success: false, error: 'שדות חובה חסרים: שם פרטי, שם משפחה, מין' };
    }

    if (!['זכר', 'נקבה', 'אחר'].includes(gender)) {
      return { success: false, error: 'מין לא תקין' };
    }

    // Build advanced_json
    const advanced_json: Record<string, string> = {};
    if (birth_year) advanced_json.birth_year = birth_year;
    if (disability_notes) advanced_json.disability_notes = disability_notes;
    if (institution) advanced_json.institution = institution;
    if (escort) advanced_json.escort = escort;
    if (guardians) advanced_json.guardians = guardians;

    const { error } = await supabase
      .from('children')
      .insert({
        first_name,
        last_name,
        gender,
        phone: phone || null,
        home_address: home_address || null,
        notes_sensitive: notes_sensitive || null,
        advanced_json,
      });

    if (error) {
      console.error('Supabase error:', error);
      return { success: false, error: `שגיאת שרת: ${error.message}` };
    }

    revalidatePath('/children');
    return { success: true };
  } catch (err) {
    console.error('Unexpected error:', err);
    return { success: false, error: 'אירעה שגיאה לא צפויה' };
  }
}

export async function updateChild(id: string, formData: FormData): Promise<FormDataResult> {
  try {
    const first_name = formData.get('first_name') as string;
    const last_name = formData.get('last_name') as string;
    const gender = formData.get('gender') as string;
    const phone = formData.get('phone') as string;
    const home_address = formData.get('home_address') as string;
    
    // Advanced fields
    const birth_year = formData.get('birth_year') as string;
    const disability_notes = formData.get('disability_notes') as string;
    const notes_sensitive = formData.get('notes_sensitive') as string;
    const institution = formData.get('institution') as string;
    const escort = formData.get('escort') as string;
    const guardians = formData.get('guardians') as string;

    // Validation
    if (!first_name || !last_name || !gender) {
      return { success: false, error: 'שדות חובה חסרים: שם פרטי, שם משפחה, מין' };
    }

    if (!['זכר', 'נקבה', 'אחר'].includes(gender)) {
      return { success: false, error: 'מין לא תקין' };
    }

    // Build advanced_json
    const advanced_json: Record<string, string> = {};
    if (birth_year) advanced_json.birth_year = birth_year;
    if (disability_notes) advanced_json.disability_notes = disability_notes;
    if (institution) advanced_json.institution = institution;
    if (escort) advanced_json.escort = escort;
    if (guardians) advanced_json.guardians = guardians;

    const { error } = await supabase
      .from('children')
      .update({
        first_name,
        last_name,
        gender,
        phone: phone || null,
        home_address: home_address || null,
        notes_sensitive: notes_sensitive || null,
        advanced_json,
      })
      .eq('id', id);

    if (error) {
      console.error('Supabase error:', error);
      return { success: false, error: `שגיאת שרת: ${error.message}` };
    }

    revalidatePath('/children');
    revalidatePath(`/children/${id}/edit`);
    return { success: true };
  } catch (err) {
    console.error('Unexpected error:', err);
    return { success: false, error: 'אירעה שגיאה לא צפויה' };
  }
}

export async function deleteChild(id: string): Promise<FormDataResult> {
  try {
    const { error } = await supabase
      .from('children')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase error:', error);
      return { success: false, error: `שגיאת מחיקה: ${error.message}` };
    }

    revalidatePath('/children');
    return { success: true };
  } catch (err) {
    console.error('Unexpected error:', err);
    return { success: false, error: 'אירעה שגיאה לא צפויה' };
  }
}


