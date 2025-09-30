import React from 'react';
import { Modal, Button, Typography, Space, Progress } from 'antd';
import { PlayCircleOutlined, ReloadOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { setModal } from '../../store/slices/uiSlice';
import { resetInterview } from '../../store/slices/intervieweeSlice';

const { Title, Text } = Typography;

const WelcomeBackModal: React.FC = () => {
  const dispatch = useDispatch();
  const { modals } = useSelector((state: RootState) => state.ui);
  const { currentInterview } = useSelector((state: RootState) => state.interviewee);

  const handleResume = () => {
    dispatch(setModal({ modal: 'welcomeBack', open: false }));
  };

  const handleRestart = () => {
    dispatch(resetInterview());
    dispatch(setModal({ modal: 'welcomeBack', open: false }));
  };

  const progress = currentInterview.questions.length > 0 
    ? ((currentInterview.currentQuestionIndex + 1) / currentInterview.questions.length) * 100 
    : 0;

  return (
    <Modal
      open={modals.welcomeBack}
      onCancel={() => dispatch(setModal({ modal: 'welcomeBack', open: false }))}
      footer={null}
      centered
      width={500}
      style={{ borderRadius: '16px' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Space direction="vertical" size="large" style={{ width: '100%', textAlign: 'center' }}>
          <div>
            <Title level={3} style={{ marginBottom: '8px', color: '#1E40AF' }}>
              Welcome Back!
            </Title>
            <Text type="secondary" style={{ fontSize: '16px' }}>
              You have an unfinished interview session
            </Text>
          </div>

          <div style={{ padding: '20px', background: '#f8fafc', borderRadius: '12px' }}>
            <Text strong style={{ display: 'block', marginBottom: '12px' }}>
              Interview Progress
            </Text>
            <Progress
              percent={progress}
              strokeColor="#2563EB"
              style={{ marginBottom: '8px' }}
            />
            <Text type="secondary">
              Question {currentInterview.currentQuestionIndex + 1} of {currentInterview.questions.length}
            </Text>
          </div>

          <Space size="middle">
            <Button
              icon={<ReloadOutlined />}
              onClick={handleRestart}
              size="large"
              style={{
                borderRadius: '8px',
                padding: '0 24px',
                height: '48px',
              }}
            >
              Start New Interview
            </Button>
            
            <Button
              type="primary"
              icon={<PlayCircleOutlined />}
              onClick={handleResume}
              size="large"
              style={{
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
                border: 'none',
                padding: '0 32px',
                height: '48px',
                fontSize: '16px',
                fontWeight: 600,
              }}
            >
              Resume Interview
            </Button>
          </Space>
        </Space>
      </motion.div>
    </Modal>
  );
};

export default WelcomeBackModal;