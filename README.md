# noviapps

Plataforma web para la gestión integral de bodas y eventos, centrada en brindar trazabilidad, control financiero y colaboración entre la novia y el equipo organizador.

## Estructura inicial del repositorio
- `docs/`: Documentación de alto nivel del proyecto.
- `backend/`: Espacio reservado para los servicios PHP estilo web service.
- `frontend/`: SPA con Vue 3 + Vite + TypeScript.

## Frontend (SPA)
El directorio `frontend/` contiene la base del MVP con las herramientas acordadas (Vue 3, Vite, Tailwind CSS, Headless UI y Pinia).

### Requerimientos
- Node.js 18+
- pnpm, npm o yarn (ejemplos mostrados con npm)

### Comandos útiles
```bash
cd frontend
npm install        # instala dependencias
npm run dev        # levanta el entorno de desarrollo
npm run lint       # ejecuta ESLint
npm run test       # corre pruebas unitarias (Vitest)
npm run build      # compila la aplicación para producción
npm run type-check # valida tipos con vue-tsc
```

## Documentación disponible
- [docs/project-overview.md](docs/project-overview.md): Resumen ejecutivo del proyecto, arquitectura propuesta, módulos clave, plan de trabajo, presupuesto y equipo.
- [docs/frontend-roadmap.md](docs/frontend-roadmap.md): Checklist detallado de tareas para levantar el MVP frontend con Vue 3.
- [docs/backend-roadmap.md](docs/backend-roadmap.md): Checklist para construir el backend PHP con endpoints `get_*`/`set_*`.
- [docs/integrations-overview.md](docs/integrations-overview.md): Estado de las integraciones complementarias (email, WhatsApp, pasarela de pagos) y próximos pasos.
