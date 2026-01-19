import { create } from 'zustand';

interface UIState {
  selectedTimezone: string;
  calendarView: 'month' | 'week' | 'day';
  sidebarOpen: boolean;
  setTimezone: (tz: string) => void;
  setCalendarView: (view: 'month' | 'week' | 'day') => void;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  selectedTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  calendarView: 'week',
  sidebarOpen: true,
  setTimezone: (tz) => set({ selectedTimezone: tz }),
  setCalendarView: (view) => set({ calendarView: view }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
