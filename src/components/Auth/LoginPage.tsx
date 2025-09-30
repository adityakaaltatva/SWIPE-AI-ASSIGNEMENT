import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, Typography, Alert, Space } from 'antd';
import { UserOutlined, LockOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { loginStart, loginSuccess, loginFailure, clearError } from '../../store/slices/authSlice';

const { Title, Text } = Typography;

const LoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const { isLoading, error, loginAttempts } = useSelector((state: RootState) => state.auth);
  const [form] = Form.useForm();
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Clear error when component mounts
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = async (values: { username: string; password: string }) => {
    dispatch(loginStart());
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Hardcoded credentials check
    if (values.username === 'admin' && values.password === 'admin') {
      setShowSuccess(true);
      
      setTimeout(() => {
        dispatch(loginSuccess({ 
          username: values.username, 
          role: 'interviewee' // Default role
        }));
      }, 1000);
    } else {
      dispatch(loginFailure('Invalid username or password'));
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.4, 
        ease: "easeOut" 
      }
    },
    success: {
      scale: 1.02,
      transition: { duration: 0.2 }
    }
  };

  const backgroundVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <motion.div
      variants={backgroundVariants}
      initial="hidden"
      animate="visible"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate={showSuccess ? "success" : "visible"}
      >
        <Card
          style={{
            width: 400,
            borderRadius: '16px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
            border: 'none',
          }}
          bodyStyle={{ padding: '40px' }}
        >
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <div style={{ textAlign: 'center' }}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <Title 
                  level={1} 
                  style={{ 
                    margin: '0 0 8px 0',
                    background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: 700,
                    fontSize: '36px',
                    letterSpacing: '2px'
                  }}
                >
                  SWIPE
                </Title>
              </motion.div>
              <Text type="secondary" style={{ fontSize: '16px' }}>
                AI-Powered Interview Assistant
              </Text>
            </div>

            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ 
                    opacity: 1, 
                    x: 0,
                    transition: { type: "spring", stiffness: 300, damping: 20 }
                  }}
                  exit={{ opacity: 0, x: 10 }}
                  style={{ 
                    animation: loginAttempts > 1 ? 'shake 0.5s ease-in-out' : 'none' 
                  }}
                >
                  <Alert
                    message={error}
                    type="error"
                    showIcon
                    style={{ borderRadius: '8px' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <Alert
                    message="Login Successful!"
                    description="Redirecting to dashboard..."
                    type="success"
                    showIcon
                    style={{ borderRadius: '8px' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <Form
              form={form}
              onFinish={handleSubmit}
              layout="vertical"
              size="large"
            >
              <Form.Item
                name="username"
                rules={[{ required: true, message: 'Please enter your username' }]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#64748B' }} />}
                  placeholder="Username"
                  style={{ 
                    borderRadius: '8px',
                    transition: 'all 0.2s ease'
                  }}
                  className="hover:border-blue-400 focus:border-blue-500"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[{ required: true, message: 'Please enter your password' }]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#64748B' }} />}
                  placeholder="Password"
                  iconRender={(visible: any) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  style={{ 
                    borderRadius: '8px',
                    transition: 'all 0.2s ease'
                  }}
                  className="hover:border-blue-400 focus:border-blue-500"
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: '16px' }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isLoading}
                  block
                  style={{
                    height: '48px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
                    border: 'none',
                    fontSize: '16px',
                    fontWeight: 600,
                    transition: 'all 0.2s ease',
                  }}
                  className="hover:shadow-lg"
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
              </Form.Item>
            </Form>

            <div style={{ textAlign: 'center' }}>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                Demo credentials: admin / admin
              </Text>
            </div>
          </Space>
        </Card>
      </motion.div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        .ant-input:focus,
        .ant-input-password:focus {
          box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1);
        }
        
        .ant-btn-primary:hover {
          transform: translateY(-1px);
        }
      `}</style>
    </motion.div>
  );
};

export default LoginPage;