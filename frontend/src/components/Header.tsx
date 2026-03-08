import React from 'react';
import { LayoutDashboard } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 rounded-lg">
              <LayoutDashboard className="h-6 w-6 text-indigo-600" />
            </div>
            <span className="font-bold text-xl text-gray-900 tracking-tight">OpenAccess</span>
          </div>
          <nav className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500 hover:text-gray-900 cursor-pointer transition-colors">Dashboard</span>
            <span className="text-sm font-medium text-gray-500 hover:text-gray-900 cursor-pointer transition-colors">Data Explorer</span>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
