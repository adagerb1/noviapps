# Integraciones Complementarias del MVP

Este documento resume los conectores planificados para la plataforma y el estado de su implementación en el frontend.

## Email transaccional
- **Endpoint backend previsto:** `set_notification_email.php`.
- **Estado frontend:** servicio `triggerEmailNotification` dentro de `src/features/integraciones/services/integracionesService.ts`.
- **Detalles:**
  - Soporta cola mock que actualiza el último despacho en memoria.
  - Envía previsualización de asunto y mensaje al componente `InteraccionDetailDrawer`.
  - En ambiente real, requiere token válido y configuración SMTP en backend.

## WhatsApp Cloud
- **Endpoint backend previsto:** `set_notification_whatsapp.php`.
- **Estado frontend:** placeholder para activar botón de contacto en el drawer de interacciones.
- **Detalles:**
  - El store `integraciones` expone la bandera `whatsapp.enabled`.
  - Si está disponible, muestra botón de acción contextual.
  - Falta conectar con webhooks y plantillas oficiales de WhatsApp Business.

## Pasarela de pagos
- **Endpoint backend previsto:** `set_portal_pago.php` + webhook de confirmación.
- **Estado frontend:** modal informativo en `PortalPagos.vue` con sumario del rubro seleccionado.
- **Detalles:**
  - El store `integraciones` define metadatos del proveedor de pago.
  - La acción `abrirPasarelaPago` simula redirección para pruebas locales.
  - Para producción se debe reemplazar por integración real (URL firmada + callback de confirmación).

## Configuración compartida
- `get_integraciones.php` consolidará en backend la configuración de email, WhatsApp y pasarela.
- El store de Pinia `integraciones` mantiene cacheado el resultado y notifica a la UI en caso de cambios.

## Próximos pasos sugeridos
1. Ajustar contratos PHP definitivos para cada integración.
2. Añadir validaciones de formularios según requerimientos de cada proveedor.
3. Extender pruebas unitarias de los stores para cubrir escenarios de error y reconexión.
4. Documentar variables de entorno necesarias (tokens, claves API) en `docs/deploy.md` (pendiente de crear).
