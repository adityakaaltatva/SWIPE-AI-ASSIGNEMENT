import React from 'react';
import { Avatar, Typography } from 'antd';
import { RobotOutlined, UserOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { ChatMessage as ChatMessageType } from '../../store/slices/intervieweeSlice';

const { Text } = Typography;

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isAI = message.type === 'ai';

  const TypingIndicator = () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0 }}
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#64748B',
        }}
      />
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#64748B',
        }}
      />
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#64748B',
        }}
      />
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        display: 'flex',
        justifyContent: isAI ? 'flex-start' : 'flex-end',
        marginBottom: '16px',
        gap: '12px',
      }}
    >
      {isAI && (
        <Avatar
          icon={<RobotOutlined />}
          style={{
            background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
            flexShrink: 0,
          }}
        />
      )}
      
      <div
        style={{
          maxWidth: '70%',
          padding: '12px 16px',
          borderRadius: isAI ? '16px 16px 16px 4px' : '16px 16px 4px 16px',
          background: isAI 
            ? 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)'
            : 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
          color: isAI ? '#1e293b' : '#fff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        {message.isTyping ? (
          <TypingIndicator />
        ) : (
          <Text
            style={{
              color: isAI ? '#1e293b' : '#fff',
              fontSize: '14px',
              lineHeight: '1.5',
              whiteSpace: 'pre-wrap',
            }}
          >
            {message.content}
          </Text>
        )}
      </div>

      {!isAI && (
        <Avatar
          icon={<UserOutlined />}
          style={{
            background: '#64748B',
            flexShrink: 0,
          }}
        />
      )}
    </motion.div>
  );
};

export default ChatMessage;