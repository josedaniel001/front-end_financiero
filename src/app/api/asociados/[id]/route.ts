import { NextResponse } from 'next/server';
import { asociadoStore } from '@/lib/mocks/db';

export async function GET(_: Request, context: { params: { id: string } }): Promise<NextResponse> {
  const asociado = asociadoStore.get(context.params.id);
  if (!asociado) {
    return NextResponse.json({ message: 'No encontrado' }, { status: 404 });
  }

  return NextResponse.json(asociado);
}
