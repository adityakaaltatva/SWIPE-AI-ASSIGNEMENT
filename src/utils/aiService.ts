import { Question, QuestionScore, InterviewSummary } from '../store/slices/intervieweeSlice';
import { v4 as uuidv4 } from 'uuid';

// Mock AI service - replace with real AI integration later
export class AIService {
  private static questionBanks = {
    easy: [
      "Tell me about yourself and your background.",
      "What interests you most about this role?",
      "Describe your greatest strength.",
      "What motivates you in your work?",
      "How do you handle working in a team?",
    ],
    medium: [
      "Describe a challenging project you worked on and how you overcame obstacles.",
      "How do you prioritize tasks when you have multiple deadlines?",
      "Tell me about a time you had to learn a new technology quickly.",
      "How do you handle constructive criticism?",
      "Describe a situation where you had to work with a difficult colleague.",
    ],
    hard: [
      "Design a system that can handle millions of users. Walk me through your architecture.",
      "How would you optimize a slow-performing database query?",
      "Explain how you would implement a real-time chat system.",
      "Describe your approach to debugging a complex production issue.",
      "How would you design a scalable microservices architecture?",
    ],
  };

  static async generateQuestion(difficulty: 'easy' | 'medium' | 'hard'): Promise<Question> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const questions = this.questionBanks[difficulty];
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    
    const timeLimit = difficulty === 'easy' ? 20 : difficulty === 'medium' ? 60 : 120;
    
    return {
      id: uuidv4(),
      text: randomQuestion,
      difficulty,
      timeLimit,
    };
  }

  static async scoreAnswer(question: string, answer: string, difficulty: string): Promise<QuestionScore> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock scoring logic
    const wordCount = answer.trim().split(/\s+/).length;
    const hasKeywords = this.checkKeywords(answer, difficulty);
    
    let baseScore = Math.min(wordCount * 0.5, 50); // Base score from word count
    if (hasKeywords) baseScore += 30; // Bonus for relevant keywords
    if (answer.length > 100) baseScore += 20; // Bonus for detailed answer
    
    const maxScore = difficulty === 'easy' ? 70 : difficulty === 'medium' ? 85 : 100;
    const score = Math.min(Math.max(baseScore, 20), maxScore); // Ensure score is between 20 and maxScore
    
    const feedback = this.generateFeedback(score, difficulty, wordCount);
    
    return {
      questionId: uuidv4(),
      score: Math.round(score),
      feedback,
      maxScore,
    };
  }

  static async generateSummary(questions: Question[], answers: any[], scores: QuestionScore[]): Promise<InterviewSummary> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const totalScore = scores.reduce((sum, score) => sum + score.score, 0);
    const maxScore = scores.reduce((sum, score) => sum + score.maxScore, 0);
    const percentage = Math.round((totalScore / maxScore) * 100);
    
    const strengths = this.generateStrengths(scores);
    const improvements = this.generateImprovements(scores);
    const overallFeedback = this.generateOverallFeedback(percentage);
    
    return {
      totalScore,
      maxScore,
      percentage,
      strengths,
      improvements,
      overallFeedback,
    };
  }

  private static checkKeywords(answer: string, difficulty: string): boolean {
    const keywords = {
      easy: ['experience', 'skills', 'team', 'project', 'work'],
      medium: ['challenge', 'solution', 'problem', 'approach', 'result'],
      hard: ['architecture', 'scalable', 'performance', 'system', 'design'],
    };
    
    const relevantKeywords = keywords[difficulty as keyof typeof keywords] || [];
    return relevantKeywords.some(keyword => 
      answer.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  private static generateFeedback(score: number, difficulty: string, wordCount: number): string {
    if (score >= 80) {
      return `Excellent answer! You demonstrated strong understanding and provided comprehensive details. Your response shows good depth of knowledge for a ${difficulty} level question.`;
    } else if (score >= 60) {
      return `Good answer with solid points. Consider providing more specific examples or details to strengthen your response for ${difficulty} level questions.`;
    } else if (score >= 40) {
      return `Your answer covers the basics but could benefit from more elaboration. Try to include specific examples and demonstrate deeper understanding.`;
    } else {
      return `Your answer needs more development. Consider providing more detailed explanations, specific examples, and showing your thought process more clearly.`;
    }
  }

  private static generateStrengths(scores: QuestionScore[]): string[] {
    const avgScore = scores.reduce((sum, s) => sum + s.score, 0) / scores.length;
    
    const strengths = [];
    if (avgScore >= 70) strengths.push('Strong communication skills');
    if (scores.some(s => s.score >= 80)) strengths.push('Excellent problem-solving approach');
    if (scores.length === 6) strengths.push('Consistent performance across all questions');
    
    return strengths.length > 0 ? strengths : ['Shows potential for growth'];
  }

  private static generateImprovements(scores: QuestionScore[]): string[] {
    const improvements = [];
    const avgScore = scores.reduce((sum, s) => sum + s.score, 0) / scores.length;
    
    if (avgScore < 60) improvements.push('Provide more detailed explanations');
    if (scores.some(s => s.score < 50)) improvements.push('Include specific examples in answers');
    improvements.push('Continue developing technical knowledge');
    
    return improvements;
  }

  private static generateOverallFeedback(percentage: number): string {
    if (percentage >= 85) {
      return 'Outstanding performance! You demonstrated excellent knowledge and communication skills throughout the interview.';
    } else if (percentage >= 70) {
      return 'Strong performance overall. You showed good understanding and provided thoughtful answers to most questions.';
    } else if (percentage >= 55) {
      return 'Decent performance with room for improvement. Focus on providing more detailed answers and specific examples.';
    } else {
      return 'There is significant room for improvement. Consider practicing more detailed responses and developing deeper technical knowledge.';
    }
  }
}