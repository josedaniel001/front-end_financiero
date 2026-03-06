'use client';

import { useState } from 'react';
import { FormField } from '@/components/forms/form-field';
import { asociadoSchema, type AsociadoFormInput } from '@/modules/asociados/schemas/asociado-schema';
import { createAsociado } from '@/modules/asociados/services/asociados-service';
import { useNotification } from '@/components/ui/notification-context';

const initialState: AsociadoFormInput = {
  documento: '',
  nombres: '',
  apellidos: '',
  email: '',
  telefono: '',
  direccion: '',
  fechaIngreso: new Date().toISOString().slice(0, 10),
  estado: 'activo',
  scoreRiesgo: 0
};

export function AsociadoForm(): JSX.Element {
  const [form, setForm] = useState<AsociadoFormInput>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { push } = useNotification();

  const onChange = (name: string, value: string): void => {
    setForm((prev) => ({ ...prev, [name]: name === 'scoreRiesgo' ? Number(value) : value }));
  };

  const onSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();
    const parsed = asociadoSchema.safeParse(form);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        fieldErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    try {
      await createAsociado(parsed.data);
      push('Asociado registrado correctamente', 'success');
      setForm(initialState);
    } catch {
      push('No fue posible registrar el asociado', 'error');
    }
  };

  return (
    <form className="card grid" onSubmit={onSubmit}>
      <div className="grid grid-3">
        <FormField label="Documento" name="documento" value={form.documento} onChange={onChange} error={errors.documento} />
        <FormField label="Nombres" name="nombres" value={form.nombres} onChange={onChange} error={errors.nombres} />
        <FormField label="Apellidos" name="apellidos" value={form.apellidos} onChange={onChange} error={errors.apellidos} />
        <FormField label="Email" name="email" type="email" value={form.email} onChange={onChange} error={errors.email} />
        <FormField label="Teléfono" name="telefono" value={form.telefono} onChange={onChange} error={errors.telefono} />
        <FormField label="Dirección" name="direccion" value={form.direccion} onChange={onChange} error={errors.direccion} />
        <FormField label="Fecha de ingreso" name="fechaIngreso" type="date" value={form.fechaIngreso} onChange={onChange} error={errors.fechaIngreso} />
        <FormField label="Score de riesgo" name="scoreRiesgo" type="number" value={form.scoreRiesgo} onChange={onChange} error={errors.scoreRiesgo} />
      </div>
      <label>
        Estado
        <select className="select" value={form.estado} onChange={(event) => onChange('estado', event.target.value)}>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
          <option value="suspendido">Suspendido</option>
        </select>
      </label>
      <button className="btn btn-primary" type="submit">
        Registrar asociado
      </button>
    </form>
  );
}
