'use client';
import React, { useState } from 'react';
import { Mail, Send, Search, Paperclip, MoreVertical, Star, Archive, Trash2, Reply } from 'lucide-react';

interface Message {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  content: string;
  timestamp: string;
  read: boolean;
  starred: boolean;
  avatar: string;
}

export default function MessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'John Smith',
      subject: 'Project Update Required',
      preview: 'Hi there, I wanted to follow up on the project status...',
      content: 'Hi there,\n\nI wanted to follow up on the project status. Could you please provide an update on the current progress? We need to ensure we\'re on track for the deadline.\n\nBest regards,\nJohn',
      timestamp: '2024-01-22T10:30:00Z',
      read: false,
      starred: true,
      avatar: 'JS'
    },
    {
      id: '2',
      sender: 'Sarah Johnson',
      subject: 'Meeting Reschedule',
      preview: 'I need to reschedule our meeting tomorrow due to...',
      content: 'Hi,\n\nI need to reschedule our meeting tomorrow due to a conflict. Would Thursday at 2 PM work for you instead?\n\nThanks,\nSarah',
      timestamp: '2024-01-22T09:15:00Z',
      read: true,
      starred: false,
      avatar: 'SJ'
    },
    {
      id: '3',
      sender: 'Mike Davis',
      subject: 'Budget Approval',
      preview: 'The budget for Q2 has been approved. Please find...',
      content: 'Hello,\n\nThe budget for Q2 has been approved. Please find the attached documents with the detailed breakdown.\n\nLet me know if you have any questions.\n\nBest,\nMike',
      timestamp: '2024-01-21T16:45:00Z',
      read: true,
      starred: false,
      avatar: 'MD'
    },
    {
      id: '4',
      sender: 'Emily Chen',
      subject: 'New Feature Request',
      preview: 'Our users have been requesting a new feature...',
      content: 'Hi team,\n\nOur users have been requesting a new feature for the dashboard. I\'ve compiled the feedback and would like to discuss implementation.\n\nCan we schedule a call this week?\n\nThanks,\nEmily',
      timestamp: '2024-01-21T14:20:00Z',
      read: false,
      starred: true,
      avatar: 'EC'
    }
  ]);

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.preview.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || 
                         (filter === 'unread' && !message.read) ||
                         (filter === 'starred' && message.starred);
    return matchesSearch && matchesFilter;
  });

  const markAsRead = (id: string) => {
    setMessages(prev => 
      prev.map(message => 
        message.id === id ? { ...message, read: true } : message
      )
    );
  };

  const toggleStar = (id: string) => {
    setMessages(prev => 
      prev.map(message => 
        message.id === id ? { ...message, starred: !message.starred } : message
      )
    );
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const selectedMessageData = selectedMessage ? messages.find(m => m.id === selectedMessage) : null;
  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Messages</h1>
              <p className="text-gray-600">Manage your conversations and communications</p>
            </div>
            <button className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200">
              <Mail size={16} />
              <span>Compose</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{messages.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-2xl">
                <Mail size={24} className="text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Unread</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{unreadCount}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-2xl">
                <Mail size={24} className="text-red-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Starred</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {messages.filter(m => m.starred).length}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-2xl">
                <Star size={24} className="text-yellow-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Today</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {messages.filter(m => {
                    const today = new Date().toDateString();
                    return new Date(m.timestamp).toDateString() === today;
                  }).length}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-2xl">
                <Mail size={24} className="text-green-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Messages List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              {/* Search and Filters */}
              <div className="p-4 border-b border-gray-200">
                <div className="relative mb-4">
                  <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search messages..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => setFilter('all')}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors duration-200 ${
                      filter === 'all' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilter('unread')}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors duration-200 ${
                      filter === 'unread' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    Unread
                  </button>
                  <button
                    onClick={() => setFilter('starred')}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors duration-200 ${
                      filter === 'starred' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    Starred
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="max-h-96 overflow-y-auto">
                {filteredMessages.map((message) => (
                  <div
                    key={message.id}
                    onClick={() => {
                      setSelectedMessage(message.id);
                      if (!message.read) markAsRead(message.id);
                    }}
                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
                      selectedMessage === message.id ? 'bg-indigo-50 border-indigo-200' : ''
                    } ${!message.read ? 'bg-blue-50' : ''}`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">{message.avatar}</span>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className={`text-sm font-medium truncate ${!message.read ? 'text-gray-900' : 'text-gray-700'}`}>
                            {message.sender}
                          </h3>
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleStar(message.id);
                              }}
                              className={`p-1 rounded ${message.starred ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'}`}
                            >
                              <Star size={14} fill={message.starred ? 'currentColor' : 'none'} />
                            </button>
                            <span className="text-xs text-gray-500">{formatTimestamp(message.timestamp)}</span>
                          </div>
                        </div>
                        
                        <p className={`text-sm truncate mt-1 ${!message.read ? 'font-medium text-gray-900' : 'text-gray-600'}`}>
                          {message.subject}
                        </p>
                        <p className="text-xs text-gray-500 truncate mt-1">{message.preview}</p>
                        
                        {!message.read && (
                          <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2"></div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Message Content */}
          <div className="lg:col-span-2">
            {selectedMessageData ? (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                {/* Message Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium">{selectedMessageData.avatar}</span>
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900">{selectedMessageData.subject}</h2>
                        <p className="text-gray-600">From: {selectedMessageData.sender}</p>
                        <p className="text-sm text-gray-500">{formatTimestamp(selectedMessageData.timestamp)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                        <Reply size={16} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                        <Archive size={16} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50">
                        <Trash2 size={16} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Message Content */}
                <div className="p-6">
                  <div className="prose max-w-none">
                    <p className="text-gray-700 whitespace-pre-line">{selectedMessageData.content}</p>
                  </div>
                </div>

                {/* Reply Section */}
                <div className="p-6 border-t border-gray-200 bg-gray-50">
                  <div className="space-y-4">
                    <textarea
                      placeholder="Type your reply..."
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <div className="flex items-center justify-between">
                      <button className="inline-flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-800 rounded-lg hover:bg-gray-100">
                        <Paperclip size={16} />
                        <span>Attach</span>
                      </button>
                      <button className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200">
                        <Send size={16} />
                        <span>Send Reply</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center">
                <Mail className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No message selected</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Choose a message from the list to view its content.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filteredMessages.length === 0 && (
          <div className="text-center py-12">
            <Mail className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No messages found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}