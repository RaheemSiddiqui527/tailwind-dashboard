'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import StatCard from '../app/components/Card'
import UserTable from '../app/components/UserTable'

import { Users, DollarSign, Package, TrendingUp, Activity, ShoppingCart } from 'lucide-react'

export default function Home() {
  const router = useRouter();

  return (
    <div className="p-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, John!</h1>
            <p className="text-gray-600">Here's what's happening with your dashboard today.</p>
          </div>
          <div className="hidden sm:block">
            <div className="text-right">
              <p className="text-sm text-gray-500">Last login</p>
              <p className="text-sm font-medium text-gray-900">Today at 9:30 AM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Users" 
          value="1,234" 
          icon={<Users />} 
          color="text-blue-600"
          change="+12.5%"
          trend="up"
        />
        <StatCard 
          title="Revenue" 
          value="$45,678" 
          icon={<DollarSign />} 
          color="text-green-600"
          change="+8.2%"
          trend="up"
        />
        <StatCard 
          title="Orders" 
          value="356" 
          icon={<ShoppingCart />} 
          color="text-purple-600"
          change="-2.1%"
          trend="down"
        />
        <StatCard 
          title="Growth" 
          value="23.5%" 
          icon={<TrendingUp />} 
          color="text-orange-600"
          change="+5.4%"
          trend="up"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
              <Activity size={20} className="text-gray-400" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">New user registered</p>
                  <p className="text-xs text-gray-500">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Order #1234 completed</p>
                  <p className="text-xs text-gray-500">15 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">System backup completed</p>
                  <p className="text-xs text-gray-500">1 hour ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <button 
              onClick={() => router.push('/users/add')}
              className="w-full p-3 text-left bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <Users size={16} className="text-indigo-600" />
                <span className="text-sm font-medium text-indigo-900">Add New User</span>
              </div>
            </button>
            <button 
              onClick={() => router.push('/content')}
              className="w-full p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <Package size={16} className="text-green-600" />
                <span className="text-sm font-medium text-green-900">Create Content</span>
              </div>
            </button>
            <button 
              onClick={() => router.push('/analytics')}
              className="w-full p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <TrendingUp size={16} className="text-purple-600" />
                <span className="text-sm font-medium text-purple-900">View Analytics</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* User Table */}
      <UserTable />
    </div>
  )
}
