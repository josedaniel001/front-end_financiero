import { apiFetch } from '@/lib/api/client';
import type { Asociado, AsociadoPayload } from '@/types/asociado';

export function listAsociados(): Promise<Asociado[]> {
  return apiFetch<Asociado[]>('/api/asociados');
}

export function createAsociado(payload: AsociadoPayload): Promise<Asociado> {
  return apiFetch<Asociado>('/api/asociados', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}
