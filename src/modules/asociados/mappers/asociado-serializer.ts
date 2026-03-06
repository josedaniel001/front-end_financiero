import type { Asociado } from '@/types/asociado';

export interface AsociadoRowVM {
  id: string;
  nombreCompleto: string;
  documento: string;
  email: string;
  estado: string;
  scoreRiesgo: string;
}

export function toAsociadoRowVM(asociado: Asociado): AsociadoRowVM {
  return {
    id: asociado.id,
    nombreCompleto: `${asociado.nombres} ${asociado.apellidos}`,
    documento: asociado.documento,
    email: asociado.email,
    estado: asociado.estado,
    scoreRiesgo: `${asociado.scoreRiesgo}%`
  };
}
