import type { AsociadoModel } from '@/server/models/asociado-model';

export interface AsociadoResponseDTO {
  id: string;
  documento: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono: string;
  direccion: string;
  fechaIngreso: string;
  estado: string;
  scoreRiesgo: number;
}

export function serializeAsociado(model: AsociadoModel): AsociadoResponseDTO {
  return { ...model };
}
