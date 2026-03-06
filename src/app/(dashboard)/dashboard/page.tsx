import { Breadcrumbs } from '@/components/layout/breadcrumbs';

export default function DashboardPage(): JSX.Element {
  return (
    <section className="grid">
      <Breadcrumbs items={['Inicio', 'Dashboard']} />
      <h1>Panel principal</h1>
      <div className="grid grid-3">
        <article className="card"><h3>Asociados activos</h3><p>1,248</p></article>
        <article className="card"><h3>Cartera vigente</h3><p>$ 5.2B</p></article>
        <article className="card"><h3>Riesgo medio</h3><p>23%</p></article>
      </div>
    </section>
  );
}
