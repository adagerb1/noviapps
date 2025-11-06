# Roadmap de Desarrollo Frontend (SPA Vue 3)

Este documento describe los entregables necesarios para implementar el MVP de la plataforma web de gestión de bodas, siguiendo la arquitectura SPA con Vue 3, Vite, Tailwind CSS y Headless UI.

## 1. Fundamentos del Proyecto
- [x] Inicializar `frontend/` con Vite + Vue 3 + TypeScript.
- [x] Configurar Tailwind CSS, Headless UI y Radix Icons (o Heroicons) para iconografía.
- [x] Definir estructura de carpetas estándar:
  - `src/app/` (configuración global: `main.ts`, `App.vue`, layouts, rutas).
  - `src/components/` (componentes atómicos reutilizables).
  - `src/composables/` (composables de Composition API).
  - `src/features/` (módulos funcionales por dominio).
  - `src/services/` (clientes API, auth, archivos, notificaciones).
  - `src/stores/` (Pinia stores).
  - `src/styles/` (Tailwind config extendido, estilos globales).
  - `src/utils/` (helpers: formateo de fechas, moneda, validaciones).
- [x] Configurar ESLint + Prettier con reglas acordes (Vue, TypeScript, Tailwind).
- [x] Integrar testing básico con Vitest + Vue Test Utils + Testing Library.
- [x] Configurar CI local (scripts `lint`, `test`, `type-check`, `build`).

## 2. Base Aplicativa Compartida
### 2.1 Ruteo y Layouts
- [x] Crear `AppShell` con estructura responsive (sidebar + header).
- [x] Implementar `AuthLayout` (login/recuperación) y `PortalNoviaLayout` (foco en timeline/sugerencias).
- [x] Configurar rutas protegidas (`beforeEach`) con verificación `auth/get_auth_me`.
- [x] Definir metadatos de rutas (roles permitidos, breadcrumbs).

- [x] Pinia stores:
  - `authStore`: token, usuario, roles, refresco de sesión.
  - `eventStore`: evento activo, permisos, datos básicos.
  - `uiStore`: tema (light/dark), loading global, toasts.
- [x] Persistencia segura (localStorage + expiración, o IndexedDB si se requiere).
- [x] Mecanismo de refresco y logout centralizado.

### 2.3 Cliente API y Manejo de Datos
- [x] Wrapper `apiClient` (Axios) con interceptores, manejo de errores, retries.
- [x] Tipado de respuestas según contratos `get_*`/`set_*`.
- [x] Utilidades de paginación, filtros y ordenamiento reutilizables.
- [x] Servicio de subida/descarga de archivos (`get_adjuntos`, `set_adjunto`).

### 2.4 UI y Accesibilidad
- [x] Componentes básicos: botones, inputs, selects, modales, tablas, avatares, badges, alerts, tabs.
- [x] Sistema de formularios: integración VeeValidate + Yup para validaciones.
- [x] Sistema de toasts/notificaciones (Headless UI `Dialog`/`Transition`).
- [x] Soporte dark mode y accesibilidad (focus states, ARIA labels).

### 2.5 Utilidades
- [x] Helpers para formateo (fechas, horas, moneda COP).
- [x] Pipes/composables: `usePagination`, `useSearch`, `useDebounce`, `useDownload`.
- [x] Módulo de i18n (es/en) con Vue I18n (opcional para MVP, pero recomendado).

## 3. Módulos Funcionales
Cada módulo se implementará como un paquete dentro de `src/features/<modulo>` con subcarpetas `components/`, `pages/`, `stores/`, `services/`.

### 3.1 Autenticación y Gestión de Usuario
- [x] Página `LoginPage.vue` (`/login`) y lógica de `set_auth_login`.
- [x] Flujo `ForgotPassword` (placeholder si backend no disponible).
- [x] Página `PerfilUsuario` con edición básica (avatar, contraseña opcional).
- [x] Gestión de usuarios (Admin): listado, creación, roles.

### 3.2 Dashboard General
- [x] Página `DashboardOverview` con tarjetas de estado del evento, próximos hitos y pendientes.
- [x] Widgets de KPIs: presupuesto ejecutado, pagos pendientes, tareas próximas.
- [x] Sección timeline global (últimas interacciones, actas, respuestas).

### 3.3 Interacciones / Tickets
- [x] Página `InteraccionesList` con filtros (estado, responsable, tipo, rango fechas).
- [x] Modal/Drawer `InteraccionDetail` con timeline y acciones rápidas.
- [x] Formulario `NuevaInteraccion` (empleadas) y `SugerenciaNovia` (portal).
- [x] Estado y asignación (`set_interaccion_estado`).
- [x] Notificaciones visuales (badges, contadores).

### 3.4 Actas de Reunión
- [x] Página `ActasList` con búsqueda y filtrado.
- [x] `ActaDetail` con tabs: resumen, acuerdos, tareas, adjuntos.
- [x] Formulario `CrearActa` con soporte para asistentes, temas, acuerdos, tareas.
- [x] Botón/acción `Descargar PDF` (`get_acta_pdf`).

### 3.5 Respuestas y Timeline Consolidado
- [x] `TimelinePage` con eventos unificados (actas, respuestas, interacciones).
- [x] Componentes `TimelineEvent` por tipo de recurso.
- [x] Formulario `ResponderActa` enlazado a `set_respuesta`.
- [x] Comentarios internos/visibles según rol.

### 3.6 Gestión Financiera (Presupuesto y Pagos)
- [x] `PresupuestoList` (tabla rubros, proveedor, estado, totales).
- [x] `EditarRubroModal` (crear/editar rubro con proveedor y costos).
- [x] `RegistrarAbonoForm` (pagos y adjuntos de soporte).
- [x] KPIs de saldos, totales y gráficas (radial/barra).
- [x] Exportación a Excel (enlace a backend `get_presupuesto` con query `format=xlsx`).
- [x] Balance final PDF (`get_balance`).

### 3.7 Proveedores y Comisiones
- [x] `ProveedoresList` con filtros por categoría/tipo comisión.
- [x] `ProveedorDetail` con resumen de comisiones, contacto y notas.
- [x] Formularios `CrearProveedor`, `ConfigurarComision`.
- [x] Visualización de utilidad (totales pagados vs comisiones).

### 3.8 Portal Novia
- [x] Layout específico con navegación simplificada.
- [x] Página `TimelineNovia` (interacciones relevantes, actas resumidas, respuestas).
- [x] Formulario `NuevaSugerencia` (con confirmación).
- [x] Módulo de estado de pagos (solo lectura) y checklist.

### 3.9 Auditoría
- [x] `AuditoriaList` con filtros por usuario, recurso y fechas.
- [x] Detalle modal con payload formateado (JSON viewer).
- [x] Descarga CSV para análisis offline.

### 3.10 Configuración y Plantillas
- [x] Página `ConfiguracionGeneral` (datos del evento, branding, logos).
- [ ] Gestión de plantillas PDF (headers/pies, logos).
- [ ] Preferencias personales (idioma, zona horaria, notificaciones).

## 4. Integraciones Complementarias
- [x] Notificaciones email (enlace a backend, preparar hooks front para triggers).
- [x] Placeholder para WhatsApp Cloud (botón habilitado según flag).
- [x] Placeholder pasarela de pagos (modal informativo).

## 5. Calidad, Observabilidad y Deploy
- [ ] Pruebas unitarias para componentes críticos y stores.
- [ ] Pruebas de integración ligera (navegación rutas clave).
- [ ] Configuración de analítica (Posthog/GA4) opcional.
- [ ] Monitoreo de errores con Sentry (captura global en `main.ts`).
- [ ] Script `npm run preview` con configuración para entorno staging.

## 6. Backlog Técnico Futuro (post-MVP)
- [ ] Internacionalización completa (textos parametrizados).
- [ ] Modo offline limitado (cachear últimos datos con IndexedDB).
- [ ] Tema totalmente personalizable por evento.
- [ ] Soporte drag & drop en timeline y priorización de tareas.
- [ ] Dashboard de métricas avanzadas para Tatiana (gráficas comparativas).

## 7. Entregables de Documentación
- [ ] Guía de estilos de componentes (Storybook opcional en fase posterior).
- [ ] Manual de usuario (capturas + flujos principales).
- [ ] Documentación técnica (`docs/frontend-roadmap.md` mantenida y actualizada).

