# Arquitectura Técnica Inicial

## Principios
- Modularidad por dominio.
- Reutilización de componentes UI.
- Tipado estricto de contratos y payloads.
- Separación entre presentación, negocio y acceso a datos.

## Capas
1. `app/`: rutas y composición de pantallas.
2. `modules/`: lógica de negocio por módulo.
3. `components/`: piezas reutilizables desacopladas de dominio.
4. `server/`: serializers/viewsets/models simulando backend.
5. `lib/`: autenticación, logging, auditoría, mocks y cliente HTTP.

## Seguridad base
- Guardas por permisos en frontend.
- Validación de payload con Zod en frontend y backend.
- Manejo de errores en API routes.
