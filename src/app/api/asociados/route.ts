import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { logError } from '@/lib/logging/logger';
import { asociadosViewset } from '@/server/viewsets/asociados-viewset';

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(asociadosViewset.list());
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = (await request.json()) as unknown;
    const created = asociadosViewset.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ message: 'Validación inválida', errors: error.issues }, { status: 400 });
    }
    logError('create_asociado_failed', { error });
    return NextResponse.json({ message: 'Error interno' }, { status: 500 });
  }
}
