
import React from 'react';
import type { Manager } from '../types';
import { ChartPieIcon } from './icons/ChartPieIcon';
import { UserPlusIcon } from './icons/UserPlusIcon';

interface HeaderProps {
  user?: Manager;
  onNavigate: (view: 'dashboard' | 'analytics') => void;
  onAddManager: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onNavigate, onAddManager }) => {
  const currentMonthYear = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-baseline space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">Hoogz Loans</h1>
            <p className="text-sm text-gray-500">Report for {currentMonthYear}</p>
          </div>
          <div className="flex items-center space-x-6">
            <p className="text-gray-600">Welcome, <span className="font-semibold">{user?.name || 'Guest'}!</span></p>
            <nav className="flex items-center space-x-4">
              <button onClick={() => onNavigate('dashboard')} className="text-gray-600 hover:text-indigo-600 font-medium">View Dashboard</button>
              <button onClick={() => onNavigate('analytics')} className="flex items-center text-gray-600 hover:text-indigo-600 font-medium">
                <ChartPieIcon className="h-5 w-5 mr-1" />
                Analytics
              </button>
              <button onClick={onAddManager} className="flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                <UserPlusIcon className="h-5 w-5 mr-1" />
                Add Manager
              </button>
              <button className="text-gray-600 hover:text-indigo-600 font-medium">Export All</button>
              <button className="text-gray-600 hover:text-indigo-600 font-medium">Logout</button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};
