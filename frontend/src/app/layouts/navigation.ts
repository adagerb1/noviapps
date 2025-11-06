import {
  ChartPieIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  HomeIcon,
  UsersIcon,
  RectangleStackIcon,
  BuildingStorefrontIcon,
  ShieldCheckIcon,
  Cog6ToothIcon
} from '@heroicons/vue/24/outline';
import type { RouteLocationRaw } from 'vue-router';

type Role = 'admin' | 'empleada' | 'novia';

export interface NavigationItem {
  name: string;
  label: string;
  to: RouteLocationRaw;
  icon: unknown;
  roles: Role[];
}

export const primaryNavigation: NavigationItem[] = [
  {
    name: 'dashboard.home',
    label: 'Dashboard',
    to: { name: 'dashboard.home' },
    icon: HomeIcon,
    roles: ['admin', 'empleada']
  },
  {
    name: 'interacciones.list',
    label: 'Interacciones',
    to: { name: 'interacciones.list' },
    icon: ClipboardDocumentListIcon,
    roles: ['admin', 'empleada']
  },
  {
    name: 'actas.list',
    label: 'Actas',
    to: { name: 'actas.list' },
    icon: DocumentTextIcon,
    roles: ['admin', 'empleada']
  },
  {
    name: 'dashboard.timeline',
    label: 'Timeline',
    to: { name: 'dashboard.timeline' },
    icon: RectangleStackIcon,
    roles: ['admin', 'empleada']
  },
  {
    name: 'portal.novia',
    label: 'Portal Novia',
    to: { name: 'portal.novia' },
    icon: UsersIcon,
    roles: ['admin', 'empleada', 'novia']
  }
];

export const secondaryNavigation: NavigationItem[] = [
  {
    name: 'finanzas.presupuesto',
    label: 'Finanzas',
    to: { name: 'finanzas.presupuesto' },
    icon: ChartPieIcon,
    roles: ['admin', 'empleada']
  },
  {
    name: 'proveedores.list',
    label: 'Proveedores',
    to: { name: 'proveedores.list' },
    icon: BuildingStorefrontIcon,
    roles: ['admin', 'empleada']
  },
  {
    name: 'usuarios.admin',
    label: 'Usuarios',
    to: { name: 'usuarios.admin' },
    icon: UsersIcon,
    roles: ['admin']
  },
  {
    name: 'auditoria.list',
    label: 'Auditoría',
    to: { name: 'auditoria.list' },
    icon: ShieldCheckIcon,
    roles: ['admin']
  },
  {
    name: 'configuracion.general',
    label: 'Configuración',
    to: { name: 'configuracion.general' },
    icon: Cog6ToothIcon,
    roles: ['admin']
  }
];
