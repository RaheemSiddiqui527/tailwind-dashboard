'use client';
import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  Home, 
  Users, 
  Settings, 
  BarChart3, 
  FileText, 
  Bell, 
  Mail, 
  Calendar, 
  ChevronDown,
  ChevronRight,
  Search,
  LogOut,
  User,
  HelpCircle,
  Menu,
  X,
  LucideIcon
} from 'lucide-react';

interface NavItemProps {
  href: string;
  icon: LucideIcon;
  label: string;
  isActive: boolean;
  hasSubmenu?: boolean;
  isExpanded?: boolean;
  onClick: () => void;
  badge?: string | null;
}

interface SubmenuItemProps {
  href: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

interface UserProfileProps {
  user: UserData;
  onLogout: () => void;
}

interface UserData {
  name: string;
  email: string;
  avatar: string;
}

interface SubmenuItem {
  id: string;
  href: string;
  label: string;
}

interface NavigationItem {
  id: string;
  href: string;
  icon: LucideIcon;
  label: string;
  hasSubmenu?: boolean;
  submenu?: SubmenuItem[];
  badge?: string;
}

interface ExpandedItems {
  [key: string]: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ href, icon: Icon, label, isActive, hasSubmenu = false, isExpanded = false, onClick, badge = null }) => (
  <div className="relative">
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 group ${
        isActive 
          ? 'bg-indigo-600 text-white shadow-lg' 
          : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <div className="flex items-center space-x-3">
        <Icon size={20} className={`${isActive ? 'text-white' : 'text-gray-500 group-hover:text-gray-700'}`} />
        <span className="font-medium">{label}</span>
      </div>
      <div className="flex items-center space-x-2">
        {badge && (
          <span className="px-2 py-1 text-xs font-medium bg-red-500 text-white rounded-full">
            {badge}
          </span>
        )}
        {hasSubmenu && (
          <div className={`transform transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}>
            <ChevronRight size={16} className={isActive ? 'text-white' : 'text-gray-400'} />
          </div>
        )}
      </div>
    </button>
  </div>
);

const SubmenuItem: React.FC<SubmenuItemProps> = ({ href, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center pl-12 pr-4 py-2 rounded-lg transition-all duration-200 ${
      isActive 
        ? 'bg-indigo-50 text-indigo-700 border-r-2 border-indigo-600' 
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    <span className="text-sm font-medium">{label}</span>
  </button>
);

const UserProfile: React.FC<UserProfileProps> = ({ user, onLogout }) => (
  <div className="p-4 border-t border-gray-200 bg-gray-50">
    <div className="flex items-center space-x-3">
      <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
        <span className="text-white font-medium text-sm">
          {user.name.split(' ').map((n: string) => n[0]).join('')}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
        <p className="text-xs text-gray-500 truncate">{user.email}</p>
      </div>
      <button 
        onClick={onLogout}
        className="p-1 hover:bg-gray-200 rounded-lg transition-colors duration-200"
        title="Logout"
      >
        <LogOut size={16} className="text-gray-400" />
      </button>
    </div>
  </div>
);

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<ExpandedItems>({});
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  const user: UserData = {
    name: 'John Doe',
    email: 'john@example.com',
    avatar: '/api/placeholder/40/40'
  };

  const navigationItems: NavigationItem[] = [
    { id: 'home', href: '/', icon: Home, label: 'Dashboard' },
    { 
      id: 'users', 
      href: '/users', 
      icon: Users, 
      label: 'Users',
      hasSubmenu: true,
      submenu: [
        { id: 'all-users', href: '/users', label: 'All Users' },
        { id: 'add-user', href: '/users/add', label: 'Add User' },
        { id: 'user-roles', href: '/users/roles', label: 'User Roles' }
      ]
    },
    { id: 'analytics', href: '/analytics', icon: BarChart3, label: 'Analytics' },
    { 
      id: 'content', 
      href: '/content', 
      icon: FileText, 
      label: 'Content',
      hasSubmenu: true,
      submenu: [
        { id: 'posts', href: '/content/posts', label: 'Posts' },
        { id: 'pages', href: '/content/pages', label: 'Pages' },
        { id: 'media', href: '/content/media', label: 'Media' }
      ]
    },
    { id: 'notifications', href: '/notifications', icon: Bell, label: 'Notifications', badge: '3' },
    { id: 'messages', href: '/messages', icon: Mail, label: 'Messages', badge: '12' },
    { id: 'calendar', href: '/calendar', icon: Calendar, label: 'Calendar' },
    { id: 'settings', href: '/settings', icon: Settings, label: 'Settings' }
  ];

  // Function to determine if a route is active
  const isRouteActive = (href: string): boolean => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  // Function to get active item ID based on current pathname
  const getActiveItemId = (): string => {
    // Check submenu items first
    for (const item of navigationItems) {
      if (item.submenu) {
        for (const subItem of item.submenu) {
          if (isRouteActive(subItem.href)) {
            return subItem.id;
          }
        }
      }
    }
    
    // Check main items
    for (const item of navigationItems) {
      if (isRouteActive(item.href)) {
        return item.id;
      }
    }
    
    return 'home'; // Default fallback
  };

  // Set active item based on current route
  useEffect(() => {
    const activeId = getActiveItemId();
    
    // Auto-expand parent menu if submenu item is active
    for (const item of navigationItems) {
      if (item.submenu) {
        const hasActiveSubmenu = item.submenu.some(sub => sub.id === activeId);
        if (hasActiveSubmenu) {
          setExpandedItems(prev => ({
            ...prev,
            [item.id]: true
          }));
        }
      }
    }
  }, [pathname]);

  const handleItemClick = (item: NavigationItem) => {
    if (item.hasSubmenu) {
      setExpandedItems(prev => ({
        ...prev,
        [item.id]: !prev[item.id]
      }));
    } else {
      router.push(item.href);
      setIsMobileOpen(false); // Close mobile menu on navigation
    }
  };

  const handleSubmenuClick = (parentId: string, submenuItem: SubmenuItem) => {
    router.push(submenuItem.href);
    setExpandedItems(prev => ({
      ...prev,
      [parentId]: true
    }));
    setIsMobileOpen(false); // Close mobile menu on navigation
  };

  const handleLogout = () => {
    // Add logout logic here
    if (window.confirm('Are you sure you want to logout?')) {
      // Clear user session, redirect to login, etc.
      router.push('/login');
    }
  };

  const handleProfileClick = () => {
    router.push('/profile');
    setIsMobileOpen(false);
  };

  const handleHelpClick = () => {
    router.push('/help');
    setIsMobileOpen(false);
  };

  const filteredItems = navigationItems.filter((item: NavigationItem) =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.submenu && item.submenu.some((sub: SubmenuItem) => sub.label.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
          </div>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search navigation..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 bg-white overflow-y-auto">
        {filteredItems.map((item) => {
          const isMainItemActive = isRouteActive(item.href) && !item.hasSubmenu;
          const hasActiveSubmenu = item.submenu?.some(sub => isRouteActive(sub.href)) || false;
          
          return (
            <div key={item.id}>
              <NavItem
                href={item.href}
                icon={item.icon}
                label={item.label}
                isActive={isMainItemActive || hasActiveSubmenu}
                hasSubmenu={item.hasSubmenu}
                isExpanded={expandedItems[item.id]}
                onClick={() => handleItemClick(item)}
                badge={item.badge}
              />
              
              {item.hasSubmenu && expandedItems[item.id] && item.submenu && (
                <div className="mt-2 space-y-1">
                  {item.submenu.map((submenuItem) => (
                    <SubmenuItem
                      key={submenuItem.id}
                      href={submenuItem.href}
                      label={submenuItem.label}
                      isActive={isRouteActive(submenuItem.href)}
                      onClick={() => handleSubmenuClick(item.id, submenuItem)}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="space-y-2">
          <button 
            onClick={handleProfileClick}
            className="w-full flex items-center space-x-3 p-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <User size={18} className="text-gray-500" />
            <span className="font-medium">Profile</span>
          </button>
          <button 
            onClick={handleHelpClick}
            className="w-full flex items-center space-x-3 p-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <HelpCircle size={18} className="text-gray-500" />
            <span className="font-medium">Help & Support</span>
          </button>
        </div>
      </div>

      {/* User Profile */}
      <UserProfile user={user} onLogout={handleLogout} />
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
      >
        <Menu size={20} className="text-gray-700" />
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 bg-white shadow-lg h-full border-r border-gray-200">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <aside className={`md:hidden fixed inset-y-0 left-0 w-72 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <SidebarContent />
      </aside>
    </>
  );
}