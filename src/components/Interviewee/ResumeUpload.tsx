import React, { useState, useCallback } from 'react';
import { Upload, Card, Typography, Progress, Button, Space, Alert } from 'antd';
import { InboxOutlined, FileTextOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { setProfile, setUploadProgress, setUploading } from '../../store/slices/intervieweeSlice';
import { ResumeParser } from '../../utils/resumeParser';

const { Dragger } = Upload;
const { Title, Text } = Typography;

interface ResumeUploadProps {
  onNext: () => void;
}

const ResumeUpload: React.FC<ResumeUploadProps> = ({ onNext }) => {
  const dispatch = useDispatch();
  const { profile, uploadProgress, isUploading } = useSelector((state: RootState) => state.interviewee);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileUpload = useCallback(async (file: File) => {
    setUploadError(null);
    
    // Validate file
    const validation = ResumeParser.validateFile(file);
    if (!validation.isValid) {
      setUploadError(validation.error!);
      return false;
    }

    dispatch(setUploading(true));
    dispatch(setUploadProgress(0));

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        currentProgress += Math.random() * 20;
        const newProgress = currentProgress >= 90 ? 90 : currentProgress;
        dispatch(setUploadProgress(newProgress));
      }, 200);

      // Parse resume
      const parsedData = await ResumeParser.parseFile(file);
      
      clearInterval(progressInterval);
      dispatch(setUploadProgress(100));

      // Update profile with parsed data
      dispatch(setProfile({
        name: parsedData.name,
        email: parsedData.email,
        phone: parsedData.phone,
        resumeFile: file,
        resumeText: parsedData.fullText,
      }));

      setTimeout(() => {
        dispatch(setUploading(false));
      }, 500);

    } catch (error) {
      dispatch(setUploading(false));
      dispatch(setUploadProgress(0));
      setUploadError(error instanceof Error ? error.message : 'Failed to parse resume');
    }

    return false; // Prevent default upload
  }, [dispatch]);

  const uploadProps = {
    name: 'resume',
    multiple: false,
    accept: '.pdf,.docx',
    beforeUpload: handleFileUpload,
    showUploadList: false,
    onDragEnter: () => setIsDragOver(true),
    onDragLeave: () => setIsDragOver(false),
    onDrop: () => setIsDragOver(false),
  };

  const hasResumeData = profile.name || profile.email || profile.phone;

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
          <div style={{ textAlign: 'center' }}>
            <Title level={2} style={{ marginBottom: '8px', color: '#1E40AF' }}>
              Upload Your Resume
            </Title>
            <Text type="secondary" style={{ fontSize: '16px' }}>
              Upload your resume to get started with the AI interview
            </Text>
          </div>

          <AnimatePresence mode="wait">
            {!hasResumeData ? (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Dragger
                  {...uploadProps}
                  style={{
                    borderRadius: '12px',
                    border: isDragOver ? '2px solid #2563EB' : '2px dashed #d9d9d9',
                    backgroundColor: isDragOver ? '#f0f7ff' : '#fafafa',
                    transition: 'all 0.3s ease',
                    padding: '40px 20px',
                  }}
                >
                  <motion.div
                    animate={isDragOver ? { scale: 1.05 } : { scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="ant-upload-drag-icon">
                      <InboxOutlined 
                        style={{ 
                          fontSize: '48px', 
                          color: isDragOver ? '#2563EB' : '#64748B' 
                        }} 
                      />
                    </p>
                    <p className="ant-upload-text" style={{ fontSize: '18px', fontWeight: 500 }}>
                      Drag and drop your resume here
                    </p>
                    <p className="ant-upload-hint" style={{ fontSize: '14px' }}>
                      Or click to browse • PDF, DOCX (max 10MB)
                    </p>
                  </motion.div>
                </Dragger>

                {isUploading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginTop: '20px' }}
                  >
                    <Progress
                      percent={Math.round(uploadProgress)}
                      status="active"
                      strokeColor={{
                        '0%': '#2563EB',
                        '100%': '#1E40AF',
                      }}
                      style={{ marginBottom: '8px' }}
                    />
                    <Text type="secondary">Parsing your resume...</Text>
                  </motion.div>
                )}

                {uploadError && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{ marginTop: '16px' }}
                  >
                    <Alert
                      message={uploadError}
                      type="error"
                      showIcon
                      style={{ borderRadius: '8px' }}
                    />
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <Card
                  style={{
                    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                    border: '1px solid #bae6fd',
                    borderRadius: '12px',
                  }}
                >
                  <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                    <div style={{ textAlign: 'center' }}>
                      <CheckCircleOutlined 
                        style={{ 
                          fontSize: '48px', 
                          color: '#10B981',
                          marginBottom: '16px' 
                        }} 
                      />
                      <Title level={4} style={{ margin: 0, color: '#1E40AF' }}>
                        Resume Uploaded Successfully!
                      </Title>
                    </div>

                    <div style={{ background: '#fff', padding: '20px', borderRadius: '8px' }}>
                      <Space direction="vertical" size="small" style={{ width: '100%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <FileTextOutlined style={{ color: '#64748B' }} />
                          <Text strong>Extracted Information:</Text>
                        </div>
                        
                        <div style={{ paddingLeft: '24px' }}>
                          <p style={{ margin: '4px 0' }}>
                            <Text strong>Name:</Text> {profile.name || 'Not found'}
                          </p>
                          <p style={{ margin: '4px 0' }}>
                            <Text strong>Email:</Text> {profile.email || 'Not found'}
                          </p>
                          <p style={{ margin: '4px 0' }}>
                            <Text strong>Phone:</Text> {profile.phone || 'Not found'}
                          </p>
                        </div>
                      </Space>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '20px' }}>
                      <Button
                        type="primary"
                        size="large"
                        onClick={onNext}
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
                        Continue to Profile
                      </Button>
                    </div>
                  </Space>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </Space>
      </Card>
    </motion.div>
  );
};

export default ResumeUpload;