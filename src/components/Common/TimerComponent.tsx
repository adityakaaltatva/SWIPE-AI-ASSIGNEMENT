import React from 'react';
import { Typography } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';

const { Text } = Typography;

interface TimerComponentProps {
  timeRemaining: number;
  totalTime: number;
  color: string;
}

const TimerComponent: React.FC<TimerComponentProps> = ({ timeRemaining, totalTime, color }) => {
  const percentage = (timeRemaining / totalTime) * 100;
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <motion.div
        animate={timeRemaining <= 30 ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 1, repeat: timeRemaining <= 30 ? Infinity : 0 }}
        style={{ position: 'relative', width: '48px', height: '48px' }}
      >
        <svg width="48" height="48" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="24"
            cy="24"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="3"
            fill="transparent"
          />
          <motion.circle
            cx="24"
            cy="24"
            r={radius}
            stroke={color}
            strokeWidth="3"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: '10px',
            fontWeight: 600,
            color: color,
          }}
        >
          {timeRemaining}
        </div>
      </motion.div>
      
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <ClockCircleOutlined style={{ color: '#64748B' }} />
          <Text strong style={{ color: color }}>
            {formatTime(timeRemaining)}
          </Text>
        </div>
        <Text type="secondary" style={{ fontSize: '12px' }}>
          Time Remaining
        </Text>
      </div>
    </div>
  );
};

export default TimerComponent;