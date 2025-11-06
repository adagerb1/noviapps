import apiClient from '@/services/apiClient';
import { mockApiResponse, shouldUseMockApi } from '@/services/mockAdapter';
import { mockInteractions } from '@/services/mockData';
import type {
  ApiResponse,
  Interaction,
  InteractionStatus,
  TimelineComment
} from '@/services/api/types';

let cache = [...mockInteractions];

interface ListParams {
  estado?: InteractionStatus;
  responsableId?: number;
  tipo?: Interaction['tipo'];
}

interface CreateInteractionPayload {
  tipo: Interaction['tipo'];
  asunto: string;
  mensaje: string;
  responsableId?: number;
  vence?: string;
}

export async function listInteractions(params: ListParams = {}): Promise<ApiResponse<Interaction[]>> {
  if (shouldUseMockApi()) {
    let items = cache;

    if (params.estado) {
      items = items.filter((item) => item.estado === params.estado);
    }

    if (params.responsableId) {
      items = items.filter((item) => item.responsable?.id === params.responsableId);
    }

    if (params.tipo) {
      items = items.filter((item) => item.tipo === params.tipo);
    }

    return mockApiResponse(items);
  }

  const { data } = await apiClient.get<ApiResponse<Interaction[]>>('/get_interacciones.php', { params });
  return data;
}

export async function updateInteractionStatus(
  id: number,
  estado: InteractionStatus
): Promise<ApiResponse<Interaction>> {
  if (shouldUseMockApi()) {
    const target = cache.find((item) => item.id === id);

    if (!target) {
      return Promise.reject(new Error('Interacción no encontrada'));
    }

    target.estado = estado;
    target.updatedAt = new Date().toISOString();
    return mockApiResponse({ ...target });
  }

  const { data } = await apiClient.post<ApiResponse<Interaction>>('/set_interaccion_estado.php', { id, estado });
  return data;
}

export async function createInteraction(payload: CreateInteractionPayload): Promise<ApiResponse<Interaction>> {
  if (shouldUseMockApi()) {
    const newInteraction: Interaction = {
      id: (cache.at(-1)?.id ?? 0) + 1,
      eventoId: 101,
      asunto: payload.asunto,
      mensaje: payload.mensaje,
      tipo: payload.tipo,
      estado: 'abierta',
      responsable: payload.responsableId ? { id: payload.responsableId, name: 'Responsable' } : undefined,
      vence: payload.vence,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      comentarios: []
    };
    cache = [newInteraction, ...cache];
    return mockApiResponse(newInteraction);
  }

  const { data } = await apiClient.post<ApiResponse<Interaction>>('/set_interaccion.php', payload);
  return data;
}

export async function addInteractionComment(
  interactionId: number,
  comment: Omit<TimelineComment, 'id' | 'createdAt'>
): Promise<ApiResponse<TimelineComment>> {
  if (shouldUseMockApi()) {
    const target = cache.find((item) => item.id === interactionId);

    if (!target) {
      return Promise.reject(new Error('Interacción no encontrada'));
    }

    const newComment: TimelineComment = {
      ...comment,
      id: Math.floor(Math.random() * 100000),
      createdAt: new Date().toISOString()
    };
    target.comentarios.push(newComment);
    return mockApiResponse(newComment);
  }

  const { data } = await apiClient.post<ApiResponse<TimelineComment>>('/set_interaccion_comentario.php', {
    interactionId,
    comment
  });
  return data;
}
