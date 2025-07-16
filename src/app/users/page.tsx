'use client';
import React from 'react';
import UserTable from '../components/UserTable';
import { Users, UserPlus, Download, Filter } from 'lucide-react';

export default function UsersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Users</h1>
              <p className="text-gray-600">Manage your users and their permissions</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="inline-flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <Download size={16} />
                <span>Export</span>
              </button>
              <button className="inline-flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <Filter size={16} />
                <span>Filter</span>
              </button>
              <button className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200">
                <UserPlus size={16} />
                <span>Add User</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Users</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">1,234</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-2xl">
                <Users size={24} className="text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Active Users</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">1,180</p>
              </div>
              <div className="p-3 bg-green-100 rounded-2xl">
                <Users size={24} className="text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">New This Month</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">54</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-2xl">
                <UserPlus size={24} className="text-purple-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Pending</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">12</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-2xl">
                <Users size={24} className="text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* User Table */}
        <UserTable />
      </div>
    </div>
  );
}