import { render } from '@testing-library/vue';
import { createTestingPinia } from '@pinia/testing';
import { createMemoryHistory, createRouter } from 'vue-router';
import { describe, expect, it } from 'vitest';

import AppLayout from '@/app/layouts/AppLayout.vue';

const createTestRouter = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/',
        name: 'dashboard.home',
        component: { template: '<div>Home</div>' }
      },
      {
        path: '/login',
        name: 'login',
        component: { template: '<div>Login</div>' },
        meta: { layout: 'auth' }
      }
    ]
  });

describe('AppLayout', () => {
  it('renders AppShell by default', async () => {
    const router = createTestRouter();
    router.push('/');
    await router.isReady();

    const { getByText } = render(AppLayout, {
      global: {
        plugins: [createTestingPinia({ createSpy: vi.fn }), router]
      },
      slots: {
        default: '<div>Contenido</div>'
      }
    });

    expect(getByText('Noviapps')).toBeInTheDocument();
  });

  it('renders AuthLayout when route meta layout is auth', async () => {
    const router = createTestRouter();
    router.push('/login');
    await router.isReady();

    const { getByText } = render(AppLayout, {
      global: {
        plugins: [createTestingPinia({ createSpy: vi.fn }), router]
      },
      slots: {
        default: '<div>Contenido</div>'
      }
    });

    expect(getByText('Gestiona tu evento con confianza')).toBeInTheDocument();
  });
});
