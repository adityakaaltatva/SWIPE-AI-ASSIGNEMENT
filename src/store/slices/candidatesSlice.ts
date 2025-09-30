import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InterviewSummary, Question, Answer, QuestionScore } from './intervieweeSlice';

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  finalScore: number;
  status: 'completed' | 'in-progress';
  lastActive: string;
  createdAt: string;
  questions: Question[];
  answers: Answer[];
  scores: QuestionScore[];
  summary: InterviewSummary | null;
}

interface CandidatesState {
  candidates: Candidate[];
  selectedCandidate: Candidate | null;
  filters: {
    search: string;
    status: 'all' | 'completed' | 'in-progress';
    scoreRange: [number, number];
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
  isLoading: boolean;
  error: string | null;
}

const initialState: CandidatesState = {
  candidates: [],
  selectedCandidate: null,
  filters: {
    search: '',
    status: 'all',
    scoreRange: [0, 100],
  },
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
  },
  isLoading: false,
  error: null,
};

const candidatesSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addCandidate: (state, action: PayloadAction<Candidate>) => {
      const existingIndex = state.candidates.findIndex(c => c.id === action.payload.id);
      if (existingIndex >= 0) {
        state.candidates[existingIndex] = action.payload;
      } else {
        state.candidates.push(action.payload);
      }
      state.pagination.total = state.candidates.length;
    },
    updateCandidate: (state, action: PayloadAction<{ id: string; updates: Partial<Candidate> }>) => {
      const candidate = state.candidates.find(c => c.id === action.payload.id);
      if (candidate) {
        Object.assign(candidate, action.payload.updates);
      }
    },
    setSelectedCandidate: (state, action: PayloadAction<Candidate | null>) => {
      state.selectedCandidate = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<typeof state.filters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setPagination: (state, action: PayloadAction<Partial<typeof state.pagination>>) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  addCandidate,
  updateCandidate,
  setSelectedCandidate,
  setFilters,
  setPagination,
  setLoading,
  setError,
} = candidatesSlice.actions;

export default candidatesSlice.reducer;