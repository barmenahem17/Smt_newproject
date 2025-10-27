import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/server';

export async function GET() {
  let dbStatus = false;
  let dbError = null;

  try {
    const { count, error } = await supabase
      .from('children')
      .select('*', { count: 'exact', head: true });

    if (error) {
      dbError = error.message;
    } else {
      dbStatus = true;
    }
  } catch (err) {
    dbError = err instanceof Error ? err.message : 'Unknown error';
  }

  return NextResponse.json({
    ok: true,
    db: dbStatus,
    ...(dbError && { error: dbError }),
    timestamp: new Date().toISOString(),
    service: 'SMT API',
    version: '1.0.0',
    message: 'System is healthy'
  });
}
