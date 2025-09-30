import React, { useEffect } from 'react';
import { notification } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { removeNotification } from '../../store/slices/uiSlice';

const NotificationContainer: React.FC = () => {
  const dispatch = useDispatch();
  const { notifications } = useSelector((state: RootState) => state.ui);

  useEffect(() => {
    notifications.forEach((notif) => {
      notification[notif.type]({
        message: notif.title,
        description: notif.message,
        duration: notif.duration || 4,
        onClose: () => {
          dispatch(removeNotification(notif.id));
        },
      });
    });
  }, [notifications, dispatch]);

  return null;
};

export default NotificationContainer;