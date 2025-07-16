'use client';
import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { ThemeProvider } from '../contexts/ThemeContext';

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <ThemeProvider>
      <div className="flex h-full">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header/Navbar */}
          <Navbar />
          
          {/* Page Content */}
          <main className="flex-1 overflow-y-auto bg-gray-50">
            <div className="h-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}