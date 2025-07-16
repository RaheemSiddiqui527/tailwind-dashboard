'use client';
import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Search, 
  Bell, 
  Settings, 
  User, 
  LogOut, 
  Moon, 
  Sun, 
  Menu,
  ChevronDown,
  Mail,
  HelpCircle,
  Shield
} from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'warning' | 'success' | 'error';
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'New User Registration',
      message: 'John Smith has registered for an account',
      time: '5 min ago',
      read: false,
      type: 'info'
    },
    {
      id: '2',
      title: 'System Update',
      message: 'System maintenance completed successfully',
      time: '1 hour ago',
      read: false,
      type: 'success'
    },
    {
      id: '3',
      title: 'Storage Warning',
      message: 'Storage usage is at 85%',
      time: '2 hours ago',
      read: true,
      type: 'warning'
    },
    {
      id: '4',
      title: 'Payment Received',
      message: 'Payment of $299 received from client',
      time: '3 hours ago',
      read: false,
      type: 'success'
    },
    {
      id: '5',
      title: 'Server Error',
      message: 'Database connection failed - please check',
      time: '5 hours ago',
      read: true,
      type: 'error'
    }
  ]);

  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'Sarah Johnson',
      subject: 'Project Update',
      preview: 'The latest project milestone has been completed...',
      time: '2 min ago',
      read: false,
      avatar: 'SJ'
    },
    {
      id: '2',
      sender: 'Mike Davis',
      subject: 'Meeting Tomorrow',
      preview: 'Don\'t forget about our meeting tomorrow at 10 AM...',
      time: '1 hour ago',
      read: false,
      avatar: 'MD'
    },
    {
      id: '3',
      sender: 'Emily Chen',
      subject: 'Budget Approval',
      preview: 'The Q2 budget has been approved by the board...',
      time: '3 hours ago',
      read: true,
      avatar: 'EC'
    },
    {
      id: '4',
      sender: 'Alex Rodriguez',
      subject: 'New Feature Request',
      preview: 'I have a suggestion for improving the user interface...',
      time: '4 hours ago',
      read: false,
      avatar: 'AR'
    }
  ]);

  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Administrator',
    avatar: 'JD'
  };

  // Get page title based on current route
  const getPageTitle = () => {
    const routes: { [key: string]: string } = {
      '/': 'Dashboard',
      '/users': 'Users',
      '/users/add': 'Add User',
      '/users/roles': 'User Roles',
      '/analytics': 'Analytics',
      '/content': 'Content',
      '/content/posts': 'Posts',
      '/content/pages': 'Pages',
      '/content/media': 'Media',
      '/notifications': 'Notifications',
      '/messages': 'Messages',
      '/calendar': 'Calendar',
      '/settings': 'Settings',
      '/profile': 'Profile',
      '/help': 'Help & Support',
      '/search': 'Search Results'
    };
    return routes[pathname] || 'Dashboard';
  };

  const unreadNotifications = notifications.filter(n => !n.read).length;
  const unreadMessages = messages.filter(m => !m.read).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleNotificationClick = (notificationId: string) => {
    // Mark notification as read
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
    setShowNotifications(false);
  };

  const handleMessageClick = (messageId: string) => {
    // Mark message as read
    setMessages(prev => 
      prev.map(message => 
        message.id === messageId 
          ? { ...message, read: true }
          : message
      )
    );
    setShowMessages(false);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const markAllMessagesRead = () => {
    setMessages(prev => 
      prev.map(message => ({ ...message, read: true }))
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setShowNotifications(false);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      // Clear user session
      localStorage.removeItem('user');
      // Redirect to login page
      router.push('/login');
    }
    setShowUserMenu(false);
  };

  // Remove the old toggleDarkMode function since we're using the theme context

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.dropdown-container')) {
        setShowNotifications(false);
        setShowMessages(false);
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between relative z-10">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors duration-200"
        >
          <Menu size={20} />
        </button>

        {/* Page Title */}
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{getPageTitle()}</h1>
          <p className="text-sm text-gray-500 hidden sm:block">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* Center Section - Search */}
      <div className="hidden md:flex flex-1 max-w-md mx-8">
        <form onSubmit={handleSearch} className="w-full">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search anything..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all duration-200"
            />
          </div>
        </form>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors duration-200"
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <div className="relative dropdown-container">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors duration-200"
          >
            <Bell size={20} />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadNotifications}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <div className="px-4 py-2 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-900">
                    Notifications ({unreadNotifications} unread)
                  </h3>
                  <div className="flex items-center space-x-2">
                    {unreadNotifications > 0 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          markAllNotificationsRead();
                        }}
                        className="text-xs text-green-600 hover:text-green-800"
                      >
                        Mark all read
                      </button>
                    )}
                    <button
                      onClick={() => {
                        router.push('/notifications');
                        setShowNotifications(false);
                      }}
                      className="text-xs text-indigo-600 hover:text-indigo-800"
                    >
                      View all
                    </button>
                  </div>
                </div>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.slice(0, 4).map((notification) => (
                  <button
                    key={notification.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNotificationClick(notification.id);
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 ${
                      !notification.read ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        notification.type === 'error' ? 'bg-red-500' :
                        notification.type === 'warning' ? 'bg-yellow-500' :
                        notification.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm truncate ${
                          !notification.read ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'
                        }`}>
                          {notification.title}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-indigo-500 rounded-full flex-shrink-0 mt-2" />
                      )}
                    </div>
                  </button>
                ))}
                {notifications.length === 0 && (
                  <div className="px-4 py-8 text-center">
                    <Bell className="mx-auto h-8 w-8 text-gray-400" />
                    <p className="text-sm text-gray-500 mt-2">No notifications</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Messages */}
        <div className="relative dropdown-container">
          <button
            onClick={() => setShowMessages(!showMessages)}
            className="relative p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors duration-200"
            title="Messages"
          >
            <Mail size={20} />
            {unreadMessages > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadMessages}
              </span>
            )}
          </button>

          {/* Messages Dropdown */}
          {showMessages && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <div className="px-4 py-2 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-900">
                    Messages ({unreadMessages} unread)
                  </h3>
                  <div className="flex items-center space-x-2">
                    {unreadMessages > 0 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          markAllMessagesRead();
                        }}
                        className="text-xs text-green-600 hover:text-green-800"
                      >
                        Mark all read
                      </button>
                    )}
                    <button
                      onClick={() => {
                        router.push('/messages');
                        setShowMessages(false);
                      }}
                      className="text-xs text-indigo-600 hover:text-indigo-800"
                    >
                      View all
                    </button>
                  </div>
                </div>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {messages.slice(0, 4).map((message) => (
                  <button
                    key={message.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMessageClick(message.id);
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 ${
                      !message.read ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        !message.read 
                          ? 'bg-gradient-to-r from-blue-600 to-purple-700' 
                          : 'bg-gradient-to-r from-blue-400 to-purple-500'
                      }`}>
                        <span className="text-white font-medium text-xs">{message.avatar}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-sm truncate ${
                            !message.read ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'
                          }`}>
                            {message.sender}
                          </p>
                          <p className="text-xs text-gray-400">{message.time}</p>
                        </div>
                        <p className={`text-sm truncate mt-1 ${
                          !message.read ? 'font-medium text-gray-800' : 'text-gray-600'
                        }`}>
                          {message.subject}
                        </p>
                        <p className="text-xs text-gray-500 truncate mt-1">
                          {message.preview}
                        </p>
                      </div>
                      {!message.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2" />
                      )}
                    </div>
                  </button>
                ))}
                {messages.length === 0 && (
                  <div className="px-4 py-8 text-center">
                    <Mail className="mx-auto h-8 w-8 text-gray-400" />
                    <p className="text-sm text-gray-500 mt-2">No messages</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className="relative dropdown-container">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-medium text-sm">{user.avatar}</span>
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500">{user.role}</p>
            </div>
            <ChevronDown size={16} className="text-gray-400" />
          </button>

          {/* User Dropdown */}
          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <div className="px-4 py-2 border-b border-gray-200">
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              
              <button
                onClick={() => {
                  router.push('/profile');
                  setShowUserMenu(false);
                }}
                className="w-full flex items-center space-x-3 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <User size={16} />
                <span className="text-sm">Profile</span>
              </button>
              
              <button
                onClick={() => {
                  router.push('/settings');
                  setShowUserMenu(false);
                }}
                className="w-full flex items-center space-x-3 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <Settings size={16} />
                <span className="text-sm">Settings</span>
              </button>
              
              <button
                onClick={() => {
                  router.push('/help');
                  setShowUserMenu(false);
                }}
                className="w-full flex items-center space-x-3 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <HelpCircle size={16} />
                <span className="text-sm">Help & Support</span>
              </button>
              
              <div className="border-t border-gray-200 mt-2 pt-2">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-2 text-left text-red-600 hover:bg-red-50 transition-colors duration-200"
                >
                  <LogOut size={16} />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
