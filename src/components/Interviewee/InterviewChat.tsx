import React, { useState, useEffect, useRef } from 'react';
import { Card, Input, Button, Typography, Space, Badge, Progress } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import {
  addChatMessage,
  updateChatMessage,
  startTimer,
  updateTimer,
  stopTimer,
  submitAnswer,
  addScore,
  nextQuestion,
  completeInterview,
  startInterview,
} from '../../store/slices/intervieweeSlice';
import { addNotification } from '../../store/slices/uiSlice';
import { AIService } from '../../utils/aiService';
import { v4 as uuidv4 } from 'uuid';
import ChatMessage from './ChatMessage';
import TimerComponent from '../Common/TimerComponent';

const { TextArea } = Input;
const { Title, Text } = Typography;

interface InterviewChatProps {
  onComplete: () => void;
}

const InterviewChat: React.FC<InterviewChatProps> = ({ onComplete }) => {
  const dispatch = useDispatch();
  const { currentInterview, chatHistory, timer, scores } = useSelector(
    (state: RootState) => state.interviewee
  );
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentQuestion = currentInterview.questions[currentInterview.currentQuestionIndex];
  const isLastQuestion = currentInterview.currentQuestionIndex === currentInterview.questions.length - 1;

  useEffect(() => {
    if (!currentInterview.isActive) {
      initializeInterview();
    }
  }, []);

  useEffect(() => {
    if (timer.isRunning) {
      timerRef.current = setInterval(() => {
        dispatch(updateTimer());
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [timer.isRunning, dispatch]);

  useEffect(() => {
    if (timer.timeRemaining === 0 && timer.isRunning) {
      handleAutoSubmit();
    }
  }, [timer.timeRemaining, timer.isRunning]);

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const initializeInterview = async () => {
    const questions = [];
    
    // Generate 6 questions: 2 easy, 2 medium, 2 hard
    const difficulties: Array<'easy' | 'medium' | 'hard'> = ['easy', 'easy', 'medium', 'medium', 'hard', 'hard'];
    
    for (const difficulty of difficulties) {
      const question = await AIService.generateQuestion(difficulty);
      questions.push(question);
    }

    dispatch(startInterview({
      sessionId: uuidv4(),
      questions,
    }));

    // Start with first question
    setTimeout(() => {
      presentQuestion(questions[0]);
    }, 1000);
  };

  const presentQuestion = (question: any) => {
    const aiMessageId = uuidv4();
    
    // Add typing indicator
    dispatch(addChatMessage({
      id: aiMessageId,
      type: 'ai',
      content: '',
      timestamp: new Date().toISOString(),
      isTyping: true,
    }));

    // Simulate typing delay
    setTimeout(() => {
      dispatch(updateChatMessage({
        id: aiMessageId,
        updates: {
          content: question.text,
          isTyping: false,
        },
      }));

      // Start timer
      dispatch(startTimer(question.timeLimit));
    }, 2000);
  };

  const handleSubmit = async () => {
    if (!currentAnswer.trim() || isSubmitting) return;

    setIsSubmitting(true);
    dispatch(stopTimer());

    const answer = {
      questionId: currentQuestion.id,
      text: currentAnswer,
      submittedAt: new Date().toISOString(),
      timeSpent: currentQuestion.timeLimit - timer.timeRemaining,
    };

    // Add user message
    dispatch(addChatMessage({
      id: uuidv4(),
      type: 'user',
      content: currentAnswer,
      timestamp: new Date().toISOString(),
    }));

    dispatch(submitAnswer(answer));
    setCurrentAnswer('');

    // Get AI score
    try {
      const score = await AIService.scoreAnswer(
        currentQuestion.text,
        currentAnswer,
        currentQuestion.difficulty
      );
      
      dispatch(addScore(score));

      // Add AI feedback message
      dispatch(addChatMessage({
        id: uuidv4(),
        type: 'ai',
        content: `Score: ${score.score}/${score.maxScore}\n\n${score.feedback}`,
        timestamp: new Date().toISOString(),
      }));

      // Move to next question or complete interview
      if (isLastQuestion) {
        await completeInterviewProcess();
      } else {
        dispatch(nextQuestion());
        const nextQ = currentInterview.questions[currentInterview.currentQuestionIndex + 1];
        setTimeout(() => {
          presentQuestion(nextQ);
        }, 3000);
      }
    } catch (error) {
      dispatch(addNotification({
        id: uuidv4(),
        type: 'error',
        title: 'Error',
        message: 'Failed to score answer. Please try again.',
      }));
    }

    setIsSubmitting(false);
  };

  const handleAutoSubmit = () => {
    if (currentAnswer.trim()) {
      handleSubmit();
    } else {
      dispatch(addNotification({
        id: uuidv4(),
        type: 'warning',
        title: 'Time\'s Up!',
        message: 'Moving to next question...',
      }));
      
      if (!isLastQuestion) {
        dispatch(nextQuestion());
        const nextQ = currentInterview.questions[currentInterview.currentQuestionIndex + 1];
        setTimeout(() => {
          presentQuestion(nextQ);
        }, 2000);
      } else {
        completeInterviewProcess();
      }
    }
  };

  const completeInterviewProcess = async () => {
    try {
      const summary = await AIService.generateSummary(
        currentInterview.questions,
        currentInterview.answers,
        scores
      );
      
      dispatch(completeInterview(summary));
      onComplete();
    } catch (error) {
      dispatch(addNotification({
        id: uuidv4(),
        type: 'error',
        title: 'Error',
        message: 'Failed to generate summary. Please try again.',
      }));
    }
  };

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  const getTimerColor = () => {
    const percentage = (timer.timeRemaining / currentQuestion?.timeLimit) * 100;
    if (percentage > 50) return '#10B981';
    if (percentage > 25) return '#F59E0B';
    return '#EF4444';
  };

  if (!currentQuestion) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <Title level={3}>Preparing your interview...</Title>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card
        style={{
          maxWidth: 800,
          margin: '0 auto',
          borderRadius: '16px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
          height: '80vh',
          display: 'flex',
          flexDirection: 'column',
        }}
        bodyStyle={{ padding: 0, height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid #f0f0f0',
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Space>
              <Text strong style={{ fontSize: '16px' }}>
                Question {currentInterview.currentQuestionIndex + 1} of {currentInterview.questions.length}
              </Text>
              <Badge
                color={
                  currentQuestion.difficulty === 'easy'
                    ? '#10B981'
                    : currentQuestion.difficulty === 'medium'
                    ? '#F59E0B'
                    : '#EF4444'
                }
                text={currentQuestion.difficulty.toUpperCase()}
              />
            </Space>
            
            <TimerComponent
              timeRemaining={timer.timeRemaining}
              totalTime={currentQuestion.timeLimit}
              color={getTimerColor()}
            />
          </div>
          
          <Progress
            percent={((currentInterview.currentQuestionIndex + 1) / currentInterview.questions.length) * 100}
            showInfo={false}
            strokeColor="#2563EB"
            style={{ marginTop: '12px' }}
          />
        </div>

        {/* Chat Area */}
        <div
          ref={chatContainerRef}
          style={{
            flex: 1,
            padding: '20px',
            overflowY: 'auto',
            background: '#fafafa',
          }}
        >
          <AnimatePresence>
            {chatHistory.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <div
          style={{
            padding: '20px',
            borderTop: '1px solid #f0f0f0',
            background: '#fff',
          }}
        >
          <Space.Compact style={{ width: '100%' }}>
            <TextArea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Type your answer here..."
              autoSize={{ minRows: 2, maxRows: 4 }}
              disabled={!timer.isRunning || isSubmitting}
              style={{
                borderRadius: '8px 0 0 8px',
                resize: 'none',
              }}
              onPressEnter={(e) => {
                if (e.shiftKey) return;
                e.preventDefault();
                handleSubmit();
              }}
            />
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={handleSubmit}
              loading={isSubmitting}
              disabled={!currentAnswer.trim() || !timer.isRunning}
              style={{
                height: 'auto',
                borderRadius: '0 8px 8px 0',
                background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
                border: 'none',
              }}
            >
              Submit
            </Button>
          </Space.Compact>
          
          <div style={{ marginTop: '8px', textAlign: 'center' }}>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              Press Enter to submit • Shift+Enter for new line
            </Text>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default InterviewChat;