import { asociadoStore } from '@/lib/mocks/db';
import { asociadoSchema } from '@/modules/asociados/schemas/asociado-schema';
import { serializeAsociado } from '@/server/serializers/asociado-serializer';
import { registerAudit } from '@/lib/audit/audit';

export const asociadosViewset = {
  list() {
    return asociadoStore.list().map(serializeAsociado);
  },
  create(rawPayload: unknown) {
    const payload = asociadoSchema.parse(rawPayload);
    const created = asociadoStore.create(payload);
    registerAudit('asociado_created', 'mock-user', created.id);
    return serializeAsociado(created);
  }
};
