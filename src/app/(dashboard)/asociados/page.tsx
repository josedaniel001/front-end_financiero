'use client';

import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { PermissionGuard } from '@/components/shared/permission-guard';
import { SearchFilters } from '@/components/ui/search-filters';
import { useAsociados } from '@/modules/asociados/hooks/use-asociados';
import { AsociadosTable } from '@/modules/asociados/components/asociados-table';

export default function AsociadosPage(): JSX.Element {
  const { asociados, loading, filters, setFilters } = useAsociados();

  return (
    <PermissionGuard permission="asociados:view">
      <section className="grid">
        <Breadcrumbs items={['Inicio', 'Módulo 1', 'Asociados']} />
        <div className="header">
          <h1>Registro de asociados</h1>
          <Link className="btn btn-primary" href="/asociados/nuevo">Nuevo asociado</Link>
        </div>
        <SearchFilters value={filters} onChange={setFilters} />
        {loading ? <div className="card">Cargando...</div> : <AsociadosTable asociados={asociados} />}
      </section>
    </PermissionGuard>
  );
}
