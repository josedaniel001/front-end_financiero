'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Asociado } from '@/types/asociado';
import { listAsociados } from '../services/asociados-service';
import type { SearchFiltersState } from '@/components/ui/search-filters';

const defaultFilters: SearchFiltersState = { query: '', estado: '' };

export function useAsociados(): {
  asociados: Asociado[];
  loading: boolean;
  filters: SearchFiltersState;
  setFilters: (next: SearchFiltersState) => void;
  reload: () => Promise<void>;
} {
  const [asociados, setAsociados] = useState<Asociado[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(defaultFilters);

  const reload = async (): Promise<void> => {
    setLoading(true);
    const data = await listAsociados();
    setAsociados(data);
    setLoading(false);
  };

  useEffect(() => {
    void reload();
  }, []);

  const filtered = useMemo(() => {
    return asociados.filter((item) => {
      const hitsQuery = `${item.nombres} ${item.apellidos} ${item.documento} ${item.email}`
        .toLowerCase()
        .includes(filters.query.toLowerCase());
      const hitsStatus = !filters.estado || item.estado === filters.estado;
      return hitsQuery && hitsStatus;
    });
  }, [asociados, filters]);

  return { asociados: filtered, loading, filters, setFilters, reload };
}
