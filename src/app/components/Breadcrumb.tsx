'use client';
import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href: string;
}

export default function Breadcrumb() {
  const pathname = usePathname();
  const router = useRouter();

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const pathSegments = pathname.split('/').filter(segment => segment !== '');
    
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Dashboard', href: '/' }
    ];

    let currentPath = '';
    
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      
      // Convert segment to readable label
      let label = segment.charAt(0).toUpperCase() + segment.slice(1);
      
      // Handle specific routes
      const routeLabels: { [key: string]: string } = {
        'users': 'Users',
        'add': 'Add User',
        'roles': 'User Roles',
        'analytics': 'Analytics',
        'content': 'Content',
        'posts': 'Posts',
        'pages': 'Pages',
        'media': 'Media',
        'notifications': 'Notifications',
        'messages': 'Messages',
        'calendar': 'Calendar',
        'settings': 'Settings',
        'profile': 'Profile',
        'help': 'Help & Support'
      };

      if (routeLabels[segment]) {
        label = routeLabels[segment];
      }

      breadcrumbs.push({
        label,
        href: currentPath
      });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  const handleBreadcrumbClick = (href: string) => {
    router.push(href);
  };

  // Don't show breadcrumbs on home page
  if (pathname === '/' || pathname === '') {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
      <button
        onClick={() => handleBreadcrumbClick('/')}
        className="flex items-center hover:text-gray-700 transition-colors duration-200"
      >
        <Home size={16} className="mr-1" />
        <span>Dashboard</span>
      </button>
      
      {breadcrumbs.slice(1).map((breadcrumb, index) => (
        <React.Fragment key={breadcrumb.href}>
          <ChevronRight size={16} className="text-gray-400" />
          <button
            onClick={() => handleBreadcrumbClick(breadcrumb.href)}
            className={`hover:text-gray-700 transition-colors duration-200 ${
              index === breadcrumbs.length - 2 ? 'text-gray-900 font-medium' : ''
            }`}
          >
            {breadcrumb.label}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
}