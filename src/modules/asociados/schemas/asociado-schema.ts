import { z } from 'zod';

export const asociadoSchema = z.object({
  documento: z.string().min(6, 'Documento inválido').max(20),
  nombres: z.string().min(2),
  apellidos: z.string().min(2),
  email: z.string().email(),
  telefono: z.string().min(7),
  direccion: z.string().min(4),
  fechaIngreso: z.string().min(10),
  estado: z.enum(['activo', 'inactivo', 'suspendido']),
  scoreRiesgo: z.coerce.number().min(0).max(100)
});

export type AsociadoFormInput = z.infer<typeof asociadoSchema>;
