import type {
  Acta,
  AuditoriaEvento,
  BalanceResumen,
  ComisionResumen,
  ConfiguracionGeneral,
  IntegrationSettings,
  Interaction,
  PortalPagoEstado,
  PresupuestoAbono,
  PresupuestoRubro,
  Proveedor,
  Respuesta,
  TimelineEvent
} from './api/types';

const now = new Date();
const iso = (date: Date) => date.toISOString();

const hoursFromNow = (hours: number) => {
  const date = new Date(now);
  date.setHours(date.getHours() + hours);
  return iso(date);
};

export const mockInteractions: Interaction[] = [
  {
    id: 1,
    eventoId: 101,
    tipo: 'operativa',
    asunto: 'Confirmar menú vegetariano',
    mensaje: 'La novia solicita confirmar opciones vegetarianas con el proveedor de catering.',
    estado: 'en_progreso',
    responsable: { id: 11, name: 'Ana' },
    vence: hoursFromNow(72),
    createdAt: hoursFromNow(-24),
    updatedAt: hoursFromNow(-2),
    comentarios: [
      {
        id: 901,
        autor: { id: 11, name: 'Ana' },
        contenido: 'Se solicitó lista de opciones al proveedor.',
        createdAt: hoursFromNow(-20),
        visibilidad: 'interna'
      },
      {
        id: 902,
        autor: { id: 21, name: 'Tatiana' },
        contenido: 'Priorizar menú con opción vegana sin gluten.',
        createdAt: hoursFromNow(-4),
        visibilidad: 'publica'
      }
    ]
  },
  {
    id: 2,
    eventoId: 101,
    tipo: 'sugerencia',
    asunto: 'Idea decoración mesas',
    mensaje: 'Me gustaría incluir velas aromáticas en las mesas, revisar opciones.',
    estado: 'abierta',
    responsable: { id: 12, name: 'Laura' },
    vence: hoursFromNow(120),
    createdAt: hoursFromNow(-10),
    updatedAt: hoursFromNow(-10),
    comentarios: []
  }
];

export const mockActas: Acta[] = [
  {
    id: 301,
    eventoId: 101,
    consecutivo: 3,
    fecha: iso(new Date('2025-02-15')),
    horaInicio: '15:00',
    horaFin: '16:30',
    asistentes: ['Tatiana', 'Ana', 'Novia'],
    temas: ['Decoración', 'Catering'],
    acuerdos: ['Cerrar propuesta floral', 'Enviar menú vegano a aprobación'],
    tareas: [
      {
        desc: 'Coordinar visita a locación',
        resp: 'Laura',
        vence: '2025-02-20',
        estado: 'en_progreso'
      },
      {
        desc: 'Cotizar menú vegano',
        resp: 'Ana',
        vence: '2025-02-18',
        estado: 'pendiente'
      }
    ],
    adjuntos: [
      {
        id: 'file_123',
        name: 'acta-3.pdf',
        url: '#',
        size: 102400,
        mimeType: 'application/pdf'
      }
    ],
    createdAt: iso(new Date('2025-02-15T16:35:00Z'))
  }
];

export const mockRespuestas: Respuesta[] = [
  {
    id: 201,
    actaId: 301,
    eventoId: 101,
    fecha: '2025-02-16',
    hora: '09:30',
    contenido: 'Se envió la cotización actualizada del menú vegano y se programó degustación.',
    creador: { id: 11, name: 'Ana' },
    visibilidad: 'publica',
    createdAt: iso(new Date('2025-02-16T09:30:00Z'))
  }
];

export const mockTimeline: TimelineEvent[] = [
  {
    id: 5001,
    tipo: 'interaccion',
    titulo: 'Nueva sugerencia de la novia',
    descripcion: 'Idea decoración mesas',
    createdAt: hoursFromNow(-10)
  },
  {
    id: 5002,
    tipo: 'acta',
    titulo: 'Acta #3 - Reunión con proveedores',
    descripcion: 'Revisión de propuestas de decoración y catering',
    createdAt: iso(new Date('2025-02-15T16:35:00Z')),
    metadata: { consecutivo: 3 }
  },
  {
    id: 5003,
    tipo: 'respuesta',
    titulo: 'Respuesta a Acta #3',
    descripcion: 'Cotización menú vegano enviada',
    createdAt: iso(new Date('2025-02-16T09:30:00Z'))
  }
];

export const mockRubros: PresupuestoRubro[] = [
  {
    id: 801,
    eventoId: 101,
    proveedorId: 401,
    proveedorNombre: 'Catering Delicias',
    concepto: 'Banquete principal',
    cantidad: 120,
    valorUnitario: 150000,
    total: 18000000,
    estado: 'abonado'
  },
  {
    id: 802,
    eventoId: 101,
    proveedorId: 402,
    proveedorNombre: 'Floristería Rosas',
    concepto: 'Decoración floral',
    cantidad: 1,
    valorUnitario: 3500000,
    total: 3500000,
    estado: 'pendiente'
  }
];

export const mockAbonos: PresupuestoAbono[] = [
  {
    id: 901,
    rubroId: 801,
    monto: 6000000,
    fecha: '2025-02-10',
    medio: 'Transferencia',
    soporteUrl: '#',
    estado: 'confirmado'
  }
];

export const mockBalance: BalanceResumen = {
  totalPresupuesto: 24500000,
  pagado: 6000000,
  saldo: 18500000,
  utilidadEstimada: 4200000
};

export const mockProveedores: Proveedor[] = [
  {
    id: 401,
    nombre: 'Catering Delicias',
    contacto: 'María López',
    telefono: '+57 300 123 4567',
    email: 'ventas@cateringdelicias.com',
    categoria: 'Catering',
    comisionTipo: 'porcentaje',
    comisionValor: 8,
    notas: 'Incluye degustación para 4 personas.'
  },
  {
    id: 402,
    nombre: 'Floristería Rosas',
    contacto: 'Javier Méndez',
    telefono: '+57 310 765 4321',
    email: 'contacto@floristeriarosas.com',
    categoria: 'Decoración',
    comisionTipo: 'porcentaje',
    comisionValor: 10
  }
];

export const mockComisiones: ComisionResumen[] = [
  { proveedorId: 401, totalPagos: 6000000, totalComision: 480000 },
  { proveedorId: 402, totalPagos: 0, totalComision: 0 }
];

export const mockAuditoria: AuditoriaEvento[] = [
  {
    id: 1,
    user: { id: 21, name: 'Tatiana' },
    recurso: 'presupuesto',
    recursoId: 801,
    accion: 'actualizar',
    payload: { campo: 'estado', valorAnterior: 'pendiente', valorNuevo: 'abonado' },
    createdAt: iso(new Date('2025-02-12T14:20:00Z'))
  },
  {
    id: 2,
    user: { id: 11, name: 'Ana' },
    recurso: 'acta',
    recursoId: 301,
    accion: 'crear',
    payload: { consecutivo: 3 },
    createdAt: iso(new Date('2025-02-15T16:35:00Z'))
  }
];

export const mockPortalPagos: PortalPagoEstado[] = [
  { rubro: 'Banquete principal', monto: 18000000, estado: 'abonado', vence: '2025-03-05' },
  { rubro: 'Decoración floral', monto: 3500000, estado: 'pendiente', vence: '2025-02-28' }
];

export const mockConfiguracion: ConfiguracionGeneral = {
  eventoId: 101,
  nombrePareja: 'María & Juan',
  fechaEvento: '2025-11-22',
  locacionCeremonia: 'Iglesia San Pedro',
  locacionRecepcion: 'Hacienda La Bella',
  notas: 'Confirmar logística de transporte invitados.',
  brandingColor: '#f97316'
};

export const mockIntegraciones: IntegrationSettings = {
  email: {
    enabled: true,
    senderName: 'ExperientIA Eventos',
    defaultRecipients: ['tatiana@experientia.co', 'coordinacion@experientia.co'],
    lastDispatchedAt: iso(new Date(now.getTime() - 1000 * 60 * 60 * 5))
  },
  whatsapp: {
    enabled: true,
    defaultPhoneNumber: '+573001234567',
    onboardingUrl: 'https://business.facebook.com/whatsapp',
    lastSyncAt: iso(new Date(now.getTime() - 1000 * 60 * 30))
  },
  payments: {
    enabled: false,
    provider: 'Wompi',
    onboardingUrl: 'https://comercios.wompi.co/',
    supportEmail: 'soporte@wompi.co',
    notes: 'Activar cuando se complete la vinculación con la cuenta bancaria de ExperientIA.'
  }
};
