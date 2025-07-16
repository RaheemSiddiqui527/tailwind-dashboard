'use client';
import React, { useState } from 'react';
import { Shield, Users, Settings, Eye, Edit2, Trash2, Plus } from 'lucide-react';

interface Role {
  id: string;
  name: string;
  description: string;
  userCount: number;
  permissions: string[];
  color: string;
}

export default function UserRolesPage() {
  const [roles] = useState<Role[]>([
    {
      id: '1',
      name: 'Admin',
      description: 'Full access to all features and settings',
      userCount: 3,
      permissions: ['Read', 'Write', 'Delete', 'Manage Users', 'System Settings'],
      color: 'bg-red-500'
    },
    {
      id: '2',
      name: 'Moderator',
      description: 'Can manage content and moderate users',
      userCount: 8,
      permissions: ['Read', 'Write', 'Moderate Content', 'Manage Users'],
      color: 'bg-blue-500'
    },
    {
      id: '3',
      name: 'User',
      description: 'Standard user with basic access',
      userCount: 1223,
      permissions: ['Read', 'Write Own Content'],
      color: 'bg-green-500'
    },
    {
      id: '4',
      name: 'Guest',
      description: 'Limited read-only access',
      userCount: 45,
      permissions: ['Read'],
      color: 'bg-gray-500'
    }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">User Roles</h1>
              <p className="text-gray-600">Manage user roles and permissions</p>
            </div>
            <button className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200">
              <Plus size={16} />
              <span>Create Role</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Roles</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{roles.length}</p>
              </div>
              <div className="p-3 bg-indigo-100 rounded-2xl">
                <Shield size={24} className="text-indigo-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Users</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {roles.reduce((sum, role) => sum + role.userCount, 0)}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-2xl">
                <Users size={24} className="text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Custom Roles</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">2</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-2xl">
                <Settings size={24} className="text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role) => (
            <div key={role.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Role Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${role.color}`}></div>
                    <h3 className="text-xl font-semibold text-gray-900">{role.name}</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                      <Eye size={16} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                      <Edit2 size={16} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">{role.description}</p>
              </div>

              {/* User Count */}
              <div className="px-6 py-4 bg-gray-50">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Users with this role</span>
                  <span className="text-lg font-bold text-gray-900">{role.userCount}</span>
                </div>
              </div>

              {/* Permissions */}
              <div className="p-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Permissions</h4>
                <div className="space-y-2">
                  {role.permissions.map((permission, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">{permission}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 pb-6">
                <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200">
                  Manage Role
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Permissions Matrix */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">Permissions Matrix</h2>
            <p className="text-gray-600 text-sm mt-1">Overview of permissions across all roles</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Permission</th>
                  {roles.map((role) => (
                    <th key={role.id} className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {role.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {['Read', 'Write', 'Delete', 'Manage Users', 'System Settings', 'Moderate Content'].map((permission) => (
                  <tr key={permission}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {permission}
                    </td>
                    {roles.map((role) => (
                      <td key={role.id} className="px-6 py-4 whitespace-nowrap text-center">
                        {role.permissions.includes(permission) ? (
                          <div className="w-4 h-4 bg-green-500 rounded-full mx-auto"></div>
                        ) : (
                          <div className="w-4 h-4 bg-gray-300 rounded-full mx-auto"></div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}