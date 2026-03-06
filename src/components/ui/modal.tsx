export function Modal({ title, open, onClose, children }: { title: string; open: boolean; onClose: () => void; children: React.ReactNode }): JSX.Element | null {
  if (!open) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="header">
          <strong>{title}</strong>
          <button className="btn" onClick={onClose}>x</button>
        </div>
        {children}
      </div>
    </div>
  );
}
