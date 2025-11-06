export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface ApiResponse<T> {
  ok: boolean;
  data: T;
  error?: ApiError;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  perPage: number;
}

export interface PaginationParams {
  page?: number;
  perPage?: number;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
}

export interface FileDescriptor {
  id: string;
  name: string;
  url: string;
  size: number;
  mimeType: string;
}

export type UserRole = 'admin' | 'empleada' | 'novia';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  roles: UserRole[];
  avatarUrl?: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
  expiresAt?: string;
}

export interface InteractionAssignment {
  id: number;
  name: string;
}

export type InteractionStatus = 'abierta' | 'en_progreso' | 'resuelta' | 'cerrada';

export interface Interaction {
  id: number;
  eventoId: number;
  tipo: 'operativa' | 'sugerencia' | 'proveedor';
  asunto: string;
  mensaje: string;
  estado: InteractionStatus;
  responsable?: InteractionAssignment;
  vence?: string;
  createdAt: string;
  updatedAt: string;
  comentarios: TimelineComment[];
}

export interface ActaTask {
  desc: string;
  resp: string;
  vence: string;
  estado: 'pendiente' | 'en_progreso' | 'hecho';
}

export interface Acta {
  id: number;
  eventoId: number;
  consecutivo: number;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  asistentes: string[];
  temas: string[];
  acuerdos: string[];
  tareas: ActaTask[];
  adjuntos: FileDescriptor[];
  createdAt: string;
}

export interface Respuesta {
  id: number;
  actaId: number;
  eventoId: number;
  fecha: string;
  hora: string;
  contenido: string;
  creador: InteractionAssignment;
  visibilidad: 'publica' | 'interna';
  createdAt: string;
}

export type TimelineResourceType = 'interaccion' | 'acta' | 'respuesta';

export interface TimelineComment {
  id: number;
  autor: InteractionAssignment;
  contenido: string;
  createdAt: string;
  visibilidad: 'publica' | 'interna';
}

export interface TimelineEvent {
  id: number;
  tipo: TimelineResourceType;
  titulo: string;
  descripcion: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
}

export type PresupuestoEstado = 'pendiente' | 'abonado' | 'pagado';

export interface PresupuestoRubro {
  id: number;
  eventoId: number;
  proveedorId: number;
  proveedorNombre: string;
  concepto: string;
  cantidad: number;
  valorUnitario: number;
  total: number;
  estado: PresupuestoEstado;
}

export interface PresupuestoAbono {
  id: number;
  rubroId: number;
  monto: number;
  fecha: string;
  medio: string;
  soporteUrl?: string;
  estado: 'confirmado' | 'pendiente';
}

export interface BalanceResumen {
  totalPresupuesto: number;
  pagado: number;
  saldo: number;
  utilidadEstimada: number;
}

export interface Proveedor {
  id: number;
  nombre: string;
  contacto: string;
  telefono?: string;
  email?: string;
  categoria?: string;
  comisionTipo?: 'porcentaje' | 'valor';
  comisionValor?: number;
  notas?: string;
}

export interface ComisionResumen {
  proveedorId: number;
  totalPagos: number;
  totalComision: number;
}

export interface AuditoriaEvento {
  id: number;
  user: InteractionAssignment;
  recurso: string;
  recursoId: number;
  accion: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

export interface PortalPagoEstado {
  rubro: string;
  monto: number;
  estado: PresupuestoEstado;
  vence?: string;
}

export interface ConfiguracionGeneral {
  eventoId: number;
  nombrePareja: string;
  fechaEvento: string;
  locacionCeremonia: string;
  locacionRecepcion: string;
  notas?: string;
  brandingColor?: string;
}

export type NotificationResource = 'interaccion' | 'acta' | 'pago';

export interface EmailNotificationConfig {
  enabled: boolean;
  defaultRecipients: string[];
  lastDispatchedAt?: string;
  senderName?: string;
}

export interface WhatsappIntegrationConfig {
  enabled: boolean;
  defaultPhoneNumber?: string;
  onboardingUrl?: string;
  lastSyncAt?: string;
}

export interface PaymentGatewayConfig {
  enabled: boolean;
  provider?: string;
  onboardingUrl?: string;
  supportEmail?: string;
  notes?: string;
}

export interface IntegrationSettings {
  email: EmailNotificationConfig;
  whatsapp: WhatsappIntegrationConfig;
  payments: PaymentGatewayConfig;
}

export interface NotificationTriggerPayload {
  resource: NotificationResource;
  resourceId: number;
  subject?: string;
  message?: string;
  recipients?: string[];
}

export interface NotificationTriggerResult {
  queued: boolean;
  previewSubject?: string;
  previewMessage?: string;
  recipients: string[];
  providerReference?: string;
  queuedAt: string;
}
