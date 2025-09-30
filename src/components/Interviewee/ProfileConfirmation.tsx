import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, Space, Avatar } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, EditOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { setProfile } from '../../store/slices/intervieweeSlice';

const { Title, Text } = Typography;

interface ProfileConfirmationProps {
  onNext: () => void;
  onBack: () => void;
}

const ProfileConfirmation: React.FC<ProfileConfirmationProps> = ({ onNext, onBack }) => {
  const dispatch = useDispatch();
  const { profile } = useSelector((state: RootState) => state.interviewee);
  const [form] = Form.useForm();
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = (values: any) => {
    dispatch(setProfile(values));
    setIsEditing(false);
  };

  const handleContinue = () => {
    const values = form.getFieldsValue();
    dispatch(setProfile(values));
    onNext();
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card
        style={{
          maxWidth: 600,
          margin: '0 auto',
          borderRadius: '16px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
        }}
        bodyStyle={{ padding: '40px' }}
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div style={{ textAlign: 'center' }}>
            <Title level={2} style={{ marginBottom: '8px', color: '#1E40AF' }}>
              Confirm Your Profile
            </Title>
            <Text type="secondary" style={{ fontSize: '16px' }}>
              Please review and update your information if needed
            </Text>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Avatar
                size={80}
                style={{
                  background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
                  fontSize: '24px',
                  fontWeight: 600,
                }}
              >
                {profile.name ? getInitials(profile.name) : <UserOutlined />}
              </Avatar>
            </motion.div>
          </div>

          <Form
            form={form}
            layout="vertical"
            initialValues={profile}
            onFinish={handleSave}
            size="large"
          >
            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: 'Please enter your full name' }]}
            >
              <Input
                prefix={<UserOutlined style={{ color: '#64748B' }} />}
                placeholder="Enter your full name"
                disabled={!isEditing}
                style={{
                  borderRadius: '8px',
                  backgroundColor: isEditing ? '#fff' : '#f8fafc',
                }}
              />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email Address"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' }
              ]}
            >
              <Input
                prefix={<MailOutlined style={{ color: '#64748B' }} />}
                placeholder="Enter your email address"
                disabled={!isEditing}
                style={{
                  borderRadius: '8px',
                  backgroundColor: isEditing ? '#fff' : '#f8fafc',
                }}
              />
            </Form.Item>

            <Form.Item
              name="phone"
              label="Phone Number"
              rules={[{ required: true, message: 'Please enter your phone number' }]}
            >
              <Input
                prefix={<PhoneOutlined style={{ color: '#64748B' }} />}
                placeholder="Enter your phone number"
                disabled={!isEditing}
                style={{
                  borderRadius: '8px',
                  backgroundColor: isEditing ? '#fff' : '#f8fafc',
                }}
              />
            </Form.Item>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '32px' }}>
              {!isEditing ? (
                <>
                  <Button
                    onClick={onBack}
                    size="large"
                    style={{
                      borderRadius: '8px',
                      padding: '0 24px',
                      height: '48px',
                    }}
                  >
                    Back
                  </Button>
                  
                  <Button
                    type="default"
                    icon={<EditOutlined />}
                    onClick={() => setIsEditing(true)}
                    size="large"
                    style={{
                      borderRadius: '8px',
                      padding: '0 24px',
                      height: '48px',
                      borderColor: '#2563EB',
                      color: '#2563EB',
                    }}
                  >
                    Edit Profile
                  </Button>

                  <Button
                    type="primary"
                    onClick={handleContinue}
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
                    Start Interview
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    onClick={() => setIsEditing(false)}
                    size="large"
                    style={{
                      borderRadius: '8px',
                      padding: '0 24px',
                      height: '48px',
                    }}
                  >
                    Cancel
                  </Button>
                  
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    style={{
                      borderRadius: '8px',
                      background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                      border: 'none',
                      padding: '0 32px',
                      height: '48px',
                      fontSize: '16px',
                      fontWeight: 600,
                    }}
                  >
                    Save Changes
                  </Button>
                </>
              )}
            </div>
          </Form>
        </Space>
      </Card>
    </motion.div>
  );
};

export default ProfileConfirmation;