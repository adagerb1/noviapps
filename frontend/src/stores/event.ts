import { defineStore } from 'pinia';

interface EventSummary {
  id: number;
  name: string;
  date: string;
  location?: string;
  attendees?: number;
}

interface EventState {
  activeEvent: EventSummary | null;
  permissions: string[];
}

export const useEventStore = defineStore('event', {
  state: (): EventState => ({
    activeEvent: null,
    permissions: []
  }),
  actions: {
    setActiveEvent(event: EventSummary) {
      this.activeEvent = event;
    },
    clearEvent() {
      this.activeEvent = null;
      this.permissions = [];
    },
    setPermissions(permissions: string[]) {
      this.permissions = permissions;
    }
  }
});
