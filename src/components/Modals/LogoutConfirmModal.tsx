import React from 'react';
import { Modal, Button, Typography, Space } from 'antd';
import { LogoutOutlined, CloseOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { setModal } from '../../store/slices/uiSlice';
import { logout } from '../../store/slices/authSlice';

const { Title, Text } = Typography;

const LogoutConfirmModal: React.FC = () => {
  const dispatch = useDispatch();
  const { modals } = useSelector((state: RootState) => state.ui);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(setModal({ modal: 'confirmLogout', open: false }));
  };

  const handleCancel = () => {
    dispatch(setModal({ modal: 'confirmLogout', open: false }));
  };

  return (
    <Modal
      open={modals.confirmLogout}
      onCancel={handleCancel}
      footer={null}
      centered
      width={400}
      style={{ borderRadius: '16px' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Space direction="vertical" size="large" style={{ width: '100%', textAlign: 'center' }}>
          <div>
            <LogoutOutlined 
              style={{ 
                fontSize: '48px', 
                color: '#EF4444',
                marginBottom: '16px'
              }} 
            />
            <Title level={4} style={{ marginBottom: '8px' }}>
              Confirm Logout
            </Title>
            <Text type="secondary">
              Are you sure you want to log out? Any unsaved progress will be lost.
            </Text>
          </div>

          <Space size="middle">
            <Button
              icon={<CloseOutlined />}
              onClick={handleCancel}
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
              danger
              icon={<LogoutOutlined />}
              onClick={handleLogout}
              size="large"
              style={{
                borderRadius: '8px',
                padding: '0 24px',
                height: '48px',
                fontSize: '16px',
                fontWeight: 600,
              }}
            >
              Logout
            </Button>
          </Space>
        </Space>
      </motion.div>
    </Modal>
  );
};

export default LogoutConfirmModal;