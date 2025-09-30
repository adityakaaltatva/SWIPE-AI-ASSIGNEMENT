import React from 'react';
import { Layout, Tabs } from 'antd';
import { UserOutlined, TeamOutlined } from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { setCurrentTab } from '../../store/slices/uiSlice';
import Header from './Header';
import IntervieweePage from '../../pages/IntervieweePage';
import InterviewerPage from '../../pages/InterviewerPage';
import WelcomeBackModal from '../Modals/WelcomeBackModal';
import LogoutConfirmModal from '../Modals/LogoutConfirmModal';
import NotificationContainer from '../Common/NotificationContainer';

const { Content } = Layout;

const MainLayout: React.FC = () => {
  const dispatch = useDispatch();
  const { currentTab } = useSelector((state: RootState) => state.ui);

  const tabItems = [
    {
      key: 'interviewee',
      label: (
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <UserOutlined />
          Interviewee
        </span>
      ),
      children: <IntervieweePage />,
    },
    {
      key: 'interviewer',
      label: (
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TeamOutlined />
          Interviewer Dashboard
        </span>
      ),
      children: <InterviewerPage />,
    },
  ];

  const handleTabChange = (key: string) => {
    dispatch(setCurrentTab(key as 'interviewee' | 'interviewer'));
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <Header />
      <Content style={{ padding: '24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Tabs
            activeKey={currentTab}
            onChange={handleTabChange}
            items={tabItems}
            size="large"
            style={{
              background: '#fff',
              borderRadius: '12px',
              padding: '0',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
            tabBarStyle={{
              margin: 0,
              padding: '0 24px',
              borderBottom: '1px solid #f0f0f0',
            }}
          />
        </motion.div>
      </Content>
      
      <WelcomeBackModal />
      <LogoutConfirmModal />
      <NotificationContainer />
    </Layout>
  );
};

export default MainLayout;