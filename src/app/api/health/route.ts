import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'SMT API',
    version: '1.0.0',
    message: 'System is healthy'
  });
}
