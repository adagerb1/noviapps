import { createRouter, createWebHistory } from 'vue-router';

import { useAuthStore } from '@/stores/auth';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/features/auth/pages/LoginPage.vue'),
      meta: {
        layout: 'auth',
        public: true,
        title: 'Iniciar sesión'
      }
    },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      component: () => import('@/features/auth/pages/ForgotPasswordPage.vue'),
      meta: {
        layout: 'auth',
        public: true,
        title: 'Recuperar acceso'
      }
    },
    {
      path: '/',
      meta: {
        requiresAuth: true
      },
      children: [
        {
          path: '',
          name: 'dashboard.home',
          component: () => import('@/features/dashboard/pages/DashboardOverview.vue'),
          meta: {
            breadcrumb: 'Dashboard',
            roles: ['admin', 'empleada']
          }
        },
        {
          path: 'timeline',
          name: 'dashboard.timeline',
          component: () => import('@/features/timeline/pages/TimelinePage.vue'),
          meta: {
            breadcrumb: 'Timeline',
            roles: ['admin', 'empleada']
          }
        },
        {
          path: 'interacciones',
          name: 'interacciones.list',
          component: () => import('@/features/interacciones/pages/InteraccionesList.vue'),
          meta: {
            breadcrumb: 'Interacciones',
            roles: ['admin', 'empleada']
          }
        },
        {
          path: 'actas',
          name: 'actas.list',
          component: () => import('@/features/actas/pages/ActasList.vue'),
          meta: {
            breadcrumb: 'Actas',
            roles: ['admin', 'empleada']
          }
        },
        {
          path: 'finanzas',
          name: 'finanzas.presupuesto',
          component: () => import('@/features/finanzas/pages/PresupuestoList.vue'),
          meta: {
            breadcrumb: 'Finanzas',
            roles: ['admin', 'empleada']
          }
        },
        {
          path: 'proveedores',
          name: 'proveedores.list',
          component: () => import('@/features/proveedores/pages/ProveedoresList.vue'),
          meta: {
            breadcrumb: 'Proveedores',
            roles: ['admin', 'empleada']
          }
        },
        {
          path: 'auditoria',
          name: 'auditoria.list',
          component: () => import('@/features/auditoria/pages/AuditoriaList.vue'),
          meta: {
            breadcrumb: 'Auditoría',
            roles: ['admin']
          }
        },
        {
          path: 'configuracion',
          name: 'configuracion.general',
          component: () => import('@/features/configuracion/pages/ConfiguracionGeneral.vue'),
          meta: {
            breadcrumb: 'Configuración',
            roles: ['admin']
          }
        },
        {
          path: 'perfil',
          name: 'perfil.usuario',
          component: () => import('@/features/auth/pages/UserProfilePage.vue'),
          meta: {
            breadcrumb: 'Mi perfil',
            roles: ['admin', 'empleada', 'novia']
          }
        },
        {
          path: 'usuarios',
          name: 'usuarios.admin',
          component: () => import('@/features/auth/pages/UsersAdminPage.vue'),
          meta: {
            breadcrumb: 'Usuarios',
            roles: ['admin']
          }
        }
      ]
    },
    {
      path: '/portal',
      meta: {
        requiresAuth: true,
        layout: 'portal',
        roles: ['novia', 'admin', 'empleada'],
        breadcrumb: 'Portal Novia'
      },
      children: [
        {
          path: '',
          name: 'portal.novia',
          component: () => import('@/features/portal/pages/PortalHome.vue'),
          meta: {
            breadcrumb: 'Resumen'
          }
        },
        {
          path: 'sugerencias',
          name: 'portal.sugerencias',
          component: () => import('@/features/portal/pages/PortalSugerencias.vue'),
          meta: {
            breadcrumb: 'Sugerencias'
          }
        },
        {
          path: 'pagos',
          name: 'portal.pagos',
          component: () => import('@/features/portal/pages/PortalPagos.vue'),
          meta: {
            breadcrumb: 'Pagos'
          }
        }
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'dashboard.home' }
    }
  ]
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (!authStore.sessionRestored) {
    authStore.hydrateFromStorage();
  }

  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
  const isPublic = to.matched.some((record) => record.meta.public);

  if (requiresAuth && !authStore.isAuthenticated) {
    const redirect = { name: 'login', query: { redirect: to.fullPath } } as const;
    return redirect;
  }

  if (authStore.isAuthenticated) {
    await authStore.ensureCurrentUser();
  }

  if (requiresAuth && !authStore.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } } as const;
  }

  if (isPublic && authStore.isAuthenticated && to.name === 'login') {
    return authStore.hasRole('novia') ? { name: 'portal.novia' } : { name: 'dashboard.home' };
  }

  const requiredRoles = to.matched.flatMap((record) => (record.meta.roles as string[] | undefined) ?? []);

  if (requiredRoles.length > 0 && !authStore.hasAnyRole(requiredRoles)) {
    return authStore.hasRole('novia') ? { name: 'portal.novia' } : { name: 'dashboard.home' };
  }

  return true;
});

export default router;
