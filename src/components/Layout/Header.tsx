import React from 'react';
import { Layout, Button, Typography, Space, Dropdown, Avatar } from 'antd';
import { LogoutOutlined, UserOutlined, SettingOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { logout } from '../../store/slices/authSlice';
import { setModal } from '../../store/slices/uiSlice';

const { Header: AntHeader } = Layout;
const { Title } = Typography;

const Header: React.FC = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(setModal({ modal: 'confirmLogout', open: true }));
  };

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  return (
    <AntHeader 
      style={{ 
        background: '#fff', 
        padding: '0 24px', 
        borderBottom: '1px solid #f0f0f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
      }}
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Title 
          level={2} 
          style={{ 
            margin: 0, 
            background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 700,
            fontSize: '28px',
            letterSpacing: '1px'
          }}
        >
          SWIPE
        </Title>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Space size="middle">
          <span style={{ color: '#64748B', fontSize: '14px' }}>
            Welcome, {user?.username}
          </span>
          <Dropdown 
            menu={{ items: userMenuItems }} 
            placement="bottomRight"
            trigger={['click']}
          >
            <Button 
              type="text" 
              shape="circle" 
              icon={<Avatar size="small" icon={<UserOutlined />} />}
              style={{ 
                border: '1px solid #E2E8F0',
                transition: 'all 0.2s ease'
              }}
              className="hover:border-blue-400 hover:shadow-sm"
            />
          </Dropdown>
        </Space>
      </motion.div>
    </AntHeader>
  );
};

export default Header;