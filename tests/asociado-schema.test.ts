import { describe, expect, it } from 'vitest';
import { asociadoSchema } from '@/modules/asociados/schemas/asociado-schema';

describe('asociadoSchema', () => {
  it('acepta payload válido', () => {
    const result = asociadoSchema.safeParse({
      documento: '12345678',
      nombres: 'Ana',
      apellidos: 'López',
      email: 'ana@example.com',
      telefono: '3001234567',
      direccion: 'Calle 1',
      fechaIngreso: '2026-01-01',
      estado: 'activo',
      scoreRiesgo: 10
    });

    expect(result.success).toBe(true);
  });

  it('rechaza email inválido', () => {
    const result = asociadoSchema.safeParse({
      documento: '12345678',
      nombres: 'Ana',
      apellidos: 'López',
      email: 'correo-invalido',
      telefono: '3001234567',
      direccion: 'Calle 1',
      fechaIngreso: '2026-01-01',
      estado: 'activo',
      scoreRiesgo: 10
    });

    expect(result.success).toBe(false);
  });
});
