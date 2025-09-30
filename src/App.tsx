import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ConfigProvider, Spin } from 'antd';
import { AnimatePresence } from 'framer-motion';
import { store, persistor } from './store';
import { useSelector } from 'react-redux';
import { RootState } from './store';
import LoginPage from './components/Auth/LoginPage';
import MainLayout from './components/Layout/MainLayout';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  return (
    <AnimatePresence mode="wait">
      {isAuthenticated ? (
        <MainLayout key="main" />
      ) : (
        <LoginPage key="login" />
      )}
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <PersistGate 
        loading={
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}>
            <Spin size="large" />
          </div>
        } 
        persistor={persistor}
      >
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: '#2563EB',
              borderRadius: 8,
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            },
            components: {
              Button: {
                borderRadius: 8,
                controlHeight: 40,
              },
              Input: {
                borderRadius: 8,
                controlHeight: 40,
              },
              Card: {
                borderRadius: 12,
              },
              Modal: {
                borderRadius: 16,
              },
            },
          }}
        >
          <AppContent />
        </ConfigProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;