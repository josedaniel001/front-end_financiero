import type { Asociado, AsociadoPayload } from '@/types/asociado';
import { asociadosSeed } from './seeds';

const asociados = [...asociadosSeed];

export const asociadoStore = {
  list(): Asociado[] {
    return asociados;
  },
  get(id: string): Asociado | undefined {
    return asociados.find((a) => a.id === id);
  },
  create(payload: AsociadoPayload): Asociado {
    const newOne: Asociado = { id: `a-${String(asociados.length + 1).padStart(3, '0')}`, ...payload };
    asociados.push(newOne);
    return newOne;
  }
};
