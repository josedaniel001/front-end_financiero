'use client';

import { useState } from 'react';

export function FileUpload({ onSelected }: { onSelected: (fileName: string) => void }): JSX.Element {
  const [name, setName] = useState('');

  return (
    <div className="card">
      <input
        type="file"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) {
            setName(file.name);
            onSelected(file.name);
          }
        }}
      />
      {name ? <div>Archivo seleccionado: {name}</div> : null}
    </div>
  );
}
