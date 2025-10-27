import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Child = {
  id: string;
  first_name: string;
  last_name: string;
  gender: 'זכר' | 'נקבה' | 'אחר';
  phone?: string | null;
  home_address?: string | null;
  notes_sensitive?: string | null;
  advanced_json: {
    birth_year?: string;
    disability_notes?: string;
    institution?: string;
    escort?: string;
    guardians?: string;
  };
  created_at: string;
  updated_at: string;
};


