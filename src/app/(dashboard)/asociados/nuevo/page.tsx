'use client';

import { useState } from 'react';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Modal } from '@/components/ui/modal';
import { FileUpload } from '@/components/ui/file-upload';
import { AsociadoForm } from '@/modules/asociados/components/asociado-form';

export default function NuevoAsociadoPage(): JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <section className="grid">
      <Breadcrumbs items={['Inicio', 'Módulo 1', 'Asociados', 'Nuevo']} />
      <h1>Nuevo asociado</h1>
      <AsociadoForm />
      <FileUpload onSelected={() => setOpen(true)} />
      <Modal title="Carga de documentos" open={open} onClose={() => setOpen(false)}>
        Documento cargado correctamente. Puedes continuar con el proceso de validación.
      </Modal>
    </section>
  );
}
