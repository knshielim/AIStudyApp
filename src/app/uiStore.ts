import { create } from 'zustand';

interface UIState {
  palette: boolean;
  drawer: boolean;
  shortcuts: boolean;
  planner: boolean;
  quickLog: boolean;
  setPalette: (v: boolean) => void;
  setDrawer: (v: boolean) => void;
  setShortcuts: (v: boolean) => void;
  setPlanner: (v: boolean) => void;
  setQuickLog: (v: boolean) => void;
}

export const useUI = create<UIState>((set) => ({
  palette: false,
  drawer: false,
  shortcuts: false,
  planner: false,
  quickLog: false,
  setPalette: (palette) => set({ palette }),
  setDrawer: (drawer) => set({ drawer }),
  setShortcuts: (shortcuts) => set({ shortcuts }),
  setPlanner: (planner) => set({ planner }),
  setQuickLog: (quickLog) => set({ quickLog }),
}));
