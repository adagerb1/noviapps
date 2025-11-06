import { ref } from 'vue';

import { useUiStore } from '@/stores/ui';

export const useDownload = () => {
  const isDownloading = ref(false);
  const uiStore = useUiStore();

  const downloadBlob = async (blobPromise: Promise<Blob>, filename: string) => {
    try {
      isDownloading.value = true;
      const blob = await blobPromise;

      if (typeof window === 'undefined') {
        throw new Error('Descarga no disponible en este entorno.');
      }

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      uiStore.pushToast({ title: 'Descarga iniciada', message: filename, type: 'success' });
    } catch (error) {
      uiStore.pushToast({
        title: 'No fue posible descargar el archivo',
        message: error instanceof Error ? error.message : 'Error inesperado',
        type: 'error'
      });
      throw error;
    } finally {
      isDownloading.value = false;
    }
  };

  return {
    isDownloading,
    downloadBlob
  };
};
