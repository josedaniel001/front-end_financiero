# Sistema Web - Cooperativa Financiera

Plantilla base administrativa en **Next.js + TypeScript estricto** con arquitectura modular y el **Módulo 1: Registro de Asociados** implementado con datos mock.

## Arquitectura propuesta

```txt
src/
  app/                  # Rutas App Router (auth, dashboard, APIs)
  components/           # Componentes reutilizables (layout, ui, forms, tables)
  modules/
    asociados/          # Dominio del Módulo 1 (components, hooks, schemas, services, mappers)
  server/               # Capa backend mock (models, serializers, viewsets)
  lib/                  # utilidades transversales (auth, api client, logging, audit, mocks)
  hooks/                # hooks globales
  config/               # configuración de módulos y navegación
  types/                # tipos globales
```

## Funcionalidades base incluidas

- Login mock con sesión local.
- Layout administrativo con sidebar dinámico por permisos.
- Header, breadcrumbs y dashboard inicial.
- Guards por permisos.
- Tabla, modal, formulario y carga de archivos reutilizables.
- Filtros y búsqueda reutilizable.
- Notificaciones globales.
- API mock con validación Zod.
- Logs y auditoría básica en creación de asociados.

## Módulo 1 - Registro de Asociados

- Listado de asociados con filtros por texto y estado.
- Vista de creación de asociado.
- Validaciones frontend/backend con el mismo schema.
- Persistencia mock en memoria con seeds iniciales.

## Cómo ejecutar

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Levantar entorno local:
   ```bash
   npm run dev
   ```
3. Validar calidad:
   ```bash
   npm run typecheck
   npm run lint
   npm run test
   ```

## Checklist inicial para Módulo 2

- [ ] Conectar autenticación real (JWT + refresh tokens + rotación segura).
- [ ] Migrar mocks a backend persistente (DB + ORM + migrations).
- [ ] Agregar paginación/ordenamiento server-side a tablas.
- [ ] Implementar gestión documental real (almacenamiento cloud firmado).
- [ ] Añadir pruebas E2E (login, permisos, creación de asociado).
- [ ] Configurar pipeline CI/CD (lint, tests, build, security scan).
