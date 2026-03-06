import { NextResponse } from 'next/server';
import { demoSession } from '@/lib/mocks/seeds';

export async function POST(): Promise<NextResponse> {
  return NextResponse.json(demoSession);
}
