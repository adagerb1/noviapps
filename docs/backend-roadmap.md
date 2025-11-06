# Roadmap de Desarrollo Backend (API PHP)

Este roadmap detalla las actividades necesarias para entregar el backend estilo web service/API en PHP puro, siguiendo la
convención de endpoints `get_*` y `set_*`, el modelo de datos propuesto y los criterios de seguridad descritos en la
propuesta técnica.

## 1. Preparación del Entorno y Convenios
- [ ] Crear la carpeta `backend/` con estructura base:
  - `api/` (endpoints públicos `get_*.php` y `set_*.php`).
  - `src/` (lógica de dominio, modelos, repositorios, servicios).
  - `config/` (`config.php`, `db.php`, variables de entorno).
  - `tests/` (pruebas unitarias con PHPUnit/Pest).
  - `storage/` (logs, archivos temporales, adjuntos).
- [ ] Configurar autoloading con Composer (`composer.json`).
- [ ] Definir `.env.php` o `.env` + `bootstrap/env.php` para credenciales y toggles.
- [ ] Documentar requisitos: PHP 8.2+, ext-pdo_mysql, ext-json, ext-mbstring.
- [ ] Configurar scripts de Composer (`composer test`, `composer lint`, `composer format`).
- [ ] Establecer convenciones de código (PSR-12) y revisiones (PHP-CS-Fixer o PHP_CodeSniffer).

## 2. Infraestructura Aplicativa Compartida
### 2.1 Bootstrap y Configuración
- [ ] Archivo `public/index.php` (router simple o front controller si se usa single entry).
- [ ] Cargar variables de entorno, zona horaria, locale, error reporting (según entorno).
- [ ] Registrar autoload, instanciar contenedor simple (si aplica) y dependencias comunes.

### 2.2 Conexión a Base de Datos y Acceso a Datos
- [ ] Implementar `DatabaseConnection` con PDO (pooling básico, retries, charset UTF-8).
- [ ] Crear repositorios base (`BaseRepository`) con helpers para consultas parametrizadas.
- [ ] Definir mapeos a entidades/DTOs para cada tabla (`Evento`, `Interaccion`, `Acta`, etc.).
- [ ] Configurar migraciones iniciales (opcional: Phinx, Doctrine Migrations o scripts SQL versionados).

### 2.3 Helpers y Utilidades
- [ ] Respuesta estándar `JsonResponse` (`ok`, `data`, `error`, `meta`).
- [ ] Manejo unificado de errores y excepciones (`ErrorHandler`, `Logger`).
- [ ] Validación de datos (`Respect/Validation` o librería custom) con mensajes localizados.
- [ ] Helpers de autenticación (JWT o sesiones) y middleware para verificar roles.
- [ ] Servicios comunes: `FileStorageService`, `EmailService`, `NotificationService`.

### 2.4 Seguridad
- [ ] Middleware de autenticación (`AuthMiddleware`) para validar token/cookie.
- [ ] Middleware de autorización (`RoleMiddleware`) basado en roles (Novia, Empleada, Admin).
- [ ] Prevención de CSRF (para cookies), rate limiting por IP/token y sanitización de entrada.
- [ ] Logs de auditoría (`AuditLogger`) para toda operación `set_*`.
- [ ] Configuración CORS para permitir la SPA (dominios autorizados, headers).

## 3. Endpoints por Dominio
Cada endpoint debe vivir en `backend/api/` y delegar en servicios de dominio dentro de `backend/src/`.

### 3.1 Autenticación y Sesión
- [ ] `set_auth_login.php`: validar credenciales, emitir token/sesión.
- [ ] `get_auth_me.php`: devolver usuario autenticado, roles y permisos.
- [ ] `set_auth_logout.php`: invalidar token o destruir sesión.
- [ ] `set_auth_refresh.php`: renovar token (si se usa JWT). Opcional.

### 3.2 Gestión de Eventos y Configuración
- [ ] `get_evento.php` / `set_evento.php`: datos generales del evento activo.
- [ ] `get_configuracion.php` / `set_configuracion.php`: preferencias globales, branding.
- [ ] `get_adjuntos.php` / `set_adjunto.php`: subir/descargar archivos (con storage seguro).

### 3.3 Interacciones y Comunicaciones
- [ ] `get_interacciones.php`: listado paginado, filtros (estado, responsable, tipo, rango fechas).
- [ ] `set_interaccion.php`: crear/actualizar interacciones (validaciones de rol).
- [ ] `set_interaccion_estado.php`: cambiar estado, asignación, registrar timestamps.
- [ ] `set_novia_sugerencia.php`: endpoint restringido para sugerencias del portal.
- [ ] Notificaciones: disparar correos/WhatsApp según configuración (usar colas si aplica).

### 3.4 Actas y Respuestas
- [ ] `get_actas.php`: listado con filtros y paginación.
- [ ] `set_acta.php`: crear/editar actas con campos estructurados (temas, acuerdos, tareas).
- [ ] `get_acta_pdf.php`: generar PDF con plantilla (DOMPDF o TCPDF) y enlaces a adjuntos.
- [ ] `get_respuestas.php` / `set_respuesta.php`: gestión de respuestas asociadas a actas.
- [ ] `get_timeline.php`: consolidar eventos (interacciones, actas, respuestas, pagos) orden cronológico.

### 3.5 Finanzas
- [ ] `get_presupuesto.php`: obtener rubros, totales, saldos por proveedor.
- [ ] `set_presupuesto_rubro.php`: crear/editar rubros con validaciones de costos.
- [ ] `set_presupuesto_abono.php`: registrar pagos con soporte y control de estado.
- [ ] `get_balance.php`: cálculo de pagado vs pendiente, utilidad, comisiones.
- [ ] `get_balance_pdf.php`: generar balance final en PDF.
- [ ] `get_presupuesto_export.php`: exportar a Excel (PhpSpreadsheet).
- [ ] `set_presupuesto_import.php`: importar desde Excel con validación previa.

### 3.6 Proveedores y Comisiones
- [ ] `get_proveedores.php` / `set_proveedor.php`: CRUD de proveedores.
- [ ] `set_comision.php`: parametrizar comisión por proveedor (porcentaje/fijo).
- [ ] `get_comisiones.php`: resumen de comisiones liquidadas vs pendientes.

### 3.7 Portal Novia
- [ ] `get_portal_home.php`: datos consolidados (timeline resumido, próximos hitos).
- [ ] `get_portal_pagos.php`: estado de pagos (solo lectura).
- [ ] `get_portal_sugerencias.php`: historial de sugerencias enviadas.

### 3.8 Auditoría y Monitoreo
- [ ] `get_auditoria.php`: listado filtrable por usuario, recurso, fecha.
- [ ] `get_logs.php`: descarga controlada de logs (solo Admin).
- [ ] Integrar auditoría en cada operación `set_*`.

## 4. Integraciones Complementarias
- [ ] Servicio de correo (`EmailService`): parametrizable (SMTP, API externa), colas opcionales.
- [ ] Servicio WhatsApp Cloud (`WhatsAppService`): enviar plantillas, registrar estado.
- [ ] Pasarela de pagos (`PaymentGatewayService`): creación de links, validación de callbacks.
- [ ] Webhooks entrantes: endpoints seguros para confirmar pagos/entregas.
- [ ] Configuración centralizada (`IntegracionesRepository`) con toggles por entorno.

## 5. Calidad, Testing y Observabilidad
- [ ] Pruebas unitarias para servicios y repositorios críticos (PHPUnit/Pest).
- [ ] Pruebas funcionales/integración para endpoints (Pest + HTTP client, o Behat).
- [ ] Fixtures/datos semilla para entorno de staging (`seeders`).
- [ ] Logger central (Monolog) con canales por dominio y rotación de logs.
- [ ] Métricas y monitoreo (prometheus exporter, healthcheck `/api/health.php`).
- [ ] Pipeline CI/CD: lint, pruebas, despliegue a staging mediante GitHub Actions.

## 6. Seguridad y Cumplimiento
- [ ] Cifrado de contraseñas con `password_hash` (Argon2id o Bcrypt).
- [ ] Gestión de sesiones (cookies HttpOnly + SameSite) o tokens JWT firmados (HS512/RS256).
- [ ] Políticas de retención y respaldo de datos (backups automáticos, restore tests).
- [ ] Gestión de secretos (no comprometer credenciales; usar variables de entorno/secret manager).
- [ ] Checklist OWASP (inyección SQL, XSS, CSRF, control de acceso, validación).

## 7. Documentación y Operación
- [ ] Documentar endpoints (OpenAPI/Swagger o colección Postman).
- [ ] Manual de despliegue (scripts, configuración NAS/VPS, crons de backup).
- [ ] Guía de troubleshooting y monitorización.
- [ ] Actualizar `docs/backend-roadmap.md` con progreso real.
- [ ] Preparar handoff técnico (diagramas, dependencias, credenciales de entorno).
