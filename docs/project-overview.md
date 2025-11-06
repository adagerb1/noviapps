# Proyecto: Plataforma Web de Gestión de Bodas y Eventos

## Objetivo
Reemplazar procesos manuales basados en hojas de cálculo por una plataforma web intuitiva que ofrezca trazabilidad, control financiero y colaboración para el equipo organizador de bodas.

## Roles Principales
- **Novia:** Acceso de consulta y envío de sugerencias.
- **Empleadas:** Gestión operativa, financiera y de comunicación.
- **Administradora (Tatiana):** Control total del sistema, usuarios, permisos y reportes.

## Arquitectura Seleccionada
- **Backend:** PHP 8.2+ con scripts autocontenidos estilo web service (`get_*`, `set_*`) y respuestas JSON.
- **Frontend:** SPA con Vue 3 (Vite), estado global en Pinia y ruteo con Vue Router.
- **UI Kit:** Tailwind CSS + Headless UI (PrimeVue opcional para componentes adicionales).
- **Base de Datos:** MySQL.

## Módulos Clave
1. Interacciones y tickets con estados, asignaciones y notificaciones.
2. Actas con consecutivos, plantillas PDF y timeline asociado.
3. Respuestas y timeline consolidado por evento.
4. Gestión financiera: presupuesto, pagos, exportaciones y balance.
5. Utilidades y comisiones por proveedor.
6. Portal dedicado para la novia con permisos restringidos.
7. Auditoría de acciones.

## Seguridad y Cumplimiento
- Autenticación mediante JWT o sesión con cookies HttpOnly.
- Control de roles en middleware PHP.
- Validación de entrada en backend y frontend.
- Prepared statements con PDO, protección CSRF y CORS configurado.
- Rate limiting básico y logging de eventos.

## Plan de Trabajo (6 semanas)
1. **S1 - Descubrimiento & UX:** Wireframes, definición de permisos y endpoints, modelo de datos, plan QA.
2. **S2 - Interacciones & Actas:** Endpoints, listados, notificaciones y pruebas iniciales.
3. **S3 - Respuestas & Timeline:** Endpoints y mejoras UX.
4. **S4 - Finanzas Base:** Gestión de presupuesto, pagos, exportaciones y balance.
5. **S5 - Utilidad & Portal Novia:** Cálculo de comisiones, portal y auditoría.
6. **S6 - QA/UAT/Go-Live:** Pruebas E2E, seguridad, capacitación y despliegue.

## Presupuesto Referencial
- Plan recomendado: **$39.000.000 COP + IVA**.
- Desglose por etapa y add-ons disponibles para WhatsApp, pasarela de pagos y órdenes de compra.

## Equipo (ExperientIA)
- Product Owner: Tatiana.
- Director de Proyecto: Rick.
- Tech Lead: Maya.
- Backend PHP Developer (1 FTE).
- Frontend Vue Developer (1 FTE).
- UX/UI Designer (0.5 FTE).
- QA/Tester (0.5 FTE).
- DevOps/Infra (0.2 FTE).

