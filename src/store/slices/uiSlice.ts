import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}

interface UIState {
  modals: {
    welcomeBack: boolean;
    candidateDetail: boolean;
    confirmLogout: boolean;
  };
  notifications: Notification[];
  theme: 'light' | 'dark';
  sidebarCollapsed: boolean;
  currentTab: 'interviewee' | 'interviewer';
}

const initialState: UIState = {
  modals: {
    welcomeBack: false,
    candidateDetail: false,
    confirmLogout: false,
  },
  notifications: [],
  theme: 'light',
  sidebarCollapsed: false,
  currentTab: 'interviewee',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setModal: (state, action: PayloadAction<{ modal: keyof typeof state.modals; open: boolean }>) => {
      state.modals[action.payload.modal] = action.payload.open;
    },
    addNotification: (state, action: PayloadAction<Notification>) => {
      state.notifications.push(action.payload);
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
    setCurrentTab: (state, action: PayloadAction<'interviewee' | 'interviewer'>) => {
      state.currentTab = action.payload;
    },
  },
});

export const {
  setModal,
  addNotification,
  removeNotification,
  setTheme,
  setSidebarCollapsed,
  setCurrentTab,
} = uiSlice.actions;

export default uiSlice.reducer;