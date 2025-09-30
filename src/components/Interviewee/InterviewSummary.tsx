import React, { useEffect, useState } from 'react';
import { Card, Typography, Button, Space, Progress, Statistic, Row, Col, List } from 'antd';
import { TrophyOutlined, ReloadOutlined, DashboardOutlined, CheckCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { resetInterview } from '../../store/slices/intervieweeSlice';
import { addCandidate } from '../../store/slices/candidatesSlice';
import { setCurrentTab } from '../../store/slices/uiSlice';
import { v4 as uuidv4 } from 'uuid';

const { Title, Text, Paragraph } = Typography;

interface InterviewSummaryProps {
  onRestart: () => void;
}

const InterviewSummary: React.FC<InterviewSummaryProps> = ({ onRestart }) => {
  const dispatch = useDispatch();
  const { finalSummary, currentInterview, scores, profile } = useSelector(
    (state: RootState) => state.interviewee
  );
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    if (finalSummary) {
      // Animate score counter
      const duration = 2000;
      const steps = 60;
      const increment = finalSummary.percentage / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= finalSummary.percentage) {
          setAnimatedScore(finalSummary.percentage);
          clearInterval(timer);
        } else {
          setAnimatedScore(Math.floor(current));
        }
      }, duration / steps);

      // Save candidate data
      const candidateData = {
        id: uuidv4(),
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        finalScore: finalSummary.percentage,
        status: 'completed' as const,
        lastActive: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        questions: currentInterview.questions,
        answers: currentInterview.answers,
        scores: scores,
        summary: finalSummary,
      };

      dispatch(addCandidate(candidateData));

      return () => clearInterval(timer);
    }
  }, [finalSummary, dispatch, profile, currentInterview, scores]);

  const handleRestart = () => {
    dispatch(resetInterview());
    onRestart();
  };

  const handleViewDashboard = () => {
    dispatch(setCurrentTab('interviewer'));
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return '#10B981';
    if (score >= 70) return '#3B82F6';
    if (score >= 55) return '#F59E0B';
    return '#EF4444';
  };

  const getScoreStatus = (score: number) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 55) return 'Average';
    return 'Needs Improvement';
  };

  if (!finalSummary) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <Title level={3}>Generating your interview summary...</Title>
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
        }}
        bodyStyle={{ padding: '40px' }}
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* Header */}
          <div style={{ textAlign: 'center' }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <TrophyOutlined 
                style={{ 
                  fontSize: '64px', 
                  color: getScoreColor(finalSummary.percentage),
                  marginBottom: '16px'
                }} 
              />
            </motion.div>
            <Title level={2} style={{ marginBottom: '8px', color: '#1E40AF' }}>
              Interview Complete!
            </Title>
            <Text type="secondary" style={{ fontSize: '16px' }}>
              Here's your performance summary
            </Text>
          </div>

          {/* Score Display */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card
              style={{
                background: `linear-gradient(135deg, ${getScoreColor(finalSummary.percentage)}15 0%, ${getScoreColor(finalSummary.percentage)}25 100%)`,
                border: `1px solid ${getScoreColor(finalSummary.percentage)}40`,
                borderRadius: '12px',
                textAlign: 'center',
              }}
            >
              <Row gutter={24}>
                <Col span={12}>
                  <Statistic
                    title="Overall Score"
                    value={animatedScore}
                    suffix="%"
                    valueStyle={{
                      color: getScoreColor(finalSummary.percentage),
                      fontSize: '48px',
                      fontWeight: 700,
                    }}
                  />
                  <Text strong style={{ color: getScoreColor(finalSummary.percentage) }}>
                    {getScoreStatus(finalSummary.percentage)}
                  </Text>
                </Col>
                <Col span={12}>
                  <Statistic
                    title="Points Earned"
                    value={finalSummary.totalScore}
                    suffix={`/ ${finalSummary.maxScore}`}
                    valueStyle={{
                      color: '#64748B',
                      fontSize: '24px',
                      fontWeight: 600,
                    }}
                  />
                  <Progress
                    percent={finalSummary.percentage}
                    showInfo={false}
                    strokeColor={getScoreColor(finalSummary.percentage)}
                    style={{ marginTop: '8px' }}
                  />
                </Col>
              </Row>
            </Card>
          </motion.div>

          {/* Performance Breakdown */}
          <Row gutter={24}>
            <Col span={12}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.4 }}
              >
                <Card
                  title={
                    <span style={{ color: '#10B981' }}>
                      <CheckCircleOutlined /> Strengths
                    </span>
                  }
                  style={{ height: '200px', borderRadius: '12px' }}
                  bodyStyle={{ padding: '16px' }}
                >
                  <List
                    size="small"
                    dataSource={finalSummary.strengths}
                    renderItem={(item) => (
                      <List.Item style={{ padding: '4px 0', border: 'none' }}>
                        <Text style={{ fontSize: '14px' }}>• {item}</Text>
                      </List.Item>
                    )}
                  />
                </Card>
              </motion.div>
            </Col>
            <Col span={12}>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.4 }}
              >
                <Card
                  title={
                    <span style={{ color: '#F59E0B' }}>
                      <ExclamationCircleOutlined /> Areas for Improvement
                    </span>
                  }
                  style={{ height: '200px', borderRadius: '12px' }}
                  bodyStyle={{ padding: '16px' }}
                >
                  <List
                    size="small"
                    dataSource={finalSummary.improvements}
                    renderItem={(item) => (
                      <List.Item style={{ padding: '4px 0', border: 'none' }}>
                        <Text style={{ fontSize: '14px' }}>• {item}</Text>
                      </List.Item>
                    )}
                  />
                </Card>
              </motion.div>
            </Col>
          </Row>

          {/* Overall Feedback */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.4 }}
          >
            <Card
              title="AI Feedback"
              style={{ borderRadius: '12px' }}
              bodyStyle={{ padding: '20px' }}
            >
              <Paragraph style={{ fontSize: '16px', lineHeight: '1.6', margin: 0 }}>
                {finalSummary.overallFeedback}
              </Paragraph>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.4 }}
            style={{ textAlign: 'center', marginTop: '32px' }}
          >
            <Space size="middle">
              <Button
                icon={<DashboardOutlined />}
                onClick={handleViewDashboard}
                size="large"
                style={{
                  borderRadius: '8px',
                  padding: '0 24px',
                  height: '48px',
                  borderColor: '#2563EB',
                  color: '#2563EB',
                }}
              >
                View Dashboard
              </Button>
              
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                onClick={handleRestart}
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
                className="hover:shadow-lg"
              >
                Take Another Interview
              </Button>
            </Space>
          </motion.div>
        </Space>
      </Card>

      {/* Confetti effect for high scores */}
      {finalSummary.percentage >= 85 && (
        <style>{`
          @keyframes confetti {
            0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
          }
        `}</style>
      )}
    </motion.div>
  );
};

export default InterviewSummary;