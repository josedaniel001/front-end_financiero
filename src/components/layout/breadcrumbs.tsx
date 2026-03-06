export function Breadcrumbs({ items }: { items: string[] }): JSX.Element {
  return <div className="breadcrumbs">{items.join(' / ')}</div>;
}
