'use client';

import { DataTable, type Column } from '@/components/tables/data-table';
import type { Asociado } from '@/types/asociado';
import { toAsociadoRowVM, type AsociadoRowVM } from '../mappers/asociado-serializer';

const columns: Column<AsociadoRowVM>[] = [
  { key: 'nombreCompleto', title: 'Nombre completo' },
  { key: 'documento', title: 'Documento' },
  { key: 'email', title: 'Email' },
  { key: 'estado', title: 'Estado', render: (row) => <span className="badge">{row.estado}</span> },
  { key: 'scoreRiesgo', title: 'Riesgo' }
];

export function AsociadosTable({ asociados }: { asociados: Asociado[] }): JSX.Element {
  const rows = asociados.map(toAsociadoRowVM);
  return <DataTable rows={rows} columns={columns} />;
}
