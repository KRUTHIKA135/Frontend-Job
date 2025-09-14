import React, { useState, useEffect } from 'react';
import '../styles/components.css';

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Mock notifications data
  useEffect(() => {
    const mockNotifications = [
      {
        id: 1,
        title: 'New Job Match',
        message: 'A new job matching your profile has been posted',
        type: 'job_match',
        timestamp: '2 hours ago',
        read: false
      },
      {
        id: 2,
        title: 'Application Status Update',
        message: 'Your application for Software Engineer at TechCorp has been reviewed',
        type: 'application_update',
        timestamp: '1 day ago',
        read: false
      },
      {
        id: 3,
        title: 'Profile Reminder',
        message: 'Complete your profile to get better job matches',
        type: 'profile_reminder',
        timestamp: '3 days ago',
        read: true
      },
      {
        id: 4,
        title: 'New Application',
        message: 'You have received a new job application',
        type: 'new_application',
        timestamp: '1 week ago',
        read: true
      }
    ];
    
    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter(n => !n.read).length);
  }, []);

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
    setUnreadCount(0);
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'job_match': return '💼';
      case 'application_update': return '📋';
      case 'profile_reminder': return '👤';
      case 'new_application': return '📝';
      default: return '🔔';
    }
  };

  return (
    <div className="notification-bell">
      <button 
        className="notification-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        🔔
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount}</span>
        )}
      </button>
      
      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h4>Notifications</h4>
            {unreadCount > 0 && (
              <button 
                className="mark-all-read"
                onClick={markAllAsRead}
              >
                Mark all as read
              </button>
            )}
          </div>
          
          <div className="notification-list">
            {notifications.length === 0 ? (
              <div className="no-notifications">
                <p>No notifications yet</p>
              </div>
            ) : (
              notifications.map(notification => (
                <div 
                  key={notification.id}
                  className={`notification-item ${!notification.read ? 'unread' : ''}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="notification-icon">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="notification-content">
                    <h5>{notification.title}</h5>
                    <p>{notification.message}</p>
                    <span className="notification-time">{notification.timestamp}</span>
                  </div>
                  {!notification.read && <div className="unread-indicator"></div>}
                </div>
              ))
            )}
          </div>
          
          <div className="notification-footer">
            <button className="btn btn-outline btn-sm">View All</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
