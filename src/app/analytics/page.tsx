'use client';
import React, { useState } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Users, Eye, Clock, Globe } from 'lucide-react';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('7d');

  const stats = [
    {
      title: 'Total Visitors',
      value: '24,567',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Page Views',
      value: '89,432',
      change: '+8.2%',
      trend: 'up',
      icon: Eye,
      color: 'bg-green-500'
    },
    {
      title: 'Avg. Session',
      value: '3m 24s',
      change: '-2.1%',
      trend: 'down',
      icon: Clock,
      color: 'bg-purple-500'
    },
    {
      title: 'Bounce Rate',
      value: '42.3%',
      change: '-5.4%',
      trend: 'up',
      icon: Globe,
      color: 'bg-orange-500'
    }
  ];

  const chartData = [
    { day: 'Mon', visitors: 1200, pageViews: 3400 },
    { day: 'Tue', visitors: 1900, pageViews: 4200 },
    { day: 'Wed', visitors: 1600, pageViews: 3800 },
    { day: 'Thu', visitors: 2100, pageViews: 4800 },
    { day: 'Fri', visitors: 2400, pageViews: 5200 },
    { day: 'Sat', visitors: 1800, pageViews: 4100 },
    { day: 'Sun', visitors: 1500, pageViews: 3600 }
  ];

  const topPages = [
    { page: '/dashboard', views: 12543, percentage: 28 },
    { page: '/users', views: 8932, percentage: 20 },
    { page: '/analytics', views: 6721, percentage: 15 },
    { page: '/settings', views: 4532, percentage: 10 },
    { page: '/profile', views: 3421, percentage: 8 }
  ];

  const maxViews = Math.max(...chartData.map(d => Math.max(d.visitors, d.pageViews)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Analytics</h1>
              <p className="text-gray-600">Track your website performance and user engagement</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{stat.title}</p>
                    <div className={`flex items-center space-x-1 ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      <span className="text-xs font-medium">{stat.change}</span>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-2xl ${stat.color}`}>
                  <stat.icon size={24} className="text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <BarChart3 size={20} className="text-indigo-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">Traffic Overview</h2>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Visitors</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Page Views</span>
                </div>
              </div>
            </div>

            {/* Simple Bar Chart */}
            <div className="space-y-4">
              {chartData.map((data, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-12 text-sm text-gray-600 font-medium">{data.day}</div>
                  <div className="flex-1 flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
                      <div
                        className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${(data.visitors / maxViews) * 100}%` }}
                      ></div>
                      <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                        {data.visitors}
                      </div>
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
                      <div
                        className="bg-green-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${(data.pageViews / maxViews) * 100}%` }}
                      ></div>
                      <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                        {data.pageViews}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Pages */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Top Pages</h2>
            <div className="space-y-4">
              {topPages.map((page, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{page.page}</span>
                      <span className="text-sm text-gray-600">{page.views.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${page.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {/* Device Analytics */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Device Types</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Globe size={16} className="text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">Desktop</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                  <span className="text-sm text-gray-600">65%</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <Globe size={16} className="text-green-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">Mobile</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                  <span className="text-sm text-gray-600">30%</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Globe size={16} className="text-purple-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">Tablet</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '5%' }}></div>
                  </div>
                  <span className="text-sm text-gray-600">5%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Geographic Data */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Top Countries</h2>
            <div className="space-y-4">
              {[
                { country: 'United States', percentage: 45, flag: '🇺🇸' },
                { country: 'United Kingdom', percentage: 20, flag: '🇬🇧' },
                { country: 'Canada', percentage: 15, flag: '🇨🇦' },
                { country: 'Germany', percentage: 10, flag: '🇩🇪' },
                { country: 'France', percentage: 10, flag: '🇫🇷' }
              ].map((country, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{country.flag}</span>
                    <span className="text-sm font-medium text-gray-900">{country.country}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-indigo-500 h-2 rounded-full" 
                        style={{ width: `${country.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">{country.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}