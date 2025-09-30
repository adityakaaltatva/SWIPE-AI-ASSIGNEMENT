import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { setModal } from '../store/slices/uiSlice';
import ResumeUpload from '../components/Interviewee/ResumeUpload';
import ProfileConfirmation from '../components/Interviewee/ProfileConfirmation';
import InterviewChat from '../components/Interviewee/InterviewChat';
import InterviewSummary from '../components/Interviewee/InterviewSummary';

type IntervieweeStep = 'upload' | 'profile' | 'interview' | 'summary';

const IntervieweePage: React.FC = () => {
  const dispatch = useDispatch();
  const { currentInterview, finalSummary } = useSelector((state: RootState) => state.interviewee);
  const [currentStep, setCurrentStep] = useState<IntervieweeStep>('upload');

  useEffect(() => {
    // Check for unfinished interview
    if (currentInterview.isActive && currentInterview.questions.length > 0) {
      if (currentInterview.currentQuestionIndex < currentInterview.questions.length) {
        dispatch(setModal({ modal: 'welcomeBack', open: true }));
        setCurrentStep('interview');
      }
    } else if (finalSummary) {
      setCurrentStep('summary');
    }
  }, [currentInterview, finalSummary, dispatch]);

  const handleStepChange = (step: IntervieweeStep) => {
    setCurrentStep(step);
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -20 }
  };

  const pageTransition = {
    type: 'just',
    ease: 'anticipate',
    duration: 0.4
  };

  return (
    <div style={{ padding: '24px', minHeight: '600px' }}>
      <AnimatePresence mode="wait">
        {currentStep === 'upload' && (
          <motion.div
            key="upload"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <ResumeUpload onNext={() => handleStepChange('profile')} />
          </motion.div>
        )}

        {currentStep === 'profile' && (
          <motion.div
            key="profile"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <ProfileConfirmation
              onNext={() => handleStepChange('interview')}
              onBack={() => handleStepChange('upload')}
            />
          </motion.div>
        )}

        {currentStep === 'interview' && (
          <motion.div
            key="interview"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <InterviewChat onComplete={() => handleStepChange('summary')} />
          </motion.div>
        )}

        {currentStep === 'summary' && (
          <motion.div
            key="summary"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <InterviewSummary onRestart={() => handleStepChange('upload')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IntervieweePage;