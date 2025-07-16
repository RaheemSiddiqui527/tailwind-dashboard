'use client';
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Users, FileText, Calendar, Settings, Filter } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'user' | 'content' | 'page' | 'setting';
  url: string;
  category: string;
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(query);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  // Mock search results
  const [searchResults] = useState<SearchResult[]>([
    {
      id: '1',
      title: 'John Doe',
      description: 'Administrator - john@example.com',
      type: 'user',
      url: '/users',
      category: 'Users'
    },
    {
      id: '2',
      title: 'User Management',
      description: 'Manage users, roles, and permissions',
      type: 'page',
      url: '/users',
      category: 'Navigation'
    },
    {
      id: '3',
      title: 'Getting Started Guide',
      description: 'Learn how to use the dashboard effectively',
      type: 'content',
      url: '/content/posts',
      category: 'Documentation'
    },
    {
      id: '4',
      title: 'Analytics Dashboard',
      description: 'View detailed analytics and reports',
      type: 'page',
      url: '/analytics',
      category: 'Navigation'
    },
    {
      id: '5',
      title: 'System Settings',
      description: 'Configure system preferences and options',
      type: 'setting',
      url: '/settings',
      category: 'Settings'
    },
    {
      id: '6',
      title: 'Team Meeting',
      description: 'Weekly team standup meeting',
      type: 'content',
      url: '/calendar',
      category: 'Events'
    }
  ]);

  const filteredResults = searchResults.filter(result => {
    const matchesSearch = result.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || result.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'user': return Users;
      case 'content': return FileText;
      case 'page': return Calendar;
      case 'setting': return Settings;
      default: return FileText;
    }
  };

  const getResultColor = (type: string) => {
    switch (type) {
      case 'user': return 'text-blue-600 bg-blue-100';
      case 'content': return 'text-green-600 bg-green-100';
      case 'page': return 'text-purple-600 bg-purple-100';
      case 'setting': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  useEffect(() => {
    if (query) {
      setSearchTerm(query);
    }
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate search delay
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="p-6">
      <Breadcrumb />
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Search Results</h1>
        <p className="text-gray-600">
          {searchTerm ? `Showing results for "${searchTerm}"` : 'Enter a search term to find content'}
        </p>
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="relative">
            <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for users, content, pages, and more..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 text-sm rounded-lg transition-colors duration-200 ${
                selectedFilter === 'all' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              All Results
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('user')}
              className={`px-4 py-2 text-sm rounded-lg transition-colors duration-200 ${
                selectedFilter === 'user' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Users
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('content')}
              className={`px-4 py-2 text-sm rounded-lg transition-colors duration-200 ${
                selectedFilter === 'content' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Content
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('page')}
              className={`px-4 py-2 text-sm rounded-lg transition-colors duration-200 ${
                selectedFilter === 'page' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Pages
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('setting')}
              className={`px-4 py-2 text-sm rounded-lg transition-colors duration-200 ${
                selectedFilter === 'setting' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Settings
            </button>
          </div>
        </form>
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="text-gray-500 mt-4">Searching...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredResults.length > 0 ? (
            <>
              <div className="text-sm text-gray-500 mb-4">
                Found {filteredResults.length} result{filteredResults.length !== 1 ? 's' : ''}
              </div>
              {filteredResults.map((result) => {
                const ResultIcon = getResultIcon(result.type);
                return (
                  <div
                    key={result.id}
                    className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                    onClick={() => window.location.href = result.url}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg ${getResultColor(result.type)}`}>
                        <ResultIcon size={20} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{result.title}</h3>
                        <p className="text-gray-600 mb-2">{result.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="capitalize">{result.type}</span>
                          <span>•</span>
                          <span>{result.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </>
          ) : searchTerm ? (
            <div className="text-center py-12">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No results found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Try adjusting your search terms or filters.
              </p>
            </div>
          ) : (
            <div className="text-center py-12">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Start searching</h3>
              <p className="mt-1 text-sm text-gray-500">
                Enter a search term above to find users, content, and more.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}