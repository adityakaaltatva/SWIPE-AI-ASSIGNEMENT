import React from 'react';
import { Modal, Typography, Space, Card, Row, Col, Statistic, Progress, List, Button, Collapse, Badge } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, TrophyOutlined, ClockCircleOutlined, DownloadOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { setSelectedCandidate } from '../../store/slices/candidatesSlice';
import { setModal } from '../../store/slices/uiSlice';
import { format } from 'date-fns';

const { Title, Text } = Typography;
const { Panel } = Collapse;

const CandidateDetailModal: React.FC = () => {
  const dispatch = useDispatch();
  const { modals } = useSelector((state: RootState) => state.ui);
  const { selectedCandidate } = useSelector((state: RootState) => state.candidates);

  const handleClose = () => {
    dispatch(setModal({ modal: 'candidateDetail', open: false }));
    dispatch(setSelectedCandidate(null));
  };

  const handleExport = () => {
    if (!selectedCandidate) return;
    
    // Create transcript content
    const transcript = `
SWIPE Interview Transcript
========================

Candidate: ${selectedCandidate.name}
Email: ${selectedCandidate.email}
Phone: ${selectedCandidate.phone}
Date: ${format(new Date(selectedCandidate.createdAt), 'PPP')}
Final Score: ${selectedCandidate.finalScore}%

Questions & Answers:
${selectedCandidate.questions.map((q, index) => {
  const answer = selectedCandidate.answers.find(a => a.questionId === q.id);
  const score = selectedCandidate.scores.find(s => s.questionId === q.id);
  
  return `
Question ${index + 1} (${q.difficulty.toUpperCase()}):
${q.text}

Answer:
${answer?.text || 'No answer provided'}

Score: ${score?.score || 0}/${score?.maxScore || 100}
Feedback: ${score?.feedback || 'No feedback available'}
Time Spent: ${answer?.timeSpent || 0} seconds
`;
}).join('\n')}

Summary:
${selectedCandidate.summary?.overallFeedback || 'No summary available'}
    `.trim();

    // Download as text file
    const blob = new Blob([transcript], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedCandidate.name.replace(/\s+/g, '_')}_interview_transcript.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return '#10B981';
    if (score >= 70) return '#3B82F6';
    if (score >= 55) return '#F59E0B';
    return '#EF4444';
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '#10B981';
      case 'medium': return '#F59E0B';
      case 'hard': return '#EF4444';
      default: return '#64748B';
    }
  };

  if (!selectedCandidate) return null;

  return (
    <Modal
      open={modals.candidateDetail}
      onCancel={handleClose}
      footer={null}
      width={900}
      style={{ top: 20 }}
      bodyStyle={{ maxHeight: '80vh', overflowY: 'auto' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Space direction="vertical" size="small">
              <Title level={3} style={{ margin: 0 }}>
                {selectedCandidate.name}
              </Title>
              <Space>
                <Text type="secondary">
                  <MailOutlined /> {selectedCandidate.email}
                </Text>
                <Text type="secondary">
                  <PhoneOutlined /> {selectedCandidate.phone}
                </Text>
              </Space>
            </Space>
            
            <Button
              icon={<DownloadOutlined />}
              onClick={handleExport}
              type="primary"
              style={{
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
                border: 'none',
              }}
            >
              Export Transcript
            </Button>
          </div>

          {/* Score Overview */}
          <Card style={{ borderRadius: '12px' }}>
            <Row gutter={24}>
              <Col span={8}>
                <Statistic
                  title="Final Score"
                  value={selectedCandidate.finalScore}
                  suffix="%"
                  valueStyle={{
                    color: getScoreColor(selectedCandidate.finalScore),
                    fontSize: '32px',
                    fontWeight: 700,
                  }}
                />
                <Progress
                  percent={selectedCandidate.finalScore}
                  showInfo={false}
                  strokeColor={getScoreColor(selectedCandidate.finalScore)}
                  style={{ marginTop: '8px' }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Questions Answered"
                  value={selectedCandidate.answers.length}
                  suffix={`/ ${selectedCandidate.questions.length}`}
                  valueStyle={{ color: '#64748B' }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Interview Date"
                  value={format(new Date(selectedCandidate.createdAt), 'MMM dd, yyyy')}
                  valueStyle={{ color: '#64748B', fontSize: '16px' }}
                />
              </Col>
            </Row>
          </Card>

          {/* Interview Transcript */}
          <Card title="Interview Transcript" style={{ borderRadius: '12px' }}>
            <Collapse ghost>
              {selectedCandidate.questions.map((question, index) => {
                const answer = selectedCandidate.answers.find(a => a.questionId === question.id);
                const score = selectedCandidate.scores.find(s => s.questionId === question.id);
                
                return (
                  <Panel
                    header={
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <Space>
                          <Text strong>Question {index + 1}</Text>
                          <Badge
                            color={getDifficultyColor(question.difficulty)}
                            text={question.difficulty.toUpperCase()}
                          />
                        </Space>
                        {score && (
                          <Text strong style={{ color: getScoreColor((score.score / score.maxScore) * 100) }}>
                            {score.score}/{score.maxScore}
                          </Text>
                        )}
                      </div>
                    }
                    key={question.id}
                  >
                    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                      <div>
                        <Text strong style={{ display: 'block', marginBottom: '8px' }}>
                          Question:
                        </Text>
                        <Text>{question.text}</Text>
                      </div>
                      
                      <div>
                        <Text strong style={{ display: 'block', marginBottom: '8px' }}>
                          Answer:
                        </Text>
                        <div style={{ 
                          background: '#f8fafc', 
                          padding: '12px', 
                          borderRadius: '8px',
                          border: '1px solid #e2e8f0'
                        }}>
                          <Text style={{ whiteSpace: 'pre-wrap' }}>
                            {answer?.text || 'No answer provided'}
                          </Text>
                        </div>
                      </div>

                      {score && (
                        <div>
                          <Text strong style={{ display: 'block', marginBottom: '8px' }}>
                            AI Feedback:
                          </Text>
                          <div style={{ 
                            background: '#f0f9ff', 
                            padding: '12px', 
                            borderRadius: '8px',
                            border: '1px solid #bae6fd'
                          }}>
                            <Text>{score.feedback}</Text>
                          </div>
                        </div>
                      )}

                      {answer && (
                        <div style={{ display: 'flex', gap: '24px' }}>
                          <Text type="secondary">
                            <ClockCircleOutlined /> Time spent: {answer.timeSpent}s
                          </Text>
                          <Text type="secondary">
                            Time limit: {question.timeLimit}s
                          </Text>
                        </div>
                      )}
                    </Space>
                  </Panel>
                );
              })}
            </Collapse>
          </Card>

          {/* Summary */}
          {selectedCandidate.summary && (
            <Card title="AI Summary" style={{ borderRadius: '12px' }}>
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <div>
                  <Text strong style={{ display: 'block', marginBottom: '8px' }}>
                    Overall Feedback:
                  </Text>
                  <Text style={{ fontSize: '16px', lineHeight: '1.6' }}>
                    {selectedCandidate.summary.overallFeedback}
                  </Text>
                </div>

                <Row gutter={24}>
                  <Col span={12}>
                    <Text strong style={{ display: 'block', marginBottom: '8px', color: '#10B981' }}>
                      Strengths:
                    </Text>
                    <List
                      size="small"
                      dataSource={selectedCandidate.summary.strengths}
                      renderItem={(item) => (
                        <List.Item style={{ padding: '4px 0', border: 'none' }}>
                          <Text>• {item}</Text>
                        </List.Item>
                      )}
                    />
                  </Col>
                  <Col span={12}>
                    <Text strong style={{ display: 'block', marginBottom: '8px', color: '#F59E0B' }}>
                      Areas for Improvement:
                    </Text>
                    <List
                      size="small"
                      dataSource={selectedCandidate.summary.improvements}
                      renderItem={(item) => (
                        <List.Item style={{ padding: '4px 0', border: 'none' }}>
                          <Text>• {item}</Text>
                        </List.Item>
                      )}
                    />
                  </Col>
                </Row>
              </Space>
            </Card>
          )}
        </Space>
      </motion.div>
    </Modal>
  );
};

export default CandidateDetailModal;