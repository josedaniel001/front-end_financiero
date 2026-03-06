export type EstadoAsociado = 'activo' | 'inactivo' | 'suspendido';

export interface Asociado {
  id: string;
  documento: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono: string;
  direccion: string;
  fechaIngreso: string;
  estado: EstadoAsociado;
  scoreRiesgo: number;
}

export interface AsociadoPayload {
  documento: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono: string;
  direccion: string;
  fechaIngreso: string;
  estado: EstadoAsociado;
  scoreRiesgo: number;
}
