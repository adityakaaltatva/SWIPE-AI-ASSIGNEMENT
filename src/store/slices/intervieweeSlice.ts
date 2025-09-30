import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Question {
  id: string;
  text: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number;
}

export interface Answer {
  questionId: string;
  text: string;
  submittedAt: string;
  timeSpent: number;
}

export interface QuestionScore {
  questionId: string;
  score: number;
  feedback: string;
  maxScore: number;
}

export interface ChatMessage {
  id: string;
  type: 'ai' | 'user';
  content: string;
  timestamp: string;
  isTyping?: boolean;
}

export interface InterviewSummary {
  totalScore: number;
  maxScore: number;
  percentage: number;
  strengths: string[];
  improvements: string[];
  overallFeedback: string;
}

interface IntervieweeState {
  profile: {
    name: string;
    email: string;
    phone: string;
    resumeFile: File | null;
    resumeText: string;
  };
  currentInterview: {
    sessionId: string;
    currentQuestionIndex: number;
    questions: Question[];
    answers: Answer[];
    startedAt: string;
    isActive: boolean;
    isPaused: boolean;
  };
  timer: {
    currentQuestionTimer: number;
    isRunning: boolean;
    timeRemaining: number;
  };
  chatHistory: ChatMessage[];
  scores: QuestionScore[];
  finalSummary: InterviewSummary | null;
  isLoading: boolean;
  error: string | null;
  uploadProgress: number;
  isUploading: boolean;
}

const initialState: IntervieweeState = {
  profile: {
    name: '',
    email: '',
    phone: '',
    resumeFile: null,
    resumeText: '',
  },
  currentInterview: {
    sessionId: '',
    currentQuestionIndex: 0,
    questions: [],
    answers: [],
    startedAt: '',
    isActive: false,
    isPaused: false,
  },
  timer: {
    currentQuestionTimer: 0,
    isRunning: false,
    timeRemaining: 0,
  },
  chatHistory: [],
  scores: [],
  finalSummary: null,
  isLoading: false,
  error: null,
  uploadProgress: 0,
  isUploading: false,
};

const intervieweeSlice = createSlice({
  name: 'interviewee',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<Partial<typeof state.profile>>) => {
      state.profile = { ...state.profile, ...action.payload };
    },
    setUploadProgress: (state, action: PayloadAction<number>) => {
      state.uploadProgress = action.payload;
    },
    setUploading: (state, action: PayloadAction<boolean>) => {
      state.isUploading = action.payload;
    },
    startInterview: (state, action: PayloadAction<{ sessionId: string; questions: Question[] }>) => {
      state.currentInterview = {
        sessionId: action.payload.sessionId,
        currentQuestionIndex: 0,
        questions: action.payload.questions,
        answers: [],
        startedAt: new Date().toISOString(),
        isActive: true,
        isPaused: false,
      };
      state.chatHistory = [];
      state.scores = [];
      state.finalSummary = null;
    },
    addChatMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.chatHistory.push(action.payload);
    },
    updateChatMessage: (state, action: PayloadAction<{ id: string; updates: Partial<ChatMessage> }>) => {
      const message = state.chatHistory.find(msg => msg.id === action.payload.id);
      if (message) {
        Object.assign(message, action.payload.updates);
      }
    },
    startTimer: (state, action: PayloadAction<number>) => {
      state.timer = {
        currentQuestionTimer: action.payload,
        isRunning: true,
        timeRemaining: action.payload,
      };
    },
    updateTimer: (state) => {
      if (state.timer.isRunning && state.timer.timeRemaining > 0) {
        state.timer.timeRemaining -= 1;
      }
    },
    stopTimer: (state) => {
      state.timer.isRunning = false;
    },
    submitAnswer: (state, action: PayloadAction<Answer>) => {
      state.currentInterview.answers.push(action.payload);
      state.timer.isRunning = false;
    },
    addScore: (state, action: PayloadAction<QuestionScore>) => {
      state.scores.push(action.payload);
    },
    nextQuestion: (state) => {
      state.currentInterview.currentQuestionIndex += 1;
    },
    completeInterview: (state, action: PayloadAction<InterviewSummary>) => {
      state.currentInterview.isActive = false;
      state.finalSummary = action.payload;
    },
    resetInterview: (state) => {
      state.currentInterview = initialState.currentInterview;
      state.chatHistory = [];
      state.scores = [];
      state.finalSummary = null;
      state.timer = initialState.timer;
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
  setProfile,
  setUploadProgress,
  setUploading,
  startInterview,
  addChatMessage,
  updateChatMessage,
  startTimer,
  updateTimer,
  stopTimer,
  submitAnswer,
  addScore,
  nextQuestion,
  completeInterview,
  resetInterview,
  setLoading,
  setError,
} = intervieweeSlice.actions;

export default intervieweeSlice.reducer;