'use client';

export interface SearchFiltersState {
  query: string;
  estado: string;
}

export function SearchFilters({ value, onChange }: { value: SearchFiltersState; onChange: (next: SearchFiltersState) => void }): JSX.Element {
  return (
    <div className="card grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
      <input
        className="input"
        placeholder="Buscar por nombre, documento o email"
        value={value.query}
        onChange={(event) => onChange({ ...value, query: event.target.value })}
      />
      <select className="select" value={value.estado} onChange={(event) => onChange({ ...value, estado: event.target.value })}>
        <option value="">Todos los estados</option>
        <option value="activo">Activo</option>
        <option value="inactivo">Inactivo</option>
        <option value="suspendido">Suspendido</option>
      </select>
    </div>
  );
}
